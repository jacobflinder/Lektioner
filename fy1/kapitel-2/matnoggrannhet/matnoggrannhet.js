(() => {
  'use strict';

  const { n, v, o, u, f, p, sub, ten, quantity: q, math, eq, mul, question, picture, table, publish } = window.Fy1Chapter2;
  const inline = content => '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow>' + content + '</mrow></math>';
  const mass = v('m'), volume = v('V'), rho = v('ρ'), radius = v('r'), circumference = v('O');
  const g = u('g'), kg = u('kg'), cm = u('cm'), cm3 = p(cm, n(3)), gcm3 = f(g, cm3);
  const mean = sub(rho, 'medel');
  const delta = o('Δ') + rho;
  const approx = (left, right) => math(left + o('≈') + right);
  const paren = value => o('(') + value + o(')');
  const pi = v('π');
  const twoPi = mul(n(2), pi);
  const sphereVolume = r => f(mul(n(4), pi, p(paren(r), n(3))), n(3));
  const graphX = hundredths => 41 + (hundredths - 1500) * 1.65;
  const graphTicks = [1500, 1550, 1600, 1650, 1700].map(value =>
    `<path d="M${graphX(value)} 63v13" stroke="#173b48" stroke-width="2"/>
      <foreignObject data-rounding-tick="" x="${graphX(value)-24}" y="81" width="48" height="23"><div xmlns="http://www.w3.org/1999/xhtml" style="font:15px system-ui;color:#173b48;text-align:center;line-height:1.15">${inline(n((value / 100).toFixed(1).replace('.', ',')))}</div></foreignObject>`
  ).join('');
  const intervalModel = `<div class="panel chapter-model" id="rounding-model">
    <div class="fields"><div>
      <label for="rounding-mass">Massa <span id="rounding-value">${inline(q('15,49', kg))}</span></label>
      <input id="rounding-mass" type="range" min="1500" max="1700" value="1549" step="1" aria-valuetext="15,49 kilogram">
    </div></div>
    <svg viewBox="0 0 412 117" role="img" aria-labelledby="rounding-title rounding-description">
      <title id="rounding-title">Tallinje med massan i kilogram</title>
      <desc id="rounding-description">Vald massa 15,49 kg på en tallinje från 15 till 17 kg.</desc>
      <g fill="#173b48" font-family="system-ui" font-size="15">
        <path d="M29 70H383" stroke="#173b48" stroke-width="2"/>
        ${graphTicks}
        <foreignObject x="388" y="82" width="24" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="font:14px system-ui;color:#173b48"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">kg</mi></mrow></math></div></foreignObject>
      </g>
      <g id="rounding-interval" hidden="hidden">
        <path d="M123.5 70H288.5" stroke="#197551" stroke-width="5"/>
        <circle cx="123.5" cy="70" r="6" fill="#197551"/>
        <circle cx="288.5" cy="70" r="6" fill="#eff7f9" stroke="#197551" stroke-width="2"/>
      </g>
      <path id="rounding-pointer" d="M0 43v18 M-4 56L0 61 4 56" transform="translate(${graphX(1549)} 0)" fill="none" stroke="#a04715" stroke-width="3"/>
    </svg>
    <button class="primary" type="button" id="rounding-reveal">Kontrollera avrundningen</button>
    <output id="rounding-result" aria-live="polite"></output>
  </div>`;
  const football = picture(`<svg viewBox="0 0 420 252" role="img" aria-labelledby="ball-title">
    <title id="ball-title">Fotboll modellerad som ett klot. Den streckade linjen visar omkretsen och r är radien.</title>
    <circle cx="200" cy="114" r="86" fill="#dceff4" stroke="#126372" stroke-width="3"/>
    <path d="M114 114a86 25 0 1 0 172 0a86 25 0 1 0-172 0Z" fill="none" stroke="#5d7780" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="M200 114h84" stroke="#a04715" stroke-width="3"/>
    <circle cx="200" cy="114" r="4" fill="#173b48"/>
    <g fill="#173b48" font-family="system-ui" font-size="17">
      <foreignObject x="238" y="83" width="30" height="24"><div xmlns="http://www.w3.org/1999/xhtml" style="font:17px system-ui;color:#173b48"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>r</mi></mrow></math></div></foreignObject><foreignObject x="25" y="208" width="350" height="30"><div xmlns="http://www.w3.org/1999/xhtml" style="font:17px system-ui;color:#173b48;text-align:center"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>O</mi></mrow></math> är omkretsen i klotets mittplan</div></foreignObject>
    </g>
  </svg>`, 'Modellen utgår från en sfärisk boll. Radien går från mittpunkten till ytan.');

  function extreme({ target, rSide, mSide, givenO, givenM, approxR, approxV, approxRho }) {
    const O = sub(circumference, rSide), r = sub(radius, rSide), V = sub(volume, rSide), m = sub(mass, mSide);
    const quotient = f(n(givenO), twoPi);
    return `<div>
      <p><strong>${target === 'max' ? 'Största' : 'Minsta'} densiteten</strong>. ${mSide === 'max' ? 'Största massan och minsta volymen' : 'Minsta massan och största volymen'}.</p>
      ${eq(O, q(givenO, cm), mul(twoPi, r))}
      ${eq(f(O, twoPi), f(mul(twoPi, r), twoPi), r)}
      ${eq(r, quotient + cm)}
      ${approx(r, q(approxR, cm))}
      ${eq(V, f(mul(n(4), pi, p(r, n(3))), n(3)))}
      ${math(o('=') + sphereVolume(quotient) + cm3)}
      ${approx(V, q(approxV, cm3))}
      ${eq(sub(rho, target), f(m, V))}
      ${approx(sub(rho, target), f(n(givenM), n(approxV)) + gcm3)}
      ${approx(sub(rho, target), q(approxRho, gcm3))}
    </div>`;
  }

  const goals = [
    {
      text: 'Avgöra vilka mätvärden som kan ge ett visst avrundat värde.',
      exercises: '224 tränar ett avrundningsintervall. 230–231 tränar intervall och mätosäkerhet.',
      check: 'En massa anges som <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> avrundat till närmaste kilogram. Skriv intervallet för massan.',
      answer: `<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>8,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> avrundas till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> avrundas till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>.</p>${math(q('8,5', kg) + o('≤') + mass + o('<') + q('9,5', kg))}`
    },
    {
      text: 'Bestämma antalet värdesiffror och avrunda först i slutsvaret.',
      exercises: '225–229 tränar värdesiffror, avrundning och hur noggrant ett svar bör anges.',
      check: 'Hur många värdesiffror har <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0400</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>? Avrunda också <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,345</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> till tre värdesiffror.',
      answer: '<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0400</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> har tre värdesiffror. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,345</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> avrundas till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,35</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>.</p>'
    },
    {
      text: 'Beräkna största och minsta möjliga densitet och uttrycka ett intervall som ett mittvärde med felmarginal.',
      exercises: '230 tränar mittvärde med felmarginal och 232–237 tränar densitet med mätdata. Fotbollsexemplet kombinerar delarna.',
      check: 'Vilka värden på massa och volym ger störst densitet? Skriv intervallet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,058</mn><mo>–</mo><mn>0,066</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">g</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></mrow></math> som mittvärde med felmarginal.',
      answer: `<p>Största massan delad med minsta volymen ger störst densitet.</p>${eq(rho, paren(n('0,062') + o('±') + n('0,004')) + '<mspace width=".24em"></mspace>' + gcm3)}`
    }
  ];

  const activity = [
    {
      title: 'Räkna färdigt före avrundning',
      label: 'Mätvärden',
      body: `<p>Instrumentets upplösning påverkar vilka siffror vi kan skriva i ett mätvärde. När du multiplicerar eller dividerar mätvärden använder du normalt lika många värdesiffror i slutsvaret som i mätvärdet med minst antal värdesiffror.</p>
        <p>Behåll räknarens värden genom hela uträkningen. Avrunda först när du svarar.</p>
        ${question('Längden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9,3</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> har två värdesiffror. Vad skulle en extra nolla i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9,30</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> säga om mätningen?')}`,
      steps: ['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9,30</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> betyder att värdet har angetts till hundradelar av en centimeter. Tre värdesiffror ger en finare upplösning än två i det här fallet.</p>']
    },
    {
      title: 'Vilka massor avrundas till 16 kilogram?',
      label: 'Genomarbetat exempel · uppgift 224',
      body: `<p>En hantel är märkt <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>16</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. Anta att märkningen är avrundad till närmaste kilogram med vanlig avrundningsregel.</p>
        ${question('Förutsäg vad som händer vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15,50</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>16,50</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. Pröva båda gränserna på tallinjen.')}`,
      side: intervalModel,
      steps: [
        `<p>Massan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> avrundas upp till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>16</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>16,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> får vi i stället <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>17</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. Därför ingår den nedre gränsen i intervallet.</p>
         ${math(q('15,5', kg) + o('≤') + mass + o('<') + q('16,5', kg))}
         <p>Den fyllda punkten ingår. Den öppna punkten visar den övre gränsen.</p>`
      ]
    },
    {
      title: 'När räknas en nolla?',
      label: 'Genomarbetat exempel',
      body: `<p>Ledande nollor anger storleksordningen. En nolla mellan värdesiffror räknas. Avslutande nollor efter decimaltecknet anger hur fint värdet har redovisats.</p>
        ${question('Jämför <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0056</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0037</mn></mrow></math>. Vilken roll har nollorna i de båda talen?')}`,
      steps: [
        `<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0056</mn></mrow></math> har två värdesiffror. Nollorna före <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn></mrow></math> flyttas över till tiopotensen när talet skrivs i grundpotensform.</p>
        ${eq(n('0,0056'), mul(n('5,6'), ten(-3)))}
        <p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0037</mn></mrow></math> har fem värdesiffror. Nollorna ligger mellan den första och den sista värdesiffran.</p>`
      ]
    },
    {
      title: 'Värdesiffror på egen hand',
      label: 'Elevernas tur',
      body: `<p>Ta fram uppgift 225 på s. 34. Bestäm antalet värdesiffror för varje tal. Motivera särskilt <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5 000</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>40 000,0</mn></mrow></math>.</p>
        <p>Jämför sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,1000</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,1006</mn></mrow></math>. Förklara varför de har lika många värdesiffror.</p>`,
      steps: [
        table(['Tal i uppgift 225', 'Värdesiffror'], [
          ['<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>174 638</mn></mrow></math>', '6'], ['<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5 000</mn></mrow></math>', '1–4, beroende på hur talet har angetts'],
          ['<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0056</mn></mrow></math>', '2'], ['<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0037</mn></mrow></math>', '5'], ['<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>40 000,0</mn></mrow></math>', '6']
        ]),
        `<p>Publiksiffran <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5 000</mn></mrow></math> kan vara grovt avrundad. Ett angivet pris på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5 000</mn><mspace width=".24em"/><mi mathvariant="normal">kr</mi></mrow></math> är däremot ett bestämt belopp. För mätvärden gör grundpotensform antalet värdesiffror tydligt.</p>
         <p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,1000</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,1006</mn></mrow></math> har båda fyra värdesiffror. I <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,1000</mn></mrow></math> anger de tre avslutande nollorna precisionen.</p>
         ${eq(n('0,1006'), mul(n('1,006'), ten(-1)))}`
      ]
    },
    {
      title: 'Fotbollens densitetsintervall',
      label: 'Genomarbetat exempel',
      body: `<p>En fotboll har en omkrets från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>68,5</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>69,5</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math> och en massa från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>420</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>445</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>. Vi modellerar bollen som ett klot. Bestäm dess genomsnittliga densitet som mittvärde med en felmarginal för intervallet.</p>
        <p>Vi använder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>O</mi></mrow></math> för omkrets, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>r</mi></mrow></math> för radie och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi></mrow></math> för volym. Indexen min och max anger gränserna.</p>
        ${eq(circumference, mul(twoPi, radius))}
        ${eq(volume, f(mul(n(4), pi, p(radius, n(3))), n(3)))}
        ${question('Vilken kombination av massa och volym ger störst densitet? Vilken kombination ger minst densitet? Förklara med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ρ</mi><mo>=</mo><mfrac><mrow><mi>m</mi></mrow><mrow><mi>V</mi></mrow></mfrac></mrow></math>.')}`,
      side: football,
      steps: [
        `<p>Vi räknar båda gränserna med samma metod. Sambandet för omkretsen ger radien. Radien ger klotets volym. Behåll de oavrundade uttrycken i räknaren.</p>
         <div class="chapter-columns">
          ${extreme({ target: 'max', rSide: 'min', mSide: 'max', givenO: '68,5', givenM: 445, approxR: '10,9021', approxV: '5 427,76', approxRho: '0,0819859' })}
          ${extreme({ target: 'min', rSide: 'max', mSide: 'min', givenO: '69,5', givenM: 420, approxR: '11,0613', approxV: '5 668,96', approxRho: '0,0740877' })}
         </div>`,
        `<p>Mittvärdet är medelvärdet av gränserna. Felmarginalen är avståndet från mittvärdet till någon av gränserna.</p>
         ${eq(mean, f(sub(rho, 'max') + o('+') + sub(rho, 'min'), n(2)))}
         ${approx(mean, f(n('0,0819859') + o('+') + n('0,0740877'), n(2)) + gcm3).replace('class="chapter-math"', 'class="chapter-math chapter-math-long"')}
         ${approx(mean, q('0,0780368', gcm3))}
         ${eq(delta, mean + o('−') + sub(rho, 'min'))}
         ${approx(delta, paren(n('0,0780368') + o('−') + n('0,0740877')) + gcm3).replace('class="chapter-math"', 'class="chapter-math chapter-math-long"')}
         ${approx(delta, q('0,0039491', gcm3))}
         ${approx(rho, paren(n('0,078') + o('±') + n('0,004')) + '<mspace width=".24em"></mspace>' + gcm3)}
         <p>Densiteten ligger ungefär mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,074</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">g</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,082</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">g</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></mrow></math>. Mittvärdet och felmarginalen anges till samma decimalposition.</p>`
      ]
    },
    {
      title: 'Från två gränser till ett mätvärde',
      label: 'Elevernas tur',
      body: `<p>Arbeta enskilt. En massa ligger mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15,3</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>. Använd samma metod som i fotbollsexemplet och skriv massan som ett mittvärde med felmarginal.</p>
        ${question('Vilka två beräkningar behöver du göra? Kontrollera att ditt svar ger tillbaka båda gränserna.')}`,
      steps: [
        `${eq(sub(mass, 'medel'), f(n('12,5') + o('+') + n('15,3'), n(2)) + kg, q('13,9', kg))}
        ${eq(o('Δ') + mass, q('15,3', kg) + o('−') + q('13,9', kg), q('1,4', kg))}
        ${eq(mass, paren(n('13,9') + o('±') + n('1,4')) + '<mspace width=".24em"></mspace>' + kg)}
        <p>Det här är metoden i uppgift 230. Kontrollera att du får <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12,5</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> när du subtraherar och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15,3</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math> när du adderar.</p>`
      ]
    }
  ];

  function connect() {
    const model = document.querySelector('#rounding-model');
    const slider = model.querySelector('input');
    const pointer = model.querySelector('#rounding-pointer');
    const interval = model.querySelector('#rounding-interval');
    const label = model.querySelector('#rounding-value');
    const button = model.querySelector('button');
    const output = model.querySelector('output');
    const description = model.querySelector('desc');
    let revealed = false;

    function update() {
      const current = Number(slider.value);
      const formatted = (current / 100).toFixed(2).replace('.', ',');
      const rounded = Math.floor((current + 50) / 100);
      label.innerHTML = inline(q(formatted, kg));
      slider.setAttribute('aria-valuetext', formatted + ' kilogram');
      pointer.setAttribute('transform', `translate(${graphX(current)} 0)`);
      interval.toggleAttribute('hidden', !revealed);
      button.textContent = revealed ? 'Dölj avrundningen' : 'Kontrollera avrundningen';
      output.innerHTML = revealed ? `${inline(q(formatted, kg))} avrundas till ${inline(q(rounded, kg))}.` : '';
      description.textContent = revealed
        ? `${formatted} kg avrundas till ${rounded} kg. Intervallet för 16 kg börjar vid 15,5 kg och slutar strax före 16,5 kg.`
        : `Vald massa ${formatted} kg på en tallinje från 15 till 17 kg.`;
    }

    button.addEventListener('click', () => { revealed = !revealed; update(); });
    slider.addEventListener('input', update);
    model.closest('.slide').addEventListener('lesson:reset', () => {
      slider.value = '1549';
      revealed = false;
      update();
    });
    update();
    const ruler=document.querySelector('#precision-ruler');
    const scale=ruler.querySelector('select');
    const result=ruler.querySelector('output');
    function drawRuler(){
      const count=scale.value==='fine'?100:10;
      const marks=[];
      for(let i=0;i<=count;i++){
        const x=30+340*i/count;
        const major=scale.value==='coarse'||i%10===0;
        marks.push('<line x1="'+x+'" y1="68" x2="'+x+'" y2="'+(major?86:77)+'" stroke="#173b48" stroke-width="'+(major?1.5:0.8)+'"/>');
        if(major)marks.push('<foreignObject data-ruler-tick="" x="'+(x-15)+'" y="115" width="30" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="font:15px system-ui;color:#173b48;text-align:center;line-height:1.15">'+inline(n(i*10/count))+'</div></foreignObject>');
      }
      ruler.querySelector('#precision-ticks').innerHTML=marks.join('');
      result.textContent='';
    }
    scale.addEventListener('change',drawRuler);
    ruler.querySelector('button').addEventListener('click',()=>{result.innerHTML=scale.value==='fine'?inline(q('6,4',cm))+' – närmaste millimeter.':inline(q(6,cm))+' – närmaste centimeter. Finare skalsteg kan ge en mer detaljerad avläsning, men garanterar inte bättre noggrannhet.';});
    ruler.closest('.slide').addEventListener('lesson:reset',()=>{scale.value='coarse';drawRuler();});
    drawRuler();
  }

  publish({
    title: 'Mätnoggrannhet och värdesiffror',
    goals,
    start: {
      title: 'Hur noga kan vi veta?',
      body: '<p>Tänk tillbaka på metallvikten och linjalen. Skriv för dig själv vad som begränsade hur noggrant vi kunde mäta längden.</p>',
      side: "<div id=\"precision-ruler\" class=\"panel chapter-model\"><p style=\"margin-top:0\"><strong>Mät samma metallbit med två skalor.</strong></p><label for=\"precision-scale\">Skalsteg</label> <select id=\"precision-scale\"><option value=\"coarse\">En centimeter</option><option value=\"fine\">En millimeter</option></select><svg viewBox=\"0 0 400 155\" role=\"img\" aria-label=\"Metallbit med vänster kant vid noll på linjalen\"><rect x=\"30\" y=\"23\" width=\"217.6\" height=\"40\" rx=\"3\" fill=\"#aab7bf\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"30\" y=\"68\" width=\"340\" height=\"45\" fill=\"#f3e1b4\" stroke=\"#173b48\" stroke-width=\"2\"/><line x1=\"30\" y1=\"17\" x2=\"30\" y2=\"68\" stroke=\"#146b7b\" stroke-dasharray=\"4 3\"/><line x1=\"247.6\" y1=\"17\" x2=\"247.6\" y2=\"68\" stroke=\"#146b7b\" stroke-dasharray=\"4 3\"/><g id=\"precision-ticks\" fill=\"#173b48\" font-family=\"system-ui\" font-size=\"12\"></g><foreignObject  x=\"340\" y=\"136\" width=\"35\" height=\"19\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:14px system-ui;color:#173b48;text-align:right;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi mathvariant=\"normal\">cm</mi></mrow></math></div></foreignObject></svg><p style=\"margin:.3rem 0\">Avrunda avläsningen till närmaste skalstreck i modellen. Skriv först vad du får.</p><button class=\"primary\" type=\"button\" id=\"precision-check\">Kontrollera avläsningen</button><output id=\"precision-result\" aria-live=\"polite\"></output></div>",
      steps: ['<p>Linjalen har ett minsta skalsteg och avläsningen kan variera lite. Densiteten i uträkningen påverkas därför av hur vi mätte viktens mått.</p>']
    },
    activity,
    book: {
      exercisePages: 's. 34–35',
      body: '<p>Läs s. 29–35. Gör <strong>alla uppgifter 224–237</strong> på s. 34–35. Räkna vidare där du är. Stryk 224, 225 eller 230 från det som återstår när du har löst respektive uppgift under genomgången. Gör klart resten hemma.</p><p>Inför nästa lektion kan du se <a href="https://youtu.be/MVgvAT_9j7w">Storhet och enhet</a>.</p>',
      summary: ['Ett avrundat värde kan motsvara ett helt intervall.', 'Räkna med värdena från räknaren och avrunda slutsvaret.', 'Vid ett densitetsintervall får du största densiteten med största massan och minsta volymen.']
    },
    connect
  });
})();
