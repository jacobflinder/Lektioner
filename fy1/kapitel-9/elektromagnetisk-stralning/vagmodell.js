(()=>{'use strict';const root=document.querySelector('.em-wave-model');if(!root)return;
const g=id=>root.querySelector('#'+id),input=g('em-lambda'),btn=g('em-values'),out=g('em-numeric');
const c=299792458,h=6.62607015e-34,e=1.602176634e-19;
function draw(reveal=false){const nm=Number(input.value),f=c/(nm*1e-9),E=h*f/e,period=310*nm/1200;
g('em-lambda-label').innerHTML="<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>VALUE</mn><mtext> nm</mtext></mrow></math>".replace('VALUE',String(nm));
g('em-wave-path').setAttribute('d',Array.from({length:241},(_,i)=>(i?'L':'M')+(25+310*i/240)+' '+(67-26*Math.sin(2*Math.PI*1200*i/240/nm))).join(' '));
g('em-wavelength').setAttribute('d','M25 99V108 M25 104H'+(25+period)+' M'+(25+period)+' 99V108');g('em-wavelength-label').setAttribute('x',25+period/2-20);
g('em-frequency-bar').setAttribute('width',310*f/1e15);g('em-energy-bar').setAttribute('width',310*E/5);
out.hidden=!reveal;out.innerHTML=reveal?"<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>f</mi><mo>≈</mo><mn>FVALUE</mn><mtext> THz</mtext></mrow></math> · <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>E</mi><mo>≈</mo><mn>EVALUE</mn><mtext> eV</mtext></mrow></math>".replace('FVALUE',(f/1e12).toLocaleString('sv-SE',{maximumFractionDigits:0})).replace('EVALUE',E.toLocaleString('sv-SE',{minimumFractionDigits:2,maximumFractionDigits:2})):'';
btn.setAttribute('aria-expanded',String(reveal));btn.textContent=reveal?'Dölj beräknade värden':'Visa beräknade värden';}
input.addEventListener('input',()=>draw(false));btn.addEventListener('click',()=>draw(out.hidden));root.closest('.slide').addEventListener('lesson:reset',()=>{input.value=600;draw(false)});draw();
})();
(()=>{'use strict';const quiz=document.querySelector('#bild-10 .quiz');if(!quiz)return;
const prompt=quiz.querySelector(':scope > b'),opts=quiz.querySelectorAll('button[data-choice]'),feedback=quiz.querySelector('.feedback');
prompt.innerHTML="Beslut före beräkningen: Vilket uttryck ger arean när diametern är <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>4</mn><mtext> μm</mtext></mrow></math>?";
opts[0].innerHTML="<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>π</mi><mo>·</mo><msup><mrow><mo>(</mo><mn>4</mn><mtext> μm</mtext><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></math>";opts[1].innerHTML="<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>π</mi><mo>·</mo><msup><mrow><mo>(</mo><mn>2</mn><mtext> μm</mtext><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></math>";
const plain='Radien är 2 μm = 2 · 10⁻⁶ m. Därför är S = πr² = 1,26 · 10⁻¹¹ m².';
const semantic="Radien är <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>2</mn><mtext> μm</mtext><mo>=</mo><mn>2</mn><mo>·</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mtext> m</mtext></mrow></math>. Därför är <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>S</mi><mo>=</mo><mi>π</mi><msup><mi>r</mi><mrow><mn>2</mn></mrow></msup><mo>=</mo><mn>1,26</mn><mo>·</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>11</mn></mrow></msup><msup><mtext>m</mtext><mrow><mn>2</mn></mrow></msup></mrow></math>.";
function render(){const t=feedback.textContent;if(t.endsWith(plain)){const prefix=t.slice(0,-plain.length);feedback.textContent=prefix;feedback.insertAdjacentHTML('beforeend',semantic)}}
new MutationObserver(render).observe(feedback,{childList:true,subtree:true,characterData:true});render();
const h=document.querySelector('#bild-8 .page-title');if(h)h.innerHTML="Genomarbetat exempel: <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>650</mn><mtext> nm</mtext></mrow></math>";
})();
