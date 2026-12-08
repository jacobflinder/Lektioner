/* Del 13: isolated native MathML supplement. No formula values or worked methods are changed. */
(()=>{
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
const m=(tag,...children)=>{const e=document.createElementNS(NS,tag);for(const c of children)e.append(c);return e;};
const mi=s=>m('mi',s),mo=s=>m('mo',s),mn=s=>m('mn',s),row=(...a)=>m('mrow',...a),up=(b,e)=>m('msup',b,e),sub=(b,e)=>m('msub',b,e);
const roman=s=>{const e=mi(s);e.setAttribute('mathvariant','normal');return e};
const sups='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣ',values='0123456789−+nkax',subs='₀₁₂₃₄₅₆₇₈₉ᵢ',subvals='0123456789i';
const isVar=c=>/^[a-zA-ZΔπ]$/.test(c||'');
const num=/^\d+(?:[,.]\d+)?/;
const operators='=≈≠≤≥<>±+−-·×→,;:⇒⇔';
function parse(raw){
 let i=0,s=raw.trim(),a=[];
 const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};
 function atom(){
   ws();let ch=s[i],v,t;
   if(!ch)throw Error('missing atom');
   if('([{'.includes(ch)){
     i++;const end={'(':')','[':']','{':'}'}[ch],body=seq(end);
     if(s[i++]!==end)throw Error('unclosed bracket');
     v=ch==='{'?row(...body):row(mo(ch),...body,mo(end));
   }else if(ch==='√'){i++;v=m('msqrt',atom())}
   else if((t=s.slice(i).match(num))){i+=t[0].length;v=mn(t[0])}
   else if((t=s.slice(i).match(/^(?:ln|lg|lim)(?![a-z])/))){i+=t[0].length;v=roman(t[0])}
   else if(isVar(ch)){i++;v=mi(ch)}
   else if(ch==='∞'){i++;v=mo(ch)}
   else throw Error('unsupported '+ch);
   while(i<s.length){
    const c=s[i];
    if(c==='′'||c==='″'){i++;v=up(v,mo(c));continue}
    if(sups.includes(c)){let val='';while(i<s.length&&sups.includes(s[i]))val+=values[sups.indexOf(s[i++])];v=up(v,row(...Array.from(val,x=>/\d/.test(x)?mn(x):isVar(x)?mi(x):mo(x))));continue}
    if(subs.includes(c)){let val='';while(i<s.length&&subs.includes(s[i]))val+=subvals[subs.indexOf(s[i++])];v=sub(v,/^\d+$/.test(val)?mn(val):mi(val));continue}
    if(c==='^'){i++;v=up(v,atom());continue}
    break;
   }
   return v;
 }
 function seq(end){
  let out=[],factors=[];
  const flush=()=>{out.push(...factors);factors=[]};
  while(i<s.length){
   ws();let c=s[i];if(!c||c===end)break;
   if(operators.includes(c)){flush();i++;out.push(mo(c==='-'?'−':c));continue}
   if(c==='/'){i++;if(!factors.length)throw Error('empty numerator');let den=atom();out.push(m('mfrac',row(...factors),row(den)));factors=[];continue}
   factors.push(atom());
  }flush();return out;
 }
 a=seq();if(i!==s.length||!a.length)throw Error('incomplete formula');
 return a;
}
const frac=(a,b)=>m('mfrac',row(...a),row(...b));
const units=new Set(['m','s','cm','min','minut','minuter','liter','kr','st','W','J','kJ','a.e.','m/s','m/s²','cm³','cm²','liter/min','liter/min²','liter/minut']);
function unit(u){
 if(u.includes('/')){let [a,b]=u.split('/');return frac([unit(a)],[unit(b)])}
 if(/[²³]$/.test(u))return up(roman(u.slice(0,-1)),mn(u.endsWith('²')?'2':'3'));
 return roman(u);
}
function make(raw,display='inline'){
 const e=m('math');e.setAttribute('display',display);e.setAttribute('aria-label',raw);e.setAttribute('data-del13-added','');
 // Measurements with units are kept together; Swedish thousands separators are retained.
 if(units.has(raw)){e.append(unit(raw));return e}
 const measure=raw.match(/^([−-]?\d+(?: \d{3})*(?:,\d+)?)\s*(m\/s²|m\/s|cm³|cm²|cm|m|s|min|liter\/min²|liter\/minut|liter\/min|liter|kr|st|W|J|kJ|a\.e\.)$/);
 if(measure){e.append(row(mn(measure[1]),mspace(),unit(measure[2])));return e}
 // The units at the end of a labelled equation are not algebraic variables.
 const eqUnit=raw.match(/^(.*?)(?:\s+)(m\/s²|m\/s|cm³|cm²|cm|m|s|min|liter\/min²|liter\/minut|liter\/min|liter|kr|st|W|J|kJ|a\.e\.)$/);
 if(eqUnit&&/[=≈]/.test(eqUnit[1])){e.append(row(...parse(eqUnit[1]),mspace(),unit(eqUnit[2])));return e}
 e.append(row(...parse(raw)));return e;
}
function mspace(){const e=m('mspace');e.setAttribute('width','0.25em');return e}
const escape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const vars='xytahbCkfFgGhHpPqQrRsSvVAKN';
const script='[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣ₀₁₂₃₄₅₆₇₈₉ᵢ′″]*';
const variable='['+vars+']'+script;
const number='[−-]?\\d+(?:,\\d+)?';
const arg='\\((?:[−-]?\\d+(?:,\\d+)?|['+vars+'](?:[ᵢ₀₁₂₃₄₅₆₇₈₉])?)\\)';
const func=variable+arg;
const factor='(?:'+func+'|'+variable+'|'+number+'|√'+variable+')';
const product='(?:'+factor+')+';
const expr='[−-]?(?:'+product+')(?:\\s*[+−·×/]\\s*'+product+')*';
const comparison='(?:'+expr+')(?:\\s*[=≈≠≤≥<>]\\s*'+expr+')+';
const rawPattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+comparison+'|'+func+'|['+vars+'][′″]|[−-]?['+vars+'][²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]|Δ[xt]|(?:'+number+')\\s+(?:m/s²|m/s|cm³|cm²|cm|liter/min²|liter/min|liter|kr|st|W|J|kJ|a\\.e\\.))(?![\\p{L}\\p{N}])','gu');
const exactSelector='.math-inline,.inline-math,.mathsmall,.math-sm,.eq-sm,.math-fresh,.mathline,.math-display,.math-work,.solution-equation,.method-math,.solution-math-inline,.math';
const excluded='math,svg,style,script,textarea,select,option,pre,code,[contenteditable],#pf-ui';
function correctExisting(root){
 for(const el of root.querySelectorAll('math mo')){
  if(!['′','″'].includes(el.textContent))continue;
  const prev=el.previousElementSibling;
  if(!prev||!['mi','msub'].includes(prev.localName))continue;
  if(['mover','munder','msup','msub','msubsup','munderover'].includes(el.parentElement.localName))continue;
  const power=m('msup',prev.cloneNode(true),el.cloneNode(true));prev.replaceWith(power);el.remove();
 }
}
function patchText(root){
 if(!root?.querySelectorAll)return;
 // Fully marked formula spans first; keep markup and existing worked equations intact.
 for(const el of root.querySelectorAll(exactSelector)){
  if(el.closest(excluded)||el.querySelector('math,svg,button,input,select,a')||el.children.length)continue;
  const raw=el.textContent.trim();
  if(!raw||raw.length>110||!/^[\p{L}\d\s′″⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣ₀₁₂₃₄₅₆₇₈₉ᵢΔπ=≈≠≤≥<>±+−\-·×→,;:⇒⇔()[\]{}√/^∞.]+$/u.test(raw))continue;
  if(/\p{L}{3,}/u.test(raw)&&!units.has(raw)&&!/[=≈]/.test(raw))continue;
  try{const formula=make(raw,el.matches('p,div')?'block':'inline');el.replaceChildren(formula)}catch(_){}
 }
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement;if(!e||e.closest(excluded)||!n.nodeValue.trim())continue;nodes.push(n)}
 for(const n of nodes){
  const value=n.nodeValue;
  // Never modify an external title/code, a native option, a typed command or book numbering.
  if(/SOC-\d|Socrative|GeoGebra|NOKflex|NOK ex/.test(value))continue;
  const parts=[];let last=0;
  for(const match of value.matchAll(rawPattern)){
   const raw=match[0];if(!/[=≈≠≤≥<>′″²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉Δ(]/.test(raw)&&!/\d+\s+\p{L}/u.test(raw))continue;
   try{const formula=make(raw);parts.push(value.slice(last,match.index),formula);last=match.index+raw.length}catch(_){}
  }
  if(last){parts.push(value.slice(last));n.replaceWith(...parts)}
 }
 correctExisting(root);
}
let pending=false;
function refresh(){pending=false;for(const slide of document.querySelectorAll('.slide'))patchText(slide)}
const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(refresh)}};
const style=document.createElement('style');style.textContent='html[data-focus-pedagogical="ma3c-kap3"] .slide math[display="inline"]{font-size:max(1em,20px);display:inline-block;vertical-align:baseline;max-width:100%;min-height:12px}';style.textContent+='\n@media(max-width:600px){html[data-focus-pedagogical="ma3c-kap3"] .controls,html[data-focus-pedagogical="ma3c-kap3"] .controls>div{min-width:0;max-width:100%}html[data-focus-pedagogical="ma3c-kap3"] #jump{min-width:0!important;width:min(70vw,100%)!important;max-width:100%!important;box-sizing:border-box}}';style.textContent+='\nhtml[data-focus-pedagogical="ma3c-kap3"]{scroll-padding-bottom:110px}html[data-focus-pedagogical="ma3c-kap3"] .slide :is(button,summary){scroll-margin-block:110px}';document.head.append(style);
refresh();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg')))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true});
window.Ma3cDel13Math=Object.freeze({make,refresh:schedule});
})();