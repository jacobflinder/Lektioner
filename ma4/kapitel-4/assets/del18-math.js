/* Del 18: chapter-local supplement to existing lesson-specific MathML. */
(()=>{'use strict';
const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const M=window.Ma4Math;
if(!M)throw Error('Ma4Math missing');
const approved=["cos v = x","sin v = y","sin 90° = 1","x = 0","y = 1","r = 1","v = s/r = s","v = s/r","x = cos v","y = sin v","150° = 180° − 30° = 5π/6","z = r(cos v + i sin v)","r = 2","v = 240°","z = a + bi","240° = 180° + 60° = 4π/3","cos 240° = −1/2","sin 240° = −√3/2","i² = −1","b = 0","z ≠ 0","z = 0","r > 0","r = 0","0° ≤ v < 360°","π/2","2π","r³","3v","z³ = 8i","x³ = 8","x = 2","cos v + i sin v","r cos v","r sin v","r = |z| > 0","2 · 3 = 6","π/6 + π/3 = π/2","6i","(2i)²","(1 − i)²","z² + 4z + 8 = 0","z = −2 ± 2i","(−2 + 2i)² + 4(−2 + 2i) + 8 = 0","q(x) ≠ 0","p(x)/q(x) = k(x) + rest/q(x)","x²","8 · 3 = 24","26 − 24 = 2","21 ÷ 3","x ≠ −2","(3x + 1) − 3(x + 2) = −5","x + 2","z̄","ū","f(x)","p(x)","q(x)","k(x)","f(a)","P(1)","z₁","z₂","z₃","z₄","z₅","√5","π/4","π/3","π/6","√2/2","√3/2","1/2","−1/2","−√3/2","−√2/2","cos v","sin v","x = 1","x = −1","y = 0","x = ?","y = ?","z = 2 − 3i","z = 3 + 4i","z = −3 + 2i","u = 1 − 3i","z = 2 + i","u = 3 + i","z = 1 + 4i","z = 4 + 3i","a + bi","−2i","−4i","2i","3i","4i","90°","180°","270°","360°","30°","45°","60°","120°","135°","150°","210°","225°","240°","300°","315°","330°","0°","v = 90°","Re z","Im z","3 + 2i","3 − 2i","−3 − 2i","2 + 2i","−2 − 2i","8i"];
// Explicitly reviewed remaining expressions from the 65b6032 render audit.
approved.push(...["i²","i³","i⁴","i⁵","i⁴ = 1","x³","b²","z³","z²","−a²","√3","√2","3π/2","5π/4","9π/4","z² = w","z² = −18i","z² − 4iz + 5 = 0","r₂ = 6 > 0","r₂ = 2","b/a = 1","cos(2v)","cos²v + sin²v = 1","p(z)=0","b ≠ 0","n = 2m","n = 2k + 1","f(z) = 0","z = 3","z = i","p(−1) = 0","x + 1","k = 1","k = 0","k = 2","z₀ = 0","w = 0","w ≠ 0","z²=w","z = −1 + i","u − z","r₂","w₂","20°","e²","−π","0x²","v = 5π/4","v = 9π/4","z² = w ≠ 0"]);
// Exact remaining source expressions from final 390px render inventory.
const reviewedMarkup={"Radianmått = båglängd / radie":"<mtext>Radianmått</mtext><mo>=</mo><mfrac><mtext>båglängd</mtext><mtext>radie</mtext></mfrac>","Hypotenusa = radie = 1":"<mtext>Hypotenusa</mtext><mo>=</mo><mtext>radie</mtext><mo>=</mo><mn>1</mn>","Ett halvt varv = 180° = π rad":"<mtext>Ett halvt varv</mtext><mo>=</mo><mn>180</mn><mo>°</mo><mo>=</mo><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","Ett helt varv = 360° = 2π rad":"<mtext>Ett helt varv</mtext><mo>=</mo><mn>360</mn><mo>°</mo><mo>=</mo><mn>2</mn><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","180° = π rad":"<mn>180</mn><mo>°</mo><mo>=</mo><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","360° = 2π rad":"<mn>360</mn><mo>°</mo><mo>=</mo><mn>2</mn><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","= π rad":"<mo>=</mo><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","π/3 rad":"<mfrac><mi>π</mi><mn>3</mn></mfrac><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","2π rad":"<mn>2</mn><mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","π rad":"<mi>π</mi><mspace width=\".2em\"/><mi mathvariant=\"normal\">rad</mi>","2π / 2 = π":"<mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mn>2</mn></mfrac><mo>=</mo><mi>π</mi>","v/180° = radianmått/π":"<mfrac><mi>v</mi><mrow><mn>180</mn><mo>°</mo></mrow></mfrac><mo>=</mo><mfrac><mtext>radianmått</mtext><mi>π</mi></mfrac>","arctan(b/a)":"<mi mathvariant=\"normal\">arctan</mi><mo>(</mo><mfrac><mi>b</mi><mi>a</mi></mfrac><mo>)</mo>","Summa = p":"<mtext>Summa</mtext><mo>=</mo><mi>p</mi>"};
approved.push(...["z z̄ = |z|²","u = 2 + 3i","Im z = −1","Im z = 2","|z₂| = 3","2π/5","z = ±√(8i)","v = π/4","z = 2i","y = f(x)","(2 + 3i)(2 − 3i) = 4 + 9 = 13","− ( … )","−3 − 2 + 0 = −5","p(x) = q(x)·k(x) + rest","π","≤","v = 300°","26 − 24 = 2"],...Object.keys(reviewedMarkup));
const escape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\$&');
const explicit=approved.sort((a,b)=>b.length-a.length).map(escape).join('|');
const pattern=new RegExp('(?<![\\p{L}\\p{N}\\u0304])(?:'+explicit+')(?![\\p{L}\\p{N}\\u0304])','gu');
const mathLabel=/^(?:[−-]?\d+(?:[,.]\d+)?°?|[−-]?(?:\d+)?π(?:\/\d+)?|[−-]?√[23]\/2|[−-]?\d+\/\d+|[−-]?(?:\d+)?i|[−-]?\d+ [−+] \d*i|\([−0-9√π;/ ,]+\))$/;
const excluded='math,svg,style,script,input,textarea,select,option,pre,code,[contenteditable],#pf-ui';
function make(raw,kind='inline'){
 const template=document.createElement('template');template.innerHTML=Object.hasOwn(reviewedMarkup,raw)?'<math xmlns="'+NS+'" display="'+kind+'"><mrow>'+reviewedMarkup[raw]+'</mrow></math>':M.typeFormula(raw,kind);
 const n=template.content.firstElementChild;
 if(!n||n.namespaceURI!==NS)throw Error('invalid MathML '+raw);
 n.setAttribute('aria-label',raw);n.setAttribute('data-del18-added','');return n
}
function patchText(root){
// Join only the two verified expressions that were split by bold HTML.
 for(const strong of root.querySelectorAll('strong')){
  if(strong.children.length)continue;
  const previous=strong.previousSibling;
  if(previous?.nodeType!==3)continue;
  const candidate=[['v = ','300°','v = 300°'],['26 − 24 = ','2','26 − 24 = 2']].find(([prefix,value])=>previous.nodeValue.endsWith(prefix)&&strong.textContent===value);
  if(!candidate)continue;
  const [prefix,value,raw]=candidate,math=make(raw);
  const number=[...math.querySelectorAll('mn')].at(-1);if(number)number.setAttribute('mathvariant','bold');
  previous.nodeValue=previous.nodeValue.slice(0,-prefix.length);strong.replaceWith(math);
 }
 // Initial hidden axis answer uses the same notation as the existing dynamic renderer.
 for(const [id,raw] of [['u-axis-sin','sin 90° = 1'],['u-axis-equation','cos 90° = 0']]){
  const el=root.querySelector('#'+id);if(el&&!el.querySelector('math')&&el.textContent.trim()===raw)el.replaceChildren(make(raw,'block'));
 }
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode()){const n=w.currentNode;if(n.parentElement&&!n.parentElement.closest(excluded)&&n.nodeValue.trim())nodes.push(n)}
 for(const n of nodes){
  const value=n.nodeValue;
  if(/SOC-\d|NOKflex|https?:|e\^\(/.test(value))continue;
  const parent=n.parentElement;
  if(parent.closest('.math')&&!parent.closest('button'))continue;
  let matches=[...value.matchAll(pattern)];
  if(value.includes('Den nedre gränsen −1 ingår eftersom')){const i=value.indexOf('−1',value.indexOf('Den nedre gränsen'));matches.push({0:'−1',index:i});matches.sort((a,b)=>a.index-b.index)}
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



// Reflow existing native MathML within its actual readable card. Keep the
// original token nodes, aria-label and calculation order; never clip terms.
const wraps=new WeakMap(),sizes=new WeakMap();
function fitEquations(){
 for(const math of document.querySelectorAll('.slide.active math')){
  if(math.closest('svg,table,button,select,label')||!math.getClientRects().length||math.closest('.hidden,[hidden]'))continue;
  const host=math.closest('p.math,div.math,.ma4-equation,.worked-equation,.worked-mobile-line,.math-working,.seq-item');
  if(!host||host.matches('span.math'))continue;
  // Do not touch inline expressions embedded in prose.
  if(math.parentElement.matches('span')&&!math.parentElement.matches('.math[data-math-presentation]'))continue;
  if(math.closest('span.math')&&host.matches('.seq-item,.math-working'))continue;
  const previous=wraps.get(math);
  if(previous){
   if(math.contains(previous.table)){for(const node of previous.nodes)previous.root.append(node);math.replaceChildren(previous.root)}
   wraps.delete(math);math.removeAttribute('data-del18-wrap-text');
  }
  const old=sizes.get(math);
  if(old){if(old.value)math.style.setProperty('font-size',old.value,old.priority);else math.style.removeProperty('font-size');sizes.delete(math)}
  const contentWidth=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return Math.min(r.width-(parseFloat(s.paddingLeft)||0)-(parseFloat(s.paddingRight)||0)-(parseFloat(s.borderLeftWidth)||0)-(parseFloat(s.borderRightWidth)||0),innerWidth-r.left-8)};
  const card=host.closest('.seq-item,.ma4-step,.ma4-final,.panel,.answer,.task,.stage');
  const available=Math.min(contentWidth(host),card?contentWidth(card):Infinity);
  if(available<80)continue;
  const measure=()=>{const r=[...math.querySelectorAll('mi,mn,mo,mtext,mfrac,msqrt,msup,msub,mover,msubsup')].map(e=>e.getBoundingClientRect()).filter(b=>b.width);return r.length?Math.max(...r.map(b=>b.right))-Math.min(...r.map(b=>b.left)):math.getBoundingClientRect().width};
  const splitPolarExit=innerWidth<=600&&math.getAttribute('aria-label')==="z₁/z₂ = (3/2)(cos(−60°) + i sin(−60°))";
  const splitInverse=innerWidth<=600&&math.getAttribute('aria-label')==="z⁻¹ = (cos(v) − i sin(v))/r";
  if(!splitPolarExit&&!splitInverse&&measure()<=available-4&&host.scrollWidth<=host.clientWidth+2)continue;
  const root=math.children.length===1&&math.firstElementChild.localName==='mrow'?math.firstElementChild:null;
  if(root&&root.children.length>=(splitInverse?3:4)){
   const nodes=[...root.children],breaks=[];let depth=0,absolute=false;
   for(let i=0;i<nodes.length;i++){const n=nodes[i],t=n.textContent;if(n.localName!=='mo')continue;if('([{'.includes(t)&&t.length===1)depth++;if(')]}'.includes(t)&&t.length===1)depth--;if(t==='|')absolute=!absolute;if(depth===0&&!absolute&&i>0&&['=','≈','+','−','⇒','⇔'].includes(t))breaks.push(i)}
   if(breaks.length){
    const widths=nodes.map(n=>n.getBoundingClientRect().width+1);let start=0,groups=[];
    if(splitPolarExit||splitInverse){const equal=breaks.find(i=>nodes[i].textContent==='=');if(equal){groups=[nodes.slice(0,equal),nodes.slice(equal)];start=nodes.length}}
    while(start<nodes.length){let end=start,total=0,last=-1;while(end<nodes.length){if(end>start&&breaks.includes(end))last=end;if(total+widths[end]>available-10&&end>start)break;total+=widths[end++]}if(end===nodes.length){groups.push(nodes.slice(start));break}if(last>start){groups.push(nodes.slice(start,last));start=last}else{groups=[];break}}
    if(groups.length>1){
     const oldText=math.textContent,create=(tag,...children)=>{const e=document.createElementNS(NS,tag);e.append(...children);return e};
     const table=create('mtable');table.setAttribute('columnalign','left');table.setAttribute('rowspacing','.3em');if(splitPolarExit||splitInverse)table.setAttribute('columnspacing','0em');
     for(const group of groups)table.append(create('mtr',create('mtd',create('mrow',...group))));
     wraps.set(math,{root,nodes,table});math.replaceChildren(create('mrow',table));math.setAttribute('data-del18-wrap-text',oldText);
    }
   }
  }
  let natural=measure();
  if(natural>available-3){
   const oldSize=parseFloat(getComputedStyle(math).fontSize);sizes.set(math,{value:math.style.getPropertyValue('font-size'),priority:math.style.getPropertyPriority('font-size')});
   math.style.setProperty('font-size',Math.max(16,oldSize*(available-6)/natural)+'px','important');
   natural=measure();if(natural>available-3&&parseFloat(getComputedStyle(math).fontSize)>16)math.style.setProperty('font-size',Math.max(16,parseFloat(getComputedStyle(math).fontSize)*(available-6)/natural)+'px','important');
  }
 }
}

const style=document.createElement('style');style.textContent='html[data-focus-pedagogical^="ma4-kap4"] math[data-del18-added][display="inline"]{display:inline math;font-size:1em;vertical-align:baseline;max-width:100%}html[data-focus-pedagogical^="ma4-kap4"] svg text[data-del18-source]{opacity:0!important}';style.textContent+=`\nhtml[data-focus-pedagogical="ma4-kap4"] .slide :is(.math-working,.sequence .steps,.ma4-worked,.math-givens){min-width:0;max-width:100%;grid-template-columns:minmax(0,1fr)}\nhtml[data-focus-pedagogical="ma4-kap4"] .slide :is(.seq-item,.ma4-equation,.ma4-final,.worked-equation,p.math,div.math){min-width:0;max-width:100%}\n@media(max-width:720px){html[data-focus-pedagogical="ma4-kap4"] .slide :is(.two,.three,.grid){grid-template-columns:minmax(0,1fr)}html[data-focus-pedagogical="ma4-kap4"] .slide :is(.panel,.answer,.task,.sequence,figure,details,summary){min-width:0;max-width:100%}}\n@media(min-width:761px) and (max-width:1499px){html[data-focus-pedagogical="ma4-kap4"] .slide .extra-grid{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}\n@media(min-width:1050px) and (max-height:850px){html[data-focus-pedagogical="ma4-kap4"] #representation #polar-discovery .math-givens{margin-block:4px;row-gap:16px}html[data-focus-pedagogical="ma4-kap4"] #representation .seq-controls{margin-block:4px}html[data-focus-pedagogical="ma4-kap4"] #representation #polar-step{margin-block:4px}html[data-focus-pedagogical="ma4-kap4"] #representation #polar-question{margin-block:4px}}`;style.textContent+=`\nhtml[data-focus-pedagogical="ma4-kap4"] .controls > div{min-width:0;max-width:100%}\nhtml[data-focus-pedagogical="ma4-kap4"] .controls > div:has(#jump){flex:0 1 420px;min-width:0;max-width:100%}\nhtml[data-focus-pedagogical="ma4-kap4"] .controls #jump{width:0;min-width:0;max-width:100%;flex:1 1 180px}\n@media(max-width:720px){html[data-focus-pedagogical="ma4-kap4"] #teacher-rect-cases :is(.panel,.answer,.task){padding-inline:8px}html[data-focus-pedagogical="ma4-kap4"] #teacher-rect-cases p.math.compact-math math{font-size:1rem}}`;style.textContent+=`\nhtml[data-focus-pedagogical="ma4-kap4"] #i-method-recap math[data-del18-added][display="inline"]{font-size:1.15rem;vertical-align:baseline}\n@media(max-width:720px){html[data-focus-pedagogical="ma4-kap4"] .controls > div:has(#jump){display:grid;grid-template-columns:auto minmax(0,1fr);flex:0 0 100%;width:100%;box-sizing:border-box;gap:8px}html[data-focus-pedagogical="ma4-kap4"] .controls #jump{width:100%;min-width:0;max-width:100%;box-sizing:border-box;flex:none}html[data-focus-pedagogical="ma4-kap4"] .controls > div:not(:has(#jump)){flex-wrap:wrap;min-width:0;max-width:100%}}`;style.textContent+=`\nhtml[data-focus-pedagogical="ma4-kap4"] .controls > div:has(#jump){display:grid;grid-template-columns:auto minmax(0,1fr);flex:0 1 420px;min-width:0;max-width:100%;width:min(420px,100%);box-sizing:border-box;gap:8px;contain:inline-size}\nhtml[data-focus-pedagogical="ma4-kap4"] .controls #jump{display:block;appearance:none;-webkit-appearance:none;box-sizing:border-box;width:100%;min-width:0;max-width:100%;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:28px;background-image:linear-gradient(45deg,transparent 50%,#16334d 50%),linear-gradient(135deg,#16334d 50%,transparent 50%);background-position:calc(100% - 13px) 50%,calc(100% - 8px) 50%;background-size:5px 5px;background-repeat:no-repeat}\n@media(max-width:720px){html[data-focus-pedagogical="ma4-kap4"] .controls > div:has(#jump){flex:0 0 100%;width:100%}}`;style.textContent+=`\n#v23-recap math[data-del18-added][display="inline"]{font-size:1.15rem;vertical-align:baseline;max-width:100%}`;style.textContent+=`\n/* Keep the previously docked focus handle inside the new viewport even before the resize callback runs. */\nhtml[data-focus-pedagogical="ma4-kap4-repetition"] #pf-ui[data-pf-docked="true"]{left:clamp(0px,var(--pf-dock-left,0px),calc(100vw - 56px));max-width:100vw}\nhtml[data-focus-pedagogical="ma4-kap4-repetition"] .workspace>*,html[data-focus-pedagogical="ma4-kap4-repetition"] .v23-recap-item{min-width:0}`;style.textContent+=`\n@media(max-width:600px){html[data-focus-pedagogical="ma4-kap4"] #exitans .ma4-equation math[aria-label="z₁/z₂ = (3/2)(cos(−60°) + i sin(−60°))"]{font-size:1.04rem}}`;style.textContent+=`\n@media(max-width:600px){html[data-focus-pedagogical="ma4-kap4"] #exitans .ma4-final:has(math[aria-label="z₁/z₂ = (3/2)(cos(−60°) + i sin(−60°))"]){box-sizing:border-box;width:calc(100% + 24px);max-width:none;padding-inline:4px;margin-inline:-12px}html[data-focus-pedagogical="ma4-kap4"] #exitans .ma4-equation math[aria-label="z₁/z₂ = (3/2)(cos(−60°) + i sin(−60°))"] mtd{padding:0}}`;style.textContent+=`\n@media(max-width:600px){html[data-focus-pedagogical="ma4-kap4"] #formula .math-givens p.math:has(math[aria-label="z⁻¹ = (cos(v) − i sin(v))/r"]){width:100%;min-width:0;max-width:100%}html[data-focus-pedagogical="ma4-kap4"] #formula .math-givens math[aria-label="z⁻¹ = (cos(v) − i sin(v))/r"]{font-size:clamp(16px,4.4vw,18px)}html[data-focus-pedagogical="ma4-kap4"] #formula .math-givens math[aria-label="z⁻¹ = (cos(v) − i sin(v))/r"] mtd{padding:0}}`;style.textContent+=`\n@media(max-width:600px){html[data-focus-pedagogical="ma4-kap4"] #formula .sequence.panel{padding-inline:8px}html[data-focus-pedagogical="ma4-kap4"] #formula .sequence .seq-item{padding-inline:6px}html[data-focus-pedagogical="ma4-kap4"] #exit .task .math-givens>p.math:has(math:is([aria-label="z₁ = 3(cos 20° + i sin 20°)"],[aria-label="z₂ = 2(cos 80° + i sin 80°)"])){width:100%;min-width:0}html[data-focus-pedagogical="ma4-kap4"] #exit .task:has(math[aria-label="z₁ = 3(cos 20° + i sin 20°)"]){padding-inline:8px}html[data-focus-pedagogical="ma4-kap4"] #exit .task .math-givens math:is([aria-label="z₁ = 3(cos 20° + i sin 20°)"],[aria-label="z₂ = 2(cos 80° + i sin 80°)"]){font-size:1.04rem}}`;style.textContent+=`\n@media(max-width:600px){html[data-focus-pedagogical="ma4-kap4"] #self .task:has(math:is([aria-label="w₁ = 4(cos 150° + i sin 150°)"],[aria-label="w₂ = 2(cos 30° + i sin 30°)"],[aria-label="u₁ = 8(cos(2π/3) + i sin(2π/3))"],[aria-label="u₂ = 4(cos(π/6) + i sin(π/6))"])),html[data-focus-pedagogical="ma4-kap4"] #source-polar-radians{padding-inline:8px}html[data-focus-pedagogical="ma4-kap4"] #self .math-givens>p.math:has(math:is([aria-label="w₁ = 4(cos 150° + i sin 150°)"],[aria-label="w₂ = 2(cos 30° + i sin 30°)"],[aria-label="u₁ = 8(cos(2π/3) + i sin(2π/3))"],[aria-label="u₂ = 4(cos(π/6) + i sin(π/6))"])){width:100%;min-width:0}html[data-focus-pedagogical="ma4-kap4"] #self .math-givens math:is([aria-label="w₁ = 4(cos 150° + i sin 150°)"],[aria-label="w₂ = 2(cos 30° + i sin 30°)"],[aria-label="u₁ = 8(cos(2π/3) + i sin(2π/3))"],[aria-label="u₂ = 4(cos(π/6) + i sin(π/6))"]){font-size:clamp(16px,4.2vw,18px)}}`;document.head.append(style);
const lessonJump=document.querySelector('.controls #jump');if(lessonJump){const syncJumpTitle=()=>{lessonJump.title=lessonJump.selectedOptions[0]?.textContent||''};lessonJump.addEventListener('change',syncJumpTitle);new MutationObserver(syncJumpTitle).observe(lessonJump,{childList:true,subtree:true});syncJumpTitle();}
let pending=false;function refresh(){pending=false;if(lessonJump)lessonJump.title=lessonJump.selectedOptions[0]?.textContent||'';for(const root of document.querySelectorAll('.slide,html[data-focus-pedagogical="ma4-kap4-repetition"] main'))patchText(root);figures();fitEquations();window.PedagogicalFocus?.refresh()}
function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
refresh();
new MutationObserver(records=>{if(records.some(r=>{const e=r.target.nodeType===1?r.target:r.target.parentElement;if(!e?.closest('.slide,main')||e.closest('math,foreignObject[data-del18-label]'))return false;if(r.type==='attributes')return e.matches('.slide,[role="tabpanel"],.u-step,details,svg *,[data-seq-item],.answer,.hidden,[id^="teacher-rect-"]')||r.attributeName==='hidden';if(r.type==='characterData')return true;return [...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===3||n.nodeType===1&&!n.matches('math,foreignObject[data-del18-label]'))}))schedule()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','open','class','x','y','transform']});
window.addEventListener('resize',schedule);
})();
