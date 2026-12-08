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
'sin x = −0,6','sin x = 0,6','sin x = 0,4','cos x = −0,4','cos x = 0,4','tan x = −1,2','tan x = 2','cos v = 0','cos 0° = 1','sin v = 0','sin v = ±1','sin x = ±1','tan x = −1','−1 ≤ c ≤ 1','0° ≤ x ≤ 360°','1080° ≤ x ≤ 1500°','cos(−45°)','cos(π/3)','cos(x − π/4)','y = √2/2','1/tan x','1 − sin² x','u − v','k > 0','A ≠ 0','x ≠ 0','n ≤ −1','n ≥ 4','x = π/2','x = 2π','(45°; 1,2)','(0°; 0)','(120°; 1,5)','(240°; 0)','(360°; −1,5)','(480°; 0)',
'3(sin² x − cos² x)','3sin² x + 3cos² x','3(sin x + cos x)','sin v + cos v = 1','sin² v + cos² v = 1','sin² v − cos² v = 1','cos(2x) = cos² x − sin² x','cos² v + sin² v','cos² v − sin² v','sin² v − cos² v','cos² x − sin² x','sin² x − 1','2 sin v · cos v','2sin v cos v','2cos² x − 1','2cos² v − 1','1 − 2sin² x','1 − 2sin² v','1 − sin² x','1 + sin² x','1 − sin x','+2 sin x cos x','−2 sin x cos x','−sin x cos x','sin x cos x','cos 30° · cos x','sin 30° · sin x','cos 90° · cos v','sin 90° · sin v','sin x = 1/2','sin x = −3/2','−2 ≤ 2 sin x ≤ 2','y = A sin(k(x + v)) + B','y = tan(k(x + v)) + B','y = a sin x + b cos x','y = A sin kx','y = A cos kx','y = A sin x','y = A cos x','y = tan kx','y = tan 2x','y = 2 tan x','y = sin x','2 cos(x + 30°) + 1','2 cos(x − 60°) + 1','2 cos(x + 60°) + 1','3(x − 60°)','3(x − 20°)','3(x + 20°)','P = 360°/k','P = 180°/k','360°/k','180°/k','−1 ≤ c ≤ 1','180° − v₁','v₁ + 180°','−v₁','180° − v','180° + v','90° − v','2π − (−π/6)','π − (−π/6)','π + (−π/6)','x − π/4','v = arcsin c','v = arccos c','v = arctan c','b = r · v','Q = (−a; b)','S = (a; −b)','R = (−a; −b)','T = (b; a)','(cos v; sin v)','(cos u; sin u)','(cos x; sin x)','2πr','|A|','1/tan x','√2/2','√3/2','±π/6','±π/4','±π/3','−π/6','2π/3','π/180','180/π','π/12','π/10','π/2','π/3','π/4','2π','y/x','x/2','sin⁻¹','cos⁻¹','tan⁻¹','3x − 20°','1² − 1²','1² + 1²','2² + 1²','2² − 1²','0/4','1/4','2/4','3/4','4/4','−3/2','1/2','d²','h²'];
const esc=x=>x.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const compare='(?:'+trig+'\\s+'+arg+'|'+V+'(?:\\([^()]+\\))?)\\s*[=≈≠≤≥<>]\\s*(?:[−+±]?'+num+'°?|[−+]?π(?:/\\d+)?|'+V+')';
const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+approved.sort((a,b)=>b.length-a.length).map(esc).join('|')+'|'+compare+'|'+trig+'\\s+'+arg+'|'+deg+'|π(?:/\\d+)?)(?![\\p{L}\\p{N}])','gu');
function patch(){
 for(const slide of document.querySelectorAll('.slide')){
  const w=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode()){const n=w.currentNode;if(!n.parentElement?.closest('math,svg,style,script,input,select,textarea,option,code,pre,a')&&n.nodeValue.trim())nodes.push(n)}
  for(const n of nodes){
   const text=n.nodeValue;if(/SOC-\d|Socrative|GeoGebra|NOKflex|\*sin\(/.test(text))continue;
   const parts=[];let end=0;
   for(const hit of text.matchAll(pattern)){try{const x=make(hit[0]);parts.push(text.slice(end,hit.index),x);end=hit.index+hit[0].length}catch(_){}}
   if(end){parts.push(text.slice(end));n.replaceWith(...parts)}
  }
 }
}
const style=document.createElement('style');style.textContent='.del15-inline{display:inline-block;font-size:max(1em,18px);vertical-align:baseline;max-width:100%}';document.head.append(style);
let pending=false;const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;patch()})}};
patch();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg')))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true});
})();