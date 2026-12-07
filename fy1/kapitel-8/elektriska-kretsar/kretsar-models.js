/* 8.2 Elektriska kretsar. Endast denna lektion; övriga Fy1 påverkas inte.
 * Illustrationer bygger på ett och samma fysiska tillstånd, ingen insamling av elevdata.
 * Modeller: idealt DC-batteri, ohmsk resistor med konstant temperatur och tråd av koppar.
 */
(()=>{'use strict';
const {convertMarkup,physical,M:EM,quantityNodes,V,O,N:EN,U,Q,sub:ES,frac,pow,modelProse,controlLabel}=window.Fy1ElectricMath;
 const previous=window.Fy1Models?.attach;
 const e=1.602176634e-19;
 const fmt=(x,n=2)=>Number(x).toLocaleString('sv-SE',{minimumFractionDigits:n,maximumFractionDigits:n});
 const sci=(x,d=2)=>{
   if(!Number.isFinite(x)||x===0)return '0';
   const exp=Math.floor(Math.log10(Math.abs(x))),base=x/10**exp;
   const sup=String(exp).replace(/-/g,'−').replace(/[0123456789]/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]);
   return `${fmt(base,d)} · 10${sup}`;
 };
 const munit=(u)=>'<mspace width="0.18em"/><mtext>'+u+'</mtext>';
 const mathrow=(x)=>'<div class="circuit-model-math-row"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+x+'</math></div>';
 const number=(x,precision=2)=>'<mn>'+fmt(x,precision)+'</mn>';
 const sigma=(x)=>{
   if(!x)return '<mn>0</mn>';
   const n=Math.floor(Math.log10(Math.abs(x)));
   const c=fmt(x/10**n,2),power=n<0?'<mrow><mo>−</mo><mn>'+Math.abs(n)+'</mn></mrow>':'<mn>'+n+'</mn>';
   return '<mn>'+c+'</mn><mo>·</mo><msup><mn>10</mn>'+power+'</msup>';
 };
 const meter=(x,y,w,value,max,color,label,unit)=>{
   const width=w*Math.max(0,Math.min(1,value/max));
   return txt(x-10,y+15,label,16,'#315b6b','end')+
     '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="20" rx="4" fill="#dfeaed"/>'+
     '<rect class="circuit-meter" data-metric="'+label+'" x="'+x+'" y="'+y+'" width="'+width.toFixed(6)+'" height="20" rx="4" fill="'+color+'"/>'+
     txt(x,y+40,'0',12,'#466b76','start')+txt(x+w,y+40,fmt(max,0)+' '+unit,12,'#466b76','end');
 };
 const svg=(inner,label,w=590,h=370)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"><title>${label}</title>${convertMarkup(inner,w,h)}</svg>`;
 const txt=(x,y,s,size=17,color='#254e5b',anchor='middle',weight=610)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui" font-size="${size}" font-weight="${weight}" fill="${color}">${s}</text>`;
 const arrow=(x1,y1,x2,y2,color='#0b7e95')=>{
  const ang=Math.atan2(y2-y1,x2-x1),d=11,w=6;
  const a=[x2-d*Math.cos(ang)+w*Math.sin(ang),y2-d*Math.sin(ang)-w*Math.cos(ang)];
  const b=[x2-d*Math.cos(ang)-w*Math.sin(ang),y2-d*Math.sin(ang)+w*Math.cos(ang)];
  return `<path d="M${x1} ${y1}L${x2} ${y2} M${a[0]} ${a[1]}L${x2} ${y2}L${b[0]} ${b[1]}" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none" stroke-linejoin="round"/>`;
 };
 function mount(root,controls,paint,opts={}){
  const state=Object.fromEntries(controls.map(x=>[x.key,x.value])); const initial={...state};
  let shown=false,exploring=false;root.classList.add('kretsar-model');
  root.innerHTML=`<div class="drawing" aria-live="off"></div><div class="model-controls"></div><div class="model-hint">${opts.hint||'Förutsäg först. Ändra en storhet åt gången.'}</div><div class="model-result" aria-live="polite"></div><div class="model-button"><button type="button" class="primary reveal-model">Visa resultat</button> <button type="button" class="reset-model">Återställ förutsägelsen</button></div><p class="figcap"></p>`;
  const nodes={};const controlsRoot=root.querySelector('.model-controls');
  for(const c of controls){const wrap=document.createElement('div');wrap.className='control';const lab=document.createElement('label');
   const inp=document.createElement('input');inp.type='range';inp.id=`k8-${c.key}`;inp.min=c.min;inp.max=c.max;inp.step=c.step;inp.value=c.value;
   lab.htmlFor=inp.id;const name=document.createElement('span');name.innerHTML=controlLabel(c.label)+' ';lab.append(name);const val=document.createElement('b');lab.append(val);wrap.append(lab,inp);controlsRoot.append(wrap);
   inp.addEventListener('input',()=>{state[c.key]=Number(inp.value);exploring=true;render()});nodes[c.key]={inp,val,c};
  }
  if(opts.extra){const el=document.createElement('div');el.className='case-buttons';el.innerHTML=opts.extra.markup;controlsRoot.before(el);
   el.addEventListener('click',ev=>{const b=ev.target.closest('button[data-case]');if(!b)return;const v=opts.extra.cases[b.dataset.case];if(!v)return;Object.assign(state,v);exploring=true;for(const [k,obj] of Object.entries(nodes))obj.inp.value=state[k];render()});
  }
  const show=root.querySelector('.reveal-model');
  const result=root.querySelector('.model-result');const figure=root.querySelector('.drawing');const cap=root.querySelector('.figcap');
  function render(){for(const [k,v] of Object.entries(nodes))v.val.innerHTML=EM(quantityNodes((v.c.format?.(state[k])||fmt(state[k],v.c.decimals??1))+' '+v.c.unit));
   const v=paint(state,shown,shown||exploring);figure.innerHTML=v.art;
   result.innerHTML=shown?v.answer:'<strong>Förutsäg först.</strong> Kretsen och staplarna reagerar på dina val. Välj ”Visa resultat” för beräkningarna.';
   cap.innerHTML=modelProse(v.caption).replace('N följer Q eftersom e är konstant.',EM(V('N'))+' följer '+EM(V('Q'))+' eftersom '+EM(V('e'))+' är konstant.');show.textContent=shown?'Dölj resultat':'Visa resultat';
   for(const b of root.querySelectorAll('button[data-case]'))b.setAttribute('aria-pressed',String(Boolean(opts.extra.cases[b.dataset.case]&&Object.keys(opts.extra.cases[b.dataset.case]).every(k=>Math.abs(state[k]-opts.extra.cases[b.dataset.case][k])<.00001))));
  }
  show.onclick=()=>{shown=!shown;render()};function reset(){shown=false;exploring=false;Object.assign(state,initial);for(const [k,obj] of Object.entries(nodes))obj.inp.value=state[k];render()}
  root.querySelector('.reset-model').onclick=reset;render();return{reset,show(){shown=true;render()},getState:()=>({...state,revealed:shown})};
 }
 function current(root){return mount(root,[
  {key:'U',label:'Spänning U',unit:'V',min:0,max:24,step:1,value:6,decimals:0},
  {key:'R',label:'Resistans R',unit:'Ω',min:5,max:100,step:5,value:30,decimals:0},
  {key:'t',label:'Tid t',unit:'s',min:0,max:60,step:5,value:10,decimals:0}
 ],(s,shown,live)=>{
  const I=s.U/s.R, Q=I*s.t, E=s.U*Q, N=Q/e;
  // Both leads terminate at the actual plates. No hidden wire crosses the cell.
  const circuit=`<path data-circuit-wire="main" d="M94 168V68H494V253H94V191" fill="none" stroke="#315667" stroke-width="3.5"/>
   <rect x="245" y="54" width="90" height="29" fill="white" stroke="#315667" stroke-width="3"/>
   <path data-battery-plates="168,191" d="M73 168H115 M83 191H105" stroke="#c47a53" stroke-width="4"/>
   ${txt(275,43,`${fmt(s.R,0)} Ω`,20)}${txt(64,155,'+',22,'#c47a53')}${txt(64,228,'−',22,'#c47a53')}
   ${txt(122,288,`${fmt(s.U,0)} V`,20,'#b66a43')}${txt(204,41,'A',18,'#137f95')}${txt(396,41,'B',18,'#137f95')}`;
  const arrows=(live&&I>0?arrow(148,68,218,68)+arrow(365,68,439,68):'');
  // Electrons move opposite to the conventional current in the external metal wire.
  // The return wire has constant cross section; illustrative drift rate scales with I.
  const drift=live?'<g data-charge-transport="true" data-current="'+I+'" aria-label="Elektroner i den yttre återledningen">'+
    [0,1,2,3,4].map(j=>{
      const x=120+72*j;
      const duration=I>0?Math.max(.5,8/(I/.2)) : 0;
      const motion=I>0&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches?
        '<animate attributeName="cx" from="120" to="480" dur="'+duration+'s" begin="'+(-duration*j/5)+'s" repeatCount="indefinite"/>':'';
      return '<circle data-electron="true" cx="'+x+'" cy="253" r="6" fill="#087e9c" stroke="white" stroke-width="1">'+motion+'</circle>';
    }).join('')+'</g>'+txt(296,229,I>0?'Elektroner → (återledningen)':'Elektroner: ingen nettodrift',15,'#087e9c'):'';
  const nums=shown?`${txt(198,339,'Q = '+fmt(Q,2)+' C',18)}${txt(445,339,'E = '+fmt(E,2)+' J',18)}`:
     `${txt(296,336,'Vad händer när tiden fördubblas?',18)}`;
  // Three independent absolute scales. Current arrows are directional only.
  // Imax=24V/5ohm=4.8A, Qmax=4.8A*60s=288C,
  // Emax=24V*288C=6912J: all inside their fixed ranges.
  const gauges=live?
    meter(150,385,340,I,5,'#1a7fa0','I','A')+
    meter(150,453,340,Q,300,'#c07944','Q','C')+
    meter(150,521,340,E,7000,'#28856d','E','J'):
    '<rect x="150" y="385" width="340" height="20" rx="4" fill="#dfeaed"/>'+
    '<rect x="150" y="453" width="340" height="20" rx="4" fill="#dfeaed"/>'+
    '<rect x="150" y="521" width="340" height="20" rx="4" fill="#dfeaed"/>'+
    txt(140,399,'I',16,'#315b6b','end')+txt(140,467,'Q',16,'#315b6b','end')+txt(140,535,'E',16,'#315b6b','end');
  const math='<div class="circuit-model-math">'+
    mathrow('<mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac>')+
    mathrow('<mi>I</mi><mo>=</mo>'+number(I,3)+munit('A'))+
    mathrow('<mi>Q</mi><mo>=</mo><mi>I</mi><mi>t</mi>')+
    mathrow('<mi>Q</mi><mo>=</mo>'+number(Q,2)+munit('C'))+
    mathrow('<mi>E</mi><mo>=</mo><mi>U</mi><mi>Q</mi>')+
    mathrow('<mi>E</mi><mo>=</mo>'+number(E,2)+munit('J'))+
    mathrow('<mi>N</mi><mo>=</mo><mfrac><mi>Q</mi><mi>e</mi></mfrac>')+
    mathrow('<mi>N</mi><mo>≈</mo>'+sigma(N))+
   '</div>';
  return{art:svg(circuit+arrows+drift+nums+gauges,'En sluten krets där konventionell ström har samma riktning och storlek på alla sidor om resistorn. Fast linjär mätning av I, Q och E, oberoende av vald tid.',590,590),
   answer:math+'<p>Antalet passerande elektroner under tiden är '+EM(V('N')+O('=')+frac(V('Q'),V('e')))+' med '+EM(V('e')+O('=')+EN('1,602')+O('·')+pow(EN(10),EN('−19'))+'<mspace width=".2em"/>'+U('C'))+'. Dubbla tiden med samma '+EM(frac(V('U'),V('R')))+' ger dubbelt '+EM(V('Q'))+', '+EM(V('E'))+' och '+EM(V('N'))+' men oförändrad '+EM(V('I'))+'.</p>',
   caption:'Tre absoluta, gemensamma skalor: I 0–5 A, Q 0–300 C och E 0–7000 J. Stapellängder följer numeriska värden utan normalisering. Strömpilarna visar ENBART konventionell riktning, inte uppmätt hastighet eller strömstyrka. Blå punkter i återledningen visar schematisk elektrondrift, motsatt konventionell ström. Hastigheten är illustrativ (inte uppmätt eller skalenlig); punkterna är inte enskilda räknade elektroner. N följer Q eftersom e är konstant.'};
 },{hint:'Förutsäg först hur Q, E och elektronantalet N ändras när tiden ändras. Strömmen är stationär.'})}
 function wire(root){return mount(root,[
  {key:'l',label:'Längd l',unit:'m',min:2,max:20,step:1,value:10,decimals:0},
  {key:'d',label:'Diameter d',unit:'mm',min:0.2,max:1.2,step:0.1,value:0.5,decimals:1}
 ],(s,shown,live)=>{
  const rho=.018, A=Math.PI*s.d*s.d/4,R=rho*s.l/A,R0=rho*10/(Math.PI*.5*.5/4),factor=R/R0;
  const len=18*s.l,thick=30*s.d; // exact visual scales: 18 SVG units/m, 30 SVG units/mm
  const wireSvg=`${txt(293,34,'Trådens längd och tvärsnitt',19)}<rect id="wire-length" x="90" y="${110-thick/2}" width="${len}" height="${thick}" rx="3" fill="#c38a55"/>
   <path d="M90 126V140 M${90+len} 126V140 M90 135H${90+len}" fill="none" stroke="#507985" stroke-width="2"/>
   ${txt(90+len/2,163,fmt(s.l,0)+' m',19)}
   <circle id="wire-section" cx="300" cy="254" r="${30*s.d}" fill="#f5eadb" stroke="#b77d4a" stroke-width="3"/>
   <path d="M${300-30*s.d} 254H${300+30*s.d}" fill="none" stroke="#507985" stroke-width="2"/>
   ${txt(300,333,'Diameter: '+fmt(s.d,1)+' mm',19)}`;
  const barX=145,barW=345,barMax=12;
  const bar=live?meter(barX,376,barW,R,barMax,'#28856d','R','Ω'):
    txt(barX-10,391,'R',16,'#315b6b','end')+
    '<rect x="'+barX+'" y="376" width="'+barW+'" height="20" rx="4" fill="#dfeaed"/>'+
    txt(barX,416,'0',12,'#466b76','start')+txt(barX+barW,416,'12 Ω',12,'#466b76','end');
  const answer='<div class="circuit-model-math">'+
    mathrow('<mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo>(</mo><mfrac><mi>d</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mn>2</mn></msup>')+
    mathrow('<mi>A</mi><mo>=</mo>'+number(A,3)+munit('mm²'))+
    mathrow('<mi>R</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mi>l</mi></mrow><mi>A</mi></mfrac>')+
    mathrow('<mi>R</mi><mo>=</mo>'+number(R,3)+munit('Ω'))+
    mathrow('<mfrac><mi>R</mi><msub><mi>R</mi><mi>A</mi></msub></mfrac><mo>=</mo>'+number(factor,2))+
   '</div><p>Konstant kopparresistivitet '+EM(V('ρ')+O('=')+EN('0,018')+'<mspace width=".2em"/>'+frac(U('Ω')+O('·')+pow(U('mm'),EN(2)),U('m')))+', utgångsfall A: '+EM(ES('R','a')+O('≈')+Q(fmt(R0,3),'Ω'))+'. Dubbla längden → '+EM(EN(2)+V('R'))+'; dubbla diametern → '+EM(frac(V('R'),EN(4)))+'.</p>';
  return{art:svg(wireSvg+bar+(shown?txt(295,460,'R/Rₐ = '+fmt(factor,2),17,'#17755d'):''),
    'Koppartrådens längd, tjocklek och tvärsnittsradie är exakt proportionella mot sina egna SI-skilda skalor.',590,480),
   answer,caption:'Exakt grafisk skalning: längd 18 SVG-enheter/m, diameter 30 SVG-enheter/mm (tvärsnittets radie 30·d). Den cirkulära ändytans ritade area ändras ∝d². Separat fast resistansmätare 0–12 Ω; alla värden för koppar vid konstant temperatur. Det är TVÅ olika rit-/enhetsskalor, inte en jämförelse mellan meter och millimeter.'};
 },{hint:'Välj fall A, B eller C. Förutsäg hur R ändras, jämför sedan med beräkningen.',extra:{markup:'<span class="case-label">Undersök originalets tre fall</span><button type="button" data-case="A">A · Grundfall</button><button type="button" data-case="B">B · Dubbla längden</button><button type="button" data-case="C">C · Dubbla diametern</button>',cases:{A:{l:10,d:.5},B:{l:20,d:.5},C:{l:10,d:1.0}}}})}
 window.Fy1Models.attach=(name,root)=>name==='current'?current(root):name==='wire'?wire(root):previous(name,root);
 // Class-mode always hides previously revealed solutions of the currently selected page.
 document.addEventListener('DOMContentLoaded',()=>{
   // The three static circuit drawings used a white mask over a continuous
   // wire, visibly disconnecting the battery. Draw only the physically connected
   // path from the long plate, through the components, to the short plate.
   const circuits=[
     {slide:1,path:'M90 168V75H470V260H90V189',plates:[168,189]},
     {slide:2,path:'M90 164V70H460V248H90V185',plates:[164,185]},
     {slide:9,path:'M90 184V92H458V285H90V205',plates:[184,205]},
   ];
   for(const c of circuits){
     const svg=document.querySelector(`#bild-${c.slide} .phys-figure svg`);
     if(!svg)continue;
     const conductor=svg.querySelector('path[stroke="#315464"]');
     if(conductor){conductor.setAttribute('d',c.path);conductor.dataset.circuitWire='main'}
     svg.querySelector('rect[x="72"][width="36"][fill="#fff"]')?.remove();
     const plates=[...svg.querySelectorAll('line[stroke="#bf7450"]')];
     plates.forEach((plate,i)=>plate.dataset.batteryPlate=i===0?'long':'short');
   }

   // A direction question needs an actual *answer arrow* after the pupil has
   // reasoned through Kirchhoff's law, not just the sentence "0,30 A ut".
   const branch=document.querySelector('#bild-4');
   const junctionSvg=branch?.querySelector('.phys-figure svg');
   if(junctionSvg){
     const ns='http://www.w3.org/2000/svg';
     const finished=document.createElementNS(ns,'g');
     finished.innerHTML=arrow(320,204.07,389,240.87);
     const outgoing=finished.firstElementChild;
     outgoing.dataset.lowerCurrentArrow='outgoing';
     outgoing.style.display='none';
     junctionSvg.appendChild(outgoing);
     let unknown=junctionSvg.querySelector('[data-physics-label="I = ?"]');
     const syncJunction=()=>{
       const revealed=Boolean(branch.querySelector('.step[data-step="2"].open'));
       outgoing.style.display=revealed?'':'none';
       outgoing.setAttribute('aria-hidden',String(!revealed));
       if(unknown){const value=revealed?'0,30 A ut':'I = ?';unknown.dataset.physicsLabel=value;unknown.querySelector('[data-label-ink]').innerHTML=physical(value);}
     };
     new MutationObserver(syncJunction).observe(branch,{subtree:true,attributes:true,attributeFilter:['class']});
     branch.addEventListener('lesson:reset',()=>queueMicrotask(syncJunction));
     syncJunction();
   }

   // v2.3: optional lesson-specific recap *in* the independent bookwork view.
   // The student first encounters the actual tasks and may choose when to open.
   const work=document.querySelector('#bild-7 .book-priority');
   let recap=null;
   if(work){
     recap=document.createElement('details');recap.id='circuit-method-recap';
     recap.className='circuit-method-recap';
     const formula=inner=>`<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">${inner}</math>`;
     recap.innerHTML=`<summary>Metodstöd vid behov · visa/dölj lektionens samband</summary>
       <p class="circuit-recap-instruction">Försök minnas själv först. Öppna när du behöver en ledtråd – utan facit till bokens uppgifter.</p>
       <div class="circuit-recap-grid">
         <section><h3>Ohms lag</h3>${formula('<mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac>')}<p>För en ohmsk resistor med ${EM(V('R'))} större än noll och oförändrad temperatur.</p></section>
         <section><h3>Laddning och energi</h3>${formula('<mi>Q</mi><mo>=</mo><mi>I</mi><mi>t</mi>')}${formula('<mi>E</mi><mo>=</mo><mi>U</mi><mi>Q</mi>')}<p>${EM(V('Q'))} = passerad laddningsmängd (${EM(U('C'))}), ${EM(V('E'))} = överförd energi (${EM(U('J'))}).</p></section>
         <section><h3>Förgrening</h3>${formula('<msub><mi>I</mi><mtext>in</mtext></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub>')}<p>Den inkommande strömmen är summan av utgående strömmar.</p></section>
         <section><h3>Trådresistans</h3>${formula('<mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo>(</mo><mfrac><mi>d</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mn>2</mn></msup>')}${formula('<mi>R</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mi>l</mi></mrow><mi>A</mi></mfrac>')}<p>${EM(V('d'))} = diameter; ${EM(V('ρ'))} = materialets resistivitet. Håll enheterna konsekventa.</p></section>
         <section><h3>Elektronantal</h3>${mathrow('<mi>N</mi><mo>=</mo><mfrac><mi>Q</mi><mi>e</mi></mfrac>')}<p>Vid elektrontransport: ${EM(V('Q'))} är passerad laddningsmängds belopp och ${EM(V('e'))} elementarladdningens positiva belopp.</p></section>
       </div>`;
     work.insertAdjacentElement('afterend',recap);
     document.getElementById('bild-7')?.addEventListener('lesson:reset',()=>{recap.open=false});
   }
   // Keep questions and revealed solution steps close to the appropriate diagram.
   for(const number of [1,3,4,5]){
     const slide=document.getElementById('bild-'+number);
     const quiz=slide?.querySelector(':scope > .quiz');const body=slide?.querySelector('.body-copy');
     if(quiz&&body)body.appendChild(quiz);
   }
   for(const number of [2,3,4,5,6]){
     const slide=document.getElementById('bild-'+number),body=slide?.querySelector('.body-copy');
     if(!body)continue;
     const label=slide.querySelector(':scope > .steps-label');
     const steps=[...slide.querySelectorAll(':scope > .step')];
     if(label&&steps.length)body.append(label,...steps);
   }
   // Prevent duplicate "Nästa bild" controls on a page without solution steps.
   const stage=document.getElementById('stage'),stepButton=document.getElementById('step');
   const syncSteps=()=>{const active=stage?.querySelector('.slide.active');if(stepButton)stepButton.hidden=!active?.querySelector('.step:not(.open)');if(recap&&!document.getElementById('bild-7')?.classList.contains('active'))recap.open=false};
   if(stage){new MutationObserver(syncSteps).observe(stage,{subtree:true,attributes:true,attributeFilter:['class']});syncSteps()}
   // Keep teacher arrow navigation usable after clicking the bottom navigation buttons.
   document.addEventListener('keydown',ev=>{
     if(ev.altKey||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
     if(!['ArrowLeft','ArrowRight'].includes(ev.key))return;
     const target=ev.target;
     if(!(target instanceof Element)||!target.matches('.end-controls button'))return;
     ev.preventDefault();ev.stopImmediatePropagation();
     if(ev.key==='ArrowLeft')document.getElementById('prev')?.click();
     else document.getElementById('step')?.offsetParent?document.getElementById('step').click():document.getElementById('next')?.click();
   },true);
   document.getElementById('classmode')?.addEventListener('click',()=>{
     const jump=document.getElementById('jump');if(jump&&window.Fy1Lesson)window.Fy1Lesson.show(Number(jump.value));
   });
 });
})();
