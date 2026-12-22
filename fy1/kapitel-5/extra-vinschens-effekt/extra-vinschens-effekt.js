(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, quantity, decimal, publish } = window.Fy1Force;
  const P = v('P'), Pn = sub(P,'n'), Pt = sub(P,'t'), t = o('Δ')+v('t'), eta = v('η');
  const useful = sub(v('E'),'n'), input = sub(v('E'),'t');
  const J = u('J'), watt = u('W'), seconds = u('s');
  const motor = '<rect x="77" y="23" width="84" height="32" rx="6" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>';
  const setup = picture(`<svg viewBox="0 0 420 187" role="img" aria-label="En vinsch tillförs 120 watt och lyfter en last på 20 kilogram två meter.">
    ${motor}<path d="M118 55v78 M45 155h297 M170 71v64m-6-6 6 6 6-6M164 77l6-6 6 6" fill="none" stroke="#69868e" stroke-width="2"/>
    <rect x="91" y="130" width="54" height="25" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
    <g fill="#173b48" font-size="17" font-family="system-ui"><text x="92" y="45">Vinsch</text><text x="179" y="105">2,0 m</text><text x="89" y="180">20 kg</text><text x="182" y="45">Tillförd effekt 120 W</text></g>
  </svg>`, 'Lasten startar och slutar i vila.');
  const lift = `<div id="winch-model" class="panel chapter-model">
    <svg viewBox="0 0 420 217" role="img" aria-label="Lastens läge vid vald tid och energin som nyttig energi eller annan energi för hela lyftet.">
      ${motor}<path id="winch-cable" d="M118 55V150" stroke="#173b48" stroke-width="2"/>
      <path d="M49 85h127 M49 173h127" fill="none" stroke="#91aab1" stroke-width="2" stroke-dasharray="5 5"/>
      <rect id="winch-load" x="94" y="150" width="48" height="23" rx="5" fill="#08788b"/>
      <g id="winch-energy-bars" hidden>
        <rect x="207" y="96" width="90" height="25" fill="#08788b"/><rect id="winch-other" x="297" y="96" height="25" fill="#ad531c"/>
        <g fill="#173b48" font-size="16" font-family="system-ui"><text x="207" y="145">Nyttig</text><text x="297" y="145">Övrig</text></g>
      </g>
      <g fill="#173b48" font-size="17" font-family="system-ui"><text x="92" y="45">Vinsch</text><text x="207" y="77">Energi för hela lyftet</text><text x="65" y="198">Lastens läge</text></g>
    </svg>
    <label for="winch-eta">Verkningsgrad <strong id="winch-eta-value"></strong></label>
    <input id="winch-eta" type="range" min="50" max="75" step="25" value="50">
    <label for="winch-time">Tid från start <strong id="winch-time-value"></strong></label>
    <input id="winch-time" type="range" min="0" max="7" step="0.5" value="0">
    <button class="primary" type="button" aria-expanded="false">Visa tiden och energin</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const panel = document.querySelector('#winch-model'), efficiency = panel.querySelector('#winch-eta');
    const time = panel.querySelector('#winch-time'), button = panel.querySelector('button');
    const energy = 20*9.82*2;
    let explored=false;
    function update(revealed) {
      const percent = Number(efficiency.value), elapsed = Number(time.value), ratio = percent/100;
      const duration = energy/(120*ratio), totalEnergy = energy/ratio;
      const y = 150-88*Math.min(elapsed/duration,1);
      panel.querySelector('#winch-cable').setAttribute('d',`M118 55V${y}`);
      panel.querySelector('#winch-load').setAttribute('y',y);
      panel.querySelector('#winch-eta-value').innerHTML = window.Fy1Force.energyMath.text(`${percent} %`);
      panel.querySelector('#winch-time-value').innerHTML = window.Fy1Force.energyMath.text(`${decimal(elapsed)} s`);
      efficiency.setAttribute('aria-valuetext', `${percent} procent`);
      time.setAttribute('aria-valuetext', `${decimal(elapsed)} sekunder`);
      panel.querySelector('#winch-other').setAttribute('width',90*(1/ratio-1));
      panel.querySelector('#winch-energy-bars').toggleAttribute('hidden',!(revealed||explored));
      button.setAttribute('aria-expanded',revealed);
      button.textContent = revealed ? 'Dölj tiden och energin' : 'Visa tiden och energin';
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(revealed ? `Hela lyftet tar ${decimal(duration)} s. Nyttig energi ${decimal(energy)} J av ${decimal(totalEnergy)} J tillförd.` : '');
    }
    efficiency.addEventListener('input',()=>{explored=true;update(false);});
    time.addEventListener('input',()=>{explored=true;update(false);});
    button.addEventListener('click',()=>update(button.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{efficiency.value='50'; time.value='0';explored=false;update(false);});
    update(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Extra övning – vinschens effekt',
    goals:[
      {text:'Bestämma den nyttiga energin när en last lyfts.',exercises:'526 och 528–531.',check:'Vad behöver du veta för att beräkna ökningen av lastens lägesenergi?',answer:'<p>Lastens massa, höjdskillnaden och tyngdaccelerationen.</p>'},
      {text:'Använda verkningsgraden för att skilja nyttig effekt från tillförd effekt.',exercises:'525 b, 528 och 530–532.',check:'En motor tillförs 200 W och har verkningsgraden 75 %. Vilken är dess nyttiga effekt?',answer:eq(Pn,quantity(150,watt))},
      {text:'Beräkna lyfttid och tillförd energi från effekt och verkningsgrad.',exercises:'525 a, 527 och 531–532.',check:'En nyttig energi på 240 J överförs med den nyttiga effekten 60 W. Hur länge tar överföringen?',answer:eq(t,quantity('4,0',seconds))}
    ],
    start:{title:'Vad ändras när vinschen blir effektivare?',body:question('Samma last ska lyftas till samma höjd med 120 W tillförd effekt. Välj vad du tror händer med tiden och den tillförda energin när verkningsgraden ökar.'),side:setup},
    activity:[
      {title:'Samma last, samma höjd',label:'Läs av figuren',
        body:`<p>Använd <i>g</i> = 9,82 m/s². Den nyttiga energin är lastens ökning av lägesenergi.</p>${question('Markera vad som är givet i figuren. Beräkna den nyttiga energin innan du går vidare.')}`,side:setup,
        steps:[`${eq(useful,v('m')+v('g')+o('Δ')+v('h'))}${eq(useful,n(20)+o('·')+n('9,82')+o('·')+quantity('2,0',u('m')),quantity('392,8',J))}`]},
      {title:'Hur mycket effekt går till lyftet?',label:'Genomarbetat exempel',
        body:`<p>Verkningsgraden anger nyttig andel av den tillförda effekten. Vinschen har först verkningsgraden 50 %.</p>${eq(eta,f(Pn,Pt))}${question('Lös ut den nyttiga effekten. Vilken effekt får du använda tillsammans med lastens 392,8 J för att räkna lyfttiden?')}`,
        steps:[`${eq(Pn,eta+Pt,n('0,50')+o('·')+quantity(120,watt),quantity(60,watt))}${eq(t,f(useful,Pn),f(quantity('392,8',J),quantity(60,watt)))}${eq(t+o('≈')+quantity('6,5',seconds))}`]},
      {title:'Jämför två verkningsgrader',label:'Ställ in samma tid i figuren',
        body:`<p>Lasten lyfts från vila till samma slutnivå i båda fallen. Stapelns hela bredd är energin som tillförs under hela lyftet.</p>${question('Ställ tiden på 4,5 s. Jämför lastens läge vid 50 % och 75 %. Förutsäg vad som händer med den nyttiga delen och hela stapeln innan du ändrar verkningsgraden.')}`,side:lift},
      {title:'Räkna på det effektivare lyftet',label:'Elevernas tur',
        body:`<p>Använd 75 % och samma tillförda effekt. När lyfttiden är känd får du den tillförda energin med effekt gånger tid.</p>${question('Beräkna nyttig effekt, lyfttid och tillförd energi. Behåll oavrundad tid i sista ledet och kontrollera sedan mot modellen.')}`,
        steps:[`${eq(Pn,n('0,75')+o('·')+quantity(120,watt),quantity(90,watt))}${eq(t,f(quantity('392,8',J),quantity(90,watt)))}${eq(t+o('≈')+quantity('4,4',seconds))}`,
          `${eq(input,Pt+o('·')+t,f(useful,eta))}${eq(input,f(quantity('392,8',J),n('0,75')))}${eq(input+o('≈')+quantity(524,J))}`]},
      {title:'Förklara den kortare energistapeln',label:'EPA · motivera med modellen',
        body:question('Skriv en mening var för tid, nyttig energi och tillförd energi. Jämför med en kamrat. Förklara för klassen varför den nyttiga delen av stapeln har samma längd.'),
        steps:['<p>Samma massa och höjd ger samma ökning av lägesenergin. Högre verkningsgrad ger högre nyttig effekt här, så lyftet tar kortare tid. Samma tillförda effekt under kortare tid ger mindre tillförd energi.</p>']}
    ],
    book:{exercisePages:'s. 179',body:'<p>Arbeta vidare med <strong>tidigare tilldelade 525–532</strong> på s. 179. Välj först en uppgift där du behöver skilja på det nyttiga och det tillförda. Rita energivägen och skriv vad varje storhet mäter.</p>',summary:[[2,'Bestäm det nyttiga arbetet.'],[3,'Relatera nyttig och tillförd effekt.'],[5,'Räkna tid och tillförd energi.']]},connect
  });
})();
