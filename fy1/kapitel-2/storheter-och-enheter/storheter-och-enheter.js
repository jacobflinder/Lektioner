(() => {
  'use strict';

  const { n, v, o, u, f, quantity: q, eq, mul, question, table, publish } = window.Fy1Chapter2;
  const seconds = u('s');
  const speedUnit = f(u('m'), seconds);
  const celsius = o('°') + u('C');
  const goals = [
    {
      text: 'Välja mätverktyg och genomföra mätningar av fyra olika SI-storheter.',
      exercises: '238 tar upp hur noggrant ett mätvärde redovisas. Verktygsval och själva mätningarna tränar du i minilabbet.',
      check: 'Vilka instrument använde ni för längd, tid, massa och temperatur? Motivera ett av era val.',
      answer: '<p>Exempelvis linjal, tidtagarur, våg och termometer. En våg behövs för att bestämma massan. Välj ett instrument med lämpligt mätområde och skalsteg för det du mäter.</p>'
    },
    {
      text: 'Redovisa en mätning med storhet, mätetal och enhet.',
      exercises: '238 tar upp avrundning. I 239–241 och 246 behöver du redovisa uppskattade värden med rätt enhet.',
      check: 'Skriv att en mätning av en längd gav 12,4 centimeter. Peka ut storheten, mätetalet och enheten.',
      answer: `${eq(v('s'), q('12,4', u('cm')))}<p><i>s</i> står här för längden, 12,4 är mätetalet och cm är enheten.</p>`
    },
    {
      text: 'Ställa upp en lösning och kontrollera att svarets enhet och storlek är rimliga.',
      exercises: '242 och 245 tränar enhetsanalys. 239–241, 243–244 och 246 använder modell, uppskattning och rimlighetskontroll.',
      check: 'En person går i 2,0 m/s under 10 s. Skriv givet, sökt och samband. Beräkna sträckan och visa hur enheten blir meter.',
      answer: `<p>Givet är hastigheten och tiden. Sökt är sträckan.</p>
        ${eq(v('s'), mul(v('v'), v('t')))}
        ${eq(v('s'), mul(q('2,0', speedUnit), q(10, seconds)), q(20, u('m')))}
        <p>Sekunderna förkortas bort. Ungefär 2 meter per sekund ger ungefär 20 meter på 10 sekunder.</p>`
    }
  ];

  const activity = [
    {
      title: 'Välj verktyg för fyra mätningar',
      label: 'Enskilt, par, alla',
      body: `<ol>
        <li><b>Enskilt.</b> Skriv ett föremål eller en händelse ni kan mäta för var och en av de fyra storheterna. Välj ett instrument till varje.</li>
        <li><b>Par.</b> Jämför och välj en mätning som ni kan upprepa på samma sätt.</li>
        <li><b>Alla.</b> Föreslå vad klassen kan mäta. Motivera vilken enhet och vilket instrument som passar.</li></ol>
        <p>I SI finns också elektrisk ström, substansmängd och ljusstyrka. Deras grundenheter är ampere, mol och candela.</p>`,
      side: table(['Storhet', 'Grundenhet'], [['Längd', 'meter (m)'], ['Tid', 'sekund (s)'], ['Massa', 'kilogram (kg)'], ['Temperatur', 'kelvin (K)']]),
      steps: ['<p>Jämför exempelvis ett nyckelkort med linjal, tid mellan två valda händelser med tidtagarur, massa på en våg och vattentemperatur med termometer. En termometer kan visa grader Celsius även om SI-grundenheten är kelvin.</p>']
    },
    {
      title: 'Mät fyra storheter',
      label: 'Minilabb i grupp',
      body: `<p>Ladda ned <a href="https://phyphox.org/">Phyphox</a> till telefonen inför kursens mätningar. För tiden kan ni använda telefonens stoppur eller ett separat tidtagarur. Hämta linjal, våg och termometer.</p>
        <ol>
          <li><b>Längd.</b> Mät till exempel längden på ett kort. Lägg ena änden vid linjalens nollmarkering.</li>
          <li><b>Tid.</b> Bestäm i förväg när ni startar och stoppar, exempelvis när ett föremål passerar två markeringar.</li>
          <li><b>Massa.</b> Nollställ vågen och väg ett valt föremål, till exempel en chipspåse.</li>
          <li><b>Temperatur.</b> Mät exempelvis vatten i en bägare. Vänta tills termometerns avläsning stabiliseras.</li>
        </ol>
        <p>Anteckna föremål eller händelse, instrument, storhet, mätetal och enhet. Upprepa en mätning och jämför resultaten.</p>`
    },
    {
      title: 'Redovisa era mätvärden',
      label: 'Från gruppmätning till förklaring',
      body: `<p>Skriv era fyra resultat på formen <em>storhet = mätetal med enhet</em>. Värdena i tabellen visar hur det kan se ut.</p>
        ${question('Välj en av era egna mätningar. Förklara för en annan grupp vad ni mätte, hur ni mätte och vilken avläsning som var svårast.')}`,
      side: table(['Vad mäts?', 'Exempel på redovisning'], [
        ['Nyckelkortets längd', 's = 8,5 cm'], ['Tid för att dricka en kopp kaffe', 't = 600 s'],
        ['Chipspåsens massa', 'm = 200 g'], ['Temperatur', 'T = 7 °C']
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
      body: `<p>Vid konstant hastighet ger <i>s</i> = <i>v</i> · <i>t</i> sträckan. Här betecknar <i>s</i> sträckan, <i>v</i> hastigheten och <i>t</i> tiden.</p>
        ${question('En lösning använder v · t och en annan använder v/t. Sätt in bara enheterna m/s och s. Vilket uttryck kan ge en sträcka? Motivera.')}`,
      steps: [
        `<p>Multiplikation med tid ger meter. Division med tid ger i stället m/s².</p>
         ${eq(mul(speedUnit, seconds), u('m'))}
         ${eq(f(speedUnit, seconds), f(u('m'), mul(seconds, seconds)))}`
      ]
    }
  ];

  publish({
    title: 'Konsten att lösa uppgifter – storheter och enheter',
    goals,
    start: {
      title: 'Vad betyder mätvärdet?',
      body: `<p>Fundera själv innan ni börjar mäta.</p>${question('En grupp skrev bara 8,5 i sitt protokoll. Vad behöver du veta för att kunna använda deras mätvärde?')}`,
      steps: ['<p>Du behöver veta vilken storhet som mättes och vilken enhet som hör till 8,5. För att bedöma resultatet behöver du också veta hur mätningen gjordes.</p>']
    },
    activity,
    book: {
      exercisePages: 's. 40',
      body: '<p>Läs s. 36–40. Gör <strong>alla uppgifter 238–246</strong> på s. 40. Använd arbetsgången planera, genomföra, analysera och presentera. Gör klart resten hemma.</p><p>Om du behöver repetera ett tidigare moment, gå tillbaka till en redan gjord uppgift om SI-enheter, densitet eller mätnoggrannhet.</p><p>Inför nästa lektion kan du se <a href="https://youtu.be/XXc--6Td2m4">Rörelse – introduktion</a>. Nästa pass handlar om hastighet, s. 20 och 47–51, med några uppgifter bland 301–318.</p>',
      summary: ['Storheten talar om vad som mäts. Mätetalet och enheten anger tillsammans mätvärdet.', 'Välj instrument efter storhet, mätområde och skalsteg.', 'Visa givet, sökt, samband, mellanled och svar. Kontrollera enheten och rimligheten.']
    }
  });
})();
