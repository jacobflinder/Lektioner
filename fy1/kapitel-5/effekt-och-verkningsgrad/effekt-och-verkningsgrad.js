(() => {
  'use strict';
  const { question, picture, eq, f, n, u, v, o, sub, mul, quantity, publish } = window.Fy1Force;
  const P = v('P'), E = o('Δ')+v('E'), t = o('Δ')+v('t'), eta = v('η');
  const Pn = sub(P,'n'), Pt = sub(P,'t'), Wp = sub(v('W'),'p');
  const watt = u('W'), joule = u('J'), seconds = u('s'), mj = u('MJ'), kwh = u('kWh');
  const lifts = `<div id="power-lifts" class="panel chapter-model">
    <svg viewBox="0 0 396 220" role="img" aria-label="Två lika tunga lådor lyfts till samma höjd på sex respektive tolv sekunder.">
      <path d="M45 56H351 M45 167H351" stroke="#91aab1" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M113 56v111 M277 56v111" stroke="#a9bfc4" stroke-width="3"/>
      <path d="M53 56v111m-5-6 5 6 5-6M48 62l5-6 5 6" fill="none" stroke="#69868e" stroke-width="2"/>
      <rect id="power-fast" x="94" y="137" width="38" height="30" rx="5" fill="#08788b"/>
      <rect id="power-slow" x="258" y="137" width="38" height="30" rx="5" fill="#ad531c"/>
      <g fill="#173b48" font-family="system-ui" font-size="16" text-anchor="middle">
        <text x="198" y="37">Samma sluthöjd</text><text x="113" y="196">A · 6 s</text><text x="277" y="196">B · 12 s</text>
      </g>
    </svg>
    <label for="power-time">Tid efter start <strong id="power-time-label"></strong></label>
    <input id="power-time" type="range" min="0" max="12" value="0">
    <button class="primary" type="button" aria-expanded="false">Jämför effekterna</button>
    <output aria-live="polite"></output>
  </div>`;
  const lamp = picture(`<svg viewBox="0 0 396 171" role="img" aria-label="En 60 watts glödlampa lyser dygnet runt under alla veckans sju dygn.">
    <path d="M36 50a21 21 0 1 1 31 18v12H47V68A21 21 0 0 1 36 50Z M49 84h17 M53 91h9" fill="#f3d9a8" stroke="#a15e21" stroke-width="2"/>
    <text x="94" y="66" fill="#173b48" font-family="system-ui" font-size="23">60 W</text>
    ${['Mån','Tis','Ons','Tor','Fre','Lör','Sön'].map((day,i)=>`<rect x="${26+49*i}" y="106" width="46" height="19" rx="3" fill="#08788b"/><text x="${49+49*i}" y="148" text-anchor="middle" fill="#173b48" font-family="system-ui" font-size="15">${day}</text>`).join('')}
  </svg>`, 'Varje fält är ett helt dygn.');
  const flow = `<div id="power-split" class="panel chapter-model">
    <svg viewBox="0 0 396 206" role="img" aria-label="Tio watt matas till en lampa. Stapeln delas upp i ljus och värme när fördelningen visas.">
      <defs><clipPath id="power-bar-shape"><rect x="38" y="119" width="320" height="35" rx="7"/></clipPath></defs>
      <path d="M39 54h287m-9-7 9 7-9 7" fill="none" stroke="#173b48" stroke-width="3"/>
      <rect x="38" y="119" width="320" height="35" rx="7" fill="#d5e5e9"/>
      <g id="power-parts" clip-path="url(#power-bar-shape)" hidden>
        <rect id="power-light" x="38" y="119" height="35" fill="#08788b"/><rect id="power-heat" y="119" height="35" fill="#ad531c"/>
      </g>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text x="39" y="40">Tillförd effekt · 10 W</text>
        <text x="38" y="183" fill="#08788b">Ljus</text><text x="358" y="183" text-anchor="end" fill="#9c4617">Värme</text>
      </g>
    </svg>
    <label for="light-power">Effekt som blir ljus <strong id="light-power-label"></strong></label>
    <input id="light-power" type="range" min="0" max="10" value="4">
    <button class="primary" type="button" aria-expanded="false">Kontrollera effektvärdena</button>
    <output aria-live="polite"></output>
  </div>`;
  const elevator = picture(`<svg viewBox="0 0 396 221" role="img" aria-label="En hiss på 500 kilogram lyfts 15 meter på 120 sekunder. Motorn tillför 650 watt.">
    <path d="M169 39v143 M253 39v143 M154 182h114 M196 57v97" stroke="#69868e" stroke-width="2" fill="none"/>
    <rect x="177" y="13" width="68" height="29" rx="5" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
    <rect x="182" y="142" width="58" height="40" rx="5" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
    <rect x="182" y="43" width="58" height="40" rx="5" fill="#e6eff1" stroke="#69868e" stroke-dasharray="5 5"/>
    <path d="M279 62v100m-5-7 5 7 5-7M274 69l5-7 5 7" stroke="#69868e" stroke-width="2" fill="none"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="264" y="33">650 W</text><text x="293" y="117">15 m</text><text x="84" y="171">500 kg</text><text x="175" y="210">120 s</text></g>
  </svg>`, 'Nyttig effekt går till att öka hissens lägesenergi.');

  function connect() {
    const liftPanel = document.querySelector('#power-lifts'), time = liftPanel.querySelector('input');
    const flowPanel = document.querySelector('#power-split'), light = flowPanel.querySelector('input');
    function updateLifts(show) {
      const dt = Number(time.value);
      liftPanel.querySelector('#power-fast').setAttribute('y',137-111*Math.min(1,dt/6));
      liftPanel.querySelector('#power-slow').setAttribute('y',137-111*dt/12);
      liftPanel.querySelector('#power-time-label').innerHTML = window.Fy1Force.energyMath.text(`${dt} s`);
      time.setAttribute('aria-valuetext', `${dt} sekunder efter start`);
      liftPanel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(show ? 'Samma arbete på halva tiden. A har dubbelt så stor medeleffekt som B.' : '');
    }
    let splitExplored=false;
    function updateSplit(show) {
      const useful = Number(light.value), width = 32*useful;
      flowPanel.querySelector('#light-power-label').innerHTML = window.Fy1Force.energyMath.text(`${useful} W`);
      light.setAttribute('aria-valuetext', `${useful} watt ljus`);
      flowPanel.querySelector('#power-light').setAttribute('width',width);
      flowPanel.querySelector('#power-heat').setAttribute('x',38+width);
      flowPanel.querySelector('#power-heat').setAttribute('width',320-width);
      flowPanel.querySelector('#power-parts').toggleAttribute('hidden',!(show||splitExplored));
      flowPanel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(show ? `Ljus ${useful} W. Värme ${10-useful} W. Verkningsgrad ${10*useful} %.` : '');
    }
    for (const [panel, input, start, update] of [[liftPanel,time,'0',updateLifts],[flowPanel,light,'4',updateSplit]]) {
      const button = panel.querySelector('button');
      const label = button.textContent;
      function render(show) {
        button.setAttribute('aria-expanded',show);
        button.textContent = show ? 'Dölj återkopplingen' : label;
        update(show);
      }
      input.addEventListener('input',()=>{if(panel===flowPanel)splitExplored=true;render(false);});
      button.addEventListener('click',()=>render(button.getAttribute('aria-expanded') === 'false'));
      panel.closest('.slide').addEventListener('lesson:reset',()=>{input.value=start;if(panel===flowPanel)splitExplored=false;render(false);});
      render(false);
    }
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Effekt och verkningsgrad',
    goals:[
      {text:'Jämföra och beräkna effekt utifrån energiändring och tid.',exercises:'525 a, 526 och 529.',check:'Två personer lyfter samma last lika högt. Den ena använder halva tiden. Hur ändras arbetet och effekten?',answer:'<p>Arbetet blir lika stort. Halva tiden ger dubbla medeleffekten.</p>'},
      {text:'Beräkna energi från effekt och tid och omvandla mellan joule och kilowattimmar.',exercises:'527 och 532.',check:'Hur stor energi använder en apparat på 500 W under 2,0 h?',answer:eq(E,mul(quantity('0,50',u('kW')),quantity('2,0',u('h'))),quantity('1,0',kwh))+eq(quantity('1,0',kwh),quantity('3,6',mj))},
      {text:'Beräkna verkningsgrad som nyttig andel av den tillförda energin eller effekten.',exercises:'525 b, 528 och 530–532.',check:'En motor tillförs 500 W och levererar 400 W nyttig effekt. Vad blir verkningsgraden?',answer:eq(eta,f(quantity(400,watt),quantity(500,watt)),n('0,80'),n(80)+o('%'))}
    ],
    start:{title:'Samma trappa, olika tid',body:question('Du går uppför en trappa och tar sedan samma trappa snabbare. Vilken storhet ändras mest tydligt? Jämför först med en kamrat.')},
    activity:[
      {title:'Två lyft till samma höjd',label:'Jämför i figuren',
        body:`<p>Båda lyften ökar lägesenergin lika mycket. Medeleffekt är energiändring per tid. En watt är en joule per sekund.</p>${eq(P,f(E,t))}${question('Dra tidreglaget till 6 s. Var är lådorna? Vilket lyft har störst medeleffekt och hur många gånger större är den?')}`,side:lifts},
      {title:'Från watt till kilowattimme',label:'Välj enhet före beräkningen',
        body:`<p>Multiplicera båda leden i effektformeln med tiden. Watt gånger sekunder ger joule. Kilowatt gånger timmar ger kilowattimmar.</p>${eq(E,mul(P,t))}${question('Beräkna hur många joule som motsvarar 1 kWh. Vilket steg kräver att du använder 3 600?')}`,
        steps:[`${eq(quantity(1,kwh),mul(quantity(1000,watt),quantity(3600,seconds)))}${eq(quantity(1,kwh),quantity('3 600 000',joule),quantity('3,6',mj))}<p>En metrisk hästkraft är cirka 735,5 W. Det motsvarar ett lyft av 75 kg en meter på en sekund vid standardvärdet för tyngdaccelerationen.</p>`]},
      {title:'Glödlampan som lyser hela veckan',label:'Genomarbetat originalexempel · 527',
        body:`<p>Lampan i figuren lyser dygnet runt i en vecka. Elpriset i uppgiften är 1,30 kr/kWh.</p>${question('Beräkna först energin i joule. Omvandla sedan till kWh och räkna ut kostnaden. Jämför räknegången med en kamrat före visning.')}`,side:lamp,
        steps:[`${eq(t,mul(n(7),n(24),n(60),quantity(60,seconds)),quantity('604 800',seconds))}${eq(E,mul(P,t))}${eq(E,mul(quantity(60,watt),quantity('604 800',seconds)))}${eq(E,quantity('36 288 000',joule),quantity('36,288',mj))}`,
          `${eq(E,f(quantity('36,288',mj),quantity('3,6',f(mj,kwh))),quantity('10,08',kwh))}${eq(mul(quantity('10,08',kwh),quantity('1,30',f(u('kr'),kwh))),quantity('13,104',u('kr')))}<p>Kostnaden blir ungefär 13 kr.</p>`]},
      {title:'Vilken del av energin är nyttig?',label:'Välj vad du vill få ut',
        body:`<p>Verkningsgraden är den nyttiga andelen av det som tillförs. Med effekt i täljare och nämnare jämför vi samma tidsintervall. I en lampa som ska lysa räknar vi ljuset som nyttigt.</p>${eq(eta,f(sub('<mrow>'+E+'</mrow>','nyttig'),sub('<mrow>'+E+'</mrow>','tillförd')))}${eq(eta,f(Pn,Pt))}${question('Om målet är att värma ett rum med ett elelement, vilken energi räknas då som nyttig? Motivera ditt val.')}`,
        steps:['<p>Termisk energi är den nyttiga energin när syftet är att värma rummet. Om all tillförd energi värmer rummet är verkningsgraden för just det syftet 100 %.</p>']},
      {title:'Fördela lampans 10 watt',label:'Förutsäg och pröva',
        body:`<p>I modellen blir hela den tillförda effekten ljus eller värme. Stapelns hela bredd är 10 W.</p>${question('Börja med 4 W ljus. Förutsäg värmeeffekten och verkningsgraden. Ändra sedan till 7 W ljus och jämför staplarna.')}`,side:flow},
      {title:'Beräkna hissens verkningsgrad',label:'Genomarbetat originalexempel · 531',
        body:`<p>Utgå från figuren och använd g = 9,82 m/s². Den nyttiga effekten går till lyftet.</p>${question('Beräkna först arbetet för att lyfta hissen. Vilken effekt ska sedan stå i täljaren när du räknar verkningsgraden?')}`,side:elevator,
        steps:[`${eq(Wp,v('m')+v('g')+v('h'))}${eq(Wp,mul(n(500),n('9,82'),quantity(15,u('m'))),quantity('73 650',joule))}${eq(Pn,f(Wp,t),f(quantity('73 650',joule),quantity(120,seconds)))}${eq(Pn,quantity('613,75',watt))}`,
          `${eq(eta,f(Pn,Pt),f(quantity('613,75',watt),quantity(650,watt)))}<p>Verkningsgraden är ungefär 94 %. Den övriga effekten går främst till värme.</p>`]},
      {title:'Mer effekt utan högre fart',label:'Minitavlor · samma fart i en backe',
        body:`<p>En bil håller samma fart på plan väg och på väg uppför en backe. Anta att effekten för att övervinna motstånden är densamma.</p>${question('Rita två energipilar. Vilken extra energiändring ska motorn åstadkomma i backen? Förklara varför högre effekt behövs trots samma fart.')}`,
        steps:['<p>Motorn måste också öka lägesenergin i backen. Den extra nyttiga effekten är höjdenergiändringen delad med tiden. Rörelseenergin är konstant när farten är konstant.</p>']}
    ],
    book:{exercisePages:'s. 179',body:'<p>Läs s. 175–179 och gör <strong>alla uppgifter 525–532</strong> på s. 179. Börja med 525–528 och fortsätt med 529–532. Om klassen redan gjort 527 och 531, markera dem och använd lösningarna när du räknar vidare. Gör klart resten hemma.</p>',
      summary:[[2,'Effekt är energiändring per tid.'],[3,'Omvandla mellan kWh och joule.'],[5,'Verkningsgrad är nyttig andel av det tillförda.'],[7,'Beräkna hissens nyttiga effekt och sedan verkningsgraden.']]},
    connect
  });
})();
