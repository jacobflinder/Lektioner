(() => {
  'use strict';
  const { question, eq, f, u, v, n, o, sub, p, quantity, decimal, inline, publish } = window.Fy1Force;
  const pressure=v('p'), A=v('A'), F=v('F'), lift=sub(F,'lyft'), rho=v('ρ'), g=v('g'), V=v('V');
  const Q=(value,unit)=>inline(quantity(value,unit));
  const M=expression=>inline(expression);
  const label=(x,y,w,expression,align='left',size=16)=>`<foreignObject class="pressure-math-label" x="${x}" y="${y-size-2}" width="${w}" height="${size*1.65}" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:${size}px system-ui;text-align:${align};white-space:nowrap;line-height:1.15">${M(expression)}</div></foreignObject>`;
  const dm3=p(u('dm'),n(3)), kg=u('kg'), N=u('N');
  const tank = `<div id="review-float" class="panel chapter-model">
    <svg viewBox="0 0 402 190" role="img" aria-label="En flytande kloss lägger sig olika djupt beroende på hur mycket den väger.">
      <path d="M36 64H365V156H36Z" fill="#c7e4eb"/><path d="M36 64H365" stroke="#08788b" stroke-width="2"/>
      <g id="review-float-box"><rect x="134" width="132" height="50" fill="#d5b18a" stroke="#925425" stroke-width="2" rx="4"/>
      <rect id="review-float-weight" x="181" y="-17" width="37" height="17" rx="3" fill="#69868e" hidden/></g>
      <path d="M36 64H365" stroke="#08788b" stroke-width="1.5" stroke-dasharray="6 5"/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="45" y="53">Vattenyta</text><text x="44" y="181">Hela klossen ·</text>${label(158,181,125,quantity("1,0",dm3))}</g>
    </svg>
    <label for="review-float-mass">Klossens massa med last</label>
    <select id="review-float-mass"><option value="0.4">0,40 kilogram</option><option value="0.8">0,80 kilogram</option></select>
    <span class="pressure-selected" aria-hidden="true"></span><button class="primary" type="button" aria-expanded="false">Visa undanträngd volym</button><output aria-live="polite"></output></div>`;
  function connect() {
    const model=document.querySelector('#review-float'), select=model.querySelector('select'), button=model.querySelector('button');
    function update(shown) {
      const mass=Number(select.value), y=14+50*mass;
      model.querySelector('#review-float-box').setAttribute('transform',`translate(0 ${y})`);
      model.querySelector('#review-float-weight').toggleAttribute('hidden',mass<.8);
      button.setAttribute('aria-expanded',shown);
      button.textContent=shown ? 'Dölj undanträngd volym' : 'Visa undanträngd volym';
      model.querySelector('.pressure-selected').innerHTML=Q(mass.toFixed(2).replace('.',','),kg);
      model.querySelector('output').innerHTML=shown ? `Undanträngd volym ${Q(decimal(mass),dm3)}. Lyftkraft ${Q(decimal(mass*9.82),N)}.` : '';
    }
    select.addEventListener('change',()=>update(false));
    button.addEventListener('click',()=>update(button.getAttribute('aria-expanded') === 'false'));
    model.closest('.slide').addEventListener('lesson:reset',()=>{select.value='0.4'; update(false);}); update(false);
  }
  publish({
    chapter:'Kapitel 6 · Tryck',title:'Repetition inför veckokoll – tryck',
    goals:[
      {text:'Välja rätt area eller djup för att beräkna tryck och tryckkraft.',exercises:'601–610 och 611–624.',check:'Vad behöver du lägga till vätsketrycket för att få totalt tryck?',answer:'<p>Trycket vid vätskans yta.</p>'},
      {text:'Välja rätt undanträngd volym och jämföra lyftkraft med tyngd.',exercises:'625–632, 635 och 637–639.',check:'Vad händer med lyftkraften när en flytande flotte lastas med mer massa och fortfarande flyter?',answer:'<p>Den ökar och balanserar den nya, större tyngden.</p>'},
      {text:'Välja absolut tryck, kelvin och rätt konstanta storheter i gaslagen.',exercises:'640–648.',check:`Vilka två storheter behöver hållas konstanta för att ${M(pressure+V)} ska vara konstant för en ideal gas?`,answer:'<p>Substansmängden och temperaturen.</p>'}
    ],
    start:{title:'Vilken storhet behöver du hitta först?',body:question('Välj en tidigare uppgift om tryck, lyftkraft eller gas. Rita situationen. Markera var area, djup eller volym syns i figuren.')},
    activity:[
      {title:'Från tryck till tryckkraft',label:'Välj ytan',body:question('Jämför en smal och en bred kolv i samma hydrauliska system. Rita var tryckökningen verkar. Förklara vilken kolv som får störst tryckkraft.'),
        steps:[`${eq(pressure,f(F,A))}${eq(F,pressure+A)}<p>Med samma tryckökning blir ökningen i tryckkraft störst på den större ytan.</p>`]},
      {title:'Markera djupet från ytan',label:'Bestäm vad mätaren visar',
        body:question('Rita två kärl med olika form och lägg mätpunkterna lika djupt. Markera var djupet börjar. Förklara hur du får totalt tryck från tryckökningen i vattnet.'),
        steps:[`${eq(sub(pressure,'tot'),sub(pressure,0)+o('+')+rho+g+v('h'))}<p>Vid samma yttryck, densitet och djup blir det totala trycket lika stort i båda kärlen.</p>`]},
      {title:'Lasta den flytande klossen',label:'Förutsäg och pröva',
        body:`<p>Klossen flyter stilla i vatten. Lyftkraften balanserar dess tyngd.</p>${question('Dubbla massan med en last. Förutsäg vad som händer med lyftkraften och volymen under ytan. Pröva sedan i figuren.')}`,side:tank,
        steps:[`${eq(lift,rho+sub(V,'undan')+g)}<p>Större massa kräver större lyftkraft. Klossen ligger djupare och tränger undan mer vatten.</p>`]},
      {title:'Läs gasen före och efter',label:'Vad hålls konstant?',
        body:question('En tät, mjuk luftpåse sänks ner i vatten och får halva volymen. Anta konstant temperatur. Ange vilket tryck i de två lägena du skulle sätta in i gaslagen.'),
        steps:[`${eq(sub(pressure,1)+sub(V,1),sub(pressure,2)+sub(V,2))}<p>Använd totalt tryck i båda lägena. Trycket i påsen har ungefär fördubblats.</p>`]},
      {title:'Öppna rätt motivering',label:'Välj och pröva igen',body:`${question('Gör om ett svårt steg från din bokuppgift. Jämför först med din skiss och öppna sedan genomgången.')}
        <ul><li><a href="../tryck/#bild-3">Härledning av vätsketryck</a></li><li><a href="../arkimedes-princip/#bild-3">Tryckskillnad och lyftkraft</a></li><li><a href="../ideala-gaslagen/#bild-3">Gaslagens storheter och enheter</a></li></ul>`}
    ],
    book:{exercisePages:'s. 203, 212–213, 218–219 och 223',body:'<p>Repetera med <strong>tidigare tilldelade 601–648</strong> på s. 203, 212–213, 218–219 och 223. Gör om en uppgift med area eller djup, en med lyftkraft och en med gaslagens två tillstånd. Jämför räknegången med kursens genomgångar.</p>',summary:[[2,'Tryck och tryckkraft skiljer sig åt.'],[3,'Djupet mäts från vätskeytan.'],[4,'Lyftkraften är den undanträngda vätskans tyngd.'],[5,'Gaslagen använder totalt tryck.']]},connect
  });
})();
