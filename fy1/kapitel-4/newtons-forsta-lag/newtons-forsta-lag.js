(() => {
  'use strict';
  const { n, u, v, o, f, sub, quantity: q, eq, math, mul, question, picture, diagram, rect, socrative, publish } = window.Fy1Force;
  const F = v('F'), F1 = sub(F, '1'), F2 = sub(F, '2'), res = sub(F, 'res'), weight = sub(F, 'g');
  const lift = sub(F, 'lyft'), Fx = sub(F, 'x'), Fy = sub(F, 'y');
  const alpha = v('α'), plus = o('+'), minus = o('−'), m = v('m'), g = v('g');
  const N = u('N'), fCos = F + u('cos') + alpha, fSin = F + u('sin') + alpha;
  const blockDiagram = diagram({
    id: 'block-forces', title: 'Krafter på en kloss på ett horisontellt bord',
    backdrop: `<path d="M40 143H354" stroke="#69868e" stroke-width="2"/>${rect(162, 86, 72, 57, 'rx="5" fill="#d9e8ed"')}`,
    vectors: [
      { to: [198, 187], label: 'Tyngdkraft Fg', at: [208, 187] },
      { from: [210, 143], to: [210, 67], label: 'Normalkraft FN', at: [220, 67] },
      { to: [306, 111], label: 'Dragkraft', at: [260, 100], name: 'pull', hidden: true },
      { to: [90, 111], label: 'Friktion', at: [90, 100], kind: 'opposing', name: 'drag', hidden: true }
    ]
  });
  const blockModel = `<div class="panel chapter-model" id="block-model">${blockDiagram}<small>De lodräta pilarna är förskjutna något i sidled för att båda ska synas. De verkar längs samma lodlinje i modellen.</small>
    <svg id="block-motion-track" viewBox="0 0 396 70" role="img" aria-label="Lägen med lika långa tidsintervall i en schematisk rörelsemodell" style="display:block;width:100%;height:auto"><g fill="#173b48" font-family="system-ui,sans-serif" font-size="15" stroke-linecap="round" stroke-linejoin="round"><path d="M26 35L370 35" stroke="#9ab4be" stroke-width="1.5" fill="none" /><g id="block-motion-dots" hidden></g><text x="198" y="61" text-anchor="middle" font-size="13">Lika långa tidsintervall</text></g></svg>
    <label for="block-state">Klossens situation</label>
    <select id="block-state">
      <option value="rest">Stilla utan drag</option><option value="steady">Dras med konstant hastighet</option><option value="released">Glider efter att draget upphört</option>
    </select>
    <button class="primary" type="button" aria-expanded="false">Visa horisontella krafter</button>
    <output aria-live="polite"></output>
  </div>`;
  const component = picture(diagram({
    id: 'component-angle', title: 'Kraft på 100 N i vinkel 32 grader från positiv x-riktning',
    origin: [82, 176],
    height: 215,
    extra: `<path d="M82 176H352 M82 176V39 M82 176m52 0a52 52 0 0 0-7.9-27.6 M288 47V176H82" fill="none" stroke="#69868e" stroke-width="1.5" stroke-dasharray="4 3"/>
      <g fill="#173b48" font-family="system-ui" font-size="15"><text x="359" y="181">x</text><text x="67" y="39">y</text><text x="137" y="165">32°</text><text x="178" y="197">Fₓ</text></g>`,
    vectors: [{ to: [288, 47], label: '100 N', at: [213, 59] }]
  }), 'Vinkeln mäts från x-led. Den horisontella komposanten är närliggande katet.');
  const addFigure = picture(diagram({
    id: 'parallel-forces', title: 'Två krafter åt höger på 40 N och 90 N',
    height: 178, origin: [79, 91],
    vectors: [
      { from: [79, 82], to: [167, 82], label: '40 N', at: [116, 69] },
      { from: [79, 100], to: [277, 100], label: '90 N', at: [220, 125], kind: 'opposing' }
    ]
  }), 'Pilarna är förskjutna något i höjd för att båda ska synas. De verkar åt samma håll.');
  const floatFigure = picture(diagram({
    id: 'pool-forces', title: 'Person som flyter stilla, med given tyngdkraft nedåt',
    backdrop: `<path d="M33 106Q48 98 63 106T93 106T123 106T153 106T183 106T213 106T243 106T273 106T303 106T333 106T363 106" stroke="#74a7b6" stroke-width="2" fill="none"/>
      <path d="M142 110Q187 92 254 109" stroke="#69868e" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="267" cy="102" r="8" fill="#69868e"/>`,
    vectors: [{ to: [198, 184], label: '500 N', at: [210, 178] }]
  }), 'Paula flyter stilla. Lägg till den andra kraften på din egen skiss.');
  const floatAnswer = picture(diagram({
    id: 'pool-answer', title: 'Paulas tyngdkraft nedåt och vattnets lika stora lyftkraft uppåt',
    height: 190,
    origin: [198, 95],
    vectors: [
      { to: [198, 155], label: 'Tyngdkraft 500 N', at: [212, 155] },
      { to: [198, 35], label: 'Lyftkraft 500 N', at: [212, 40], kind: 'opposing' }
    ]
  }), 'Krafterna är lika stora och motriktade.');

  function connect() {
    const model = document.querySelector('#block-model');
    const select = model.querySelector('select');
    const button = model.querySelector('button');
    const output = model.querySelector('output');
    const pull = model.querySelector('#block-forces-pull');
    const drag = model.querySelector('#block-forces-drag');
    const feedback = {
      rest: 'Ingen horisontell kraft behövs. Tyngdkraft och normalkraft tar ut varandra.',
      steady: 'Drag och friktion är lika stora och motriktade. Kraftresultanten är noll.',
      released: 'Dragkraften har upphört. Den kvarvarande friktionen pekar bakåt och bromsar klossen.'
    };
    let shown = false;

    function update() {
      pull.toggleAttribute('hidden', !shown || select.value !== 'steady');
      drag.toggleAttribute('hidden', !shown || select.value === 'rest');
      const dots=model.querySelector('#block-motion-dots');
      const positions={rest:[62],steady:[62,132,202,272],released:[62,152,214,248]}[select.value];
      dots.innerHTML=positions.map((x,i)=>'<circle cx="'+x+'" cy="35" r="6" fill="#08788b" stroke="#173b48"/>'+window.Fy1Force.svgLabel(x,19,String(select.value==='rest'?'0–3':i),{anchor:'middle',size:12})).join('');
      dots.toggleAttribute('hidden',!shown);
      output.textContent = shown ? feedback[select.value] : '';
      button.textContent = shown ? 'Dölj horisontella krafter' : 'Visa horisontella krafter';
      button.setAttribute('aria-expanded', shown);
    }
    select.addEventListener('change', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.selectedIndex = 0; update(); });
    update();
  }

  publish({
    chapter: 'Kapitel 4 · Kraft',
    title: 'Krafter och Newtons första lag',
    goals: [
      {
        text: 'Rita och namnge krafter som verkar på samma föremål.',
        exercises: '401–405 och 408–409.',
        check: 'Rita krafterna på en stillastående kloss på ett plant bord när ingen drar i den.',
        answer: '<p>Tyngdkraften verkar nedåt och normalkraften uppåt. Rita lika långa pilar. Det verkar ingen horisontell kraft i den här situationen.</p>'
      },
      {
        text: 'Beräkna en kraftresultant och dela upp en kraft i komposanter.',
        exercises: '401, 403 och 408–411.',
        check: 'Två krafter på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>8</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> verkar vinkelrätt. Hur stor är resultanten?',
        answer: '<p>Rita krafterna i skala och lägg till diagonalen. Pythagoras ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msqrt><mrow><msup><mrow><mn>6</mn></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mn>8</mn></mrow><mn>2</mn></msup></mrow></msqrt><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>=</mo><mn>10</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>.</p>'
      },
      {
        text: 'Använda Newtons första lag för att avgöra om hastigheten ändras.',
        exercises: '402 och 404–409.',
        check: 'En puck glider i rak linje. Vad händer med hastigheten om kraftresultanten är noll?',
        answer: '<p>Pucken behåller sin hastighet, både fart och riktning.</p>'
      }
    ],
    start: {
      title: 'Behövs en kraft för att fortsätta?',
      body: `<p>Lyssna på <a href="https://youtu.be/yUp4W9htmuY">Fysikmys 1 – Newtons rörelselagar</a>. Vi börjar med den första lagen.</p>
        ${question('Skriv vad du tror händer när en kloss knuffas igång och handen sedan släpper. Rita bara de krafter du tror verkar efter knuffen.')}`
    },
    activity: [
      {
        title: 'Dra en kloss med dynamometern',
        label: 'Lärardemo och EPA',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-block-demo\" viewBox=\"0 0 396 150\" role=\"img\" aria-label=\"Träkloss med två olika undersidor, en extra vikt och en dynamometer som drar horisontellt\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 115L375 115\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><rect x=\"54\" y=\"75\" width=\"120\" height=\"40\" rx=\"3\" fill=\"#e4c69f\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"108\" width=\"120\" height=\"7\" rx=\"3\" fill=\"#a76c47\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"89\" y=\"42\" width=\"50\" height=\"33\" rx=\"3\" fill=\"#9eb1ba\" stroke=\"#173b48\" stroke-width=\"1.5\"/><text x=\"114\" y=\"63\" text-anchor=\"middle\" font-size=\"13\">500 g</text><path d=\"M174 96L214 96\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><rect x=\"214\" y=\"83\" width=\"100\" height=\"26\" rx=\"3\" fill=\"#e7f2f4\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M225 85L225 98\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M239 85L239 94\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M253 85L253 94\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M267 85L267 94\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M281 85L281 94\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M295 85L295 98\" stroke=\"#173b48\" stroke-width=\"1\" fill=\"none\" /><path d=\"M314 96L367 96\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><text x=\"114\" y=\"132\" text-anchor=\"middle\">Läder / plexiglas</text><text x=\"264\" y=\"65\" text-anchor=\"middle\">Dynamometer</text><text x=\"114\" y=\"25\" text-anchor=\"middle\">Med / utan vikt</text></g></svg><figcaption>Dra längs bordet. Jämför samma yta med och utan vikt, och olika ytor vid samma massa.</figcaption></figure>",
        body: `<p>Ta fram träkloss med plexiglas- och lädersida, dynamometer och en vikt på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>500</mn><mspace width=".24em"></mspace><mi mathvariant="normal">g</mi></mrow></math>. Dra horisontellt. Pröva vardera sidan med och utan vikten. Läs av dragkraften när klossen precis börjar röra sig.</p>
          ${question('Enskilt: rangordna de fyra fallen. Par: motivera vilka jämförelser som faktiskt isolerar ytan respektive massan. Alla: jämför era förutsägelser med de fyra avläsningarna.')}`,
        steps: ['<p>Jämför klossen med och utan vikt på samma yta. Jämför sedan läder och plexiglas med samma massa. I originalets försök behövdes ett större drag med läder nedåt och när en vikt lades på.</p>']
      },
      {
        title: 'Rita krafterna på klossen',
        label: 'Förutsäg och pröva',
        body: `<p>En kraft har storlek och riktning och mäts i newton (N). Tyngdkraften <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>g</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math> verkar nedåt från masscentrum. Bordets normalkraft <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math> verkar vinkelrätt mot bordet. Vid horisontellt drag balanserar de varandra här.</p>
          <p>Friktion motverkar glidning eller tendensen till glidning. Vid glidning beskriver Ffr = μFN modellen. μ = 0,12 betyder 12 procent av normalkraften.</p>
          ${question('Rita de horisontella krafterna i vart och ett av modellens tre lägen. Öppna för att jämföra. Skulle kraftpilarna ändras om klossen fortsatte åt höger men bromsade?')}`,
        side: blockModel
      },
      {
        title: 'Från tankeförsök till tröghetslagen',
        label: 'Förklara en observation',
        body: `<p>Aristoteles utgick från vardagsrörelse. Galilei studerade bland annat rörelse på lutande plan. Newton beskrev rörelse med lagarna i <i>Principia</i>. Vid mycket höga hastigheter behövs Einsteins relativitetsteori.</p>
          <p>Kraftresultanten är vektorsumman av alla krafter på föremålet. När den är noll förblir föremålet i vila eller rör sig med konstant hastighet. Det är Newtons första lag, tröghetslagen.</p>
          ${question('Samma tänkta knuff ges åt en luftkuddepuck och åt ett föremål långt ute i rymden. Vad behövs för att de ska fortsätta? Vad måste hända för att de ska bromsa?')}`,
        steps: ['<p>Så länge kraftresultanten är noll fortsätter rörelsen. Luftkudden minskar kontakten med underlaget, liksom svävningen hos maglev minskar kontakten med rälsen. En raketmotor kan ge en kraft mot rörelsen. Krafter kan ändra fart, riktning, rotation eller form.</p>']
      },
      {
        title: 'Lägg ihop krafter',
        label: 'Genomarbetat exempel · uppgift 401',
        body: `<p>Vid vektoraddition flyttar du en kopia av en pil utan att vrida den. Lägg svansen vid den första pilens spets eller använd parallellogrammens diagonal. Två krafter åt samma håll kan adderas direkt. Vid rät vinkel kan du använda Pythagoras.</p>
          ${question('Rita resultanten till 40 N och 90 N åt höger. Vad skulle ändras om 40 N i stället var riktad åt vänster?')}`,
        side: addFigure,
        steps: [`${eq(res, F1 + plus + F2, q(40, N) + plus + q(90, N), q(130, N)).replace('class="chapter-math"','class="chapter-math chapter-math-long"')}
          <p>Resultanten är 130 N åt höger. I det andra fallet blir den 90 − 40 = 50 N åt höger.</p>`]
      },
      {
        title: 'En person flyter stilla',
        label: 'Uppgift 402',
        body: `<p>Två krafter verkar på Paula. Tyngdkraften är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>500</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> nedåt. Välj uppåt som positiv riktning.</p>
          ${question('Använd tröghetslagen. Rita den andra kraften i samma skala och motivera både längd och riktning.')}`,
        side: floatFigure,
        steps: [`<div class="chapter-columns"><div>${eq(res, lift + minus + weight, q(0, N))}${eq(lift, weight, q(500, N))}
          <p>Vattnets lyftkraft är 500 N uppåt. Pilarna blir lika långa.</p></div>${floatAnswer}</div>`]
      },
      {
        title: 'Dela upp en sned kraft',
        label: 'Genomarbetat exempel · uppgift 403',
        body: `<p>Komposanterna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>x</mtext></msub></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>y</mtext></msub></mrow></math> ger tillsammans samma kraft. Vid vinkeln <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>α</mi></mrow></math> från x-led är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>x</mtext></msub></mrow></math> den närliggande kateten och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>y</mtext></msub></mrow></math> den motstående. Cosinus är närliggande/hypotenusa. Sinus är motstående/hypotenusa. Tangens är motstående/närliggande.</p>
          ${question('Välj sinus eller cosinus för att få den horisontella komposanten i figuren. Förklara ditt val innan du räknar.')}`,
        side: component,
        steps: [`${eq(u('cos') + alpha, f(Fx, F))}
          ${eq(Fx, fCos, mul(q(100, N), u('cos') + n(32) + o('°')))}
          ${math(Fx + o('≈') + q(85, N))}
          ${eq(Fy, fSin)}
          <p>Den horisontella komposanten är ungefär 85 N åt höger. <a href="https://youtu.be/v2Ma2dSEQMM">Repetera trigonometri inför Newtons lagar</a>.</p>`]
      },
      {
        ...socrative('401. Kraft', 'SOC-33325325'),
        body: `${socrative('401. Kraft', 'SOC-33325325').body}
          <p>Instuderingsfråga från originalet. Samma tyngdkraft som för <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> på jorden ska uppnås på månen, där <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>≈</mo><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>. Vilken massa behövs?</p>`,
        steps: [`${eq(weight, mul(q(60, u('kg')), q('9,82', window.Fy1Force.acceleration)), q('589,2', N))}
          ${eq(m, f(weight, g), f(q('589,2', N), q('1,6', window.Fy1Force.acceleration)))}
          <p>Massan blir ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>370</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> på månen.</p>`]
      }
    ],
    book: {
      exercisePages: 's. 98–99',
      body: '<p>Läs s. 90–99 och gör <strong>alla uppgifter 401–411</strong> på s. 98–99. Markera 401–403 om du gjort dem under genomgången. Börja med en kraftfigur och välj vilken riktning som är positiv. Gör klart resten hemma.</p>',
      summary: [
        [3, 'Rita varje kraft med riktning och storlek och ange vad som utövar den.'],
        [4, 'Noll resultant ger oförändrad hastighet.'],
        [5, 'Addera krafter som vektorer.'],
        [7, 'Från x-axeln blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>x</mtext></msub><mo>=</mo><mi>F</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>y</mtext></msub><mo>=</mo><mi>F</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math>.']
      ]
    },
    connect
  });
})();
