/* Jafla 1.8: the lesson parent owns storage; sandboxed panels send only typed events.
   No free question, raw answer, prompt, or identifier can become a memory record. */
(()=>{
'use strict';
const slug=location.pathname.match(/\/fy1\/kapitel-[2349]\/([^/]+)\/(?:index\.html)?$/)?.[1];
const lesson=jaflaFy1MemoryLessons()[slug],data=window.Fy1Lesson?.data;
if(!lesson||!data||JSON.stringify(data.pages.map(p=>p.title))!==JSON.stringify(lesson.titles))return;
const individual=()=>document.body.classList.contains('repeat');
const courseMode=()=>!individual();
const pupil=createJafla18Memory({individual}),course=createJafla18Memory({individual:courseMode,course:'fy1',courseTopics:jaflaFy1CourseTopics(),ttl:365});
const index=()=>Array.from(document.querySelectorAll('.slide')).indexOf(document.querySelector('.slide.active'));
const code=i=>'fy1:'+slug+':'+i;
const valid=i=>Number.isInteger(i)&&i>=0&&i<lesson.titles.length&&course.valid(code(i),0);
const routeBySlug={matnoggrannhet:'live-vt27-fy1-kapitel-2-matnoggrannhet','storheter-och-enheter':'live-vt27-fy1-kapitel-2-storheter-och-enheter',hastighet:'live-vt27-fy1-kapitel-3-hastighet','s-t-graf':'live-vt27-fy1-kapitel-3-s-t-graf',acceleration:'live-vt27-fy1-kapitel-3-acceleration','v-t-och-a-t-grafer':'live-vt27-fy1-kapitel-3-v-t-och-a-t-grafer','konstant-acceleration':'live-vt27-fy1-kapitel-3-konstant-acceleration','newtons-forsta-lag':'live-vt27-fy1-kapitel-4-newtons-forsta-lag','newtons-andra-lag':'newton','newtons-tredje-lag':'live-norm-newton3',karnreaktioner:'nuclear','aktivitet-och-halveringstid':'decay','stralning-moter-materia':'materia',straldoser:'dos','fusion-och-fission':'fusion','medicinska-metoder':'medical'};
const bridges={
 'aktivitet-och-halveringstid':['fy1:karnreaktioner:3','En instabil kärna kan sönderfalla. Hur ändras antalet moderkärnor när många sådana kärnor sönderfaller?'],
 'stralning-moter-materia':['fy1:aktivitet-och-halveringstid:4','Aktivitet är sönderfall per sekund i källan. Vad krävs också för att ett GM-rör ska registrera en puls?'],
 straldoser:['fy1:stralning-moter-materia:2','Jonisation är en växelverkan med materia. Vad kan hända med energin när strålningen absorberas?'],
 'fusion-och-fission':['fy1:karnreaktioner:7','Massdefekten är kopplad till energi. Vilka massor ska vi jämföra före och efter en kärnreaktion?'],
 'medicinska-metoder':['fy1:stralning-moter-materia:3','Gammafotoner kan växelverka med materia. Hur använder en detektor strålning som faktiskt når fram?'],
 matnoggrannhet:['si5','Vilka siffror i mätvärdet är betydelsebärande?'],
 'storheter-och-enheter':['si1','Vilken storhet mäter vi och vilken enhet hör till?'],
 hastighet:['si1','Vilken längdenhet och tidsenhet ingår i m/s?'],
 's-t-graf':['fy1:hastighet:4','Hur får vi hastigheten från förändring i läge och tid?'],
 acceleration:['fy1:s-t-graf:2','Lutningen i s–t-grafen ger hastigheten. Vad beskriver en förändring i hastigheten?'],
 'v-t-och-a-t-grafer':['fy1:acceleration:3','Acceleration beskriver hastighetsändring per tid. Vilken storhet visar lutningen i v–t-grafen?'],
 'konstant-acceleration':['fy1:v-t-och-a-t-grafer:3','Arean under hastighetsgrafen ger förflyttning. Hur delar vi en rätlinjig graf med starthastighet i enklare areor?'],
 'newtons-forsta-lag':['fy1:acceleration:3','Vad betyder det att accelerationen är noll för hastigheten?'],
 'newtons-andra-lag':['fy1:newtons-forsta-lag:2','Välj kroppen och rita krafterna på den. Vilken summa ska vi använda i kraftlagen?'],
 'newtons-tredje-lag':['fy1:newtons-andra-lag:2','Kraftlagen gäller en vald kropp. Vilken kropp verkar var och en av krafterna på?']
};
const panel=()=>Array.from(document.querySelectorAll('#jafla-drawer,#j15-dialog,#j15-dialog-v4')).find(el=>!el.hidden&&el.getClientRects().length);
function frameFor(host){const f=host?.querySelector('iframe');if(!f)return null;const u=new URL(f.src,location.href);
 return u.origin===location.origin&&((/\/jafla\/vecka[34]\/panel\.html$/.test(u.pathname)&&u.searchParams.get('lesson')===routeBySlug[slug])||(/\/fy1\/kapitel-[49]\/[^/]+\/(?:jafla-panel|jafla-v2-veckostart-utkast)\.html$/.test(u.pathname)&&u.pathname.includes('/'+slug+'/')))?f:null}
let mounted=null,refreshP=()=>{},refreshC=()=>{},box=null,recap=null,previousMode=individual(),previousIndex=-1,epoch=0;
const pendingModes=new Map();
const allFrames=()=>Array.from(document.querySelectorAll('#jafla-drawer,#j15-dialog,#j15-dialog-v4')).map(frameFor).filter(Boolean);
const originFor=f=>f.hasAttribute('sandbox')&&!f.sandbox.contains('allow-same-origin')?'null':location.origin;
function resetPanel(f,now){
 const old=pendingModes.get(f);if(old){clearTimeout(old.timer);f.removeEventListener('load',old.send)}
 const token=epoch,visibility=old?.visibility??f.style.visibility,inert=old?.inert??f.inert;
 f.style.visibility='hidden';f.inert=true;f.dataset.j18ModePending=String(token);
 const send=()=>f.contentWindow?.postMessage({type:'j18-fy-mode',individual:now,token},originFor(f)==='null'?'*':location.origin);
 // A panel that was still loading when the mode changed receives the reset after load.
 const timer=setTimeout(()=>{if(pendingModes.get(f)?.token===token){f.src=f.src}},2500);
 pendingModes.set(f,{token,visibility,inert,send,timer});f.addEventListener('load',send);send()
}
function finishReset(f,token){
 const pending=pendingModes.get(f);if(!pending||pending.token!==token)return;
 clearTimeout(pending.timer);f.removeEventListener('load',pending.send);
 f.style.visibility=pending.visibility;f.inert=pending.inert;delete f.dataset.j18ModePending;pendingModes.delete(f)
}
function clearRecall(){box?.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove());recap?.remove();recap=null}
function ensure(){
 const host=panel();if(!host||!frameFor(host))return false;
 if(mounted===host&&box?.isConnected)return true;
 box=document.createElement('section');box.dataset.fy1LegacyMemory='';box.style.cssText='padding:8px;display:grid;gap:8px;min-width:0';box.setAttribute('data-focus-exclude','');
 host.append(box);refreshP=mountJafla18Settings(pupil,box,individual);refreshC=mountJafla18Settings(course,box,courseMode,()=>valid(index())?code(index()):null);
 mounted=host;return true
}
function courseRecap(){
 if(!ensure()||!courseMode()||!valid(index()))return;
 recap?.remove();recap=null;
 const link=bridges[slug],prior=link&&course.read()?.items.find(x=>x.code===link[0]);if(!prior)return;
 recap=document.createElement('details');recap.dataset.j18CourseRecap='';recap.setAttribute('data-focus-exclude','');const sum=document.createElement('summary');sum.textContent='Knyt an till tidigare moment';
 const p=document.createElement('p');p.textContent=(prior.step===1?'Vi har tidigare gått igenom ':'Vi har tidigare öppnat förklaringen om ')+course.topics[prior.code].label+'. '+link[1];
 recap.append(sum,p);box.prepend(recap);
}
function recall(i,outcome){
 if(!individual()||!ensure())return;
 box.querySelectorAll('[data-j18-recall]').forEach(x=>x.remove());
 const c=code(i);if(!pupil.read())return;
 if(outcome.praise){const p=document.createElement('p');p.dataset.j18Recall='';p.textContent='Du klarade en ny uppgift själv efter tidigare stöd. Bra jobbat!';box.prepend(p)}
 if(outcome.mastered||!(outcome.suggest||pupil.recall(c)))return;
 pupil.dismiss(c);
 const details=document.createElement('details');details.dataset.j18Recall='';const sum=document.createElement('summary');sum.textContent='Vill du återkomma till förklaringen?';details.append(sum);
 const card=window.Fy1QuestionSupport?.cards[window.Fy1QuestionSupport.key(routeBySlug[slug])]?.find(x=>x[0]===i+1);
 if(card){card[4].forEach((step,k)=>{const p=document.createElement('p');p.textContent=step;details.append(p);const math=Fy1QuestionSupport.math(card[3],k);if(math){const d=document.createElement('div');d.innerHTML=math;details.append(d)}const fig=Fy1QuestionSupport.figure(card[3],k);if(fig){const f=document.createElement('div');f.innerHTML=fig;details.append(f)}})}
 else{const p=document.createElement('p');p.textContent='Återvänd till förklaringen för '+lesson.titles[i]+'. Börja med vad som är givet och vad du söker; jämför sedan ett mellanled i taget.';details.append(p)}
 const close=document.createElement('button');close.type='button';close.textContent='Hoppa över återblicken';close.onclick=()=>details.remove();details.append(close);box.prepend(details);
}
function syncMode(){
 const now=individual(),i=index();
 if(now!==previousMode){previousMode=now;epoch++;pupil.reset();clearRecall();for(const f of allFrames())resetPanel(f,now)}
 if(i!==previousIndex){previousIndex=i;epoch++;clearRecall()}
 if(ensure()){refreshP();refreshC();if(courseMode())courseRecap()}
}
window.addEventListener('message',e=>{
 const d=e.data;
 // Acknowledge the exact frame and reset token even if the drawer is closed.
 if(d?.type==='j18-fy-mode-ready'){
  const f=allFrames().find(f=>e.source===f.contentWindow&&e.origin===originFor(f));
  if(f&&Number.isSafeInteger(d.token))finishReset(f,d.token);return
 }
 const host=panel(),f=frameFor(host);
 if(!f||e.source!==f.contentWindow||e.origin!==originFor(f)||pendingModes.has(f)||!d||!valid(d.index)||!ensure())return;
 if(d.type==='j18-fy-shown'&&Number.isInteger(d.step)&&d.step>=0&&d.step<=7){
  if(individual()){pupil.record(code(d.index),d.step);refreshP()}else{course.record(code(d.index),0);refreshC();courseRecap()}
 }else if(d.type==='j18-fy-attempt'&&individual()&&Number.isSafeInteger(d.task)&&d.task>=0&&d.task<1000000&&['correct','known','assisted','first'].every(k=>typeof d[k]==='boolean')){
  const result=pupil.attempt(code(d.index),epoch+':'+d.task,{correct:d.correct,known:d.known,assisted:d.assisted,first:d.first});recall(d.index,result);
 }
});
// The mode buttons are handled before a new paint or interaction with the frame.
new MutationObserver(()=>{if(individual()!==previousMode)syncMode()}).observe(document.body,{attributes:true,attributeFilter:['class']});
let scheduled=false;
new MutationObserver(records=>{if(!records.some(r=>r.type==='attributes'&&(r.target===document.body||r.target.matches('.slide,#jafla-drawer,#j15-dialog,#j15-dialog-v4'))||r.type==='childList'&&Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('iframe,#jafla-drawer,#j15-dialog,#j15-dialog-v4')||n.querySelector('iframe')))))return;if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;syncMode()})}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden']});
addEventListener('storage',e=>{if(e.key===null||e.key===course.key||e.key===pupil.key){clearRecall();if(courseMode())courseRecap()}});
syncMode();
})();
