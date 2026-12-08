/* Del 16: chapter-local MathML supplement. The original source and model engines
   are unchanged. Only inspected expressions and known numeric model readouts are converted. */
(()=>{
'use strict';
const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const el=(tag,...children)=>{const n=document.createElementNS(NS,tag);n.append(...children);return n};
const mi=s=>el('mi',s),mn=s=>el('mn',s),mo=s=>el('mo',s),row=(...s)=>el('mrow',...s);
const up=(b,e)=>el('msup',b,e),frac=(a,b)=>el('mfrac',row(...a),row(...b));
const roman=s=>{const n=mi(s);n.setAttribute('mathvariant','normal');return n};
const space=()=>{const n=el('mspace');n.setAttribute('width','.25em');return n};
const sup='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵏᵃˣʳᵘ',supval='0123456789−+nkaxru';
const sub='₀₁₂₃₄₅₆₇₈₉',subval='0123456789';
const ops='=≈≠≤≥<>±+−-·×→,;:⇒⇔';
const num=/^\d+(?:[ \u00a0\u202f]\d{3})*(?:[,.]\d+)?/;
const variable=/^[A-Za-zΔπ]$/;
function parse(raw){
 const s=raw.trim();let i=0;
 const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};
 function atom(){
   ws();let ch=s[i],m,n;if(!ch)throw Error('missing atom');
   if('([{ |'.replace(' ','').includes(ch)){
     i++;const end={'(':')','[':']','{':'}','|':'|'}[ch],body=seq(end);
     if(s[i++]!==end)throw Error('unclosed bracket');
     n=row(mo(ch),...body,mo(end));
   }else if(ch==='√'){i++;n=el('msqrt',atom())}
   else if((m=s.slice(i).match(num))){i+=m[0].length;n=mn(m[0])}
   else if((m=s.slice(i).match(/^(?:arcsin|arccos|arctan|sin|Sin|cos|Cos|tan|ln|Ln|lg|lim)(?![a-z])/))){i+=m[0].length;n=roman(m[0].toLowerCase())}
   else if(variable.test(ch)){i++;n=mi(ch)}
   else if(ch==='∞'||ch==='°'){i++;n=mo(ch)}
   else throw Error('unsupported '+ch);
   while(i<s.length){
     const c=s[i];
     if(c==='′'||c==='″'){i++;n=up(n,mo(c));continue}
     if(sup.includes(c)){let v='';while(i<s.length&&sup.includes(s[i]))v+=supval[sup.indexOf(s[i++])];n=up(n,row(...Array.from(v,x=>/\d/.test(x)?mn(x):variable.test(x)?mi(x):mo(x))));continue}
     if(sub.includes(c)){let v='';while(i<s.length&&sub.includes(s[i]))v+=subval[sub.indexOf(s[i++])];n=el('msub',n,mn(v));continue}
     if(c==='^'){i++;n=up(n,atom());continue}
     break
   }
   return n
 }
 function seq(end){
   const out=[];let factors=[];
   const flush=()=>{out.push(...factors);factors=[]};
   while(i<s.length){
     ws();const c=s[i];if(!c||c===end)break;
     if(ops.includes(c)){flush();out.push(mo(c==='-'?'−':c));i++;continue}
     if(c==='/'){
       i++;if(!factors.length)throw Error('empty numerator');
       const den=[atom()];
       ws();while(i<s.length&&!ops.includes(s[i])&&s[i]!==end&&s[i]!=='/'&&!')]}|'.includes(s[i])){den.push(atom());ws()}
       out.push(frac(factors,den));factors=[];continue
     }
     factors.push(atom())
   }
   flush();return out
 }
 const a=seq();if(i!==s.length||!a.length)throw Error('incomplete '+raw);
 return a
}
const units=new Set(['m','cm','dm','mm','s','h','min','liter','cm²','cm³','dm³','m²','m³','dm/h','cm²/cm','cm/min','cm²/min','mm/h','dm³/h','cm³/s','cm³/min','m²/s','liter/min','m/s','cm/s','cm/h','m/h']);
function unit(u){
 if(u.includes('/')){const [a,b]=u.split('/');return frac([unit(a)],[unit(b)])}
 if(/[²³]$/.test(u))return up(roman(u.slice(0,-1)),mn(u.endsWith('²')?'2':'3'));
 return roman(u)
}
function make(raw,kind='inline'){
 const n=el('math');n.setAttribute('display',kind);n.setAttribute('aria-label',raw);n.setAttribute('data-del16-added','');
 if(raw==='e upphöjt till ln x = x'){n.append(row(up(mi('e'),row(roman('ln'),mi('x'))),mo('='),mi('x')));return n}
 if(raw==='a = e upphöjt till ln a'){n.append(row(mi('a'),mo('='),up(mi('e'),row(roman('ln'),mi('a')))));return n}
 const axis=raw.match(/^([A-Za-z][′″]?(?:\([A-Za-z]\))?) \(([^)]+)\)$/);
 if(axis&&units.has(axis[2])){n.append(row(...parse(axis[1]),space(),mo('('),unit(axis[2]),mo(')')));return n}
 const measurement=raw.match(/^(.*?)\s+([A-Za-z²³/]+)$/);
 if(measurement&&units.has(measurement[2])&&measurement[1]){n.append(row(...parse(measurement[1]),space(),unit(measurement[2])));return n}
 if(units.has(raw)&&raw.length>1){n.append(unit(raw));return n}
 if(/^[−+]$/.test(raw)){n.append(mo(raw));return n}
 n.append(row(...parse(raw)));return n
}
const approved=["x = a","x = 2","x = 2 + h","h = 0","h ≠ 0","f′(2)","aˣ","a > 0","3x⁴","3x³","12x³","12x⁴","x³","3ˣ","f′(x)","eᵏˣ","ln 3","f″(x)","y = f(x)","y′","y″","dy/dx","d²y/dx²","y = kx + m","x = −1","x = 1,9","x = 2,1","a = 3","f(x) = sin x","sin x","cos x","sin h","cos h − 1","cos h","sin h/h","f(x) = cos x","−3 cos x","−3sin x","3sin x","−3cos x","f′(π)","x = π/2","x = π","f′(x) = k","sin x = −1/2","sin x = 1/2","cos x = 1/2","x = 0","0 < h < π/2","tan h","−sin x","−cos x","sin x · cos h","−2 sin x","u = g(x)","f′(g(x))","g′(x)","g(x)","x² + 4","2x","5(x² + 4)⁴","D(cos u) = −sin u","z = 3x","u = sin z","4u³","cos z","k ≠ 0","f′(u)","k = 0","u = 2 − 5x","f(x)","f′(x) · g(x)","df/h","dg","3x² · (−sin x)","3x² · cos x","x³ · (−sin x)","x² + 1","e⁻ˣ","h(x)","f(x) · g(x)","g′(2)","h′(2)","f(2)","g(2)","g(x + h)","g(x) ≠ 0","t(x)","t′(x)","n(x)","n′(x)","2x + 9","x² + 9","(x + 2)⁻¹","(x + 2)⁻²","−(x + 2)⁻²","x ≠ −2","cos x ≠ 0","sin² x","cos² x + sin² x = 1","cos² x","sin 3x","cos 3x ≠ 0","cos 3x","3x","cos²(3x) + sin²(3x)","3 cos²(3x) + 3 sin²(3x)","3 cos²(3x) − 3 sin²(3x)","x ≠ 0","h′","h(0)","h′(0)","h(0) = −1/2","m = −1/2","f(x) · g′(x)","x²","x + 2","sin x · (−sin x)","4x/x","ln a","ln u","u > 0","ln x","x > 0","u′","aᵘ","eˣ","y = x","y = eˣ","y = ln x","(ln 2, 2)","(2, ln 2)","(2, −ln 2)","1/x","D(ln x)","e upphöjt till ln x = x","ln(xʳ) = r · ln x","x⁵ > 0","(ln x)⁵","ln(5x)","5 ln x","y = ln u","ln(2x)","x ≥ 1/2","x > 1/2","x + 1","3/x","3 ln x","A = (0, −2)","P = (a, ln a)","P = (e⁻¹, −1)","y = −2","a = e upphöjt till ln a","Ln(2x) = 0","2x = 1","f′(a) = 0","f′(a)","f(a)","f′","f″","f′(x) = 0","x = −2","x = −3","x = 3","−π < x < π","−π < x < 0","0 < x < π","cos x = 1","e⁻²ˣ","1 − 2x","x = 0,5","x = 1/2","0 ≤ x ≤ 5","x = 5","(3, ln 3 − 1)","f′ = 0","f″(a) < 0","x − a","f″(a) > 0","f″(a) = 0","6x","f′(0) = −12","1 − cos x","f(t)","f′(t)","πt/4","t = 6","5π cm/s","Q′(t) = 0","Q(t) = 0","Q″(t) = 0","t = 4","Q′","Q″","t = 2","π/6","2π","t = 5","0 ≤ t ≤ 12","0 < x < 8","x = 4","b = 8","32 m²","x = x(t)","dx/dt","dA/dx","cm²/cm","cm/min","cm²/min","7,2 cm²/min","18 cm²/cm","0,4 cm/min","3 dm","4 mm/h","dm³","4,52 dm³/h","20 cm³/s","5 cm","3 cm","18 cm³/min","πr²","2πrh","πh²","12 cm","4 cm","8π cm³/s","A = x²","dV/dr = 4πr²","x ≥ 0","y ≥ 0","{0, 2}","1/x²","y ≠ 0","y > 0","−12x","|x|","|x| = 0,5","|x| = 5","x ≤ −2","x ≥ 2","(−2; 16)","(2; −16)","2/x","x = 0,25","y = 3x","0 < |x| < √12","|x| > √12","x < 0","y = 0","y = 1","y = 3","x = 1","y = 2x","x = 6","y = −x − 1","x = −π/2","x = −π","±2","x − 1 = 0","9/x","9x⁻¹","9/x²","h′(x) = 0","(−3; −6)","(−2; −2)","(2; 2)","4/x","y = x + 1","g″(−2) = −1","g″(2) = 1","g(−4) = −4","g(4) = 6","(−2; −3)","(2; 5)","x² < 9","−∞","+∞","π/2","3π/2","π","√12","f″(a)","f · g","df · g","f · dg","df","Q (liter)","Q′ (liter/min)","H (m)","H′ (m/h)","t (min)","t (h)","0,20 m/s","r = 1 m","cm²","cm³","m²","m³","m/s","cm/s","cm/h","m/h","dm³/h","cm³/s","cm³/min","m²/s","liter/min","mm/h","dr/dt","dm/h","x⁴","Sin x","Cos h","6x + 13 > 0","C > 0","C · aˣ","a > 1","0 < a < 1","x < −2","−2 < x < 2","x > 2","0 < x < 3","x > 3","x < −3","−3 < x < 0","x⁻¹","1/2","f(x)g(x + h)","Ln(1/2)","ln(1/2)","Ln(2x) > 0","2x > 1","s(t)","s(2)","Q(t)","Q(t) (liter)","H(t)","2eˣ","g(−4)","g(4)"];
const escape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const explicit=approved.sort((a,b)=>b.length-a.length).map(escape).join('|');
const numeral='[−-]?\\d+(?:[ \\u00a0\\u202f]\\d{3})*(?:,\\d+)?';
const unitRx=[...units].sort((a,b)=>b.length-a.length).map(escape).join('|');
const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+explicit+'|'+numeral+'(?:π)?\\s+(?:'+unitRx+'))(?![\\p{L}\\p{N}])','gu');
const dynamic=new RegExp('(?<![\\p{L}\\p{N}])(?:[xtr]\\s*=\\s*(?:'+numeral+'|[−-]?(?:\\d+)?π(?:/\\d+)?)|(?:P\\s*=\\s*)?\\('+numeral+';\\s*'+numeral+'\\))(?![\\p{L}\\p{N}])','gu');
const excluded='math,svg,style,script,input,textarea,select,option,pre,code,a,[contenteditable],#pf-ui';
function mixed(slide){
 for(const i of slide.querySelectorAll('i,var')){
  if(i.closest(excluded)||i.children.length||!/^[A-Za-z]$/.test(i.textContent))continue;
  const v=i.textContent,p=i.previousSibling,lead=v==='a'&&p?.nodeType===3&&p.nodeValue.endsWith('x = ')?'x = ':'';
  let n;try{n=make(lead+v)}catch(_){continue}
  if(lead)p.nodeValue=p.nodeValue.slice(0,-lead.length);
  i.replaceWith(n)
 }
}
// Practice labels are grid containers. Inline notation belongs to the same
// flowing label as the surrounding prose, not to independent grid rows.
function groupPracticeLabels(slide){
 for(const label of slide.querySelectorAll('.practice-fields label')){
  if(label.querySelector(':scope > [data-del16-label-text]')||!label.querySelector(':scope > math[data-del16-added]'))continue;
  const control=label.querySelector(':scope > select,:scope > input');
  if(!control)continue;
  const nodes=[...label.childNodes].slice(0,[...label.childNodes].indexOf(control));
  if(!nodes.some(n=>n.nodeType===1&&n.localName==='math'))continue;
  const span=document.createElement('span');span.setAttribute('data-del16-label-text','');
  label.insertBefore(span,nodes[0]);span.append(...nodes);
 }
}
function patchText(slide){
 mixed(slide);
 const w=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode()){const n=w.currentNode;if(n.parentElement&&!n.parentElement.closest(excluded)&&n.nodeValue.trim())nodes.push(n)}
 for(const n of nodes){
  const value=n.nodeValue;
  // Do not touch typed commands or codes. A surrounding normal explanation can still contain MathML.
  if(/SOC-\d|NOKflex/.test(value))continue;
  const matches=[...value.matchAll(pattern)];
  if(n.parentElement.closest('[role="status"],output,.practice-status'))matches.push(...value.matchAll(dynamic));
  matches.sort((a,b)=>a.index-b.index||b[0].length-a[0].length);
  let at=0;const parts=[];
  for(const match of matches){
    if(match.index<at)continue;
    let formula;try{formula=make(match[0])}catch(_){continue}
    parts.push(value.slice(at,match.index),formula);at=match.index+match[0].length
  }
  if(at){parts.push(value.slice(at));n.replaceWith(...parts)}
 }
 groupPracticeLabels(slide);
}
const views=new WeakMap(),sources=new WeakMap();
const labelApproved=new Set(approved);
const labelSimple=/^(?:[A-Za-zΔπ][′″]?|[−-]?\d+(?:[,.]\d+)?|[−+]|[−-]?(?:\d+)?π(?:\/\d+)?|[−-]?\d+(?:[,.]\d+)?\s+(?:m|cm|dm|mm|m\/s)|r = \d+(?:,\d+)? m)$/;
function shown(t){
 if(t.closest('[hidden]')||!t.getClientRects().length)return false;
 const s=getComputedStyle(t);
 return s.display!=='none'&&s.visibility!=='hidden'
}
function remove(t,fo){fo.remove();if(t?.isConnected){t.removeAttribute('data-del16-source');const prev=views.get(t)?.aria;if(prev===null||prev===undefined)t.removeAttribute('aria-hidden');else t.setAttribute('aria-hidden',prev);views.delete(t)}}
function figures(){
 for(const fo of document.querySelectorAll('foreignObject[data-del16-label]')){
  const t=sources.get(fo),v=t&&views.get(t);
  const position=t&&[t.textContent.trim(),t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|');
  if(!t?.isConnected||!v||v.position!==position||t.nextElementSibling!==fo||!shown(t)){remove(t,fo)}
 }
 for(const t of document.querySelectorAll('.slide:not([hidden]) svg text')){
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
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del16-label',raw);
  for(const [k,v] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(v));
  if(t.hasAttribute('transform'))fo.setAttribute('transform',t.getAttribute('transform'));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.style.cssText='height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='end'?'flex-end':anchor==='middle'?'center':'flex-start')+';color:'+fill+';font-size:'+font+'px;font-weight:'+cs.fontWeight+';white-space:nowrap;overflow:visible;pointer-events:none';
  math.style.cssText='font-size:'+font+'px;display:inline math;white-space:nowrap;line-height:1';
  box.append(math);fo.append(box);t.after(fo);views.set(t,{fo,aria:t.getAttribute('aria-hidden'),position:[raw,t.getAttribute('x'),t.getAttribute('y'),t.getAttribute('transform')].join('|')});sources.set(fo,t);
  t.setAttribute('data-del16-source','');t.setAttribute('aria-hidden','true')
 }
}

/* Narrow displays: use mathematical row breaks at top-level operators, never
   inside a factor or parenthesis. Move (not clone) the original nodes so
   the model's data attributes and equation tokens survive. */
const wrapped=new WeakMap(),fitted=new WeakMap();
function fitMath(){
 const narrow=innerWidth<=580;
 for(const math of document.querySelectorAll('.slide:not([hidden]) math[display="block"]')){
  if(math.closest('svg')||!math.getClientRects().length)continue;
  const prior=wrapped.get(math);
  if(prior&&!narrow){for(const node of prior.nodes)prior.root.append(node);math.replaceChildren(prior.root);wrapped.delete(math)}
  const old=fitted.get(math);
  if(old){if(old.value)math.style.setProperty('font-size',old.value,old.priority);else math.style.removeProperty('font-size');fitted.delete(math)}
  if(!narrow)continue;
  const parent=math.parentElement,cs=getComputedStyle(parent),pr=parent.getBoundingClientRect();
  const available=Math.min(pr.width-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0),innerWidth-pr.left-15);
  if(available<80)continue;
  const natural=()=>{const r=[...math.querySelectorAll('mi,mn,mo,mtext,mfrac,msqrt,msup,msub,munderover')].map(e=>e.getBoundingClientRect()).filter(b=>b.width);return r.length?Math.max(...r.map(b=>b.right))-Math.min(...r.map(b=>b.left)):math.getBoundingClientRect().width};
  if(natural()>available-3&&!wrapped.has(math)&&math.children.length===1&&math.firstElementChild.localName==='mrow'){
   const root=math.firstElementChild,nodes=[...root.children];let depth=0,breaks=[];
   for(let i=0;i<nodes.length;i++){const n=nodes[i],s=n.textContent;if(n.localName!=='mo')continue;if('([{'.includes(s)&&s.length===1)depth++;if(')]}'.includes(s)&&s.length===1)depth--;if(depth===0&&i>0&&['=','≈','+','−'].includes(s))breaks.push(i)}
   if(breaks.length&&nodes.length>=4){
    const widths=nodes.map(n=>n.getBoundingClientRect().width+1);let start=0,groups=[];
    while(start<nodes.length){let end=start,total=0,last=-1;while(end<nodes.length){if(end>start&&breaks.includes(end))last=end;if(total+widths[end]>available-10&&end>start)break;total+=widths[end++]}if(end===nodes.length){groups.push(nodes.slice(start));break}if(last>start){groups.push(nodes.slice(start,last));start=last}else {groups=[];break}}
    if(groups.length>1){const table=el('mtable');table.setAttribute('columnalign','left');table.setAttribute('rowspacing','.3em');for(const group of groups)table.append(el('mtr',el('mtd',row(...group))));wrapped.set(math,{root,nodes});math.replaceChildren(row(table))}
   }
  }
  const size=parseFloat(getComputedStyle(math).fontSize);
  if(natural()>available-3){const previous={value:math.style.getPropertyValue('font-size'),priority:math.style.getPropertyPriority('font-size')};fitted.set(math,previous);let n=Math.max(14,size*(available-6)/natural());math.style.fontSize=n+'px';if(natural()>available-2&&n>14)math.style.fontSize=Math.max(14,n*(available-6)/natural())+'px'}
 }
}
const style=document.createElement('style');style.textContent='html[data-focus-pedagogical="ma4-kap2"] math[data-del16-added][display="inline"]{display:inline math;font-size:1em;vertical-align:baseline;max-width:100%}html[data-focus-pedagogical="ma4-kap2"] svg text[data-del16-source]{opacity:0!important}';style.textContent+='\n@media(max-width:580px){html[data-focus-pedagogical="ma4-kap2"] .slide{grid-template-columns:minmax(0,1fr)}html[data-focus-pedagogical="ma4-kap2"] .slide :is(.math-givens,.math-steps,.answer-body,.work,.calculation-pair > div,.modelltext,.modellvy,.vattenmodell,.lutningsmodell,.aktuell,.modelluttryck){min-width:0;max-width:100%;grid-template-columns:minmax(0,1fr)}html[data-focus-pedagogical="ma4-kap2"] .slide :is(select,input,details,summary,figure){min-width:0;max-width:100%}html[data-focus-pedagogical="ma4-kap2"] .granstabell{table-layout:fixed;width:100%;font-size:.89em}html[data-focus-pedagogical="ma4-kap2"] .granstabell :is(td,th){padding:.12rem .13rem;overflow-wrap:anywhere}html[data-focus-pedagogical="ma4-kap2"] math[display="block"]{min-width:0;justify-self:start}}';document.head.append(style);
let pending=false;function refresh(){pending=false;for(const slide of document.querySelectorAll('.slide'))patchText(slide);figures();fitMath();window.PedagogicalFocus?.refresh()}
function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
refresh();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;if(!e?.closest('.slide')||e.closest('math,foreignObject[data-del16-label]'))return false;if(r.type==='attributes')return e.matches('.slide,details,svg *,[data-minimum-step]');if(r.type==='characterData')return true;return [...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math,foreignObject[data-del16-label]'))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class','x','y','transform']});
window.addEventListener('resize',schedule);
})();
