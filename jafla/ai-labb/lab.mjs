import {lessons,models,selectContext,questionBlocked,buildMessages,buildFastMessages,buildLinkMessages,buildVerifyMessages,renderMath,preparedHelp} from './context.mjs?v=20261217-11';
import {sourceBlocks,parseLinkDecision,candidateAnswer,parseVerification,isSolutionRequest,inspectAnswer,refusal,completedSentences,previewAnswer} from './guard.mjs?v=20261217-11';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),lesson=lessons[params.get('lesson')||'trig'],model=models[params.get('model')||'qwen'];
const review=params.get('review')==='1',thinking=!review&&params.get('thinking')!=='0';
const mode=review?'review':thinking?'think':'fast';
$('mode').value=mode;
$('mode').onchange=()=>{const url=new URL(location.href);url.searchParams.delete('review');url.searchParams.delete('thinking');if($('mode').value==='review')url.searchParams.set('review','1');if($('mode').value==='fast')url.searchParams.set('thinking','0');location.href=url.href};
$('mode-note').textContent=review?'Jämförelse med separat AI-granskning.':thinking?'En modellkörning med resonemang, samma korta elevsvar. Tankearbetet visas inte.':'En modellkörning utan avsiktligt resonemang. Läs färdiga meningar medan svaret skrivs.';
const frame=$('lesson'),visited=new Map(),history=[],results=[];
let worker=null,ready=false,busy=false,current=null,loadTime=0,last=null,request=0,sourceDocument=null,observer=null,scanTimer=null,pendingQuestion=null;
const status=t=>$('status').textContent=t;
for(const [id,l] of Object.entries(lessons))for(const [mid,m] of Object.entries(models)){const a=document.createElement('a');a.href='?lesson='+id+'&model='+mid+(review?'&review=1':thinking?'':'&thinking=0');a.textContent=l.title+' – '+m.label;$('links').append(a)}
if(!lesson||!model){status('Okänd testvariant. Välj en av de nio testvyerna.');throw Error('Okänd variant')}
$('variant').textContent=model.label+' · lärartest';$('active-model').textContent=model.label;$('lesson-title').textContent=lesson.title;
function buttons(){const ok=Boolean(current?.allowed);$('load').disabled=!ok||ready||busy||!navigator.gpu;$('ask').disabled=!ok||busy||!navigator.gpu||!$('question').value.trim();$('question').disabled=!ok||busy;$('stop').disabled=!worker;document.querySelectorAll('[data-question]').forEach(x=>x.disabled=!ok||busy)}
function paintParts(parts){$('answer').replaceChildren();for(const part of parts)$('answer').append('text' in part?document.createTextNode(part.text):renderMath(document,current.formulas[part.math].tree))}
function clearEvidence(){$('connection').hidden=true;$('evidence').textContent=''}
function clearHelp(){$('prepared-help').hidden=true;$('prepared-text').textContent=''}
function showHelp(){const help=preparedHelp(params.get('lesson')||'trig',current);clearHelp();if(help){$('prepared-text').textContent=help;$('prepared-help').hidden=false;}return help||''}
function clearDialog(){$('diagnostic').textContent='';clearEvidence();clearHelp();pendingQuestion=null;history.length=0;$('answer').textContent='Inget svar ännu.';$('metrics').textContent='';last=null;$('save').disabled=true;$('rating').value=''}
function abort(){const wasBusy=busy;pendingQuestion=null;request++;worker?.terminate();worker=null;ready=busy=false;$('progress').hidden=true;status('Modellen är avbruten eller frigjord.');if(wasBusy||$('answer').textContent==='Modellen arbetar …'||$('answer').textContent.startsWith('Startar Jafla'))$('answer').textContent='Avbrutet. Frågan finns kvar om du vill försöka igen.';buttons()}
function refresh(){try{
 const next=selectContext(frame.contentDocument,lesson);
 const changed=current?.index!==next.index||current?.allowed!==next.allowed;
 if(changed){if(busy)abort();clearDialog();$('question').value=''}else if(current?.text!==next.text){if(busy&&(last||pendingQuestion)){abort();clearDialog()}else if(last){clearDialog()}}
 current=next;
 if(next.allowed)visited.set(next.index,{title:next.title,text:next.text});else if(Number.isInteger(next.index))visited.delete(next.index);
 $('slide').textContent=next.index>=0?'Bild '+(next.index+1)+' · '+next.title:'Ingen verifierad bild';
 $('scope').textContent=next.allowed?'Utgår från synlig teori och relevanta förkunskaper. Ingen dold lösning.':next.reason;
 $('context').textContent=next.allowed?contextText():'Inget lektionsinnehåll skickas.';
 if(!navigator.gpu)status('WebGPU saknas. Prova Chrome/Edge på en kompatibel dator.');
 buttons();
 }catch(e){if(busy)abort();current=null;$('scope').textContent='Lektionskontexten är inte åtkomlig. AI spärrad.';$('context').textContent='';buttons()}}
function contextSnapshot(){
 const earlier=[...visited.entries()].filter(([i])=>i<current.index).sort((a,b)=>b[0]-a[0]).slice(0,review?3:1).map(([i,v])=>({index:i,title:v.title,text:v.text.slice(0,review?1100:600)}));
 const entries=[{index:current.index,title:current.title,text:current.text},...earlier],blocks=[];
 for(const entry of entries)for(const part of sourceBlocks(entry.text))blocks.push({id:'K'+(blocks.length+1),slide:entry.index+1,title:entry.title,text:review?part.text:part.text.replace(/\s+/gu,' ').trim()});
 const formulas=(current.formulas||[]).map((f,i)=>'[M'+(i+1)+'] '+f.text).join('\n');
 return {blocks,formulas,text:formatContext(blocks,formulas)};
}
function formatContext(blocks,formulas){return blocks.map(b=>'['+b.id+'] Bild '+b.slide+' – '+b.title+'\n'+b.text).join('\n\n')+'\n\nSynliga källformler på aktuell bild (endast dessa markörer):\n'+formulas}
function contextText(){return contextSnapshot().text}
function showEvidence(blocks){$('connection').hidden=!blocks.length;$('evidence').textContent=blocks.map(b=>'Bild '+b.slide+' – '+b.title+'\n'+b.text).join('\n\n')}
function finishAnswer({reason,parts,selected=[],modelAnswer='',rawAnswer='',verified=false}){
 busy=false;clearEvidence();clearHelp();
 let answer;
 if(parts){if(last.previewMs==null)last.previewMs=performance.now()-last.started;paintParts(parts);answer=$('answer').textContent;status(verified?'Ogranskat modellsvar – AI:s källkontroll och formatkontroll passerade.':(selected.length?'Ogranskat modellsvar – käll-ID och format kontrollerade; ingen separat AI-granskning.':'Ogranskat modellsvar – format kontrollerat, käll-ID saknas; ingen separat AI-granskning.'));history.push({q:last.question,a:modelAnswer});if(history.length>2)history.shift();showEvidence(selected)}
 else{answer=reason==='solution'&&!last.solutionRequest?'Den extra AI-granskningen bedömde att förklaringen riskerade att avslöja en lösning. Det betyder inte att du har bett om facit.':reason==='solution'&&selected.length?'Jag hittar en koppling till teorin på bild '+selected[0].slide+'. '+refusal.solution:(reason==='thinking'?'Modellen hann inte lämna en tydligt avgränsad förklaring efter sitt resonemang. Prova direktläget.':reason==='incomplete'?'Modellen hann inte avsluta förklaringen. Prova att fråga om en mindre del av bilden.':refusal[reason]||refusal.protocol);$('answer').textContent=answer;status(reason==='outside'?'AI:n hittade ingen lektionskoppling.':reason==='solution'?(last.solutionRequest?'AI:n hittade en koppling – ingen lösning lämnas ut.':'AI-granskaren stoppade förklaringen – inte en bedömning av din fråga.'):'Modellsvar spärrat: '+reason+'.');if(reason==='solution')showEvidence(selected)}
 const fallback=!parts&&['ungrounded','format','protocol','incomplete','thinking'].includes(reason)&&!last.solutionRequest?showHelp():'';
 const t=last.timings[0]||{},first=last.previewMs??null,seconds=n=>(n/1000).toFixed(2)+' s';
 $('metrics').textContent=model.label+' · '+(review?'Extra granskning':thinking?'Resonemang':'Direkt')+' · Svarstid: '+seconds(last.ms)+(first!==null?' · första läsbara mening: '+seconds(first):'')+(Number.isFinite(t.firstTokenMs)?' · första token: '+seconds(t.firstTokenMs):'')+(Number.isFinite(t.inputTokens)?' · '+t.inputTokens+' indatatokens':'')+' · '+last.tokens+' genererade tokens · '+last.timings.length+' modellkörning(ar) · laddning: '+(loadTime/1000).toFixed(1)+' s'+(last.truncated?' · avbruten slutmening borttagen':'');
 last={...last,answer,rawAnswer,guard:parts?(verified?'passed':'format-only'):reason,verified,mode,selectedSources:selected,preparedHelp:fallback,loadMs:loadTime};delete last.candidate;results.push(last);$('diagnostic').textContent=JSON.stringify(last.attempts,null,2);$('save').disabled=false;$('export').disabled=false;buttons();
}
function schedule(){clearTimeout(scanTimer);scanTimer=setTimeout(refresh,100)}
frame.addEventListener('load',()=>{observer?.disconnect();clearDialog();visited.clear();try{sourceDocument=frame.contentDocument;observer=new MutationObserver(schedule);observer.observe(sourceDocument.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden','style','open']});sourceDocument.addEventListener('input',schedule,true);sourceDocument.addEventListener('change',schedule,true);sourceDocument.addEventListener('click',schedule,true)}catch{}refresh()});
frame.src=new URL('../../'+lesson.path,location.href).href;
$('question').addEventListener('input',()=>{if(pendingQuestion&&pendingQuestion.q!==$('question').value.trim())pendingQuestion=null;buttons()});
document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{$('question').value=b.dataset.question;buttons();if(!review&&!$('ask').disabled)$('ask').click();else $('question').focus()});
$('question').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&!$('ask').disabled){e.preventDefault();$('ask').click()}});
$('clear').onclick=()=>{if(busy)abort();clearDialog();$('question').value='';buttons()};
$('stop').onclick=abort;
function startModel(){
 refresh();if(!current?.allowed||!navigator.gpu||busy||ready)return;
 busy=true;buttons();const start=performance.now();
 try{worker=new Worker(new URL('worker.mjs?v=20261217-11',location.href),{type:'module'})}catch(e){modelError(e.message);return}
 const activeWorker=worker;
 worker.onerror=e=>{if(worker!==activeWorker)return;modelError(e.message)};
 worker.onmessage=e=>{if(worker!==activeWorker)return;const d=e.data;
 if(d.type==='progress'){status(d.text);if(Number.isFinite(d.percent)){$('progress').hidden=false;$('progress').value=d.percent}}
 if(d.type==='ready'){refresh();if(worker!==activeWorker)return;ready=true;busy=false;loadTime=performance.now()-start;$('progress').hidden=true;status('Modellen är laddad lokalt.');buttons();const pending=pendingQuestion;pendingQuestion=null;if(pending&&current?.allowed&&pending.index===current.index&&pending.context===contextText()&&pending.q===$('question').value.trim())$('ask').click();else if(pending)$('answer').textContent='Lektionsinnehållet ändrades. Ställ frågan igen.'}
 if(d.type==='error'){if(d.request!==undefined&&d.request!==request)return;modelError(d.error)}
 if(d.type==='preview'&&!review&&busy&&d.request===request&&last?.stage==='explain'&&!last.solutionRequest){
  refresh();
  if(worker!==activeWorker||!busy||!current?.allowed||!last||last.index!==current.index||last.context!==contextText())return;
  const candidate=previewAnswer(d.answer,last.blocks,current.formulas||[],params.get('lesson')||'trig',last.context);
  if(candidate){
   if(last.previewMs==null)last.previewMs=performance.now()-last.started;
   paintParts(candidate.parts);status('Ogranskad förklaring skrivs …');
  }
 }
 if(d.type==='answer'&&d.request===request){
  refresh();if(worker!==activeWorker||!current?.allowed||!last||last.index!==current.index||last.context!==contextText()){busy=false;clearDialog();buttons();return}
  last.ms+=Number(d.ms)||0;last.tokens+=Number(d.tokens)||0;last.timings.push({stage:last.stage,ms:Number(d.ms)||0,tokens:Number(d.tokens)||0,inputTokens:d.inputTokens,inputMs:d.inputMs,firstTokenMs:d.firstTokenMs,firstTextMs:d.firstTextMs,hitLimit:d.hitLimit,thinkingRequested:d.thinkingRequested,thinkingBoundary:d.thinkingBoundary,thinkingTemplateDiffers:d.thinkingTemplateDiffers,openThought:d.openThought,thinkingEmitted:d.thinkingEmitted,streamAvailable:d.streamAvailable});
  const raw=String(d.answer??'').trim();
  last.attempts.push({...last.timings.at(-1),answer:raw});
  if(last.stage==='link'){
   const decision=parseLinkDecision(raw,last.blocks);
   if(!decision.ok){if(retryStage())return;finishAnswer({reason:'protocol',rawAnswer:raw});return}
   if(!decision.connected){finishAnswer({reason:'outside',rawAnswer:raw});return}
   finishAnswer({reason:'solution',selected:last.blocks.filter(b=>decision.ids.includes(b.id)),rawAnswer:raw});return
  }
  if(last.stage==='verify'){
   const candidate=last.candidate,decision=parseVerification(raw,candidate.sources);
   if(!decision.ok){if(retryStage())return;delete last.candidate;finishAnswer({reason:'protocol',rawAnswer:candidate.rawAnswer});return}
   delete last.candidate;
   const selected=candidate.sources.filter(b=>decision.ids?.includes(b.id));
   if(decision.supported){finishAnswer({parts:candidate.parts,selected,modelAnswer:candidate.modelAnswer,rawAnswer:candidate.rawAnswer,verified:true});return}
   finishAnswer({reason:decision.reason,selected,rawAnswer:candidate.rawAnswer});return
  }
  if(thinking&&d.thinkingRequested===true&&!d.thinkingBoundary){finishAnswer({reason:'thinking',rawAnswer:''});return}
  const decision=candidateAnswer(raw,last.blocks);
  if(!decision.ok){if(retryStage())return;finishAnswer({reason:'protocol',rawAnswer:raw});return}
  if(!decision.connected){finishAnswer({reason:'outside',rawAnswer:raw});return}
  if(!review&&d.hitLimit){const complete=completedSentences(decision.answer);if(!complete){finishAnswer({reason:'incomplete',rawAnswer:raw});return}if(complete!==decision.answer){last.truncated=true;decision.answer=complete}}
  const verdict=inspectAnswer(params.get('lesson')||'trig',decision.answer,last.context,current.formulas||[]);
  if(!verdict.ok){if(retryStage())return;finishAnswer({reason:verdict.reason,rawAnswer:raw});return}
  // Ett svar utan formell källrubrik får prövas mot hela det tillåtna
  // underlaget. Verifieraren måste då själv identifiera en faktisk källa.
  const sources=decision.ids.length?last.blocks.filter(b=>decision.ids.includes(b.id)):last.blocks;
  if(!review){finishAnswer({parts:verdict.parts,selected:decision.ids.length?sources:[],modelAnswer:decision.answer,rawAnswer:raw});return}
  last.candidate={parts:verdict.parts,sources,modelAnswer:decision.answer,rawAnswer:raw};
  last.stage='verify';last.retried=false;sendStage(false);

 }
 };status('Startar Jafla lokalt – första gången kan flera GB behöva laddas ned.');try{worker.postMessage({type:'load',model:model.id,dtype:model.dtype,revision:model.revision})}catch(e){modelError(e.message)}buttons()
}
function modelError(message){pendingQuestion=null;request++;worker?.terminate();worker=null;ready=busy=false;$('progress').hidden=true;status('Modellfel: '+message);$('answer').textContent='Jafla kunde inte starta eller slutföra svaret. Frågan finns kvar. Tryck på Fråga Jafla för att försöka igen.';if(current?.allowed&&!isSolutionRequest($('question').value,questionBlocked($('question').value)))showHelp();buttons()}
function sendStage(retry){
 const stage=last.stage;
 let messages,maxNewTokens;
 if(stage==='link'){
  status(retry?'Prövar lektionskopplingen igen …':'AI:n försöker koppla frågan till lektionen …');
  messages=buildLinkMessages(lesson.title,last.context,last.question,history,retry);maxNewTokens=24;
 }else if(stage==='verify'){
  status(retry?'Kontrollerar källkopplingen igen …':'Kontrollerar förklaringen mot lektionsinnehållet …');
  messages=buildVerifyMessages(lesson.title,formatContext(last.candidate.sources,last.formulas),last.question,last.candidate.modelAnswer,history,retry);maxNewTokens=24;
 }else{
  status(retry?'Försöker formulera en enklare förklaring …':thinking?'Jafla tänker – svaret visas successivt …':'Jafla förklarar …');
  messages=review?buildMessages(lesson.title,last.context,last.question,history,{retry}):buildFastMessages(lesson.title,last.context,last.question,history);maxNewTokens=review?112:thinking?384:128;
 }
 worker.postMessage({type:'ask',request,messages,maxNewTokens,stage,retry,stream:!review&&stage==='explain',thinking:thinking&&stage==='explain'});
}
function retryStage(){if(!review||last.retried)return false;last.retried=true;sendStage(true);return true}
$('load').onclick=startModel;
$('ask').onclick=()=>{
 refresh();if(!current?.allowed||busy)return;
 const q=$('question').value.trim();if(!q)return;
 const snapshot=contextSnapshot(),context=snapshot.text;
 if(!snapshot.blocks.length){status('Inget tillåtet lektionsunderlag.');return}
 if(!ready){if(!navigator.gpu){status('WebGPU saknas. Prova Chrome/Edge på en kompatibel dator.');return}clearDialog();pendingQuestion={q,index:current.index,context};$('answer').textContent='Startar Jafla lokalt … Din fråga behandlas automatiskt när modellen är klar.';startModel();return}
 pendingQuestion=null;clearEvidence();clearHelp();$('metrics').textContent='';$('rating').value='';busy=true;request++;$('save').disabled=true;
 last={lesson:lesson.title,model:model.id,revision:model.revision,index:current.index,title:current.title,question:q,context,blocks:snapshot.blocks,formulas:snapshot.formulas,solutionRequest:isSolutionRequest(q,questionBlocked(q)),stage:'explain',retried:false,started:performance.now(),previewMs:null,ms:0,tokens:0,timings:[],attempts:[],at:new Date().toISOString()};
 $('answer').textContent='Modellen arbetar …';if(last.solutionRequest)last.stage='link';sendStage(false);buttons()
};
$('save').onclick=()=>{if(last){last.rating=$('rating').value;status('Bedömningen sparad i denna flik.')}};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify({format:'Jafla-AI-labb-3',results},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='jafla-ai-labb-'+model.label.replaceAll(' ','-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
window.addEventListener('pagehide',()=>worker?.terminate());
buttons();