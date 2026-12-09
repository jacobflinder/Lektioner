/* Native MathML for existing Ma5 model values, not a second calculation engine.
 * Loaded only on chapters 2–4 after their original model scripts.
 * Each aria-label retains the exact original notation for source comparison. */
(()=>{
'use strict';
const chapter=document.documentElement.dataset.focusPedagogical;
if(!/^ma5-kap[234]$/.test(chapter||''))return;
const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const node=(tag,text)=>{const e=document.createElementNS(NS,tag);if(text!==undefined)e.textContent=text;return e};
function make(raw){
 const m=node('math'),row=node('mrow');
 m.setAttribute('display','inline');m.setAttribute('data-ma5-model-math','');m.setAttribute('aria-label',raw);
 if(raw==='(√3, 2)'){const r=node('msqrt');r.append(node('mn','3'));row.append(node('mo','('),r,node('mo',','),node('mn','2'),node('mo',')'))}
 else for(const t of raw.match(/\d+(?:[,.]\d+)?|°C|min|[A-Za-zα-ωΑ-Ω]|[^\s]/gu)||[]){
  if(/^\d/.test(t))row.append(node('mn',t));
  else if(/^(°C|min|s)$/.test(t)){const space=node('mspace');space.setAttribute('width','.2em');const unit=node('mi',t);unit.setAttribute('mathvariant','normal');row.append(space,unit)}
  else if(/^[A-Za-zα-ωΑ-Ω]$/u.test(t))row.append(node('mi',t));
  else if(t==='✓'||t==='○'){const space=node('mspace');space.setAttribute('width','.25em');row.append(space,node('mo',t))}
  else row.append(node('mo',t));
 }
 m.append(row);return m;
}
function patch(el,re){
 for(const child of [...el.childNodes]){
  if(child.nodeType!==3)continue;
  const raw=child.nodeValue;re.lastIndex=0;
  const matches=[...raw.matchAll(re)];if(!matches.length)continue;
  const fragment=document.createDocumentFragment();let offset=0;
  for(const match of matches){fragment.append(document.createTextNode(raw.slice(offset,match.index)),make(match[0]));offset=match.index+match[0].length}
  fragment.append(document.createTextNode(raw.slice(offset)));child.replaceWith(fragment);
 }
}
function numberLabels(selector){for(const el of document.querySelectorAll(selector)){if(el.children.length)continue;const text=el.textContent;if(/^[−+-]?\d+(?:[,.]\d+)?$/.test(text))el.replaceChildren(make(text));else if(/^[→←]$/.test(text))el.replaceChildren(make(text))}}
function chapter2(){
 for(const el of document.querySelectorAll('.proof-chain,.clock-face,.horse-track,.seq-dots,.seq-bar,.seq-row,.seq-timeline'))if(!el.hasAttribute('data-focus-graphic'))el.setAttribute('data-focus-graphic','');
 numberLabels('.seq-row span,.seq-row b,.seq-timeline span,.seq-disk,[data-hour],.factor-table td,.factor-table th');
 for(const el of document.querySelectorAll('[data-case]')){
  if(!el.children.length&&/^P\([0-3]\) [✓○]$/.test(el.textContent))el.replaceChildren(make(el.textContent));
 }
 for(const el of document.querySelectorAll('[data-induction] output'))patch(el,/P\([0-3]\)/g);
 for(const el of document.querySelectorAll('[data-horses] [data-time],[data-horses] .horse-row strong,[data-horses] [data-shift]'))patch(el,/[−+-]?\d+ s/g);
 for(const el of document.querySelectorAll('[data-halves] output,[data-steps] output,[data-hanoi] output,[data-clock] [role="status"]'))patch(el,/[−+-]?\d+(?:[,.]\d+)?/g);
}
function graphLabels(){
 for(const t of document.querySelectorAll('.analys-figure svg text,.diff-figure svg text')){
  if(t.hasAttribute('data-ma5-svg-source')||!t.getClientRects().length||getComputedStyle(t).visibility==='hidden')continue;
  const raw=t.textContent.trim();
  if(!/^[−-]?\d+(?:[.,]\d+)?$/.test(raw)&&!['x','y','r','h','a','b','c','A','(√3, 2)'].includes(raw))continue;
  const b=t.getBBox();if(!b.width||!b.height)continue;
  const size=parseFloat(getComputedStyle(t).fontSize)||12,w=Math.max(b.width+8,b.width*1.4),h=b.height+8;
  const fo=document.createElementNS(SVG,'foreignObject');
  fo.setAttribute('data-ma5-svg-math','');fo.setAttribute('x',String(b.x+(b.width-w)/2));fo.setAttribute('y',String(b.y+(b.height-h)/2));fo.setAttribute('width',String(w));fo.setAttribute('height',String(h));
  fo.style.overflow='visible';fo.style.pointerEvents='none';
  const holder=document.createElementNS(HTML,'div');holder.style.cssText='display:flex;justify-content:center;align-items:center;width:100%;height:100%;overflow:visible;color:'+getComputedStyle(t).fill+';font-size:'+size+'px;line-height:1';
  const m=make(raw);m.style.cssText='font-size:'+size+'px;max-width:none;flex:none;margin:0';
  holder.append(m);fo.append(holder);t.after(fo);
  // Preserve the graph's original axis anchor even when WebKit's MathML font
  // is wider than its SVG text font. Fit only the label, never the plot.
  const svg=t.closest('svg'),vb=svg.viewBox.baseVal,ctm=t.getScreenCTM();
  if(vb.width&&ctm){
   const sx=Math.hypot(ctm.a,ctm.b),sy=Math.hypot(ctm.c,ctm.d);
   const anchor=getComputedStyle(t).textAnchor,margin=1;
   if(sx&&sy){
    let r=m.getBoundingClientRect();
    const right=b.x+b.width,left=b.x,center=b.x+b.width/2;
    const available=anchor==='end'?right-vb.x-margin:anchor==='start'?vb.x+vb.width-left-margin:vb.width-2*margin;
    if(available>0&&r.width/sx>available){m.style.fontSize=Math.max(8,size*available/(r.width/sx)*.98)+'px';r=m.getBoundingClientRect()}
    const actual=r.width/sx;
    const target=anchor==='end'?right-actual/2:anchor==='start'?left+actual/2:center;
    const clamped=Math.max(vb.x+margin+actual/2,Math.min(vb.x+vb.width-margin-actual/2,target));
    fo.setAttribute('x',String(clamped-w/2));
   }
  }
  t.setAttribute('data-ma5-svg-source','');t.setAttribute('aria-hidden','true');
 }
}
function chapter34(){
 for(const el of document.querySelectorAll('[data-secant] output'))patch(el,/h = [−+-]?\d+(?:[,.]\d+)?|(?<=lutning är )[−+-]?\d+(?:[,.]\d+)?|(?<=gränsvärdet är )2/g);
 for(const el of document.querySelectorAll('[data-diff-graph] output'))patch(el,/(?:C|D|y\(0\)|x|y) = [−+-]?\d+(?:[,.]\d+)?(?: min| °C)?/g);
 graphLabels();
}
const style=document.createElement('style');style.textContent='svg text[data-ma5-svg-source]{opacity:0!important} .proof-chain math[data-ma5-model-math]{white-space:nowrap}';document.head.append(style);
let pending=false;
function refresh(){pending=false;if(chapter==='ma5-kap2')chapter2();else chapter34();window.PedagogicalFocus?.refresh()}
function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
refresh();
new MutationObserver(records=>{if(records.some(r=>{
 const e=r.target.nodeType===1?r.target:r.target.parentElement;
 if(!e||e.closest('math,foreignObject,#pf-ui'))return false;
 if(r.type==='attributes')return r.attributeName==='hidden'||r.attributeName==='open'||r.attributeName==='class';
 return !!e.closest('.slide');
}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class']});
window.addEventListener('resize',schedule);
})();
