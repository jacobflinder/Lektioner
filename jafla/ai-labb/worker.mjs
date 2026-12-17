// Lokal WebGPU-inferens. Ingen fjärrgenerering eller reserv-API.
let processor,model,transformers,isQwen=false,loading=false,generating=false;
const send=data=>self.postMessage(data);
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
 const inputs=isQwen?await processor(prompt):await processor(prompt,null,null,{add_special_tokens:false});
 const output=await model.generate({...inputs,max_new_tokens:Math.min(220,Math.max(1,Number(d.maxNewTokens)||220)),do_sample:Boolean(d.retry),...(d.retry?{temperature:0.4,top_p:0.9,top_k:20}:{})});
 const n=inputs.input_ids.dims.at(-1),tokens=output.dims.at(-1)-n;
 let answer=processor.batch_decode(output.slice(null,[n,null]),{skip_special_tokens:false})[0]||'';
 // Avlägsna endast modellens kända kontrollmarkörer. En tom sluttext
 // får hanteras som formatfel och prövas igen av klienten, inte som avslag.
 answer=answer.replace(/[\s\S]*<\/think>/u,'').replace(/<\|channel>thought[\s\S]*?<channel\|>/gu,'').replace(/<\|channel>final<channel\|>/gu,'').replace(/<\|(?:im_end|im_start|endoftext|eot_id|end_of_turn)\|>|<end_of_turn>|<eos>/gu,'').trim();
 if(/<think>|<\|channel>thought/u.test(answer))answer='';
 generating=false;
 send({type:'answer',request:d.request,answer,tokens,ms:performance.now()-start});
 }
 }catch(e){loading=generating=false;send({type:'error',request:d.request,error:String(e?.message||e)})}};
