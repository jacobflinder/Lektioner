import {templateMessages} from "./chat-template.mjs?v=20261218-training";
import {visibleModelText} from '../ai-labb/guard.mjs?v=20261217-11';
// Lokal WebGPU-inferens. Ingen fjärrgenerering eller reserv-API.
let processor,model,transformers,isQwen=false,loading=false,generating=false;
const send=data=>self.postMessage(data);
self.onmessage=async({data:d})=>{let details={phase:d.type};try{
 if(d.type==='load'){
 if(loading||model)return;loading=true;
 if(!navigator.gpu)throw Error('WebGPU är inte tillgängligt i denna webbläsare.');
 transformers=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2');
 transformers.env.allowLocalModels=false;
 processor=await transformers.AutoProcessor.from_pretrained(d.model,{revision:d.revision});
 isQwen=d.model.includes('Qwen');
 const C=isQwen?transformers.Qwen3_5ForConditionalGeneration:transformers.Gemma4ForConditionalGeneration;
 if(!C)throw Error('Modellklassen finns inte i vald runtime.');
 model=await C.from_pretrained(d.model,{revision:d.revision,device:'webgpu',dtype:d.dtype,progress_callback:p=>{if(p.status==='progress_total'||p.status==='progress')send({type:'progress',text:'Laddar '+(p.file||'modellfiler')+' …',percent:p.progress});}});
 loading=false;send({type:'ready'});return
 }
 if(d.type==='ask'&&model&&!generating){
 generating=true;const start=performance.now();
 const messages=templateMessages(d.messages,{isQwen,hasImage:!!d.image});
 let image=null;
 if(d.image){
  if(typeof transformers.RawImage?.fromBlob!=='function')throw Error('Den valda modellmiljön stöder inte bildinläsning här.');
  image=await transformers.RawImage.fromBlob(d.image);

 }
 // Använd modellens egna resonemangsinställning; ingen extra inferens.
 const thinkingRequested=d.thinking===true&&d.stage==='explain';
 details={phase:'chat-template',messageFormat:isQwen?'multimodal-list':'text-with-image-block'};
 const prompt=processor.apply_chat_template(messages,{add_generation_prompt:true,enable_thinking:thinkingRequested,tokenizer_kwargs:{enable_thinking:thinkingRequested}});
 // Kontrollera den renderade mallen, inte bara den begärda inställningen.
 let thinkingTemplateDiffers=null;
 try{thinkingTemplateDiffers=prompt!==processor.apply_chat_template(messages,{add_generation_prompt:true,enable_thinking:!thinkingRequested,tokenizer_kwargs:{enable_thinking:!thinkingRequested}})}catch{}
 const thoughtPrefix=prompt.match(/(<think>|<\|channel>thought)\s*$/u)?.[1]||'';
 const openThought=Boolean(thoughtPrefix);
 details={phase:"processor"};
 const inputs=isQwen?(image?await processor(prompt,[image]):await processor(prompt)):await processor(prompt,image?[image]:null,null,{add_special_tokens:false});
 const n=inputs.input_ids.dims.at(-1),inputMs=performance.now()-start;
 // Tokenize before inference and refuse oversize prompts before allocating KV cache.
 const cap=Math.min(6144,Math.max(1,Number(d.maxInputTokens)||4096));
 details={phase:"tokenized",inputTokens:n,inputLimit:cap};
 if(n>cap)throw Error("JAFLA_INPUT_LIMIT: "+n+" input tokens, gräns "+cap);

 const limit=Math.min(thinkingRequested?3072:2048,Math.max(1,Number(d.maxNewTokens)||128));
 details={...details,phase:"generate",outputLimit:limit};send({type:"prepared",request:d.request,inputTokens:n,outputLimit:limit});
 let rawStream='',firstTokenMs=null,firstTextMs=null,preview='',streamThinking=false;
 const streamer=typeof transformers.TextStreamer==='function'&&processor.tokenizer?new transformers.TextStreamer(processor.tokenizer,{
  skip_prompt:true,skip_special_tokens:false,
  token_callback_function:()=>{if(firstTokenMs===null)firstTokenMs=performance.now()-start},
  callback_function:piece=>{
   rawStream+=piece;
   const cleaned=visibleModelText(thoughtPrefix+rawStream,{requireBoundary:thinkingRequested});streamThinking||=cleaned.thinking;
   // En påbörjad tankekanal eller kontrollmarkör får inte strömmas.
   if(cleaned.pending||!cleaned.text||/[<>]/u.test(cleaned.text))return;
   if(firstTextMs===null)firstTextMs=performance.now()-start;
   if(!d.stream||d.stage!=='explain')return;
   const end=[...cleaned.text.matchAll(/[.!?](?=\s|$)/gu)].at(-1);
   if(!end)return;
   const complete=cleaned.text.slice(0,end.index+1);
   if(complete!==preview){preview=complete;send({type:'preview',request:d.request,answer:complete,ms:performance.now()-start})}
  }
 }):null;
 const output=await model.generate({...inputs,max_new_tokens:limit,do_sample:Boolean(d.retry),...(d.retry?{temperature:0.4,top_p:0.9,top_k:20}:{}),...(streamer?{streamer}:{})});
 const tokens=output.dims.at(-1)-n;
 const cleaned=visibleModelText(thoughtPrefix+(processor.batch_decode(output.slice(null,[n,null]),{skip_special_tokens:false})[0]||''),{requireBoundary:thinkingRequested});
 generating=false;
 send({type:'answer',request:d.request,answer:cleaned.text,tokens,ms:performance.now()-start,inputTokens:n,inputMs,firstTokenMs,firstTextMs,hitLimit:tokens>=limit,thinkingRequested,thinkingBoundary:cleaned.boundary,thinkingTemplateDiffers,openThought,thinkingEmitted:cleaned.thinking||streamThinking,streamAvailable:!!streamer});
 }
 }catch(e){loading=generating=false;send({type:'error',request:d.request,error:String(e?.message||e),details})}};

