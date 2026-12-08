/* Del 13: isolated native MathML supplement. No formula values or worked methods are changed. */
(()=>{
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
const m=(tag,...children)=>{const e=document.createElementNS(NS,tag);for(const c of children)e.append(c);return e;};
const mi=s=>m('mi',s),mo=s=>m('mo',s),mn=s=>m('mn',s),row=(...a)=>m('mrow',...a),up=(b,e)=>m('msup',b,e),sub=(b,e)=>m('msub',b,e);
const roman=s=>{const e=mi(s);e.setAttribute('mathvariant','normal');return e};
const sups='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣ',values='0123456789−+nkax',subs='₀₁₂₃₄₅₆₇₈₉ᵢ',subvals='0123456789i';
const isVar=c=>/^[a-zA-ZΔπ]$/.test(c||'');
const num=/^\d+(?:[ \u00a0\u202f]\d{3})*(?:[,.]\d+)?/;
const operators='=≈≠≤≥<>±+−-·×→,;:⇒⇔';
function parse(raw){
 let i=0,s=raw.trim(),a=[];
 const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};
 function atom(){
   ws();let ch=s[i],v,t;
   if(!ch)throw Error('missing atom');
   if('([{ |'.replace(' ','').includes(ch)){
     i++;const end={'(':')','[':']','{':'}','|':'|'}[ch],body=seq(end);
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
const units=new Set(['m','s','cm','min','minut','minuter','liter','kr','st','W','J','kJ','a.e.','m/s','m/s²','cm³','cm²','liter/min','liter/min²','liter/minut','g/min','biljetter']);
function unit(u){
 if(u.includes('/')){let [a,b]=u.split('/');return frac([unit(a)],[unit(b)])}
 if(/[²³]$/.test(u))return up(roman(u.slice(0,-1)),mn(u.endsWith('²')?'2':'3'));
 return roman(u);
}
function make(raw,display='inline'){
 const e=m('math');e.setAttribute('display',display);e.setAttribute('aria-label',raw);e.setAttribute('data-del13-added','');
 // Use a single numeric token for Swedish thousands, and upright units.
 const measurement=s=>{
  const hit=s.trim().match(/^([−-]?\d+(?:[ \u00a0\u202f]\d{3})*(?:,\d+)?)\s+(.+)$/);
  return hit&&units.has(hit[2])?row(mn(hit[1]),mspace(),unit(hit[2])):null;
 };
 if(units.has(raw)){e.append(unit(raw));return e}
 const dimensions=raw.match(/^(\d+(?:,\d+)?) × (\d+(?:,\d+)?) cm$/);
 if(dimensions){e.append(row(mn(dimensions[1]),mo('×'),mn(dimensions[2]),mspace(),unit('cm')));return e}
 const measure=measurement(raw);
 if(measure){e.append(measure);return e}
 const chain=raw.split(/\s+([·×=≈])\s+/);
 if(chain.length>1){
  const converted=chain.map((part,i)=>i%2?mo(part):measurement(part));
  if(converted.every(Boolean)){e.append(row(...converted));return e}
 }
 const eqUnit=raw.match(/^(.*?)\s+(m\/s²|m\/s|cm³|cm²|cm|m|s|min|liter\/min²|liter\/minut|liter\/min|g\/min|liter|kr|st|W|J|kJ|a\.e\.)$/);
 if(eqUnit&&/[=≈]/.test(eqUnit[1])){e.append(row(...parse(eqUnit[1]),mspace(),unit(eqUnit[2])));return e}
 e.append(row(...parse(raw)));return e;
}
function mspace(){const e=m('mspace');e.setAttribute('width','0.25em');return e}
const escape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const vars='ΔxytahbCkfFgGhHpPqQrRsSvVAKN';
const script='[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣ₀₁₂₃₄₅₆₇₈₉ᵢ′″]*';
const variable='['+vars+']'+script;
const number='[−-]?\\d+(?:[ \\u00a0\\u202f]\\d{3})*(?:,\\d+)?';
const arg='\\((?:[−-]?\\d+(?:,\\d+)?|['+vars+'](?:[ᵢ₀₁₂₃₄₅₆₇₈₉])?)\\)';
const func=variable+arg;
const factor='(?:'+func+'|'+variable+'|'+number+'|√'+variable+')';
const product='(?:'+factor+')+';
const expr='[−-]?(?:'+product+')(?:\\s*[+−·×/]\\s*'+product+')*';
const comparison='(?:'+expr+')(?:\\s*[=≈≠≤≥<>]\\s*'+expr+')+';
const explicit=['50 × 30 cm','37,86 × 17,86 cm','q(x)=2|x−1|+2','p(x)=(x−1)²+2','100 kr × 500 biljetter = 50 000 kr','8 liter/minut · 3 minuter = 24 liter','500 W · 20 s = 10 000 J'];
const rawPattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+explicit.map(escape).join('|')+'|'+comparison+'|'+func+'|['+vars+'][′″]|[−-]?['+vars+'][²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]|Δ[xt]|(?:'+number+')\\s+(?:m/s²|m/s|cm³|cm²|cm|liter/min²|liter/minut|liter/min|g/min|liter|kr|st|W|J|kJ|a\\.e\\.))(?![\\p{L}\\p{N}])','gu');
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

function exponentRecall(root){
 for(const sup of root.querySelectorAll('p > sup')){
  if(sup.textContent!=='−0,2t'||sup.previousSibling?.nodeType!==3||sup.nextSibling?.nodeType!==3)continue;
  const before=sup.previousSibling,after=sup.nextSibling;
  const match=before.nodeValue.match(/([VR])\(t\)=(120|30)\(1−e$/);
  if(!match||!after.nodeValue.startsWith(')'))continue;
  const formula=m('math');formula.setAttribute('display','inline');formula.setAttribute('data-del13-added','');
  formula.setAttribute('data-del13-original',match[0]+sup.textContent+')');
  formula.setAttribute('aria-label',match[1]+'(t)='+match[2]+'(1−e^(−0,2t))');
  formula.append(row(mi(match[1]),mo('('),mi('t'),mo(')'),mo('='),mn(match[2]),mo('('),mn('1'),mo('−'),up(mi('e'),row(mo('−'),mn('0,2'),mi('t'))),mo(')')));
  before.nodeValue=before.nodeValue.slice(0,-match[0].length);after.nodeValue=after.nodeValue.slice(1);sup.replaceWith(formula);
 }
}

function patchText(root){
 if(!root?.querySelectorAll)return;
 exponentRecall(root);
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

const SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const simpleLabel=/^(?:[A-Za-z][₀₁₂₃₄₅₆₇₈₉]?|[−-]?\d+(?:[,.]\d+)?(?: \d{3})*(?:\s*(?:cm³|cm²|cm|m\/s²|m\/s|m|s|liter))?|[A-Z]\d+|[−+])$/;
const exactLabels=new Set(['y = f(x)','f(x) = x²','g(x) = 2x','f″ < 0','f″ > 0','f(x)','f′(x)','f″(x)','g₁(x)=−x','g₂(x)=−x+2','h′(x)=(x−1)(x−3)','y = 3 − x²','A(x) = 6x − 2x³','(20; 11)','g′(x) = (x−1)(x−3)²','y=f(x)','b=3','y=x+2','b=1','b=4','t=3 s','t=1 s','t=5 s','f(x) = x − 1','f(x) = 4 + 2x − x²','g(x) = 4','h(x) = 2x − 4','v(t) = 16 − 8t','ax+b','x²+1']);
function labelParts(raw){
 if(simpleLabel.test(raw)||exactLabels.has(raw))return ['',raw,''];
 for(const [pre,post] of [['Undersök ',''],['Slutläge ',''],['Från vänster: ',''],['Sekanten går till ',''],['Blå: ',' före 1'],['Röd: ',' från 1'],['Vikkanter med höjd ',''],['V(t) i ',''],['bas = ',''],['Klippmått ',' (cm)'],['Volym ',' (cm³)'],['Biljettpris ',' (kr)'],['Intäkt ',' (kr)'],['',' (minuter)'],['',' (s)'],['',' (m/s)'],['',' (tusental kr/dag)'],['',' (lampor/dag)'],['min: ','']]){
  if(raw.startsWith(pre)&&raw.endsWith(post)&&raw.length>pre.length+post.length){let f=raw.slice(pre.length,post?raw.length-post.length:undefined);if(pre==='V(t) i ')return ['', 'V(t)', ' i '+f];return [pre,f,post]}
 }
 return null;
}
function makeLabel(raw){
 if(/^[−+]$/.test(raw)){const e=m('math');e.setAttribute('aria-label',raw);e.append(mo(raw));return e}
 if(/^[A-Z]\d+$/.test(raw)){const e=m('math');e.setAttribute('aria-label',raw);e.append(sub(mi(raw[0]),mn(raw.slice(1))));return e}
 if(/^[−-]?\d{1,3}(?: \d{3})+$/.test(raw)){const e=m('math');e.setAttribute('aria-label',raw);e.append(mn(raw));return e}
 return make(raw);
}
const labelSources=new WeakMap(),labelViews=new WeakMap();
function figureLabels(){
 for(const fo of document.querySelectorAll('foreignObject[data-del13-label]')){
  const source=labelSources.get(fo);
  if(!source?.isConnected||source.nextElementSibling!==fo||source.textContent.trim()!==fo.getAttribute('data-del13-label')){
   fo.remove();if(source?.isConnected){source.style.removeProperty('opacity');source.removeAttribute('aria-hidden');labelViews.delete(source)}
  }
 }
 for(const t of document.querySelectorAll('.slide.active svg text')){
  const raw=t.textContent.trim(),old=t.nextElementSibling;
  if(old?.hasAttribute('data-del13-label')&&old.getAttribute('data-del13-label')!==raw){old.remove();t.style.removeProperty('opacity');t.removeAttribute('aria-hidden')}
  const prior=labelViews.get(t);const position=[t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|');
  if(prior&&prior.position!==position){prior.fo.remove();t.style.removeProperty('opacity');t.removeAttribute('aria-hidden');labelViews.delete(t)}
  if(t.nextElementSibling?.hasAttribute('data-del13-label')||!t.getClientRects().length)continue;
  const parts=labelParts(raw);if(!parts)continue;
  const svg=t.ownerSVGElement,view=svg.viewBox.baseVal;
  let b;try{b=t.getBBox()}catch(_){continue}
  if(!b.width||!b.height)continue;
  const cs=getComputedStyle(t),originalFont=parseFloat(cs.fontSize)||16,ctm=t.getScreenCTM(),scale=ctm?Math.hypot(ctm.a,ctm.b):1,font=/\/(?:deriverbarhet|blandade-problem)\//.test(location.pathname)?Math.max(originalFont,Math.ceil(13.5/(Math.max(.2,scale)*(/^[a-z]$/.test(parts[1])?.48:.68)))):originalFont,fill=cs.fill,anchor=t.getAttribute('text-anchor')||cs.textAnchor||'start',fraction=parts[1].includes('/');
  let x=b.x-2,y=b.y+(b.height-Math.max(b.height+4,font*(fraction?2.05:1.45)))/2,w=Math.max(b.width*(font/originalFont)+8,font*1.1),h=Math.max(b.height+4,font*(fraction?2.05:1.45));
  if(fraction)y=b.y+(b.height-h)/2;
  if(anchor==='end')x=b.x+b.width-w+2;else if(anchor==='middle')x=b.x+(b.width-w)/2;
  // Mixed prose/math labels keep their original prose scale and source centre.
  // In the water graph, the axis title occupies its own strip below the ticks.
  if(raw==='t (minuter)'&&svg.id==='water-graph'){h=40;y=view.y+view.height-h;}
  if(view.width){x=Math.max(view.x,Math.min(x,view.x+view.width-w));y=Math.max(view.y,Math.min(y,view.y+view.height-h))}
  let math;try{math=makeLabel(parts[1])}catch(_){continue}
  math.setAttribute('style','font-size:'+font+'px;display:inline math;white-space:nowrap;line-height:1;min-height:0');
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del13-label',raw);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(v));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.setAttribute('style','height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='end'?'flex-end':anchor==='middle'?'center':'flex-start')+';color:'+fill+';font:'+cs.fontWeight+' '+font+'px/1 system-ui;white-space:nowrap;overflow:visible;pointer-events:none');const prose=value=>{const span=document.createElementNS(HTML,'span');span.textContent=value;span.style.cssText='font-size:'+originalFont+'px;white-space:pre;flex:none';return span};if(parts[0])box.append(prose(parts[0]));box.append(math);if(parts[2])box.append(prose(parts[2]));fo.append(box);
  t.after(fo);labelSources.set(fo,t);labelViews.set(t,{fo,position});t.style.opacity='0';t.setAttribute('aria-hidden','true');
 }
}


const wrapped=new WeakMap();
function wrapLongRows(){
 const narrow=innerWidth<=600;
 for(const formula of document.querySelectorAll('.slide.active math[display="block"],.slide.active math[aria-label="100 kr × 500 biljetter = 50 000 kr"]')){
  if(formula.closest('svg')||!formula.getClientRects().length)continue;
  const prior=wrapped.get(formula);
  if(prior){if(!narrow){formula.replaceChildren(prior);wrapped.delete(formula)}continue}
  if(!narrow||formula.children.length!==1||formula.firstElementChild.localName!=='mrow')continue;
  const original=formula.firstElementChild,nodes=[...original.children];
  if(nodes.length<5)continue;
  const parent=formula.parentElement,pr=parent.getBoundingClientRect(),cs=getComputedStyle(parent);
  const stage=formula.closest('.stage'),sr=stage?.getBoundingClientRect(),ss=stage&&getComputedStyle(stage);
  const right=Math.min(innerWidth-16,sr?sr.right-parseFloat(ss.paddingRight||0):innerWidth-16);
  const available=Math.min(pr.width-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0),right-pr.left,innerWidth-64);
  const label=formula.getAttribute('aria-label')||'';
  const forced=/^(?:K″\(1\)=6·1−18=−12<0|V″\(20\)=−80\/8000=−0,01<0|I′\(50\)=1000−10·50=500>0|I′\(150\)=1000−10·150=−500<0)$/.test(label.replace(/\s+/g,''));
  const natural=Math.max(original.getBoundingClientRect().width,formula.scrollWidth,Math.max(...nodes.map(n=>n.getBoundingClientRect().right))-Math.min(...nodes.map(n=>n.getBoundingClientRect().left)));
  if(available<=0||!forced&&label!=='100 kr × 500 biljetter = 50 000 kr'&&natural<=available-4)continue;
  const widths=nodes.map(n=>n.getBoundingClientRect().width+1);
  let depth=0;const breaks=new Set();
  for(let i=0;i<nodes.length;i++){
    const n=nodes[i],t=n.textContent;
    if(n.localName!=='mo')continue;
    if(t==='('||t==='['||t==='{')depth++;
    if(t===')'||t===']'||t==='}')depth--;
    if(depth===0&&/^[=+−≈<>≤≥]$/.test(t)&&i>0)breaks.add(i);
  }
  const chunks=[];let start=0;
  if(label==='100 kr × 500 biljetter = 50 000 kr'&&nodes.length===5&&nodes[1].textContent==='×'&&nodes[3].textContent==='='){chunks.push(nodes.slice(0,1),nodes.slice(1,3),nodes.slice(3));start=nodes.length}
  if(forced){const eq=nodes.map((n,i)=>n.localName==='mo'&&n.textContent==='='?i:-1).filter(i=>i>0).pop();if(eq){chunks.push(nodes.slice(0,eq),nodes.slice(eq));start=nodes.length}}
  while(start<nodes.length){
   let total=0,end=start,lastBreak=-1;
   while(end<nodes.length){
    if(end>start&&breaks.has(end))lastBreak=end;
    if(total+widths[end]>available-10&&end>start)break;
    total+=widths[end++];
   }
   if(end===nodes.length){chunks.push(nodes.slice(start));break}
   if(lastBreak>start)end=lastBreak;
   else {chunks.length=0;break}
   chunks.push(nodes.slice(start,end));start=end;
  }
  if(chunks.length<2)continue;
  const table=m('mtable');table.setAttribute('columnalign','left');table.setAttribute('rowspacing','0.25em');table.setAttribute('displaystyle','true');
  for(const chunk of chunks)table.append(m('mtr',m('mtd',row(...chunk.map(n=>n.cloneNode(true))))));
  wrapped.set(formula,original);formula.replaceChildren(row(table));
 }
}
window.addEventListener('resize',()=>requestAnimationFrame(wrapLongRows));

let pending=false;
function refresh(){pending=false;for(const slide of document.querySelectorAll('.slide'))patchText(slide);figureLabels();wrapLongRows()}
const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(refresh)}};
const style=document.createElement('style');style.textContent='html[data-focus-pedagogical="ma3c-kap3"] .slide math[data-del13-added][display="inline"]{font-size:max(1em,20px);display:inline-block;vertical-align:baseline;max-width:100%;min-height:12px}';style.textContent+='\n@media(max-width:600px){html[data-focus-pedagogical="ma3c-kap3"] .controls,html[data-focus-pedagogical="ma3c-kap3"] .controls>div{min-width:0;max-width:100%}html[data-focus-pedagogical="ma3c-kap3"] #jump{min-width:0!important;width:min(70vw,100%)!important;max-width:100%!important;box-sizing:border-box}}';style.textContent+='\nhtml[data-focus-pedagogical="ma3c-kap3"]{scroll-padding-bottom:110px}html[data-focus-pedagogical="ma3c-kap3"] .slide :is(button,summary){scroll-margin-block:110px}';style.textContent+='\nhtml[data-focus-pedagogical="ma3c-kap3"] .controls:has(#jump){min-width:0;max-width:100%;box-sizing:border-box}html[data-focus-pedagogical="ma3c-kap3"] #jump{appearance:none;-webkit-appearance:none;min-width:0!important;width:min(320px,64vw)!important;max-width:100%!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;contain:paint;padding-right:24px;background-image:linear-gradient(45deg,transparent 50%,#16334d 50%),linear-gradient(135deg,#16334d 50%,transparent 50%);background-position:calc(100% - 13px) 50%,calc(100% - 8px) 50%;background-size:5px 5px;background-repeat:no-repeat}';style.textContent+='\n@media(max-width:600px){html[data-focus-pedagogical="ma3c-kap3"] .slide :is(.solution-math-group,.math-givens,.eq,.mathline,.seq-item,.panel){min-width:0;max-width:100%;box-sizing:border-box}}';document.head.append(style);
refresh();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;return e?.closest('.slide')&&(r.type==='attributes'&&e.matches('.slide,.answer,.reveal,.seq-item,details')||e.closest('svg')&&(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===3||n.nodeType===1&&n.matches('text,g,path,line,circle'))||r.type==='characterData'&&e.closest('text')||r.type==='attributes'&&e.matches('text')&&['x','y','transform'].includes(r.attributeName))||!e.closest('math,svg')&&(r.type==='characterData'||[...r.addedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math')&&!n.closest('math,svg'))))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','open','x','y','transform']});
window.Ma3cDel13Math=Object.freeze({make,refresh:schedule});
})();