(() => {
  'use strict';
  const { n, v, o, f, u, p, sub, quantity: q, math, eq, mul, question, picture, graph, publish, decimal, speed, acceleration, meters, seconds } = window.Fy1Motion;
  const time=v('t'), velocity=v('v'), a=v('a');
  const v0=sub(velocity,'0'), v1=sub(velocity,'1'), vm=sub(velocity,'m'), s=v('s');
  const dt=o('Δ')+time, dv=o('Δ')+velocity, ds=o('Δ')+s;
  const cart=graph({
    id:'cart-velocity',title:'Vagnens idealiserade v–t-graf från positiv till negativ hastighet',
    xMax:3,yMin:-1.5,yMax:1.5,xTicks:[0,0.5,1,1.5,2,2.5,3],yTicks:[-1.5,-1,-0.5,0,0.5,1,1.5],yLabel:'v (m/s)',
    path:[[0,1.2],[3,-1.2]]
  });
  const constant=graph({
    id:'constant-velocity',title:'En konstant hastighet på tre meter per sekund under tio sekunder',
    xMax:10,yMax:4,xTicks:[0,2,4,6,8,10],yTicks:[0,1,2,3,4],yLabel:'v (m/s)',path:[[0,3],[10,3]],
    overlay:({poly})=>`<polygon points="${poly([[0,0],[0,3],[10,3],[10,0]])}" fill="#b9e6ef"/>`
  });
  const linkedV=graph({
    id:'linked-v',title:'Hastigheten ökar linjärt från 3 till 15 meter per sekund',xMax:4,yMax:16,
    xTicks:[0,1,2,3,4],yTicks:[0,4,8,12,16],yLabel:'v (m/s)',path:[[0,3],[4,15]],
    overlay:'<polygon id="vt-area" fill="#b9e6ef" hidden="hidden"/>'
  });
  const linkedA=graph({
    id:'linked-a',title:'Accelerationen är konstant, 3 meter per sekundkvadrat',xMax:4,yMax:4,
    xTicks:[0,1,2,3,4],yTicks:[0,1,2,3,4],yLabel:'a (m/s²)',path:[[0,3],[4,3]],
    overlay:'<polygon id="at-area" fill="#f3d9b8" hidden="hidden"/>'
  });
  const pieceA=graph({
    id:'piece-a',title:'Accelerationen är fem under de första två sekunderna. Den går sedan från minus fyra till noll under tre sekunder.',
    xMax:5,yMin:-5,yMax:6,xTicks:[0,1,2,3,4,5],yTicks:[-4,-2,0,2,4,5,6],yLabel:'a (m/s²)',
    path:[[0,5],[2,5],[2,-4],[5,0]],
    overlay:({poly})=>`<polygon points="${poly([[0,0],[0,5],[2,5],[2,0]])}" fill="#b9e6ef"/>
      <polygon points="${poly([[2,0],[2,-4],[5,0]])}" fill="#f3d9b8"/>`
  });
  const panel=`<div class="panel chapter-model" id="linked-motion">
    <div class="fields"><div>
      <label for="linked-time">Undersök från start till <span id="linked-value">2 s</span></label>
      <input id="linked-time" type="range" min="0" max="4" value="2" step="0.5">
    </div></div>
    <div class="chapter-columns">${linkedV.svg}${linkedA.svg}</div>
    <svg id="linked-track" style="width:min(100%,520px);margin-inline:auto" viewBox="0 0 408 68" role="img" aria-label="Vagnens förflyttning från start på en rak bana">
<g font-family="system-ui" font-size="14" fill="#173b48"><path d="M30 36H378" stroke="#173b48" stroke-width="2"/>
<path d="M30 32v9" stroke="#173b48"/><text x="30" y="55" text-anchor="middle">0</text><path d="M146 32v9" stroke="#173b48"/><text x="146" y="55" text-anchor="middle">12</text><path d="M262 32v9" stroke="#173b48"/><text x="262" y="55" text-anchor="middle">24</text><path d="M378 32v9" stroke="#173b48"/><text x="378" y="55" text-anchor="middle">36</text><text x="403" y="55" text-anchor="end">m</text><g id="linked-track-cart" hidden><g transform="translate(0 36)"><rect x="-18" y="-19" width="36" height="14" rx="3" fill="#08788b"/><circle cx="-11" cy="-4" r="4" fill="#173b48"/><circle cx="11" cy="-4" r="4" fill="#173b48"/></g></g></g></svg>
    <button class="primary" type="button">Visa de två areorna</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const model=document.querySelector('#linked-motion');
    const range=model.querySelector('input'), button=model.querySelector('button'), output=model.querySelector('output');
    const vArea=model.querySelector('#vt-area'), aArea=model.querySelector('#at-area');
    let shown=false;
    function update() {
      const t=Number(range.value);
      const change=3*t, displacement=3*t+1.5*t*t;
      model.querySelector('#linked-value').textContent=decimal(t)+' s';
      range.setAttribute('aria-valuetext',decimal(t)+' sekunder');
      vArea.toggleAttribute('hidden',!shown); aArea.toggleAttribute('hidden',!shown);
      vArea.setAttribute('points',linkedV.poly([[0,0],[0,3],[t,3+change],[t,0]]));
      aArea.setAttribute('points',linkedA.poly([[0,0],[0,3],[t,3],[t,0]]));
      const cart=model.querySelector('#linked-track-cart');
      cart.toggleAttribute('hidden',!shown);cart.setAttribute('transform','translate('+(30+348*displacement/36)+' 0)');
      button.textContent=shown?'Dölj de två areorna':'Visa de två areorna';
      output.textContent=shown?`Från 0 till ${decimal(t)} s: läget ändras ${decimal(displacement)} m och hastigheten ändras ${decimal(change)} m/s.`:'';
    }
    range.addEventListener('input',update);
    button.addEventListener('click',()=>{shown=!shown;update();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;range.value='2';update();});
    update();
  }

  publish({
    title:'v–t-graf och a–t-graf',
    goals:[
      {
        text:'Läsa hastighet och bestämma acceleration från lutningen i en v–t-graf.',
        exercises:'342–348 och 350 tränar avläsning, lutning eller acceleration.',
        check:'Hastigheten sjunker linjärt från 8 till 2 m/s på 3 s. Vad är accelerationen och åt vilket håll rör sig föremålet?',
        answer:eq(a,f(n(2)+o('−')+n(8),n(3))+acceleration,q('−2',acceleration))+'<p>Föremålet rör sig fortfarande i positiv riktning.</p>'
      },
      {
        text:'Använda arean i en v–t-graf för att bestämma förflyttning eller tillryggalagd sträcka.',
        exercises:'342, 344–346 och 348–350 använder area, sträcka eller medelhastighet.',
        check:'Hastigheten är +3 m/s i 2 s och sedan −2 m/s i 1 s. Beräkna förflyttningen och sträckan.',
        answer:'<p>Areorna med tecken är +6 m och −2 m. Förflyttningen blir +4 m medan den tillryggalagda sträckan blir 8 m.</p>'
      },
      {
        text:'Läsa acceleration och beräkna hastighetsändring som area i en a–t-graf.',
        exercises:'347 e och 352–355 tränar a–t-graf, hastighetsändring och tecken.',
        check:'Accelerationen är −2 m/s² i 3 s. Hur mycket ändras hastigheten och vilken blir den om starthastigheten var 8 m/s?',
        answer:'<p>Arean med tecken är −2 · 3 = −6 m/s. Från 8 m/s ger det sluthastigheten 2 m/s.</p>'
      }
    ],
    start:{
      title:'Vad visar grafens höjd och lutning?',
      body:question('En v–t-graf ligger ovanför tidsaxeln men lutar nedåt. Bestäm först rörelsens riktning och sedan accelerationens tecken.'),
      steps:['<p>Höjden är positiv hastighet. Lutningen är negativ acceleration. Föremålet rör sig i positiv riktning men saktar ned.</p>']
    },
    activity:[
      {
        title:'Förutsäg vagnens v–t-graf',
        label:'Enskilt, par, alla',
        body:`<p>Ställ en vagn på en svagt lutande bana med stopp vid lågänden. Rikta en rörelsesensor längs banan från lågänden. Välj uppför som positiv riktning.</p>
         <ol><li><b>Enskilt.</b> Skissa grafen för en vagn som skickas upp, vänder och rullar ner.</li>
          <li><b>Par.</b> Jämför tecknet på hastighet och acceleration före och efter vändningen.</li>
          <li><b>Alla.</b> Läraren sätter igång mätningen och skickar upp vagnen försiktigt. Jämför grafen mellan ivägskick och ankomst. Bortse från själva stöten mot stoppet.</li></ol>`,
        side:"<figure class=\"panel chapter-figure\" id=\"vt-ramp-setup\" style=\"margin:0\"><svg viewBox=\"0 0 408 156\" role=\"img\" aria-label=\"Sensorvagn på en lutande bana, positiv riktning uppför\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M52 115L354 48 354 115Z\" fill=\"#dceff4\" stroke=\"#08788b\" stroke-width=\"2\"/><path d=\"M30 116H384\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"22\" y=\"85\" width=\"28\" height=\"29\" rx=\"4\" fill=\"#c3d6dc\" stroke=\"#173b48\" stroke-width=\"2\"/><path d=\"M50 86l32 0m-32 10 32-6m-32 16 32-16\" fill=\"none\" stroke=\"#08788b\" stroke-dasharray=\"4 3\"/><g transform=\"translate(121 100) rotate(-12.5)\"><g transform=\"translate(0 0)\"><rect x=\"-18\" y=\"-19\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#08788b\"/><circle cx=\"-11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/><circle cx=\"11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/></g></g><path d=\"M134 63L263 34\" stroke=\"#a6541e\" stroke-width=\"3\" fill=\"none\"/><path d=\"M253 31l10 3-7 8\" stroke=\"#a6541e\" stroke-width=\"3\" fill=\"none\"/><text x=\"210\" y=\"23\" text-anchor=\"middle\">Positiv riktning</text><text x=\"18\" y=\"142\">Sensor</text><text x=\"374\" y=\"142\" text-anchor=\"end\">Svag lutning</text></g></svg><figcaption>Skicka vagnen uppför. Rita din förutsägelse innan vi visar mätkurvan.</figcaption></figure>",
        steps:[`<p>I den ideala grafen är hastigheten först positiv, sedan noll och sist negativ. Även vid vändningen är accelerationen riktad nedför banan. På den svaga lutningen är beloppet mindre än vid fritt fall.</p>${picture(cart.svg,'Idealiserad graf mellan ivägskick och ankomst.')}`]
      },
      {
        title:'Lutningen i v–t-grafen',
        label:'Välj två tider',
        body:`<p>I en v–t-graf visar höjden hastigheten. Lutningen ger accelerationen.</p>
          ${eq(a,f(dv,dt))}
          ${question('Läs två punkter på den idealiserade grafen och beräkna medelaccelerationen. Om grafen hade varit krökt, hur skulle du bestämma accelerationen vid en viss tidpunkt?')}`,
        side:picture(cart.svg.replaceAll('cart-velocity','cart-slope'),'Den räta linjen ger samma lutning i varje intervall.'),
        steps:[`${eq(a,f(n('−1,2')+o('−')+n('1,2'),n(3))+acceleration,q('−0,8',acceleration))}
         <p>Vid en krökt graf ritar du en tangent vid tidpunkten och räknar dess lutning. Lärarens uppmätta vagnkurva gav ungefär −0,81 m/s². Små hack kan bero på mätningen eller rörelsen.</p>`]
      },
      {
        title:'Area mellan v–t-grafen och tidsaxeln',
        label:'Koppla form till enhet',
        body:`<p>Rektangelns höjd har enheten m/s och dess bredd har enheten s. Produkten har därför enheten meter.</p>
         ${question('Läs av den konstanta hastigheten och tiden. Beräkna arean och förklara vad den anger.')}`,
        side:picture(constant.svg,'Arean bildar en rektangel vid konstant hastighet.'),
        steps:[`${eq(ds,mul(q(3,speed),q(10,seconds)),q(30,meters))}
          <p>Area med tecken ovanför axeln är positiv och under axeln negativ. Summan ger förflyttningen. Summera areornas belopp för att få den tillryggalagda sträckan.</p>
          <p>I lärarens vagnförsök var sträckorna uppför och nedför ungefär 0,79 m vardera. Deras förflyttningar har olika tecken.</p>`]
      },
      {
        title:'Tre vägar till sträckan',
        label:'Jämför lösningsmetoder',
        body:`<p>En vagn ökar jämnt från 3 till 15 m/s på 4 s. Positiv riktning gäller hela tiden.</p>
         ${question('Skissa grafen. Välj mellan medelhastighet gånger tid, area och formel. Jämför din uträkning med en kamrats som valt en annan väg.')}`,
        side:picture(linkedV.svg.replaceAll('linked-v','three-methods').replace(/<polygon id="vt-area"[^>]+\/>/,''),'Vid jämn acceleration är v–t-grafen en rät linje.'),
        steps:[
          `<p><b>Medelhastighet.</b> Vid konstant acceleration är medelhastigheten medelvärdet av start- och sluthastigheten.</p>
           ${eq(vm,f(v0+o('+')+v1,n(2)),q(9,speed))}
           ${eq(ds,mul(vm,time),q(36,meters))}`,
          `<p><b>Area.</b> Dela upp i en rektangel och en triangel. Triangelns höjd är hastighetsökningen.</p>
           ${eq(sub(ds,'rektangel'),mul(v0,time),q(12,meters))}
           ${eq(sub(ds,'triangel'),f(mul(o('(')+v1+o('−')+v0+o(')'),time),n(2)),q(24,meters))}
           ${eq(ds,q(12,meters)+o('+')+q(24,meters),q(36,meters))}`,
          `<p><b>Formel.</b> Triangelns höjd är <i>at</i>. Med startpunkten som noll blir sträckan vid konstant acceleration rektangeln plus triangeln. När starthastigheten är noll återstår bara triangeln.</p>
          ${eq(s,mul(v0,time)+o('+')+f(mul(a,p(time,n(2))),n(2)))}
          <p>Här är accelerationen 3 m/s² och båda termerna ger tillsammans 36 m.</p>`
        ]
      },
      {
        title:'Läs accelerationen och räkna area',
        label:'Från a–t till hastighetsändring',
        body:`<p>Höjden i a–t-grafen är accelerationen. Arean med tecken är <i>Δv</i>. För konstant acceleration är <i>Δv</i> = <i>a</i> · <i>Δt</i>. Enheten är m/s² gånger s, alltså m/s.</p>
         ${question('Hur mycket ändras hastigheten under 0–2 s och 2–5 s? Lägg ihop ändringarna med rätt tecken.')}`,
        side:picture(pieceA.svg,'Rektangeln ligger ovanför tidsaxeln, triangeln under.'),
        steps:[`${eq(sub(dv,'1'),mul(q(5,acceleration),q(2,seconds)),q(10,speed))}
          ${eq(sub(dv,'2'),f(mul(q('−4',acceleration),q(3,seconds)),n(2)),q('−6',speed))}
          ${eq(dv,q(10,speed)+o('−')+q(6,speed),q(4,speed))}
          <p>Om föremålet har positiv hastighet vid 2 s börjar det bromsa när accelerationen blir negativ. Vid negativ hastighet kan en negativ acceleration i stället öka farten.</p>`]
      },
      {
        title:'Pröva två diagram för samma rörelse',
        label:'Enskilt beslut och gemensam förklaring',
        body:`<p>Graferna visar samma vagn med starthastigheten 3 m/s och accelerationen 3 m/s². Säg vilken graf du använder för varje fråga.</p>
         ${question('Vid 2 s, hur långt har vagnen kommit och hur mycket har hastigheten ökat? Räkna först på papper. Pröva med reglaget och välj sedan en ny tid.')}
         ${panel}`,
        steps:['<p>Vid 2 s är förflyttningen 12 m från arean i v–t-grafen. Hastighetsändringen är 6 m/s från arean i a–t-grafen.</p>']
      }
    ],
    book:{
      exercisePages:'s. 71–73 och 76',
      body:'<p>Läs v–t-avsnittet på s. 63–72 och a–t-avsnittet på s. 74–76. Gör <strong>alla uppgifter 342–351 och 352–355</strong>. v–t-uppgifterna står på s. 71–73, a–t-uppgifterna på s. 76.</p><p>Rita figur, skriv givet och sökt, välj samband och kontrollera att svaret är rimligt. Gör klart resten hemma.</p><p>Repetera med <a href="https://youtu.be/uotOGiOCP2M">Hastighet-tid-graf</a> eller <a href="https://youtu.be/1pI8b_B59Sk">Arean under v-t-grafen</a> inför arbetet med vagnen och den senare genomgången av konstant acceleration.</p>',
      summary: [
        [3, 'I v–t-grafen är höjden hastighet och lutningen acceleration.'],
        [4, 'I v–t-grafen ger arean med tecken förflyttningen.'],
        [6, 'I a–t-grafen är höjden acceleration och arean med tecken hastighetsändring.'],
        [5, 'Dela arean i en rektangel och en triangel när hastigheten ändras linjärt.']
      ]
    },
    connect
  });
})();
