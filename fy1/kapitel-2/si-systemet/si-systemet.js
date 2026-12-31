(() => {
  'use strict';

  const number = value => '<mn>' + value + '</mn>';
  const op = value => '<mo>' + value + '</mo>';
  const variable = value => '<mi>' + value + '</mi>';
  const unit = value => '<mi mathvariant="normal">' + value + '</mi>';
  const power = (base, exponent) => '<msup>' + base + '<mrow>' + exponent + '</mrow></msup>';
  const ten = exponent => power(number(10), exponent < 0 ? op('−') + number(-exponent) : number(exponent));
  const exponentDifference = power(number(10), number(6) + op('−') + number(3));
  const frac = (top, bottom) => '<mfrac><mrow>' + top + '</mrow><mrow>' + bottom + '</mrow></mfrac>';
  const math = content => '<div class="si-math"><math display="block"><mrow>' + content + '</mrow></math></div>';
  const smallMath = content => '<math><mrow>' + content + '</mrow></math>';
  const eq = (...terms) => math(terms.join(op('=')));
  const product = (...terms) => terms.join(op('·'));
  const space = '<mspace width=".24em"></mspace>';
  const measure = (value, units) => number(value) + space + units;
  const speedUnit = unit('m') + op('/') + unit('s');
  const metres = value => measure(value, unit('m'));

  const units = [
    ['Längd', 'meter', 'm'],
    ['Massa', 'kilogram', 'kg'],
    ['Tid', 'sekund', 's'],
    ['Elektrisk ström', 'ampere', 'A'],
    ['Temperatur', 'kelvin', 'K'],
    ['Substansmängd', 'mol', 'mol'],
    ['Ljusstyrka', 'candela', 'cd']
  ];
  const prefixes = [
    ['peta', 'P', 15], ['tera', 'T', 12], ['giga', 'G', 9], ['mega', 'M', 6],
    ['kilo', 'k', 3], ['hekto', 'h', 2], ['deka', 'da', 1], ['Utan prefix', '—', 0],
    ['deci', 'd', -1], ['centi', 'c', -2], ['milli', 'm', -3], ['mikro', 'µ', -6],
    ['nano', 'n', -9], ['piko', 'p', -12], ['femto', 'f', -15], ['atto', 'a', -18]
  ];
  const prefixTable = list => table(['Prefix', 'Symbol', 'Faktor'],
    list.map(([name, symbol, exponent]) => [name, symbol === '—' ? symbol : smallMath(unit(symbol)), smallMath(ten(exponent))])
  );

  function table(headings, rows) {
    return '<table class="unit-table"><thead><tr>' +
      headings.map(heading => '<th scope="col">' + heading + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows.map(([heading, ...cells]) => '<tr><th scope="row">' + heading + '</th>' +
        cells.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  }

  const modelShapes = {
    length: ['Längd', 'En sträcka som är 1 dm lång', 'M56 96H224 M56 86v20m168-20v20', '1 dm', '10 cm'],
    area: ['Area', 'En kvadrat med sidan 1 dm', 'M86 29h108v108H86z', '1 dm²', '10 cm · 10 cm = 100 cm²'],
    volume: ['Volym', 'En kub med kanten 1 dm', 'M73 53h104v90H73z M73 53l33-24h104v90l-33 24 M177 53l33-24', '1 dm³', '10 cm · 10 cm · 10 cm = 1 000 cm³']
  };

  const dimensionMath = {"length":["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">dm</mi></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">dm</mi><mo>=</mo><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi></mrow></math>"],"area":["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">dm</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtable columnalign=\"right center left\" columnspacing=\".12em\" rowspacing=\".28em\"><mtr><mtd><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">dm</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mtd><mtd><mo>=</mo></mtd><mtd><mrow><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi><mo>·</mo><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi></mrow></mtd></mtr><mtr><mtd></mtd><mtd><mo>=</mo></mtd><mtd><mrow><mn>100</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">cm</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mtd></mtr></mtable></math>"],"volume":["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">dm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtable columnalign=\"left\" rowspacing=\".28em\"><mtr><mtd><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">dm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mtd></mtr><mtr><mtd><mrow><mo>=</mo><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi><mo>·</mo><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi><mo>·</mo><mn>10</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">cm</mi></mrow></mtd></mtr><mtr><mtd><mrow><mo>=</mo><mn>1 000</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mtd></mtr></mtable></math>"]};
  const modelView = `<div class="panel si-model" id="dimension-model" role="group" aria-label="Omvandla längd, area eller volym">
    <div class="mode-selectors" role="group" aria-label="Välj storhet">
      <button type="button" data-shape="length" aria-pressed="true">Längd</button>
      <button type="button" data-shape="area" aria-pressed="false">Area</button>
      <button type="button" data-shape="volume" aria-pressed="false">Volym</button>
    </div>
    <figure>
      <svg viewBox="0 0 280 172" role="img" aria-labelledby="dimension-title">
        <title id="dimension-title">En sträcka som är 1 dm lång</title>
        <g fill="#e1f3f5" stroke="#146b7b" stroke-width="3" stroke-linejoin="round"><path d="M56 96H224 M56 86v20m168-20v20"/></g>
        <g id="dimension-grid" stroke="#146b7b" stroke-width="0.8"></g>
        <foreignObject x="80" y="143" width="120" height="28"><div xmlns="http://www.w3.org/1999/xhtml" style="font:16px system-ui;color:#173b48;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">dm</mi></mrow></math></div></foreignObject>
      </svg>
      <figcaption>Tänk först. Omvandla <strong data-given><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">dm</mi></mrow></math></strong> till motsvarande enhet med centimeter.</figcaption>
    </figure>
    <button class="primary" type="button" data-check-dimension>Visa omvandlingen</button>
    <output aria-live="polite"></output>
  </div>`;

  const goals = [
    {
      text: 'Skilja mellan storhet, mätetal och enhet och förklara hur en härledd enhet bildas.',
      exercises: '206 tränar SI-enheter. 204–205 använder härledda enheter för area och volym.',
      check: 'Peka ut storhet, mätetal och enhet i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ℓ</mi><mo>=</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Vilka grundenheter bildar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math>?'
    },
    {
      text: 'Skriva mätvärden med grundpotensform eller prefix och ange antalet värdesiffror.',
      exercises: '201–205 och 207 tränar prefix och tiopotenser. Värdesiffrorna kontrollerar du i frågan nedan.',
      check: 'Skriv <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00520</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> på grundpotensform och med ett prefix. Hur många värdesiffror har mätvärdet?'
    },
    {
      text: 'Omvandla till passande enheter och beräkna en sträcka med hastighet och tid.',
      exercises: '201a, 202b och 202g tränar tidsomvandling. Du beräknar sträckan i frågan nedan.',
      check: 'En vagn håller farten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,0</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math> i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>250</mn><mspace width=".24em"/><mi mathvariant="normal">ms</mi></mrow></math>. Hur långt rör den sig?'
    }
  ];
  const data = {
    title: 'SI-systemet',
    subject: 'Fysik nivå 1b',
    chapter: 'Kapitel 2 · Fysikens grunder',
    source: '',
    pages: [
      {
        title: 'Mått som går att jämföra',
        label: 'Start och mål',
        body: `<p>Ta fram fysikboken. Tänk enskilt och skriv på papper.</p>
          <div class="question">Hur mycket är ${smallMath(ten(3))} som vanligt tal? Vad betyder en negativ exponent i ${smallMath(ten(-3))}?</div>
          <h2>Efter lektionen kan du</h2><ol>${goals.map(goal => '<li>' + goal.text + '</li>').join('')}</ol>`,
        steps: [`<p>${smallMath(ten(3))} är tusen. ${smallMath(ten(-3))} är en tusendel. Jämför hur en tiopotens kan beskriva både stora och små mätetal.</p>`]
      },
      {
        title: 'Sju grundenheter',
        label: 'SI-systemet',
        body: `<p>SI är ett internationellt enhetssystem som infördes 1960. Det ger oss gemensamma mått för att beskriva och jämföra mätningar.</p>
          <h2>Härledda enheter</h2>
          <p>En area bygger på två längder och mäts i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></math>. En volym bygger på tre längder och mäts i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>. Hastighet är sträcka delad med tid.</p>
          ${eq(variable('v'), frac(variable('s'), variable('t')))}
          <p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math> står här för sträcka och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math> för tid. Symbolen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">s</mi></mrow></math> efter ett mätetal betyder sekunder. Hastighetens enhet bildas av meter och sekund.</p>
          ${math(speedUnit)}
          <p>Kelvin är grundenheten för temperatur. I vardagen används ofta grader Celsius.</p>`,
        side: table(['Storhet', 'Grundenhet', 'Symbol'], units.map(([name, full, symbol]) => [name, full, smallMath(unit(symbol))]))
      },
      {
        title: 'Prefix visar en faktor',
        label: 'Stora och små tal',
        body: `<p>Ett prefix skrivs framför enheten och motsvarar en tiopotens. Upphöjt till noll ger faktorn ett, alltså enheten utan prefix.</p>
          <p>Skilj mellan stora och små bokstäver. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">M</mi></mrow></math> står för mega och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math> framför en enhet står för milli. I <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">ms</mi></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math> ett prefix. I <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math> enheten meter.</p>
          <div class="question">Säg högt hur du läser beteckningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">Mm</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math>. Vilket tecken är prefixet?</div>`,
        side: prefixTable(prefixes.filter(([, , exponent]) => [9, 6, 3, 0, -3, -6, -9].includes(exponent))) +
          `<details class="reference"><summary>Fler prefix</summary>${prefixTable(prefixes.filter(([, , exponent]) => ![9, 6, 3, 0, -3, -6, -9].includes(exponent)))}</details>`,
        steps: ['<p>Megameter per sekund. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">M</mi></mrow></math> är prefixet mega och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math> är enheten meter.</p>']
      },
      {
        title: 'Hur långt hinner ljuset?',
        label: 'Räkna med SI-enheter',
        body: `<div class="question">Hur långt hinner ljuset på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,10</mn><mspace width=".24em"/><mi mathvariant="normal">ms</mi></mrow></math> om hastigheten är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>300</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">Mm</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math>?</div>
          <p>Räkna på papper. Peka först ut sökt avstånd i figuren. Byt ut milli och mega mot tiopotenser, skriv sambandet för sträckan och jämför sedan mellanleden i par.</p>
          ${eq(variable('s'), product(variable('v'), variable('t')))}`,
        side: `<figure class="panel light-route">
          <svg viewBox="0 0 400 180" role="img" aria-label="Ljuspuls från en sändare mot en mottagare" style="display:block;width:100%;height:auto"><g font-family="system-ui,sans-serif" font-size="16" fill="#173b48" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="44" width="76" height="52" rx="8" fill="#dceff4" stroke="#146b7b" stroke-width="2"/><circle cx="94" cy="70" r="8" fill="#fff" stroke="#173b48" stroke-width="2"/><rect x="306" y="44" width="76" height="52" rx="8" fill="#dceff4" stroke="#146b7b" stroke-width="2"/><circle cx="306" cy="70" r="8" fill="#fff" stroke="#173b48" stroke-width="2"/><path d="M103 70H294" stroke="#a04715" stroke-width="4" stroke-dasharray="8 5"/><path d="M280 62l14 8-14 8" fill="none" stroke="#a04715" stroke-width="3"/><text x="55" y="120" text-anchor="middle">Sändare</text><text x="345" y="120" text-anchor="middle">Mottagare</text><path d="M102 143H298 M102 137v12 M298 137v12" stroke="#173b48" stroke-width="2"/><foreignObject x="145" y="149" width="110" height="30"><div xmlns="http://www.w3.org/1999/xhtml" style="font:16px system-ui;color:#173b48;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mo>?</mo></mrow></math></div></foreignObject></g></svg><figcaption style="margin-top:8px">Schematisk ljuspuls. Avståndet är det du ska beräkna.</figcaption>
        </figure>`,
        steps: [
          `<div class="calculation">
            ${eq(variable('t'), measure('0,10', unit('ms')), product(number('0,10'), ten(-3)) + space + unit('s'))}
            ${eq(variable('v'), measure(300, unit('Mm') + op('/') + unit('s')), product(number(300), ten(6)) + space + speedUnit)}
          </div>`,
          `<div class="calculation">
            ${eq(variable('s'), product(variable('v'), variable('t')))}
            ${math(op('=') + product(number(300), ten(6), number('0,10'), ten(-3)) + space + unit('m'))}
            ${math(op('=') + product(number(300), number('0,10'), ten(6), ten(-3)) + space + unit('m'))}
            ${math(op('=') + product(number(30), exponentDifference) + space + unit('m'))}
            ${math(op('=') + product(number(30), ten(3)) + space + unit('m'))}
            ${math(op('=') + metres('30 000') + op('=') + measure(30, unit('km')))}
          </div><p>Enhetskontroll: ${smallMath(product(speedUnit,unit('s'))+op('=')+unit('m'))}. Sekunderna förkortas bort i hastighet gånger tid. Ljuset hinner <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>30</mn><mspace width=".24em"/><mi mathvariant="normal">km</mi></mrow></math>.</p>`
        ]
      },
      {
        title: 'Vilken fysik beskriver rörelsen?',
        label: 'Fysikens modeller',
        body: `<p>Storlek och fart hjälper oss att välja modell. Klassisk fysik beskriver till exempel en boll som rullar. När farter närmar sig ljusets fart behövs relativitetsteori. På atomär och subatomär skala behövs kvantfysik.</p>
          <p>Aristoteles studerade rörelse. Galilei och Newton utvecklade den klassiska beskrivningen. Einstein presenterade den speciella relativitetsteorin 1905.</p>
          <div class="question">Var i tabellen hör en rullande boll hemma? Motivera med två egenskaper.</div>`,
        side: table(['Fart och storlek', 'Mycket litet', 'Större föremål'], [
          ['Långt under ljusfarten', 'Kvantfysik', 'Klassisk fysik'],
          ['Nära ljusfarten', 'Relativistisk kvantfysik', 'Relativitetsteori']
        ]) + `<figure id="physics-model-ball" class="panel" style="margin:10px 0 0;padding:10px">
          <svg viewBox="0 0 400 150" role="img" aria-label="Rullande boll vid två tidpunkter. Bollens diameter visar storlek och dess förflyttning under en viss tid ger fart." style="display:block;width:100%;height:auto">
            <g font-family="system-ui,sans-serif" font-size="15" fill="#173b48">
              <path d="M22 104H378" stroke="#173b48" stroke-width="2"/>
              <circle cx="92" cy="74" r="30" fill="#dceff4" stroke="#146b7b" stroke-width="2"/>
              <path d="M70 54l22 20 24-19M92 74v30M62 74h60" fill="none" stroke="#146b7b" stroke-width="1.5"/>
              <circle cx="292" cy="74" r="30" fill="none" stroke="#146b7b" stroke-width="2" stroke-dasharray="6 4"/>
              <path d="M54 44v60M48 44h12M48 104h12" stroke="#a04715" stroke-width="2"/>
              <text x="54" y="34" text-anchor="middle">Storlek</text>
              <path d="M126 74h130m-10-6 10 6-10 6" fill="none" stroke="#a04715" stroke-width="3"/>
              <text x="192" y="62" text-anchor="middle">Rörelse</text>
              <text x="92" y="127" text-anchor="middle">Först</text><text x="292" y="127" text-anchor="middle">Sedan</text>
            </g>
          </svg>
          <figcaption style="font-size:.9em">Följ föremålets storlek och rörelse. Vilka egenskaper är relevanta när vi väljer fysikalisk modell?</figcaption>
        </figure>`,
        steps: ['<p>En boll är ett större föremål med en fart långt under ljusets. Klassisk fysik ger en fungerande modell för dess rörelse.</p>']
      },
      {
        title: 'Storhet, mätetal och enhet',
        label: 'Läs ett mätvärde',
        body: `<p>En fysikalisk storhet är något vi kan mäta, till exempel längd eller tid. Ett mätvärde för en längd kan skrivas så här.</p>
          ${eq(variable('ℓ'), metres(3))}
          <dl class="math-labels">
            <div><dt><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ℓ</mi></mrow></math></dt><dd>Storhet</dd></div><div><dt><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn></mrow></math></dt><dd>Mätetal</dd></div><div><dt><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math></dt><dd>Enhet</dd></div>
          </dl>
          <p>Ledande nollor visar talets storleksordning. I de här decimaltalen räknar vi värdesiffrorna från den första siffran som är skild från noll. En nolla sist kan visa hur noggrant vi mätt.</p>
          <div class="question">Hur många värdesiffror har <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0052</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00520</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00502</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>? Stryk under de siffror som räknas.</div>`,
        steps: [`<ul>
          <li><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00</mn><mn style="font-weight:700">52</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> har två värdesiffror.</li>
          <li><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00</mn><mn style="font-weight:700">520</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> har tre värdesiffror. Den sista nollan visar en mer finfördelad avläsning än i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0052</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>.</li>
          <li><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,00</mn><mn style="font-weight:700">502</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> har tre värdesiffror. Nollan mellan 5 och 2 räknas.</li>
        </ul>`]
      },
      {
        title: 'Grundpotensform och prefix',
        label: 'Samma värde på olika sätt',
        body: `<p>På grundpotensform skriver vi ett positivt mätetal som ett tal som är minst 1 och mindre än 10, multiplicerat med en tiopotens. Behåll enheten i varje led.</p>
          <div class="question">Skriv <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0052</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1 500</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> på grundpotensform. Skriv sedan båda mätvärdena med ett passande prefix.</div>
          <p>Flytta decimaltecknet så att det står efter den första siffran som är skild från noll. Bestäm sedan hur tiopotensen ska kompensera för flytten.</p>`,
        steps: [
          `<p>Tre steg åt höger gör faktorn tusen gånger större. Multiplicera därför med en tusendel. Prefixet milli betyder en tusendel.</p>
          ${eq(measure('0,0052', unit('g')), product(number('5,2'), ten(-3)) + space + unit('g'), measure('5,2', unit('mg')))}`,
          `<p>Tre steg åt vänster gör faktorn tusen gånger mindre. Multiplicera därför med tusen. Prefixet kilo betyder tusen.</p>
          ${eq(metres('1 500'), product(number('1,5'), ten(3)) + space + unit('m'), measure('1,5', unit('km')))}`
        ]
      },
      {
        title: 'Från längd till area och volym',
        label: 'Inför bokarbetet',
        body: `<p>En decimeter är tio centimeter. Tänk dig först en sträcka, sedan en kvadrat med samma sida och till sist en kub med samma kant.</p>
          <p class="question">Hur förändras omvandlingen när du behöver räkna i två eller tre riktningar? Skriv först din förutsägelse på papper. Vi kontrollerar tillsammans med modellen på projektorn.</p>
          <p>En liter är samma volym som en kub med kanten en decimeter. Vid eget arbete efter genomgången kan du undersöka modellen själv.</p>`,
        side: modelView,
        teacher: 'Låt eleverna förutsäga på papper. Styr längd-, area- och volymmodellen samt lagerreglaget på projektorn. Låt eleverna jämföra faktorerna 10, 100 och 1 000 och motivera hur många riktningar som ingår. De kan pröva själva under efterföljande eget arbete.'
      },
      {
        title: 'Stora och små tal i Socrative',
        label: 'Gemensam övning',
        body: `<p><strong>Fy1 · 201. Stora och små tal samt SI-enheter</strong></p>
          <p>Aktivitetskod <strong>SOC-32254388</strong>. När läraren har startat aktiviteten, öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> och ange rum <strong>LRJ</strong>.</p>
          <ol><li>Försök själv och skriv din motivering.</li><li>Jämför med en kamrat om ni tänker olika.</li><li>Efteråt går vi igenom frågor där svaren skiljer sig. Visa hur ni läste prefixet och hur enheten följde med.</li></ol>`
      },
      {
        title: 'Arbeta i boken',
        label: 'Fysikens grunder',
        body: `<p>Läs s. 18–23. Gör <strong>alla uppgifter 201–207</strong> på s. 23. Börja med 201–202 om enhetsomvandlingar och gå sedan vidare till 203–207. Gör klart resten hemma till tisdag.</p>
          <p>Läs särskilt de gröna rutorna i boken noggrant och försök förklara sambanden. Inför nästa lektion kan du se <a href="https://youtu.be/7h5fS8NQA8Y">genomgången om densitet</a>.</p>
          <details class="reference" id="work-summary"><summary>Visa eller dölj sammanfattningen</summary><ul>
            <li>Ett mätvärde behöver både mätetal och enhet.</li>
            <li>Byt prefixet mot dess tiopotens och låt enheten följa med i beräkningen.</li>
            <li>För area och volym används längdens omvandlingsfaktor i två respektive tre riktningar.</li>
            <li>Vid konstant hastighet får vi sträckan genom <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math>.</li>
          </ul></details>`
      },
      {
        title: 'Stäm av lektionsmålen',
        label: 'Individuell avstämning',
        body: `<p>Svara enskilt på papper. Visa mellanleden i den sista uppgiften. Bokuppgifterna står på s. 23.</p>
          <ol class="goal-review">
            ${goals.map(goal => `<li>
              <strong class="goal-text">${goal.text}</strong>
              <p><b>Bokuppgifter</b> · ${goal.exercises}</p>
              <p>${goal.check}</p>
            </li>`).join('')}
          </ol>`,
        steps: [
          '<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ℓ</mi></mrow></math> betecknar längden, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn></mrow></math> är mätetalet och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math> är enheten meter. Meter och sekund bildar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math>.</p>',
          `<p>Tre värdesiffror. Behåll den avslutande nollan i båda skrivsätten.</p>
          ${eq(measure('0,00520', unit('g')), product(number('5,20'), ten(-3)) + space + unit('g'))}
          ${eq(product(number('5,20'), ten(-3)) + space + unit('g'), measure('5,20', unit('mg')))}`,
          `<div class="calculation">
            ${eq(variable('t'), measure(250, unit('ms')), product(number(250), ten(-3)) + space + unit('s'))}
            ${eq(variable('t'), measure('0,250', unit('s')))}
            ${eq(variable('s'), product(variable('v'), variable('t')))}
            ${eq(variable('s'), product(measure('2,0', speedUnit), measure('0,250', unit('s'))), metres('0,50'))}
          </div><p>Vagnen rör sig <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,50</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>.</p>`
        ]
      }
    ]
  };

  const notes = ["Lyssna efter skillnaden mellan negativ exponent och negativt tal. Låt eleven skriva en tusendel själv.", "Låt eleverna välja rätt rad för tid och längd. Kontrollera skillnaden mellan symbolen s och enheten s.", "Be om motivering före svar. Vid m/s som millisekund, be eleven leta efter bråkstrecket.", "Kontrollera att eleverna skrivit bägge prefixfaktorerna och enheterna. Låt dem motivera varför sekunderna förkortas.", "Be om båda skälen, storlek och fart.", "Jämför lika mätvärde med olika precision. Låt eleven ringa in räknade siffror.", "Låt eleven motivera kompensationen med en tiopotens före andra exemplet.", "Låt eleverna räkna längd, rader och lager innan svar.", "Samla individuellt svar, jämför i par och samla individuellt på nytt.", "Följ upp vilka enhetsbyten eleverna fastnar på.", "Samla individuella svar före återkoppling och återvänd till bild 2, 6, 7 eller 4 vid behov."];
  data.pages.forEach((page,i)=>{page.teacher=[page.teacher,notes[i]].filter(Boolean).join(" ")});
  document.querySelector('#lesson-data').textContent = JSON.stringify(data);

  document.addEventListener('DOMContentLoaded', () => {
    const model = document.querySelector('#dimension-model');
    const buttons = Array.from(model.querySelectorAll('[data-shape]'));
    const output = model.querySelector('output');
    const check = model.querySelector('[data-check-dimension]');
    const layers=document.createElement('details'); layers.hidden=true; layers.id='dimension-layers';
    layers.innerHTML='<summary>Undersök kubens lager</summary><label>Visa lager i kuben <input type="range" min="1" max="10" value="1" aria-label="Antal synliga lager"></label><svg viewBox="0 -22 230 150" role="img" aria-label="Stapling av rutnät med hundra kuber per lager"></svg><p aria-live="polite"></p>';
    model.insertBefore(layers,check);
    const layerSlider=layers.querySelector('input');
    function drawLayers(){
      const count=Number(layerSlider.value);
      let html='';
      for(let z=0;z<count;z++){
        const y=95-z*8,x=20;
        html+=`<g transform="translate(${x} ${y})"><path d="M0 0H120V8H0Z M120 0l40 -40v8l-40 40Z" fill="#a8d1d4" stroke="#146b7b"/><path d="M0 0H120L160 -40H40Z" fill="#def0ed" stroke="#146b7b"/>`;
        for(let i=1;i<10;i++)html+=`<path d="M${i*12} 8V0l40 -40M${i*4} ${-i*4}h120v8" stroke="#146b7b" stroke-width=".65"/>`;
        html+='</g>';
      }
      layers.querySelector('svg').innerHTML=html;
      layers.querySelector('p').textContent=count+' lager. Varje lager har 10 rader med 10 småkuber. Hur många ryms i hela kuben?';
    }
    layerSlider.addEventListener('input',drawLayers);
    let shape = 'length';

    function choose(nextShape) {
      shape = nextShape;
      layers.hidden=shape!=='volume'; layers.open=false; layerSlider.value='1'; drawLayers();
      const [, title, path, given] = modelShapes[shape];
      model.querySelector('svg title').textContent = title;
      model.querySelector('figure svg path').setAttribute('d', path);
      model.querySelector('[data-given]').innerHTML = dimensionMath[shape][0];
      model.querySelector('svg foreignObject div').innerHTML = dimensionMath[shape][0];
      const lines = [];
      const line = (x1,y1,x2,y2) => lines.push('<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>');
      for(let i=1;i<10;i++) {
        const t=i/10;
        if(shape==='length') line(56+168*t,91,56+168*t,101);
        if(shape==='area') {line(86+108*t,29,86+108*t,137);line(86,29+108*t,194,29+108*t);}
        if(shape==='volume') {line(73+104*t,53,73+104*t,143);line(73,53+90*t,177,53+90*t);line(73+104*t,53,106+104*t,29);line(73+33*t,53-24*t,177+33*t,53-24*t);line(177,53+90*t,210,29+90*t);line(177+33*t,53-24*t,177+33*t,143-24*t);}
      }
      model.querySelector('#dimension-grid').innerHTML=lines.join('');
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.shape === shape)));
      output.textContent = '';
    }

    buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.shape)));
    check.addEventListener('click', () => { output.innerHTML = dimensionMath[shape][1]; if(shape==="volume"){layerSlider.value="10";drawLayers()} });
    model.closest('.slide').addEventListener('lesson:reset', () => choose('length'));
    choose('length');

    const work = document.querySelector('#work-summary');
    work.closest('.slide').addEventListener('lesson:reset', () => { work.open = false; });
    const extraPrefixes = document.querySelector('#bild-3 details');
    extraPrefixes.closest('.slide').addEventListener('lesson:reset', () => { extraPrefixes.open = false; });
  });
})();
