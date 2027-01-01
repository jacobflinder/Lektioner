(() => {
  'use strict';

  const { n, v, o, u, f, quantity: q, eq, mul, question, table, publish } = window.Fy1Chapter2;
  const seconds = u('s');
  const speedUnit = u('m') + o('/') + seconds;
  const celsius = o('°') + u('C');
  const goals = [
    {
      text: 'Välja mätverktyg och genomföra mätningar av minst fyra SI-storheter.',
      exercises: '238 tar upp hur noggrant ett mätvärde redovisas. Verktygsval och själva mätningarna tränar du i minilabbet.',
      check: 'Vilka instrument använde ni för längd, tid, massa och temperatur? Motivera ett av era val.',
      answer: '<p>Exempelvis linjal, tidtagarur, våg och termometer. En våg behövs för att bestämma massan. Välj ett instrument med lämpligt mätområde och skalsteg för det du mäter.</p>'
    },
    {
      text: 'Redovisa en mätning med storhet, mätetal och enhet.',
      exercises: '238 tar upp avrundning. I 239–241 och 246 behöver du redovisa uppskattade värden med rätt enhet.',
      check: 'Skriv att en mätning av en längd gav 12,4 centimeter. Peka ut storheten, mätetalet och enheten.',
      answer: `${eq(v('s'), q('12,4', u('cm')))}<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math> står här för längden, 12,4 är mätetalet och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">cm</mi></mrow></math> är enheten.</p>`
    },
    {
      text: 'Ställa upp en lösning och kontrollera att svarets enhet och storlek är rimliga.',
      exercises: '242 och 245 tränar enhetsanalys. 239–241, 243–244 och 246 använder modell, uppskattning och rimlighetskontroll.',
      check: 'En person går i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,0</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Skriv givet, sökt och samband. Beräkna sträckan och visa hur enheten blir meter.',
      answer: `<p>Givet är hastigheten och tiden. Sökt är sträckan.</p>
        ${eq(v('s'), mul(v('v'), v('t')))}
        ${eq(v('s'), mul(q('2,0', speedUnit), q(10, seconds)), q(20, u('m')))}
        <p>Sekunderna förkortas bort. Ungefär 2 meter per sekund ger ungefär 20 meter på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>ekunder.</p>`
    }
  ];

  const activity = [
    {
      title: 'Välj verktyg för minst fyra mätningar',
      label: 'Enskilt, par, alla',
      body: `<ol>
        <li><b>Enskilt.</b> Skriv minst fyra mätbara föremål eller händelser. För varje, välj en SI-storhet att mäta och ett instrument. Börja gärna med längd, tid, massa och temperatur.</li>
        <li><b>Par.</b> Jämför och välj en mätning som ni kan upprepa på samma sätt.</li>
        <li><b>Alla.</b> Föreslå vad klassen kan mäta. Motivera vilken enhet och vilket instrument som passar.</li></ol>
        <p>I SI finns också elektrisk ström, substansmängd och ljusstyrka. Deras grundenheter är ampere, mol och candela.</p><p>De tre är svårare att mäta i klassrummet. Välj dem bara om ni har passande instrument.</p>`,
      side: table(['Storhet', 'Grundenhet'], [['Längd', 'meter (m)'], ['Tid', 'sekund (s)'], ['Massa', 'kilogram (kg)'], ['Temperatur', 'kelvin (K)']]) + "<div id=\"instrument-choice\" class=\"panel\" style=\"margin:10px 0 0;padding:10px\"><strong>Pröva ditt verktygsval</strong><div style=\"display:flex;flex-wrap:wrap;gap:6px;margin:6px 0\"><label>Storhet <select id=\"instrument-quantity\"><option value=\"length\">Längd</option><option value=\"time\">Tid</option><option value=\"mass\">Massa</option><option value=\"temperature\">Temperatur</option></select></label><label>Instrument <select id=\"instrument-tool\"><option value=\"\">Välj</option><option value=\"ruler\">Linjal</option><option value=\"watch\">Tidtagarur</option><option value=\"scale\">Våg</option><option value=\"thermometer\">Termometer</option></select></label></div><button class=\"primary\" type=\"button\" id=\"instrument-check\">Kontrollera</button><output id=\"instrument-result\" style=\"display:block;margin-top:6px\" aria-live=\"polite\"></output></div>",
      steps: ['<p>Jämför exempelvis ett nyckelkort med linjal, tid mellan två valda händelser med tidtagarur, massa på en våg och vattentemperatur med termometer. En termometer kan visa grader Celsius även om SI-grundenheten är kelvin.</p>']
    },
    {
      title: 'Mät minst fyra SI-storheter',
      label: 'Minilabb i grupp',
      body: `<p>Mät minst fyra storheter som ingår i SI. Börja gärna med längd, tid, massa och temperatur. Välj föremål eller händelser och passande instrument. Om ni väljer en annan SI-storhet, kontrollera först att ni har ett passande instrument och skriv vilken enhet och vilket instrument ni använder.</p>
        <p>Ladda ned <a href="https://phyphox.org/">Phyphox</a> till telefonen inför kursens mätningar. För tiden kan ni använda telefonens stoppur eller ett separat tidtagarur. Hämta linjal, våg och termometer.</p>
        <ol>
          <li><b>Längd (exempel).</b> Mät till exempel längden på ett kort. Lägg ena änden vid linjalens nollmarkering.</li>
          <li><b>Tid (exempel).</b> Bestäm i förväg när ni startar och stoppar, exempelvis när ett föremål passerar två markeringar.</li>
          <li><b>Massa (exempel).</b> Nollställ vågen och väg ett valt föremål, till exempel en chipspåse.</li>
          <li><b>Temperatur (exempel).</b> Mät exempelvis vatten i en bägare. Vänta tills termometerns avläsning stabiliseras.</li>
        </ol>
        <p>Anteckna föremål eller händelse, instrument, storhet, mätetal och enhet. Upprepa en mätning och jämför resultaten.</p>`,
      side: "<figure id=\"measurement-instruments\" class=\"panel chapter-figure\" style=\"margin:0;padding:12px\"><svg viewBox=\"0 0 400 295\" role=\"img\" aria-label=\"Fyra exempel på mätuppställningar: kort vid linjal, stoppur, påse på våg och termometer i vatten\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"16\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><rect x=\"18\" y=\"35\" width=\"110\" height=\"45\" rx=\"4\" fill=\"#b7cfd5\" stroke=\"#146b7b\" stroke-width=\"2\"/><rect x=\"18\" y=\"86\" width=\"148\" height=\"24\" fill=\"#f3e1b4\" stroke=\"#173b48\"/><line x1=\"18\" y1=\"86\" x2=\"18\" y2=\"101\" stroke=\"#173b48\"/><line x1=\"28\" y1=\"86\" x2=\"28\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"38\" y1=\"86\" x2=\"38\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"48\" y1=\"86\" x2=\"48\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"58\" y1=\"86\" x2=\"58\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"68\" y1=\"86\" x2=\"68\" y2=\"101\" stroke=\"#173b48\"/><line x1=\"78\" y1=\"86\" x2=\"78\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"88\" y1=\"86\" x2=\"88\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"98\" y1=\"86\" x2=\"98\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"108\" y1=\"86\" x2=\"108\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"118\" y1=\"86\" x2=\"118\" y2=\"101\" stroke=\"#173b48\"/><line x1=\"128\" y1=\"86\" x2=\"128\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"138\" y1=\"86\" x2=\"138\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"148\" y1=\"86\" x2=\"148\" y2=\"94\" stroke=\"#173b48\"/><line x1=\"158\" y1=\"86\" x2=\"158\" y2=\"94\" stroke=\"#173b48\"/><text x=\"93\" y=\"132\" text-anchor=\"middle\">Längd</text></g><g><circle cx=\"300\" cy=\"72\" r=\"45\" fill=\"#fff\" stroke=\"#146b7b\" stroke-width=\"3\"/><rect x=\"291\" y=\"16\" width=\"18\" height=\"12\" rx=\"3\" fill=\"#b7cfd5\" stroke=\"#173b48\"/><path d=\"M300 37v6 M300 101v6 M265 72h6 M329 72h6 M300 72l18 -18\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"300\" cy=\"72\" r=\"3\" fill=\"#173b48\"/><text x=\"300\" y=\"132\" text-anchor=\"middle\">Tid</text></g><g><path d=\"M45 166l14 -9h69l14 9-9 54H54z\" fill=\"#e2bb8a\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"24\" y=\"221\" width=\"144\" height=\"38\" rx=\"8\" fill=\"#b7cfd5\" stroke=\"#146b7b\" stroke-width=\"2\"/><rect x=\"64\" y=\"231\" width=\"64\" height=\"18\" rx=\"3\" fill=\"white\" stroke=\"#173b48\"/><foreignObject x=\"64\" y=\"231\" width=\"64\" height=\"18\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"font:12px system-ui;color:#173b48;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi mathvariant=\"normal\">g</mi></mrow></math></div></foreignObject><text x=\"96\" y=\"281\" text-anchor=\"middle\">Massa</text></g><g><path d=\"M247 178v72h106v-72\" fill=\"#fff\" stroke=\"#146b7b\" stroke-width=\"2\"/><path d=\"M249 205h102v43H249z\" fill=\"#b6dce7\"/><rect x=\"292\" y=\"151\" width=\"15\" height=\"80\" rx=\"7\" fill=\"#fff\" stroke=\"#173b48\" stroke-width=\"2\"/><path d=\"M299.5 188v40\" stroke=\"#a04715\" stroke-width=\"4\"/><circle cx=\"299.5\" cy=\"231\" r=\"8\" fill=\"#a04715\"/><text x=\"300\" y=\"281\" text-anchor=\"middle\">Temperatur</text></g></g></svg><figcaption style=\"margin-top:8px\">Fyra exempel på mätuppställningar. Uppställningarna är schematiska.</figcaption></figure>"
    },
    {
      title: 'Redovisa era mätvärden',
      label: 'Från gruppmätning till förklaring',
      body: `<p>Skriv era fyra resultat på formen <em>storhet = mätetal med enhet</em>. Värdena i tabellen visar hur det kan se ut.</p>
        ${question('Välj en av era egna mätningar. Förklara för en annan grupp vad ni mätte, hur ni mätte och vilken avläsning som var svårast.')}`,
      side: table(['Vad mäts?', 'Exempel på redovisning'], [
        ['Nyckelkortets längd', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mn>8,5</mn><mspace width=".24em"/><mi mathvariant="normal">cm</mi></mrow></math>'], ['Tid för att dricka en kopp kaffe', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi><mo>=</mo><mn>600</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>'],
        ['Chipspåsens massa', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>=</mo><mn>200</mn><mspace width=".24em"/><mi mathvariant="normal">g</mi></mrow></math>'], ['Temperatur', '<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>T</mi><mo>=</mo><mn>7</mn><mspace width=".24em"/><mo>°</mo><mi mathvariant="normal">C</mi></mrow></math>']
      ]),
      steps: ['<p>Kontrollera att alla fyra värden har både storhet, mätetal och enhet. Skriv vad ni gjorde på samma sätt när ni upprepade mätningen och förklara en möjlig orsak om resultaten skiljde sig.</p>']
    },
    {
      title: 'Konsten att lösa en uppgift',
      label: 'Samma arbetsgång i flera uppgifter',
      body: `<ol>
        <li><b>Planera.</b> Rita en enkel figur vid behov. Skriv vad som är givet och vad som söks. Välj samband och eventuella uppskattningar.</li>
        <li><b>Genomför.</b> Gör mätningen eller uträkningen. Skriv sambandet före insättningen. Låt enheterna följa med.</li>
        <li><b>Analysera.</b> Kontrollera svarets enhet, storleksordning och noggrannhet. Ange ett rimligt antal värdesiffror.</li>
        <li><b>Presentera.</b> Visa mellanleden så att någon annan kan följa lösningen. Avsluta med ett svar som besvarar frågan.</li></ol>`
    },
    {
      title: 'Enheten kan avslöja ett fel',
      label: 'Kort gemensam kontroll',
      body: `<p>Vid konstant hastighet ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math> sträckan. Här betecknar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math> sträckan, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi></mrow></math> hastigheten och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math> tiden.</p>
        ${question('En lösning använder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math> och en annan använder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi>v</mi></mrow><mrow><mi>t</mi></mrow></mfrac></mrow></math>. Sätt in bara enheterna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">s</mi></mrow></math>. Vilket uttryck kan ge en sträcka? Motivera.')}`,
      steps: [
        `<p>Multiplikation med tid ger meter. Division med tid ger i stället <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.</p>
         ${eq(mul(speedUnit, seconds), u('m'))}
         ${eq(f(speedUnit, seconds), f(u('m'), mul(seconds, seconds)))}`
      ]
    }
  ];

  function connect(){
    const model=document.querySelector('#instrument-choice');
    const quantity=model.querySelector('#instrument-quantity');
    const tool=model.querySelector('#instrument-tool');
    const output=model.querySelector('output');
    const matches={length:['ruler','Linjal: välj en skala som passar föremålets längd.'],time:['watch','Tidtagarur: bestäm start- och stopphändelser.'],mass:['scale','Våg: nollställ innan du väger.'],temperature:['thermometer','Termometer: vänta på stabil avläsning.']};
    const clear=()=>{output.textContent='';};
    quantity.addEventListener('change',clear);tool.addEventListener('change',clear);
    model.querySelector('button').addEventListener('click',()=>{const [correct,reason]=matches[quantity.value];output.textContent=tool.value===correct?'Rätt. '+reason:tool.value?'Pröva igen. Vilken storhet kan instrumentet mäta?':'Välj först ett instrument.';});
    model.closest('.slide').addEventListener('lesson:reset',()=>{quantity.value='length';tool.value='';clear();});
  }

  publish({
    title: 'Konsten att lösa uppgifter – storheter och enheter',
    goals,
    start: {
      title: 'Vad betyder mätvärdet?',
      body: `<p>Fundera själv innan ni börjar mäta.</p>${question('En grupp skrev bara 8,5 i sitt protokoll. Vad behöver du veta för att kunna använda deras mätvärde?')}`,
      steps: ['<p>Du behöver veta vilken storhet som mättes och vilken enhet som hör till 8,5. För att bedöma resultatet behöver du också veta hur mätningen gjordes.</p>']
    },
    activity,
    connect,
    book: {
      exercisePages: 's. 40',
      body: '<p>Läs s. 36–40. Gör <strong>alla uppgifter 238–246</strong> på s. 40. Använd arbetsgången planera, genomföra, analysera och presentera. Gör klart resten hemma.</p><p>Om du behöver repetera ett tidigare moment, gå tillbaka till en redan gjord uppgift om SI-enheter, densitet eller mätnoggrannhet.</p><p>Inför nästa lektion kan du se <a href="https://youtu.be/XXc--6Td2m4">Rörelse – introduktion</a>. Nästa pass handlar om hastighet, s. 20 och 47–51, med några uppgifter bland 301–318.</p>',
      summary: ['Storheten talar om vad som mäts. Mätetalet och enheten anger tillsammans mätvärdet.', 'Välj instrument efter storhet, mätområde och skalsteg.', 'Visa givet, sökt, samband, mellanled och svar. Kontrollera enheten och rimligheten.']
    }
  });
})();
