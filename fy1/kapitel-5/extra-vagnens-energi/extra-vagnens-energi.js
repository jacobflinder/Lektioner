(() => {
  'use strict';
  const { question, graph, picture, eq, f, n, u, v, o, sub, p, quantity, decimal, publish } = window.Fy1Force;
  const m = v('m'), speed = v('v'), g = v('g'), h = v('h'), W = v('W');
  const Ek = sub(v('E'),'k'), Ep = sub(v('E'),'p');
  const square = value => p(value,n(2));
  const rootOf = value => `<msqrt>${value}</msqrt>`;
  const J = u('J'), meters = u('m'), speedUnit = f(meters,u('s'));
  const track = picture(`<svg viewBox="0 0 420 203" role="img" aria-label="Vagnen accelererar mellan A och B på plan bana. Därefter rullar den från B uppför rampen mot C.">
    <path d="M37 139H253l122-87" fill="none" stroke="#08788b" stroke-width="4"/>
    <path d="M37 139H386 M376 54v85" fill="none" stroke="#91aab1" stroke-dasharray="5 5"/>
    <rect x="55" y="107" width="48" height="24" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
    <circle cx="66" cy="134" r="5" fill="#173b48"/><circle cx="93" cy="134" r="5" fill="#173b48"/>
    <path d="M61 169h192 M61 163v12 M253 163v12" fill="none" stroke="#ad531c" stroke-width="2"/>
    <g fill="#173b48" font-size="17" font-family="system-ui"><text x="56" y="99">A</text><text x="245" y="126">B</text><text x="363" y="42">C</text><text x="120" y="192">4,0 m</text><text x="275" y="157">Nollnivå</text></g>
  </svg>`, 'Drivkraften verkar bara på plansträckan A–B.');
  const forceGraph = graph({id:'cart-force-graph',title:'Kraft i newton mot förflyttning i meter. Toppen ligger vid två meter.',
    xMax:4,yMax:8,xTicks:[0,1,2,3,4],yTicks:[0,2,4,6,8],yLabel:'Fₛ (N)',xLabel:'s (m)',
    overlay:'<polygon id="cart-work-area" fill="#b9dae3" hidden/><polyline id="cart-force-line" fill="none" stroke="#08788b" stroke-width="4"/>'});
  const model = `<div id="cart-work" class="panel chapter-model">${forceGraph.svg}
    <label for="cart-peak">Största kraften</label>
    <select id="cart-peak"><option value="4">4 N</option><option value="8">8 N</option></select>
    <button class="primary" type="button" aria-expanded="false">Kontrollera arbetet</button>
    <output aria-live="polite"></output></div>`;

  const turn = `<div id="cart-turn" class="panel chapter-model">
    <svg viewBox="0 0 408 187" role="img" aria-label="Vagnen vänder på rampen. Vändpunkten följer den valda toppkraften.">
      <path d="M26 145H94l275-110" fill="none" stroke="#08788b" stroke-width="4"/>
      <path d="M25 145H378" stroke="#69868e" stroke-width="1.7" stroke-dasharray="5 5"/>
      <g id="cart-turn-point" hidden>
        <path id="cart-turn-guide" fill="none" stroke="#ad531c" stroke-width="2" stroke-dasharray="5 4"/>
        <circle id="cart-tip" r="8" fill="#ad531c"/>
      </g>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="88" y="170">B</text><text x="299" y="170">Nollnivå</text></g>
    </svg>
    <label for="turn-force">Toppkraft på plansträckan</label>
    <select id="turn-force"><option value="4">4 N</option><option value="8">8 N</option></select>
    <button class="primary" type="button" aria-expanded="false">Kontrollera vändhöjd och fart</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const panel = document.querySelector('#cart-work'), peak = panel.querySelector('select');
    const show = panel.querySelector('button'), area = panel.querySelector('#cart-work-area');
    let workExplored=false,hillExplored=false;
    function update(revealed) {
      const force = Number(peak.value);
      const points = forceGraph.poly([[0,0],[2,force],[4,0]]);
      panel.querySelector('#cart-force-line').setAttribute('points',points);
      area.setAttribute('points',points);
      area.toggleAttribute('hidden',!(revealed||workExplored));
      show.setAttribute('aria-expanded',revealed);
      show.textContent = revealed ? 'Dölj arbetsvärdet' : 'Kontrollera arbetet';
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(revealed ? `Arbete ${decimal(4*force/2)} J. Under A–B ökar rörelseenergin lika mycket.` : '');
    }
    peak.addEventListener('change',()=>{workExplored=true;update(false);});
    show.addEventListener('click',()=>update(show.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{peak.value='4';workExplored=false;update(false);});
    update(false);

    const hill = document.querySelector('#cart-turn'), choice = hill.querySelector('select');
    const reveal = hill.querySelector('button');
    function updateHill(visible) {
      const work = 2*Number(choice.value), height = work/(2*9.82);
      const y = 145-110*height, x = 94+275*height;
      hill.querySelector('#cart-turn-guide').setAttribute('d',`M${x} ${y}V145`);
      const tip = hill.querySelector('#cart-tip');
      tip.setAttribute('cx',x);
      tip.setAttribute('cy',y);
      hill.querySelector('#cart-turn-point').toggleAttribute('hidden',!(visible||hillExplored));
      reveal.setAttribute('aria-expanded',visible);
      reveal.textContent = visible ? 'Dölj vändhöjd och fart' : 'Kontrollera vändhöjd och fart';
      hill.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(visible ? `Fart vid B ${decimal(Math.sqrt(work))} m/s. Vändhöjd ${decimal(height)} m.` : '');
    }
    choice.addEventListener('change',()=>{hillExplored=true;updateHill(false);});
    reveal.addEventListener('click',()=>updateHill(reveal.getAttribute('aria-expanded') === 'false'));
    hill.closest('.slide').addEventListener('lesson:reset',()=>{choice.value='4';hillExplored=false;updateHill(false);});
    updateHill(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Extra övning – vagnens energi',
    goals:[
      {text:'Beräkna arbetet med arean under en kraftgraf.',exercises:'506, 510 och 523.',check:'En triangelformad kraftgraf har basen 4,0 m och höjden 6,0 N. Vilket arbete visar grafen?',answer:eq(W,quantity(12,J))},
      {text:'Använda rörelseenergin för att bestämma farten efter ett arbete.',exercises:'517, 519, 521 och 523.',check:'En vagn på 2,0 kg startar i vila och får 9,0 J rörelseenergi. Vilken fart får den?',answer:eq(speed,quantity('3,0',speedUnit))},
      {text:'Välja nollnivå och använda energiprincipen mellan två lägen.',exercises:'518, 520, 522 och 524.',check:'Var på en ideal ramp är lägesenergin störst om en vagn rullar upp och sedan vänder?',answer:'<p>Vid vändpunkten. Där är farten i modellen noll och all mekanisk energi är lägesenergi.</p>'}
    ],
    start:{title:'Följ energin från A till C',body:question('Peka ut var vagnen får energi tillförd och var den bara växlar energiform. Jämför din tolkning med en kamrat.'),side:track},
    activity:[
      {title:'Arbetet ligger under kraftgrafen',label:'Ändra kraften',
        body:`<p><i>s</i> mäts från A. Grafen visar nettokraften längs plansträckan. Vagnen modelleras som en punktmassa. Beräkna arbetet som en triangelarea.</p>${question('Välj 4 N och sedan 8 N som toppkraft. Gissa hur arean ändras och kontrollera efter din beräkning.')}`,
        side:model,steps:[`${eq(W,f(n('4,0')+o('·')+n(8),n(2))+u('J'),quantity(16,J))}<p>Vid toppkraften 4 N blir arbetet 8 J.</p>`]},
      {title:'Från arbete till fart vid B',label:'Genomarbetat exempel',
        body:`<p>Vagnen har massan 2,0 kg och startar i vila. Utgå från arbetet 16 J vid toppkraften 8 N.</p>${eq(Ek,f(m+square(speed),n(2)))}${question('Sätt rörelseenergin i B lika med nettokraftens arbete från A till B. Beräkna farten innan du visar lösningen.')}`,
        steps:[`${eq(Ek,W,quantity(16,J))}${eq(square(speed),f(n(2)+Ek,m))}`,`${eq(speed,rootOf(f(n(2)+o('·')+n(16),n('2,0')))+speedUnit)}${eq(speed,quantity('4,0',speedUnit))}`]},
      {title:'Hur högt når vagnen?',label:'Elevernas tur',
        body:`<p>Vagnen rullar vidare uppför rampen utan drivkraft. Försumma friktion. Välj nollnivån i B och använd <i>g</i> = 9,82 m/s².</p>${question('Vad är farten i vändpunkten? Sätt energin i B lika med energin i vändpunkten och beräkna höjden.')}`,
        side:track,steps:[`${eq(Ek,Ep,m+g+h)}${eq(h,f(Ek,m+g),f(n(16),n('2,0')+o('·')+n('9,82'))+meters)}${eq(h+o('≈')+quantity('0,81',meters))}`]},
      {title:'Dubbelt så stort arbete',label:'Jämför två utfall',
        body:question('Toppkraften fördubblas från 4 N till 8 N och basen är kvar. Vilken av höjden och farten fördubblas? Skriv ett samband för båda och kontrollera i modellen.'),side:turn,
        steps:['<p>Höjden fördubblas enligt energisambandet för samma massa och samma tyngdacceleration. Farten ökar med faktorn √2 eftersom rörelseenergin beror på farten i kvadrat.</p>']},
      {title:'När når vagnen lägre?',label:'Tänk, jämför, dela',
        body:question('Gör en skiss för en ramp med friktion. Markera var den kan omvandla mekanisk energi till termisk energi. Förklara för en kamrat vad som händer med vändpunkten.'),
        steps:['<p>Friktionen verkar medan vagnen rullar uppför. Då blir ökningen av lägesenergin mindre och vagnen vänder på lägre höjd.</p>']}
    ],
    book:{exercisePages:'s. 167 och 174',body:'<p>Arbeta vidare med <strong>tidigare tilldelade 501–524</strong> på s. 167 och 174. Repetera särskilt 510 och 523 för grafarea, eller 518 och 520 för val av nollnivå. Rita situationen och sätt ut enheter i beräkningen.</p>',summary:[[2,'Arean under kraftgrafen ger arbetet.'],[3,'Rörelseenergin ger farten.'],[4,'Jämför energin i två lägen.']]},connect
  });
})();
