import {lessons,models,selectContext,questionBlocked,buildMessages,renderMath} from './context.mjs?v=20261217-3';
import {scopeDecision,inspectAnswer,refusal} from './guard.mjs?v=20261217-3';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),lesson=lessons[params.get('lesson')||'trig'],model=models[params.get('model')||'qwen'];
const frame=$('lesson'),visited=new Map(),history=[],results=[];
let worker=null,ready=false,busy=false,current=null,loadTime=0,last=null,request=0,sourceDocument=null,observer=null,scanTimer=null,pendingQuestion=null;
const status=t=>$('status').textContent=t;
for(const [id,l] of Object.entries(lessons))for(const [mid,m] of Object.entries(models)){const a=document.createElement('a');a.href='?lesson='+id+'&model='+mid;a.textContent=l.title+' – '+m.label;$('links').append(a)}
if(!lesson||!model){status('Okänd testvariant. Välj en av de sex testvyerna.');throw Error('Okänd variant')}
$('variant').textContent=model.label+' · lärartest';$('lesson-title').textContent=lesson.title;
function buttons(){const ok=Boolean(current?.allowed);$('load').disabled=!ok||ready||busy||!navigator.gpu;$('ask').disabled=!ok||busy||!$('question').value.trim();$('question').disabled=!ok;$('stop').disabled=!worker;document.querySelectorAll('[data-question]').forEach(x=>x.disabled=!ok||busy)}
function clearDialog(){pendingQuestion=null;history.length=0;$('answer').textContent='Inget svar ännu.';$('metrics').textContent='';last=null;$('save').disabled=true;$('rating').value=''}
function abort(){pendingQuestion=null;request++;worker?.terminate();worker=null;ready=busy=false;$('progress').hidden=true;status('Modellen är avbruten eller frigjord.');buttons()}
function refresh(){try{
 const next=selectContext(frame.contentDocument,lesson);
 const changed=current?.index!==next.index||current?.allowed!==next.allowed;
 if(changed){if(busy)abort();clearDialog();$('question').value=''}else if(current?.text!==next.text){if(busy&&last){abort();clearDialog()}else if(last){clearDialog()}}
 current=next;
 if(next.allowed)visited.set(next.index,{title:next.title,text:next.text});else if(Number.isInteger(next.index))visited.delete(next.index);
 $('slide').textContent=next.index>=0?'Bild '+(next.index+1)+' · '+next.title:'Ingen verifierad bild';
 $('scope').textContent=next.allowed?'Synlig teori och tidigare besökta tillåtna teoribilder. Ingen dold lösning.':next.reason;
 $('context').textContent=next.allowed?contextText():'Inget lektionsinnehåll skickas.';
 if(!navigator.gpu)status('WebGPU saknas. Prova Chrome/Edge på en kompatibel dator.');
 buttons();
 }catch(e){if(busy)abort();current=null;$('scope').textContent='Lektionskontexten är inte åtkomlig. AI spärrad.';$('context').textContent='';buttons()}}
function contextText(){const earlier=[...visited.entries()].filter(([i])=>i<current.index).sort((a,b)=>b[0]-a[0]).slice(0,3).map(([i,v])=>'Tidigare bild '+(i+1)+' – '+v.title+'\n'+v.text.slice(0,1100));return 'Aktuell bild '+(current.index+1)+' – '+current.title+'\n'+current.text+'\n'+earlier.join('\n\n')+'\nSynliga källformler (använd endast dessa markörer):\n'+(current.formulas||[]).map((f,i)=>'[M'+(i+1)+'] '+f.text).join('\n')}
function schedule(){clearTimeout(scanTimer);scanTimer=setTimeout(refresh,100)}
frame.addEventListener('load',()=>{observer?.disconnect();clearDialog();visited.clear();try{sourceDocument=frame.contentDocument;observer=new MutationObserver(schedule);observer.observe(sourceDocument.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden','style','open']});sourceDocument.addEventListener('input',schedule,true);sourceDocument.addEventListener('change',schedule,true);sourceDocument.addEventListener('click',schedule,true)}catch{}refresh()});
frame.src=new URL('../../'+lesson.path,location.href).href;
$('question').addEventListener('input',()=>{if(pendingQuestion&&pendingQuestion.q!==$('question').value.trim())pendingQuestion=null;buttons()});
document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{$('question').value=b.dataset.question;buttons();$('question').focus()});
$('clear').onclick=()=>{if(busy)abort();clearDialog();$('question').value='';buttons()};
$('stop').onclick=abort;
$('load').onclick=()=>{
 refresh();if(!current?.allowed||!navigator.gpu||busy||ready)return;
 busy=true;const start=performance.now();worker=new Worker(new URL('worker.mjs',location.href),{type:'module'});
 const activeWorker=worker;
 worker.onerror=e=>{if(worker!==activeWorker)return;status('Modellfel: '+e.message);worker?.terminate();worker=null;ready=busy=false;$('progress').hidden=true;buttons()};
 worker.onmessage=e=>{if(worker!==activeWorker)return;const d=e.data;
 if(d.type==='progress'){status(d.text);if(Number.isFinite(d.percent)){$('progress').hidden=false;$('progress').value=d.percent}}
 if(d.type==='ready'){ready=true;busy=false;loadTime=performance.now()-start;$('progress').hidden=true;status('Modellen är laddad lokalt.');buttons();const pending=pendingQuestion;pendingQuestion=null;if(pending&&current?.allowed&&pending.index===current.index&&pending.context===contextText()&&pending.q===$('question').value.trim())$('ask').click()}
 if(d.type==='error'){if(d.request!==undefined&&d.request!==request)return;status('Modellfel: '+d.error);busy=false;$('progress').hidden=true;if(!ready){worker?.terminate();worker=null}buttons()}
 if(d.type==='answer'&&d.request===request){refresh();if(worker!==activeWorker||!current?.allowed||!last||last.index!==current.index||last.context!==contextText()){busy=false;clearDialog();buttons();return}busy=false;const rawAnswer=d.answer.trim(), verdict=inspectAnswer(params.get('lesson')||'trig',rawAnswer,last.context,current.formulas||[]);let answer;if(verdict.ok){$('answer').replaceChildren();for(const part of verdict.parts){$('answer').append('text' in part?document.createTextNode(part.text):renderMath(document,current.formulas[part.math].tree));}answer=$('answer').textContent;status('Ogranskat modellsvar – passerade lokal kontroll.');}else{answer=refusal[verdict.reason];$('answer').textContent=answer;status('Modellsvar spärrat: '+verdict.reason+'.');}$('metrics').textContent='Svarstid: '+(d.ms/1000).toFixed(2)+' s · '+d.tokens+' genererade tokens · laddning: '+(loadTime/1000).toFixed(1)+' s';last={...last,answer,rawAnswer,guard:verdict.ok?'passed':verdict.reason,ms:d.ms,tokens:d.tokens,loadMs:loadTime};if(verdict.ok){history.push({q:last.question,a:rawAnswer});if(history.length>2)history.shift();}results.push(last);$('save').disabled=false;$('export').disabled=false;buttons()}
 };status('Laddar modellfiler – kan vara flera GB.');worker.postMessage({type:'load',model:model.id,dtype:model.dtype,revision:model.revision});buttons()
};
$('ask').onclick=()=>{
 refresh();if(!current?.allowed||busy)return;
 const q=$('question').value.trim();if(!q)return;
 const context=contextText();const decision=scopeDecision(params.get('lesson')||'trig',q,context,{blocked:questionBlocked(q)});if(!decision.ok){clearDialog();$('answer').textContent=refusal[decision.reason];status(decision.reason==='clarify'?'Behöver ett förtydligande – AI:n anropades inte.':'Frågan spärrad lokalt – AI:n anropades inte.');last={lesson:lesson.title,model:model.id,index:current.index,question:q,context,answer:refusal[decision.reason],guard:decision.reason,ms:0};results.push(last);$('save').disabled=false;$('export').disabled=false;return}
 if(!ready){clearDialog();pendingQuestion={q,index:current.index,context};$('answer').textContent='Jag hjälper dig gärna med '+current.title.toLowerCase()+'. Klicka på Ladda AI-modellen, så får du hjälp med frågan när modellen är klar. Din fråga finns kvar.';status('Frågan hör till lektionen – AI-modellen behöver laddas först.');return}pendingQuestion=null;const messages=buildMessages(lesson.title,context,q,history);
 busy=true;request++;$('save').disabled=true;last={lesson:lesson.title,model:model.id,revision:model.revision,index:current.index,title:current.title,question:q,context,at:new Date().toISOString()};$('answer').textContent='Modellen arbetar …';status('Genererar lokalt …');worker.postMessage({type:'ask',request,messages});buttons()
};
$('save').onclick=()=>{if(last){last.rating=$('rating').value;status('Bedömningen sparad i denna flik.')}};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify({format:'Jafla-AI-labb-1',results},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='jafla-ai-labb-'+model.label.replaceAll(' ','-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
window.addEventListener('pagehide',()=>worker?.terminate());
buttons();