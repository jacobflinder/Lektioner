'use strict';
const $=id=>document.getElementById(id);
function questionReady(ready){if(!liveSource)return;const input=$('jafla-free-question'),ask=input?.closest('.jafla-query')?.querySelector('button');if(input)input.disabled=!ready;if(ask)ask.disabled=!ready;}
const lessonId=new URL(location.href).searchParams.get('lesson'),liveSource=lessonId?.startsWith('live-')===true;
let fyTaskSerial=500000,fyLastTask=null;
let current=null,mode=null,viewGeneration=0,serial=0,frame=null,sourceRows=[],sourceSignature='',positiveFaceIndex=0;const liveGuideRows=[];
const encourage=()=>setFace(5),celebrate=()=>setFace([3,4,6][positiveFaceIndex++%3]);
const origin=location.origin;
const localFile=location.protocol==='file:';
const messageTarget=localFile?'*':origin;
const shownTasks=new Set(),practiceViews=new Map();
const send=(type,extra={})=>{if(parent!==window)parent.postMessage({type,...extra},messageTarget)};
function text(tag,value){const el=document.createElement(tag);if(tag==='p')el.innerHTML=value;else el.textContent=value;return el}
function plain(tag,value){const el=document.createElement(tag);el.textContent=value;return el}
function math(value){if(!value)return null;const el=document.createElement('div');el.className='math-lines';el.innerHTML=value;return el}
function appendStep(host,step,index){
 celebrate();
 const label=typeof step==='string'?step:step?.text||'';
 host.append(plain('p','Steg '+index+': '+label));
 if(step&&typeof step==='object'&&step.math){const equations=math(step.math);if(equations)host.append(equations)}
 if(globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)])Fy1QuestionSupport.point(host.lastElementChild);
}
function clear(){viewGeneration++;frame=null;$('practice-host').hidden=true;for(const entry of practiceViews.values())entry.view.hidden=true;$('message').replaceChildren();for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode))}
function renderQuestionBank(row){
 const host=$('slide-questions');if(!host)return;host.replaceChildren();host.hidden=true;
 if(!Array.isArray(row.questions)||!row.questions.length)return;
 host.hidden=false;
 host.append(text('h2',row.workLabel?'Stöd i eget arbete':'Frågor till den här bilden'));
 if(row.workLabel)host.append(plain('p',row.workLabel));
 const list=document.createElement('div');list.className='jafla-slide-question-list';
 row.questions.forEach((question,i)=>{
  const button=text('button',(row.questions.length>1?'Fråga '+(i+1)+' · ':'')+(question.label||'Visa frågan'));
  button.type='button';button.disabled=!!row.protected&&!question.requiresAttempt;button.addEventListener('click',()=>showSlideQuestion(question));list.append(button);
 });
 host.append(list);
}
function setContext(index,reset=false,title=null,count=null,rows=null){
 if(liveSource&&Array.isArray(rows)){
  const next=rows.slice(0,60).map(r=>({title:String(r?.title||'').slice(0,250),body:String(r?.body||'').slice(0,6000),formulas:(Array.isArray(r?.formulas)?r.formulas:[]).slice(0,6).map(value=>String(value||'').slice(0,6000)),protected:r?.protected===true}));
  const signature=JSON.stringify(next);
  if(signature!==sourceSignature){
   sourceRows=next;sourceSignature=signature;
   globalThis.J15NormTasks?.mountConcepts(document.querySelector('main'),lessonId,sourceRows,index=>send('j15-guide-nav',{index}));
   const authored=globalThis.J15LiveSlides?.[lessonId]||[];
   liveGuideRows.splice(0,liveGuideRows.length,...sourceRows.map((r,i)=>{
    const a=authored[i],stepText=steps=>(steps||[]).map(step=>typeof step==='string'?step:step?.text);return {title:r.title.replace(/\bSocrative\b/giu,'klassfråga'),protected:a?.protected===true||r.protected===true,body:[r.body,a?.focus,...(a?.questions||[]).flatMap(q=>[q.prompt,...stepText(q.stages||q.steps)]),a?.worked?.prompt,...stepText(a?.worked?.stages||a?.worked?.steps)].filter(Boolean).join(' ')};
   }));
  }
 }
 const authoredRows=globalThis.J15LiveSlides?.[lessonId]||null;
 const sourceHelpRows=liveSource&&sourceRows.length&&globalThis.J15SourceLessonHelp?.row
  ?sourceRows.map((source,i)=>{const row=globalThis.J15SourceLessonHelp.row(source,i,lessonId);return globalThis.J15NormTasks?.decorate(lessonId,row,source,i)||row}):null;
 const rowsNow=liveSource?(authoredRows||sourceHelpRows):J15Slides[lessonId],sourceRow=rowsNow?.[index];
 const norm=s=>typeof s==='string'?s.replace(/\s+/g,' ').trim():'';
 const aligned=!liveSource||(Array.isArray(rowsNow)&&sourceRows.length===rowsNow.length&&norm(sourceRows[index]?.title)===norm(sourceRow?.title));
 if(!sourceRow||count!==rowsNow.length||norm(title)!==norm(sourceRow.title)||!aligned){
  current=null;mode=null;questionReady(false);practiceViews.clear();$('practice-host').replaceChildren();const questionHost=$('slide-questions');if(questionHost){questionHost.replaceChildren();questionHost.hidden=true}clear();$('context').textContent='Hjälpen behöver uppdateras för den här bilden.';$('guard').hidden=true;for(const b of document.querySelectorAll('[data-mode]'))b.disabled=true;$('message').append(text('p','Fortsätt med lektionsmaterialet. Den här bildens Jafla-frågor behöver kontrolleras.'));return;
 }
 const row=liveSource?{...sourceRow,index,protected:sourceRow.protected===true||sourceRows[index]?.protected===true}:sourceRow;
 if(current?.index===index&&current.protected===row.protected&&!reset)return;
 current={...row,index};mode=null;questionReady(true);practiceViews.clear();$('practice-host').replaceChildren();clear();$('context').textContent='Bild '+(index+1)+' · '+row.title;$('guard').hidden=!row.protected;
 renderQuestionBank(row);
 for(const b of document.querySelectorAll('[data-mode]')){b.hidden=false;b.disabled=row.protected&&!['summary','prior'].includes(b.dataset.mode);}
 $('message').append(text('p',row.workLabel?'Välj en fråga eller öppna ett stöd. Jafla visar den här bildens figur tillsammans med lösningen.':'Välj ett stöd eller en fråga om innehållet på bilden.'));
}
function mountPractice(kind,model){
 $('practice-host').hidden=false;
 if(practiceViews.has(kind)){const saved=practiceViews.get(kind);saved.view.hidden=false;frame=saved.frame;return}
 const view=document.createElement('div');view.className='practice-view';$('practice-host').append(view);
 const saved={view,frame:null};practiceViews.set(kind,saved);
 const row=current;
 const sourceLesson=lessonId;
 if(model.topic===null){
  sourceFigure();
  const exercise=row.worked||row.questions?.[0],steps=exercise?.stages||exercise?.steps||[];
  if(!exercise){view.append(text('p',model.challenge||'Välj en fråga från den här bilden.'));return}
  if(exercise.label)view.append(plain('p',exercise.label));
  view.append(plain('p',exercise.prompt||model.challenge||'Lös uppgiften.'));
  const label=text('label',(kind==='test'||exercise.requiresAttempt)?'Skriv ditt eget första försök innan du visar lösningen.':'Skriv ett första steg om du vill.'),input=document.createElement('textarea');input.setAttribute('aria-label','Mitt första lösningsförsök');label.append(input);view.append(label);
  const stages=document.createElement('div');stages.className='stages';view.append(stages);
  const button=text('button','Visa första steget');button.type='button';let index=0;
  const locked=kind==='test'||exercise.requiresAttempt;button.disabled=locked;
  if(locked)input.addEventListener('input',()=>{if(input.value.trim())encourage();button.disabled=!input.value.trim()});
  button.onclick=()=>{if(index<steps.length){appendStep(stages,steps[index],index+1);index++;if(!row.protected&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)])Fy1QuestionSupport.notify('j18-fy-shown',row.index,{step:Math.min(7,index-1)});button.disabled=index===steps.length;button.textContent=button.disabled?'Alla lösningssteg visas':'Visa nästa steg'}};
  view.append(button);return;
 }
 let version=kind==='example'?0:++serial;
 let proposed=task(sourceLesson,model.topic,version);
 if(kind==='test'){for(let i=0;i<4&&shownTasks.has(proposed.prompt);i++){version=++serial;proposed=task(sourceLesson,model.topic,version)}}
 const repeated=shownTasks.has(proposed.prompt);shownTasks.add(proposed.prompt);
 const base=new URL('index.html',location.href);base.hash=sourceLesson;base.searchParams.set('embedded','1');base.searchParams.set('topic',String(model.topic));base.searchParams.set('serial',String(version));base.searchParams.set('mode',kind);base.searchParams.set('repeat',repeated?'1':'0');
 frame=document.createElement('iframe');frame.title=kind==='test'?'Eget försök utan hjälp':'Övning till '+current.title;frame.src=base.href;frame.dataset.generation=String(viewGeneration);saved.frame=frame;view.append(frame);
}
function showSlideQuestion(question){
 if(!current||current.protected&&!question.requiresAttempt)return;
 mode='question';clear();setFace(1);const out=$('message');
 out.append(text('h2',question.label||'Fråga till bilden'));sourceFigure();
 const explanation=document.createElement('div');explanation.className='jafla-source-explanation';
 explanation.append(text('h3',current.title),plain('p',question.prompt||'Förklara innehållet på bilden.'));
 const steps=question.stages||question.steps||[],stages=document.createElement('div');stages.className='stages';explanation.append(stages);
 const button=text('button','Visa första steget');button.type='button';let index=0;
 if(question.requiresAttempt){
  const label=text('label','Skriv ditt eget försök innan du öppnar lösningen.'),input=document.createElement('textarea');input.setAttribute('aria-label','Mitt första försök');label.append(input);explanation.append(label);button.disabled=true;
  input.addEventListener('input',()=>{if(input.value.trim())encourage();button.disabled=!input.value.trim()});
 }
 button.onclick=()=>{if(index<steps.length){appendStep(stages,steps[index],index+1);index++;if(!current.protected&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)])Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:Math.min(7,index-1)});button.disabled=index===steps.length;button.textContent=button.disabled?'Alla lösningssteg visas':'Visa nästa steg'}};
 explanation.append(button);if(question.figure){const illustration=document.createElement('div');illustration.className='norm-example-figure';illustration.innerHTML=question.figure;out.append(illustration)}out.append(explanation);
}
function sourceFigure(){const fig=document.createElement('div');fig.id='source-figure';fig.hidden=true;$('message').insertBefore(fig,$('message').querySelector('h2')?.nextSibling||null);send('j15-request-figure',{index:current.index,generation:viewGeneration})}
function show(kind){
 if(!current||current.protected&&!['summary','prior'].includes(kind))return;
 if(!current.protected&&['summary','prior','explain','example'].includes(kind)&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)])Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:0});
 mode=kind;clear();setFace(['practice','test','challenge'].includes(kind)?2:1);const m={...J15Models[current.model],...(current.support||{}),...(current.practiceTopic!==undefined?{topic:current.practiceTopic}:{})},out=$('message');
 const labels={difficult:'Vi tar det steg för steg',explain:'Förklaring till bilden',summary:'Det viktigaste här',prior:'Det här behöver du kunna',example:'Ett enklare exempel',practice:'Din egen uppgift',test:'Pröva utan hjälp',challenge:'Gå ett steg längre'};
 out.append(text('h2',labels[kind]));
 if(kind==='summary'){out.append(text('p',m.summary),text('p',current.focus));const formula=math(m.formula);if(formula)out.append(formula);if(!current.protected)sourceFigure();return}
 if(kind==='prior'){out.append(text('p',m.prior));if(!current.protected)sourceFigure();return}
 if(kind==='difficult'){
  const steps=m.stages||[m.prior,m.explain,current.focus];let index=0;
  const attemptLabel=text('label','Skriv ett eget första steg eller markera vad som är givet innan du öppnar förklaringen.');
  const attempt=document.createElement('textarea');attempt.setAttribute('aria-label','Mitt första steg i lösningen');attemptLabel.append(attempt);
  const list=document.createElement('div');list.className='stages';const button=text('button','Visa första steget');button.type='button';button.disabled=true;
  attempt.addEventListener('input',()=>{if(attempt.value.trim())encourage();button.disabled=!attempt.value.trim()});
  const next=()=>{
   celebrate();
   const step=steps[index++],label=typeof step==='string'?step:step?.text||'';
   list.append(text('p','Steg '+index+': '+label));if(globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)]){Fy1QuestionSupport.point(list.lastElementChild);Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:Math.min(7,index-1)})}
   if(step&&typeof step==='object'&&step.math){const equations=math(step.math);if(equations)list.append(equations)}
   button.disabled=index===steps.length;button.textContent=button.disabled?'Alla delar visas':'Visa nästa steg';
  };
  out.append(attemptLabel,list,button);button.onclick=next;sourceFigure();return;
 }
 if(kind==='explain'){
  out.append(text('p',current.focus),text('p',m.explain));const formula=math(m.formula);if(formula)out.append(formula);
  const b=text('button','Till lektionsbilden');b.type='button';b.onclick=()=>send('j15-view-slide');out.append(b);sourceFigure();return;
 }
 if(kind==='challenge'){
  out.append(text('p',m.challenge));const details=document.createElement('details');details.append(text('summary','Visa motiveringen'),text('p',m.answer));out.append(details);sourceFigure();return;
 }
 if(kind==='example'){
  out.append(text('p',m.prior));const formula=math(m.formula);if(formula)out.append(formula);out.append(text('p','Försök själv och öppna sedan ett lösningssteg i taget.'));sourceFigure();
 }
 if(kind==='practice'){if(current.workLabel)out.append(text('p',current.workLabel));out.append(text('p','Försök själv. Öppna lösningsstegen ett i taget.'));sourceFigure();}
 if(kind==='test'){out.append(text('p','Börja med ett eget försök. Lösningsstegen öppnas efter att du skrivit ett svar.'));sourceFigure();}
 mountPractice(kind,m);
}
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>show(button.dataset.mode);
$('close').onclick=()=>send('j15-close');
window.addEventListener('message',event=>{
 if(event.source!==parent&&(!frame||event.source!==frame.contentWindow))return;
 if(event.origin!==origin&&!(localFile&&event.origin==='null'))return;
 if(event.source===parent&&event.data?.type==='j15-source-figure'&&event.data.index===current?.index&&event.data.generation===viewGeneration&&(!current.protected||mode==='question')){const fig=$('source-figure');if(fig)JaflaLessonBridge.render(fig,event.data.figures||(event.data.svg?[{svg:event.data.svg}]:[]))}
 if(event.source===parent&&event.data?.type==='j15-context'&&event.data.lesson===lessonId&&Number.isInteger(event.data.index)){const changed=current?.index!==event.data.index||event.data.reset===true;setContext(event.data.index,event.data.reset===true,event.data.title,event.data.count,event.data.rows);if(current){if(changed)setFace(0);localGuide.context(current.index)}else localGuide.context(event.data.index)}
 if(event.source===parent&&event.data?.type==='j18-fy-mode'&&Number.isSafeInteger(event.data.token)&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)]){practiceViews.clear();$('practice-host').replaceChildren();mode=null;clear();localGuide.reset();parent.postMessage({type:'j18-fy-mode-ready',token:event.data.token},origin)}
 if(event.source===parent&&event.data?.type==='j15-guide-nav-failed')localGuide.failed();
 if(frame&&event.source===frame.contentWindow&&current&&!current.protected&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)]){
  const d=event.data;
  if(d?.type==='j18-fy-practice-attempt'&&Number.isSafeInteger(d.task)&&d.task>=0&&['correct','known','assisted','first'].every(k=>typeof d[k]==='boolean')){
   if(!fyLastTask||fyLastTask.frame!==frame||fyLastTask.task!==d.task){fyLastTask={frame,task:d.task};fyTaskSerial++}
   Fy1QuestionSupport.notify('j18-fy-attempt',current.index,{task:fyTaskSerial,correct:d.correct,known:d.known,assisted:d.assisted,first:d.first})
  }
  if(d?.type==='j18-fy-practice-shown'&&Number.isInteger(d.step)&&d.step>=0&&d.step<=7)Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:d.step});
 }
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-close')send('j15-close');
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-task'&&typeof event.data.prompt==='string'&&event.data.prompt.length<1000)shownTasks.add(event.data.prompt);
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-height'&&Number.isFinite(event.data.height))frame.style.height=Math.max(450,Math.min(8000,event.data.height))+'px';
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();send('j15-close')}});
function setFace(n){const avatar=document.querySelector('header img');if(avatar)avatar.src='../avatar/pose-'+n+'.jpg'}
const localGuide=JaflaLocalGuide.mount({host:document.querySelector('main'),kind:lessonId,rows:liveSource?liveGuideRows:(J15Slides[lessonId]||[]).map(r=>({title:r.title,concepts:r.concepts,protected:r.protected,body:[r.focus,J15Models[r.model]?.explain,J15Models[r.model]?.summary,r.support?.explain,r.support?.summary].join(' ')})),getIndex:()=>current?.index??-1,ready:()=>!!current,request:index=>send('j15-guide-nav',{index}),display:(i,m)=>{if(liveSource&&['explain','why'].includes(m)&&current?.questions?.[0])showSlideQuestion(current.questions[0]);else show(m==='practice'?'practice':m==='summary'?'summary':'explain')},openLesson:()=>send('j15-view-slide'),face:setFace});
questionReady(!!current);
send('j15-ready');

let heightQueued=false,lastPanelHeight=0;
function reportHeight(){if(heightQueued)return;heightQueued=true;requestAnimationFrame(()=>{heightQueued=false;if(!document.body.getBoundingClientRect().width)return;const height=Math.ceil(document.querySelector('main').getBoundingClientRect().bottom+scrollY+18);if(height!==lastPanelHeight){lastPanelHeight=height;send('j15-height',{height})}})}
new ResizeObserver(reportHeight).observe(document.querySelector('main'));new ResizeObserver(reportHeight).observe(document.querySelector('header'));window.addEventListener('resize',reportHeight);reportHeight();

