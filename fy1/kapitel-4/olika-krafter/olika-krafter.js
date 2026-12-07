(() => {
  'use strict';
  const { question, picture, diagram, rect, publish, decimal } = window.Fy1Force;
  const {inline, quantity, u} = window.Fy1Force;
  const forceValue = value => inline(quantity(decimal(value),u('N')));
  const block = diagram({
    id: 'spring-block', title: 'Kloss på bord som dras lodrätt av en fjäder',
    backdrop: `<path d="M75 143H321 M198 87v-8l-10-5 20-6-20-6 20-6-20-6 10-5v-8" fill="none" stroke="#69868e" stroke-width="2.5"/>
      ${rect(166, 87, 64, 56, 'rx="5" fill="#d9e8ed"')}`,
    height: 236,
    vectors: [
      { from: [198, 111], to: [198, 180], at: [211, 183], label: 'Tyngdkraft', name: 'gravity', hidden: true },
      { from: [180, 143], to: [180, 96], at: [74, 96], label: 'Normalkraft', name: 'normal', hidden: true },
      { from: [198, 87], to: [198, 40], at: [211, 30], label: 'Fjäderkraft', kind: 'opposing', name: 'spring', hidden: true }
    ]
  });
  const model = `<div class="panel chapter-model" id="spring-lab">${block}
    <label for="spring-pull">Fjäderkraft <span id="spring-value"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math></span> uppåt</label>
    <input type="range" id="spring-pull" min="0" max="30" value="20" step="5">
    <button type="button" class="primary" aria-expanded="false">Visa kraftpilarna</button>
    <output aria-live="polite"></output>
  </div>`;
  const slope = picture(`<svg viewBox="0 0 396 205" role="img" aria-label="Vagn på ett plan som lutar trettio grader, med dynamometern i linje med banan">
    <path d="M58 57L290 191 M211 191h79" fill="none" stroke="#69868e" stroke-width="3"/>
    <g transform="translate(158 88) rotate(30)">
      <path d="M-102 0h62" stroke="#173b48" stroke-width="2"/>
      <rect x="-104" y="-8" width="48" height="16" rx="4" fill="#ad531c"/>
      <rect x="-22" y="-9" width="52" height="19" rx="4" fill="#08788b"/>
      <circle cx="-10" cy="12" r="5" fill="#173b48"/><circle cx="18" cy="12" r="5" fill="#173b48"/>
    </g>
    <text x="49" y="25" font-family="system-ui" font-size="16" fill="#173b48">Dynamometer</text>
    <text x="196" y="174" font-family="system-ui" font-size="16" fill="#173b48">30°</text>
  </svg>`, 'Station 7. Dra parallellt med banan och läs av när vagnen hålls stilla.');
  const plane = picture(diagram({
    id: 'plane-forces', title: 'Flygplanet i 411 med 80 kN upp, 100 kN ned och 50 kN åt höger',
    origin: [163, 99], height: 226,
    backdrop: '<path d="M112 98h105m-54-4-25-14m25 14-13 22" stroke="#69868e" stroke-width="3" fill="none"/>',
    vectors: [
      {to:[163,27], at:[173,34], label:'80 kN'},
      {to:[163,189], at:[173,187], label:'100 kN', kind:'opposing'},
      {to:[208,99], at:[216,90], label:'50 kN'}
    ]
  }), 'Välj höger och uppåt som positiva riktningar.');

  function connect() {
    const panel = document.querySelector('#spring-lab');
    const range = panel.querySelector('input'), button = panel.querySelector('button'), output = panel.querySelector('output');
    const groups = Object.fromEntries(['normal', 'spring', 'gravity'].map(name => [name, panel.querySelector('#spring-block-' + name)]));
    let shown = false;

    function update() {
      const pull = Number(range.value), normalForce = 30 - pull;
      const forces = { normal: [normalForce, 143 - normalForce * 2.3, 'Normalkraft'], spring: [pull, 87 - pull * 2.3, 'Fjäderkraft'], gravity: [30, 181, 'Tyngdkraft'] };
      for (const [name, [value, tip, label]] of Object.entries(forces)) {
        groups[name].toggleAttribute('hidden', !shown || value === 0);
        const line = groups[name].querySelector('line');
        line.setAttribute('y2', tip);
        const caption = groups[name].querySelector('text');
        caption.textContent = label;
        if (name === 'normal') caption.setAttribute('y', tip + 4);
        if (name === 'spring') caption.setAttribute('y', Math.max(23, tip + 2));
      }
      panel.querySelector('#spring-value').innerHTML = forceValue(pull);
      range.setAttribute('aria-valuetext', pull + ' newton');
      button.setAttribute('aria-expanded', shown);
      button.textContent = shown ? 'Dölj kraftpilarna' : 'Visa kraftpilarna';
      output.innerHTML = shown ? `Tyngdkraft ${forceValue(30)} nedåt. Fjäderkraft ${forceValue(pull)} uppåt. Normalkraft ${forceValue(normalForce)} uppåt.` : '';
    }
    range.addEventListener('input', update);
    button.addEventListener('click', () => { shown = !shown; update(); });
    panel.closest('.slide').addEventListener('lesson:reset', () => { shown = false; range.value = '20'; update(); });
    update();
  }

  publish({
    chapter: 'Kapitel 4 · Kraft',
    title: 'Laboration – olika krafter',
    goals: [
      {
        text: 'Rita ett kraftdiagram med rätt föremål, angreppspunkt, riktning och jämförbar pilskala.',
        exercises: 'Station 1–4 och 9–10. Bokstöd 401–403.',
        check: 'Rita tyngdkraft och normalkraft på en vikt som ligger stilla på bordet. Var börjar vardera pilen?',
        answer: '<p>Tyngdkraftspilen börjar i masscentrum och pekar nedåt. Bordets uppåtriktade normalkraft ritas vid kontaktytan. Krafterna är lika stora.</p>'
      },
      {
        text: 'Använda dynamometer och kraftjämvikt för att bestämma en kraft.',
        exercises: 'Station 2–4 och 7–8. Bokstöd 402–404.',
        check: 'En kloss har tyngdkraften 30 N och dras lodrätt uppåt med 20 N medan den står kvar på bordet. Vad är normalkraften?',
        answer: '<p>Jämvikten ger Fₙ + 20 N − 30 N = 0. Normalkraften är 10 N.</p>'
      },
      {
        text: 'Förklara varför ett föremål kan vara stilla eller röra sig med konstant hastighet vid kraftjämvikt.',
        exercises: 'Station 5–10. Bokstöd 404–409 och 411.',
        check: 'Ett kaffefilter faller med konstant hastighet. Vilka krafter balanserar varandra?',
        answer: '<p>Tyngdkraften nedåt balanseras av luftmotståndet uppåt. Kraftresultanten är noll.</p>'
      }
    ],
    start: {
      title: 'Rita krafterna innan du mäter',
      body: question('En kloss står stilla på ett bord medan en fjäder drar den uppåt. Rita tre krafter. Vilka kan du mäta direkt och vilka måste du bestämma med hjälp av jämvikt?')
    },
    activity: [
      {
        title: 'Ordna stationer och protokoll',
        label: 'Grupparbete',
        body: `<p>Ta fram dynamometer, fjädrar, klossar, 1 kg-vikt, boll, snöre, luftkuddepuck, vagn, bana, kaffefilter, kula, planka och två bockar. Nollställ dynamometern och kontrollera dess mätområde före avläsningen.</p>
          <p>Rita föremålet för varje station. Placera och namnge kraftpilarna. Lika stora krafter ritas lika långa i samma figur. Markera uppmätta och beräknade värden med enheter.</p>
          ${question('Välj vem som mäter, vem som ritar och vem som kontrollerar. Byt roller efter en station. Vilket föremål avgränsar ni vid station 1?')}`
      },
      {
        title: 'Station 1–3 · vikt och kloss',
        label: 'Mät och pröva',
        body: `<ol><li>Lägg en 1 kg-vikt på bordet. Bestäm tyngdkraften och normalkraften.</li>
          <li>Dra en kloss uppåt med en fjäder medan klossen har kontakt med bordet. Läs av draget och bestäm normalkraften.</li>
          <li>Dra en stillastående kloss horisontellt med en fjäder. Läs av draget och bestäm friktionskraften.</li></ol>
          ${question('Byt dragkraft i station 2. Förutsäg vad bordet gör och visa sedan kraftpilarna. I modellen har klossen tyngdkraften 30 N.')}`,
        side: model,
        steps: ['<p>Vid 1 kg blir tyngdkraften cirka 9,82 N och bordets normalkraft lika stor. I station 2 delar bord och fjäder på stödet. Vid 30 N dragkraft återstår ingen normalkraft. I station 3 är friktionskraften motriktad och lika stor som draget så länge klossen står stilla.</p>']
      },
      {
        title: 'Station 4–6 · boll, puck och raket',
        label: 'Jämför kraftdiagram',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-lab-objects\" viewBox=\"0 0 396 169\" role=\"img\" aria-label=\"Boll hängande i snöre, luftkuddepuck över bord och raket med avstängd motor\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 33L124 33\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M72 33L72 86\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><circle cx=\"72\" cy=\"101\" r=\"15\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M145 118L249 118\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><ellipse cx=\"197\" cy=\"100\" rx=\"33\" ry=\"12\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"2\"/><path d=\"M176 114v-5m14 5v-5m14 5v-5m14 5v-5\" stroke=\"#08788b\" stroke-width=\"2\"/> <path d=\"M277 91h51l23 13-23 13h-51l8-13Z\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"104\" r=\"5\" fill=\"#08788b\" stroke=\"#173b48\" stroke-width=\"1.5\"/><text x=\"72\" y=\"151\" text-anchor=\"middle\">4 · Boll</text><text x=\"197\" y=\"151\" text-anchor=\"middle\">5 · Puck</text><text x=\"320\" y=\"151\" text-anchor=\"middle\">6 · Raket</text></g></svg><figcaption>Rita krafterna på varje föremål. Inga kraftpilar är givna.</figcaption></figure>",
        body: `<ol start="4"><li>Häng en boll i ett snöre. Mät snörkraften i vila och rita båda krafterna.</li>
          <li>Låt en luftkuddepuck glida med ungefär konstant hastighet. Rita krafterna efter knuffen.</li>
          <li>Rita en raket som färdas med konstant hastighet långt från himlakroppar med motorn avstängd. Försumma yttre påverkan.</li></ol>
          ${question('Jämför pucken med raketen. Vad är gemensamt för deras kraftresultanter och vad skiljer kraftdiagrammen åt?')}`,
        steps: ['<p>Snörkraften balanserar bollens tyngdkraft. För pucken balanserar luftkuddens stöd tyngden och horisontella krafter kan försummas. För den idealiserade raketen kan alla krafter försummas.</p>']
      },
      {
        title: 'Station 7–8 · lutning och fall',
        label: 'Mät och motivera',
        body: `<ol start="7"><li>Håll en vagn på 100 g stilla på ett plan som lutar 30°. Dra parallellt med planet med en dynamometer. Rita tyngdkraften lodrätt och dela upp den längs och vinkelrätt mot planet.</li>
          <li>Släpp ett kaffefilter. Studera delen av fallet där hastigheten blivit ungefär konstant. Väg filtret och bestäm luftmotståndet där.</li></ol>
          ${question('Vilken del av tyngdkraften balanserar dynamometern? När under filterfallet är det rimligt att sätta luftmotståndet lika med tyngdkraften?')}`,
        side: slope,
        steps: ['<p>Vid liten friktion balanserar draget mg sin 30° ≈ 0,49 N. Normalkraften balanserar mg cos 30°. För ett filter på 2 g vid konstant hastighet är luftmotståndet cirka 0,020 N uppåt.</p>']
      },
      {
        title: 'Station 9–10 · två stöd',
        label: 'Rita och jämför',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-lab-supports\" viewBox=\"0 0 396 174\" role=\"img\" aria-label=\"Kula i två snören och planka på två symmetriska bockar\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M23 30L169 30\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M43 30L96 108\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M149 30L96 108\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><circle cx=\"96\" cy=\"120\" r=\"13\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"206\" y=\"83\" width=\"172\" height=\"13\" rx=\"3\" fill=\"#e4c69f\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M232 96l-15 39h30z M352 96l-15 39h30z\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"2\"/><text x=\"96\" y=\"155\" text-anchor=\"middle\">9 · Två snören</text><text x=\"292\" y=\"155\" text-anchor=\"middle\">10 · Två bockar</text></g></svg><figcaption>Välj kulan respektive plankan som system. Rita sedan krafterna där de angriper.</figcaption></figure>",
        body: `<ol start="9"><li>Häng en kula i två snören. Rita spännkrafterna längs snörena och addera dem med parallellogram eller polygontåg.</li>
          <li>Lägg en planka på två bockar. Rita tyngdkraften och de två stödens normalkrafter vid kontakterna. Använd en jämn planka med stöden symmetriskt när ni jämför pilarnas längder.</li></ol>
          ${question('Vad måste de två stödens krafter tillsammans balansera i respektive fall? Behöver de två stödens krafter vara lika stora i alla uppställningar?')}`,
        steps: ['<p>Snörkrafternas summa pekar uppåt och är lika stor som tyngdkraften. Stödens normalkrafter summeras till plankans tyngd. Lika stora stödreaktioner kräver den symmetri som vi ordnade här.</p>']
      },
      {
        title: 'Kontrollera modellen med ett flygplan',
        label: 'Fördjupning · uppgift 411',
        body: `<p>De tre krafterna visas i figuren. Rita först de horisontella och vertikala komposanterna av resultanten.</p>
          ${question('Bestäm resultantens storlek och riktning. Rita din triangel innan du använder Pythagoras eller trigonometri.')}`,
        side: plane,
        steps: ['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res,x</mtext></msub><mo>=</mo><mn>50</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kN</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res,y</mtext></msub><mo>=</mo><mn>80</mn><mo>−</mo><mn>100</mn><mo>=</mo><mo>−</mo><mn>20</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kN</mi></mrow></math>. Pythagoras ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msqrt><mrow><msup><mrow><mn>50</mn></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mn>20</mn></mrow><mn>2</mn></msup></mrow></msqrt><mo>≈</mo><mn>54</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kN</mi></mrow></math>. Vinkeln <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">arctan</mi><mo>(</mo><mfrac><mrow><mn>20</mn></mrow><mrow><mn>50</mn></mrow></mfrac><mo>)</mo><mo>≈</mo><mn>22</mn><mo>°</mo></mrow></math> nedåt från horisontalen åt höger.</p>']
      }
    ],
    book: {
      title: 'Redovisa station 1–10',
      exitIntro: 'Svara enskilt. Använd labbfrågorna för att jämföra dina slutsatser med gruppens.',
      goalReferenceLabel: 'Labbfrågor och bokstöd',
      body: '<p>Lämna <strong>station 1–10</strong> med kraftdiagram och motiveringar. Skriv ut avläsningarna med enhet och visa hur ni bestämde minst en kraft med jämvikt.</p><p>Om läraren kör räknestuga i stället, följ <a href="../extra-ovning-newtons-lagar/">extra övning om Newtons första och andra lag</a>.</p>',
      summary: [[2, 'Ange föremål, angreppspunkt, riktning och storlek.'], [3, 'I vila balanserar krafterna varandra. Mät dragkraften med dynamometer.'], [6, 'Addera krafterna på samma föremål till en resultant.']]
    },
    connect
  });
})();
