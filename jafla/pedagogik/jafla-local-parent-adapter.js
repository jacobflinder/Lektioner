
let guideFigure=null,guideNavSerial=0,stopGuideWatch=()=>{};
function guideSnapshot(){
 if(!open||!ready||!frame||!guideFigure||guideFigure.index!==index)return;
 const figures=JaflaLessonBridge.capture(stage.querySelector('.slide.active'));
 frame.contentWindow.postMessage({type:'jafla:guide-figures',index,generation:guideFigure.generation,figures},'*');
}
window.addEventListener('message',e=>{
 if(!open||!ready||!frame||e.source!==frame.contentWindow||e.origin!=='null')return;
 const d=e.data;
 if(d?.type==='jafla:guide-nav'){
  guideFigure=null;const target=d.index,serial=++guideNavSerial;
  if(!Number.isInteger(target)||target<0||target>=titles.length){frame.contentWindow.postMessage({type:'jafla:guide-nav-failed'},'*');return}
  JaflaLessonBridge.navigate(target);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(serial!==guideNavSerial||!open)return;
   sync();if(index===target){send();drawer.scrollIntoView({block:'start'})}else frame.contentWindow.postMessage({type:'jafla:guide-nav-failed'},'*');
  }));
 }
 if(d?.type==='jafla:guide-view')stage.querySelector('.slide.active')?.scrollIntoView({block:'start'});
 if(d?.type==='jafla:guide-figure'&&d.index===index&&Number.isInteger(d.generation)){stopGuideWatch();guideFigure={index,generation:d.generation};stopGuideWatch=JaflaLessonBridge.watch(stage.querySelector('.slide.active'),guideSnapshot);guideSnapshot()}
});
for(const event of ['input','change','click'])stage.addEventListener(event,()=>{if(guideFigure)setTimeout(guideSnapshot,40)},true);
