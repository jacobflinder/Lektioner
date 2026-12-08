'use strict';
// Preserve numerical regression assertions when HTML notation has become native MathML.
module.exports=async function semanticText(locator){
 return locator.evaluate(root=>{
  const math=n=>{
   if(n.nodeType===3)return n.nodeValue;
   if(n.nodeType!==1)return '';
   const a=[...n.children].map(math), tag=n.localName;
   if(tag==='msup'){
    if(a[1]==='′')return a[0]+'′';
    const supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁻';
    if(/^[0-9−-]+$/.test(a[1]))return a[0]+[...a[1].replace(/-/g,'−')].map(c=>supers['0123456789−'.indexOf(c)]).join('');
    return a[0]+'^'+a[1];
   }
   if(tag==='msub'||tag==='munder')return a[0]+'_'+a[1];
   if(tag==='mfrac')return a[0]+'/'+a[1];
   if(tag==='msqrt')return '√'+a.join('');
   if(tag==='mspace')return ' ';
   return [...n.childNodes].map(math).join('');
  };
  const walk=n=>{
   if(n.nodeType===3)return n.nodeValue;
   if(n.nodeType!==1)return '';
   if(n.matches('script,style,[hidden]')||getComputedStyle(n).display==='none'||getComputedStyle(n).visibility==='hidden')return '';
   if(n.localName==='math')return math(n);
   if(n.matches('details:not([open])'))return walk(n.querySelector('summary'));
   return [...n.childNodes].map(walk).join('');
  };
  return walk(root).replace(/\s/g,'');
 });
};
