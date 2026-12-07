(() => {
  'use strict';
  const { question, graph, picture, eq, f, u, v, n, o, sub, quantity, decimal, publish } = window.Fy1Force;
  const m = v('m'), speed = v('v'), mCart = sub(m,'v'), mBag = sub(m,'p'), v1 = sub(speed,1), v2 = sub(speed,2);
  const pBefore = sub(v('p'),'före'), pAfter = sub(v('p'),'efter'), kg = u('kg'), timeUnit = f(u('m'),u('s'));
  const cartsUrl = 'https://www.physicsclassroom.com/Physics-Interactives/Momentum-and-Collisions/Collision-Carts/Collision-Carts-Interactive';
  const cart = (x,y) => `<g transform="translate(${x} ${y})"><rect x="-38" y="-24" width="76" height="22" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/><circle cx="-23" cy="1" r="5" fill="#173b48"/><circle cx="23" cy="1" r="5" fill="#173b48"/></g>`;
  const bag = (x,y) => `<path transform="translate(${x} ${y})" d="M-15-17h30l4 15h-38Z" fill="#edc8aa" stroke="#ad531c" stroke-width="2"/>`;
  const setup = picture(`<svg viewBox="0 0 402 200" role="img" aria-label="Vagnen rullar åt höger på en plan bana. Påsen släpps lodrätt och efteråt rullar vagn och påse tillsammans.">
    <path d="M23 148H380 M196 42v123" fill="none" stroke="#69868e" stroke-width="2"/>
    ${cart(103,141)}${cart(295,141)}${bag(103,65)}${bag(295,119)}
    <path d="M103 71v35m-5-6 5 6 5-6 M103 171h55m-6-5 6 5-6 5 M294 171h39m-6-5 6 5-6 5" fill="none" stroke="#ad531c" stroke-width="2.5"/>
    <g fill="#173b48" font-size="16" font-family="system-ui"><text x="70" y="29">Före</text><text x="263" y="29">Efter</text><text x="114" y="192">v₁</text><text x="302" y="192">v₂</text></g>
  </svg>`, 'Välj vagnens rörelseriktning som positiv. Påsen har ingen hastighet längs banan före landningen.');
  const samples = [[0,.362],[1,.362],[2,.362],[2.5,.300],[3,.255],[4,.255],[5,.255]];
  const graphData = graph({id:'lab-momentum-plot',title:'Vagnens hastighet mot tid. En hög platå före påsen och en lägre när vagnen och påsen rullar tillsammans.',
    xMax:5,yMax:.4,xTicks:[0,1,2,3,4,5],yTicks:[0,.1,.2,.3,.4],yLabel:'v (m/s)',path:samples,
    overlay:'<path id="lab-graph-marker" fill="none" stroke="#ad531c" stroke-width="2" stroke-dasharray="5 4"/><circle id="lab-graph-dot" r="6" fill="#ad531c"/>'});
  const sampleModel = `<div id="lab-speed-sampling" class="panel chapter-model">${graphData.svg}
    <label for="lab-point">Välj mättid <strong id="lab-point-label"></strong></label>
    <input id="lab-point" type="range" min="0" max="6" step="1" value="0">
    <output aria-live="polite"></output></div>`;
  const collision = `<div id="lab-collision" class="panel chapter-model">
    <svg viewBox="0 0 402 208" role="img" aria-label="Vagnarna närmar sig varandra före stöten. Efter stöten visas deras rörelseriktningar i den valda stöttypen.">
      <defs><marker id="lab-collision-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#173b48"/></marker></defs>
      <path d="M25 92h352 M25 191h352" fill="none" stroke="#69868e" stroke-width="2"/>
      ${cart(123,85)}${cart(285,85)}
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="30" y="26">Före</text><text x="31" y="125">Efter</text><text x="97" y="48">+5 m/s</text><text x="268" y="48">−7 m/s</text></g>
      <path id="lab-before-a-arrow" d="M123 57h35" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#lab-collision-arrow)"/><path id="lab-before-b-arrow" d="M285 57h-49" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#lab-collision-arrow)"/>
      <g id="lab-collision-after" hidden>
        <g id="lab-left-cart">${cart(0,184)}</g><g id="lab-right-cart">${cart(0,184)}</g>
        <path id="lab-left-arrow" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#lab-collision-arrow)"/>
        <path id="lab-right-arrow" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#lab-collision-arrow)"/>
      </g>
    </svg>
    <label for="lab-collision-type">Typ av stöt</label>
    <select id="lab-collision-type"><option value="stick">Vagnarna fastnar</option><option value="elastic">Fullständigt elastisk</option></select>
    <button class="primary" type="button" aria-expanded="false">Kontrollera sluthastigheterna</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const model = document.querySelector('#lab-speed-sampling'), point = model.querySelector('input');
    function updateSample() {
      const [t,value] = samples[Number(point.value)], x = graphData.x(t), y = graphData.y(value);
      model.querySelector('#lab-graph-dot').setAttribute('cx',x);
      model.querySelector('#lab-graph-dot').setAttribute('cy',y);
      model.querySelector('#lab-graph-marker').setAttribute('d',`M${x} 194V${y}H55`);
      model.querySelector('#lab-point-label').innerHTML = window.Fy1Force.energyMath.text(`${decimal(t)} s`);
      point.setAttribute('aria-valuetext',`${decimal(t)} sekunder`);
      model.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(`Avläst hastighet ${new Intl.NumberFormat('sv-SE',{maximumFractionDigits:3}).format(value)} m/s.`);
    }
    point.addEventListener('input',updateSample);
    model.closest('.slide').addEventListener('lesson:reset',()=>{point.value='0'; updateSample();}); updateSample();

    const sim = document.querySelector('#lab-collision'), type = sim.querySelector('select'), button = sim.querySelector('button');
    let explored=false;
    function updateSimulation(shown) {
      const stick = type.value === 'stick', first = stick ? 162 : 123, second = stick ? 238 : 285;
      const [a,b] = stick ? [-2.2,-2.2] : [-9.4,2.6];
      sim.querySelector('#lab-left-cart').setAttribute('transform',`translate(${first} 0)`);
      sim.querySelector('#lab-right-cart').setAttribute('transform',`translate(${second} 0)`);
      sim.querySelector('#lab-left-arrow').setAttribute('d',`M${first} 150h${7*a}`);
      sim.querySelector('#lab-right-arrow').setAttribute('d',`M${second} 150h${7*b}`);
      sim.querySelector('#lab-collision-after').toggleAttribute('hidden',!(shown||explored));
      button.setAttribute('aria-expanded',shown);
      button.textContent = shown ? 'Dölj sluthastigheterna' : 'Kontrollera sluthastigheterna';
      sim.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? `A ${decimal(a)} m/s. B ${decimal(b)} m/s.` : '');
    }
    type.addEventListener('change',()=>{explored=true;updateSimulation(false);});
    button.addEventListener('click',()=>updateSimulation(button.getAttribute('aria-expanded') === 'false'));
    sim.closest('.slide').addEventListener('lesson:reset',()=>{type.value='stick';explored=false;updateSimulation(false);}); updateSimulation(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Laboration – impuls och rörelsemängd',
    goals:[
      {text:'Läsa av hastigheten före och efter en stöt ur ett v–t-diagram.',exercises:'Försök A · bokstöd 542.',check:'Varför läser vi av efter stöten först när påsen och vagnen rör sig tillsammans?',answer:'<p>Beräkningen använder deras gemensamma hastighet. Medan påsen glider kan den ha en annan hastighet än vagnen.</p>'},
      {text:'Bestämma påsens massa med bevarad horisontell rörelsemängd.',exercises:'Försök A · bokstöd 543 och 554.',check:'Vilket uttryck ger påsens massa från vagnens massa och de två avlästa hastigheterna?',answer:eq(mBag,f(mCart+v1,v2)+o('−')+mCart)},
      {text:'Jämföra beräknade och uppmätta sluthastigheter för två slags stötar.',exercises:'Försök B · bokstöd 547 och 555–556.',check:'Vilken ytterligare storhet bevaras vid en fullständigt elastisk stöt?',answer:'<p>Systemets rörelseenergi.</p>'}
    ],
    start:{title:'Kan vi väga en påse med en hastighetsgraf?',body:question('Se uppställningen. Rita hastigheten längs banan före och efter att påsen landar. Förutsäg om farten ökar, minskar eller är oförändrad.'),side:setup},
    activity:[
      {title:'Mät före och efter landningen',label:'Försök A · lärardemo',
        body:`<p>Använd en plan vagnbana, en vagn med hastighetsmätning, en mjuk påse och en våg. Väg vagnen. Testa sensorns positiva riktning. Starta mätningen, rulla vagnen och släpp påsen lodrätt en kort bit ovanför vagnen.</p>${question('Vilken del av grafen hör till landningen? Upprepa om påsen missar eller vagnen stannar. Spara tidsdiagrammet från ett försök där de fortsätter tillsammans.')}`},
      {title:'Välj två avläsningspunkter',label:'Försök A · graf och mätvärden',
        body:`<p>Figuren är en skiss av originalmätningen. Läs av hastigheten på var sin sida om stöten.</p>${question('Flytta markören från före till efter stöten. Välj ett värde på varje stabil del. Gör sedan samma avläsning i er egen graf.')}`,side:sampleModel},
      {title:'Räkna ut påsens massa',label:'Försök A · originalets metod',
        body:`<p>Påsen har ingen horisontell fart före landningen. Om yttre impuls längs banan är försumbar bevaras den horisontella rörelsemängden.</p>${question('Skriv rörelsemängden före och efter. Lös ut påsens massa och sätt in era värden före kontrollvägning.')}`,
        steps:[`${eq(pBefore,mCart+v1)}${eq(pAfter,o('(')+mCart+o('+')+mBag+o(')')+v2)}${eq(pBefore,pAfter)}`,
          `${eq(mBag,f(mCart+v1,v2)+o('−')+mCart)}<p>Med originalets vagnmassa 0,272 kg och de två avlästa hastigheterna får vi</p>${eq(mBag,f(n('0,272')+o('·')+n('0,362'),n('0,255'))+kg+o('−')+quantity('0,272',kg))}${eq(mBag+o('≈')+quantity('0,114',kg))}`]},
      {title:'Kontrollväg och förklara skillnaden',label:'Försök A · utvärdering',
        body:`<p>Väg påsen när beräkningen är klar. Jämför de två massorna. Originalets vägning gav cirka 0,476 kg.</p>${question('Förklara om en för tidig eller för sen avläsning ger för stor eller för liten beräknad massa i ert försök. Föreslå en förbättring du kan pröva.')}`,
        steps:['<p>För hög avläst sluthastighet ger för liten beräknad massa. Prova bättre fäste för påsen och tätare mätpunkter så att den gemensamma hastigheten framträder.</p>']},
      {title:'Räkna och jämför två stötar',label:'Försök B · datorlabb i par',
        body:`<p>Vagn A har massan 2,0 kg och farten +5,0 m/s. Vagn B har massan 3,0 kg och hastigheten −7,0 m/s. Kör samma startvärden i båda fallen.</p>${question('Beräkna sluthastigheterna för fastnande respektive elastisk stöt. Kontrollera sedan i figuren och mät i simuleringen.')}
          <p><a href="${cartsUrl}">Öppna originalets Collision Carts</a></p>`,side:collision},
      {title:'Hur stämmer beräkning och mätning?',label:'Försök B · jämför tabeller',
        body:question('Skriv beräknade och uppmätta hastigheter för A och B i en tabell. Jämför tecknen och undersök om differensen kan förklaras av simuleringens avrundning.'),
        steps:[`${eq(pBefore,quantity('−11',u('kg')+timeUnit))}${eq(speed,f(n('−11'),n(5))+timeUnit,quantity('−2,2',timeUnit))}<p>Vid fastnande har båda den gemensamma hastigheten.</p>`,
          `<p>Vid elastisk stöt är separationsfarten 12 m/s. Använd den tillsammans med rörelsemängden.</p>${eq(n(2)+sub(speed,'A')+o('+')+n(3)+sub(speed,'B'),n('−11'))}${eq(sub(speed,'B')+o('−')+sub(speed,'A'),n(12))}${eq(sub(speed,'A'),quantity('−9,4',timeUnit))}${eq(sub(speed,'B'),quantity('2,6',timeUnit))}`]}
    ],
    book:{title:'Redovisa laborationen',goalReferenceLabel:'Labbuppgifter och bokstöd',exercisePages:'s. 185 och 193–194',
      body:'<p>Redovisa <strong>Försök A och B</strong>. Visa v–t-grafen, valda avläsningspunkter, beräknad och vägd massa samt en konkret felkälla. Lägg till tabellen över båda stötarna med beräknade och uppmätta hastigheter. Fortsätt med kvarvarande uppgifter 533–558 på s. 185 och 193–194.</p>',
      summary:[[3,'Välj stabila delar före och efter stöten.'],[4,'Använd bevarad horisontell rörelsemängd.'],[6,'Jämför de två stötmodellerna.']]},connect
  });
})();
