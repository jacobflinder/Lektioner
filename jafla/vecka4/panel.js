'use strict';
const $=id=>document.getElementById(id);
function questionReady(ready){if(!liveSource)return;const input=$('jafla-free-question'),ask=input?.closest('.jafla-query')?.querySelector('button');if(input)input.disabled=!ready;if(ask)ask.disabled=!ready;}
const lessonId=new URL(location.href).searchParams.get('lesson'),liveSource=lessonId?.startsWith('live-')===true;
let current=null,mode=null,viewGeneration=0,serial=0,frame=null,sourceRows=[],sourceSignature='';const liveGuideRows=[];
const origin=location.origin;
const localFile=location.protocol==='file:';
const messageTarget=localFile?'*':origin;
const shownTasks=new Set(),practiceViews=new Map();
const send=(type,extra={})=>{if(parent!==window)parent.postMessage({type,...extra},messageTarget)};
function text(tag,value){const el=document.createElement(tag);if(tag==='p')el.innerHTML=value;else el.textContent=value;return el}
function math(value){if(!value)return null;const el=document.createElement('div');el.className='math-lines';el.innerHTML=value;return el}
function clear(){viewGeneration++;frame=null;$('practice-host').hidden=true;for(const entry of practiceViews.values())entry.view.hidden=true;$('message').replaceChildren();for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode))}
function setContext(index,reset=false,title=null,count=null,rows=null){
 if(liveSource&&Array.isArray(rows)){
  const next=rows.slice(0,60).map(r=>({title:String(r?.title||'').slice(0,250),body:String(r?.body||'').slice(0,6000),protected:r?.protected===true}));
  const signature=JSON.stringify(next);
  if(signature!==sourceSignature){sourceRows=next;sourceSignature=signature;liveGuideRows.splice(0,liveGuideRows.length,...sourceRows.map(r=>({title:r.title,protected:r.protected,body:r.body})));}
 }
 const rowsNow=liveSource?sourceRows:J15Slides[lessonId],sourceRow=rowsNow?.[index];
 const norm=s=>typeof s==='string'?s.replace(/\s+/g,' ').trim():'';
 if(!sourceRow||count!==rowsNow.length||norm(title)!==norm(sourceRow.title)){
  current=null;mode=null;questionReady(false);practiceViews.clear();$('practice-host').replaceChildren();clear();$('context').textContent='Hjälpen behöver uppdateras för den här bilden.';$('guard').hidden=true;for(const b of document.querySelectorAll('[data-mode]'))b.disabled=true;$('message').append(text('p','Fortsätt med lektionsmaterialet. Den här bildens koppling till Jafla behöver kontrolleras.'));return;
 }
 if(current?.index===index&&!reset)return;
 const row=liveSource?{...sourceRow,index,focus:sourceRow.body,liveSource:true,protected:sourceRow.protected||JaflaLocalGuide.protection(sourceRow.title)}:sourceRow;
 current={...row,index};mode=null;questionReady(true);practiceViews.clear();$('practice-host').replaceChildren();clear();$('context').textContent='Bild '+(index+1)+' · '+row.title;$('guard').hidden=!row.protected;
 for(const b of document.querySelectorAll('[data-mode]')){b.hidden=liveSource&&b.dataset.mode!=='explain';b.disabled=liveSource?row.protected:row.protected&&!['summary','prior'].includes(b.dataset.mode);}
 $('message').append(text('p',row.protected?'Jafla visar inte innehåll eller svar från den här kontrollbilden. Fråga i stället om ett begrepp på en annan lektionsbild.':'Skriv en fråga om innehållet, så visar jag lektionsbildens egen förklaring och figur.'));
}
function mountPractice(kind,model){
 $('practice-host').hidden=false;
 if(practiceViews.has(kind)){const saved=practiceViews.get(kind);saved.view.hidden=false;frame=saved.frame;return}
 const view=document.createElement('div');view.className='practice-view';$('practice-host').append(view);
 const saved={view,frame:null};practiceViews.set(kind,saved);
 const row=current;
 const sourceLesson=lessonId;
 if(model.topic===null){
  view.append(text('p',model.challenge));
  const label=text('label','Skriv eller förklara muntligt hur du tänker.'),input=document.createElement('textarea');input.setAttribute('aria-label','Mitt resonemang');label.append(input);view.append(label);
  const details=document.createElement('details');details.append(text('summary','Jämför med förklaringen'),text('p',model.answer));
  if(kind==='test'){details.hidden=true;const done=text('button','Jag har gjort mitt försök');done.type='button';done.disabled=true;input.addEventListener('input',()=>{done.disabled=!input.value.trim()});done.onclick=()=>{details.hidden=false;done.disabled=true};view.append(done)}
  view.append(details,text('p','Jämför ditt resonemang med förklaringen. Du eller din lärare bedömer motiveringen.'));return;
 }
 let version=kind==='example'?0:++serial;
 let proposed=task(sourceLesson,model.topic,version);
 if(kind==='test'){for(let i=0;i<4&&shownTasks.has(proposed.prompt);i++){version=++serial;proposed=task(sourceLesson,model.topic,version)}}
 const repeated=shownTasks.has(proposed.prompt);shownTasks.add(proposed.prompt);
 const base=new URL('index.html',location.href);base.hash=sourceLesson;base.searchParams.set('embedded','1');base.searchParams.set('topic',String(model.topic));base.searchParams.set('serial',String(version));base.searchParams.set('mode',kind);base.searchParams.set('repeat',repeated?'1':'0');
 frame=document.createElement('iframe');frame.title=kind==='test'?'Eget försök utan hjälp':'Övning till '+current.title;frame.src=base.href;frame.dataset.generation=String(viewGeneration);saved.frame=frame;view.append(frame);
}
function sourceFigure(){const fig=document.createElement('div');fig.id='source-figure';fig.hidden=true;$('message').insertBefore(fig,$('message').querySelector('h2')?.nextSibling||null);send('j15-request-figure',{index:current.index,generation:viewGeneration})}
function show(kind){
 if(!current||current.protected&&!['summary','prior'].includes(kind))return;
 mode=kind;clear();setFace(['practice','test','challenge'].includes(kind)?2:1);const m={...J15Models[current.model],...(current.support||{}),...(current.practiceTopic!==undefined?{topic:current.practiceTopic}:{})},out=$('message');
 if(current.liveSource){
  if(kind!=='explain')return;
  out.append(text('h2','Förklaring från lektionsbilden'));
  const explanation=document.createElement('p');explanation.className='jafla-source-explanation';explanation.textContent=current.body||current.focus||'Lektionsbilden innehåller ingen textförklaring.';
  out.append(explanation,text('p','Jag håller mig till förklaringen i lektionen. Fråga om ett visst ord eller samband om du vill hitta en annan bild.'));
  sourceFigure();return;
 }
 const labels={difficult:'Vi tar det steg för steg',explain:'Förklaring till bilden',summary:'Det viktigaste här',prior:'Det här behöver du kunna',example:'Ett enklare exempel',practice:'Din egen uppgift',test:'Pröva utan hjälp',challenge:'Gå ett steg längre'};
 out.append(text('h2',labels[kind]));
 if(kind==='summary'){out.append(text('p',m.summary),text('p',current.focus));const formula=math(m.formula);if(formula)out.append(formula);if(!current.protected)sourceFigure();return}
 if(kind==='prior'){out.append(text('p',m.prior));if(!current.protected)sourceFigure();return}
 if(kind==='difficult'){
  const steps=m.stages||[m.prior,m.explain,current.focus];let index=0;
  const list=document.createElement('div');list.className='stages';const button=text('button','Nästa förklaring');button.type='button';
  const next=()=>{list.append(text('p',steps[index++]));button.disabled=index===steps.length;button.textContent=button.disabled?'Alla delar visas':'Nästa förklaring'};
  out.append(list,button);button.onclick=next;next();sourceFigure();return;
 }
 if(kind==='explain'){
  out.append(text('p',current.focus),text('p',m.explain));const formula=math(m.formula);if(formula)out.append(formula);
  const b=text('button','Till lektionsbilden');b.type='button';b.onclick=()=>send('j15-view-slide');out.append(b);sourceFigure();return;
 }
 if(kind==='challenge'){
  out.append(text('p',m.challenge));const details=document.createElement('details');details.append(text('summary','Visa motiveringen'),text('p',m.answer));out.append(details);return;
 }
 if(kind==='example'){
  out.append(text('p',m.prior));const formula=math(m.formula);if(formula)out.append(formula);out.append(text('p','Försök själv och öppna sedan ett lösningssteg i taget.'));
 }
 if(kind==='practice')out.append(text('p','Försök själv. Öppna stöd när du behöver det.'));
 if(kind==='test')out.append(text('p','Börja med ett eget försök. Hjälpen är stängd tills du har svarat.'));
 mountPractice(kind,m);
}
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>show(button.dataset.mode);
$('close').onclick=()=>send('j15-close');
window.addEventListener('message',event=>{
 if(event.source!==parent&&(!frame||event.source!==frame.contentWindow))return;
 if(event.origin!==origin&&!(localFile&&event.origin==='null'))return;
 if(event.source===parent&&event.data?.type==='j15-source-figure'&&event.data.index===current?.index&&event.data.generation===viewGeneration&&!current.protected){const fig=$('source-figure');if(fig)JaflaLessonBridge.render(fig,event.data.figures||(event.data.svg?[{svg:event.data.svg}]:[]))}
 if(event.source===parent&&event.data?.type==='j15-context'&&event.data.lesson===lessonId&&Number.isInteger(event.data.index)){const changed=current?.index!==event.data.index||event.data.reset===true;setContext(event.data.index,event.data.reset===true,event.data.title,event.data.count,event.data.rows);if(current){if(changed)setFace(0);localGuide.context(current.index)}else localGuide.failed()}
 if(event.source===parent&&event.data?.type==='j15-guide-nav-failed')localGuide.failed();
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-close')send('j15-close');
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-task'&&typeof event.data.prompt==='string'&&event.data.prompt.length<1000)shownTasks.add(event.data.prompt);
 if(frame&&event.source===frame.contentWindow&&event.data?.type==='j15-practice-height'&&Number.isFinite(event.data.height))frame.style.height=Math.max(450,Math.min(8000,event.data.height))+'px';
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();send('j15-close')}});
function setFace(n){const avatar=document.querySelector('header img');if(avatar)avatar.src='../avatar/pose-'+n+'.jpg'}
const localGuide=JaflaLocalGuide.mount({host:document.querySelector('main'),kind:lessonId,rows:liveSource?liveGuideRows:(J15Slides[lessonId]||[]).map(r=>({title:r.title,protected:r.protected,body:[r.focus,J15Models[r.model]?.explain,J15Models[r.model]?.summary,r.support?.explain,r.support?.summary].join(' ')})),getIndex:()=>current?.index??-1,ready:()=>!!current,request:index=>send('j15-guide-nav',{index}),display:(i,m)=>show(liveSource?'explain':m==='practice'?'practice':m==='summary'?'summary':'explain'),openLesson:()=>send('j15-view-slide'),face:setFace});
questionReady(!!current);
send('j15-ready');

let heightQueued=false,lastPanelHeight=0;
function reportHeight(){if(heightQueued)return;heightQueued=true;requestAnimationFrame(()=>{heightQueued=false;if(!document.body.getBoundingClientRect().width)return;const height=Math.ceil(document.querySelector('main').getBoundingClientRect().bottom+scrollY+18);if(height!==lastPanelHeight){lastPanelHeight=height;send('j15-height',{height})}})}
new ResizeObserver(reportHeight).observe(document.querySelector('main'));new ResizeObserver(reportHeight).observe(document.querySelector('header'));window.addEventListener('resize',reportHeight);reportHeight();

