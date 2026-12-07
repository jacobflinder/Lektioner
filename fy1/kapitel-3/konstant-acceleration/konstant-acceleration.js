(() => {
  'use strict';
  const { n, v, o, f, p, sub, quantity: q, eq, math, mul, question, picture, graph, publish, inline, speed, acceleration, seconds, meters } = window.Fy1Motion;
  const velocity = v('v'), v0 = sub(velocity, '0'), a = v('a'), t = v('t'), s = v('s'), g = v('g');
  const plus = o('+'), minus = o('−'), squared = value => p(value, n(2));
  const paren = value => o('(') + value + o(')');
  const difference = velocity + minus + v0;
  const sum = velocity + plus + v0;
  const frictionlessFall = eq(velocity, v0 + minus + g + t) + eq(s, v0 + t + minus + f(g + squared(t), n(2)));
  const speedLaw = eq(velocity, v0 + plus + a + t);
  const positionLaw = eq(s, v0 + t + plus + f(a + squared(t), n(2)));
  const timeLaw = eq(t, f(difference, a));
  const noTimeLaw = eq(n(2) + a + s, squared(velocity) + minus + squared(v0));
  const car = picture(`<svg viewBox="0 0 408 145" role="img" aria-label="Bil på väg åt höger. Positiv riktning åt höger och acceleration åt vänster.">
    <path d="M22 100H384 M282 24h91l-12-7m12 7-12 7" stroke="#173b48" stroke-width="2.5" fill="none"/>
    <path d="M98 65h-46l12-7m-12 7 12 7" stroke="#ad531c" stroke-width="3" fill="none"/>
    <path d="M112 92V74l18-3 15-16h47l19 17 26 5v15Z" fill="#08788b"/>
    <circle cx="142" cy="94" r="8" fill="#173b48"/><circle cx="208" cy="94" r="8" fill="#173b48"/>
    <path d="M226 52h60l-10-7m10 7-10 7" stroke="#08788b" stroke-width="3" fill="none"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><foreignObject x="284" y="31" width="45" height="24"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>+</mo></mrow></math></div></foreignObject><foreignObject x="245" y="23" width="45" height="24"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow></math></div></foreignObject><foreignObject x="61" y="34" width="45" height="24"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math></div></foreignObject><text x="103" y="126">Färdriktningen är positiv.</text></g></svg>`,
    'Bilens hastighet är riktad framåt medan den bromsar.');

  const area = graph({
    id: 'acceleration-area', title: 'Rät v–t-graf för en konstant acceleration på 2 m/s²',
    xMax: 3, yMax: 12, xTicks: [0, 1, 2, 3], yTicks: [0, 2, 4, 6, 8, 10, 12], yLabel: 'v (m/s)',
    overlay: `<polygon id="start-rectangle" fill="#bddbe3" hidden="hidden"/>
      <polygon id="change-triangle" fill="#f3c6a9" hidden="hidden"/>
      <polyline id="uniform-line" fill="none" stroke="#08788b" stroke-width="4"/>`
  });
  const areaModel = `<div class="panel chapter-model" id="uniform-area">${area.svg}
    <svg id="uniform-track" viewBox="0 0 408 68" role="img" aria-label="Vagnens förflyttning från start på en rak bana">
<g font-family="system-ui" font-size="14" fill="#173b48"><path d="M30 36H378" stroke="#173b48" stroke-width="2"/><path d="M30 32v9" stroke="#173b48"/><foreignObject x="12" y="39" width="36" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math></div></foreignObject><path d="M117 32v9" stroke="#173b48"/><foreignObject x="99" y="39" width="36" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn></mrow></math></div></foreignObject><path d="M204 32v9" stroke="#173b48"/><foreignObject x="186" y="39" width="36" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12</mn></mrow></math></div></foreignObject><path d="M291 32v9" stroke="#173b48"/><foreignObject x="273" y="39" width="36" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>18</mn></mrow></math></div></foreignObject><path d="M378 32v9" stroke="#173b48"/><foreignObject x="360" y="39" width="36" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>24</mn></mrow></math></div></foreignObject><foreignObject x="388" y="39" width="15" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:right;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject><g id="uniform-track-cart" hidden><rect x="-18" y="17" width="36" height="14" rx="3" fill="#08788b"/><circle cx="-11" cy="32" r="4" fill="#173b48"/><circle cx="11" cy="32" r="4" fill="#173b48"/></g></g></svg>
    <label for="uniform-start">Starthastighet</label>
    <select id="uniform-start"><option value="4">Fyra meter per sekund</option><option value="0">Från vila</option></select><span id="uniform-selected-speed" aria-hidden="true"></span>
    <button class="primary" type="button" aria-expanded="false">Visa area och sträcka</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const model = document.querySelector('#uniform-area');
    const select = model.querySelector('select');
    const button = model.querySelector('button');
    const rectangle = model.querySelector('#start-rectangle'), triangle = model.querySelector('#change-triangle');
    const line = model.querySelector('#uniform-line');
    const output = model.querySelector('output');
    let shown = false;

    function update() {
      const initial = Number(select.value), final = initial + 6;
      model.querySelector('#uniform-selected-speed').innerHTML=inline(q(initial,speed));
      line.setAttribute('points', area.poly([[0, initial], [3, final]]));
      rectangle.setAttribute('points', area.poly([[0, 0], [3, 0], [3, initial], [0, initial]]));
      triangle.setAttribute('points', area.poly([[0, initial], [3, initial], [3, final]]));
      rectangle.toggleAttribute('hidden', !shown || initial === 0);
      triangle.toggleAttribute('hidden', !shown);
      const cart=model.querySelector('#uniform-track-cart');cart.toggleAttribute('hidden',!shown);cart.setAttribute('transform','translate('+(30+348*(3*initial+9)/24)+' 0)');
      button.setAttribute('aria-expanded', shown);
      button.textContent = shown ? 'Dölj area och sträcka' : 'Visa area och sträcka';
      output.innerHTML = shown ? `Rektangel ${inline(q(3*initial,meters))}. Triangel ${inline(q(9,meters))}. Sträcka ${inline(q(3*initial+9,meters))}.` : '';
    }

    select.addEventListener('change', update);
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.value = '4'; update(); });
    update();
  }

  publish({
    title: 'Konstant acceleration',
    goals: [
      {
        text: 'Beräkna hastighet, acceleration eller tid vid konstant acceleration.',
        exercises: '356–362 och 366.',
        check: 'En vagn har <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>. När har den hastigheten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>?',
        answer: timeLaw + eq(t, f(q(10, speed) + minus + q(4, speed), q(2, acceleration)), q(3, seconds))
      },
      {
        text: 'Beräkna sträcka med v–t-grafen eller en rörelseformel och förklara valet.',
        exercises: '356–363.',
        check: 'För samma vagn, vilken sträcka ger v–t-grafen mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>?',
        answer: '<p>Rektangeln ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac><mo>·</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi><mo>=</mo><mn>12</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Triangeln ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>6</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac><mo>·</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mo>=</mo><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Sträckan är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>21</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>.</p>'
      },
      {
        text: 'Välja positiv riktning och använda rörelseformlerna i fritt fall.',
        exercises: '364–365 och 367.',
        check: 'En boll kastas rakt upp. Vilket tecken har accelerationen under uppfärden och nedfärden om uppåt är positivt?',
        answer: '<p>Accelerationen är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><mi>g</mi></mrow></math> under båda delarna av rörelsen. Hastigheten är positiv uppåt, noll i högsta punkten och negativ nedåt.</p>'
      }
    ],
    start: {
      title: 'När hastigheten ändras jämnt',
      body: question('En vagn ökar hastigheten med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> varje sekund. Skissa en v–t-graf för start från vila och en för start i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Vad ändras i grafen?')
    },
    activity: [
      {
        title: 'Från lutning till hastighet',
        label: 'Återkalla och förklara',
        body: `<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow></math> är starthastigheten, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> hastigheten efter tiden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math> den konstanta accelerationen. I v–t-grafen är accelerationen linjens lutning.</p>
          ${eq(a, f(difference, t))}${eq(difference, a + t)}${speedLaw}
          ${question('Vad blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>v</mi></mrow></math> under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> om <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>? Vad blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> om <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>, och vad visar grafen om <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math> är negativ?')}`,
        steps: ['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>v</mi></mrow></math> blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Vid negativ <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math> lutar linjen nedåt.</p>']
      },
      {
        title: 'Från area till sträcka',
        label: 'Förutsäg och pröva',
        body: `<p>Läs arean i en v–t-graf som förflyttning. Här rör sig vagnen hela tiden framåt. Rektangeln har höjden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow></math>. Triangeln har höjden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mi>a</mi><mi>t</mi></mrow></math>. Båda har basen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math>.</p>
          ${positionLaw}
          ${question('Beräkna areorna vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> innan du visar modellen. Byt sedan till start från vila. Vilken del försvinner? Vad återstår om <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mn>0</mn></mrow></math>?')}`,
        side: areaModel,
        steps: [`<p>Från vila återstår triangeln <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi>a</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>. Vid konstant hastighet återstår bara rektangeln <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi></mrow></math>. För konstant acceleration är medelhastigheten medelvärdet av start- och sluthastigheten.</p>
          ${eq(sub(velocity, 'medel'), f(sum, n(2)))}${eq(s, f(sum, n(2)) + t)}`]
      },
      {
        title: 'Fritt fall med uppåt som plus',
        label: 'Förklara tecknen',
        body: `<p>När luftmotståndet är försumbart är accelerationen riktad nedåt. Väljer vi uppåt som positivt får vi <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mi>g</mi></mrow></math>, med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>≈</mo><mn>9,82</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>. Då blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math> lägesändringen från start.</p>
          ${frictionlessFall}
          ${question('En sten släpps från vila vid ett stup. Efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>, vad blir lägesändringen och hastigheten? Vad betyder tecknen för djup och fart?')}`,
        side: "<figure id=\"constant-fall-cliff\" class=\"panel chapter-figure\" style=\"margin:0\"><svg viewBox=\"0 0 408 150\" role=\"img\" aria-label=\"Sten vid kanten av ett stup, positiv riktning uppåt och acceleration nedåt\"><g font-family=\"system-ui\" font-size=\"15\" fill=\"#173b48\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M18 45H172V139H390\" fill=\"none\" stroke=\"#173b48\" stroke-width=\"3\"/><path d=\"M18 45H172V139H18Z\" fill=\"#d9e3e5\"/><circle cx=\"190\" cy=\"45\" r=\"8\" fill=\"#08788b\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M198 45H366\" stroke=\"#9ab4be\" stroke-dasharray=\"5 4\"/><foreignObject x=\"210\" y=\"14\" width=\"130\" height=\"26\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>s</mi><mo>=</mo><mn>0</mn></mrow></math> vid start</div></foreignObject><path d=\"M344 121V72l-6 10m6-10 6 10\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\"/><foreignObject x=\"355\" y=\"65\" width=\"24\" height=\"24\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mo>+</mo></mrow></math></div></foreignObject><path d=\"M226 66v42l-6-10m6 10 6-10\" fill=\"none\" stroke=\"#a6541e\" stroke-width=\"3\"/><foreignObject x=\"238\" y=\"84\" width=\"100\" height=\"26\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mi>g</mi></mrow></math></div></foreignObject></g></svg><figcaption>Positiv riktning uppåt; stenen släpps från vila vid nollnivån.</figcaption></figure>",
        steps: [`${eq(velocity, q(0, speed) + minus + mul(q('9,82', acceleration), q(2, seconds)), q('−19,64', speed))}
          ${eq(s, f(mul(q('−9,82', acceleration), squared(paren(q(2, seconds)))), n(2)), q('−19,64', meters))}
          <p>Stenen är ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> under startpunkten och farten är ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> nedåt.</p>`]
      },
      {
        title: 'När tiden saknas',
        label: 'Välj ett samband',
        body: `<p>Vid konstant acceleration kan vi koppla start- och sluthastighet till förflyttning utan att först räkna ut tiden.</p>
          ${noTimeLaw}
          ${question('Ett flygplan ska från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>340</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math> på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0</mn><mspace width=".24em"/><mi mathvariant="normal">km</mi></mrow></math>. Markera givet och sökt. Vilken storhet behöver du omvandla, och vilket samband innehåller allt du behöver?')}`,
        side: "<figure id=\"constant-runway\" class=\"panel chapter-figure\" style=\"margin:0\"><svg viewBox=\"0 0 408 158\" role=\"img\" aria-label=\"Flygplan på rak bana med 1,0 kilometer mellan start och slut. Starthastighet noll och sluthastighet 340 kilometer per timme.\"><g font-family=\"system-ui\" font-size=\"15\" fill=\"#173b48\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M22 83H386 M22 102H386\" stroke=\"#173b48\" stroke-width=\"2\"/><g fill=\"#dceff4\" stroke=\"#08788b\" stroke-width=\"2\"><path d=\"M33 72l18-9 30-2 13-10 10 1-7 10 26 1 11 5-11 5H51Z\"/><path d=\"M273 72l18-9 30-2 13-10 10 1-7 10 26 1 11 5-11 5h-72Z\"/></g><foreignObject x=\"32\" y=\"9\" width=\"90\" height=\"26\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn></mrow></math></div></foreignObject><foreignObject x=\"218\" y=\"2\" width=\"164\" height=\"37\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:right;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>v</mi><mo>=</mo><mn>340</mn><mspace width=\".24em\"/><mfrac><mrow><mi mathvariant=\"normal\">km</mi></mrow><mrow><mi mathvariant=\"normal\">h</mi></mrow></mfrac></mrow></math></div></foreignObject><path d=\"M83 111v17 M323 111v17 M83 120H323\" stroke=\"#173b48\" stroke-width=\"1.5\"/><foreignObject x=\"135\" y=\"128\" width=\"136\" height=\"28\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>s</mi><mo>=</mo><mn>1,0</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">km</mi></mrow></math></div></foreignObject></g></svg><figcaption>Start och slut; tiden är inte given.</figcaption></figure>",
        steps: [`<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>340</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac><mo>≈</mo><mn>94,44</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0</mn><mspace width=".24em"/><mi mathvariant="normal">km</mi><mo>=</mo><mn>1 000</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Sök <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math>.</p>
          ${eq(a, f(squared(velocity) + minus + squared(v0), n(2) + s))}
          ${eq(a, f(squared(paren(q('94,44', speed))) + minus + squared(paren(q(0, speed))), mul(n(2), q('1 000', meters))))}
          <p>Accelerationen behöver vara ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4,5</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.</p>`]
      },
      {
        title: 'Härled sambandet utan tid',
        label: 'Fördjupning',
        body: `${speedLaw}${positionLaw}
          ${question('Lös först ut <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math> ur hastighetsformeln. Sätt in uttrycket i sträckformeln. Vilken faktor kan du bryta ut när termerna har samma nämnare?')}`,
        steps: [
          `${eq(difference, a + t)}${timeLaw}
            ${eq(s, v0 + f(difference, a) + plus + f(a + squared(paren(f(difference, a))), n(2)))}
            ${eq(s, f(n(2) + v0 + paren(difference), n(2) + a) + plus + f(a + squared(paren(difference)), n(2) + squared(a)))}
            <p>Vi förlänger första termen med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn></mrow></math> och förkortar sedan bort en faktor <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math> ur den andra.</p>
            ${eq(s, f(n(2) + v0 + paren(difference) + plus + squared(paren(difference)), n(2) + a))}`,
          `<p>Bryt ut <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub></mrow></math> och förenkla den andra faktorn.</p>
            ${eq(s, f(paren(difference) + paren(n(2) + v0 + plus + difference), n(2) + a))}
            ${eq(s, f(paren(difference) + paren(sum), n(2) + a))}
            ${math(`<mtable columnalign="left">
              <mtr><mtd>${paren(difference) + paren(sum)}</mtd></mtr>
              <mtr><mtd>${o('=') + squared(velocity) + plus + velocity + v0 + minus + v0 + velocity + minus + squared(v0)}</mtd></mtr>
            </mtable>`)}
            <p>Produkterna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><msub><mi>v</mi><mn>0</mn></msub></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><msub><mi>v</mi><mn>0</mn></msub><mi>v</mi></mrow></math> tar ut varandra.</p>
            ${eq(paren(difference) + paren(sum), squared(velocity) + minus + squared(v0))}
            ${eq(s, f(squared(velocity) + minus + squared(v0), n(2) + a))}${noTimeLaw}
            <p>Härledningen delar med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi></mrow></math> och gäller här för <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>≠</mo><mn>0</mn></mrow></math>.</p>`
        ]
      },
      {
        title: 'En bil närmar sig en korsning',
        label: 'Genomarbetat exempel · uppgift 358 a–b',
        body: `<p>Hastigheten från början är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>25</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Retardationen är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>. Välj bilens färdriktning som positiv så att <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mn>3</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.</p>
          ${question('Skriv givet och sökt för a) hastigheten vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och b) tiden tills hastigheten är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Använd samma samband på två olika sätt.')}`,
        side: car,
        steps: [
          `${speedLaw}
            ${eq(velocity, q(25, speed) + plus + mul(paren(q('−3', acceleration)), q(2, seconds)))}
            ${eq(velocity, q(25, speed) + minus + q(6, speed), q(19, speed))}
            <p>Efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> är bilens hastighet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>19</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> framåt.</p>`,
          `${eq(difference, a + t)}${timeLaw}
            ${eq(t, f(q(10, speed) + minus + q(25, speed), q('−3', acceleration)), q(5, seconds))}
            <p>Bilen når <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>`
        ]
      },
      {
        title: 'Tre sätt att beräkna samma sträcka',
        label: 'Jämför lösningar · uppgift 358 c',
        body: `<p>Fortsätt med bilen. Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi><mo>=</mo><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Givet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>v</mi><mn>0</mn></msub><mo>=</mo><mn>25</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mn>3</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>. Sök bilens sträcka under dessa <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>
          ${question('Välj en formel och beräkna. Jämför sedan med en kamrat som använt en annan formel. Vilka mätvärden behöver respektive metod?')}`,
        side: car,
        steps: [
          `${positionLaw}
            ${eq(s, paren(mul(n(25), n(5)) + minus + f(mul(n(3), squared(n(5))), n(2))) + meters)}
            ${eq(s, paren(n(125) + minus + n('37,5')) + meters, q('87,5', meters))}`,
          `${eq(s, f(squared(velocity) + minus + squared(v0), n(2) + a))}
            ${eq(s, f(squared(paren(q(10, speed))) + minus + squared(paren(q(25, speed))), mul(n(2), q('−3', acceleration))))}
            ${eq(s, f(q('−525', squared(speed)), q('−6', acceleration)), q('87,5', meters))}`,
          `${eq(s, f(sum, n(2)) + t)}
            ${eq(s, mul(f(q(10, speed) + plus + q(25, speed), n(2)), q(5, seconds)), q('87,5', meters))}
            <p>Bilen har kört ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>90</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Värdet ligger mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mo>·</mo><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>25</mn><mo>·</mo><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>.</p>`
        ]
      }
    ],
    book: {
      exercisePages: 's. 81–82',
      body: '<p>Läs s. 77–82 och gör <strong>alla uppgifter 356–367</strong> på s. 81–82. Markera 358 om du gjorde den under genomgången. Börja med att rita och skriva givet och sökt. Gör klart resten hemma.</p><p>Vid behov kan du repetera med <a href="https://youtu.be/pEx7usftf8E">filmen Acceleration</a>.</p>',
      summary: [
        [2, 'Vid konstant acceleration är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>a</mi><mi>t</mi></mrow></math>.'],
        [3, 'Arean ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mrow><mi>a</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>.'],
        [4, 'I fritt fall blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mi>g</mi></mrow></math> när uppåt är positivt.'],
        [5, 'När tiden saknas kan du använda <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mi>a</mi><mi>s</mi><mo>=</mo><msup><mrow><mi>v</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>−</mo><msup><mrow><msub><mi>v</mi><mn>0</mn></msub></mrow><mrow><mn>2</mn></mrow></msup></mrow></math>.']
      ]
    },
    connect
  });
})();
