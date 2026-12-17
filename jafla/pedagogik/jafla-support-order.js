/* Jafla: show the chosen activity before the menu, without removing support. */
(()=>{
 const actions=document.getElementById('actions'),result=document.getElementById('result');
 if(!actions||!result||actions.parentElement!==result.parentElement)return;
 const host=actions.parentElement,heading=document.getElementById('heading');
 const menuTitle=host.id==='help-menu'?host.querySelector(':scope > h2'):null;
 const toolbar=document.createElement('div');toolbar.id='jafla-support-switch';toolbar.dataset.focusExclude='';toolbar.hidden=true;
 toolbar.style.cssText='display:flex;justify-content:flex-end;margin:6px 0';
 const change=document.createElement('button');change.type='button';change.textContent='Byt stöd';change.setAttribute('aria-controls','actions');toolbar.append(change);
 host.insertBefore(toolbar,actions);actions.setAttribute('role','group');actions.setAttribute('aria-label','Stödval');
 actions.style.scrollMarginTop='12px';if(heading){heading.tabIndex=-1;heading.style.scrollMarginTop='12px';}
 function order(){
  const active=!result.hidden;
  if(active&&result.nextElementSibling!==actions)host.insertBefore(result,actions);
  else if(!active&&actions.nextElementSibling!==result)host.insertBefore(actions,result);
  toolbar.hidden=!active;if(menuTitle)menuTitle.hidden=active;
 }
 change.addEventListener('click',()=>{actions.querySelector('button:not(:disabled)')?.focus({preventScroll:true});actions.scrollIntoView({block:'start',behavior:'instant'});});
 actions.addEventListener('click',e=>{
  if(!e.target.closest('button:not(:disabled)'))return;
  order();
  // Move keyboard focus during the activation, not on a later animation frame.
  // Delayed focus must never interrupt a learner who has already started typing.
  if(!result.hidden&&heading){
   heading.focus({preventScroll:true});
   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!result.hidden&&document.activeElement===heading)heading.scrollIntoView({block:'start',behavior:'instant'});}));
  }
 });
 new MutationObserver(order).observe(result,{attributes:true,attributeFilter:['hidden']});order();
})();
