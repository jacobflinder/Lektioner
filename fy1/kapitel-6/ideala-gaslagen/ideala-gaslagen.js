(() => {
  'use strict';
  const { question, graph, eq, f, u, v, n, o, sub, p, quantity, decimal, inline, socrative, publish } = window.Fy1Force;
  const pressure=v('p'), V=v('V'), T=v('T'), amount=v('n'), R=v('R'), g=v('g'), rho=v('ρ'), h=v('h');
  const p0=sub(pressure,0), p1=sub(pressure,1), p2=sub(pressure,2), V1=sub(V,1), V2=sub(V,2);
  const pa=u('Pa'), kpa=u('kPa'), K=u('K');
  const Q=(value,unit)=>inline(quantity(value,unit));
  const M=expression=>inline(expression);
  const m3=p(u('m'),n(3)), ml=u('ml'), J=u('J');
  const dots=[[.12,77],[.27,105],[.38,88],[.5,118],[.59,78],[.66,97],[.79,114],[.9,84]];
  const boyle = graph({id:'gas-pv-plot',title:'Absolut tryck mot volym när temperatur och substansmängd hålls konstanta',
    xMax:60,yMax:240,xTicks:[0,15,30,45,60],yTicks:[0,60,120,180,240],xLabel:'V (ml)',yLabel:'p (kPa)',
    path:Array.from({length:46},(_,i)=>[i+15,3600/(i+15)]),overlay:'<circle id="boyle-plot-point" r="7" fill="#ad531c"/>'});
  boyle.svg=boyle.svg.replace('<mi>V (ml)</mi>',V+o('(')+ml+o(')')).replace('<mi>p (kPa)</mi>',pressure+o('(')+kpa+o(')'));
  const syringe = `<div id="boyle-model" class="panel chapter-model">
    <svg viewBox="0 0 402 166" role="img" aria-label="En tät spruta med åtta tecknade gaspartiklar. När kolven flyttas ändras deras utrymme men inte antalet.">
      <rect x="55" y="60" width="264" height="74" rx="8" fill="#edf5f6" stroke="#69868e" stroke-width="2"/>
      <rect id="syringe-gas" x="57" y="62" height="70" rx="4" fill="#d5eaf0"/>
      <path d="M55 91H31V104H55" fill="none" stroke="#69868e" stroke-width="3"/>
      <path id="syringe-plunger" fill="none" stroke="#173b48" stroke-width="5"/>
      ${dots.map(([,y],index)=>`<circle class="gas-dot" cy="${y}" r="5" fill="${index%2?'#08788b':'#ad531c'}"/>`).join('')}
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="28" y="148">Tät ände</text><text x="347" y="48">Kolv</text></g>
    </svg>${boyle.svg}
    <label for="boyle-volume">Gasens volym <strong id="boyle-volume-label"></strong></label>
    <input id="boyle-volume" type="range" min="15" max="60" step="5" value="30">
    <button class="primary" type="button" aria-expanded="false">Läs av trycket</button><output aria-live="polite"></output></div>`;
  const depth = `<div id="gas-depth-model" class="panel chapter-model">
    <svg viewBox="0 0 402 224" role="img" aria-label="Ett slutet, mjukt luftpaket sänks från vattenytan. Dess storlek minskar när omgivningens tryck ökar.">
      <path d="M40 43H362V201H40Z" fill="#c7e4eb"/><path d="M40 43H362" stroke="#08788b" stroke-width="2"/>
      <path id="bag-depth-line" fill="none" stroke="#69868e" stroke-dasharray="5 5" stroke-width="2"/>
      <ellipse cx="96" cy="55" rx="31" ry="17" fill="none" stroke="#69868e" stroke-dasharray="4 4"/>
      <ellipse id="bag-air-shape" cx="257" fill="#f2d3b9" stroke="#ad531c" stroke-width="2.5"/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="61" y="28">Vid ytan</text><text x="199" y="215">Luftpaket i vatten</text></g>
    </svg>
    <label for="gas-bag-depth">Djup</label>
    <select id="gas-bag-depth"><option value="0">Vid ytan</option><option value="5">5,0 meter</option><option value="10.3">10,3 meter</option></select>
    <span class="pressure-selected" aria-hidden="true"></span><button class="primary" type="button" aria-expanded="false">Visa tryck och volym</button><output aria-live="polite"></output></div>`;

  function connect() {
    const piston=document.querySelector('#boyle-model'), slider=piston.querySelector('input');
    const tank=document.querySelector('#gas-depth-model'), select=tank.querySelector('select');
    function updatePiston(value,shown) {
      const p=3600/value, end=57+228*value/60;
      piston.querySelector('#syringe-gas').setAttribute('width',end-57);
      piston.querySelector('#syringe-plunger').setAttribute('d',`M${end} 62V132 M${end} 97H362 M362 78V116`);
      piston.querySelectorAll('.gas-dot').forEach((dot,index)=>dot.setAttribute('cx',57+(end-57)*dots[index][0]));
      piston.querySelector('#boyle-volume-label').innerHTML=Q(value,ml);
      slider.setAttribute('aria-valuetext',`${value} milliliter`);
      const marker=piston.querySelector('#boyle-plot-point');
      marker.setAttribute('cx',boyle.x(value)); marker.setAttribute('cy',boyle.y(p));
      piston.querySelector('output').innerHTML=shown ? `${Q(value,ml)} ger ${Q(decimal(p),kpa)}. Produkten ${M(pressure+V)} är ${Q('3,60',J)}.` : '';
    }
    function updateTank(value,shown) {
      const p=101.3+9.82*value, fraction=101.3/p, y=57+12*value;
      const radiusScale=Math.cbrt(fraction), shape=tank.querySelector('#bag-air-shape');
      shape.setAttribute('cy',y); shape.setAttribute('rx',31*radiusScale); shape.setAttribute('ry',17*radiusScale);
      tank.querySelector('#bag-depth-line').setAttribute('d',`M231 43V${y}H257`);
      tank.querySelector('.pressure-selected').innerHTML=Q(value===0?'0':decimal(value),u('m'));
      tank.querySelector('output').innerHTML=shown ? `Totaltryck ${Q(decimal(p),kpa)}. Volymen är ${M(n(decimal(100*fraction))+o('%'))} av volymen vid ytan. Lyftkraften är ungefär samma andel av lyftkraften när påsen är helt under vatten strax vid ytan.` : '';
    }
    for (const [panel,control,event,initial,update] of [[piston,slider,'input','30',updatePiston],[tank,select,'change','0',updateTank]]) {
      const button=panel.querySelector('button'), title=button.textContent;
      function render(shown) {
        button.setAttribute('aria-expanded',shown);
        button.textContent=shown ? 'Dölj svaret' : title;
        update(Number(control.value),shown);
      }
      control.addEventListener(event,()=>render(false));
      button.addEventListener('click',()=>render(button.getAttribute('aria-expanded') === 'false'));
      panel.closest('.slide').addEventListener('lesson:reset',()=>{control.value=initial; render(false);}); render(false);
    }
  }

  publish({
    chapter:'Kapitel 6 · Tryck',title:'Ideala gaslagen',
    goals:[
      {text:'Använda ideala gaslagen med absolut tryck, kelvin och rätt volymenhet.',exercises:'640, 642 e, 647 och 648 b–c.',check:`Vad blir ${M(n(27)+o('°')+u('C'))} uttryckt i kelvin?`,answer:eq(T,quantity('300,15',K))},
      {text:'Förklara hur tryck och volym ändras när vissa storheter hålls konstanta.',exercises:'641–643 och 645–647.',check:'En instängd ideal gas får halva volymen vid oförändrad temperatur. Hur ändras trycket?',answer:`<p>Trycket fördubblas eftersom produkten ${M(pressure+V)} är konstant.</p>`},
      {text:'Koppla totaltryck till gasens volym och lyftkraft under vatten.',exercises:'644 a–d och 648 b.',check:'Hur ändras volym och lyftkraft när en helt nedsänkt, mjuk luftpåse sänks djupare vid konstant temperatur?',answer:'<p>Båda minskar. När totaltrycket ökar krymper luftpåsen och tränger undan mindre vatten.</p>'}
    ],
    start:{title:'Vad händer när du trycker in kolven?',body:question('Håll för änden på en nålfri spruta. Tryck in kolven långsamt och släpp försiktigt. Förutsäg vad som händer med trycket och förklara vad luften gör mot kolven.')},
    activity:[
      {title:'Halvera volymen i sprutan',label:'Boyles lag · förutsäg och pröva',
        body:`<p>Temperaturen och substansmängden är konstanta. Partiklarna får mindre utrymme och träffar väggarna oftare. Grafen visar absolut tryck mot volym.</p>${question(`Ställ in ${Q(30,ml)} och sedan ${Q(15,ml)}. Förutsäg hur trycket ändras och läs av det i grafen.`)}`,side:syringe},
      {title:'Läs gaslagens fyra storheter',label:'Modell och enheter',
        body:`<p>En ideal gas är en modell där partiklarna har försumbar egen volym och inte växelverkar utom vid stötar. Modellen fungerar bäst vid måttligt tryck och med gasen långt från kondensering.</p>${eq(pressure+V,amount+R+T)}<p>${M(pressure)} mäts i ${M(pa)}, ${M(V)} i ${M(m3)}, ${M(amount)} i ${M(u('mol'))} och ${M(T)} i kelvin. Gaskonstanten är ${Q('8,31451',f(J,u('mol')+o('·')+K))}.</p>${question('Vilka två faktorer är oförändrade i högra ledet om sprutan är tät och kompressionen sker långsamt vid samma temperatur?')}`,
        steps:[`<p>Substansmängden och temperaturen är konstanta, så produkten ${M(pressure+V)} är konstant. Räknar man partiklar i stället för mol skriver man samma lag med partikelantalet ${M(v('N'))} och Boltzmanns konstant ${M(v('k'))}.</p>${eq(pressure+V,v('N')+v('k')+T)}`]},
      {title:'Använd kelvin innan du räknar en kvot',label:'Minitavlor',
        body:`<p>Kelvinskalan börjar vid absoluta nollpunkten. Ett steg om en kelvin är lika stort som ett steg om en celsiusgrad.</p>${eq(sub(T,'K'),n('273,15')+o('+')+sub(T,'C'))}${question(`Skriv ${M(n(20)+o('°')+u('C'))} och ${M(n(40)+o('°')+u('C'))} i kelvin. Beräkna kvoten. Har temperaturen fördubblats i den skala som gaslagen använder?`)}`,
        steps:[`${eq(sub(T,1),quantity('293,15',K))}${eq(sub(T,2),quantity('313,15',K))}${eq(f(sub(T,2),sub(T,1))+o('≈')+n('1,07'))}`]},
      {title:'Lös ut trycket',label:'Genomarbetat bokexempel · 640',
        body:`<p>Gasen har substansmängden ${Q('2,0',u('mol'))}, temperaturen ${Q(300,K)} och volymen ${Q('0,20',m3)}.</p>${question('Lös ut trycket ur gaslagen. Sätt in värdena och skriv svaret i kPa.')}`,
        steps:[`${eq(pressure,f(amount+R+T,V))}${eq(pressure,f(n('2,0')+o('·')+n('8,31451')+o('·')+n(300),n('0,20'))+pa)}${eq(pressure+o('≈')+quantity(25,kpa))}`]},
      {title:'Luften i påsen på 10,3 meters djup',label:'Genomarbetat originalexempel · 644',
        body:`<p>Påsen är sluten och mjuk. Den är i tryckjämvikt med vattnet och temperaturen antas vara oförändrad. Använd ${Q('101,3',kpa)} vid ytan.</p>${question('Beräkna först totaltrycket. Jämför sedan gasen i de två lägena. Förutsäg både volymen och påsens flytförmåga på djupet.')}`,side:depth,
        steps:[`${eq(p2,p0+o('+')+rho+g+h)}${eq(p2,quantity('101,3',kpa)+o('+')+quantity('101,146',kpa))}${eq(p2+o('≈')+quantity(202,kpa))}<p>Trycket i den mjuka påsen är ungefär lika stort som trycket utanför.</p>`,
          `${eq(p1+V1,p2+V2)}${eq(f(V2,V1),f(p1,p2))}${eq(f(V2,V1)+o('≈')+n('0,50'))}<p>Påsen tränger undan ungefär hälften så mycket vatten som precis under ytan. Därför halveras ungefär lyftkraften.</p>`]},
      {title:'Vad hålls konstant?',label:'EPA · förklara båda fallen',
        body:question('Tänk själv, jämför i par och motivera sedan för klassen. Vad händer med trycket när gasen i en stel, tät behållare värms? Vad händer i stället med volymen om den kan expandera vid samma tryck?'),
        steps:['<p>I den stela behållaren är volymen konstant och trycket ökar. Vid konstant tryck får samma gas i stället större volym.</p>']},
      socrative('605. Gaslagen','SOC-35909848')
    ],
    book:{exercisePages:'s. 223',body:'<p>Läs s. 220–223 och gör <strong>alla uppgifter 640–648</strong> på s. 223. Börja med 640–643 och fortsätt med 644–648. Markera 640 och 644 om ni redan gjort dem tillsammans. Gör klart resten hemma.</p><p><a href="https://youtu.be/YhG_dgJ_qIM">Fysik 1 Ideala gaslagen</a></p>',summary:[[2,`Vid konstant temperatur och substansmängd är ${M(pressure+V)} konstant.`],[3,'Använd SI-enheter i gaslagen.'],[4,'Räkna om till kelvin före jämförelsen.'],[6,'Använd det totala trycket under vatten.']]},connect
  });
})();
