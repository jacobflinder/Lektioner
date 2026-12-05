/* Keep the embedded demonstration visible and reset it with the lesson. */
(()=>{'use strict';
const frame=document.querySelector('.sim-frame'),slide=frame?.closest('.slide');
if(!frame||!slide)return;
let observer;
function size(){if(!slide.classList.contains('active'))return;
 const doc=frame.contentDocument;if(!doc?.body)return;
 const height=Math.ceil(doc.body.getBoundingClientRect().height)+8;
 if(height>0&&Math.abs(frame.getBoundingClientRect().height-height)>2)frame.style.height=height+'px';
}
function connect(){observer?.disconnect();const body=frame.contentDocument?.body;
 if(body){observer=new ResizeObserver(size);observer.observe(body);size();}
}
function reset(){frame.contentDocument?.getElementById('reset')?.click();}
frame.addEventListener('load',connect);
slide.addEventListener('lesson:reset',reset);
new MutationObserver(()=>{if(slide.classList.contains('active'))size();else reset();}).observe(slide,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',size);
connect();
})();