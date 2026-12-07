(() => {
  'use strict';
  const { question, graph, picture, table, publish } = window.Fy1Force;
  const simulation = 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_sv.html';
  const target = graph({
    id:'target-speed', title:'Målgraf där farten först stiger snabbt och sedan planar ut',
    xMax:10,yMax:35,xTicks:[],yTicks:[],yLabel:'v (m/s)',
    path:[[0,0],[0.6,13],[1.3,20],[2.2,25],[3.3,28],[4.4,29.4],[5.5,30],[10,30]]
  });
  const resultGraph = graph({
    id:'lab-friction-graph',title:'Illustrativa v–t-grafer med olika friktionskrafter',
    xMax:10,yMax:36,xTicks:[0,2,4,6,8,10],yTicks:[0,9,18,27,36],yLabel:'v (m/s)',
    overlay:'<polyline id="lab-friction-line" fill="none" stroke="#08788b" stroke-width="4" stroke-linejoin="round" hidden="hidden"/>'
  });
  const model = `<div id="lab-friction" class="panel chapter-model">${resultGraph.svg}
    <label for="lab-friction-choice">Friktionskraft under rörelse</label>
    <select id="lab-friction-choice">
      <option value="same">Oförändrad</option><option value="lower">Mindre</option>
      <option value="higher">Större</option><option value="rising">Ökar under körningen</option>
    </select>
    <button class="primary" type="button" aria-expanded="false">Visa jämförelsegrafen</button>
    <output aria-live="polite"></output>
  </div>`;
  const cases = {
    same:{points:[[0,0],[10,18.75]], message:'Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>75</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> glidfriktion blir nettokraften <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>75</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Grafen har konstant lutning.'},
    lower:{points:[[0,0],[10,31.25]], message:'Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>25</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> glidfriktion är nettokraften större. Grafen är brantare.'},
    higher:{points:[[0,0],[10,6.25]], message:'Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>125</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> glidfriktion är nettokraften mindre. Grafen är flackare, förutsatt att föremålet redan glider.'},
    rising:{points:[[0,0],[2,6.25],[4,10.94],[6,14.06],[8,15.62],[10,15.62]], message:'När glidfriktionen ökar från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>25</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> mot <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>150</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> blir lutningen mindre. När krafterna balanserar blir grafen horisontell.'}
  };

  function connect() {
    const panel = document.querySelector('#lab-friction'), select = panel.querySelector('select');
    const line = panel.querySelector('#lab-friction-line'), button = panel.querySelector('button');
    const output = panel.querySelector('output');
    let shown = false;

    function update() {
      const current = cases[select.value];
      line.setAttribute('points', resultGraph.poly(current.points));
      line.toggleAttribute('hidden', !shown);
      button.textContent = shown ? 'Dölj jämförelsegrafen' : 'Visa jämförelsegrafen';
      button.setAttribute('aria-expanded', shown);
      output.innerHTML = shown ? current.message : '';
    }

    select.addEventListener('change', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    panel.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.value = 'same'; update(); });
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Laboration 13 – PhET',
    goals:[
      {
        text:'Mäta tiden till flera hastigheter och rita en v–t-graf.',
        exercises:'Labbuppgift 1–2. Bokstöd 416.',
        check:'Vilken storhet ska stå på vågräta axeln, och vad visar lutningen?',
        answer:'<p>Tiden står på vågräta axeln. Lutningen visar förändring av hastighet per tid, alltså accelerationen.</p>'
      },
      {
        text:'Bestämma accelerationen från grafens lutning och från Newtons andra lag.',
        exercises:'Labbuppgift 3. Bokstöd 412 och 416.',
        check:'Hur stor acceleration får 40 kg vid en påskjutande kraft på 150 N och en glidfriktion på 50 N?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><mn>150</mn><mo>−</mo><mn>50</mn><mo>=</mo><mn>100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow><mrow><mn>40</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac><mo>=</mo><mn>2,5</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>.</p>'
      },
      {
        text:'Förklara hur friktionen påverkar v–t-grafens lutning.',
        exercises:'Labbuppgift 4 a–c. Bokstöd 460 och 462.',
        check:'Vad behöver hända med friktionen för att en ökande hastighet ska övergå till konstant hastighet vid oförändrat drag?',
        answer:'<p>Friktionen behöver öka tills den är lika stor som dragkraften. Då blir resultant och acceleration noll, och hastigheten förblir konstant.</p>'
      }
    ],
    start:{
      title:'Hur syns en kraft i en v–t-graf?',
      body:question('En person knuffas i simuleringen med samma påskjutande kraft hela tiden. Skissa en v–t-graf för liten friktion och en för större friktion. Motivera vilken som blir brantast.')
    },
    activity:[
      {
        title:'Ställ in PhET',
        label:'Förberedelse i par',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-phet-setup\" viewBox=\"0 0 396 155\" role=\"img\" aria-label=\"Schematisk PhET-uppställning, person på 40 kg och påskjutande kraft 150 N\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 111L372 111\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><rect x=\"158\" y=\"93\" width=\"80\" height=\"13\" rx=\"3\" fill=\"#e1d6b7\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"198\" cy=\"45\" r=\"11\" fill=\"#eacbb3\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M198 56v24m-17-13 17-8 17 8m-17 13-16 13m16-13 16 13\" fill=\"none\" stroke=\"#173b48\" stroke-width=\"4\"/><path d=\"M39 81L151 81 M144.0574465625788 84.9750411027499L151 81L144.0574465625788 77.0249588972501\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\"/><text x=\"39\" y=\"68\" >150 N</text><text x=\"198\" y=\"28\" text-anchor=\"middle\">40 kg</text><text x=\"198\" y=\"143\" text-anchor=\"middle\" font-size=\"13\">Friktionen avläses i PhET</text></g></svg><figcaption>Schematisk uppställning, inte ett skärmklipp. Nettokraften bestäms av era mätningar.</figcaption></figure>",
        body:`<ol><li>Använd dator och öppna <a href="${simulation}">PhET: Kraft och rörelse – Grunder</a>. Välj fliken Acceleration.</li>
          <li>Slå på Krafter, Summan av krafter, Värden, Massor, Fart och Acceleration. Ta bort startlådan från banan. Dra dit flickan och kontrollera att den totala massan är 40 kg. Pausa simuleringen.</li>
          <li>Ställ in den påskjutande kraften på 150 N. Börja med låg men synlig friktion så att flickan verkligen börjar glida. Behåll samma inställning under hela mätserien.</li></ol>
          ${question('Kontrollera med en kort provkörning. Läs av nettokraften när flickan glider. Kommer 150 N eller nettokraften att bestämma accelerationen?')}`
      },
      {
        title:'1 · Mät tider till 5–40 m/s',
        label:'Mät och anteckna',
        body:`<p>En elev startar körningen, den andra tar tid. Starta från vila för varje målhastighet och använd samma massa, kraft och friktionsinställning. Efter en återställning kontrollerar ni att bara flickan är på banan och att kraften är 150 N.</p>
          ${table(['Målhastighet (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>)','Tid (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">s</mi></mrow></math>)'],[5,10,15,20,25,30,35,40].map(speed=>['<math display="inline"><mn>'+speed+'</mn></math>','—']))}
          ${question('Upprepa minst en mätning. Hur stor skillnad får ni mellan era försök? Vid 40 m/s, anteckna tidpunkten när mätaren först når gränsen.')}`
      },
      {
        title:'2–3 · Två vägar till acceleration',
        label:'Rita, beräkna, jämför',
        body:`<p>Sätt tiden på x-axeln och hastigheten på y-axeln. Markera mätpunkterna. Anpassa en linje till punkterna i den del där accelerationen är ungefär konstant.</p>
          <p>Välj två punkter på linjen och beräkna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>. Använd sedan nettokraften under glidningen och beräkna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>150</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>−</mo><msub><mi>F</mi><mtext>fr</mtext></msub></mrow><mrow><mn>40</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math>.</p>
          ${question('Jämför dina två värden på a med enhet. Är skillnaden rimlig med tanke på hur ni mätte tiden? Använd accelerationsmätaren som en tredje kontroll.')}`,
        steps:['<p>En linje som går genom exempelvis (2,0 s; 5,0 m/s) och (6,0 s; 15,0 m/s) har lutningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>15,0</mn><mo>−</mo><mn>5,0</mn></mrow><mrow><mn>6,0</mn><mo>−</mo><mn>2,0</mn></mrow></mfrac><mo>=</mo><mn>2,5</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>. En nettokraft på 100 N ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>100</mn></mrow><mrow><mn>40</mn></mrow></mfrac><mo>=</mo><mn>2,5</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>. Använd era egna mätningar i slutsatsen.</p>']
      },
      {
        title:'4 a–b · Ändra friktionen',
        label:'Förutsäg och pröva',
        body:`<p>Behåll samma massa och 150 N framåt. Minska först friktionen i en körning och öka den i en annan. Jämför glidningen före hastighetsgränsen. Om flickan inte kommer i rörelse, minska friktionen tills hon startar.</p>
          ${question('Förutsäg först vilken linje som blir brantare. Kör i PhET, skissa resultaten och jämför därefter med modellens exempelvärden.')}`,
        side:model
      },
      {
        title:'4 c · Få grafen att plana ut',
        label:'Pröva en modell',
        body:`<p>Utgå från liten friktion. Försök få v–t-grafen att likna målgrafen medan hastigheten är under 40 m/s.</p>
          ${question('Bestäm hur ni behöver ändra friktionsreglaget under körningen. Vilka ska krafterna vara när grafen blir horisontell? Pröva och förklara vad som gick att få fram i PhET.')}`,
        side:picture(target.svg,'Målet är en graf där lutningen avtar till noll och hastigheten sedan är konstant.'),
        steps:['<p>Öka friktionen efter starten i små steg. Då minskar nettokraften och grafen blir mindre brant. När glidfriktionen närmar sig 150 N närmar sig lutningen noll. Om reglaget ger mer än 150 N börjar föremålet sakta ner. Vid 40 m/s kan simuleringens fartgräns ge en avvikelse som har en annan orsak.</p>']
      }
    ],
    book:{
      title:'Lämna in laboration 13',
      exitIntro:'Svara först enskilt. Använd uppgifterna i protokollet för att jämföra dina slutsatser med gruppens.',
      goalReferenceLabel:'Labbuppgifter och bokstöd',
      body:'<p>Redovisa <strong>labbuppgift 1–5</strong>: tidtabell, v–t-graf, båda uträkningarna för acceleration och slutsats. Bifoga svaren på 4 a–c, inklusive hur ni försökte få grafen att plana ut.</p><p>Kontrollera att tider, hastigheter, krafter och accelerationer har rätt enheter.</p>',
      summary:[[3,'Mät tiden från vila till varje målhastighet.'],[4,'Jämför grafens lutning med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mtext>res</mtext></msub></mrow><mrow><mi>m</mi></mrow></mfrac></mrow></math>.'],[6,'En horisontell del i v–t betyder att accelerationen är noll.']]
    },
    connect
  });
})();
