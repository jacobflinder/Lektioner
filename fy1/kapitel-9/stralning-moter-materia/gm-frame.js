/* Load the model only on its active slide; defer resize writes outside observation. */
(()=>{'use strict';
const frame=document.querySelector('.sim-frame'),slide=frame?.closest('.slide');
if(!frame||!slide)return;
let observer,raf=0,loaded=false;
const active=()=>slide.classList.contains('active');
function size(){
 if(raf||!active()||!loaded)return;
 raf=requestAnimationFrame(()=>{
  raf=0;if(!active()||!loaded)return;
  const main=frame.contentDocument?.querySelector('main');
  if(!main)return;
  const height=Math.ceil(main.getBoundingClientRect().height)+8;
  if(height>0&&Math.abs(frame.getBoundingClientRect().height-height)>2)frame.style.height=height+'px';
 });
}
function connect(){
 observer?.disconnect();
 const main=frame.contentDocument?.querySelector('main');
 if(!main)return;
 loaded=true;observer=new ResizeObserver(size);observer.observe(main);size();
}
function reset(){if(loaded)frame.contentDocument?.getElementById('reset')?.click();}
function activate(){
 if(!active())return;
 if(!frame.hasAttribute('src'))frame.src=frame.dataset.src;
 else size();
}
frame.addEventListener('load',connect);
slide.addEventListener('lesson:reset',reset);
new MutationObserver(()=>{if(active())activate();else{if(raf)cancelAnimationFrame(raf);raf=0;reset();}}).observe(slide,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',size);
activate();
})();
