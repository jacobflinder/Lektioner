(() => {
  'use strict';
  const { graph, question, picture, table, publish } = window.Fy1Force;
  const {inline, quantity, u, v, n, o, f, speed, acceleration} = window.Fy1Force;
  const setup = picture(`<svg viewBox="0 0 396 186" role="img" aria-label="Vagn på 250 gram på en vågrät bana, kopplad över en trissa till en hängande vikt på 50 gram">
    <path d="M25 92H300v80" fill="none" stroke="#69868e" stroke-width="3"/>
    <rect x="68" y="56" width="93" height="27" rx="4" fill="#08788b"/>
    <circle cx="87" cy="87" r="6" fill="#173b48"/><circle cx="144" cy="87" r="6" fill="#173b48"/>
    <circle cx="298" cy="84" r="14" fill="#d9e8ed" stroke="#173b48" stroke-width="2"/>
    <path d="M161 67H298a17 17 0 0 1 17 17v43" fill="none" stroke="#173b48" stroke-width="2"/>
    <rect x="301" y="127" width="28" height="32" rx="3" fill="#ad531c"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="68" y="44">mᵥₐ = 0,250 kg</text><text x="163" y="151">mᵥᵢ = 0,050 kg</text></g>
  </svg>`, 'Vagnen och vikten har samma belopp på accelerationen när tråden är sträckt.');
  const sampleTable = table(['Tid (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">s</mi></mrow></math>)', 'Hastighet (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>)'], [['1,10', '0,119'], ['1,20', '0,279'], ['1,30', '0,439'], ['1,50', '0,690']].map(values=>values.map(value=>inline(n(value)))));
  const plotted = [[1, 0], [1.1, 0.119], [1.2, 0.279], [1.3, 0.439], [1.4, 0.575], [1.5, 0.690]];
  const sample = graph({
    id:'cart-speed', title:'Exempel på v–t-graf för sensorvagnen',
    xMax:1.6, yMax:0.8, xTicks:[0,0.4,0.8,1.2,1.6], yTicks:[0,0.2,0.4,0.6,0.8], yLabel:'v (m/s)',
    path: [[0, 0], ...plotted],
    overlay: '<line id="cart-run-secant" stroke="#ad531c" stroke-width="7" stroke-opacity=".7" hidden="hidden"/><circle id="cart-run-start" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/><circle id="cart-run-end" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/>'
  });
  const measurement = `<div id="cart-run" class="panel chapter-model">${sample.svg}
    <label for="cart-run-window">Mätintervall</label>
    <select id="cart-run-window"><option value="early">1,10–1,30 s</option><option value="late">1,20–1,50 s</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa lutningen</button>
    <output aria-live="polite"></output>
  </div>`;
  const format = new Intl.NumberFormat('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 3 });

  function connect() {
    const model = document.querySelector('#cart-run'), select = model.querySelector('select');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const line = model.querySelector('#cart-run-secant');
    const start = model.querySelector('#cart-run-start'), end = model.querySelector('#cart-run-end');
    const samples = {early: [plotted[1], plotted[3]], late: [plotted[2], plotted[5]]};
    let revealed = false;

    function update() {
      const [[t0, v0], [t1, v1]] = samples[select.value];
      const dt = t1 - t0, dv = v1 - v0;
      for (const [i, t, v, dot] of [[1, t0, v0, start], [2, t1, v1, end]]) {
        const x = sample.x(t), y = sample.y(v);
        line.setAttribute('x' + i, x);
        line.setAttribute('y' + i, y);
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        dot.toggleAttribute('hidden', !revealed);
      }
      line.toggleAttribute('hidden', !revealed);
      button.setAttribute('aria-expanded', revealed);
      button.textContent = revealed ? 'Dölj lutningen' : 'Visa lutningen';
      output.innerHTML = revealed ? `${inline(v('Δ')+v('v')+o('=')+quantity(format.format(dv),speed))} och ${inline(v('Δ')+v('t')+o('=')+quantity(format.format(dt),u('s')))}. Lutning ${inline(o('≈')+quantity(format.format(dv / dt),acceleration))}.` : '';
    }
    select.addEventListener('change', () => { revealed = false; update(); });
    button.addEventListener('click', () => { revealed = !revealed; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { revealed = false; select.value = 'early'; update(); });
    update();
  }

  publish({
    chapter: 'Kapitel 4 · Kraft',
    title: 'Försök med vagn och vikt',
    goals: [
      {
        text:'Välja vagn och vikt som system och beräkna deras gemensamma acceleration.',
        exercises:'Försök A. Bokstöd 412–414.',
        check:'Vilken massa står i nämnaren när du räknar accelerationen för hela systemet?',
        answer:'<p>Vagnens och viktens sammanlagda massa, eftersom båda accelereras.</p>'
      },
      {
        text:'Byta till vagnen som system och beräkna snörkraften.',
        exercises:'Försök B. Bokstöd 412 och 425.',
        check:'Vilken snörkraft behövs för att en vagn på 0,250 kg ska accelerera med 1,6 m/s² på en bana där friktionen kan försummas?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi><mo>=</mo><mn>0,250</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>0,40</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>.</p>'
      },
      {
        text:'Bestämma accelerationen från lutningen i en v–t-graf och jämföra den med en beräkning.',
        exercises:'Försök C. Bokstöd 416–417.',
        check:'Hastigheten går från 0,10 till 0,42 m/s på 0,20 s. Vad är medelaccelerationen?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mfrac><mrow><mn>0,32</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow><mrow><mn>0,20</mn><mspace width=".24em"></mspace><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>.</p>'
      }
    ],
    start: {
      title:'Hur stor acceleration får vagnen?',
      body:question('Se uppställningen. Vilken kraft sätter igång rörelsen och vilka massor accelereras? Svara på båda frågorna innan ni gör en beräkning.'),
      side:setup
    },
    activity:[
      {
        title:'Rita figur, ange givet och sökt',
        label:'Förbered försöket',
        body:`<p>Ordna en vågrät bana, sensorvagn på 250 g, trissa, lätt tråd och hängande vikt på 50 g. Låt tråden löpa i höjd med vagnens fäste och över trissan. Placera ett stopp så att vagnen fångas upp och vikten aldrig träffar golvet under mätningen.</p>
          <p>För modellen försummas friktion samt trådens och trissans massa.</p>
          ${question('Skriv mᵥₐ i kg, mᵥᵢ i kg och g med enhet. Markera riktningen framåt för vagnen och nedåt för vikten. Ange också a och Fₛ som sökta.')}`,
        side:setup
      },
      {
        title:'A · Bestäm accelerationen',
        label:'Genomarbetat exempel',
        body:`<p>Välj båda kropparna som system. Tråden håller ihop rörelsen så att accelerationerna har samma belopp. Trådens krafter är interna i systemet. Vagnens tyngdkraft och normalkraft balanserar varandra.</p>
          ${question('Vilken yttre kraft driver rörelsen längs banan och nedåt? Beräkna den gemensamma accelerationen innan du visar lösningen.')}`,
        side:setup,
        steps:['<p>Newtons andra lag längs rörelsen ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>. Här är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><msub><mi>m</mi><mtext>vi</mtext></msub><mi>g</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>=</mo><msub><mi>m</mi><mtext>va</mtext></msub><mo>+</mo><msub><mi>m</mi><mtext>vi</mtext></msub></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>m</mi><mtext>vi</mtext></msub><mi>g</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mtext>va</mtext></msub><mo>+</mo><msub><mi>m</mi><mtext>vi</mtext></msub><mo>)</mo><mi>a</mi></mrow></math></p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mtext>vi</mtext></msub><mi>g</mi></mrow><mrow><msub><mi>m</mi><mtext>va</mtext></msub><mo>+</mo><msub><mi>m</mi><mtext>vi</mtext></msub></mrow></mfrac></mrow></math></p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>0,050</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>9,82</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow><mrow><mn>0,250</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>+</mo><mn>0,050</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mfrac><mrow><mn>0,491</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow><mrow><mn>0,300</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>≈</mo><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>.</p>']
      },
      {
        title:'B · Byt system till bara vagnen',
        label:'Rita om och beräkna',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-cart-alone\" viewBox=\"0 0 396 153\" role=\"img\" aria-label=\"Vagnen ensam som system. Tråden fortsätter åt höger utanför systemgränsen.\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 104L374 104\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><g transform=\"translate(153 104)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><path d=\"M179 87L351 87\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><rect x=\"106\" y=\"58\" width=\"93\" height=\"61\" rx=\"8\" fill=\"none\" stroke=\"#314b88\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"153\" y=\"45\" text-anchor=\"middle\">System: vagnen</text><text x=\"153\" y=\"140\" text-anchor=\"middle\">0,250 kg</text><text x=\"306\" y=\"74\" text-anchor=\"middle\">Tråd</text></g></svg><figcaption>Vikten ingår inte i systemet här. Rita krafterna på vagnen.</figcaption></figure>",
        body:`<p>Avgränsa nu vagnen på 0,250 kg. Snörkraften verkar horisontellt på vagnen. Accelerationen från A gäller fortfarande.</p>
          ${question('Rita vagnens krafter. Pröva om snörkraften ska vara större, lika stor eller mindre än den hängande viktens tyngdkraft. Beräkna Fₛ.')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>s</mtext></msub></mrow></math> och därför <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><msub><mi>m</mi><mtext>va</mtext></msub><mi>a</mi></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>≈</mo><mn>0,250</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>0,40</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>.</p><p>Det är mindre än viktens tyngdkraft <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,491</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Skillnaden behövs för att accelerera själva vikten nedåt.</p>']
      },
      {
        title:'C · Mät med sensorvagnen',
        label:'Lärardemo och elevavläsning',
        body:`<p>Anslut Smart Cart i PASCO SPARKvue och välj hastighet mot tid. Starta insamlingen och släpp vagnen utan knuff. Stoppa insamlingen efter passagen. Mät i den tidiga, ungefär räta delen efter att vagnen kommit i rörelse och före stoppet.</p>
          ${question('Bestäm var den räta delen börjar och slutar. Markera två avlästa punkter i samma del och beräkna Δv/Δt. Om ni använder en linjär anpassning, hitta koefficienten för t.')}`,
        steps:['<p>I v–t-grafen är lutningen acceleration. En linjär anpassning kan skrivas <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><mi>k</mi><mi>t</mi><mo>+</mo><mi>m</mi></mrow></math> eller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><mi>m</mi><mi>t</mi><mo>+</mo><mi>b</mi></mrow></math> beroende på programmet. Koefficienten framför t är lutningen. I originalet visade tangentverktyget lutningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,617</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi><mo>=</mo><mn>1,270</mn><mspace width=".24em"></mspace><mi mathvariant="normal">s</mi></mrow></math>. Det är ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>, i linje med beräkningen.</p>']
      },
      {
        title:'Läs lutningen, jämför intervallen',
        label:'Pröva med övningsdata',
        body:`<p>Tabellen och grafen innehåller övningsvärden. Välj två punkter och beräkna lutningen innan du visar resultatet.</p>
          ${sampleTable}
          ${question('Jämför ett tidigt och ett senare intervall. Varför ger v/t från en enda punkt ett annat tal? Vilket intervall skulle du använda för att jämföra med modellen?')}`,
        side:measurement,
        steps:['<p>Tidiga intervallet ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mo>(</mo><mn>0,439</mn><mo>−</mo><mn>0,119</mn><mo>)</mo><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow><mrow><mo>(</mo><mn>1,30</mn><mo>−</mo><mn>1,10</mn><mo>)</mo><mspace width=".24em"></mspace><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>1,60</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>. Mätningen startade innan vagnen började rulla. Därför är det skillnaden mellan två punkter som ska divideras, inte punktens värde på v och t.</p>']
      }
    ],
    book:{
      title:'Redovisa försöket',
      exitIntro:'Svara enskilt. Använd dina beräkningar och din mätning under respektive mål.',
      goalReferenceLabel:'Försöksfrågor och bokstöd',
      body:'<p>Redovisa <strong>Försök A–C</strong>. Visa figuren och båda beräkningarna. Lägg till v–t-grafen, mätintervallet, uppmätt acceleration och en förklaring till eventuell skillnad. Tänk på friktion, trissans rotation och valet av intervall.</p><p>Om det finns tid kvar, avsluta tidigare tilldelade bokuppgifter och träna i <a href="https://km.se/">Kunskapsmatrisen</a> på Kraftlagen och Kraft och rörelse.</p>',
      summary:[[3,'Hela systemet accelereras av den hängande viktens tyngdkraft i modellen.'],[4,'För vagnen ensam är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><msub><mi>m</mi><mtext>va</mtext></msub><mi>a</mi></mrow></math>.'],[5,'Välj den ungefär linjära delen i v–t-grafen och beräkna dess lutning.']]
    },
    connect
  });
})();
