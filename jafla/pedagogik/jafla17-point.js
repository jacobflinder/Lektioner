// Point only at newly revealed teaching content. Keep one sprite in layout.
(()=>{
 const point=document.createElement('span');point.className='j17-point';point.setAttribute('role','img');point.setAttribute('aria-label','Jafla pekar mot det nya steget');
 const root=document.getElementById('result');
 if(!root)return;
 const allowed='#steps .solution-step,#explain p,#figure figure,#feedback [data-j18-recall],#feedback p,#feedback,#explain math';
 new MutationObserver(records=>{
  if(root.hidden){point.remove();return}
  let target=null;
  for(const record of records)for(const n of record.addedNodes){
   if(n===point)continue;
   if(n.nodeType!==1){if(record.target.id==='feedback'&&record.target.textContent.trim())target=record.target;continue}
   if(n.matches(allowed))target=n;
   else if(n.closest('#steps,#explain,#figure'))target=n.querySelector(allowed)||n;
  }
  if(!target||!target.isConnected||target.closest('[hidden]'))return;
  // Do not put HTML inside MathML, SVG or a paragraph.
  if(target.matches('math,svg')||target.closest('math,svg'))target=target.closest('math,svg').parentElement;
  if(target.matches('p'))target=target.parentElement;
  if(target.contains(point)&&target.firstElementChild===point)return;
  point.remove();target.prepend(point);void point.offsetWidth;
 }).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
})();
