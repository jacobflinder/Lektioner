(() => {
  'use strict';
  const { n, u, v, o, f, p, sub, quantity: q, eq, math, mul, question, picture, diagram, rect, publish, decimal, acceleration } = window.Fy1Force;
  const inline = window.Fy1Force.inline;
  const F = v('F'), F1 = sub(F, '1'), F2 = sub(F, '2'), res = sub(F, 'res');
  const friction = sub(F, 'fr'), push = sub(F, 'tryck'), a = v('a'), m = v('m'), g = v('g');
  const N = u('N'), kg = u('kg'), plus = o('+'), minus = o('−');
  const squared = value => p(value, n(2));
  const root = value => `<msqrt>${value}</msqrt>`;
  const law = eq(res, mul(m, a));
  const solveA = eq(a, f(res, m));
  const mass = q('0,050', kg);
  const ball = [202, 110];

  const slidesOfCrate = {
    static50: { mass: 50, push: 50, friction: 50 },
    static100: { mass: 50, push: 100, friction: 100 },
    sliding50: { mass: 50, push: 150, friction: 100 },
    sliding100: { mass: 50, push: 200, friction: 100 },
    sliding150: { mass: 50, push: 250, friction: 100 },
    loaded: { mass: 130, push: 350, friction: 244 }
  };
  const crateModel = `<div class="panel chapter-model" id="crate-model">
    ${diagram({
      id: 'crate', title: 'Horisontella krafter på en låda i filmens mätfall',
      backdrop: `<path d="M37 142H359" stroke="#69868e" stroke-width="2"/>${rect(165, 82, 66, 60, 'rx="5" fill="#d9e8ed"')}`,
      height: 224,
      extra: '<g id="crate-acceleration" hidden><path id="crate-a-arrow" fill="none" stroke="#314b88" stroke-width="3"/><text id="crate-a-text" x="30" y="212" font-family="system-ui" font-size="14" fill="#173b48"></text></g>',
      vectors: [
        { to: [275, 111], label: 'Tryck', at: [247, 80], name: 'push' },
        { to: [125, 111], label: 'Friktion', at: [48, 80], kind: 'opposing', name: 'friction' },
        { from: [198, 155], to: [249, 155], label: 'Resultant', at: [218, 180], kind: 'resultant', name: 'result', hidden: true }
      ]
    })}
    <label for="crate-case">Välj mätfall ur filmen</label>
    <select id="crate-case">
      <option value="static50">50 kg · tryck 50 N · stilla</option>
      <option value="static100">50 kg · tryck 100 N · stilla</option>
      <option value="sliding50">50 kg · tryck 150 N · glider</option>
      <option value="sliding100">50 kg · tryck 200 N · glider</option>
      <option value="sliding150">50 kg · tryck 250 N · glider</option>
      <option value="loaded">130 kg · tryck 350 N · glider</option>
    </select>
    <button class="primary" type="button" aria-expanded="false">Visa resultant och acceleration</button>
    <output aria-live="polite"></output>
  </div>`;

  function ballDiagram({ id, name, first, second, firstAt, secondAt, answerAt, rectangle = false }) {
    const move = ([x, y], [dx, dy]) => [x + dx, y + dy];
    const end1 = move(ball, first), end2 = move(ball, second), resultant = move(end1, second);
    const outline = rectangle ? `<path d="M${end1.join(' ')}L${resultant.join(' ')}L${end2.join(' ')}" fill="none" stroke="#52658d" stroke-width="2" stroke-dasharray="4 4"/>` : '';
    return diagram({
      id,
      title: 'Krafterna i fall ' + name,
      origin: ball,
      vectors: [
        { from: id === 'ball-a' ? [ball[0], ball[1] - 8] : ball, to: end1, label: 'F₁', at: firstAt },
        { from: id === 'ball-a' ? [ball[0], ball[1] + 8] : ball, to: end2, label: 'F₂', at: secondAt, kind: 'opposing' }
      ],
      extra: `<g class="force-answer" hidden="hidden">${outline}
        <path d="M${rectangle ? ball.join(' ') : (id === 'ball-a' ? '202 140' : '235 110')}L${rectangle ? resultant.join(' ') : (id === 'ball-a' ? '328 140' : '235 74')}"
          fill="none" stroke="#314b88" stroke-width="3" marker-end="url(#${id}-resultant)"/>
        <text x="${answerAt[0]}" y="${answerAt[1]}" fill="#314b88" font-family="system-ui" font-size="16" font-weight="650">Fᵣₑₛ</text>
      </g>`
    });
  }

  const ballA = ballDiagram({ id: 'ball-a', name: 'A', first: [54, -8], second: [72, 8], firstAt: [227, 92], secondAt: [279, 122], answerAt: [267, 163] });
  const ballB = ballDiagram({ id: 'ball-b', name: 'B', first: [0, -54], second: [0, 18], firstAt: [209, 55], secondAt: [210, 146], answerAt: [244, 79] });
  const ballC = ballDiagram({ id: 'ball-c', name: 'C', first: [-48, 24], second: [-32, -64], firstAt: [142, 155], secondAt: [175, 45], answerAt: [106, 59], rectangle: true });
  const ballD = ballDiagram({ id: 'ball-d', name: 'D', first: [27, -46.765], second: [46.765, 27], firstAt: [231, 66], secondAt: [251, 156], answerAt: [282, 102], rectangle: true });
  const showArrow = 'Visa resultanten i figuren';
  const answerFigure = (caption, figures) => `<div class="panel chapter-model ball-force-panel">
    ${figures}<p>${caption}</p><button type="button" class="force-reveal" aria-expanded="false">${showArrow}</button>
  </div>`;
  const cart = picture(`<svg viewBox="0 0 408 182" role="img" aria-label="Vagn på en horisontell bana, kopplad med en tråd över en trissa till en hängande vikt.">
    <path d="M30 96H316V159" fill="none" stroke="#69868e" stroke-width="3"/>
    <rect x="68" y="58" width="100" height="28" rx="5" fill="#08788b"/>
    <circle cx="87" cy="90" r="6" fill="#173b48"/><circle cx="151" cy="90" r="6" fill="#173b48"/>
    <path d="M168 72H313a17 17 0 0 1 17 17v43" fill="none" stroke="#173b48" stroke-width="2"/>
    <circle cx="313" cy="89" r="14" fill="#d9e8ed" stroke="#173b48" stroke-width="2"/>
    <rect x="312" y="132" width="36" height="33" rx="3" fill="#ad531c"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="66" y="43">m₁ = 0,300 kg</text><text x="181" y="153">m₂ = 0,100 kg</text></g>
  </svg>`, 'Modellen försummar friktion samt trådens och trissans massa.');

  function connect() {
    const model = document.querySelector('#crate-model');
    const select = model.querySelector('select'), button = model.querySelector('button'), result = model.querySelector('output');
    const pushArrow = model.querySelector('#crate-push'), frictionArrow = model.querySelector('#crate-friction'), resultant = model.querySelector('#crate-result');
    let shown = false;

    function update() {
      const current = slidesOfCrate[select.value], net = current.push - current.friction;
      const scale = 0.39;
      pushArrow.querySelector('line').setAttribute('x2', 198 + current.push * scale);
      window.Fy1Force.setLabel(pushArrow.querySelector(window.Fy1Force.labelSelector),current.push+' N');
      frictionArrow.querySelector('line').setAttribute('x2', 198 - current.friction * scale);
      window.Fy1Force.setLabel(frictionArrow.querySelector(window.Fy1Force.labelSelector),current.friction+' N');
      resultant.querySelector('line').setAttribute('x2', 198 + net * scale);
      resultant.toggleAttribute('hidden', !shown || net === 0);
      const accel=net/current.mass, group=model.querySelector('#crate-acceleration'), tip=214+42*accel;
      group.toggleAttribute('hidden',!shown);
      model.querySelector('#crate-a-arrow').setAttribute('d',accel===0?'':'M214 207H'+tip+' m-7-4 7 4-7 4');
      window.Fy1Force.setLabel(model.querySelector('#crate-a-text'),'a = '+decimal(accel)+' m/s²');
      result.innerHTML = shown ? `<span class="crate-result-line">${inline(res+o('=')+n(current.push)+minus+n(current.friction)+o('=')+q(net,N))}.</span> <span class="crate-result-line">${inline(a+o('=')+f(q(net,N),q(current.mass,kg))+o('≈')+q(decimal(net/current.mass),acceleration))}.</span>` : '';
      button.textContent = shown ? 'Dölj resultant och acceleration' : 'Visa resultant och acceleration';
      button.setAttribute('aria-expanded', shown);
    }
    select.addEventListener('change', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.selectedIndex = 0; update(); });
    update();

    for (const panel of document.querySelectorAll('.ball-force-panel')) {
      const toggle = panel.querySelector('button');
      function reveal(visible) {
        for (const group of panel.querySelectorAll('.force-answer')) group.toggleAttribute('hidden', !visible);
        toggle.setAttribute('aria-expanded', visible);
        toggle.textContent = visible ? 'Dölj resultanten' : showArrow;
      }
      toggle.addEventListener('click', () => reveal(toggle.getAttribute('aria-expanded') === 'false'));
      panel.closest('.slide').addEventListener('lesson:reset', () => reveal(false));
    }
  }

  publish({
    chapter: 'Kapitel 4 · Kraft',
    title: 'Newtons andra lag',
    goals: [
      {
        text: 'Avgöra accelerationens riktning från de krafter som verkar på föremålet.',
        exercises: '413–414, 418, 423–425.',
        check: 'En kraft på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> verkar åt höger och en på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> åt vänster. Åt vilket håll accelererar föremålet?',
        answer: '<p>Resultanten är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> åt höger. Accelerationen är riktad åt samma håll.</p>'
      },
      {
        text: 'Använda Newtons andra lag för att beräkna kraft, massa eller acceleration.',
        exercises: '412–414, 416–419 och 421–425.',
        check: 'Hur stor är accelerationen för <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> om kraftresultanten är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>?',
        answer: solveA + eq(a, f(q(6, N), q(3, kg)), q(2, acceleration))
      },
      {
        text: 'Koppla kraftresultanten till ändringar i hastighet.',
        exercises: '414–417, 419–422 och 424–425.',
        check: 'Två likadana bilar saktar ner från samma fart till vila. Varför blir den genomsnittliga bromskraften mindre om inbromsningen tar längre tid?',
        answer: '<p>Samma <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>v</mi></mrow></math> under längre <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>t</mi></mrow></math> ger mindre medelacceleration till beloppet. Samma massa gånger en mindre medelacceleration ger en mindre genomsnittlig bromskraft.</p>'
      }
    ],
    start: {
      title: 'Samma dragkraft, olika rörelse',
      body: question('En låda står still. Du trycker horisontellt men den rör sig inte. Vilken kraft balanserar ditt tryck? Vad måste ändras för att hastigheten ska börja ändras?')
    },
    activity: [
      {
        title: 'Undersök en låda i PhET',
        label: 'Lärardemo och förutsägelser',
        body: `<p>Öppna <a href="https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_sv.html">PhET: Kraft och rörelse – Grunder</a> och välj Acceleration. Lägg fram lådan på 50 kg. Visa krafter, totalsumma, värden och massa. Dölj accelerationen först och pausa mellan försöken.</p>
          <p>Öka trycket från 50 N till strax före rörelsestart. Öka sedan tills lådan glider. Läs av friktionen före och efter rörelsestart. I originalet minskade friktionen i övergången till glidning.</p>
          ${question('Säg vilket håll resultanten pekar. Fördubbla sedan nettokraften på samma låda. Förutsäg vad som händer med accelerationen innan du visar mätaren.')}`,
        steps: ['<p>Med oförändrad massa ger dubbelt så stor resultant dubbelt så stor acceleration. När ett föremål står still anpassar sig vilofriktionen upp till en gräns. I demon är glidfriktionen mindre när lådan börjar glida. Låsningsfria bromsar hjälper hjulen att fortsätta rulla och bilen att gå att styra under hård bromsning.</p>']
      },
      {
        title: 'Kraftlagen',
        label: 'Sätt ord på sambandet',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-roundabout\" viewBox=\"0 0 396 198\" role=\"img\" aria-label=\"Bil på en cirkelbana sedd uppifrån. Hastigheten har olika riktning vid två punkter.\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"190\" cy=\"106\" r=\"72\" stroke=\"#69868e\" stroke-width=\"21\" fill=\"none\"/><circle cx=\"190\" cy=\"106\" r=\"72\" stroke=\"white\" stroke-width=\"1.4\" stroke-dasharray=\"6 5\" fill=\"none\"/><circle cx=\"190\" cy=\"106\" r=\"3\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"23\" width=\"28\" height=\"21\" rx=\"3\" fill=\"#08788b\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"251\" y=\"92\" width=\"21\" height=\"28\" rx=\"3\" fill=\"#08788b\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M207 34L265 34 M258.0574465625788 37.97504110274989L265 34L258.0574465625788 30.024958897250105\" stroke=\"#ad531c\" stroke-width=\"3\" fill=\"none\"/><path d=\"M262 123L262 181 M258.0249588972501 174.0574465625788L262 181L265.9750411027499 174.0574465625788\" stroke=\"#ad531c\" stroke-width=\"3\" fill=\"none\"/><text x=\"271\" y=\"29\" >v</text><text x=\"274\" y=\"177\" >v</text><text x=\"190\" y=\"101\" text-anchor=\"middle\" font-size=\"13\">Centrum</text></g></svg><figcaption>Samma fart, två olika hastighetsriktningar. Rita accelerationen själv.</figcaption></figure>",
        body: `<p>Newtons andra lag, kraftlagen, kopplar kraftresultanten till föremålets massa och acceleration. Accelerationen har samma riktning som kraftresultanten. En kraft kan ändra farten, riktningen eller båda.</p>
          ${law}${solveA}${eq(q(1, N), q(1, u('kg') + o('·') + acceleration))}
          <p>Tyngdkraften nära jorden är Fg = mg, där g ≈ 9,82 m/s². På ett plant bord utan vertikal acceleration balanserar normalkraften tyngdkraften.</p>
          ${question('En resultant på 1 N verkar på 1 kg. Vad blir accelerationen? Åt vilket håll accelererar en bil i en rondell när farten är konstant?')}`,
        steps: [`${eq(a, f(q(1, N), q(1, kg)), q(1, acceleration))}
          <p>I rondellen ändras riktningen. Accelerationen och den resulterande kraften pekar in mot cirkelns centrum.</p>`]
      },
      {
        title: 'Räkna med värden från demon',
        label: 'Förutsäg och pröva',
        body: `<p>Välj höger som positiv riktning. Tryckkraften är åt höger, friktionen åt vänster. Krafterna i höjdled balanserar varandra. Mätfallen kommer från lärarens genomgång.</p>
          ${eq(res, push + minus + friction)}${solveA}
          ${question('Välj först en 50 kg-låda som glider. Förutsäg accelerationen. Lägg sedan till 80 kg i det sista mätfallet och räkna på nytt. Använd både den nya massan och den nya resultanten.')}`,
        side: crateModel,
        steps: [`${eq(res, q(350, N) + minus + q(244, N), q(106, N))}
          ${eq(a, f(q(106, N), q(130, kg)))}${math(a + o('≈') + q('0,82', acceleration))}
          <p>Massan är 50 + 80 = 130 kg. Samma horisontella modell gäller efter att lådan börjat glida.</p>`]
      },
      {
        title: 'Krafter längs samma linje',
        label: 'Genomarbetat exempel · uppgift 413 A–B',
        body: `<p>Massan är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>50</mn><mspace width=".24em"></mspace><mi mathvariant="normal">g</mi><mo>=</mo><mn>0,050</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> i båda fallen. I fall A verkar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>1</mtext></msub><mo>=</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>2</mtext></msub><mo>=</mo><mn>4</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> åt höger. I fall B verkar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>1</mtext></msub><mo>=</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> uppåt och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>2</mtext></msub><mo>=</mo><mn>1</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> nedåt.</p>
          ${question('Välj höger i A och uppåt i B som plus. Beräkna kraftresultanten och accelerationen för varje fall. Markera riktningen.')}`,
        side: answerFigure('Pilarna i A är förskjutna något så att båda syns.',
          `<div class="chapter-columns"><div><strong>Fall A</strong>${ballA}</div><div><strong>Fall B</strong>${ballB}</div></div>`),
        steps: [
          `<p><strong>A.</strong> Positiv riktning åt höger.</p>
            ${eq(res, F1 + plus + F2, q(3, N) + plus + q(4, N), q(7, N))}
            ${eq(a, f(res, m), f(q(7, N), mass), q(140, acceleration))}
            <p>Både kraftresultanten och accelerationen är riktade åt höger.</p>`,
          `<p><strong>B.</strong> Positiv riktning uppåt.</p>
            ${eq(res, F1 + minus + F2, q(3, N) + minus + q(1, N), q(2, N))}
            ${eq(a, f(res, m), f(q(2, N), mass), q(40, acceleration))}
            <p>Både kraftresultanten och accelerationen är riktade uppåt.</p>`
        ]
      },
      {
        title: 'Vinkelräta krafter med olika storlek',
        label: 'Genomarbetat exempel · uppgift 413 C',
        body: `<p>På samma kula verkar nu två vinkelräta krafter. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>1</mtext></msub><mo>=</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>2</mtext></msub><mo>=</mo><mn>4</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Massan är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,050</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>.</p>
          ${question('Rita ett parallellogram i samma skala och ange i vilken riktning diagonalen pekar. Beräkna sedan storleken med Pythagoras och använd kraftlagen.')}`,
        side: answerFigure('Pilarna utgår från samma kula. Visa diagonalen efter ditt eget försök.', ballC),
        steps: [
          `${eq(squared(res), squared(F1) + plus + squared(F2))}
            ${eq(res, root(squared(F1) + plus + squared(F2)))}
            ${eq(res, root(squared(n(3)) + plus + squared(n(4))) + N, root(n(25)) + N, q(5, N))}
            ${eq(a, f(res, m), f(q(5, N), mass), q(100, acceleration))}
            <p>Riktningen är längs rektangelns diagonal från kulan, uppåt åt vänster i figuren.</p>`
        ]
      },
      {
        title: 'Vinkelräta krafter med samma storlek',
        label: 'Elevernas tur · uppgift 413 D',
        body: `<p>Båda krafterna är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. De verkar vinkelrätt på kulan med massan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,050</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>.</p>
          ${question('Pröva själv innan du öppnar stegen. Var går diagonalen? Spara det oavrundade värdet när du räknar accelerationen.')}`,
        side: answerFigure('Pilarna är lika långa. Visa diagonalen efter ditt eget försök.', ballD),
        steps: [
          `${eq(squared(res), squared(F1) + plus + squared(F2))}
            ${eq(res, root(squared(n(3)) + plus + squared(n(3))) + N, root(n(18)) + N)}
            ${math(res + o('≈') + q('4,2', N))}
            ${eq(a, f(res, m), f(root(n(18)) + N, mass))}${math(a + o('≈') + q(85, acceleration))}
            <p>Accelerationen är riktad längs kvadratens diagonal mitt emellan krafterna.</p>`
        ]
      },
      {
        title: 'Välj system innan du räknar',
        label: 'Fördjupning · vagn och hängande vikt',
        body: `<p>Vagnen har massan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,300</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> och den hängande vikten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>. Tråden håller ihop rörelsen så att båda får samma belopp på accelerationen.</p>
          ${question('Rita vad som drar hela systemet längs rörelsen. Byt därefter system till bara vagnen. Vilken kraft accelererar vagnen?')}`,
        side: cart,
        steps: [
          `<p>För hela systemet driver den hängande tyngden rörelsen. Trådens krafter är interna.</p>
            ${eq(res, mul(sub(m, 2), g))}
            ${eq(res, mul(q('0,100', kg), q('9,82', acceleration)), q('0,982', N))}
            ${eq(m, q('0,300', kg) + plus + q('0,100', kg), q('0,400', kg))}
            ${eq(a, f(res, m), f(q('0,982', N), q('0,400', kg)))}${math(a + o('≈') + q('2,46', acceleration))}`,
          `<p>För vagnen ensam är trådens spännkraft Fₛ den horisontella resultanten. Krafterna i höjdled balanserar varandra.</p>
            ${eq(sub(F, 's'), mul(sub(m, 1), a), mul(q('0,300', kg), q('2,455', acceleration)))}
            ${math(sub(F, 's') + o('≈') + q('0,737', N))}`
        ]
      }
    ],
    book: {
      exercisePages: 's. 103–104',
      body: '<p>Läs s. 100–104 och gör <strong>alla uppgifter 412–425</strong> på s. 103–104. Markera 413 om du gjort den under lektionen. Rita kraftfigur, bestäm resultanten, skriv massan i kg och använd kraftlagen. Gör klart resten hemma.</p><p>Vid repetition kan du se <a href="https://youtu.be/rONrD3sp8xM">Newtons andra lag på vektorform</a> och <a href="https://youtu.be/_YPECmqi3Jk">Två exempel på Newtons andra lag</a>.</p>',
      summary: [
        [3, '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>. Accelerationen har samma riktning som resultanten.'],
        [4, 'Subtrahera motriktade krafter och använd hela massan i modellen.'],
        [6, 'För vinkelräta krafter används parallellogram och Pythagoras.']
      ]
    },
    connect
  });
})();
