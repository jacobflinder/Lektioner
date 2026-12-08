/* Del 15: native MathML for the chapter's inspected trigonometric text fragments.
 Existing MathML, original model scripts, diagram geometry, and native form values remain intact. */
(()=>{
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
const m=(tag,...children)=>{const e=document.createElementNS(NS,tag);e.append(...children);return e;};
const mn=x=>m('mn',x),mi=x=>m('mi',x),mo=x=>m('mo',x),row=(...x)=>m('mrow',...x);
const roman=x=>{const e=mi(x);e.setAttribute('mathvariant','normal');return e};
const sups='⁰¹²³⁴⁵⁶⁷⁸⁹⁻',supvals='0123456789−',subs='₀₁₂₃₄₅₆₇₈₉',subvals='0123456789';
function make(s){
 const out=m('math');out.setAttribute('display','inline');out.setAttribute('aria-label',s);out.classList.add('del15-inline');
 const celsius=s.match(/^([−-]?\d+(?:[,.]\d+)?)?\s*°C$/);
 if(celsius){const unit=roman('°C');const gap=m('mspace');gap.setAttribute('width','.25em');out.append(celsius[1]?row(mn(celsius[1]),gap,unit):unit);return out}
 const parts=s.match(/(?:[0-9]+(?:[,.][0-9]+)?|arcsin|arccos|arctan|sin|cos|tan|cm|rad|π|[a-zA-Z]|[°√⁰¹²³⁴⁵⁶⁷⁸⁹⁻₀₁₂₃₄₅₆₇₈₉−+≈=<>≤≥≠±,;()|·×*/\-]|\s+)/g)||[];
 if(parts.join('')!==s)throw Error('unsupported '+s);
 let i=0;
 const ws=()=>{while(i<parts.length&&/^\s+$/.test(parts[i]))i++};
 const atom=()=>{
   ws();let p=parts[i++],e;if(!p)throw Error('missing atom');
   if(p==='('){e=row(mo('('),...seq(')'),mo(')'));if(parts[i++]!==')')throw Error('unclosed')}
   else if(p==='√'){e=m('msqrt',atom())}
   else if(/^\d/.test(p))e=mn(p);
   else if(/^(arcsin|arccos|arctan|sin|cos|tan|cm|rad)$/.test(p))e=roman(p);
   else if(/^[a-zA-Zπ]$/.test(p))e=mi(p);
   else if(p==='°')e=mo(p);else throw Error('unsupported atom '+p);
   while(i<parts.length&&sups.includes(parts[i])&&parts[i].length===1){let exp='';while(i<parts.length&&sups.includes(parts[i])&&parts[i].length===1)exp+=supvals[sups.indexOf(parts[i++])];e=m('msup',e,mn(exp))}
   if(i<parts.length&&subs.includes(parts[i])&&parts[i].length===1){let exp='';while(i<parts.length&&subs.includes(parts[i])&&parts[i].length===1)exp+=subvals[subs.indexOf(parts[i++])];e=m('msub',e,mn(exp))}
   return e;
 };
 function seq(end){const list=[];let factors=[];const flush=()=>{list.push(...factors);factors=[]};
  while(i<parts.length){ws();let p=parts[i];if(!p||p===end)break;
   if('−-+≈=<>≤≥≠±,;·×*|'.includes(p)){flush();list.push(mo(p==='-'?'−':p));i++;continue}
   if(p==='/'){i++;if(!factors.length)throw Error('fraction numerator');let den=atom();if(den.localName==='mi'&&/^(sin|cos|tan|arcsin|arccos|arctan)$/.test(den.textContent)){den=row(den,atom())}list.push(m('mfrac',row(...factors),row(den)));factors=[];continue}
   factors.push(atom());
  }flush();return list}
 const result=seq();if(i!==parts.length)throw Error('incomplete');
 out.append(row(...result));return out;
}
// Exact inspected expression families. Word boundaries avoid rewriting Swedish words,
// exercise numbers, link destinations or literal GeoGebra commands.
const S='[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*',V='[xvyuabtckrABCPhdn]';
const num='\\d+(?:,\\d+)?',deg='[−+]?'+num+'°';
const trig='(?:arcsin|arccos|arctan|sin|cos|tan)'+S;
const arg='(?:\\([^()\\n]+\\)|[−+]?(?:'+num+')?'+V+'|'+deg+'|'+num+')';
const approved=[
'cos v ≠ 0','cos x = 0','a = arcsin(−0,6)','a = arccos 0,4','t = sin x','180° − (−45°) = 225°','P = (x; y)','Q = (−x; −y)','19 °C','23 °C','21 °C','°C',
'sin x = −0,6','sin x = 0,6','sin x = 0,4','cos x = −0,4','cos x = 0,4','tan x = −1,2','tan x = 2','cos v = 0','cos 0° = 1','sin v = 0','sin v = ±1','sin x = ±1','tan x = −1','−1 ≤ c ≤ 1','0° ≤ x ≤ 360°','1080° ≤ x ≤ 1500°','cos(−45°)','cos(π/3)','cos(x − π/4)','y = √2/2','1/tan x','1 − sin² x','u − v','k > 0','A ≠ 0','x ≠ 0','n ≤ −1','n ≥ 4','x = π/2','x = 2π','(45°; 1,2)','(0°; 0)','(120°; 1,5)','(240°; 0)','(360°; −1,5)','(480°; 0)',
'3(sin² x − cos² x)','3sin² x + 3cos² x','3(sin x + cos x)','sin v + cos v = 1','sin² v + cos² v = 1','sin² v − cos² v = 1','cos(2x) = cos² x − sin² x','cos² v + sin² v','cos² v − sin² v','sin² v − cos² v','cos² x − sin² x','sin² x − 1','2 sin v · cos v','2sin v cos v','2cos² x − 1','2cos² v − 1','1 − 2sin² x','1 − 2sin² v','1 − sin² x','1 + sin² x','1 − sin x','+2 sin x cos x','−2 sin x cos x','−sin x cos x','sin x cos x','cos 30° · cos x','sin 30° · sin x','cos 90° · cos v','sin 90° · sin v','sin x = 1/2','sin x = −3/2','−2 ≤ 2 sin x ≤ 2','y = A sin(k(x + v)) + B','y = tan(k(x + v)) + B','y = a sin x + b cos x','y = A sin kx','y = A cos kx','y = A sin x','y = A cos x','y = tan kx','y = tan 2x','y = 2 tan x','y = sin x','2 cos(x + 30°) + 1','2 cos(x − 60°) + 1','2 cos(x + 60°) + 1','3(x − 60°)','3(x − 20°)','3(x + 20°)','P = 360°/k','P = 180°/k','360°/k','180°/k','−1 ≤ c ≤ 1','180° − v₁','v₁ + 180°','−v₁','180° − v','180° + v','90° − v','2π − (−π/6)','π − (−π/6)','π + (−π/6)','x − π/4','v = arcsin c','v = arccos c','v = arctan c','b = r · v','Q = (−a; b)','S = (a; −b)','R = (−a; −b)','T = (b; a)','(cos v; sin v)','(cos u; sin u)','(cos x; sin x)','2πr','|A|','1/tan x','√2/2','√3/2','±π/6','±π/4','±π/3','−π/6','2π/3','π/180','180/π','π/12','π/10','π/2','π/3','π/4','2π','y/x','x/2','sin⁻¹','cos⁻¹','tan⁻¹','3x − 20°','1² − 1²','1² + 1²','2² + 1²','2² − 1²','0/4','1/4','2/4','3/4','4/4','−3/2','1/2','d²','h²'];
const esc=x=>x.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const compare='(?:'+trig+'\\s+'+arg+'|'+V+'(?:\\([^()]+\\))?)\\s*[=≈≠≤≥<>]\\s*(?:[−+±]?'+num+'°?|[−+]?π(?:/\\d+)?|'+V+')';
const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+approved.sort((a,b)=>b.length-a.length).map(esc).join('|')+'|'+compare+'|'+trig+'\\s+'+arg+'|'+deg+'|π(?:/\\d+)?)(?![\\p{L}\\p{N}])','gu');

const SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const labelPattern=/^(?:[A-Za-z][₀₁₂₃₄₅₆₇₈₉]?|[−-]?\d+(?:,\d+)?(?:°|\s*(?:cm|m|s|h))?|[−-]?\d+\/\d+|π(?:\/\d+)?|[A-Za-z]\s*=\s*(?:\?|[A-Za-z]|[−-]?\d+(?:,\d+)?|\([−-]?[A-Za-z](?:,\s*|;\s*)[−-]?[A-Za-z]\))|\([−-]?[A-Za-z](?:,\s*|;\s*)[−-]?[A-Za-z]\)|[A-Za-z]\s*[−+]\s*[A-Za-z]|[2-9][A-Za-z]|[−-]?(?:sin|cos|tan) [a-z]|[a-z] \((?:h|m|s)\))$/;
function makeLabel(raw){
 const measure=raw.match(/^([−-]?\d+(?:,\d+)?)\s+(cm|m|s|h)$/);
 const axis=raw.match(/^([a-z]) \((h|m|s)\)$/);
 if(measure||axis){
  const out=m('math');out.setAttribute('display','inline');out.setAttribute('aria-label',raw);
  const gap=m('mspace');gap.setAttribute('width','.25em');
  out.append(measure?row(mn(measure[1]),gap,roman(measure[2])):row(mi(axis[1]),gap,mo('('),roman(axis[2]),mo(')')));
  return out;
 }
 return make(raw);
}
const labelSources=new WeakMap(),labelViews=new WeakMap();
function figureLabels(){
 // The graph engine recreates tick nodes when the interval changes. Never
 // leave a MathML overlay after its source label has been removed.
 for(const fo of document.querySelectorAll('foreignObject[data-del15-label]')){
  const source=labelSources.get(fo);
  if(!source?.isConnected||source.nextElementSibling!==fo||source.textContent.trim()!==fo.getAttribute('data-del15-label')){
   fo.remove();
   if(source?.isConnected){source.style.removeProperty('opacity');source.removeAttribute('aria-hidden');labelViews.delete(source)}
  }
 }
 for(const t of document.querySelectorAll('.slide:not([hidden]) svg text')){
  const raw=t.textContent.trim(),old=t.nextElementSibling;
  if(old?.hasAttribute('data-del15-label')&&old.getAttribute('data-del15-label')!==raw){old.remove();t.style.removeProperty('opacity');t.removeAttribute('aria-hidden')}
  const prior=labelViews.get(t);const position=[t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|');
  if(prior&&prior.position!==position){prior.fo.remove();t.style.removeProperty('opacity');t.removeAttribute('aria-hidden');labelViews.delete(t)}
  const directional=raw.match(/^([−-]?\d+(?:,\d+)?°)( moturs| medurs)$/);
  if(t.nextElementSibling?.hasAttribute('data-del15-label')||(!labelPattern.test(raw)&&!directional)||!t.getClientRects().length)continue;
  const svg=t.ownerSVGElement,view=svg.viewBox.baseVal;
  let b;try{b=t.getBBox()}catch(_){continue}
  if(!b.width||!b.height)continue;
  const cs=getComputedStyle(t),font=parseFloat(cs.fontSize)||16,fill=cs.fill,anchor=t.getAttribute('text-anchor')||cs.textAnchor||'start',fraction=raw.includes('/');
  let x=b.x-2,y=b.y-2,w=Math.max(b.width+8,font*1.1),h=Math.max(b.height+4,font*(fraction?2.05:1.45));
  if(fraction)y=b.y+(b.height-h)/2;
  if(anchor==='end')x=b.x+b.width-w+2;else if(anchor==='middle')x=b.x+(b.width-w)/2;
  // Separate the hypotenuse label from the neighbouring 30-degree angle.
  if(raw==='2'&&svg.closest('#specialtrianglar')&&t.getAttribute('x')==='294')x-=19;
  if(view.width){x=Math.max(view.x,Math.min(x,view.x+view.width-w));y=Math.max(view.y,Math.min(y,view.y+view.height-h))}
  let math;try{math=makeLabel(directional?directional[1]:raw)}catch(_){continue}
  math.setAttribute('style','font-size:'+font+'px;display:inline math;white-space:nowrap;line-height:1');
  math.classList.remove('del15-inline');
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del15-label',raw);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(v));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.setAttribute('style','height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='end'?'flex-end':anchor==='middle'?'center':'flex-start')+';color:'+fill+';font-weight:'+cs.fontWeight+';white-space:nowrap;overflow:visible;pointer-events:none');box.append(math);if(directional){const suffix=document.createElementNS(HTML,'span');suffix.textContent=directional[2];suffix.style.cssText='white-space:pre;font-size:'+font+'px';box.append(suffix)}fo.append(box);
  t.after(fo);labelSources.set(fo,t);labelViews.set(t,{fo,position});t.style.opacity='0';t.setAttribute('aria-hidden','true');
 }
}


/* Exact inspected expressions spanning an italic variable and adjacent text. */
function patchMixed(slide){
 const patterns=[
  ['1080° ≤ ','v',' ≤ 1500°'],['cos ','v',' ≠ 0'],
  ['sin ','x',' = 0,6'],['cos ','x',' = −0,4'],['tan ','x',' = −1,2'],
  ['cos ','x',' = 0'],['','a',' = arcsin(−0,6)'],['','a',' = arccos 0,4'],
  ['','d','²'],['','h','²'],['cos ','v',''],['sin ','v',''],['tan ','v',''],['−','a','']
 ];
 for(const el of slide.querySelectorAll('i,var')){
  if(el.closest('math,svg,code,pre,a,option')||el.children.length||!/^[A-Za-z]$/.test(el.textContent))continue;
  const variable=el.textContent,prev=el.previousSibling,next=el.nextSibling;
  const match=patterns.find(([left,v,right])=>v===variable&&(!left||prev?.nodeType===3&&prev.nodeValue.endsWith(left))&&(!right||next?.nodeType===3&&next.nodeValue.startsWith(right)));
  const [left,,right]=match||['',variable,''];let formula;
  try{formula=make(left+variable+right)}catch(_){continue}
  if(left)prev.nodeValue=prev.nodeValue.slice(0,-left.length);
  if(right)next.nodeValue=next.nodeValue.slice(right.length);
  el.replaceWith(formula);
 }
}
function patch(){
 for(const slide of document.querySelectorAll('.slide')){
  patchMixed(slide);
  const w=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode()){const n=w.currentNode;if(!n.parentElement?.closest('math,svg,style,script,input,select,textarea,option,code,pre,a')&&n.nodeValue.trim())nodes.push(n)}
  for(const n of nodes){
   const text=n.nodeValue;if(/SOC-\d|Socrative|NOKflex|\*sin\(/.test(text)||/GeoGebra/.test(text)&&!text.startsWith('Hel linje visar dina val.'))continue;
   const parts=[];let end=0;
   for(const hit of text.matchAll(pattern)){try{const x=make(hit[0]);parts.push(text.slice(end,hit.index),x);end=hit.index+hit[0].length}catch(_){}}
   if(end){parts.push(text.slice(end));n.replaceWith(...parts)}
  }
 }
}

const wrapped=new WeakMap();
function wrapLongRows(){
 const narrow=innerWidth<=580;
 for(const formula of document.querySelectorAll('.slide:not([hidden]) math[display="block"]')){
  if(formula.closest('svg')||!formula.getClientRects().length)continue;
  const prior=wrapped.get(formula);
  if(prior){if(!narrow){formula.replaceChildren(prior);wrapped.delete(formula)}continue}
  if(!narrow||formula.children.length!==1||formula.firstElementChild.localName!=='mrow')continue;
  const original=formula.firstElementChild,nodes=[...original.children];
  if(nodes.length<6)continue;
  // Measure the actual mathematical row, not the CSS width of its grid.
  const parent=formula.parentElement,pr=parent.getBoundingClientRect(),cs=getComputedStyle(parent);
  const available=Math.min(pr.width-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0),innerWidth-58);
  const natural=original.getBoundingClientRect().width;
  if(natural<=available-4)continue;
  const widths=nodes.map(n=>n.getBoundingClientRect().width+1);
  const chunks=[];let start=0;
  while(start<nodes.length){
   let total=0,end=start,lastBreak=-1;
   while(end<nodes.length){
    const n=nodes[end];
    if(end>start&&n.localName==='mo'&&/^[=+−]$/.test(n.textContent))lastBreak=end;
    if(total+widths[end]>available-10&&end>start)break;
    total+=widths[end++];
   }
   if(end===nodes.length){chunks.push(nodes.slice(start));break}
   if(lastBreak>start)end=lastBreak;
   else {chunks.length=0;break} // Never split within a factor or an application.
   chunks.push(nodes.slice(start,end));start=end;
  }
  if(chunks.length<2)continue;
  const table=m('mtable');table.setAttribute('columnalign','left');table.setAttribute('rowspacing','0.25em');table.setAttribute('displaystyle','true');
  for(const chunk of chunks)table.append(m('mtr',m('mtd',row(...chunk.map(n=>n.cloneNode(true))))));
  const outer=row(table);wrapped.set(formula,original);formula.replaceChildren(outer);
 }
}
window.addEventListener('resize',()=>requestAnimationFrame(wrapLongRows));

const style=document.createElement('style');style.textContent='.del15-inline{display:inline math;font-size:max(1em,18px);vertical-align:baseline;max-width:100%}';style.textContent+='\n@media(max-width:580px){html[data-focus-pedagogical="ma4-kap1"] .slide{grid-template-columns:minmax(0,1fr)}html[data-focus-pedagogical="ma4-kap1"] .slide :is(.math-givens,.math-steps,.answer-body,.work,.card,.task,details,.practice,.calculation-pair){min-width:0;max-width:100%}html[data-focus-pedagogical="ma4-kap1"] .slide :is(select,input){max-width:100%;min-width:0}html[data-focus-pedagogical="ma4-kap1"] .slide h1{overflow-wrap:anywhere}}';document.head.append(style);
let pending=false;const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;patch();figureLabels();wrapLongRows()})}};
patch();figureLabels();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&(r.type==='attributes'&&e.matches('.slide,details')||e.closest('svg')&&(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===3||n.nodeType===1&&n.matches('text,g,path,line,circle'))||r.type==='characterData'&&e.closest('text')||r.type==='attributes'&&e.matches('text')&&['x','y','transform'].includes(r.attributeName))||!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg'))))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class','x','y','transform']});
})();