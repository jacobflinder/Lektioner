(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, quantity, decimal, graph, table } = window.Fy1Force;
  const {publish,text:thermalText,Q,M,fitGraph}=window.Fy1HeatMath;
  const E=v('E'), c=v('c'), m=v('m'), P=v('P'), t=v('t'), k=v('k'), T=v('T');
  const dT=o('Δ')+T, times=o('·'), minus=o('−');
  const J=u('J'), K=u('K'), s=u('s'), kg=u('kg');
  const cUnit=f(J,kg+times+K);
  const wrapped=content=>`<div class="thermal-math">${content}</div>`;
  const setup=picture(`<svg viewBox="0 0 390 216" role="img" aria-label="Termometern och doppvärmaren är placerade i vattnet i kalorimeterkärlet. Temperatur och tid läses av samtidigt.">
    <g fill="#173b48" font-family="system-ui" font-size="16">
      <path d="M92 61V165Q92 181 108 181H240Q256 181 256 165V61" fill="#edf7f8" stroke="#69868e" stroke-width="4"/>
      <path d="M96 115H252V163Q252 177 239 177H109Q96 177 96 163Z" fill="#b9dae3"/>
      <path d="M120 45V136" stroke="#173b48" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="142" r="8" fill="#ad531c"/>
      <path d="M209 45V139q0 12 10 12t10-12v-9" fill="none" stroke="#ad531c" stroke-width="6" stroke-linecap="round"/>
      <path d="M118 36H53 M213 37h88 M112 185l-18 17H35" stroke="#69868e" stroke-width="2"/>
      <text x="20" y="23">Termometer</text><text x="225" y="24">Doppvärmare</text>
      <text x="162" y="141">Vatten</text><text x="37" y="213">Kalorimeterkärl</text>
      <circle cx="319" cy="115" r="24" fill="#f3fbfc" stroke="#69868e" stroke-width="2"/>
      <path d="M319 94V87m0 28v-15m0 15 10 6" fill="none" stroke="#173b48" stroke-width="2"/>
      <text x="295" y="158">Tidtagarur</text>
    </g></svg>`,'Uppställningen är schematisk. Väg vattnet innan ni börjar värma.');
  const heating=graph({id:'slope-model',title:'Temperaturökningen i vatten vid konstant effekt. Figuren visar en modell, med en linje och två markerade tider.',xMax:120,yMax:6,xTicks:[0,30,60,90,120],yTicks:[0,2,4,6],yLabel:'ΔT (K)',overlay:
    '<path id="slope-guide" fill="none" stroke="#69868e" stroke-width="2" stroke-dasharray="5 4"/><path id="slope-line" fill="none" stroke="#08788b" stroke-width="4"/><circle id="slope-first" r="5" fill="#ad531c"/><circle id="slope-last" r="5" fill="#ad531c"/>'});
  fitGraph(heating);
  heating.svg=heating.svg.replace('<mi>ΔT (K)</mi>',o('Δ')+v('T')+o('(')+u('K')+o(')'));
  const model=`<div id="lab-model" class="panel thermal-model">
    ${heating.svg}
    <p>Övningsvärden med konstant effekt 84 W</p>
    <label for="lab-mass">Vattnets massa</label>
    <select id="lab-mass"><option value="0.5">0,50 kg</option><option value="1">1,00 kg</option><option value="2">2,00 kg</option></select>
    <div class="thermal-controls"><button type="button" aria-pressed="false">Visa lutningen</button></div>
    <output aria-live="polite"></output>
  </div>`;
  function connect() {
    const host=document.querySelector('#lab-model'), input=host.querySelector('select'), button=host.querySelector('button');
    function update(shown) {
      const rate=84/(Number(input.value)*4200);
      const {x,y}=heating;
      const a=[x(30),y(30*rate)], b=[x(90),y(90*rate)];
      host.querySelector('#slope-line').setAttribute('d',`M${x(0)} ${y(0)}L${x(120)} ${y(120*rate)}`);
      const guide=host.querySelector('#slope-guide');
      guide.setAttribute('d',`M${a.join(' ')}H${b[0]}V${b[1]}`);
      guide.toggleAttribute('hidden',!shown);
      for (const [id,[px,py]] of [['slope-first',a],['slope-last',b]]) {
        const point=host.querySelector('#'+id);
        point.setAttribute('cx',px);
        point.setAttribute('cy',py);
        point.toggleAttribute('hidden',!shown);
      }
      button.setAttribute('aria-pressed',shown);
      button.textContent=shown ? 'Dölj lutningen' : 'Visa lutningen';
      host.querySelector('output').innerHTML=shown
        ? `Ökningen från ${M(n(30))} till ${Q(90,'s')} är ${Q(decimal(60*rate),'K')}. Lutning ${M(f(quantity(decimal(60*rate),K),quantity(60,s))+o('=')+quantity(decimal(rate),f(K,s)))}.` : '';
    }
    input.addEventListener('change',()=>update(false));
    button.addEventListener('click',()=>update(button.getAttribute('aria-pressed')==='false'));
    host.closest('.slide').addEventListener('lesson:reset',()=>{input.selectedIndex=0;update(false);});
    update(false);
  }

  publish({
    chapter:'Kapitel 7 · Värme och temperatur',title:'Laboration – specifik värmekapacitet',
    goals:[
      {text:'Mäta vattnets temperatur under uppvärmning och rita en graf.',exercises:'Väg vattnet och mät temperaturen var 30:e sekund. Rita temperatur mot tid.',check:'Vad behöver du veta innan du slår på värmaren?',answer:'<p>Vattnets massa, starttemperatur och doppvärmarens effekt. Starta tidtagningen samtidigt som uppvärmningen.</p>'},
      {text:'Bestämma vattnets specifika värmekapacitet från grafens lutning.',exercises:'Beräkna lutningen från två punkter på den anpassade linjen. Använd gruppens massa och värmarens effekt.',check:'Vad händer med lutningen om vattenmassan fördubblas vid samma effekt?',answer:'<p>Lutningen halveras i modellen eftersom vattenmassan ingår i nämnaren.</p>'},
      {text:'Jämföra mätresultatet med tabellvärdet och förklara hur en felkälla påverkar resultatet.',exercises:'Skriv resultat- och diskussionsdelen i labbrapporten.',check:'Skulle ett kallt kärl som tar upp energi ge ett för högt eller för lågt värde på c?',answer:'<p>Det beräknade värdet blir för högt. Grafen får mindre lutning när en del av den tillförda energin går till kärlet.</p>'}
    ],
    start:{title:'Hur mycket energi behöver vattnet?',body:question('Hur skulle ni bestämma energin som behövs för att värma 1 kg vatten med 1 °C? Skriv de mätvärden ni tror behövs.')},
    activity:[
      {title:'Bygg upp försöket',label:'Labbgrupp',body:`<p>Hämta kalorimeterkärl, termometer, våg, doppvärmare och tidtagarur. Läs av doppvärmarens effekt i watt. Väg kärlet tomt och med vatten. Förbered termometern och värmaren i vattnet.</p>
        <p>Kontrollera uppställningen med läraren före start. Följ värmarens nedsänkningsmarkering, slå av värmaren före ni lyfter den och hantera det varma vattnet med lärarens instruktioner.</p>
        ${question('Bestäm vem som läser temperatur, tar tid och skriver. Kontrollera vilken massa som ska in i beräkningen.')}`,side:setup},
      {title:'Mät och rita temperaturen mot tiden',label:'Genomför försöket',body:`<p>Mät starttemperaturen. Starta tidtagningen och uppvärmningen samtidigt. Rör om och läs av temperaturen var 30:e sekund. Skriv upp mätvärdena och eventuell förändring i försöket. Avsluta uppvärmningen enligt lärarens instruktion.</p>
        ${question('Rita punkterna med tid på x-axeln och temperatur på y-axeln. Dra en linje som passar den ungefär linjära delen. Vilka mätpunkter stöder valet?')}`,
        side:`<div class="panel">${table(['Tid '+M(o('(')+s+o(')')),'Temperatur '+M(o('(')+u('°C')+o(')')),'Temperaturökning '+M(o('(')+K+o(')'))],[[M(n(0)),'…',M(n(0))],[M(n(30)),'…','…'],[M(n(60)),'…','…'],[M(n(90)),'…','…'],[M(n(120)),'…','…']])}<p>Lägg till fler rader efter hand. Temperaturökning är temperatur minus starttemperatur.</p></div>`},
      {title:'Bestäm c från lutningen',label:'Läs två punkter på linjen',
        body:`<p>Värmaren tillför energin <em>P</em> gånger <em>t</em> vid konstant effekt. I modellen går hela energin till vattnets temperaturökning. Om ni flyttar nollnivån till starttemperaturen får ni ΔT på y-axeln. Linjen har samma lutning.</p>
        ${question('Välj två punkter långt ifrån varandra på er linje. Beräkna lutningen som skillnaden i höjd delad med skillnaden i tid. Skriv sedan hur ni kan få fram c.')}`,
        side:wrapped(`<p>Sambanden ni utgår från</p>${eq(E,c+m+dT)}${eq(E,P+t)}
          <p>Om den lodräta axeln visar temperatur i °C i stället för ΔT i K blir skillnaden mellan två höjder lika stor.</p>`),
        steps:[
          wrapped(`<p>Sätt uttrycken för energin lika och lös ut temperaturökningen.</p>${eq(P+t,c+m+dT)}${eq(dT,f(P,c+m)+times+t)}
            <p>Koefficienten framför tiden är linjens lutning. Använd skillnaden mellan de två avlästa temperaturerna.</p>
            ${eq(k,f(sub(T,'2')+minus+sub(T,'1'),sub(t,'2')+minus+sub(t,'1')),f(P,c+m))}
            ${eq(c,f(P,m+k))}${eq(u('enhet'),f(u('W'),kg+times+f(K,s)),cUnit)}`)
        ]},
      {title:'Pröva hur massan påverkar grafen',label:'Förutsäg och pröva',
        body:`<p>Modellen visar temperaturökning i kelvin mot tid i sekunder. Samma värmare används varje gång.</p>
          ${question('Förutsäg linjens lutning när du ökar vattenmassan från 0,50 till 1,00 kg. Välj den nya massan, läs av lutningen och förklara ändringen med formeln.')}`,
        side:model},
      {title:'Förklara om resultatet avviker',label:'Diskutera i grupp',
        body:`<p>Jämför ert värde med ungefär 4 180 J/(kg·K) vid rumstemperatur. Fundera på energi till kärlet och värmeutbyte mellan vattnet och rummet.</p>
          ${question('Välj den felkälla som rimligen påverkade ert resultat mest. Rita en pil för energins riktning och säg om det beräknade värdet på c borde öka eller minska.')}`,
        steps:['<p>Om energi går till kärlet eller till svalare rumsluft blir temperaturökningen mindre. En flackare linje ger ett större beräknat värde på c. Om rummet i stället värmer vattnet kan felet gå åt andra hållet. Beskriv när i ert försök effekten kan ha varit viktig.</p>']}
    ],
    book:{title:'Bearbeta mätningen och skriv rapporten',goalReferenceLabel:'Labbuppgift',exitIntro:'Svara först enskilt. Använd sedan din mätning och rapport för att visa var du arbetat med varje mål.',
      body:`<ol><li>Spara er tabell och graf. Ange vilka två punkter ni använder för lutningen. Beräkna c och redovisa resultatet med enhet.</li>
        <li>Skriv en fullständig rapport med namn, klass, datum och medlaborant. Ange syfte och teori med formler och storheter. Beskriv materiel och vad som gjordes så att försöket går att upprepa. Rita gärna uppställningen. Lägg till en hypotes om ni prövade en.</li>
        <li>Redovisa resultat med tabell och graf. Diskutera sedan tabellvärde, tecken på mätfel och en förbättring. Ange de referenser ni använder.</li></ol>`,
      summary:[[2,'Kontrollera uppställningen.'],[3,'Rita grafen från era mätvärden.'],[4,'Bestäm c från linjens lutning.'],[6,'Diskutera felkällornas riktning.']]},
    connect
  });
})();
