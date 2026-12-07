(() => {
  'use strict';
  const { question, diagram, graph, picture, rect, socrative, publish, decimal } = window.Fy1Force;
  const {inline, quantity, u, acceleration} = window.Fy1Force;
  const massValue = value => inline(quantity(value,u('kg')));
  const forceValue = value => inline(quantity(value,u('N')));
  const accelValue = value => inline(quantity(value,acceleration));
  const scene = ({ id, hidden }) => diagram({
    id, title:'Kim och Robin svävar i en rymdstation. Dörren ligger till höger.',
    origin:[-10,-10], height:202,
    backdrop:`<path d="M22 30H376V172H22Z" fill="#eff7f8" stroke="#69868e" stroke-width="2"/>
      ${rect(326, 50, 42, 108, 'rx="3" fill="#d9e8ed" stroke="#69868e"')}
      ${rect(96, 95, 54, 29, 'rx="8" fill="#08788b"')}
      ${rect(237, 95, 54, 29, 'rx="8" fill="#ad531c"')}
      <circle cx="123" cy="82" r="13" fill="#d9e8ed" stroke="#08788b" stroke-width="3"/><circle cx="264" cy="82" r="13" fill="#f3d9c8" stroke="#ad531c" stroke-width="3"/>
      <path d="M144 99l47 6m51-6-47 6" fill="none" stroke="#69868e" stroke-width="5" stroke-linecap="round"/>
      <g font-family="system-ui" font-size="16" text-anchor="middle" fill="#173b48"><text x="123" y="146">Kim</text><text x="264" y="146">Robin</text><text x="348" y="188">Dörr</text></g>`,
    vectors:[
      { from:[123,110], to:[60,110], label:'På Kim', at:[47,92], kind:'opposing', name:'on-kim', hidden },
      { from:[264,110], to:[327,110], label:'På Robin', at:[269,92], name:'on-robin', hidden }
    ]
  });
  const firstScene = picture(scene({ id:'space-start', hidden:true }), 'Kim knuffar Robin mot dörren.');
  const pairModel = `<div class="panel chapter-model" id="pair-model">${scene({ id:'pair', hidden:true })}
    <svg id="pair-accel-svg" viewBox="0 0 396 47" role="img" aria-label="Accelerationerna på Kim och Robin på en separat gemensam skala"><g id="pair-accelerations" hidden font-family="system-ui" font-size="13" fill="#173b48"><text x="48" y="17">a (Kim)</text><text x="270" y="17">a (Robin)</text><path id="pair-kim-a" stroke="#314b88" stroke-width="3" fill="none"/><path id="pair-robin-a" stroke="#314b88" stroke-width="3" fill="none"/></g></svg>
    <label for="pair-mass">Robins massa <span id="pair-mass-label"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>60</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math></span></label>
    <input id="pair-mass" type="range" min="40" max="120" step="20" value="60">
    <button class="primary" type="button" aria-expanded="false">Visa de två krafterna</button>
    <output aria-live="polite"></output>
  </div>`;
  const sensors = picture(`<svg viewBox="0 0 396 160" role="img" aria-label="Två kraftsensorer som drar i varsin ände av en fjäder">
    <path d="M35 88H361" stroke="#69868e" stroke-dasharray="4 4" stroke-width="2"/>
    <rect x="45" y="62" width="104" height="51" rx="6" fill="#b9dce4" stroke="#08788b" stroke-width="2"/>
    <rect x="247" y="62" width="104" height="51" rx="6" fill="#edcebd" stroke="#ad531c" stroke-width="2"/>
    <path d="M149 88h17l5-8 7 16 7-16 7 16 7-16 7 16 7-16 7 16 6-8H247" fill="none" stroke="#173b48" stroke-width="3"/>
    <g fill="#173b48" font-family="system-ui" font-size="17" text-anchor="middle"><text x="97" y="55">Sensor A</text><text x="299" y="55">Sensor B</text></g>
  </svg>`, 'Nollställ de båda sensorerna före dragningen.');
  const forceSamples = [[0,0],[1,0],[2,2],[3,3],[4,2],[5,0],[6,0]];
  const forceTraces = graph({
    id:'force-traces', title:'Schematiska samtidiga mätningar med lika stora och motriktade krafter',
    xMax:6, yMin:-4, yMax:4, xTicks:[0,1,2,3,4,5,6], yTicks:[-4,-2,0,2,4], yLabel:'F (N)',
    path:forceSamples,
    overlay:({poly}) => `<polyline points="${poly(forceSamples.map(([time,force])=>[time,-force]))}" fill="none"
      stroke="#ad531c" stroke-width="3.6" stroke-dasharray="6 4" stroke-linejoin="round"/>`
  });

  function connect() {
    const model = document.querySelector('#pair-model'), range = model.querySelector('input');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const arrows = [model.querySelector('#pair-on-kim'), model.querySelector('#pair-on-robin')];
    let revealed = false;

    function update() {
      const robin = Number(range.value);
      model.querySelector('#pair-mass-label').innerHTML = massValue(robin);
      range.setAttribute('aria-valuetext', robin + ' kilogram');
      for (const arrow of arrows) arrow.toggleAttribute('hidden', !revealed);
      model.querySelector('#pair-accelerations').toggleAttribute('hidden',!revealed);
      const kimTip=123-45, robinTip=264+45*60/robin;
      model.querySelector('#pair-kim-a').setAttribute('d','M123 33H'+kimTip+' m7-4 -7 4 7 4');
      model.querySelector('#pair-robin-a').setAttribute('d','M264 33H'+robinTip+' m-7-4 7 4-7 4');
      button.setAttribute('aria-expanded', revealed);
      button.textContent = revealed ? 'Dölj de två krafterna' : 'Visa de två krafterna';
      output.innerHTML = revealed ? `Båda krafterna är ${forceValue(60)}. Kim accelererar ${accelValue(1)} åt vänster. Robin accelererar ${accelValue(decimal(60 / robin))} åt höger.` : '';
    }

    range.addEventListener('input', () => { revealed = false; update(); });
    button.addEventListener('click', () => { revealed = !revealed; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { revealed = false; range.value = '60'; update(); });
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Newtons tredje lag',
    goals:[
      {
        text:'Identifiera och rita ett kraftpar på två olika föremål.',
        exercises:'426–429 och 432.',
        check:'En hand trycker ned på ett bord. Vilken är motkraften och vilket föremål verkar den på?',
        answer:'<p>Bordet trycker upp på handen. Krafterna har samma storlek och motsatt riktning.</p>'
      },
      {
        text:'Skilja kraftpar från två krafter som balanserar varandra på ett föremål.',
        exercises:'426, 428 och 430.',
        check:'Tyngdkraften och normalkraften på en stillastående bok är lika stora. Vilken är motkraften till bordets normalkraft på boken?',
        answer:'<p>Bokens nedåtriktade kontaktkraft på bordet. Bokens tyngdkraft och normalkraft verkar båda på boken.</p>'
      },
      {
        text:'Förklara hur samverkan kan ge olika rörelse för de två föremålen.',
        exercises:'427 och 429–432.',
        check:'Två personer på rullskridskor knuffar ifrån varandra. Den ena har dubbelt så stor massa. Hur förhåller sig krafterna och accelerationerna?',
        answer:'<p>Krafterna är lika stora och motriktade. Med samma kraftbelopp blir accelerationen hälften så stor för den som har dubbelt så stor massa.</p>'
      }
    ],
    start:{
      title:'Vem åker mot dörren?',
      body:`<p>Kim och Robin svävar i en rymdstation. Kim knuffar Robin mot dörren. Repetera vid behov med <a href="https://youtu.be/31g4O-epSTc">Newtons tredje lag med exempel</a> från planeringen.</p>
        ${question('Rita figuren först. Markera vad som är givet och vad ni söker. Vad händer med Kim när Robin åker åt höger?')}`,
      side:firstScene
    },
    activity:[
      {
        title:'En kraft på var och en',
        label:'Förklaringen',
        body:`<p>När A verkar med en kraft på B verkar B samtidigt med en lika stor och motriktad kraft på A. Krafterna verkar längs samma linje på två olika kroppar.</p>
          <p>Fₖ→ᵣ betyder kraften från Kim på Robin. Fᵣ→ₖ är kraften från Robin på Kim. Kim har massan 60 kg i modellen. Välj Robins massa och använd sedan kraftlagen på var och en.</p>
          ${question('Rita först en pil på var och en. Välj sedan 120 kg för Robin. Förutsäg om det ändrar kraftparet eller accelerationerna när Kim knuffar med 60 N.')}`,
        side:pairModel
      },
      {
        title:'Mät båda krafterna samtidigt',
        label:'Lärardemo och EPA',
        body:`<p>Koppla två kraftsensorer till varsin ände av en lätt fjäder, som i originaldemonstrationen. Nollställ båda och håll sensorerna i samma linje. Visa kraft mot tid för båda i samma diagram. Använd samma positiva rumsriktning så att de motriktade krafterna får motsatta tecken.</p>
          <p>Dra först försiktigt, dra sedan hårdare och släpp tillbaka. I varje läge kan ni jämföra samtidigt avlästa värden.</p>
          ${question('Enskilt: skissa kurvorna. Par: jämför tecken, belopp och när de ändras. Alla: läs av ett tidsögonblick och förklara vad de två värdena betyder.')}`,
        side:sensors,
        steps:[`<div class="chapter-columns"><div><p>När ena sensorn visar ett positivt värde visar den andra ungefär motsvarande negativa värde inom mätosäkerheten. Vänds den gemensamma positiva riktningen byter båda kurvorna tecken.</p><p>Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi><mo>=</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">s</mi></mrow></math> i exemplet läser vi <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>+</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><mn>3</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>.</p></div>
          ${picture(forceTraces.svg,'Schematisk återgivning. Sensor A visas heldragen och sensor B streckad.')}</div>`]
      },
      {
        title:'Vems kraft är det?',
        label:'Rita på två kroppar',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-hand-table\" viewBox=\"0 0 396 166\" role=\"img\" aria-label=\"Hand trycker mot ett bord. Två avgränsade föremål med samma kontaktpunkt.\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"99\" y=\"24\" text-anchor=\"middle\">Handen</text><text x=\"294\" y=\"24\" text-anchor=\"middle\">Bordet</text><path d=\"M62 65v-17q0-12 9-12t9 11v9h47q9 0 9 10v12q0 12-10 12H76q-14 0-14-13Z\" fill=\"#eacbb3\" stroke=\"#173b48\" stroke-width=\"2\"/><path d=\"M29 91H169\" stroke=\"#69868e\" stroke-dasharray=\"5 4\" stroke-width=\"2\"/><rect x=\"223\" y=\"91\" width=\"142\" height=\"13\" fill=\"#dcecf0\" stroke=\"#173b48\"/><path d=\"M246 104v28 M342 104v28\" stroke=\"#173b48\" stroke-width=\"3\"/><circle cx=\"99\" cy=\"91\" r=\"4\" fill=\"#ad531c\"/><circle cx=\"294\" cy=\"91\" r=\"4\" fill=\"#ad531c\"/><text x=\"99\" y=\"151\" text-anchor=\"middle\" font-size=\"13\">Kraft på handen?</text><text x=\"294\" y=\"151\" text-anchor=\"middle\" font-size=\"13\">Kraft på bordet?</text></g></svg><figcaption>Rita en pil i varje figur från kontakten. Ange från vem och på vem.</figcaption></figure>",
        body:`<p>Tryck handen mot bordet. Rita handen och bordet i två separata figurer. Tänk på ordningen figur → givet → sökt → formel → svar när du förklarar.</p>
          ${question('Vilken kropp påverkas av handens kraft? Var ritar du motkraften? Jämför med två krafter som balanserar varandra på en stillastående bok.')}`,
        steps:['<p>Handen trycker ned på bordet. Bordet trycker upp på handen. På boken verkar tyngdkraften och bordets normalkraft, men motkraften till normalkraften är bokens nedåtriktade kontaktkraft på bordet.</p>']
      },
      {
        title:'Vad händer när du tar stöd?',
        label:'Elevernas tur',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-wall-swim\" viewBox=\"0 0 396 166\" role=\"img\" aria-label=\"Simmare och person på rullskridskor vid en vägg\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 86Q35 79 53 86T89 86T125 86T161 86T197 86\" stroke=\"#08788b\" fill=\"none\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"65\" r=\"10\" fill=\"#eacbb3\" stroke=\"#173b48\"/><path d=\"M135 76l-53 13-30-13m62 9-5 24-25 8\" stroke=\"#173b48\" stroke-width=\"5\" fill=\"none\"/><path d=\"M354 28V129\" stroke=\"#173b48\" stroke-width=\"5\"/><circle cx=\"284\" cy=\"53\" r=\"10\" fill=\"#eacbb3\" stroke=\"#173b48\"/><path d=\"M284 64v28l-13 25m13-25 14 25m-14-43 70 4\" stroke=\"#173b48\" stroke-width=\"4\" fill=\"none\"/><path d=\"M257 122h26m10 0h26\" stroke=\"#08788b\" stroke-width=\"6\"/><circle cx=\"262\" cy=\"128\" r=\"3\" fill=\"#173b48\"/><circle cx=\"278\" cy=\"128\" r=\"3\" fill=\"#173b48\"/><circle cx=\"298\" cy=\"128\" r=\"3\" fill=\"#173b48\"/><circle cx=\"314\" cy=\"128\" r=\"3\" fill=\"#173b48\"/><text x=\"99\" y=\"153\" text-anchor=\"middle\">Vatten / simmare</text><text x=\"294\" y=\"153\" text-anchor=\"middle\">Vägg / person</text></g></svg><figcaption>Markera kraftparet. Vilken kraft verkar på den som ska röra sig?</figcaption></figure>",
        body:`<p>Välj ett exempel: en simmare tar ett simtag eller någon som står på rullskridskor knuffar mot en vägg. Tänk dig situationen och rita kraftparet.</p>
          ${question('Beskriv båda krafterna med orden från och på. Vilken kraft ändrar personens rörelse? Förklara för en kamrat med den andra situationen.')}`,
        steps:['<p>Simmaren trycker vatten bakåt och vattnet verkar framåt på simmaren. Personen på rullskridskor trycker på väggen. Väggens kraft på personen är riktad bort från väggen.</p>']
      },
      socrative('402.5 Mer newtons tredje lag','SOC-33682457'),
      {
        title:'Snabbrunda om kraftpar',
        label:'Svara i lag',
        body:`<p>Varje lag skriver en bokstav och en motivering. Byt den som förklarar efter varje fråga. Försök enskilt innan gruppen väljer svar.</p>
          ${question('En sko trycker marken bakåt. Vilken är motkraften? Ta sedan två egna exempel och ställ samma fråga till ett annat lag.')}`,
        quiz:{
          prompt:'Motkraften till skons kraft på marken är ...',
          options:['markens kraft framåt på skon','jordens tyngdkraft på skon','en lika stor kraft bakåt på marken'],
          correct:0,
          why:'Byt plats på den som utövar kraften och den som påverkas. Riktningen byts också.'
        },
        teacher:'Originalet använde Quizlet Live. Länken kunde inte verifieras, så snabbrundan kan köras direkt i lektionen.'
      }
    ],
    book:{
      exercisePages:'s. 108',
      body:'<p>Läs s. 105–108 och gör <strong>alla uppgifter 426–432</strong> på s. 108. Rita figur och ange vem som påverkar vem innan du skriver svaret. Gör klart resten hemma.</p><p>Inför nästa lektion, se <a href="https://youtu.be/lbOyl3CwZhM">Tyngdkraft och normalkraft</a>. När läraren öppnar <strong>Fy1 · 403. Krafter i vardagen</strong> i <a href="https://b.socrative.com/login/student/">Socrative</a>, svara före nästa lektionsstart. Aktivitetskod <strong>SOC-39702713</strong>.</p>',
      summary:[[2,'Kraftpar är lika stora och motriktade och verkar på olika kroppar.'],[3,'I sensordemon jämför vi avläsningar vid samma tidpunkt.'],[4,'Krafter som balanserar varandra på samma föremål är inte ett kraftpar.']]
    },
    connect
  });
})();
