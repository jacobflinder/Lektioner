/* Read source notation in visible text without depending on MathML's flattened glyphs.
 * Existing native MathML and unconverted text retain the browser's original reading.
 * Never include a hidden answer or a closed disclosure's body. */
'use strict';
async function sourceText(locator){
 return locator.evaluate(el=>{
  const added='math[data-del18-added][aria-label]';
  if(!el.matches(added)&&!el.querySelector(added))return el.innerText;
  function displayed(e){
   for(let p=e;p;p=p.parentElement){
    const c=getComputedStyle(p);
    if(p.hidden||c.display==='none'||c.visibility==='hidden'||c.visibility==='collapse')return false;
    if(p.matches('details:not([open])')&&p!==e&&!p.querySelector(':scope > summary')?.contains(e))return false;
    if(p===el)break;
   }
   return true;
  }
  function read(n){
   if(n.nodeType===3)return n.nodeValue;
   if(n.nodeType!==1||!displayed(n))return '';
   if(n.matches(added))return n.getAttribute('aria-label');
   if(!n.querySelector(added))return n.innerText??n.textContent;
   const content=[...n.childNodes].map(read).join('');
   return /^(inline|contents)/.test(getComputedStyle(n).display)?content:' '+content+' ';
  }
  return read(el).replace(/\s+/g,' ').trim();
 });
}
module.exports={sourceText};
