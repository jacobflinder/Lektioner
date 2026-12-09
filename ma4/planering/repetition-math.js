'use strict';
// Only the seven explicitly reviewed exceptions override the established renderer.
(()=>{const explicit={"v = arctan(b/a) + n · 180°":"<mi>v</mi><mo>=</mo><mi mathvariant=\"normal\">arctan</mi><mo>(</mo><mfrac><mi>b</mi><mi>a</mi></mfrac><mo>)</mo><mo>+</mo><mi>n</mi><mo>·</mo><mn>180</mn><mo>°</mo>","arg(w) + v₂ = v₁":"<mi mathvariant=\"normal\">arg</mi><mo>(</mo><mi>w</mi><mo>)</mo><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>=</mo><msub><mi>v</mi><mn>1</mn></msub>","f′(x)=4x³−28x+24":"<msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>4</mn><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>28</mn><mi>x</mi><mo>+</mo><mn>24</mn>","f′(1)=0":"<msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>0</mn>","f′(x)=4(x−1)(x²+x−6)":"<msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>4</mn><mo>(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo>)</mo><mo>(</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>x</mi><mo>−</mo><mn>6</mn><mo>)</mo>","Q′(t)=12t−3t²":"<msup><mi>Q</mi><mo>′</mo></msup><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mn>12</mn><mi>t</mi><mo>−</mo><mn>3</mn><msup><mi>t</mi><mn>2</mn></msup>","Q″(t)=12−6t":"<msup><mi>Q</mi><mo>″</mo></msup><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mn>12</mn><mo>−</mo><mn>6</mn><mi>t</mi>"};
for(const el of document.querySelectorAll('[data-rep-formula]')){
 const raw=el.dataset.repFormula;
 if(Object.hasOwn(explicit,raw)){
  const template=document.createElement('template');template.innerHTML='<math display="block"><mrow>'+explicit[raw]+'</mrow></math>';
  const math=template.content.firstElementChild;math.setAttribute('aria-label',raw);el.replaceChildren(math);el.dataset.mathPresentation='true';
 }else window.Ma4Math.setFormula(el,raw,'block');
}
})();
