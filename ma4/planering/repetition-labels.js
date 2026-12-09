'use strict';
// Del 22B: reviewed mathematical SVG labels. Keep every original label and figure coordinate.
(()=>{const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const labels={"0":"<mrow><mn>0</mn></mrow>","1":"<mrow><mn>1</mn></mrow>","2":"<mrow><mn>2</mn></mrow>","3":"<mrow><mn>3</mn></mrow>","4":"<mrow><mn>4</mn></mrow>","5":"<mrow><mn>5</mn></mrow>","50":"<mrow><mn>50</mn></mrow>","60":"<mrow><mn>60</mn></mrow>","f · g":"<mrow><mi>f</mi><mo>·</mo><mi>g</mi></mrow>","df · g":"<mrow><mi>d</mi><mi>f</mi><mo>·</mo><mi>g</mi></mrow>","f · dg":"<mrow><mi>f</mi><mo>·</mo><mi>d</mi><mi>g</mi></mrow>","df · dg":"<mrow><mi>d</mi><mi>f</mi><mo>·</mo><mi>d</mi><mi>g</mi></mrow>","g":"<mrow><mi>g</mi></mrow>","dg":"<mrow><mi>d</mi><mi>g</mi></mrow>","f":"<mrow><mi>f</mi></mrow>","df":"<mrow><mi>d</mi><mi>f</mi></mrow>","x":"<mrow><mi>x</mi></mrow>","y":"<mrow><mi>y</mi></mrow>","(−2; 16)":"<mrow><mo>(</mo><mo>−</mo><mn>2</mn><mo>;</mo><mn>16</mn><mo>)</mo></mrow>","(2; −16)":"<mrow><mo>(</mo><mn>2</mn><mo>;</mo><mo>−</mo><mn>16</mn><mo>)</mo></mrow>","(0; 0)":"<mrow><mo>(</mo><mn>0</mn><mo>;</mo><mn>0</mn><mo>)</mo></mrow>","(4; 94)":"<mrow><mo>(</mo><mn>4</mn><mo>;</mo><mn>94</mn><mo>)</mo></mrow>","(2; 24)":"<mrow><mo>(</mo><mn>2</mn><mo>;</mo><mn>24</mn><mo>)</mo></mrow>","b":"<mrow><mi>b</mi></mrow>","4 cm":"<mrow><mn>4</mn><mspace width=\".2em\"/><mi mathvariant=\"normal\">cm</mi></mrow>","r":"<mrow><mi>r</mi></mrow>","12 cm":"<mrow><mn>12</mn><mspace width=\".2em\"/><mi mathvariant=\"normal\">cm</mi></mrow>","h":"<mrow><mi>h</mi></mrow>","−12x":"<mrow><mo>−</mo><mn>12</mn><mi>x</mi></mrow>","x³":"<mrow><msup><mi>x</mi><mn>3</mn></msup></mrow>","y = x":"<mrow><mi>y</mi><mo>=</mo><mi>x</mi></mrow>","x = 0":"<mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow>","(−3; −6)":"<mrow><mo>(</mo><mo>−</mo><mn>3</mn><mo>;</mo><mo>−</mo><mn>6</mn><mo>)</mo></mrow>","(3; 6)":"<mrow><mo>(</mo><mn>3</mn><mo>;</mo><mn>6</mn><mo>)</mo></mrow>","C = 1":"<mrow><mi>C</mi><mo>=</mo><mn>1</mn></mrow>","C = 0":"<mrow><mi>C</mi><mo>=</mo><mn>0</mn></mrow>","C = −1":"<mrow><mi>C</mi><mo>=</mo><mo>−</mo><mn>1</mn></mrow>","a":"<mrow><mi>a</mi></mrow>","x+h":"<mrow><mi>x</mi><mo>+</mo><mi>h</mi></mrow>","A(x)":"<mrow><mi>A</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow>","ΔA":"<mrow><mi>Δ</mi><mi>A</mi></mrow>","A över":"<mrow><mi>A</mi><mspace width=\".2em\"/><mtext>över</mtext></mrow>","A under":"<mrow><mi>A</mi><mspace width=\".2em\"/><mtext>under</mtext></mrow>","−1":"<mrow><mo>−</mo><mn>1</mn></mrow>","f(x)":"<mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow>","g(x)":"<mrow><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow>","P":"<mrow><mi>P</mi></mrow>","r=f(x)":"<mrow><mi>r</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow>","Δx":"<mrow><mi>Δ</mi><mi>x</mi></mrow>","f(x)=3−x":"<mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>3</mn><mo>−</mo><mi>x</mi></mrow>","R":"<mrow><mi>R</mi></mrow>","Re":"<mrow><mi mathvariant=\"normal\">Re</mi></mrow>","Im":"<mrow><mi mathvariant=\"normal\">Im</mi></mrow>","-5":"<mrow><mo>−</mo><mn>5</mn></mrow>","-4":"<mrow><mo>−</mo><mn>4</mn></mrow>","-3":"<mrow><mo>−</mo><mn>3</mn></mrow>","-2":"<mrow><mo>−</mo><mn>2</mn></mrow>","-1":"<mrow><mo>−</mo><mn>1</mn></mrow>","z":"<mrow><mi>z</mi></mrow>","z̄":"<mrow><mover><mi>z</mi><mo>¯</mo></mover></mrow>","u":"<mrow><mi>u</mi></mrow>","u+z":"<mrow><mi>u</mi><mo>+</mo><mi>z</mi></mrow>","r=2":"<mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow>","z₀":"<mrow><msub><mi>z</mi><mn>0</mn></msub></mrow>","a=−3":"<mrow><mi>a</mi><mo>=</mo><mo>−</mo><mn>3</mn></mrow>","b=3":"<mrow><mi>b</mi><mo>=</mo><mn>3</mn></mrow>","v":"<mrow><mi>v</mi></mrow>","z₁":"<mrow><msub><mi>z</mi><mn>1</mn></msub></mrow>","z₁z₂":"<mrow><msub><mi>z</mi><mn>1</mn></msub><msub><mi>z</mi><mn>2</mn></msub></mrow>","iz":"<mrow><mi>i</mi><mi>z</mi></mrow>","z/i":"<mrow><mfrac><mi>z</mi><mi>i</mi></mfrac></mrow>","z₂":"<mrow><msub><mi>z</mi><mn>2</mn></msub></mrow>","z₃":"<mrow><msub><mi>z</mi><mn>3</mn></msub></mrow>","c":"<mrow><mi>c</mi></mrow>","cos v":"<mrow><mi mathvariant=\"normal\">cos</mi><mi>v</mi></mrow>","sin v":"<mrow><mi mathvariant=\"normal\">sin</mi><mi>v</mi></mrow>","180° − v":"<mrow><mn>180</mn><mo>°</mo><mo>−</mo><mi>v</mi></mrow>","P (a; b)":"<mrow><mi>P</mi><mo>(</mo><mi>a</mi><mo>;</mo><mi>b</mi><mo>)</mo></mrow>","Q (−a; b)":"<mrow><mi>Q</mi><mo>(</mo><mo>−</mo><mi>a</mi><mo>;</mo><mi>b</mi><mo>)</mo></mrow>","S (a; −b)":"<mrow><mi>S</mi><mo>(</mo><mi>a</mi><mo>;</mo><mo>−</mo><mi>b</mi><mo>)</mo></mrow>","R (−a; −b)":"<mrow><mi>R</mi><mo>(</mo><mo>−</mo><mi>a</mi><mo>;</mo><mo>−</mo><mi>b</mi><mo>)</mo></mrow>","√2":"<mrow><msqrt><mn>2</mn></msqrt></mrow>","45°":"<mrow><mn>45</mn><mo>°</mo></mrow>","√3":"<mrow><msqrt><mn>3</mn></msqrt></mrow>","60°":"<mrow><mn>60</mn><mo>°</mo></mrow>","30°":"<mrow><mn>30</mn><mo>°</mo></mrow>","Q":"<mrow><mi>Q</mi></mrow>","u − v":"<mrow><mi>u</mi><mo>−</mo><mi>v</mi></mrow>","PQ":"<mrow><mi>P</mi><mi>Q</mi></mrow>","y = 1":"<mrow><mi>y</mi><mo>=</mo><mn>1</mn></mrow>","150°":"<mrow><mn>150</mn><mo>°</mo></mrow>","B":"<mrow><mi>B</mi></mrow>","A":"<mrow><mi>A</mi></mrow>","P = 240°":"<mrow><mi>P</mi><mo>=</mo><mn>240</mn><mo>°</mo></mrow>","b = r · v":"<mrow><mi>b</mi><mo>=</mo><mi>r</mi><mo>·</mo><mi>v</mi></mrow>","C":"<mrow><mi>C</mi></mrow>","D":"<mrow><mi>D</mi></mrow>","E":"<mrow><mi>E</mi></mrow>","sin h":"<mrow><mi mathvariant=\"normal\">sin</mi><mi>h</mi></mrow>","tan h":"<mrow><mi mathvariant=\"normal\">tan</mi><mi>h</mi></mrow>"};
const views=new WeakMap();let scheduled=false;
function refresh(){
 scheduled=false;
 for(const t of document.querySelectorAll('svg text')){
  const raw=t.textContent.trim();
  if(!Object.hasOwn(labels,raw)||views.has(t))continue;
  if(!t.getClientRects().length||!t.getBoundingClientRect().width)continue;
  // NP copies may carry a previously rendered overlay; rebuild it from the copied original.
  if(t.hasAttribute('data-del22b-svg-original')){
   if(t.nextElementSibling?.hasAttribute('data-del22b-svg-label'))t.nextElementSibling.remove();
   const prior=t.getAttribute('data-del22b-prior-aria');
   if(prior===null)t.removeAttribute('aria-hidden');else t.setAttribute('aria-hidden',prior);
   t.removeAttribute('data-del22b-svg-original');t.removeAttribute('data-del22b-prior-aria');
  }
  let b;try{b=t.getBBox()}catch(_){continue}if(!b.width||!b.height)continue;
  const svg=t.ownerSVGElement,v=svg.viewBox.baseVal,c=getComputedStyle(t),font=parseFloat(c.fontSize)||12,anchor=t.getAttribute('text-anchor')||c.textAnchor||'start';
  // WebKit needs additional width for these two longer rotation-volume formulas.
  const extra=(raw==='r=f(x)'||raw==='f(x)=3−x')?font*2.5:6;
  const w=Math.min(v.width||Infinity,Math.max(b.width+extra,font*1.1)),h=Math.min(v.height||Infinity,Math.max(b.height+3,font*(raw.includes('/')?1.95:1.55)));
  let x=anchor==='middle'?b.x+(b.width-w)/2:anchor==='end'?b.x+b.width-w:b.x,y=b.y+(b.height-h)/2;
  if(v.width){x=Math.max(v.x,Math.min(x,v.x+v.width-w));y=Math.max(v.y,Math.min(y,v.y+v.height-h))}
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del22b-svg-label',raw);
  for(const [k,val] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(val));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.style.cssText='height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='middle'?'center':anchor==='end'?'flex-end':'flex-start')+';white-space:nowrap;overflow:visible;color:'+c.fill+';font-size:'+font+'px;font-weight:'+c.fontWeight+';pointer-events:none';
  const template=document.createElement('template');template.innerHTML='<math xmlns="'+NS+'" display="inline"><mrow>'+labels[raw]+'</mrow></math>';
  const math=template.content.firstElementChild;if(!math||math.namespaceURI!==NS)continue;
  math.setAttribute('aria-label',raw);math.style.cssText='display:inline math;font-size:'+font+'px;margin:0;line-height:1;max-width:none;white-space:nowrap;flex:none';
  box.append(math);fo.append(box);t.after(fo);
  const fr=fo.getBoundingClientRect(),mr=math.getBoundingClientRect();
  if(fr.width<=0||mr.width<=0||mr.height<=0){fo.remove();continue}
  const scale=Math.min(1,(fr.width-1)/mr.width,(fr.height-1)/mr.height);
  if(scale<1&&scale>=.78)math.style.fontSize=font*scale+'px';
  if(scale<.78){fo.remove();continue}
  if(t.hasAttribute('aria-hidden'))t.setAttribute('data-del22b-prior-aria',t.getAttribute('aria-hidden'));
  t.setAttribute('data-del22b-svg-original','');t.setAttribute('aria-hidden','true');views.set(t,fo);
 }
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
document.addEventListener('toggle',schedule,true);window.addEventListener('resize',schedule);schedule();
})();
