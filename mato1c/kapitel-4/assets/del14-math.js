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
 const parts=s.match(/(?:[0-9]+(?:[,.][0-9]+)?|sin|cos|tan|cm|m|[a-zA-Z]|[°√²₀₁₂₃₄₅₆₇₈₉−+≈=<>≤≥,;()·?\-]|\s+)/g)||[];
 if(parts.join('')!==s)throw Error('unsupported '+s);
 for(let i=0;i<parts.length;i++){
  const p=parts[i];if(/^\s+$/.test(p))continue;
  if(p==='√'){const n=parts[++i];if(!/^\d+$/.test(n))throw Error('root');r.append(m('msqrt',mn(n)));continue}
  if(/^[₀₁₂₃₄₅₆₇₈₉]$/.test(p)){const n=r.lastElementChild;if(!n)throw Error('subscript');r.append(m('msub',n,mn(String('₀₁₂₃₄₅₆₇₈₉'.indexOf(p)))));continue}
  if(p==='²'){const n=r.lastElementChild;if(!n)throw Error('power');r.append(m('msup',n,mn('2')));continue}
  if(/^\d/.test(p))r.append(mn(p));
  else if(/^(cm|m)$/.test(p)&&r.lastElementChild?.localName==='mn'){const gap=m('mspace');gap.setAttribute('width','.25em');r.append(gap,roman(p));}
  else if(/^(sin|cos|tan|cm)$/.test(p))r.append(roman(p));
  else if(/^[a-zA-Z]$/.test(p))r.append(mi(p));
  else r.append(mo(p==='-'?'−':p));
 }
 return out;
}
const patterns=/(?:P\s*≈\s*\([−-]?\d+,\d+;\s*[−-]?\d+,\d+\)|(?:sin|cos|tan)\s+[vABC]\s*=\s*[−-]?\d+(?:,\d+)?|(?:sin|cos|tan)\s*≈\s*[−-]?\d+(?:,\d+)?|[−-]?\d+(?:,\d+)?°\s*−\s*[−-]?\d+(?:,\d+)?°|[−-]?\d+(?:,\d+)?°\s*[<>≤≥]\s*v\s*[<>≤≥]\s*[−-]?\d+(?:,\d+)?°|[−-]?\d+(?:,\d+)?\s+cm²|[−-]?\d+(?:,\d+)?\s+(?:cm|m)\b|√[23]|[−-]?\d+(?:,\d+)?°)/g;

const SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const labelPattern=/^(?:[A-Za-z][₀₁₂₃₄₅₆₇₈₉]?|[−-]?\d+(?:,\d+)?(?:°|\s*(?:cm|m))?|[A-Za-z]\s*=\s*(?:\?|[−-]?\d+(?:,\d+)?(?:\s*(?:cm|m))?|\([−-]?[A-Za-z](?:,\s*|;\s*)[−-]?[A-Za-z]\))|\([−-]?[A-Za-z](?:,\s*|;\s*)[−-]?[A-Za-z]\)|[A-Za-z]\s*[−+]\s*[A-Za-z]|180°\s*−\s*[A-Za-z]|[−-]?sin v|\?)$/;
function figureLabels(){
 for(const t of document.querySelectorAll('.slide.active svg text')){
  const raw=t.textContent.trim(),old=t.nextElementSibling;
  if(old?.hasAttribute('data-del14-label')&&old.getAttribute('data-del14-label')!==raw){old.remove();t.style.removeProperty('opacity');t.removeAttribute('aria-hidden')}
  if(t.nextElementSibling?.hasAttribute('data-del14-label')||!labelPattern.test(raw)||!t.getClientRects().length)continue;
  const svg=t.ownerSVGElement,view=svg.viewBox.baseVal;
  let b;try{b=t.getBBox()}catch(_){continue}
  if(!b.width||!b.height)continue;
  const cs=getComputedStyle(t),font=parseFloat(cs.fontSize)||16,fill=cs.fill,anchor=t.getAttribute('text-anchor')||cs.textAnchor||'start';
  let x=b.x-2,y=b.y-2,w=Math.max(b.width+8,font*1.1),h=Math.max(b.height+4,font*1.45);
  if(anchor==='end')x=b.x+b.width-w+2;else if(anchor==='middle')x=b.x+(b.width-w)/2;
  if(view.width){x=Math.max(view.x,Math.min(x,view.x+view.width-w));y=Math.max(view.y,Math.min(y,view.y+view.height-h))}
  let math;try{math=make(raw)}catch(_){continue}
  math.setAttribute('style','font-size:'+font+'px;display:inline math;white-space:nowrap;line-height:1');
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del14-label',raw);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(v));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.setAttribute('style','height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='end'?'flex-end':anchor==='middle'?'center':'flex-start')+';color:'+fill+';font-weight:'+cs.fontWeight+';white-space:nowrap;overflow:visible;pointer-events:none');box.append(math);fo.append(box);
  t.after(fo);t.style.opacity='0';t.setAttribute('aria-hidden','true');
 }
}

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
let pending=false;const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;patch();figureLabels()})}};
patch();figureLabels();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&(r.type==='attributes'&&e.matches('.slide,.answer,.case-panel,.deferred-series')||e.closest('svg')&&r.type==='childList'&&[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&n.matches('text,g,path,line,circle'))||!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg'))))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
})();