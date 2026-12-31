(() => {
  'use strict';

  const { n, v, o, u, f, p, ten, quantity: q, math, eq, mul, question, table, publish } = window.Fy1Chapter2;
  const inline = content => `<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow>${content}</mrow></math>`;
  const rho = v('ρ'), mass = v('m'), volume = v('V');
  const cm3 = p(u('cm'), n(3)), dm3 = p(u('dm'), n(3)), m3 = p(u('m'), n(3));
  const gcm3 = u('g') + o('/') + cm3, gdm3 = u('g') + o('/') + dm3, kgdm3 = u('kg') + o('/') + dm3, kgm3 = u('kg') + o('/') + m3;
  const ms = u('m') + o('/') + u('s'), mmin = u('m') + o('/') + u('min'), mh = u('m') + o('/') + u('h'), kmh = u('km') + o('/') + u('h');
  const densityLaw = eq(rho, f(mass, volume));
  const graphAxes = { left: 56, right: 403, top: 24, bottom: 232 };
  const graphX = value => graphAxes.left + (graphAxes.right - graphAxes.left) * value / 50;
  const graphY = value => graphAxes.bottom - (graphAxes.bottom - graphAxes.top) * value / 150;
  const materials = { water: { label: 'Vatten', density: 1 }, aluminum: { label: 'Aluminium', density: 2.7 } };
  const ticks = Array.from({ length: 6 }, (_, index) => {
    const x = graphX(index * 10);
    const y = graphY(index * 30);
    return `<path d="M${x} 24V232 M56 ${y}H403" stroke="#cfdee3"/>
      <foreignObject data-density-tick="x" x="${x-19}" y="237" width="38" height="19"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:#173b48;text-align:center;line-height:1.15">${inline(n(index*10))}</div></foreignObject>
      <foreignObject data-density-tick="y" x="9" y="${y-10}" width="38" height="20"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:#173b48;text-align:right;line-height:1.15">${inline(n(index*30))}</div></foreignObject>`;
  }).join('');

  const graph = `<div class="panel chapter-model" id="density-model">
    <div class="fields">
      <div><label for="density-material">Material</label><select id="density-material">
        <option value="water">Vatten</option><option value="aluminum" selected>Aluminium</option>
      </select></div>
      <div><label for="density-volume">Volym <span id="density-volume-value"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math></span></label>
        <input id="density-volume" type="range" min="0" max="50" value="10" step="5" aria-valuetext="10 kubikcentimeter"></div>
    </div>
    <svg viewBox="0 0 426 281" role="img" aria-labelledby="density-graph-name density-graph-description">
      <title id="density-graph-name">Massa som funktion av volym</title>
      <desc id="density-graph-description">Axlar för massa i gram och volym i kubikcentimeter. Modellen visas när du väljer att pröva.</desc>
      <g fill="#173b48" font-family="system-ui" font-size="13">
        ${ticks}
        <path d="M56 24V232H403" stroke="#1b4350" stroke-width="2" fill="none"/>
        <foreignObject x="56" y="0" width="85" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:#173b48;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>(</mo><mi mathvariant="normal">g</mi><mo>)</mo></mrow></math></div></foreignObject><foreignObject x="320" y="255" width="83" height="26"><div xmlns="http://www.w3.org/1999/xhtml" style="font:13px system-ui;color:#173b48;text-align:right;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi><mo>(</mo><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup><mo>)</mo></mrow></math></div></foreignObject>
      </g>
      <line id="density-line" x1="56" y1="232" x2="403" y2="232" stroke="#08788b" stroke-width="3" hidden="hidden"/>
      <g id="density-comparison" hidden="hidden"></g>
      <circle id="density-point" r="6" fill="#ad531c" stroke="#fff" stroke-width="2" hidden="hidden"/>
    </svg>
    <button class="primary" type="button" id="density-reveal">Pröva i modellen</button>
    <output id="density-result" aria-live="polite"></output>
  </div>`;

  const goals = [
    {
      text: 'Förklara vad densitet betyder och jämföra material med hjälp av densitet.',
      exercises: '214 och 217 jämför och förklarar densitet. 220 prövar påståenden om massa, volym och densitet.',
      check: 'Två lika stora bitar består av olika material. Hur kan du avgöra vilken som har högre densitet?',
      answer: '<p>Jämför massorna. Vid samma volym har biten med större massa större massa per volymenhet.</p>'
    },
    {
      text: 'Beräkna densitet, massa eller volym och använda enheter som passar ihop.',
      exercises: '215–216, 218–219 och 221–223 tränar beräkningar och enhetsbyten.',
      check: 'En metallbit har volymen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>30</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math> och massan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>81</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>. Beräkna densiteten i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">kg</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>.',
      answer: eq(rho, f(mass, volume), f(q(81, u('g')), q(30, cm3))) + eq(rho, q('2,7', gcm3), q('2 700', kgm3))
    },
    {
      text: 'Tolka densitet som lutningen i ett diagram över massa och volym.',
      exercises: '219 ger underlag till ett par volym och massa. I diagramövningen på den här lektionen arbetar du med flera par och tolkar lutningen.',
      check: 'I en graf ökar massan med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>54</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> när volymen ökar med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>. Vad är densiteten?',
      answer: `<p>Använd ändringen i massa och ändringen i volym.</p>${eq(rho, f(o('Δ') + mass, o('Δ') + volume), f(q(54, u('g')), q(20, cm3)), q('2,7', gcm3))}`
    }
  ];

  const activity = [
    {
      title: 'Hastighetens enheter',
      label: 'Repetition',
      body: `<p>Vid konstant hastighet är sträckan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math>, hastigheten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> och tiden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math>. Då gäller sambandet</p>
        ${eq(v('s'), mul(v('v'), v('t')))}
        ${question('Hur kommer man från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mi mathvariant="normal">km</mi><mo>/</mo><mi mathvariant="normal">h</mi></mrow></mrow></math> via en minut och en timme? Omvandla sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>90</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">km</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">h</mi></mrow></mrow></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mi mathvariant="normal">m</mi><mo>/</mo><mi mathvariant="normal">s</mi></mrow></mrow></math>.')}`,
      steps: [
        `<p>På en minut hinner vi 60 meter. På en timme hinner vi 60 gånger så långt.</p>
         ${eq(q(1, ms), q(60, mmin))}
         ${eq(q(60, mmin), mul(n(60), n(60)) + mh)}
         ${eq(mul(n(60), n(60)) + mh, q('3 600', mh))}
         ${eq(q('3 600', mh), q('3,6', kmh))}`,
        `<p>Från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">km</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">h</mi></mrow></mrow></mrow></math> multiplicerar vi med 3,6. I andra riktningen delar vi med 3,6.</p>
         ${eq(q(90, kmh), f(n(90), n('3,6')) + ms, q(25, ms))}
         <p>Som jämförelse motsvarar ett 100-meterslopp på ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> en medelhastighet på ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">m</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">s</mi></mrow></mrow></mrow></math> eller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>36</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">km</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">h</mi></mrow></mrow></mrow></math>.</p>`
      ]
    },
    {
      title: 'Värdesiffror och prefix',
      label: 'Repetition',
      body: question('Avrunda 2,3456 till tre värdesiffror. Skriv sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>48</mn><mspace width=".24em"/><mi mathvariant="normal">ns</mi></mrow></math> på grundpotensform i sekunder. Jämför dina två svar med en kamrat.'),
      steps: [
        `<p>Behåll de tre första siffrorna. Nästa siffra, 5, gör att du avrundar uppåt.</p>${math(n('2,3456') + o('≈') + n('2,35'))}`,
        `<p>Nano betyder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>9</mn></mrow></msup></mrow></math>. När faktorn 48 skrivs som <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4,8</mn><mo>·</mo><mn>10</mn></mrow></math> förs den extra tiopotensen över till exponenten.</p>
         ${eq(q(48, u('ns')), mul(n(48), ten(-9)) + u('s'))}
         ${eq(mul(n(48), ten(-9)) + u('s'), mul(n('4,8'), n(10), ten(-9)) + u('s'))}
         ${eq(mul(n('4,8'), n(10), ten(-9)) + u('s'), mul(n('4,8'), ten(-8)) + u('s'))}
         <p>Om den första faktorn i stället blir tio gånger större minskar exponenten med ett.</p>
         ${eq(mul(n('0,3'), ten(3)), mul(n(3), ten(2)))}`
      ]
    },
    {
      title: 'Massa per volym',
      label: 'Densitet',
      body: `<p>Återvänd till startfrågan: klossarna har samma volym. Densitet är massa per volymenhet. Vi skriver <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ρ</mi></mrow></math> (rå) för densiteten, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi></mrow></math> för massan och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi></mrow></math> för volymen. Lägg märke till stort <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi></mrow></math> för volym och litet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> för hastighet.</p>
        ${densityLaw}<p>Aluminium har densiteten ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,7</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math> och vatten ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,0</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>. Vattnets densitet varierar bland annat med temperatur och salthalt.</p>
        ${question('En kubikdecimeter är en liter. Hur stor del av en liter är en kubikcentimeter?')}`,
      side: "<figure id=\"density-unit-cubes\" class=\"panel chapter-figure\" style=\"margin:0;padding:12px\"><svg viewBox=\"0 0 400 210\" role=\"img\" aria-label=\"Lika stora kuber med volymen en kubikcentimeter\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"16\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"#146b7b\" stroke-width=\"2.5\"><path d=\"M52 46h76v76h-76z\" fill=\"#b6dce7\"/><path d=\"M52 46l24 -18h76l-24 18z\" fill=\"#eef5f7\"/><path d=\"M128 46l24 -18v76l-24 18z\" fill=\"#a9c5cc\"/></g><g stroke=\"#146b7b\" stroke-width=\"2.5\"><path d=\"M244 46h76v76h-76z\" fill=\"#aab7bf\"/><path d=\"M244 46l24 -18h76l-24 18z\" fill=\"#eef5f7\"/><path d=\"M320 46l24 -18v76l-24 18z\" fill=\"#a9c5cc\"/></g><text x=\"90\" y=\"145\" text-anchor=\"middle\">Vatten</text><text x=\"282\" y=\"145\" text-anchor=\"middle\">Aluminium</text><foreignObject x=\"40\" y=\"150\" width=\"100\" height=\"23\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:16px system-ui;color:#173b48;text-align:center;line-height:1.15\">ca <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1,0</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">g</mi></mrow></math></div></foreignObject><foreignObject x=\"232\" y=\"150\" width=\"100\" height=\"23\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:16px system-ui;color:#173b48;text-align:center;line-height:1.15\">ca <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>2,7</mn><mspace width=\".24em\"/><mi mathvariant=\"normal\">g</mi></mrow></math></div></foreignObject><foreignObject x=\"40\" y=\"173\" width=\"100\" height=\"24\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:16px system-ui;color:#173b48;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math></div></foreignObject><foreignObject x=\"232\" y=\"173\" width=\"100\" height=\"24\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:16px system-ui;color:#173b48;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>1</mn><mspace width=\".24em\"/><msup><mrow><mi mathvariant=\"normal\">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math></div></foreignObject></g></svg><figcaption style=\"margin-top:8px\">Varje kub motsvarar samma volym. Vattenkuben representerar en kubikcentimeter vatten.</figcaption></figure>",
      steps: [`${eq(q(1, dm3), q(1, u('l')), q('1 000', cm3))}
        ${eq(q(1, cm3), q(1, u('ml')), q('0,001', u('l')))}`]
    },
    {
      title: 'Byt enhet för densitet',
      label: 'Enhetsomvandling',
      body: `<p>Om samma material fyller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1 000</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math> är både volymen och massan 1 000 gånger större än för <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>. Förhållandet mellan dem är detsamma.</p>
        ${question('Aluminium har densiteten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,7</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>. Skriv värdet först i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">kg</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">dm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math> och sedan i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">kg</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>. Använd vatten som kontroll.')}`,
      steps: [
        `<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">dm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1 000</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>. Byt sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2 700</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math> mot <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,7</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math>.</p>
        ${eq(q('2,7', gcm3), q('2 700', gdm3))}
        ${eq(q('2 700', gdm3), q('2,7', kgdm3))}
        <p>En kubikmeter innehåller 1 000 kubikdecimeter. Då blir massan per kubikmeter 1 000 gånger större.</p>
        ${eq(q('2,7', kgdm3), q('2 700', kgm3))}
        <p>Kontrollera med vatten på samma sätt.</p>
        ${eq(q('1,0', gcm3), q('1,0', kgdm3))}
        ${eq(q('1,0', kgdm3), q('1 000', kgm3))}`
      ]
    },
    {
      title: 'Räkna med densitet',
      label: 'Från samma samband',
      body: `<p>Utgå från definitionen. Om vi multiplicerar båda leden med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi></mrow></math> får vi massan. Om vi sedan delar båda leden med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ρ</mi></mrow></math> får vi volymen.</p>
        ${densityLaw}
        ${question('Vilken form passar när volymen är sökt? Motivera innan lösningen visas.')}`,
      steps: [`Multiplicera båda leden med V.
        ${eq(mul(rho, volume), mul(f(mass, volume), volume), mass)}
        ${eq(mass, mul(rho, volume))}
        Dela sedan båda leden med ρ.
        ${eq(f(mass, rho), f(mul(rho, volume), rho), volume)}
        ${eq(volume, f(mass, rho))}
        Volymen är sökt. Dela den uppmätta massan med metallens densitet. Med massa i gram och densitet i g/cm³ blir volymen i cm³.`]
    },
    {
      title: 'När börjar grafen i origo?',
      label: 'Proportionalitet',
      body: `<p>För samma material gäller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>=</mo><mi>ρ</mi><mo>·</mo><mi>V</mi></mrow></math>. Med volym på x-axeln och massa på y-axeln motsvarar det <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>y</mi><mo>=</mo><mi>k</mi><mo>·</mo><mi>x</mi></mrow></math>, där lutningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>k</mi></mrow></math> är densiteten.</p>
        ${question('Potatis kostar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12,90</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">kr</mi></mrow><mo>/</mo><mrow><mi mathvariant="normal">kg</mi></mrow></mrow></mrow></math> och en taxi tar en startavgift. Vilken av prisgraferna har samma form som massans graf mot volym?')}`,
      steps: ['<p>Potatisen. Noll kilogram kostar noll kronor. För ett material motsvarar noll volym också noll massa. Taxins startavgift ger ett pris redan vid noll körd sträcka.</p><figure class="panel chapter-figure"><svg viewBox="0 0 360 150" style="width:100%;height:auto" role="img" aria-label="Schematisk jämförelse. Potatisens prisgraf börjar i origo; taxins prisgraf börjar ovanför origo."><g stroke="#173b48" fill="none" stroke-width="1.5"><path d="M25 25V118H160M205 25V118H340"/></g><g stroke="#146b7b" stroke-width="3" fill="none"><path d="M25 118L152 36"/><path d="M205 90L332 36"/></g><g fill="#173b48" font-size="12"><text x="25" y="12">Potatis</text><text x="205" y="12">Taxi</text><text x="25" y="23">kr</text><text x="205" y="23">kr</text><text x="12" y="132">0</text><text x="192" y="132">0</text><text x="145" y="134">kg</text><text x="302" y="134">sträcka</text><text x="211" y="105">startavgift</text></g></svg><figcaption>Schematiska grafer. Jämför deras skärning med prisaxeln.</figcaption></figure>']
    },
    {
      title: 'Lutningen visar densiteten',
      label: 'Enskilt, par, gemensamt',
      body: `<ol>
        <li><b>Enskilt på papper.</b> Förutsäg massan för <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math> aluminium. Skriv vad som bör hända med densiteten.</li>
        <li><b>Par.</b> Jämför era förutsägelser och motiveringar.</li>
        <li><b>Gemensamt.</b> Vi prövar modellen på projektorn: först aluminium, sedan vatten vid samma volym. Vilken linje är brantast?</li>
        <li><b>Alla.</b> Förklara vad lutningen betyder utifrån förändringen på varje axel.</li></ol>
        <p>Vid eget arbete efter genomgången kan du pröva modellen själv.</p>
        <p>Modellen visar idealvärden. Verkliga mätpunkter kan ligga på båda sidor om den anpassade linjen.</p>`,
      side: graph,
      steps: [`<p>För aluminium ger ytterligare <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math> ytterligare <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>27</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>. Kvoten av ändringarna är lutningen.</p>
        ${eq(rho, f(o('Δ') + mass, o('Δ') + volume))}
        ${eq(rho, f(q(54,u('g')) + o('−') + q(27,u('g')), q(20,cm3)+o('−')+q(10,cm3)))}
        ${eq(rho, f(q(27, u('g')), q(10, cm3)), q('2,7', gcm3))}
        <p>Aluminiumlinjen är brantare än vattenlinjen. När vi dubblar volymen av samma material dubblas massan och densiteten är densamma.</p>`]
    },
    {
      title: 'Mät densiteten på riktigt',
      label: 'Gruppaktivitet',
      body: `<p>Hämta metallvikter, linjal och våg. Mät och väg tillsammans. Använd flera vikter av samma material om ni har det. Anteckna material, mått, massa, beräknad volym och kvoten. Jämför bara punkter från samma material på en gemensam linje.</p>
        <ol><li>Nollställ vågen och skriv massan i gram.</li>
        <li>Mät viktens mått i centimeter och beräkna volymen för dess form. Upprepa mätningen och jämför era avläsningar.</li>
        <li>Rita en punkt per vikt med volymen på x-axeln och massan på y-axeln. Jämför <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi>m</mi></mrow><mrow><mi>V</mi></mrow></mfrac></mrow></math> från olika vikter eller uppskatta lutningen på en linje genom origo.</li></ol>
        <p>Vi tittar gemensamt på hur en linje kan anpassas till mätpunkter i demon <a href="https://youtu.be/_KYfeXgzp3c">Bestäm densitet med regression med Desmos</a>.</p>`,
      side: "<figure id=\"density-lab-setup\" class=\"panel chapter-figure\" style=\"margin:0;padding:12px\"><svg viewBox=\"0 0 400 195\" role=\"img\" aria-label=\"Metallvikt på våg och samma typ av metallvikt vid en linjal\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"16\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"36\" y=\"106\" width=\"146\" height=\"42\" rx=\"8\" fill=\"#dbe4e6\" stroke=\"#146b7b\" stroke-width=\"2\"/><rect x=\"64\" y=\"118\" width=\"90\" height=\"19\" rx=\"3\" fill=\"#fff\" stroke=\"#173b48\"/><foreignObject x=\"64\" y=\"118\" width=\"90\" height=\"19\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:12px system-ui;color:#173b48;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>m</mi><mo>(</mo><mi mathvariant=\"normal\">g</mi><mo>)</mo></mrow></math></div></foreignObject><path d=\"M25 106h168\" stroke=\"#173b48\" stroke-width=\"4\"/><rect x=\"74\" y=\"56\" width=\"70\" height=\"50\" fill=\"#aab7bf\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"239\" y=\"56\" width=\"84\" height=\"50\" fill=\"#aab7bf\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"239\" y=\"112\" width=\"126\" height=\"27\" fill=\"#f3e1b4\" stroke=\"#173b48\" stroke-width=\"1.5\"/><line x1=\"239\" y1=\"112\" x2=\"239\" y2=\"127\" stroke=\"#173b48\"/><line x1=\"249\" y1=\"112\" x2=\"249\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"259\" y1=\"112\" x2=\"259\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"269\" y1=\"112\" x2=\"269\" y2=\"127\" stroke=\"#173b48\"/><line x1=\"279\" y1=\"112\" x2=\"279\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"289\" y1=\"112\" x2=\"289\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"299\" y1=\"112\" x2=\"299\" y2=\"127\" stroke=\"#173b48\"/><line x1=\"309\" y1=\"112\" x2=\"309\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"319\" y1=\"112\" x2=\"319\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"329\" y1=\"112\" x2=\"329\" y2=\"127\" stroke=\"#173b48\"/><line x1=\"339\" y1=\"112\" x2=\"339\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"349\" y1=\"112\" x2=\"349\" y2=\"119\" stroke=\"#173b48\"/><line x1=\"359\" y1=\"112\" x2=\"359\" y2=\"127\" stroke=\"#173b48\"/><foreignObject  x=\"224\" y=\"139\" width=\"30\" height=\"20\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:13px system-ui;color:#173b48;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>0</mn></mrow></math></div></foreignObject><text x=\"109\" y=\"178\" text-anchor=\"middle\">Väg</text><text x=\"300\" y=\"178\" text-anchor=\"middle\">Mät måtten</text></g></svg><figcaption style=\"margin-top:8px\">Lägg linjalens nollmarkering vid föremålets kant. Beräkna volymen utifrån föremålets form.</figcaption></figure>" + table(['Anteckna', 'Enhet'], [['Volym, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>V</mi></mrow></math>', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></math>'], ['Massa, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi></mrow></math>', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">g</mi></mrow></math>'], ['Densitet, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>ρ</mi></mrow></math>', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>']])
    }
  ];

  function connect() {
    const model = document.querySelector('#density-model');
    const material = model.querySelector('select');
    const size = model.querySelector('input');
    const volumeLabel = model.querySelector('#density-volume-value');
    const line = model.querySelector('#density-line');
    const point = model.querySelector('#density-point');
    const description = model.querySelector('desc');
    const comparison=model.querySelector('#density-comparison');
    let compared=false;
    const result = model.querySelector('output');
    const button = model.querySelector('button');
    const format = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 2 });
    let revealed = false;

    function update() {
      const currentVolume = Number(size.value);
      const { label, density } = materials[material.value];
      const currentMass = currentVolume * density;
      volumeLabel.innerHTML = inline(q(currentVolume, cm3));
      size.setAttribute('aria-valuetext', currentVolume + ' kubikcentimeter');
      line.toggleAttribute('hidden', !revealed);
      comparison.toggleAttribute('hidden',!revealed);
      comparison.replaceChildren();
      point.toggleAttribute('hidden', !revealed);
      button.textContent = revealed ? 'Dölj modellens svar' : 'Pröva i modellen';
      if (revealed) {
        line.setAttribute('y2', graphY(50 * density));
        point.setAttribute('cx', graphX(currentVolume));
        point.setAttribute('cy', graphY(currentMass));
        const ref=10, refMass=ref*density;
        const x1=graphX(ref),y1=graphY(refMass),x2=graphX(currentVolume),y2=graphY(currentMass);
        const other=2.7;
        if(material.value==='water') comparison.innerHTML=`<path d="M56 232L403 ${graphY(50*other)}" stroke="#ad531c" stroke-dasharray="6 4" fill="none"/><text x="225" y="${graphY(90)}" font-size="12">Aluminium</text>`;
        if(currentVolume!==ref)comparison.innerHTML+=`<path d="M${x1} ${y1}H${x2}V${y2}" data-triangle="true" stroke="#b65c19" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="M${x1} ${y1}H${x2}" data-delta-v="true" stroke="transparent" stroke-width="8" fill="none"/><path d="M${x2} ${y1}V${y2}" data-delta-m="true" stroke="transparent" stroke-width="8" fill="none"/><circle data-reference-point="true" cx="${x1}" cy="${y1}" r="5" fill="#146b7b"/>`;
        result.innerHTML = `${label}: ${inline(q(currentVolume, cm3))} ger ${inline(q(format.format(currentMass), u('g')))}. Lutning ${inline(q(format.format(density), gcm3))}.`;
        if(currentVolume!==ref)result.append(document.createTextNode(' Jämför ändringarna från 10 cm³: ΔV = '+format.format(currentVolume-ref)+' cm³, Δm = '+format.format(currentMass-refMass)+' g.'));else result.append(document.createTextNode(' Välj en annan volym för att jämföra två punkter.'));
        if(material.value==='aluminum')compared=true;
        description.textContent = `En rät linje genom origo. ${label}: ${currentVolume} kubikcentimeter ger ${format.format(currentMass)} gram. Lutning ${format.format(density)} gram per kubikcentimeter.`;
      } else {
        result.textContent = '';
        description.textContent = 'Axlar för massa i gram och volym i kubikcentimeter. Linjen och mätpunkten visas när du prövar modellen.';
      }
    }

    button.addEventListener('click', () => { revealed = !revealed; update(); });
    size.addEventListener('input', update);
    material.addEventListener('change', () => { revealed = false; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => {
      material.value = 'aluminum'; compared=false;
      size.value = '10';
      revealed = false;
      update();
    });
    update();
  }

  const notes = ["Kontrollera om eleven utgår från lika volym.", "Lyssna efter om eleven byter enhet åt rätt håll.", "Låt eleven först återkalla siffror och prefix själv.", "Återvänd till startfrågan. Vid störst massa vinner, jämför lika volymer.", "Knyt tillbaka till SI-kubens lager. Kontrollera massa och volym separat.", "Låt eleven välja operation före visning. Kontrollera enheten.", "Fråga vad noll innebär i respektive graf.", "Låt eleverna först förutsäga på papper och jämföra i par. Styr modellen på projektorn själv; be eleverna föreslå värden och motivera båda ändringarna och enheterna. Enskild modellprövning hör till eget arbete efter genomgången.", "Om vikterna är olika material, använd separata mätserier eller kvoter.", "Följ upp med begrepp eller enhetsbyte efter elevens försök.", "Samla individuellt svar, använd fel för att välja återblick."];
  activity.forEach((page,i)=>{page.teacher=[page.teacher,notes[i+1]].filter(Boolean).join(" ")});
  publish({
    title: 'Densitet',
    goals,
    start: {
      title: 'Samma storlek, olika massa',
      teacher: notes[0],
      body: '<p>Tänk dig två klossar som är lika stora, en av trä och en av metall. Tänk enskilt och skriv vad en våg skulle visa och varför.</p>',
      side: "<figure id=\"density-equal-cubes\" class=\"panel chapter-figure\" style=\"margin:0;padding:12px\"><svg viewBox=\"0 0 400 175\" role=\"img\" aria-label=\"Två lika stora klossar, en av trä och en av metall\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"16\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"#146b7b\" stroke-width=\"2.5\"><path d=\"M52 56h76v76h-76z\" fill=\"#d8b188\"/><path d=\"M52 56l24 -18h76l-24 18z\" fill=\"#eef5f7\"/><path d=\"M128 56l24 -18v76l-24 18z\" fill=\"#a9c5cc\"/></g><g stroke=\"#146b7b\" stroke-width=\"2.5\"><path d=\"M244 56h76v76h-76z\" fill=\"#acbcc5\"/><path d=\"M244 56l24 -18h76l-24 18z\" fill=\"#eef5f7\"/><path d=\"M320 56l24 -18v76l-24 18z\" fill=\"#a9c5cc\"/></g><text x=\"90\" y=\"156\" text-anchor=\"middle\">Trä</text><text x=\"282\" y=\"156\" text-anchor=\"middle\">Metall</text><path d=\"M52 142h76 M244 142h76\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g></svg><figcaption style=\"margin-top:8px\">Samma volym – vad visar vågen?</figcaption></figure>",
      steps: ['<p>Klossarna har samma volym. Klossen med större massa har större densitet. Vilken kloss det är beror på vilka material vi valt.</p>']
    },
    activity,
    book: {
      exercisePages: 's. 28',
      body: '<p>Läs s. 26–28. Gör <strong>alla uppgifter 214–223</strong> på s. 28. Börja med 214–219 och fortsätt med 220–223. Gör klart resten hemma.</p><p>Läs särskilt de gröna rutorna noggrant. Inför nästa lektion kan du se <a href="https://youtu.be/hGL4-QOJRc8">Mätnoggrannhet och värdesiffror</a>.</p>',
      summary: ['Densitet är massa delad med volym.', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">g</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">cm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow><mo>=</mo><mn>1</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">kg</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">dm</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow><mo>=</mo><mn>1 000</mn><mspace width=".24em"/><mrow><mrow><mi mathvariant="normal">kg</mi></mrow><mo>/</mo><mrow><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mrow></mrow></math>.', 'Massan är densiteten gånger volymen. I ett diagram med massa mot volym är lutningen densiteten.']
    },
    connect
  });
})();
