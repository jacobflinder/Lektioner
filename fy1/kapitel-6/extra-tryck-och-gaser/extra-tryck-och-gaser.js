(() => {
  'use strict';
  const { question, graph, picture, eq, f, u, v, n, o, sub, p, quantity, decimal, inline, publish } = window.Fy1Force;
  const rho=v('ρ'), g=v('g'), pressure=v('p'), h=v('h'), V=v('V');
  const dp=o('Δ')+pressure, dh=o('Δ')+h;
  const meters=u('m'), kgpm=f(u('kg'),p(meters,n(3)));
  const Q=(value,unit)=>inline(quantity(value,unit));
  const M=expression=>inline(expression);
  const kpa=u('kPa'), slopeUnit=f(kpa,meters);
  const modelGraph=graph({id:'extra-pressure-plot',title:'Vätsketryck i kilopascal mot djupet i meter. Punkterna representerar modellvärden.',
    xMax:.4,yMax:4,xTicks:[0,.1,.2,.3,.4],yTicks:[0,1,2,3,4],xLabel:'h (m)',yLabel:'pvätska (kPa)',
    overlay:'<polyline id="extra-pressure-line" stroke="#08788b" fill="none" stroke-width="3" hidden/><g id="extra-pressure-samples"></g><circle id="extra-pressure-point" r="7" fill="#ad531c"/>'});
  modelGraph.svg=modelGraph.svg.replace('<mi>h (m)</mi>',h+o('(')+meters+o(')')).replace('<mi>pvätska (kPa)</mi>',sub(pressure,'vätska')+o('(')+kpa+o(')'));
  const rig=picture(`<svg viewBox="0 0 402 174" role="img" aria-label="En trycksensor jämför vattenytan med fyra lägen på olika djup.">
    <path d="M52 56H262V149H52Z" fill="#c7e4eb"/><path d="M52 43V149H262V43" fill="none" stroke="#69868e" stroke-width="3"/>
    <path d="M157 22v105m28-71h48m-48 24h48m-48 24h48m-48 23h48" fill="none" stroke="#69868e" stroke-width="2" stroke-dasharray="5 5"/>
    <circle cx="157" cy="127" r="7" fill="#ad531c"/>
    <g fill="#173b48" font-size="16" font-family="system-ui"><text x="169" y="34">Givare</text><text x="274" y="61">Noll vid ytan</text><text x="274" y="132">Djup</text><foreignObject class="pressure-math-label" x="318" y="113" width="38" height="26"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui">${M(h)}</div></foreignObject></g>
  </svg>`, 'Mät djupet lodrätt från ytan till mätpunkten.');
  const panel=`<div id="extra-pressure-model" class="panel chapter-model">${modelGraph.svg}
    <label>Vätska <select id="extra-liquid"><option value="water">Vatten</option><option value="oil">Olja</option></select></label>
    <label for="extra-depth">Mätpunktens djup <strong id="extra-depth-label"></strong></label><input id="extra-depth" type="range" min="1" max="4" value="2">
    <button class="primary" type="button" aria-expanded="false">Visa linje och lutning</button><output aria-live="polite"></output></div>`;

  function connect() {
    const model=document.querySelector('#extra-pressure-model'), liquid=model.querySelector('select');
    const depth=model.querySelector('input'), button=model.querySelector('button');
    const line=model.querySelector('#extra-pressure-line'), samples=model.querySelector('#extra-pressure-samples');
    const chosen=model.querySelector('#extra-pressure-point');
    function update(shown) {
      const slope=(liquid.value === 'water' ? 1000 : 800)*9.82/1000, d=Number(depth.value)/10;
      samples.innerHTML=[.1,.2,.3,.4].map(h=>`<circle cx="${modelGraph.x(h)}" cy="${modelGraph.y(slope*h)}" r="4" fill="#08788b"/>`).join('');
      line.setAttribute('points',modelGraph.poly([[0,0],[.4,.4*slope]]));
      line.toggleAttribute('hidden',!shown);
      chosen.setAttribute('cx',modelGraph.x(d)); chosen.setAttribute('cy',modelGraph.y(slope*d));
      model.querySelector('#extra-depth-label').innerHTML=Q(decimal(d),meters);
      depth.setAttribute('aria-valuetext', `${decimal(d)} meter`);
      button.setAttribute('aria-expanded',shown);
      button.textContent=shown ? 'Dölj linje och lutning' : 'Visa linje och lutning';
      model.querySelector('output').innerHTML=shown ? `Vid ${Q(decimal(d),meters)} är trycket ${Q(decimal(slope*d),kpa)}. Lutning ${Q(decimal(slope),slopeUnit)}.` : '';
    }
    liquid.addEventListener('change',()=>update(false));
    depth.addEventListener('input',()=>update(button.getAttribute('aria-expanded') === 'true'));
    button.addEventListener('click',()=>update(button.getAttribute('aria-expanded') === 'false'));
    model.closest('.slide').addEventListener('lesson:reset',()=>{liquid.value='water'; depth.value='2'; update(false);}); update(false);
  }

  publish({
    chapter:'Kapitel 6 · Tryck',title:'Extra övning – tryck och gaser',
    goals:[
      {text:'Använda en tryckgraf för att bestämma densiteten.',exercises:'611–613, 619, 622 och 624.',check:`Vad behöver du dividera lutningen för vätsketryck i ${M(u('Pa'))} mot djup i meter med för att få densiteten?`,answer:eq(rho,f(f(dp,dh),g))},
      {text:'Skilja tryckökningen från det totala trycket vid en mätpunkt.',exercises:'614, 618 och 631 a.',check:'Grafen har noll i origo vid vattenytan. Vilket tryck är det som visas?',answer:'<p>Vätsketrycket, alltså tryckökningen från ytan.</p>'},
      {text:'Välja vilket tryck som används när gasens volym ändras.',exercises:'641–642, 644 och 648 b.',check:`En luftpåse sänks från ytan. Vilket tryck ska användas i produkten ${M(pressure+V)} efter nedsänkningen?`,answer:'<p>Det totala trycket vid påsen, alltså yttrycket plus vätsketrycket.</p>'}
    ],
    start:{title:'Kan en graf avslöja vilken vätska det är?',body:question('Två vätskor har olika densitet. Rita din förutsägelse för vilken tryckgraf som lutar mest. Förklara vad axlarna måste visa.')},
    activity:[
      {title:'Mät trycket på fyra djup',label:'Lärardemo och EPA',
        body:`<p>Använd en givare avsedd för vätska, en genomskinlig behållare med vatten och en linjal. Nollställ vid ytan. Håll givaren stilla på olika djup och skriv minst fyra värdepar. Om givaren saknas, använd punkterna i modellen på nästa bild.</p>${question('Tänk själv, jämför i par och enas därefter om hur grafens axlar ska märkas. Vilken är den oberoende storheten?')}`,side:rig},
      {title:'Jämför två linjära tryckgrafer',label:'Byt vätska och läs lutningen',
        body:`<p>Varje blå punkt är ett modellvärde. Y-axeln visar vätsketrycket i ${M(kpa)}. X-axeln visar djupet i meter.</p>${question('Bestäm lutningen med två punkter för vatten. Byt till olja och förutsäg hur lutningen ändras. Visa linjen och kontrollera.')}`,side:panel},
      {title:'Från grafens lutning till densitet',label:'Elevernas tur',
        body:`<p>Vätsketrycket är ${M(rho+g+h)}. I modellgrafen är lutningen för vattnet ${Q('9,82',slopeUnit)} och för oljan ${Q('7,856',slopeUnit)} före avrundning.</p>${question(`Räkna om lutningen för olja till ${M(f(u('Pa'),meters))}. Lös ut densiteten och jämför med värdet för vatten.`)}`,
        steps:[`${eq(f(dp,dh),rho+g)}${eq(rho,f(f(dp,dh),g))}${eq(rho,f(n(7856),n('9,82'))+kgpm,quantity(800,kgpm))}`]},
      {title:'Flytta nollnivån till bordsskivan',label:'Barometer och samma metod',
        body:`<p>Mät lufttrycket på två eller flera höjder med en barometer. Rita trycket mot avstånd nedåt från den högsta mätpunkten. På små höjdskillnader kan luftens densitet behandlas som nästan konstant.</p>${question('Vilken punkt hamnar vid djupet noll? Hur skiljer sig grafen om mätaren visar totalt tryck direkt i stället för att nollställas?')}`,
        steps:['<p>Den högsta mätpunkten ligger vid djupet noll. Totalt tryck ger ett skärningsvärde som motsvarar lufttrycket där. Skillnaden mellan två mätpunkter påverkas inte av det värdet.</p>']},
      {title:'Vilket tryck hör hemma i gaslagen?',label:'Minitavlor · välj storhet',
        body:`<p>En mjuk instängd luftpåse når ett djup där vätsketrycket är lika stort som lufttrycket över ytan.</p>${question('Jämför gasens absoluta tryck före och efter. Vad händer med volymen om temperaturen antas vara oförändrad?')}`,
        steps:[`${eq(sub(pressure,2),n(2)+sub(pressure,1))}${eq(f(sub(V,2),sub(V,1)),f(sub(pressure,1),sub(pressure,2)),f(n(1),n(2)))}<p>Volymen halveras. Det är det totala trycket som har fördubblats.</p>`]}
    ],
    book:{exercisePages:'s. 203, 212–213, 218–219 och 223',body:'<p>Gör klart <strong>tidigare tilldelade 601–648</strong> på s. 203, 212–213, 218–219 och 223. Börja med den typ av tryckuppgift du valde vid starten. Välj sedan en uppgift där du behöver koppla ihop två samband, exempelvis 644.</p>',summary:[[2,'Mät djupet från ytan.'],[4,`Lutningen i ${M(f(u('Pa'),meters))} ger densiteten genom division med ${M(g)}.`],[6,'Använd totalt tryck i gaslagen.']]},connect
  });
})();
