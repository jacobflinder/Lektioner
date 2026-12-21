(() => {
  'use strict';
  const { question, graph, eq, f, u, v, n, o, sub, p, quantity, decimal, publish } = window.Fy1Force;
  const W = v('W'), E = v('E'), Ek = sub(E,'k'), Ep = sub(E,'p');
  const m = v('m'), g = v('g'), h = v('h');
  const J = u('J'), meters = u('m'), speedUnit = f(meters,u('s'));
  const tasks = '559, 560, 562–566, 569, 571–573; 574–575, 577, 579–583, 585; 590–591, 593–594, 596';
  const plot = graph({id:'repetition-work',title:'Kraften ökar linjärt från 0 till 12 N under tre meter',xMax:3,yMax:12,
    xTicks:[0,1,2,3],yTicks:[0,4,8,12],yLabel:'Fₛ (N)',xLabel:'s (m)',path:[[0,0],[3,12]],
    overlay:({poly})=>`<polygon id="repetition-work-area" points="${poly([[0,0],[3,12],[3,0]])}" fill="#c7e1e8" hidden/>`});
  const workPlot = `<div id="rep-work-cover" class="panel chapter-model">${plot.svg}
    <button class="primary" type="button" aria-expanded="false">Markera arean</button></div>`;
  const bounce = `<div id="rep-bounce" class="panel chapter-model">
    <svg viewBox="0 0 402 222" role="img" aria-label="Bollen släpps från två meter, studsar vid golvet och vänder vid en valbar höjd. Vid visning jämförs den mekaniska energin i de två vändlägena.">
      <path d="M34 181H371 M65 41v140 M58 41h14 M58 111h14" fill="none" stroke="#69868e" stroke-width="2"/>
      <path d="M88 41h74v135" fill="none" stroke="#69868e" stroke-width="1.7" stroke-dasharray="5 5"/>
      <circle cx="162" cy="41" r="9" fill="#08788b"/>
      <path id="rep-rebound-guide" fill="none" stroke="#ad531c" stroke-width="1.7" stroke-dasharray="5 5"/>
      <circle id="rep-rebound-ball" cx="215" r="9" fill="#ad531c"/>
      <g id="rep-rebound-energy" hidden>
        <rect x="284" y="89" width="73" height="18" rx="4" fill="#08788b"/>
        <rect id="rep-rebound-bar" x="284" y="140" height="18" rx="4" fill="#ad531c"/>
        <g fill="#173b48" font-size="15" font-family="system-ui"><text x="282" y="80">E före</text><text x="282" y="131">E efter</text></g>
      </g>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="25" y="47">2 m</text><text x="25" y="117">1 m</text><text x="30" y="205">Golv · nollnivå</text><text x="133" y="25">Släpp</text></g>
    </svg>
    <label for="rep-rebound">Höjd efter studsen <strong id="rep-height"></strong></label>
    <input id="rep-rebound" type="range" min="0.5" max="1.5" step="0.5" value="1">
    <button class="primary" type="button" aria-expanded="false">Jämför energin i vändlägena</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const work = document.querySelector('#rep-work-cover'), button = work.querySelector('button');
    const area = work.querySelector('#repetition-work-area');
    function mark(shown) {
      area.toggleAttribute('hidden',!shown);
      button.setAttribute('aria-expanded',shown);
      button.textContent = shown ? 'Dölj arean' : 'Markera arean';
    }
    button.addEventListener('click',()=>mark(button.getAttribute('aria-expanded') === 'false'));
    work.closest('.slide').addEventListener('lesson:reset',()=>mark(false));

    const panel = document.querySelector('#rep-bounce'), slider = panel.querySelector('input'), show = panel.querySelector('button');
    let explored=false;
    function update(shown) {
      const height = Number(slider.value), y=181-70*height;
      panel.querySelector('#rep-height').innerHTML = window.Fy1Force.energyMath.text(`${decimal(height)} m`);
      panel.querySelector('#rep-rebound-ball').setAttribute('cy',y);
      panel.querySelector('#rep-rebound-guide').setAttribute('d',`M215 179V${y}H95`);
      panel.querySelector('#rep-rebound-bar').setAttribute('width',73*height/2);
      panel.querySelector('#rep-rebound-energy').toggleAttribute('hidden',!(shown||explored));
      slider.setAttribute('aria-valuetext',`${decimal(height)} meter`);
      show.setAttribute('aria-expanded',shown);
      show.textContent = shown ? 'Dölj energivärdet' : 'Jämför energin i vändlägena';
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? `${decimal(50*height)} % av den mekaniska energin finns kvar efter studsen.` : '');
    }
    slider.addEventListener('input',()=>{explored=true;update(false);});
    show.addEventListener('click',()=>update(show.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{slider.value='1';explored=false;update(false);});
    update(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Repetition 5.1–5.3 – arbete och mekanisk energi',
    goals:[
      {text:'Använda kraftkomposanten eller kraftgrafen för att bestämma arbete.',exercises:'5.1 · 502, 506 och 510. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'En kraft ökar linjärt från 0 till 10 N under 2,0 m. Hur stort arbete ger det?',answer:eq(W,quantity(10,J))},
      {text:'Välja nollnivå och beräkna läges- och rörelseenergi i två lägen.',exercises:'5.2 · 518, 520 och 524. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'Vilken energiform har en boll i vändpunkten om golvet är nollnivå?',answer:'<p>Bollen har lägesenergi. Rörelseenergin är noll när farten är noll.</p>'},
      {text:'Förklara vart mekanisk energi tar vägen i en studs.',exercises:'5.2 · 516 och 522. Tillämpa på repetitionsuppgifterna på s. 196–199.',check:'En boll studsar till halva släpphöjden. Hur stor andel mekanisk energi finns kvar?',answer:'<p>Hälften, eftersom lägesenergin är proportionell mot höjden.</p>'}
    ],
    start:{title:'Samma boll, ny höjd',body:question('Släpp en boll en gång vid tavlan. Markera släpphöjd och högsta höjd efter studsen. Varför når bollen olika högt? Skriv en förklaring med ordet energi.')+`<details class="chapter-details"><summary>Visa återblick</summary><p>Med golvet som nollnivå kan vi följa mekanisk energi mellan lägena.</p>${eq(E,Ek+Ep)}${eq(W,sub(v('F'),'s')+o('·')+o('Δ')+v('s'))}<p>Vid högsta läget efter studsen är farten noll. Jämför höjderna innan du tolkar förändringen.</p></details>`},
    activity:[
      {title:'Välj vägen till arbetet',label:'Minitavlor',
        body:question('Fall A har en konstant sned dragkraft. Fall B har en kraft längs vägen som växer med sträckan. Rita eller beskriv vad du behöver läsa av i varje fall.'),
        steps:[`${eq(W,sub(v('F'),'s')+o('Δ')+v('s'))}<p>I A används kraftkomposanten längs vägen. I B används arean under grafen för samma komposant mot sträckan.</p>`]},
      {title:'Läs arbetet ur grafen',label:'Beräkna före visning',
        body:question('Markera först triangelns bas och höjd på papper. Beräkna arean och kontrollera att enheten är joule.'),side:workPlot,
        steps:[`${eq(W,f(n('3,0')+o('·')+n(12),n(2))+J,quantity(18,J))}`]},
      {title:'Vad händer precis före studsen?',label:'Genomarbetat exempel',
        body:`<p>Bollen släpps från 2,0 m. Försumma luftmotståndet, välj golvet som nollnivå och använd g = 9,82 m/s².</p>${question('Markera var farten är noll och var lägesenergin är noll. Skriv energin i båda lägena och lös ut farten precis före studsen.')}`,
        steps:[`${eq(Ep,Ek)}${eq(m+g+h,f(m+p(v('v'),n(2)),n(2)))}`,`${eq(v('v'),'<msqrt>'+n(2)+g+h+'</msqrt>')}${eq(v('v'),'<msqrt>'+n(2)+o('·')+n('9,82')+o('·')+n('2,0')+'</msqrt>'+speedUnit)}${eq(v('v')+o('≈')+quantity('6,3',speedUnit))}`]},
      {title:'Flytta vändpunkten efter studsen',label:'Förutsäg och pröva',
        body:`<p>I båda högsta lägena är farten noll. Staplarna visar bollens mekaniska energi i dessa lägen.</p>${question('Ställ in 0,50 m och 1,50 m. Förutsäg hur stor andel som finns kvar för varje höjd. Jämför staplarna direkt när du ändrar höjden och kontrollera sedan andelen.')}`,
        side:bounce},
      {title:'Vart tog resten vägen?',label:'EPA',
        body:question('Skriv en förklaring till hur energin fördelas vid stöten mot golvet. Jämför i par. Förklara sedan för klassen varför bollens mekaniska energi minskar.'),
        steps:['<p>Energi överförs bland annat till termisk energi, deformation och ljud vid stöten. Den mekaniska energin i bollen blir mindre. Totala energin bevaras om omgivningen ingår i systemet.</p>']}
    ],
    book:{exercisePages:'s. 196–199',exitIntro:'Svara enskilt. Använd avsnittsövningarna under målen för riktad repetition och den gemensamma listan på arbetsbilden för bokpasset.',
      body:`<p>Arbeta med <strong>alla uppgifter ${tasks}</strong> på s. 196–199 under de två repetitionspassen. Börja med arbete och mekanisk energi. Markera var du slutade, så att du kan fortsätta på nästa pass.</p>`,
      summary:[[2,'Välj kraftens komposant eller grafens area.'],[4,'Jämför samma två energiformer i olika lägen.'],[5,'Jämför energin före och efter en stöt.']]},connect
  });
})();
