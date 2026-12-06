(()=>{
 const descriptions={
  'brytningslagen':['Förutsäg: när infallsvinkeln ökar, vad händer med brytningsvinkeln i glas?','Infallsvinkel i','0','65','35','°'],
  'temperaturstralning':['Förutsäg: var hamnar våglängden vid kurvans maximum när <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>T</mi></mrow></math> ökar?','Temperatur <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>T</mi></mrow></math>','3000','7000','4500',' K'],
  'fotoelektrisk-effekt':['Förutsäg: vid vilken våglängd slutar elektroner lämna modellmetallen?','Våglängd λ','300','750','650',' nm'],
  'compton-parbildning-annihilation':['Förutsäg: när spridningsvinkeln ökar, vad händer med den spridda fotonens energi?','Spridningsvinkel','30','150','80','°'],
  'rontgen':['Förutsäg: hur ändras kortaste våglängden när spänningen ökar?','Spänning U','20','100','33',' kV'],
  'partiklars-vagegenskaper':['Förutsäg: hur ändras elektronens de Broglie-våglängd när hastigheten ökar?','Elektronens fart','1','10','3',' · 10⁶ m/s'],
  'atomens-elektronstruktur':['Förutsäg: vilken foton får du när väte går från n till n = 2?','Övre nivå n','3','6','3',''],
  'kvanttal-pauliprincipen':['Förutsäg: hur många elektroner ryms i samma orbital?','Försök lägga in elektroner','0','3','1','']};
 const ns='http://www.w3.org/2000/svg';const svg=(body)=>`<svg class="stage" viewBox="0 0 800 260" role="img" aria-label="Reglerbar schematisk fysikmodell">${body}</svg>`;
 const fmt=n=>n.toFixed(2).replace('.',',');
 // Native, explicitly authored MathML for the temperature model. Other models remain unchanged pending their own review.
 const tempMath=body=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow>'+body+'</mrow></math>';
 const tempQuantity=(n,u)=>tempMath('<mn>'+n+'</mn><mspace width="0.22em"/><mi mathvariant="normal">'+u+'</mi>');
 for(const root of document.querySelectorAll('.model')){
  const type=root.dataset.model,d=descriptions[type];if(!d)continue;
  root.innerHTML=`<div class="spaced"><p class="question">${d[0]}</p><label class="controls"><span>${d[1]}:</span> <output></output><input type="range" min="${d[2]}" max="${d[3]}" value="${d[4]}" step="1"></label><div class="picture"></div><button class="model-answer" aria-expanded="false">Visa återkoppling</button><p class="card reveal model-result" aria-live="polite"></p></div>`;
  const input=root.querySelector('input'),out=root.querySelector('output'),picture=root.querySelector('.picture'),result=root.querySelector('.model-result'),button=root.querySelector('button');let revealed=false;
  function draw(){const v=+input.value;if(type==='temperaturstralning')out.innerHTML=tempQuantity(v,'K');else out.textContent=v+d[5];let body='',answer='';
   if(type==='brytningslagen'){
    const b=Math.asin(Math.sin(v*Math.PI/180)/1.50)*180/Math.PI,x=400-115*Math.tan(v*Math.PI/180),z=400+115*Math.tan(b*Math.PI/180);
    body=`<path d="M45 130H755M400 15V245" stroke="#8da9c0" stroke-width="2"/><path d="M${x} 15L400 130L${z} 245" fill="none" stroke="#ffd184" stroke-width="4"/><text x="80" y="60" fill="white">luft n₁ = 1,00</text><text x="80" y="210" fill="white">glas n₂ = 1,50</text><text x="415" y="58" fill="white">normal</text>`;
    answer=`n₁ sin i = n₂ sin b. För i = ${v}° är b ≈ ${fmt(b)}°. ${v===0?'Vid vinkelrätt infall ändras inte riktningen.':'Strålen bryts mot normalen (b &lt; i).'}`;
   }else if(type==='temperaturstralning'){
    const peak=2.898e6/v,x=80+(peak-350)/650*630;
    const h=6.62607015e-34,c=299792458,k=1.380649e-23;
    const B=nm=>{let m=nm*1e-9;return 1/(Math.pow(m,5)*Math.expm1(h*c/(m*k*v)))};
    const max=B(peak),pts=[];for(let nm=350;nm<=1000;nm+=5)pts.push(`${80+(nm-350)/650*630},${190-143*B(nm)/max}`);
    body=`<path d="M80 190H720" stroke="#a5bad0" stroke-width="2"/><polyline points="${pts.join(' ')}" fill="none" stroke="#9be6ec" stroke-width="4"/><path d="M${x} 35V190" stroke="#ffd184" stroke-width="3" stroke-dasharray="7 7"/><foreignObject x="80" y="210" width="120" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="color:white;font:28px system-ui;line-height:1.25"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>350</mn><mspace width="0.22em"/><mi mathvariant="normal">nm</mi></mrow></math></div></foreignObject><foreignObject x="610" y="210" width="140" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="color:white;font:28px system-ui;line-height:1.25"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1000</mn><mspace width="0.22em"/><mi mathvariant="normal">nm</mi></mrow></math></div></foreignObject><foreignObject x="${Math.min(x+15,580)}" y="46" width="120" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#ffda92;font:28px system-ui;line-height:1.25"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>λ</mi><mi mathvariant="normal">max</mi></msub></mrow></math></div></foreignObject><text x="90" y="28" fill="white">normaliserad profil</text>`;
    answer=`Wiens lag: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>λ</mi><mi mathvariant="normal">max</mi></msub><mi>T</mi><mo>=</mo><mn>2,898</mn><mo>·</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup><mspace width="0.22em"/><mi mathvariant="normal">m</mi><mo>·</mo><mi mathvariant="normal">K</mi></mrow></math>. Vid ${tempQuantity(v,'K')} är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>λ</mi><mi mathvariant="normal">max</mi></msub><mo>≈</mo><mn>${Math.round(peak)}</mn><mspace width="0.22em"/><mi mathvariant="normal">nm</mi></mrow></math>. Varmare ger kortare <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>λ</mi><mi mathvariant="normal">max</mi></msub></mrow></math>.`;
   }else if(type==='fotoelektrisk-effekt'){
    const energy=1240/v,kin=Math.max(0,energy-2),emit=energy>=2;
    body=`<path d="M360 75V195" stroke="#95dfe5" stroke-width="13"/><path d="M80 130H330" stroke="#ffd184" stroke-width="4"/><text x="85" y="92" fill="white">foton</text><text x="350" y="226" fill="white">modellmetall, Wᵤ = 2,0 eV</text>${emit?'<circle cx="555" cy="130" r="10" fill="#91e7ee"/><text x="530" y="92" fill="white">e⁻</text>':''}`;
    answer=emit?`Wᵢₙ = hc/λ ≈ ${fmt(energy)} eV. Wₖ,max = Wᵢₙ − Wᵤ ≈ ${fmt(kin)} eV: elektroner kan lämna metallen.`:`Wᵢₙ ≈ ${fmt(energy)} eV &lt; Wᵤ = 2,0 eV: ingen fotoemission. Tröskelvåglängden i denna idealiserade modell är 620 nm.`;
   }else if(type==='compton-parbildning-annihilation'){
    const rad=v*Math.PI/180,q=1/(2-Math.cos(rad)),scale=150,ox=390,oy=130;
    const px=scale*q*Math.cos(rad),py=scale*q*Math.sin(rad),x=ox+px,y=oy-py,ex=ox+scale-px,ey=oy+py;
    body=`<defs><marker id="cp-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffd184"/></marker><marker id="ce-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#8fe0ea"/></marker></defs><path data-vector="incoming" d="M240 130H390" stroke="#ffd184" stroke-width="4" marker-end="url(#cp-arrow)"/><circle cx="390" cy="130" r="7" fill="#8fe0ea"/><path data-vector="photon" d="M390 130L${x} ${y}" stroke="#ffd184" stroke-width="4" marker-end="url(#cp-arrow)"/><path data-vector="electron" d="M390 130L${ex} ${ey}" stroke="#8fe0ea" stroke-width="4" marker-end="url(#ce-arrow)"/><text x="75" y="100" fill="white">foton före: 511 keV</text><text x="410" y="25" fill="#ffd184">spridd foton</text><text x="590" y="235" fill="#8fe0ea">elektron</text><text x="45" y="250" fill="white">Pilarnas längd visar rörelsemängdens belopp.</text>`;
    answer=`Den spridda fotonen har energi ≈ ${Math.round(511*q)} keV. Den har överfört energi och rörelsemängd till elektronen: f₂ &lt; f₁ och λ₂ &gt; λ₁. De utgående rörelsemängdsvektorerna summeras till den inkommande.`;
   }else if(type==='rontgen'){
    const lam=1.23984/v;
    body=`<path d="M80 135H400" stroke="#94dce7" stroke-width="4"/><path d="M410 45V220" stroke="#ffe0a2" stroke-width="14"/><path d="M430 130L650 60M430 130L650 190" stroke="#ffd184" stroke-width="3"/><text x="90" y="105" fill="white">e⁻, eU</text><text x="385" y="35" fill="white">anod</text><text x="580" y="235" fill="white">fotoner</text>`;
    answer=`eU = hc/λₘᵢₙ. Vid ${v} kV är λₘᵢₙ ≈ ${lam.toPrecision(3).replace('.',',')} nm. Högre U ger kortare gränsvåglängd.`;
   }else if(type==='partiklars-vagegenskaper'){
    const lam=6.62607015e-34/(9.1093837e-31*v*1e6)*1e9,period=190*lam/.727389,points=[];
    for(let x=45;x<=750;x+=1)points.push(`${x},${130-48*Math.sin((x-45)*2*Math.PI/period)}`);
    body=`<polyline data-period="${period}" points="${points.join(' ')}" fill="none" stroke="#9be6ec" stroke-width="3"/><text x="55" y="220" fill="white">våglängd vid samma längdskala</text>`;
    answer=`p = mv och λ = h/p = h/(mv). Vid ${v} · 10⁶ m/s är λ ≈ ${fmt(lam)} nm (icke-relativistiskt).`;
   }else if(type==='atomens-elektronstruktur'){
    const delta=13.6*(1/4-1/(v*v)),lam=1239.841984/delta,upper=195-45*delta;
    body=`<path d="M140 195H650M140 ${upper}H650" stroke="#91dce7" stroke-width="3"/><path data-gap="${delta}" d="M450 ${upper+3}V190M443 180l7 10 7-10" fill="none" stroke="#ffd184" stroke-width="4"/><text x="160" y="${upper-10}" fill="white">n = ${v}</text><text x="160" y="185" fill="white">n = 2</text><text x="470" y="${(195+upper)/2}" fill="white">foton ut</text>`;
    answer=`Eₙ = −13,6 eV/n². ΔE = E${v} − E₂ ≈ ${fmt(delta)} eV och λ = hc/ΔE ≈ ${Math.round(lam)} nm.`;
   }else if(type==='kvanttal-pauliprincipen'){
    body=`<rect x="300" y="55" width="200" height="155" fill="none" stroke="#9ce4ed" stroke-width="4"/><text x="345" y="155" fill="white" font-size="70">${v>=1?'↑':''}${v>=2?'↓':''}</text><text x="345" y="245" fill="white">en orbital</text>`;
    answer=v===3?'En tredje elektron får inte samma orbital: de två möjliga spinnvärdena är upptagna.':`${v} elektron${v===1?'':'er'} visade. Högst två i samma orbital, med olika spinn; två elektroner får inte samma fyra kvanttal.`;
   }
   picture.innerHTML=svg(body);if(revealed)result.innerHTML=answer;
  }
  input.addEventListener('input',draw);button.onclick=()=>{revealed=!revealed;result.classList.toggle('show',revealed);button.setAttribute('aria-expanded',String(revealed));button.textContent=revealed?'Dölj återkoppling':'Visa återkoppling';draw()};draw();
 }
})();
