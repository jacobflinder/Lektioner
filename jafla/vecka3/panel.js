'use strict';
const $=id=>document.getElementById(id);
const lessonId=new URL(location.href).searchParams.get('lesson');
let fyTaskSerial=500000,fyLastTask=null;
let current=null,mode=null,viewGeneration=0,serial=0,frame=null,positiveFaceIndex=0;
const encourage=()=>setFace(5),celebrate=()=>setFace([3,4,6][positiveFaceIndex++%3]);
const origin=location.origin;
const shownTasks=new Set(),practiceViews=new Map();
const send=(type,extra={})=>{if(parent!==window)parent.postMessage({type,...extra},origin)};
function text(tag,value){
 const el=document.createElement(tag);
 if(tag!=='p'){el.textContent=value;return el}
 const formulas={'D = E/m':I('D')+O('=')+F(I('E'),I('m')),'E = Dm':I('E')+O('=')+I('D')+I('m'),'H = D·Q':I('H')+O('=')+I('D')+times+I('Q'),'U = BLv':I('U')+O('=')+I('B')+I('L')+I('v'),'E = U/L':I('E')+O('=')+F(I('U'),I('L')),'Q = 1':I('Q')+O('=')+N(1),'Q = 20':I('Q')+O('=')+N(20)};
 let last=0;
 for(const match of value.matchAll(/D = E\/m|E = Dm|H = D·Q|U = BLv|E = U\/L|Q = (?:20|1)\b/g)){
  el.append(document.createTextNode(value.slice(last,match.index)));const holder=document.createElement('span');holder.innerHTML=M(formulas[match[0]]).replace('display="block"','display="inline"');el.append(...holder.childNodes);last=match.index+match[0].length;
 }
 el.append(document.createTextNode(value.slice(last)));return el;
}
function math(key){
 const map={
 attenuation:I('I')+O('=')+S('I','0')+times+P(I('e'),O('−')+I('μ')+I('x')),
 dose:I('D')+O('=')+F(I('E'),I('m')),
 equivalent:I('H')+O('=')+I('D')+times+I('Q'),
 effective:I('ε')+O('=')+O('∑')+S('H','i')+times+S('w','i'),
 height:I('T')+O('=')+F(I('c')+times+I('h'),N(2)),
 area:I('T')+O('=')+F(I('a')+I('b')+'<mi mathvariant="normal">sin</mi><mo>⁡</mo>'+I('C'),N(2)),
 inversearea:'<mi mathvariant="normal">sin</mi><mo>⁡</mo>'+I('C')+O('=')+F(N(2)+I('T'),I('a')+I('b')),
 rod:I('U')+O('=')+I('B')+I('L')+I('v'),
 faraday:S('U','medel')+O('=')+O('−')+I('N')+F(O('Δ')+I('Φ'),O('Δ')+I('t')),
 instant:I('U')+O('(')+I('t')+O(')')+O('=')+O('−')+I('N')+times+'<mtext>tangentens lutning</mtext>',
 probability:I('P')+O('=')+F('<mtext>gynnsamma utfall</mtext>','<mtext>möjliga utfall</mtext>'),
 pigeon:I('n')+times+I('k')+O('+')+N(1)
 };if(!map[key])return null;const el=document.createElement('div');el.innerHTML=M(map[key]);return el;
}
function clear(){viewGeneration++;frame=null;$('practice-host').hidden=true;for(const entry of practiceViews.values())entry.view.hidden=true;$('message').replaceChildren();for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode))}
function setContext(index,reset=false,title=null,count=null){const rows=J15Slides[lessonId],row=rows?.[index];
 const norm=s=>typeof s==='string'?s.replace(/\s+/g,' ').trim():'';
 if(!row||count!==rows.length||norm(title)!==norm(row.title)){
  current=null;mode=null;practiceViews.clear();$('practice-host').replaceChildren();clear();$('context').textContent='Hjälpen behöver uppdateras för den här bilden.';$('guard').hidden=true;for(const b of document.querySelectorAll('[data-mode]'))b.disabled=true;$('message').append(text('p','Fortsätt med lektionsmaterialet. Den här bildens koppling till Jafla behöver kontrolleras.'));return;
 }
if(current?.index===index&&!reset)return;current=row;mode=null;practiceViews.clear();$('practice-host').replaceChildren();clear();$('context').textContent='Bild '+(index+1)+' · '+row.title;$('guard').hidden=!row.protected;for(const b of document.querySelectorAll('[data-mode]'))b.disabled=row.protected&&!['summary','prior'].includes(b.dataset.mode);$('message').append(text('p','Välj vilken hjälp du vill ha till den här bilden.'));}
function mountPractice(kind,model){
 $('practice-host').hidden=false;
 if(practiceViews.has(kind)){const saved=practiceViews.get(kind);saved.view.hidden=false;frame=saved.frame;return}
 const view=document.createElement('div');view.className='practice-view';$('practice-host').append(view);
 const saved={view,frame:null};practiceViews.set(kind,saved);
 const row=current;
 const sourceLesson=lessonId==='val'&&row.model==='pigeon'?'lada':lessonId;
 if(model.topic===null){
  view.append(text('p',model.challenge));
  const label=text('label','Skriv eller förklara muntligt hur du tänker.'),input=document.createElement('textarea');input.setAttribute('aria-label','Mitt resonemang');label.append(input);view.append(label);
  const details=document.createElement('details');details.append(text('summary','Jämför med förklaringen'),text('p',model.answer));
  if(kind==='test'){details.hidden=true;const done=text('button','Jag har gjort mitt försök');done.type='button';done.disabled=true;input.addEventListener('input',()=>{if(input.value.trim())encourage();done.disabled=!input.value.trim()});done.onclick=()=>{details.hidden=false;done.disabled=true;celebrate()};view.append(done)}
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
 if(!current.protected&&['summary','prior','explain','example'].includes(kind)&&globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)])Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:0});
 mode=kind;clear();setFace(['practice','test','challenge'].includes(kind)?2:1);const m={...J15Models[current.model],...(current.practiceTopic!==undefined?{topic:current.practiceTopic}:{})},out=$('message');
 const labels={difficult:'Vi tar det steg för steg',explain:'Förklaring till bilden',summary:'Det viktigaste här',prior:'Det här behöver du kunna',example:'Ett enklare exempel',practice:'Din egen uppgift',test:'Pröva utan hjälp',challenge:'Gå ett steg längre'};
 out.append(text('h2',labels[kind]));
 if(kind==='summary'){out.append(text('p',m.summary),text('p',current.focus));const formula=math(m.formula);if(formula)out.append(formula);if(!current.protected)sourceFigure();return}
 if(kind==='prior'){out.append(text('p',m.prior));if(!current.protected)sourceFigure();return}
 if(kind==='difficult'){
  const steps=[m.prior,m.explain,current.focus];let index=0;
  const list=document.createElement('div');list.className='stages';const button=text('button','Nästa förklaring');button.type='button';
  const next=()=>{list.append(text('p',steps[index++]));if(globalThis.Fy1QuestionSupport?.cards[Fy1QuestionSupport.key(lessonId)]){Fy1QuestionSupport.point(list.lastElementChild);Fy1QuestionSupport.notify('j18-fy-shown',current.index,{step:Math.min(7,index-1)})}button.disabled=index===steps.length;button.textContent=button.disabled?'Alla delar visas':'Nästa förklaring'};
  out.append(list,button);button.onclick=()=>{celebrate();next()};next();sourceFigure();return;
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
 if(kind==='practice')out.append(text('p','Nya övningsvärden med samma metod. Ditt svar och dina mellanled hör till just den här uppgiften.'));
 if(kind==='test')out.append(text('p','Börja med ett eget försök. Hjälpen är stängd tills du har svarat.'));
 mountPractice(kind,m);
}
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>show(button.dataset.mode);
$('close').onclick=()=>send('j15-close');
window.addEventListener('message',event=>{
 if(event.origin!==origin)return;
 if(event.source===parent&&event.data?.type==='j15-source-figure'&&event.data.index===current?.index&&event.data.generation===viewGeneration&&!current.protected){const fig=$('source-figure');if(fig)JaflaLessonBridge.render(fig,event.data.figures||(event.data.svg?[{svg:event.data.svg}]:[]))}
 if(event.source===parent&&event.data?.type==='j15-context'&&event.data.lesson===lessonId&&Number.isInteger(event.data.index)){const changed=current?.index!==event.data.index||event.data.reset===true;setContext(event.data.index,event.data.reset===true,event.data.title,event.data.count);if(current){if(changed)setFace(0);localGuide.context(current.index)}else localGuide.failed()}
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
function setFace(n){const image=document.querySelector('header img');image.src='../avatar/pose-'+n+'.jpg';image.alt=['Jafla lyssnar','Jafla förklarar','Jafla ger en ledtråd','Jafla uppmuntrar ditt arbete','Jafla ler','Jafla erbjuder hjälp','Jafla hejar med näven upp'][n]||'Jafla'}
const localGuide=JaflaLocalGuide.mount({
 concepts:lessonId==='trig'?window.parent.TrigSupport?.concepts:lessonId==='area'?window.parent.AreaSupport?.concepts:undefined,
 figureFor:c=>{
  if(lessonId==='area'&&window.parent.AreaSupport)return window.parent.jaflaFigure(c.slide,c.term);
  if(lessonId==='trig'&&window.parent.TrigSupport)return window.parent.jaflaFigure(c.slide,c.term);
  const example=conceptFigure(lessonId,c);
  if(example)return example;
  try{return window.parent.jaflaFigure?.(c.slide,c.term)}catch{return null}
 },
 host:document.querySelector('main'),kind:lessonId,rows:(J15Slides[lessonId]||[]).map(r=>({title:r.title,protected:r.protected,body:[r.focus,J15Models[r.model]?.explain,J15Models[r.model]?.summary,r.support?.explain,r.support?.summary].join(' ')})),getIndex:()=>current?.index??-1,ready:()=>!!current,request:index=>send('j15-guide-nav',{index}),display:(i,m)=>show(m==='practice'?'practice':m==='summary'?'summary':'explain'),openLesson:()=>send('j15-view-slide'),face:setFace});
send('j15-ready');

let heightQueued=false,lastPanelHeight=0;
function reportHeight(){if(heightQueued)return;heightQueued=true;requestAnimationFrame(()=>{heightQueued=false;if(!document.body.getBoundingClientRect().width)return;const height=Math.ceil(document.querySelector('main').getBoundingClientRect().bottom+scrollY+18);if(height!==lastPanelHeight){lastPanelHeight=height;send('j15-height',{height})}})}
new ResizeObserver(reportHeight).observe(document.querySelector('main'));new ResizeObserver(reportHeight).observe(document.querySelector('header'));window.addEventListener('resize',reportHeight);reportHeight();

// Uppmuntran avser elevens försök, frågor och uthållighet, oavsett resultat.
if(lessonId==='trig'||lessonId==='area'){
 const phrases=['Bra att du provar!','Kämpa på, vi tar ett steg i taget!','Fortsätt undersöka, ditt försök hjälper dig vidare!','Bra att du frågar! Vi reder ut nästa steg tillsammans.','Du får prova igen. Jag hjälper dig vidare!'];
 const poses=[6,5,3,4,6];let effort=0,lastInput=0;
 const note=document.createElement('p');note.setAttribute('role','status');note.id='jafla-effort';document.querySelector('header').after(note);
 function supportEffort(){const i=effort++%phrases.length;note.textContent=phrases[i];setFace(poses[i]);}
 document.addEventListener('input',event=>{if(event.target.matches('input,textarea')&&event.target.value.trim()&&Date.now()-lastInput>5000){lastInput=Date.now();supportEffort()}});
 document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',supportEffort));
 window.addEventListener('message',event=>{if(event.origin===origin&&frame&&event.source===frame.contentWindow&&event.data?.type==='j15-effort')supportEffort()});
}
