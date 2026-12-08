/* Del 18: chapter-local supplement to existing lesson-specific MathML. */
(()=>{'use strict';
const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const M=window.Ma4Math;
if(!M)throw Error('Ma4Math missing');
const approved=["cos v = x","sin v = y","sin 90° = 1","x = 0","y = 1","r = 1","v = s/r = s","v = s/r","x = cos v","y = sin v","150° = 180° − 30° = 5π/6","z = r(cos v + i sin v)","r = 2","v = 240°","z = a + bi","240° = 180° + 60° = 4π/3","cos 240° = −1/2","sin 240° = −√3/2","i² = −1","b = 0","z ≠ 0","z = 0","r > 0","r = 0","0° ≤ v < 360°","π/2","2π","r³","3v","z³ = 8i","x³ = 8","x = 2","cos v + i sin v","r cos v","r sin v","r = |z| > 0","2 · 3 = 6","π/6 + π/3 = π/2","6i","(2i)²","(1 − i)²","z² + 4z + 8 = 0","z = −2 ± 2i","(−2 + 2i)² + 4(−2 + 2i) + 8 = 0","q(x) ≠ 0","p(x)/q(x) = k(x) + rest/q(x)","x²","8 · 3 = 24","26 − 24 = 2","21 ÷ 3","x ≠ −2","(3x + 1) − 3(x + 2) = −5","x + 2","z̄","ū","f(x)","p(x)","q(x)","k(x)","f(a)","P(1)","z₁","z₂","z₃","z₄","z₅","√5","π/4","π/3","π/6","√2/2","√3/2","1/2","−1/2","−√3/2","−√2/2","cos v","sin v","x = 1","x = −1","y = 0","x = ?","y = ?","z = 2 − 3i","z = 3 + 4i","z = −3 + 2i","u = 1 − 3i","z = 2 + i","u = 3 + i","z = 1 + 4i","z = 4 + 3i","a + bi","−2i","−4i","2i","3i","4i","90°","180°","270°","360°","30°","45°","60°","120°","135°","150°","210°","225°","240°","300°","315°","330°","0°","v = 90°","Re z","Im z","3 + 2i","3 − 2i","−3 − 2i","2 + 2i","−2 − 2i","8i"];
const escape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const explicit=approved.sort((a,b)=>b.length-a.length).map(escape).join('|');
const pattern=new RegExp('(?<![\\p{L}\\p{N}\\u0304])(?:'+explicit+')(?![\\p{L}\\p{N}\\u0304])','gu');
const mathLabel=/^(?:[−-]?\d+(?:[,.]\d+)?°?|[−-]?(?:\d+)?π(?:\/\d+)?|[−-]?√[23]\/2|[−-]?\d+\/\d+|[−-]?(?:\d+)?i|[−-]?\d+ [−+] \d*i|\([−0-9√π;/ ,]+\))$/;
const excluded='math,svg,style,script,input,textarea,select,option,pre,code,[contenteditable],#pf-ui';
function make(raw,kind='inline'){
 const template=document.createElement('template');template.innerHTML=M.typeFormula(raw,kind);
 const n=template.content.firstElementChild;
 if(!n||n.namespaceURI!==NS)throw Error('invalid MathML '+raw);
 n.setAttribute('aria-label',raw);n.setAttribute('data-del18-added','');return n
}
function patchText(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode()){const n=w.currentNode;if(n.parentElement&&!n.parentElement.closest(excluded)&&n.nodeValue.trim())nodes.push(n)}
 for(const n of nodes){
  const value=n.nodeValue;
  if(/SOC-\d|NOKflex|https?:|e\^\(/.test(value))continue;
  const parent=n.parentElement;
  if(parent.closest('.math')&&!parent.closest('button'))continue;
  let matches=[...value.matchAll(pattern)];
  if(mathLabel.test(value.trim())&&parent.closest('button,label,.u-equation-row,#study-answer,#study-question,#q-solution,#q-feedback,[role="status"],.statusbar'))matches=[{0:value.trim(),index:value.indexOf(value.trim())}];
  let at=0;const parts=[];
  for(const match of matches){
   if(match.index<at)continue;
   let formula;try{formula=make(match[0])}catch(_){continue}
   parts.push(value.slice(at,match.index),formula);at=match.index+match[0].length
  }
  if(at){parts.push(value.slice(at));n.replaceWith(...parts)}
 }
}
const views=new WeakMap(),sources=new WeakMap();
const labelApproved=new Set(approved);
const labelSimple=/^(?:[a-zA-ZΔπ][₀₁₂₃₄₅₆₇₈₉]?|Re(?: z)?|Im(?: z)?|[−-]?\d+(?:[,.]\d+)?°?|[−-]?(?:\d+)?π(?:\/\d+)?|[−-]?√[23]\/2|[−-]?\d+\/\d+|[−-]?(?:\d+)?i|[−-]?\d+ [−+] \d*i|[xy] = (?:cos v|sin v|\?)|\([−0-9√π;/ ,]+\))$/;
function shown(t){
 if(t.closest('[hidden]')||!t.getClientRects().length)return false;
 const s=getComputedStyle(t);
 return s.display!=='none'&&s.visibility!=='hidden'
}
function remove(t,fo){fo.remove();if(t?.isConnected){t.removeAttribute('data-del18-source');const prev=views.get(t)?.aria;if(prev===null||prev===undefined)t.removeAttribute('aria-hidden');else t.setAttribute('aria-hidden',prev);views.delete(t)}}
function figures(){
 for(const fo of document.querySelectorAll('foreignObject[data-del18-label]')){
  const t=sources.get(fo),v=t&&views.get(t);
  const position=t&&[t.textContent.trim(),t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|');
  if(!t?.isConnected||!v||v.position!==position||t.nextElementSibling!==fo||!shown(t)){remove(t,fo)}
 }
 for(const t of document.querySelectorAll('.slide.active svg text,html[data-focus-pedagogical="ma4-kap4-repetition"] main svg text')){
  if(views.has(t)||!shown(t))continue;
  const raw=t.textContent.trim();if(!labelApproved.has(raw)&&!labelSimple.test(raw))continue;
  const svg=t.ownerSVGElement,view=svg.viewBox.baseVal;
  let b;try{b=t.getBBox()}catch(_){continue}if(!b.width||!b.height)continue;
  let math;try{math=make(raw)}catch(_){continue}
  const cs=getComputedStyle(t),font=parseFloat(cs.fontSize)||16,fill=cs.fill,anchor=t.getAttribute('text-anchor')||cs.textAnchor||'start',fraction=raw.includes('/');
  const h=Math.max(b.height+4,font*(fraction?1.95:1.40)),w=Math.max(b.width+8,font*1.1);
  let x=b.x-2,y=b.y+(b.height-h)/2;
  if(anchor==='end')x=b.x+b.width-w+2;else if(anchor==='middle')x=b.x+(b.width-w)/2;
  if(view.width&&!t.hasAttribute('transform')){x=Math.max(view.x,Math.min(x,view.x+view.width-w));y=Math.max(view.y,Math.min(y,view.y+view.height-h))}
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del18-label',raw);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(v));
  if(t.hasAttribute('transform'))fo.setAttribute('transform',t.getAttribute('transform'));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.style.cssText='height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='end'?'flex-end':anchor==='middle'?'center':'flex-start')+';color:'+fill+';font-size:'+font+'px;font-weight:'+cs.fontWeight+';white-space:nowrap;overflow:visible;pointer-events:none';
  math.style.cssText='font-size:'+font+'px;display:inline math;white-space:nowrap;line-height:1';
  box.append(math);fo.append(box);t.after(fo);views.set(t,{fo,aria:t.getAttribute('aria-hidden'),position:[raw,t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|')});sources.set(fo,t);
  t.setAttribute('data-del18-source','');t.setAttribute('aria-hidden','true')
 }
}


const style=document.createElement('style');style.textContent='html[data-focus-pedagogical^="ma4-kap4"] math[data-del18-added][display="inline"]{display:inline math;font-size:1em;vertical-align:baseline;max-width:100%}html[data-focus-pedagogical^="ma4-kap4"] svg text[data-del18-source]{opacity:0!important}';document.head.append(style);
let pending=false;function refresh(){pending=false;for(const root of document.querySelectorAll('.slide,html[data-focus-pedagogical="ma4-kap4-repetition"] main'))patchText(root);figures();window.PedagogicalFocus?.refresh()}
function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
refresh();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;if(!e?.closest('.slide,main')||e.closest('math,foreignObject[data-del18-label]'))return false;if(r.type==='attributes')return e.matches('.slide,[role="tabpanel"],.u-step,details,svg *');if(r.type==='characterData')return true;return [...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math,foreignObject[data-del18-label]'))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class','x','y','transform']});
window.addEventListener('resize',schedule);
})();
