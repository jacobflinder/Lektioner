(()=> {
  const root=document.querySelector('[data-model="brytningslagen"]');
  if(!root)return;
  const deg=Math.PI/180, critical=Math.asin(2/3)/deg, fmt=x=>x.toFixed(2).replace('.',',');
  const indexLabel=(name,n,i,x,y)=>'<text x="'+x+'" y="'+y+'" fill="white" font-size="20">'+name+'</text><foreignObject x="'+(x+82)+'" y="'+(y-22)+'" width="155" height="38"><div xmlns="http://www.w3.org/1999/xhtml" style="font:20px system-ui;color:white"><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>n</mi><mn>'+i+'</mn></msub><mo>=</mo><mn>'+fmt(n)+'</mn></math></div></foreignObject>';
  const angle=x=>'<math><mn>'+fmt(x).replace(/,00$/,'')+'</mn><mo>°</mo></math>';
  let reversed=false, exact=false, revealed=false;
  root.innerHTML='<div class="spaced"><p class="question">Förutsäg strålens riktning innan du ändrar infallsvinkeln.</p><div class="row"><label><input type="checkbox" class="reverse"> Vänd övergången</label><label><input type="checkbox" class="critical" disabled> Visa gränsläget exakt</label></div><label><span>Infallsvinkel <math><mi>i</mi></math>: <output></output></span><input type="range" min="0" max="65" step="1" value="35"></label><div class="picture"></div><button class="model-answer" aria-expanded="false">Visa återkoppling</button><div class="card reveal model-result" aria-live="polite"></div><button class="model-reset">Återställ</button></div>';
  const input=root.querySelector('input[type=range]'),rev=root.querySelector('.reverse'),crit=root.querySelector('.critical'),out=root.querySelector('output'),picture=root.querySelector('.picture'),result=root.querySelector('.model-result'),answer=root.querySelector('.model-answer');
  // Clip ray endpoints to a common drawing frame; angles always measured against normal.
  function point(a,vertical,dir){const t=a*deg,dx=Math.sin(t)*dir,dy=Math.cos(t)*vertical,len=Math.min(275/Math.max(Math.abs(dx),1e-12),100/Math.max(Math.abs(dy),1e-12));return [400+dx*len,130+dy*len];}
  function line(p,q,style='stroke="#ffd087" stroke-width="4"'){return '<path d="M'+p.join(' ')+'L'+q.join(' ')+'" '+style+' fill="none" marker-end="url(#ray-arrow)"/>';}
  function arc(a,down,r,label){if(a===0)return '';const t=a*deg,x=400+(down?1:-1)*r*Math.sin(t),y=130+(down?1:-1)*r*Math.cos(t),lx=400+(down?1:-1)*(r+18)*Math.sin(t/2),ly=130+(down?1:-1)*(r+18)*Math.cos(t/2);return '<path d="M400 '+(130+(down?1:-1)*r)+' A'+r+' '+r+' 0 0 0 '+x+' '+y+'" stroke="#8be5e8" fill="none" stroke-width="2"/><text x="'+lx+'" y="'+ly+'" fill="white" text-anchor="middle" font-size="18">'+label+'</text>';}
  function draw(){
    const i=exact?critical:Number(input.value),n1=reversed?1.5:1,n2=reversed?1:1.5,ratio=n1/n2*Math.sin(i*deg),tir=ratio>1+1e-12,b=tir?null:Math.asin(Math.min(1,ratio))/deg;
    out.innerHTML=angle(i);
    const center=[400,130], incident=point(i,-1,-1), reflected=point(i,-1,1);
    const refraction=tir?'':line(center,point(b,1,1));
    picture.innerHTML='<svg class="stage" viewBox="0 0 800 260" role="img" aria-label="'+(tir?'Totalreflektion': 'Infallande och bruten stråle med vinklar från normalen')+'"><defs><marker id="ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10Z" fill="#ffd087"/></marker></defs><rect x="0" y="130" width="800" height="130" fill="#163a50"/><path d="M25 130H775" stroke="#a9c2d6" stroke-width="2"/><path d="M400 12V248" stroke="#bce9ee" stroke-dasharray="6 5"/>'+indexLabel(reversed?'Glas':'Luft',n1,1,20,28)+indexLabel(reversed?'Luft':'Glas',n2,2,20,238)+'<text x="410" y="30" fill="white" font-size="20">normal</text>'+line(incident,center)+refraction+(tir?line(center,reflected):'')+arc(i,false,32,'i')+(tir?'':arc(b,true,32,'b'))+'</svg>';
    result.innerHTML=tir?'Totalreflektion. Ingen utgående bruten stråle. Reflektionsvinkeln är '+angle(i)+'.':'<math><msub><mi>n</mi><mn>1</mn></msub><mi>sin</mi><mi>i</mi><mo>=</mo><msub><mi>n</mi><mn>2</mn></msub><mi>sin</mi><mi>b</mi></math>. Brytningsvinkeln är '+angle(b)+'. '+(i===0?'Vid vinkelrätt infall ändras inte riktningen.':exact?'Gränsläget: strålen går längs gränsytan.':reversed?'Strålen bryts från normalen.':'Strålen bryts mot normalen.');
    root.dataset.state=tir?'totalreflektion':exact?'granslage':'brytning';
  }
  input.addEventListener('input',()=>{exact=false;crit.checked=false;draw()});
  rev.addEventListener('change',()=>{reversed=rev.checked;exact=false;crit.checked=false;crit.disabled=!reversed;draw()});
  crit.addEventListener('change',()=>{exact=crit.checked;if(exact)input.value=Math.round(critical);draw()});
  answer.addEventListener('click',()=>{revealed=!revealed;result.classList.toggle('show',revealed);answer.setAttribute('aria-expanded',String(revealed));answer.textContent=revealed?'Dölj återkoppling':'Visa återkoppling'});
  root.querySelector('.model-reset').addEventListener('click',()=>{reversed=exact=revealed=false;rev.checked=crit.checked=false;crit.disabled=true;input.value=35;result.classList.remove('show');answer.setAttribute('aria-expanded','false');answer.textContent='Visa återkoppling';draw()});
  draw();
})();
