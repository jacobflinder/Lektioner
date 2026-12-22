(() => {
  'use strict';
  const { question, graph, picture, eq, f, u, v, n, o, mul, quantity, decimal, publish } = window.Fy1Force;
  const W = v('W'), E = o('Δ')+v('E'), P = v('P'), eta = v('η');
  const J = u('J'), N = u('N'), watt = u('W'), s = u('s');
  const ramps = `<div id="review-ramps" class="panel chapter-model">
    <svg viewBox="0 0 396 191" role="img" aria-label="En fyra meter lång ramp och en två meter lång ramp når samma höjd på en meter.">
      <defs><marker id="ramp-force-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#ad531c"/></marker></defs>
      <path d="M21 139H381 M38.62 139L271 79 374.92 139" fill="none" stroke="#69868e" stroke-width="3"/>
      <path id="ramp-selected" fill="none" stroke="#08788b" stroke-width="5"/>
      <path d="M271 81v56m-4-50 4-6 4 6m-8 44 4 6 4-6" fill="none" stroke="#69868e" stroke-width="1.7"/>
      <g id="ramp-box"><rect x="-16" y="-21" width="32" height="20" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
        <path id="ramp-force" fill="none" stroke="#ad531c" stroke-width="3" marker-end="url(#ramp-force-tip)" hidden/></g>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text x="88" y="168">Lång · 4,0 m</text><text x="285" y="168">Kort · 2,0 m</text><text x="214" y="130">1,0 m</text>
      </g>
    </svg>
    <label for="review-ramp-choice">Välj ramp</label>
    <select id="review-ramp-choice"><option value="long">4,0 m</option><option value="short">2,0 m</option></select>
    <button class="primary" type="button" aria-expanded="false">Kontrollera kraft och arbete</button>
    <output aria-live="polite"></output>
  </div>`;
  const spring = graph({id:'extra-spring-plot',title:'Kraft i newton mot fjäderns förlängning i meter. Slutpunkten ändras med reglaget.',
    xMax:.2,yMax:20,xTicks:[0,.05,.1,.15,.2],yTicks:[0,5,10,15,20],xLabel:'s (m)',yLabel:'Fₛ (N)',
    overlay:'<polygon id="extra-spring-area" fill="#bddbe3" hidden/><polyline id="extra-spring-line" fill="none" stroke="#08788b" stroke-width="4"/>'});
  const springPanel = `<div id="extra-spring" class="panel chapter-model">${spring.svg}
    <label for="extra-length">Förlängning <strong id="extra-length-label"></strong></label>
    <input id="extra-length" type="range" min="10" max="20" step="5" value="10">
    <button class="primary" type="button" aria-expanded="false">Kontrollera arbetet</button>
    <output aria-live="polite"></output>
  </div>`;
  const pendulum = `<div id="review-pendulum" class="panel chapter-model">
    <svg viewBox="0 0 396 212" role="img" aria-label="En pendel och två energistaplar. Välj ett pendelläge och visa hur lägesenergi och rörelseenergi fördelas.">
      <path d="M25 55h164 M106 55v110 M28.22 132.78A110 110 0 0 0 183.78 132.78 M24 165h349" fill="none" stroke="#69868e" stroke-width="1.5" stroke-dasharray="5 5"/>
      <path d="M241 147h114" stroke="#69868e" stroke-width="2"/>
      <path d="M241 56h114" stroke="#69868e" stroke-width="1.5" stroke-dasharray="4 5"/>
      <line id="pendulum-string" x1="106" y1="55" stroke="#173b48" stroke-width="2.5"/>
      <circle cx="106" cy="55" r="5" fill="#173b48"/>
      <circle id="pendulum-bob" r="11" fill="#08788b"/>
      <g id="pendulum-bars" hidden><rect id="pendulum-ep" x="245" width="37" fill="#ad531c"/><rect id="pendulum-ek" x="311" width="37" fill="#08788b"/></g>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text x="106" y="23" text-anchor="middle">Släpps från vila</text><text x="38" y="190">Nollnivå</text>
        <text x="247" y="42">Energi</text><text x="252" y="190">Eₚ</text><text x="320" y="190">Eₖ</text>
      </g>
    </svg>
    <label for="pendulum-angle">Pendelläget <strong id="pendulum-position"></strong></label>
    <input type="range" id="pendulum-angle" min="-45" max="45" step="5" value="-45">
    <button class="primary" type="button" aria-expanded="false">Kontrollera energivärdena</button>
    <output aria-live="polite"></output>
  </div>`;
  const hoist = picture(`<svg viewBox="0 0 396 192" role="img" aria-label="Motorn tillförs 150 joule på fem sekunder och lyfter en låda på fem kilogram två meter.">
    <rect x="154" y="26" width="91" height="34" rx="6" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
    <path d="M38 43h98m-8-6 8 6-8 6 M198 60v77 M60 159h266 M271 152V82m-5 7 5-7 5 7" fill="none" stroke="#69868e" stroke-width="2.5"/>
    <rect x="174" y="136" width="48" height="22" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
    <g fill="#173b48" font-family="system-ui" font-size="16">
      <text x="45" y="30">150 J</text><text x="174" y="48">Motor</text><text x="281" y="117">2,0 m</text><text x="175" y="182">5,0 kg</text><text x="45" y="68">5,0 s</text>
    </g>
  </svg>`, 'Energiflödet går in till motorn. Endast en del av den tillförda energin går till lyftet.');

  function connect() {
    const ramp = document.querySelector('#review-ramps'), route = ramp.querySelector('select');
    const springModel = document.querySelector('#extra-spring'), length = springModel.querySelector('input');
    const pendulumModel = document.querySelector('#review-pendulum'), angle = pendulumModel.querySelector('input');
    const explored=new Set();
    function updateRamp(show) {
      const long = route.value === 'long';
      const x = long ? 38.62 : 374.92, distance = long ? 4 : 2;
      const degrees = Math.asin(1/distance)*180/Math.PI*(long ? -1 : 1);
      ramp.querySelector('#ramp-selected').setAttribute('d',`M${x} 139L271 79`);
      ramp.querySelector('#ramp-box').setAttribute('transform',`translate(${(271+x)/2} 109) rotate(${degrees})`);
      const arrow = ramp.querySelector('#ramp-force');
      arrow.setAttribute('d',long ? 'M15 -11h32' : 'M-15 -11h-64');
      arrow.toggleAttribute('hidden',!(show||explored.has(ramp)));
      ramp.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(show ? `Kraft ${120/distance} N parallellt med rampen. Arbete 120 J.` : '');
    }
    function updateSpring(show) {
      const cm = Number(length.value), meters = cm/100;
      springModel.querySelector('#extra-length-label').innerHTML = window.Fy1Force.energyMath.text(`${cm} cm`);
      length.setAttribute('aria-valuetext', `${cm} centimeter`);
      springModel.querySelector('#extra-spring-line').setAttribute('points',spring.poly([[0,0],[meters,cm]]));
      const area = springModel.querySelector('#extra-spring-area');
      area.setAttribute('points',spring.poly([[0,0],[meters,cm],[meters,0]]));
      area.toggleAttribute('hidden',!(show||explored.has(springModel)));
      springModel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(show ? `Triangelns area ger ${decimal(meters*cm/2)} J.` : '');
    }
    function updatePendulum(show) {
      const degrees = Number(angle.value), radians = degrees*Math.PI/180;
      const x = 106+110*Math.sin(radians), y = 55+110*Math.cos(radians);
      const bob = pendulumModel.querySelector('#pendulum-bob'), string = pendulumModel.querySelector('#pendulum-string');
      for (const [element, keyX, keyY] of [[bob,'cx','cy'],[string,'x2','y2']]) {
        element.setAttribute(keyX,x);
        element.setAttribute(keyY,y);
      }
      const position = degrees === 0 ? 'botten' : `${Math.abs(degrees)}° ${degrees<0?'vänster':'höger'}`;
      pendulumModel.querySelector('#pendulum-position').innerHTML = degrees === 0 ? 'botten' : '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>'+Math.abs(degrees)+'</mn><mo>°</mo></mrow></math> '+(degrees<0?'vänster':'höger');
      angle.setAttribute('aria-valuetext',position);
      const percent = 100*(1-Math.cos(radians))/(1-Math.cos(Math.PI/4));
      for (const [type,value] of [['ep',percent],['ek',100-percent]]) {
        const bar = pendulumModel.querySelector('#pendulum-'+type), height = 91*value/100;
        bar.setAttribute('height',height);
        bar.setAttribute('y',147-height);
      }
      pendulumModel.querySelector('#pendulum-bars').toggleAttribute('hidden',!(show||explored.has(pendulumModel)));
      pendulumModel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(show ? `Lägesenergi ${Math.round(percent)} %. Rörelseenergi ${Math.round(100-percent)} %.` : '');
    }
    for (const [panel, control, eventName, start, update] of [
      [ramp,route,'change','long',updateRamp],[springModel,length,'input','10',updateSpring],
      [pendulumModel,angle,'input','-45',updatePendulum]
    ]) {
      const button = panel.querySelector('button');
      const label = button.textContent;
      function render(show) {
        button.setAttribute('aria-expanded',show);
        button.textContent = show ? 'Dölj återkopplingen' : label;
        update(show);
      }
      control.addEventListener(eventName,()=>{explored.add(panel);render(false);});
      button.addEventListener('click',()=>render(button.getAttribute('aria-expanded') === 'false'));
      panel.closest('.slide').addEventListener('lesson:reset',()=>{control.value=start;explored.delete(panel);render(false);});
      render(false);
    }
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Extra övning – arbete, energi och effekt',
    goals:[
      {text:'Välja och använda en kraftkomposant eller en kraftgraf för att beräkna arbete.',exercises:'506, 510 och 513–514.',check:'Med samma höjd kan en ideal ramp göras dubbelt så lång. Hur ändras kraften längs rampen och arbetet mot tyngden?',answer:'<p>Halva kraften räcker längs den dubbla sträckan. Arbetet blir lika stort.</p>'},
      {text:'Jämföra läges- och rörelseenergi mellan lägen i en rörelse.',exercises:'515–518, 520, 522 och 524.',check:'Var har en pendel störst rörelseenergi om friktionen försummas?',answer:'<p>I den lägsta punkten. Där är lägesenergin minst.</p>'},
      {text:'Välja mellan arbete, effekt och verkningsgrad när energi överförs.',exercises:'525–532.',check:'Ett lyft tar hälften så lång tid och får samma nyttiga energi. Vad händer med den nyttiga medeleffekten?',answer:'<p>Den fördubblas eftersom samma energiändring sker på halva tiden.</p>'}
    ],
    start:{title:'Vilket samband behöver du?',body:question('Skriv vad du först skulle rita om uppgiften handlar om en ramp, en fjäder eller en motor. Välj sedan det område du vill räkna vidare på.')},
    activity:[
      {title:'Två vägar till samma höjd',label:'Jämför kraftpilarna',
        body:`<p>Lådan har tyngden 120 N. Den förs uppför rampen med konstant fart och utan friktion. Dragkraften är parallell med rampen.</p>${question('Förutsäg vilken ramp som kräver störst dragkraft. Beräkna först arbetet mot tyngden och dela sedan med rampens längd. Växla mellan ramperna för att kontrollera.')}`,
        side:ramps,steps:[`${eq(W,mul(quantity(120,N),quantity('1,0',u('m'))),quantity(120,J))}<p>Dela 120 J med rampens längd. Det ger 30 N för den långa rampen och 60 N för den korta.</p>`]},
      {title:'Dubbla fjäderns förlängning',label:'Förutsäg grafens area',
        body:`<p>Med fjäderkonstanten 100 N/m stiger kraften linjärt. Arean under F–s-grafen ger arbetet.</p>${question('Jämför 10 cm och 20 cm. Hur ändras triangelns bas och höjd? Förutsäg och beräkna areorna före ändring av reglaget. Kontrollera sedan arbetet.')}`,side:springPanel,
        steps:[`${eq(f(mul(quantity('0,10',u('m')),quantity(10,N)),n(2)),quantity('0,50',J))}${eq(f(mul(quantity('0,20',u('m')),quantity(20,N)),n(2)),quantity('2,0',J))}<p>Både basen och höjden fördubblas. Arbetet blir fyra gånger så stort.</p>`]},
      {title:'Var har pendeln störst fart?',label:'Byt läge i modellen',
        body:`<p>Vi väljer nollnivån i botten och försummar friktion. Då är summan av lägesenergi och rörelseenergi konstant.</p>${question('Förutsäg energifördelningen i vänster vändläge, i botten och i höger vändläge. Prova sedan även två lägen med samma höjd på var sin sida.')}
          <p><a href="https://www.geogebra.org/m/jtagvga4">Öppna originalets pendeldemo i GeoGebra</a></p>`,side:pendulum},
      {title:'Från motor till lyft',label:'EPA · en figur, två svar',
        body:`<p>Använd uppgifterna i figuren och g = 9,82 m/s². Enskilt räknar du först ut den nyttiga energin.</p>${question('Jämför sedan i par. Beräkna verkningsgraden och den tillförda medeleffekten. Vilka tal använder ni i respektive kvot?')}`,side:hoist,
        steps:[`${eq(E, mul(n('5,0'),n('9,82'),quantity('2,0',u('m'))),quantity('98,2',J))}<p>Detta är den nyttiga ökningen av lägesenergin.</p>`,
          `${eq(eta,f(quantity('98,2',J),quantity(150,J)))}<p>Verkningsgraden är ungefär 65 %.</p>${eq(P,f(quantity(150,J),quantity('5,0',s)),quantity(30,watt))}`]},
      {title:'Välj din räkneväg',label:'Förklara ditt första steg',
        body:`${question('Välj en uppgift du fastnat på. Rita situationen och skriv vad som är givet och sökt. Visa en kamrat var i figuren du läser av den storhet som behövs i ditt första samband.')}
          <p><a href="https://youtu.be/q3C9b6ofLKI">Repetera med Energiprincipen fortsätter</a></p>`}
    ],
    book:{exercisePages:'s. 167, 174 och 179',body:'<p>Arbeta klart med de <strong>tidigare tilldelade uppgifterna 501–532</strong> på s. 167, 174 och 179. Börja i det område du valde på första bilden. Visa ett svar där man kan följa vägen från figur och samband till enhet.</p>',
      summary:[[2,'Samma höjd kan nås med olika kraft och sträcka.'],[3,'Arean under kraftgrafen ger arbetet.'],[4,'Lägesenergi växlar med rörelseenergi i pendeln.'],[5,'Effekt jämför energi med tid. Verkningsgrad jämför nyttig och tillförd energi.']]},
    connect
  });
})();
