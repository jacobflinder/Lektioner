(() => {
  'use strict';
  const { graph, decimal, question, picture, publish, eq, f, u, v, o, n, inline, quantity: q, speed } = window.Fy1Motion;
  const deltaS = o('Δ') + v('s'), deltaT = o('Δ') + v('t');

  const track = picture(`<svg viewBox="0 0 408 138" role="img" aria-label="Vagn på vågrät bana, markerad vid 0, 60 och 120 centimeter">
    <path d="M37 87H371 M37 80V95 M204 80V95 M371 80V95" fill="none" stroke="#173b48" stroke-width="3"/>
    <g fill="#173b48" font-family="system-ui" font-size="17" text-anchor="middle">
      <foreignObject x="1" y="101" width="72" height="26"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math></div></foreignObject><foreignObject x="168" y="101" width="72" height="26"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math></div></foreignObject><foreignObject x="335" y="101" width="72" height="26"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>120</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math></div></foreignObject>
    </g>
    <rect x="68" y="54" width="70" height="22" rx="4" fill="#08788b"/>
    <circle cx="82" cy="79" r="7" fill="#173b48"/><circle cx="124" cy="79" r="7" fill="#173b48"/>
    <path d="M142 62H178l-9-6m9 6-9 6" fill="none" stroke="#ad531c" stroke-width="3"/>
    </svg>`, 'Markera mitten och använd samma punkt på vagnen vid alla avläsningar.');

  const position = time => {
    const d = time - 1;
    return 0.6 + 0.4 * d - 0.06 * d ** 2 + 0.016 * d ** 3;
  };
  const path = Array.from({length: 41}, (_, i) => [i / 20, position(i / 20)]);
  const sample = graph({
    id: 'cart-sample', title: 'Exempel på s–t-graf för en vagn som passerar 60 cm',
    xMax: 2, yMax: 1.2, xTicks: [0, 0.5, 1, 1.5, 2], yTicks: [0, 0.3, 0.6, 0.9, 1.2],
    yLabel: 's (m)', path,
    overlay: ({x, y}) => `<path d="M55 ${y(0.6)}H${x(1)}V194" fill="none" stroke="#56747e" stroke-dasharray="4 4"/>
      <line id="cart-secant" stroke="#ad531c" stroke-width="3" hidden="hidden"/>
      <circle id="cart-before" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/>
      <circle id="cart-after" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/>`
  });
  const model = `<div class="panel chapter-model" id="cart-interval">${sample.svg}
    <svg id="cart-interval-track" viewBox="0 0 408 84" role="img" aria-label="Samma bana med två mätpositioner runt 60 centimeter">
<g font-family="system-ui" font-size="14" fill="#173b48"><path d="M30 40H378 M204 11V45" stroke="#173b48" stroke-width="2"/><path d="M30 34v12 M378 34v12" stroke="#173b48" stroke-width="2"/><foreignObject x="2" y="44" width="56" height="25"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math></div></foreignObject><foreignObject x="176" y="44" width="56" height="25"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn></mrow></math></div></foreignObject><foreignObject x="350" y="44" width="56" height="25"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>120</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math></div></foreignObject>
<g id="cart-interval-before" hidden><circle cy="40" r="6" fill="#a6541e" stroke="white" stroke-width="2"/><foreignObject x="-14" y="3" width="28" height="23"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>s</mi><mn>1</mn></msub></mrow></math></div></foreignObject></g><g id="cart-interval-after" hidden><circle cy="40" r="6" fill="#08788b" stroke="white" stroke-width="2"/><foreignObject x="-14" y="3" width="28" height="23"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>s</mi><mn>2</mn></msub></mrow></math></div></foreignObject></g></g></svg>
    <label for="cart-width">Intervall runt passagen</label>
    <select id="cart-width"><option value="0.8">Från 0,2 till 1,8 sekunder</option><option value="0.4">Från 0,6 till 1,4 sekunder</option><option value="0.2">Från 0,8 till 1,2 sekunder</option><option value="0.1">Från 0,9 till 1,1 sekunder</option></select><span id="cart-selected-interval" aria-hidden="true"></span>
    <button class="primary" type="button" aria-expanded="false">Visa mätpunkterna</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const panel = document.querySelector('#cart-interval');
    const select = panel.querySelector('select');
    const button = panel.querySelector('button');
    const result = panel.querySelector('output');
    const line = panel.querySelector('#cart-secant');
    const points = [panel.querySelector('#cart-before'), panel.querySelector('#cart-after')];
    let revealed = false;

    function update() {
      const width = Number(select.value);
      const start = 1 - width, end = 1 + width;
      panel.querySelector('#cart-selected-interval').innerHTML=inline(n(decimal(start))+o('–')+q(decimal(end),u('s')));
      const before = position(start), after = position(end);
      const locations = [[sample.x(start), sample.y(before)], [sample.x(end), sample.y(after)]];
      locations.forEach(([x, y], i) => {
        points[i].setAttribute('cx', x);
        points[i].setAttribute('cy', y);
        points[i].toggleAttribute('hidden', !revealed);
        line.setAttribute('x' + (i + 1), x);
        line.setAttribute('y' + (i + 1), y);
      });
      line.toggleAttribute('hidden', !revealed);
      ['before','after'].forEach((key,i)=>{const point=panel.querySelector('#cart-interval-'+key);point.toggleAttribute('hidden',!revealed);point.setAttribute('transform','translate('+(30+348*[before,after][i]/1.2)+' 0)');});
      button.setAttribute('aria-expanded', revealed);
      button.textContent = revealed ? 'Dölj mätpunkterna' : 'Visa mätpunkterna';
      result.innerHTML = revealed
        ? `${inline(deltaS+o('≈')+q(decimal(after-before),u('m')))} på ${inline(deltaT+o('=')+q(decimal(end-start),u('s')))}. Medelhastighet ${inline(o('≈')+q(decimal((after-before)/(end-start)),speed))}.`
        : '';
    }

    select.addEventListener('change', update);
    button.addEventListener('click', () => { revealed = !revealed; update(); });
    panel.closest('.slide').addEventListener('lesson:reset', () => { revealed = false; select.selectedIndex = 0; update(); });
    update();
  }

  publish({
    title: 'Hastigheten för en vagn – fortsättning',
    goals: [
      {
        text: 'Mäta vagnens läge och tid före och efter passagen vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> och beräkna medelhastigheten.',
        exercises: 'Filmfråga 1. Stöd i boken på s. 63–72.',
        check: 'Vagnen rör sig från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,50</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,70</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,20</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,70</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Vilken medelhastighet får du?',
        answer: eq(f(deltaS, deltaT), f(q('0,20', u('m')), q('0,50', u('s'))), q('0,40', speed))
      },
      {
        text: 'Förklara hur mätintervallet och mätosäkerheten påverkar uppskattningen av momentanhastigheten.',
        exercises: 'Filmfråga 2–5.',
        check: 'Varför kan ett kortare intervall vara både bättre och sämre? Ändras svaret om klockan startades tidigare?',
        answer: '<p>Ett kort intervall ger ett värde närmare hastigheten vid passagen om avläsningarna är bra. Samma avläsningsfel får samtidigt större betydelse när skillnaderna är små. Klockans start förskjuter båda tiderna lika mycket och lämnar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>t</mi></mrow></math> oförändrat.</p>'
      },
      {
        text: 'Bestämma hastigheten vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> med s–t- och v–t-grafer och jämföra mätmetoderna.',
        exercises: 'Capstonefråga 1–4. Stöd i boken på s. 63–76.',
        check: 'Hur hittar du rätt punkt på en v–t-graf när du vet var vagnen är men behöver ta reda på när den är där?',
        answer: '<p>Läs först tiden då <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mn>0,60</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> i s–t-grafen. Gå till samma tid i v–t-grafen och läs av hastigheten. Kontrollera genom att ta tangentens lutning i s–t-grafen vid den tidpunkten.</p>'
      }
    ],
    start: {
      title: 'Hur fort går vagnen precis här?',
      body: question('Markera på figuren var du skulle mäta. Vilka två värden behöver du från vardera sidan om <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>? Förklara för en kamrat.'),
      side: track
    },
    activity: [
      {
        title: 'Ställ i ordning mätningen',
        label: 'Laborationsförberedelse',
        body: `<ol><li>Lägg ut den vågräta banan och linjalen med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>120</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>. Kontrollera att vagnen rullar lika lätt åt båda håll.</li>
          <li>Lägg ett tidtagarur i vagnen med siffrorna synliga.</li><li>Rikta kameran uppifrån så att hela banan, linjalen och tidtagaruret syns i samma bild.</li></ol>
          ${question('Gör ett kort testklipp. Kan den som ska läsa av filmen se både klockan och samma punkt på vagnen vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>?')}`,
        side: track
      },
      {
        title: 'Filma en hel passage',
        label: 'Samla mätdata',
        body: `<p>Fördela ansvar för vagn, kamera och protokoll. Starta tidtagaruret och filma. Ge vagnen en lätt knuff vid banans början så att den rullar hela vägen. Stega tillbaka och framåt i filmen.</p>
          ${question('Välj en bildruta strax före och en strax efter passagen. Anteckna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>s</mi><mn>1</mn></msub></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>t</mi><mn>1</mn></msub></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>s</mi><mn>2</mn></msub></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>t</mi><mn>2</mn></msub></mrow></math> med enhet. Gör en ny tagning om någon avläsning saknas.')}`
      },
      {
        title: 'Välj ett mätintervall',
        label: 'Förutsäg och pröva',
        body: `<p>En sekant går genom två mätpunkter. Lutningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mo>Δ</mo><mi>s</mi></mrow><mrow><mo>Δ</mo><mi>t</mi></mrow></mfrac></mrow></math> ger medelhastigheten mellan dem. Tangentens lutning vid en tidpunkt ger momentanhastigheten där.</p>
          ${question('Förutsäg vad som händer med sekanten när punkterna flyttas närmare <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>. Pröva två intervall med modellens exempeldata. Använd sedan dina egna data i protokollet.')}`,
        side: model
      },
      {
        title: 'Beräkna och jämför',
        label: 'Grupparbete med egna data',
        body: `<p>Beräkna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>s</mi><mo>=</mo><msub><mi>s</mi><mn>2</mn></msub><mo>−</mo><msub><mi>s</mi><mn>1</mn></msub></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>t</mi><mo>=</mo><msub><mi>t</mi><mn>2</mn></msub><mo>−</mo><msub><mi>t</mi><mn>1</mn></msub></mrow></math> från filmen och dividera. Skriv ut insättning med enheter. Upprepa med ett annat intervall runt <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>.</p>
          ${question('Vilket av era värden skulle ni använda som uppskattning vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>? Motivera ert val med både intervallängden och hur säkert ni kunde läsa av.')}`,
        steps: ['<p>Visa båda uträkningarna. Jämför skillnaden i svaret med hur stora avläsningsfelen kan vara. Ett tidigare startat ur lägger till samma tid till båda avläsningarna. Differensen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>t</mi></mrow></math> är densamma.</p>']
      },
      {
        title: 'Mät med PASCO Capstone',
        label: 'Lärardemo och elevavläsning',
        body: `<p>Anslut sensorvagnen till PASCO Capstone. Nollställ läget vid banans början. Starta insamlingen och ge vagnen en lätt knuff så att den rullar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mo>–</mo><mn>120</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>. Visa s–t- och v–t-graferna för samma körning.</p>
          ${question('Bestäm hastigheten vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> med tangenten i s–t-grafen. Hitta sedan tiden för passagen och läs av v–t-grafen. Markera hur de två avläsningarna hör ihop.')}`,
        steps: ['<p>I s–t-grafen används tangentens lutning vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mn>0,60</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. När tiden för den punkten är känd kan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> läsas direkt ur v–t-grafen. Jämför resultat och mätprecision med filmmetoden. Tänk på att ett nytt försök kan ha fått en annorlunda knuff.</p>']
      }
    ],
    book: {
      title: 'Redovisa laborationen',
      exitIntro: 'Svara enskilt på papper. Använd hänvisningarna för att hitta rätt del i laborationen.',
      goalReferenceLabel: 'Labbfrågor',
      body: `<p><strong>Film 1–5.</strong> Visa uträkningen vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>, förklara metodens nackdel, ange vilken sorts hastighet ni mätte, föreslå en förbättring och förklara effekten av när uret startas.</p>
        <p><strong>Capstone 1–4.</strong> Bestäm hastigheten med s–t-grafen, med v–t-grafen och med båda tillsammans. Motivera vilken metod som gav mest tillförlitligt värde i ert försök.</p>
        <p>Använd boken s. 63–76 och <a href="../v-t-och-a-t-grafer/">genomgången om grafer</a> som stöd. Lämna både mätvärden och slutsatser.</p>`,
      summary: [
        [2, 'Filma hela banan uppifrån med linjal och klocka synliga.'],
        [4, '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mo>Δ</mo><mi>s</mi></mrow><mrow><mo>Δ</mo><mi>t</mi></mrow></mfrac></mrow></math> ger medelhastigheten mellan två punkter. Tangentens lutning hör till en tidpunkt.'],
        [6, 'Läs passagens tid i s–t-grafen och använd samma tid i v–t-grafen.']
      ]
    },
    connect
  });
})();
