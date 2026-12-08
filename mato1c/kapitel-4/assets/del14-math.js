/* Del 14: supplement existing native MathML without changing lesson data or geometry. */
(()=>{
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
const m=(tag,...children)=>{const e=document.createElementNS(NS,tag);e.append(...children);return e;};
const mn=x=>m('mn',x),mi=x=>m('mi',x),mo=x=>m('mo',x),row=(...x)=>m('mrow',...x);
const roman=x=>{const e=mi(x);e.setAttribute('mathvariant','normal');return e};
function make(s){
 const out=m('math');out.setAttribute('display','inline');out.setAttribute('aria-label',s);
 const r=row();out.append(r);
 const parts=s.match(/(?:[0-9]+(?:[,.][0-9]+)?|sin|cos|tan|cm|m|[a-zA-Z]|[°√²−+≈=<>≤≥,;()·]|\s+)/g)||[];
 if(parts.join('')!==s)throw Error('unsupported '+s);
 for(let i=0;i<parts.length;i++){
  const p=parts[i];if(/^\s+$/.test(p))continue;
  if(p==='√'){const n=parts[++i];if(!/^\d+$/.test(n))throw Error('root');r.append(m('msqrt',mn(n)));continue}
  if(p==='²'){const n=r.lastElementChild;if(!n)throw Error('power');r.append(m('msup',n,mn('2')));continue}
  if(/^\d/.test(p))r.append(mn(p));
  else if(/^(sin|cos|tan|cm|m)$/.test(p))r.append(roman(p));
  else if(/^[a-zA-Z]$/.test(p))r.append(mi(p));
  else r.append(mo(p));
 }
 return out;
}
const patterns=/(?:P\s*≈\s*\([−-]?\d+,\d+;\s*[−-]?\d+,\d+\)|(?:sin|cos|tan)\s+[vABC]\s*=\s*[−-]?\d+(?:,\d+)?|(?:sin|cos|tan)\s*≈\s*[−-]?\d+(?:,\d+)?|[−-]?\d+(?:,\d+)?°\s*−\s*[−-]?\d+(?:,\d+)?°|[−-]?\d+(?:,\d+)?°\s*[<>≤≥]\s*v\s*[<>≤≥]\s*[−-]?\d+(?:,\d+)?°|[−-]?\d+(?:,\d+)?\s+cm²|[−-]?\d+(?:,\d+)?\s+(?:cm|m)\b|√[23]|[−-]?\d+(?:,\d+)?°)/g;
function patch(){
 for(const slide of document.querySelectorAll('.slide')){
  const w=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode()){const n=w.currentNode;if(!n.parentElement?.closest('math,svg,style,script,input,select,textarea,option,button,code,a,summary')&&n.nodeValue.trim())nodes.push(n)}
  for(const n of nodes){
   const text=n.nodeValue;if(/SOC-\d|Socrative|PhET/.test(text))continue;
   const parts=[];let end=0;
   for(const hit of text.matchAll(patterns)){
    // Coordinates in the original model retain the ASCII minus as the existing numeric readout.
    try{const x=make(hit[0]);parts.push(text.slice(end,hit.index),x);end=hit.index+hit[0].length}catch(_){}
   }
   if(end){parts.push(text.slice(end));n.replaceWith(...parts)}
  }
 }
}
let pending=false;const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;patch()})}};
patch();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg')))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true});
})();