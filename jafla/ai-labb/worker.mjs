// Lokal WebGPU-inferens. Ingen fjärrgenerering eller reserv-API.
let processor,model,transformers,isQwen=false,loading=false,generating=false;
const send=data=>self.postMessage(data);
// Samma sanering för sluttext och förhandsvisning. Inget rått tankeblock skickas.
function visibleText(raw){
 let text=String(raw??'');
 const thinking=/<think>|<\/think>|<\|channel>thought/u.test(text);
 text=text.replace(/[\s\S]*<\/think>/u,'').replace(/<\|channel>thought[\s\S]*?<channel\|>/gu,'').replace(/<\|channel>final<channel\|>/gu,'').replace(/<\|(?:im_end|im_start|endoftext|eot_id|end_of_turn)\|>|<end_of_turn>|<eos>/gu,'').trim();
 const pending=/<think>|<\|channel>thought/u.test(text);
 return {text:pending?'':text,thinking,pending};
}

self.onmessage=async({data:d})=>{try{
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
 const messages=d.messages.map(m=>({role:m.role,content:[{type:'text',text:m.content}]}));
 // Använd respektive modells egen chat-template, ingen thinking avsiktligt.
 const prompt=processor.apply_chat_template(messages,{add_generation_prompt:true,enable_thinking:false,tokenizer_kwargs:{enable_thinking:false}});
 // Kontrollera den renderade mallen, inte bara den begärda inställningen.
 let thinkingTemplateDiffers=null;
 try{thinkingTemplateDiffers=prompt!==processor.apply_chat_template(messages,{add_generation_prompt:true,enable_thinking:true,tokenizer_kwargs:{enable_thinking:true}})}catch{}
 const thoughtPrefix=prompt.match(/(<think>|<\|channel>thought)\s*$/u)?.[1]||'';
 const openThought=Boolean(thoughtPrefix);
 const inputs=isQwen?await processor(prompt):await processor(prompt,null,null,{add_special_tokens:false});
 const n=inputs.input_ids.dims.at(-1),inputMs=performance.now()-start;
 const limit=Math.min(220,Math.max(1,Number(d.maxNewTokens)||220));
 let rawStream='',firstTokenMs=null,firstTextMs=null,preview='',streamThinking=false;
 const streamer=typeof transformers.TextStreamer==='function'&&processor.tokenizer?new transformers.TextStreamer(processor.tokenizer,{
  skip_prompt:true,skip_special_tokens:false,
  token_callback_function:()=>{if(firstTokenMs===null)firstTokenMs=performance.now()-start},
  callback_function:piece=>{
   rawStream+=piece;
   const cleaned=visibleText(thoughtPrefix+rawStream);streamThinking||=cleaned.thinking;
   // En påbörjad tankekanal eller kontrollmarkör får inte strömmas.
   if(openThought||cleaned.pending||!cleaned.text||/[<>]/u.test(cleaned.text))return;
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
 const cleaned=visibleText(thoughtPrefix+(processor.batch_decode(output.slice(null,[n,null]),{skip_special_tokens:false})[0]||''));
 generating=false;
 send({type:'answer',request:d.request,answer:cleaned.text,tokens,ms:performance.now()-start,inputTokens:n,inputMs,firstTokenMs,firstTextMs,hitLimit:tokens>=limit,thinkingRequested:false,thinkingTemplateDiffers,openThought,thinkingEmitted:cleaned.thinking||streamThinking,streamAvailable:!!streamer});
 }
 }catch(e){loading=generating=false;send({type:'error',request:d.request,error:String(e?.message||e)})}};
