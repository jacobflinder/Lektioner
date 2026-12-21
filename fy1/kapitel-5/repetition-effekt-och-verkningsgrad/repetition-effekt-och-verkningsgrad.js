(() => {
  'use strict';
  const { question, graph, eq, f, u, v, n, o, sub, quantity, decimal, publish } = window.Fy1Force;
  const P = v('P'), E = v('E'), t = o('Δ')+v('t'), eta = v('η');
  const watt = u('W'), wh = u('Wh'), kwh = u('kWh'), hours = u('h');
  const tasks = '559, 560, 562–566, 569, 571–573; 574–575, 577, 579–583, 585; 590–591, 593–594, 596';
  const schedule = graph({id:'lamp-power-plot',title:'Två lampor med samma ljuseffekt. Deras tillförda effekt är 8 W respektive 20 W.',
    xMax:8,yMax:24,xTicks:[0,2,4,6,8],yTicks:[0,4,8,12,16,20,24],xLabel:'t (h)',yLabel:'P (W)',
    overlay:'<polygon id="lamp-b-area" fill="#edc8a9" hidden/><polygon id="lamp-a-area" fill="#a2cbd4" hidden/><polyline id="lamp-b-line" fill="none" stroke="#ad531c" stroke-width="3.5"/><polyline id="lamp-a-line" fill="none" stroke="#08788b" stroke-width="3.5"/>'});
  const meter = `<div id="rep-lamp-meter" class="panel chapter-model">${schedule.svg}
    <p><strong style="color:#08788b">A · 8 W</strong> &nbsp; <strong style="color:#9c4617">B · 20 W</strong></p>
    <label for="lamp-hours">Lystid <strong id="rep-lamp-hours"></strong></label>
    <input id="lamp-hours" type="range" min="1" max="8" value="4">
    <div class="fields"><button type="button" data-lamp="a" aria-pressed="false">Markera A</button><button type="button" data-lamp="b" aria-pressed="false">Markera B</button></div>
    <output aria-live="polite"></output></div>`;
  const power = `<div id="rep-lamp-parts" class="panel chapter-model">
    <svg viewBox="0 0 402 166" role="img" aria-label="Två staplar med samma skala. Lamporna avger lika mycket ljuseffekt men använder 8 respektive 20 watt.">
      <rect x="72" y="38" width="96" height="24" rx="4" fill="#dae7eb"/>
      <rect x="72" y="101" width="240" height="24" rx="4" fill="#dae7eb"/>
      <g id="rep-parts-reveal" hidden><path d="M72 38h48v24H72Z M72 101h48v24H72Z" fill="#08788b"/>
        <path d="M120 38h48v24h-48Z M120 101h192v24H120Z" fill="#ad531c"/>
        <path d="M120 30V132" stroke="#173b48" stroke-dasharray="4 4"/>
        <g fill="#173b48" font-size="16" font-family="system-ui"><text x="71" y="154">Ljus</text><text x="145" y="154">Värme</text></g>
      </g>
      <g fill="#173b48" font-size="17" font-family="system-ui"><text x="28" y="55">A</text><text x="28" y="119">B</text><text x="180" y="55">8 W</text><text x="325" y="119">20 W</text></g>
    </svg>
    <button class="primary" type="button" aria-expanded="false">Visa ljus och värme</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const panel = document.querySelector('#rep-lamp-meter'), slider = panel.querySelector('input');
    const buttons = panel.querySelectorAll('button[data-lamp]');
    let selected = '';
    function update() {
      const dt = Number(slider.value);
      panel.querySelector('#rep-lamp-hours').innerHTML = window.Fy1Force.energyMath.text(`${dt} h`);
      slider.setAttribute('aria-valuetext',`${dt} timmar`);
      for (const [lamp, watts] of [['a',8],['b',20]]) {
        panel.querySelector(`#lamp-${lamp}-line`).setAttribute('points',schedule.poly([[0,watts],[dt,watts]]));
        const area = panel.querySelector(`#lamp-${lamp}-area`);
        area.setAttribute('points',schedule.poly([[0,0],[0,watts],[dt,watts],[dt,0]]));
        area.toggleAttribute('hidden',selected !== lamp);
      }
      for (const button of buttons) button.setAttribute('aria-pressed',selected === button.dataset.lamp);
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(selected ? `A använder ${8*dt} Wh och B använder ${20*dt} Wh. B använder ${decimal(20/8)} gånger så mycket energi.` : '');
    }
    slider.addEventListener('input',update);
    for (const button of buttons) button.addEventListener('click',()=>{
      selected = selected === button.dataset.lamp ? '' : button.dataset.lamp;
      update();
    });
    panel.closest('.slide').addEventListener('lesson:reset',()=>{slider.value='4'; selected=''; update();});
    update();

    const parts = document.querySelector('#rep-lamp-parts'), split = parts.querySelector('button');
    function updateSplit(shown) {
      parts.querySelector('#rep-parts-reveal').toggleAttribute('hidden',!shown);
      split.setAttribute('aria-expanded',shown);
      split.textContent = shown ? 'Dölj ljus och värme' : 'Visa ljus och värme';
      parts.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? 'A ger 4 W ljus och 4 W värme. B ger 4 W ljus och 16 W värme.' : '');
    }
    split.addEventListener('click',()=>updateSplit(split.getAttribute('aria-expanded') === 'false'));
    parts.closest('.slide').addEventListener('lesson:reset',()=>updateSplit(false));
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Repetition 5.1–5.3 – effekt och verkningsgrad',
    goals:[
      {text:'Bestämma energianvändning från effekt och tid.',exercises:'5.3 · 525 a, 527 och 532. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'En lampa på 8 W lyser i 5,0 h. Hur mycket energi använder den?',answer:eq(E,quantity(40,wh))},
      {text:'Jämföra verkningsgrad vid samma nyttiga effekt.',exercises:'5.3 · 525 b och 530–532. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'Två apparater avger samma nyttiga effekt. Vilken får högst verkningsgrad?',answer:'<p>Apparaten med lägst tillförd effekt.</p>'},
      {text:'Omvandla Wh till kWh och räkna energikostnaden.',exercises:'5.3 · 527 a–b. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'En apparat använder 500 Wh. Vad kostar energin vid 2,00 kr/kWh?',answer:'<p>500 Wh är 0,500 kWh. Kostnaden blir 1,00 kr.</p>'}
    ],
    start:{title:'Samma ljuseffekt, olika elförbrukning',body:question('Två tänkta lampor avger vardera 4 W ljuseffekt och används lika länge. Hur kan den ena använda mer el? Skriv en förutsägelse.')+`<details class="chapter-details"><summary>Visa återblick</summary><p>Återkalla sambanden innan du jämför lamporna.</p>${eq(E,P+o('·')+t)}${eq(eta,f(sub(P,'n'),sub(P,'t')))}<p>Kontrollera att effekt och energi har olika enheter.</p></details>`},
    activity:[
      {title:'Tiden ändrar energianvändningen',label:'Läs effektgrafen',
        body:`<p>Grafen visar tillförd effekt. Vid konstant effekt ger rektangelns höjd gånger bredd energin i Wh.</p>${eq(E,P+o('·')+t)}${question('Ställ in fyra timmar. Beräkna energin för båda lamporna och markera sedan ytorna en i taget. Öka till åtta timmar och förklara vad som ändras.')}`,side:meter,
        steps:[`${eq(sub(E,'A'),quantity(8,watt)+o('·')+quantity(4,hours),quantity(32,wh))}${eq(sub(E,'B'),quantity(20,watt)+o('·')+quantity(4,hours),quantity(80,wh))}`]},
      {title:'Varför skiljer sig verkningsgraden?',label:'Jämför delarna i stapeln',
        body:`<p>Ljus är den nyttiga effekten i det här fallet. Verkningsgrad är nyttig effekt delad med tillförd effekt.</p>${eq(eta,f(sub(P,'n'),sub(P,'t')))}${question('Vilken del blir lika lång i båda staplarna? Beräkna båda verkningsgraderna och kontrollera sedan fördelningen.')}`,side:power,
        steps:[`${eq(sub(eta,'A'),f(n(4),n(8)),n('0,50'),n(50)+o('%'))}${eq(sub(eta,'B'),f(n(4),n(20)),n('0,20'),n(20)+o('%'))}`]},
      {title:'Från wattimmar till kronor',label:'Elevernas tur',
        body:`<p>Använd 32 Wh och 80 Wh från grafen och anta ett elpris på 2,00 kr/kWh.</p>${question('Omvandla till kWh. Beräkna energikostnaden för var och en av lamporna efter fyra timmar.')}`,
        steps:[`${eq(quantity(32,wh),quantity('0,032',kwh))}${eq(quantity(80,wh),quantity('0,080',kwh))}`,`${eq(n('0,032')+o('·')+n('2,00')+u('kr'),quantity('0,064',u('kr')))}${eq(n('0,080')+o('·')+n('2,00')+u('kr'),quantity('0,160',u('kr')))}<p>Ungefär 6 respektive 16 öre.</p>`]},
      {title:'Vilket samband behöver du först?',label:'Minitavlor · välj storhet',
        body:question('Välj vad du skulle räkna ut först i varje fall. En boll byter höjd, en motor lyfter en last och en lampa lyser flera timmar. Motivera vilken information du behöver.'),
        steps:['<p>För bollen kan höjdskillnaden ge ändrad lägesenergi. För motorn avgör syftet vilken effekt som är nyttig. För lampan ger effekten och lystiden den använda energin.</p>']},
      {title:'Hitta felet i enhetskedjan',label:'Förklara för en kamrat',
        body:question('En elev säger att en lampa på 20 W som lyser i två timmar använder 40 W. Skriv rätt enhet och förklara vilken storhet som är oförändrad under tiden.'),
        steps:[`${eq(E,quantity(20,watt)+o('·')+quantity(2,hours),quantity(40,wh))}<p>Effekten är 20 W under hela tiden. Energin ökar med 20 Wh varje timme.</p>`]}
    ],
    book:{exercisePages:'s. 196–199',exitIntro:'Svara enskilt. Använd avsnittsövningarna under målen för riktad repetition och den gemensamma listan på arbetsbilden för bokpasset.',
      body:`<p>Fortsätt där du slutade och gör klart <strong>alla uppgifter ${tasks}</strong> på s. 196–199. Börja med effekt och verkningsgrad och avsluta uppgifterna du har kvar från förra passet. Gör klart resten hemma.</p>`,
      summary:[[2,'Energi är effekt gånger tid.'],[3,'Verkningsgraden anger nyttig andel.'],[4,'Använd kWh när priset anges per kWh.']]},connect
  });
})();
