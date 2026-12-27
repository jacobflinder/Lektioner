'use strict';
// Del 22E: reviewed mathematical SVG labels. Keep every original label and figure coordinate.
(()=>{const NS='http://www.w3.org/1998/Math/MathML',SVG='http://www.w3.org/2000/svg',HTML='http://www.w3.org/1999/xhtml';
const labels={"U negativ":"<mrow><mi>U</mi><mspace width=\".2em\"/><mtext>negativ</mtext></mrow>","U = 0":"<mrow><mi>U</mi><mo>=</mo><mn>0</mn></mrow>","U positiv":"<mrow><mi>U</mi><mspace width=\".2em\"/><mtext>positiv</mtext></mrow>","0":"<mrow><mn>0</mn></mrow>","+":"<mrow><mo>+</mo></mrow>","−":"<mrow><mo>−</mo></mrow>","F":"<mrow><mi>F</mi></mrow>","E":"<mrow><mi>E</mi></mrow>","d":"<mrow><mi>d</mi></mrow>","F, a":"<mrow><mi>F</mi><mo>,</mo><mi>a</mi></mrow>","v₀":"<mrow><msub><mi>v</mi><mn>0</mn></msub></mrow>","vₓ":"<mrow><msub><mi>v</mi><mi>x</mi></msub></mrow>","vᵧ":"<mrow><msub><mi>v</mi><mi>y</mi></msub></mrow>","v":"<mrow><mi>v</mi></mrow>","α":"<mrow><mi>α</mi></mrow>","A":"<mrow><mi>A</mi></mrow>","2A":"<mrow><mn>2</mn><mi>A</mi></mrow>","r":"<mrow><mi>r</mi></mrow>","B":"<mrow><mi>B</mi></mrow>","I ut ur bilden":"<mrow><mi>I</mi><mspace width=\".2em\"/><mtext>ut ur bilden</mtext></mrow>","P":"<mrow><mi>P</mi></mrow>","B ut ur bilden":"<mrow><mi>B</mi><mspace width=\".2em\"/><mtext>ut ur bilden</mtext></mrow>","L":"<mrow><mi>L</mi></mrow>","×":"<mrow><mo>×</mo></mrow>","B in i bilden":"<mrow><mi>B</mi><mspace width=\".2em\"/><mtext>in i bilden</mtext></mrow>","I":"<mrow><mi>I</mi></mrow>","i":"<mrow><mi>i</mi></mrow>","Bₕ":"<mrow><msub><mi>B</mi><mi>h</mi></msub></mrow>","Bᵥ":"<mrow><msub><mi>B</mi><mi>v</mi></msub></mrow>","Bₛₚ":"<mrow><msub><mi>B</mi><mi mathvariant=\"normal\">sp</mi></msub></mrow>","Bres":"<mrow><msub><mi>B</mi><mi mathvariant=\"normal\">res</mi></msub></mrow>","Fₑ":"<mrow><msub><mi>F</mi><mi>e</mi></msub></mrow>","Fₘ":"<mrow><msub><mi>F</mi><mi>m</mi></msub></mrow>","B⊥ längs n":"<mrow><msub><mi>B</mi><mo>⊥</mo></msub><mspace width=\".2em\"/><mtext>längs</mtext><mspace width=\".2em\"/><mi>n</mi></mrow>","θ":"<mrow><mi>θ</mi></mrow>","Yta A":"<mrow><mtext>Yta</mtext><mspace width=\".2em\"/><mi>A</mi></mrow>","ΔA":"<mrow><mo>Δ</mo><mi>A</mi></mrow>","vΔt":"<mrow><mi>v</mi><mo>Δ</mo><mi>t</mi></mrow>","Bᵢₙd":"<mrow><msub><mi>B</mi><mi mathvariant=\"normal\">ind</mi></msub></mrow>","Φ":"<mrow><mi>Φ</mi></mrow>","t":"<mrow><mi>t</mi></mrow>","ε negativ":"<mrow><mi>ε</mi><mspace width=\".2em\"/><mtext>negativ</mtext></mrow>","ε = 0":"<mrow><mi>ε</mi><mo>=</mo><mn>0</mn></mrow>","ε positiv":"<mrow><mi>ε</mi><mspace width=\".2em\"/><mtext>positiv</mtext></mrow>","λ":"<mrow><mi>λ</mi></mrow>","2r":"<mrow><mn>2</mn><mi>r</mi></mrow>","4A":"<mrow><mn>4</mn><mi>A</mi></mrow>","Samma effekt P genom båda sfärerna":"<mrow><mtext>Samma effekt</mtext><mspace width=\".2em\"/><mi>P</mi><mspace width=\".2em\"/><mtext>genom båda sfärerna</mtext></mrow>","C":"<mrow><mi>C</mi></mrow>","αₖ":"<mrow><msub><mi>α</mi><mi>k</mi></msub></mrow>","Δs":"<mrow><mo>Δ</mo><mi>s</mi></mrow>","xₖ":"<mrow><msub><mi>x</mi><mi>k</mi></msub></mrow>","d/2":"<mrow><mfrac><mrow><mi>d</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow>","λ/2":"<mrow><mfrac><mrow><mi>λ</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow>","2y":"<mrow><mn>2</mn><mi>y</mi></mrow>","y":"<mrow><mi>y</mi></mrow>","b":"<mrow><mi>b</mi></mrow>","n₁":"<mrow><msub><mi>n</mi><mn>1</mn></msub></mrow>","n₂":"<mrow><msub><mi>n</mi><mn>2</mn></msub></mrow>","n₁ > n₂":"<mrow><msub><mi>n</mi><mn>1</mn></msub><mo>&gt;</mo><msub><mi>n</mi><mn>2</mn></msub></mrow>","i_g":"<mrow><msub><mi>i</mi><mi>g</mi></msub></mrow>","b = 90°":"<mrow><mi>b</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow>","foton hf":"<mrow><mtext>foton</mtext><mspace width=\".2em\"/><mi>h</mi><mi>f</mi></mrow>","Wᵤ":"<mrow><msub><mi>W</mi><mi>u</mi></msub></mrow>","Wₖ":"<mrow><msub><mi>W</mi><mi>k</mi></msub></mrow>","Wₖ,max":"<mrow><msub><mi>W</mi><mrow><mi>k</mi><mo>,</mo><mi mathvariant=\"normal\">max</mi></mrow></msub></mrow>","f":"<mrow><mi>f</mi></mrow>","Δf":"<mrow><mo>Δ</mo><mi>f</mi></mrow>","ΔWₖ":"<mrow><mo>Δ</mo><msub><mi>W</mi><mi>k</mi></msub></mrow>","f₀,₁":"<mrow><msub><mi>f</mi><mrow><mn>0</mn><mo>,</mo><mn>1</mn></mrow></msub></mrow>","f₀,₂":"<mrow><msub><mi>f</mi><mrow><mn>0</mn><mo>,</mo><mn>2</mn></mrow></msub></mrow>","D":"<mrow><mi>D</mi></mrow>","v₁Δt":"<mrow><msub><mi>v</mi><mn>1</mn></msub><mo>Δ</mo><mi>t</mi></mrow>","v₂Δt":"<mrow><msub><mi>v</mi><mn>2</mn></msub><mo>Δ</mo><mi>t</mi></mrow>","AB":"<mrow><mi>A</mi><mi>B</mi></mrow>","y₁":"<mrow><msub><mi>y</mi><mn>1</mn></msub></mrow>","y₂":"<mrow><msub><mi>y</mi><mn>2</mn></msub></mrow>","S₁":"<mrow><msub><mi>S</mi><mn>1</mn></msub></mrow>","S₂":"<mrow><msub><mi>S</mi><mn>2</mn></msub></mrow>","s₁":"<mrow><msub><mi>s</mi><mn>1</mn></msub></mrow>","s₂":"<mrow><msub><mi>s</mi><mn>2</mn></msub></mrow>"};
const views=new WeakMap();let scheduled=false;
function refresh(){
 scheduled=false;
 for(const t of document.querySelectorAll('svg text')){
  const raw=t.textContent.trim();
  if(!Object.hasOwn(labels,raw)||views.has(t))continue;
  if(!t.getClientRects().length||!t.getBoundingClientRect().width)continue;
  // NP copies may carry a previously rendered overlay; rebuild it from the copied original.
  if(t.hasAttribute('data-del22e-svg-original')){
   if(t.nextElementSibling?.hasAttribute('data-del22e-svg-label'))t.nextElementSibling.remove();
   const prior=t.getAttribute('data-del22e-prior-aria');
   if(prior===null)t.removeAttribute('aria-hidden');else t.setAttribute('aria-hidden',prior);
   t.removeAttribute('data-del22e-svg-original');t.removeAttribute('data-del22e-prior-aria');
  }
  let b;try{b=t.getBBox()}catch(_){continue}if(!b.width||!b.height)continue;
  const svg=t.ownerSVGElement,v=svg.viewBox.baseVal,c=getComputedStyle(t),font=parseFloat(c.fontSize)||12,anchor=t.getAttribute('text-anchor')||c.textAnchor||'start';
  // WebKit needs additional room for the delta-frequency glyphs in the photoelectric graph.
  const extra=raw==='Δf'?font*2:raw.length>8?font*2:Math.max(6,font*.65);
  const w=Math.min(v.width||Infinity,Math.max(b.width+extra,font*1.1)),h=Math.min(v.height||Infinity,Math.max(b.height+3,font*(raw.includes('/')?1.95:raw==='Δf'?1.9:1.55)));
  let x=anchor==='middle'?b.x+(b.width-w)/2:anchor==='end'?b.x+b.width-w:b.x,y=b.y+(b.height-h)/2;
  // Photoelectric graph: retain all original geometry, separate labels from the blue line.
  if(raw==='Δf' && t.getAttribute('x')==='151' && t.getAttribute('y')==='153')x-=9;
  if(raw==='ΔWₖ' && t.getAttribute('x')==='202' && t.getAttribute('y')==='109'){x+=35;y-=5;}
  if(v.width){x=Math.max(v.x,Math.min(x,v.x+v.width-w));y=Math.max(v.y,Math.min(y,v.y+v.height-h))}
  const fo=document.createElementNS(SVG,'foreignObject');fo.setAttribute('data-del22e-svg-label',raw);
  for(const [k,val] of Object.entries({x,y,width:w,height:h}))fo.setAttribute(k,String(val));
  fo.setAttribute('pointer-events','none');
  const box=document.createElementNS(HTML,'div');box.style.cssText='height:100%;width:100%;display:flex;align-items:center;justify-content:'+(anchor==='middle'?'center':anchor==='end'?'flex-end':'flex-start')+';white-space:nowrap;overflow:visible;color:'+c.fill+';font-size:'+font+'px;font-weight:'+c.fontWeight+';pointer-events:none';
  const template=document.createElement('template');template.innerHTML='<math xmlns="'+NS+'" display="inline"><mrow>'+labels[raw]+'</mrow></math>';
  const math=template.content.firstElementChild;if(!math||math.namespaceURI!==NS)continue;
  math.setAttribute('aria-label',raw);math.style.cssText='display:inline-block;font-size:'+font+'px;margin:0;line-height:1;max-width:none;white-space:nowrap;flex:none';
  box.append(math);fo.append(box);t.after(fo);
  const fr=fo.getBoundingClientRect(),mr=math.getBoundingClientRect();
  if(fr.width<=0||mr.width<=0||mr.height<=0){fo.remove();continue}
  const scale=Math.min(1,(fr.width-1)/mr.width,(fr.height-1)/mr.height);
  if(scale<1&&scale>=.78)math.style.fontSize=font*scale+'px';
  if(scale<.78){fo.remove();continue}
  if(t.hasAttribute('aria-hidden'))t.setAttribute('data-del22e-prior-aria',t.getAttribute('aria-hidden'));
  t.setAttribute('data-del22e-svg-original','');t.setAttribute('aria-hidden','true');views.set(t,fo);
 }
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
document.addEventListener('toggle',schedule,true);window.addEventListener('resize',schedule);schedule();
})();
