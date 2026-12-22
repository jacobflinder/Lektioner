
(function(){
 const isNewton=__NEWTON__,kind=__KIND__;
 const rows=__ROWS__;
 const getIndex=()=>__INDEX__;
 const sendGuide=(type,extra={})=>parent.postMessage({type,...extra},new URL(location.href).origin);
 let generation=0,sourceHolder=null,sourceIndex=-1;
 const originalChoose=choose;
 choose=function(...args){
  originalChoose(...args);
  const key=args[isNewton?1:0],i=getIndex();sourceHolder=null;generation++;
  if(!['basic','alt','still','why','summary','prereq'].includes(key)||!rows[i]||rows[i].protected||JaflaLocalGuide.protection(rows[i].title))return;
  const holder=document.createElement('div');holder.hidden=true;holder.id='jafla-source-figures';
  document.getElementById(isNewton?'explain':'figure').append(holder);sourceHolder=holder;sourceIndex=i;
  sendGuide('jafla:guide-figure',{index:i,generation});
 };
 const openLesson=()=>sendGuide('jafla:guide-view');
 const host=document.getElementById('help-menu')||document.querySelector('main');
 const guide=JaflaLocalGuide.mount({host,kind,rows,concepts:window.Week2Figures?.concepts(kind),figureFor:window.Week2Figures?c=>window.Week2Figures.figure(kind,c.term):undefined,getIndex,ready:()=>getIndex()>=0,request:index=>sendGuide('jafla:guide-nav',{index}),display:(i,m)=>{
  const key=m==='practice'?'example':m==='why'?'why':m==='summary'?'summary':'basic';
  const label={example:'Ett enklare exempel',why:'Förklara varför',summary:'Sammanfattning',basic:'Förklaring till bilden'}[key];
  if(m==='practice'&&__PRACTICE__){ownAnswer();return}
  if(isNewton)choose(label,key);else choose(key,label);
 },openLesson,face:n=>{const img=document.getElementById('face')||document.querySelector('#avatar img');if(img)img.src=poses[n]}});
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==new URL(location.href).origin)return;const d=e.data;
  if(d?.type==='jafla:context'){if(sourceIndex!==getIndex()){sourceHolder=null;generation++}guide.context(getIndex())}
  if(d?.type==='jafla:guide-nav-failed')guide.failed();
  if(d?.type==='jafla:guide-figures'&&sourceHolder?.isConnected&&d.index===sourceIndex&&sourceIndex===getIndex()&&d.generation===generation)JaflaLessonBridge.render(sourceHolder,d.figures);
 });
})();
