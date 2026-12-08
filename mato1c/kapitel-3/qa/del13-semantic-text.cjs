'use strict';
// Preserve original assertions, using the original spelling only for MathML
// introduced by Del 13. Existing native MathML tests remain unchanged.
module.exports=async function semanticText(locator,mode='innerText'){
 return locator.evaluate((el,mode)=>{
  if(!el.querySelector('math[data-del13-added],foreignObject[data-del13-label]'))return el[mode];
  const clone=el.cloneNode(true);
  for(const node of clone.querySelectorAll('foreignObject[data-del13-label]'))node.remove();
  for(const math of clone.querySelectorAll('math[data-del13-added]'))math.replaceWith(document.createTextNode(math.getAttribute('data-del13-original')||math.getAttribute('aria-label')||math.textContent));
  if(mode==='textContent'||!el.getClientRects().length)return clone.textContent;
  const temp=document.createElement('div');temp.style.cssText='position:absolute;left:-10000px;top:0;width:'+Math.max(1,el.getBoundingClientRect().width)+'px;pointer-events:none';
  temp.append(clone);document.body.append(temp);
  try{return clone.innerText}finally{temp.remove()}
 },mode);
};
