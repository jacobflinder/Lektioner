/* 9.1 Standardmodellen: samma gruppuppgifter, partikelsymboler och energiberäkningar. */
(()=>{'use strict';
const frac=(n,d)=>`<mfrac><mn>${n}</mn><mn>${d}</mn></mfrac>`;
const math=(content)=>`<div class="math-block"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mrow>${content}</mrow></math></div>`;
const up=math(`<msub><mi>Q</mi><mi>u</mi></msub><mo>=</mo><mo>+</mo>${frac(2,3)}<mi>e</mi>`);
const down=math(`<msub><mi>Q</mi><mi>d</mi></msub><mo>=</mo><mo>−</mo>${frac(1,3)}<mi>e</mi>`);
const protonCharge=math(`<msub><mi>Q</mi><mi>p</mi></msub><mo>=</mo><mo>(</mo>${frac(2,3)}<mo>+</mo>${frac(2,3)}<mo>−</mo>${frac(1,3)}<mo>)</mo><mi>e</mi><mo>=</mo><mo>+</mo><mi>e</mi>`);
const neutronCharge=math(`<msub><mi>Q</mi><mi>n</mi></msub><mo>=</mo><mo>(</mo>${frac(2,3)}<mo>−</mo>${frac(1,3)}<mo>−</mo>${frac(1,3)}<mo>)</mo><mi>e</mi><mo>=</mo><mn>0</mn>`);
const massEnergy=math(`<mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup>`);
const releasedEnergy=math(`<mi>Δ</mi><mi>E</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mtext>före</mtext></msub><mo>−</mo><msub><mi>m</mi><mtext>efter</mtext></msub><mo>)</mo><msup><mi>c</mi><mn>2</mn></msup>`);

const inlineMath=(c)=>`<math class="particle-symbol" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${c}</mrow></math>`;
const symbolGuide=`<div class="symbol-guide"><h3>Så skrivs några viktiga partiklar</h3>
  <div class="symbol-grid">
  <span><b>Proton</b> ${inlineMath('<mi>p</mi>')}</span>
  <span><b>Neutron</b> ${inlineMath('<mi>n</mi>')}</span>
  <span><b>Elektron</b> ${inlineMath('<msup><mi>e</mi><mo>−</mo></msup>')}</span>
  <span><b>Positron</b> ${inlineMath('<msup><mi>e</mi><mo>+</mo></msup>')}</span>
  <span><b>Elektronneutrino</b> ${inlineMath('<msub><mi>ν</mi><mi>e</mi></msub>')}</span>
  <span><b>Antineutrino</b> ${inlineMath('<mover><msub><mi>ν</mi><mi>e</mi></msub><mo>¯</mo></mover>')}</span>
  <span><b>Lambda</b> ${inlineMath('<msup><mi>Λ</mi><mn>0</mn></msup>')}</span>
  <span><b>Sigma</b> ${inlineMath('<msup><mi>Σ</mi><mn>0</mn></msup>')}</span>
  </div>
  <p class="small-context">Proton, neutron, lambda och sigma är sammansatta hadroner. De övriga fyra exemplen är leptoner eller antileptoner. Andra kvarkar har symbolerna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>c</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>b</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math>. De tre leptonfamiljerna finns på s. 329.</p>
</div>`;
const atomicMassEquivalent=math(`<mn>1</mn><mtext> u</mtext><msup><mi>c</mi><mn>2</mn></msup><mo>=</mo><mn>931,49</mn><mtext> MeV</mtext>`);
const energyCalculationStart=math(`<mi>Δ</mi><mi>E</mi><mo>=</mo><mi>Δ</mi><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup>`);
const energyCalculationNumbers=math(`<mi>Δ</mi><mi>E</mi><mo>=</mo><mn>0,0240</mn><mo>·</mo><mn>931,49</mn><mtext> MeV</mtext>`);
const energyCalculationAnswer=math(`<mi>Δ</mi><mi>E</mi><mo>≈</mo><mn>22,4</mn><mtext> MeV</mtext>`);
const annihilationCalculation=math(`<mi>E</mi><mo>=</mo><mn>1,20</mn><mtext> MeV</mtext><mo>+</mo><mn>1,20</mn><mtext> MeV</mtext><mo>=</mo><mn>2,40</mn><mtext> MeV</mtext>`);
const energyExit=math(`<mi>Δ</mi><mi>E</mi><mo>=</mo><mn>0,0100</mn><mo>·</mo><mn>931,49</mn><mtext> MeV</mtext>`)+math(`<mi>Δ</mi><mi>E</mi><mo>≈</mo><mn>9,31</mn><mtext> MeV</mtext>`);
const diagram=`<div class="particle-box" aria-label="Bygg upp proton eller neutron med tre valenskvarkar">
  <h3>Pröva valenskvarkarna</h3>
  <div class="choices" role="group" aria-label="Välj partikel">
    <button type="button" data-particle="proton" aria-pressed="true">Proton</button>
    <button type="button" data-particle="neutron" aria-pressed="false">Neutron</button>
  </div>
  <svg class="particle-diagram" viewBox="0 0 420 222" role="img" aria-label="Tre valenskvarkar i en partikel, förbundna schematiskt">
    <ellipse cx="210" cy="106" rx="178" ry="96" fill="#e2f2f6" stroke="#a9cfd8" stroke-width="3"/>
    <path d="M150 88 Q205 40 270 88 M150 92 Q138 150 205 170 M268 95 Q280 148 210 170" fill="none" stroke="#d29b58" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 7"/>
    <circle data-quark-fill="0" cx="140" cy="75" r="39" fill="#0a7c93"/><circle data-quark-fill="1" cx="282" cy="75" r="39" fill="#0a7c93"/><circle data-quark-fill="2" cx="210" cy="172" r="39" fill="#b46b42"/>
    <g font-family="system-ui" font-size="34" font-weight="800" text-anchor="middle" fill="white"><foreignObject id="quark-one" x="110" y="45" width="60" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="color:white;font-size:34px;width:60px;height:60px;display:flex;align-items:center;justify-content:center"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi></mrow></math></div></foreignObject><foreignObject id="quark-two" x="252" y="45" width="60" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="color:white;font-size:34px;width:60px;height:60px;display:flex;align-items:center;justify-content:center"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi></mrow></math></div></foreignObject><foreignObject id="quark-three" x="180" y="142" width="60" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="color:white;font-size:34px;width:60px;height:60px;display:flex;align-items:center;justify-content:center"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>d</mi></mrow></math></div></foreignObject></g>
  </svg>
  <div class="particle-result" id="particle-result" aria-live="polite"><strong>Räkna först själv.</strong><p>Välj därefter Proton eller Neutron för att kontrollera din laddningssumma.</p></div>
  <p class="small-context">Färgerna hjälper oss att skilja symbolerna. De visar <em>inte</em> kvarkarnas så kallade färgladdning. Figuren visar valenskvarkar, inte protonens alla växelverkande partiklar.</p>
</div>`;
const table=(rows)=>`<table class="book-table"><thead><tr><th>Uppgift</th><th>Leta efter</th><th>Läs i boken</th></tr></thead><tbody>${rows.map(([num,key,pages])=>`<tr data-exercise="${num}"><td>${num}</td><td>${key}</td><td>Läs: s. ${pages}</td></tr>`).join('')}</tbody></table>`;
const data={
  title:'9.1 Standardmodellen',
  subject:'Fysik nivå 1b',
  chapter:'9.1 · Partikel- och kärnfysik',
  source:'230829 Standardmodellen Na22.pdf + film/transkription; omarbetad för Gy25 och nya boken s. 325–332',
  goals:[
    'Skilja mellan kvarkar, leptoner och sammansatta partiklar samt läsa och skriva vanliga partikelsymboler.',
    'Koppla de fyra växelverkningarna till deras kraftförmedlare och skilja Higgsfältet från krafterna.',
    'Räkna frigjord energi med massa–energi-sambandet och använda boken för att motivera svar om antimateria och Higgs.'
  ],
  pages:[
    {
      title:'Vad finns egentligen i en proton?',label:'Start · 5 minuter',time:'5 min',
      body:`<p class="focus-line">Vi börjar med ett kort klipp om kvarkar.</p>
        <div class="youtube-start-wrap">
          <div class="youtube-start-meta"><b>Quarks Explained in Four Minutes</b><span>Physics Girl · cirka 4 minuter</span></div>
          <div class="youtube-start" id="youtube-start" role="group" aria-label="Inbäddad YouTube-film om kvarkar">
            <button type="button" data-youtube-play class="youtube-start-button" aria-label="Spela filmen om kvarkar här i lektionen"><span class="youtube-play-icon" aria-hidden="true">▶</span><span>Spela klippet här</span></button>
          </div>
          <p class="youtube-start-fallback">Om inbäddningen blockeras: <a href="https://youtu.be/LraNu_78sCw" target="_blank" rel="noopener noreferrer">öppna filmen på YouTube</a>. Filmen laddas först när du trycker på Spela.</p>
        </div>
        <div class="question">Förutsäg: är protonen en odelbar partikel – eller består den av mindre delar? Vad tänker du efter klippet?</div>
        <div class="goal-card"><b>Efter lektionen ska du kunna</b><ol>
          <li>Förklara materia och känna igen vanliga partikelsymboler.</li>
          <li>Koppla fyra växelverkningar till kraftförmedlande partiklar.</li>
          <li>Räkna frigjord energi och använda boken för att motivera svar.</li>
        </ol></div>`,
      teacher:'Bevara originalets inledande kvarkfilm i den inbäddade spelaren som fanns i den publicerade 9.1-versionen. Den stannar vid bildbyte. Vid tidsbrist, visa valda delar. Efter visningen: tyst 20 sek, sedan kort parprat. Frågorna är öppna; facit byggs upp på nästa bilder. Den gamla lektionens fokus på instuderingsfrågor står kvar.',
      source:'1',tag:'Huvudspår'
    },
    {
      title:'Från atommodellen till en partikelmodell',label:'Knyt ihop · 3 minuter',time:'3 min',
      body:`<p>Rutherford och Bohr hjälpte oss att förstå <b>atomen</b>: en kärna med elektroner omkring. En elektron kan exciteras till en högre energinivå och vid återgång sända ut en <b>foton</b>.</p>
        <p>Partikelacceleratorer gav nästa fråga: <b>vad består protoner och neutroner av?</b></p>
        <div class="history"><div><b>1897</b><span>Thomson: elektron</span></div><div><b>1911–1913</b><span>Rutherford, Bohr: atommodeller</span></div><div><b>1960-talet</b><span>Kvarkmodellen utvecklas</span></div><div><b>2012</b><span>Higgsbosonen upptäcks</span></div></div>
        <p class="small-context">Vi går från atommodellen till frågan vad protoner och neutroner består av. Elektronen är däremot en lepton.</p>`,
      side:'',
      teacher:'Använd bilden som en kort övergång från atomen till protonernas och neutronernas uppbyggnad. Den tidigare separata kvarklänken och mindmap-övningen används inte i elevlektionen enligt Jacobs senare beslut. Källa och äldre länkar finns dokumenterade i lärarstödet; inga extra filmklipp krävs.',
      source:'1',tag:'Atommodellen som förkunskap'
    },
    {
      title:'Tre kvarkar ger laddningen',label:'Förklara och räkna · 5 minuter',time:'5 min',
      body:`<p>En <b>uppkvark (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi></mrow></math>)</b> har laddningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>+</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></math> av elementarladdningen. En <b>nerkvark (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>d</mi></mrow></math>)</b> har laddningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow></math>. Det är kvarkarnas laddningar vi summerar.</p>
        ${up}${down}
        <div class="question">Vilken laddning får <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>u</mi><mi>d</mi></mrow></math></b>? Och <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math></b>? Räkna själv innan du byter partikel i figuren.</div>
        <p>Protonen har valenskvarkarna <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>u</mi><mi>d</mi></mrow></math></b>; neutronen har <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math></b>. Dessa är inte fria kvarkar – den starka växelverkan håller samman dem.</p>`,
      side:diagram,
      steps:[`<b>Proton (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>u</mi><mi>d</mi></mrow></math>):</b>${protonCharge}`,`<b>Neutron (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math>):</b>${neutronCharge}`],
      teacher:'Skriv laddningarna i originalordningen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>+</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><mo>+</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><mo>−</mo><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow></math>. Introducera u- och d-laddningarna före summeringen. Transkriptionen verkar vid ett tillfälle säga ”elektron med tre nerkvarkar”. Fysikaliskt korrekt är neutron med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math>; elektron är en lepton och saknar kvarkar. Det korrigeras öppet i lärarstödet.',
      source:'1',tag:'Laddningsräkning från originalet'
    },
    {
      title:'Materiepartiklar – och antimateria',label:'Ordna begreppen · 5 minuter',time:'5 min',
      body:`<div class="defs"><div><h3>Kvarkar</h3><p>Bygger bl.a. upp protoner och neutroner. Tre kvarkar bildar en baryon; en kvark och antikvark kan bilda en meson. Båda är <b>hadroner</b>.</p></div>
        <div><h3>Leptoner</h3><p>Elektronen och neutriner är exempel på elementarpartiklar som <b>inte</b> består av kvarkar.</p></div></div>
        <p>Det finns <b>sex kvarkar</b> och <b>sex leptoner</b>, fördelade på tre familjer. De tolv är fermioner. Många partiklar har en <b>antipartikel</b> med motsatt elektrisk laddning.</p>
        ${symbolGuide}<div class="question">Är en proton en lepton, en kvark eller en hadron? Förklara varför. Vad betyder symbolerna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>e</mi><mo>−</mo></msup></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>e</mi><mo>+</mo></msup></mrow></math>?</div>`,
      steps:['En proton är en <b>hadron</b>, närmare bestämt en baryon. Den består av tre valenskvarkar. En elektron är däremot en lepton.'],
      teacher:'Korrigera originalets otydliga indelning: fundamentala materiepartiklar är kvarkar och leptoner; hadroner är sammansatta av kvarkar. S. 327–329 skiljer dessa tydligt. Läs inte upp alla 12 partikelbenämningar; de söker eleverna själva i uppgift 913.',
      source:'1',tag:'Bok s. 327–329'
    },
    {
      title:'Vad håller ihop partiklarna?',label:'Kraftförmedlare · 4 minuter',time:'4 min',
      body:`<p>Enligt standardmodellen kan växelverkningar beskrivas med <b>kraftförmedlande bosoner</b>. Jämför med krafter ni redan känner.</p>
        <table class="force-table"><thead><tr><th>Växelverkan</th><th>Förmedlare</th><th>Exempel</th></tr></thead><tbody>
        <tr><td>Elektromagnetisk</td><td>Foton (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>γ</mi></mrow></math>)</td><td>Laddade partiklar</td></tr>
        <tr><td>Stark</td><td>Gluoner (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi></mrow></math>)</td><td>Håller ihop kvarkar</td></tr>
        <tr><td>Svag</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>W</mi><mo>+</mo></msup></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>W</mi><mo>−</mo></msup></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>Z</mi><mn>0</mn></msup></mrow></math></td><td>Vissa radioaktiva sönderfall</td></tr>
        <tr><td>Gravitation</td><td>Graviton?</td><td>Inte påvisad; inte del av standardmodellen</td></tr>
        </tbody></table>`,
      quiz:{prompt:'Vilken partikel förmedlar den elektromagnetiska växelverkan?',options:['Gluonen','Fotonen','W-bosonen'],correct:1,why:'Fotonen förmedlar elektromagnetisk växelverkan. Gluoner hör till stark växelverkan och W-bosoner till svag växelverkan.'},
      teacher:'Begränsa till huvuddragen enligt Gy25. Om någon säger ”stark kärnkraft håller ihop kärnan”, knyt an till bokens förklaring på s. 331 och skilj sammanhållningen av kvarkar från kraften mellan protoner/neutroner. Gravitonen är hypotetisk och ingår inte i standardmodellen.',
      source:'1',tag:'Bok s. 330–331'
    },
    {
      title:'Massa, energi, Higgs och antimateria',label:'Två viktiga idéer · 4 minuter',time:'4 min',
      body:`<p><b>Massa och energi hänger ihop</b> enligt Einsteins samband:</p>
        ${massEnergy}
        <p>Om en reaktion minskar den sammanlagda massan kan energi frigöras:</p>
        ${releasedEnergy}
        <p><b>Higgsfältet</b> samverkar med vissa elementarpartiklar och förklarar deras vilomassa. <b>Higgsbosonen (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>H</mi><mn>0</mn></msup></mrow></math>)</b> upptäcktes 2012 vid CERN.</p>
        <p><b>Antimateria:</b> när en partikel möter sin antipartikel kan de annihilera och deras massa omvandlas till energi, till exempel fotoner.</p>`,
      side:`<div class="panel"><h3>Två saker att hålla isär</h3><p><b>Higgsfältet</b> bidrar till elementarpartiklars massa.</p><p><b>Protonens massa</b> kommer till största delen från energin i den starka växelverkan. Det är inte samma sak som att tre kvarkars vilomassor summeras.</p><p class="small-context">Läs s. 325–326, särskilt ”Massa–energi-ekvivalensen”, ”Bindningsenergi” och ”Higgsmekanismen”.</p></div>`,
      teacher:'Originalet använder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mrow></math> samt Higgs som analogi med ett kändisuppbåd. Använd en kort muntlig liknelse om det hjälper, men var tydlig med att Higgs inte ”drar till sig massa” och att kvarkarnas vilomassor inte ensamma förklarar protonens massa. Exemplet före grupparbetet är en princip, inte en ny beräkningsmetod. S. 329 introducerar antipartiklar.',
      source:'1',tag:'Bok s. 325–326, 329'
    },
    {
      title:'Två energiberäkningar',label:'Räkna själv · 5 minuter',time:'5 min',
      body:`<p>Vi använder samma massa–energi-samband som på förra bilden. För partikelmassor i atommassenheten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">u</mi></mrow></math> är omräkningen:</p>
        ${atomicMassEquivalent}
        <p class="small-context">Här betyder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">u</mi></mrow></math> atommassenhet, inte uppkvark.</p>
        <div class="question"><b>1. Masskillnad:</b> I en tänkt reaktion är den sammanlagda massan efteråt <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0240</mn><mspace width=".2em"/><mi mathvariant="normal">u</mi></mrow></math></b> mindre. Hur stor energi frigörs i MeV? Räkna innan du visar lösningen.</div>
        <div class="question"><b>2. Partikel + antipartikel:</b> De har vardera viloenergin <b><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,20</mn><mspace width=".2em"/><mi mathvariant="normal">MeV</mi></mrow></math></b>. Om hela viloenergin omvandlas vid annihilation, hur mycket energi frigörs?</div>
        <p class="small-context">Det här är egna räkneexempel, inte facit till uppgift 903 eller 907. Gör de båda bokuppgifterna självständigt under grupparbetet.</p>`,
      steps:[
        `<b>1. Samband och insättning:</b>${energyCalculationStart}${energyCalculationNumbers}${energyCalculationAnswer}`,
        `<b>2. Summera viloenergierna:</b>${annihilationCalculation}`
      ],
      teacher:'Sambandet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>E</mi><mo>=</mo><mo>(</mo><msub><mi>m</mi><mtext>före</mtext></msub><mo>−</mo><msub><mi>m</mi><mtext>efter</mtext></msub><mo>)</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></math> introducerades på föregående bild. Visa en full beräkningskedja. Första uppgiften är ett tänkt fall med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>m</mi><mo>=</mo><mn>0,0240</mn><mspace width=".2em"/><mi mathvariant="normal">u</mi></mrow></math> (inte bokens 903), andra ett tänkt partikelpar med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,20</mn><mspace width=".2em"/><mi mathvariant="normal">MeV</mi></mrow></math> var (inte bokens 907). Eleverna räknar före varje facit. S. 325 beskriver <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".2em"/><mi mathvariant="normal">u</mi></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>931,49</mn><mspace width=".2em"/><mi mathvariant="normal">MeV</mi></mrow></math>.',
      source:'1',tag:'Bok s. 325; metodtrogen vidareutveckling'
    },
    {
      title:'Grupparbete: alla gör samma uppgifter (1/2)',label:'Boken som referens · cirka 17 minuter',time:'17 min',
      body:`<div class="book-note"><b>Uppgifter 901–914 finns på s. 332.</b> <b>Alla grupper arbetar med samma uppgifter 901–914.</b> Börja med 901 och fortsätt i ordning. Använd sidhänvisningarna som stöd. Diskutera svaren tillsammans, men <b>alla antecknar ett eget svar</b>. Det som inte hinns med görs hemma.</div>
        ${table([
          ['901','Kvarkar och leptoner i atomer','327–329'],
          ['902','Lambdapartikel och laddning','327, 329'],
          ['903','Fotonenergi vid partikelsönderfall','325, 331'],
          ['904','Var kvarkar finns','327'],
          ['905','Varför Pauli föreslog neutrinen','328'],
          ['906','Fyra byggstenar i vanlig materia','328'],
          ['907','Positron och elektron: energi','325, 329']
        ])}
        <p class="small-context">För 903: studera metoden i exempel 9.1 på s. 331 och hämta partikelmassorna ur formelsamlingen vid behov. Lös med egna beräkningsled.</p>`,
      teacher:'Alla grupper arbetar med samtliga uppgifter 901–914, i samma ordning. Uppgifterna finns på s. 332 och varje uppgift har en källsida. Låt grupperna diskutera och kontrollera varandras fysikaliska resonemang. Oavslutade uppgifter färdigställs hemma.',
      source:'1',tag:'Uppgiftssidan s. 332'
    },
    {
      title:'Grupparbete: samma uppgifter för alla (2/2)',label:'Boken som referens · cirka 18 minuter',time:'18 min',
      body:`${table([
        ['908','Väteatomen: vilka partiklar/krafter?','327, 330'],
        ['909','Kraften som håller ihop kärnan','330–331'],
        ['910','Växelverkan som ändrar kvark/lepton','330'],
        ['911','Vad <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>W</mi><mo>−</mo></msup></mrow></math>-bosonen sönderfaller till','330–331'],
        ['912','Varför Higgs behövdes','326, 330'],
        ['913','Sex kvarkar och sex leptoner','329'],
        ['914','Varför neutriner är svåra att detektera','328']
      ])}
      <div class="group-note"><strong>Gemensamt uppdrag för varje grupp:</strong> gör även 908–914. Alla ska kunna förklara sin lösning och visa var stödet finns i boken. Uppgifter som inte hinns med färdigställs hemma.</div>
      <p>Förbered minst en <b>kort förklaring med sidstöd</b> som gruppen kan dela i uppsamlingen. Ni behöver inte memorera hela partikeltabellen, men ni ska kunna läsa och använda symbolerna.</p>`,
      teacher:'Varje grupp löser samma 901–914. Låt alla använda s. 325–331 som referens. Håll korta avstämningar utan facit i förväg. Samma krav för samtliga grupper; resterande uppgifter är hemarbete.',
      source:'1',tag:'Uppgiftssidan s. 332'
    },
    {
      title:'Avslut: förklara och räkna själv',label:'Tre mål · 4 minuter',time:'4 min',
      body:`<p>Stäng boken i två minuter. Skriv själv, jämför kort med gruppen och rätta sedan med hjälp av boken.</p>
      <div class="exit-grid"><div><b>Mål 1 · Materia</b><p>Ange valenskvarkarna i proton och neutron. Vad betyder <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>p</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>n</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>e</mi><mo>−</mo></msup></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msup><mi>e</mi><mo>+</mo></msup></mrow></math>?</p></div><div><b>Mål 2 · Krafter</b><p>Para ihop elektromagnetisk, stark och svag växelverkan med förmedlarpartiklar. Är gravitonen påvisad?</p></div><div><b>Mål 3 · Förståelse</b><p>Om en masskillnad är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0100</mn><mspace width=".2em"/><mi mathvariant="normal">u</mi></mrow></math>, hur många MeV frigörs? Förklara kort vad Higgsfältet gör.</p></div></div>
      <div class="book-note"><b>Repetition efter lektionen:</b> Avsnitt 9.1, s. 325–331. Läs särskilt lärobokens gröna informationsrutor så noggrant som möjligt. Alla uppgifter 901–914 på s. 332 ska göras. Färdigställ dem hemma om ni inte hinner under grupparbetet.</div>`,
      steps:[`<b>Jämför efter eget försök:</b> proton <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>u</mi><mi>d</mi></mrow></math>, neutron <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math>; elektronen är en lepton utan kvarkar. Fotoner hör till elektromagnetisk, gluoner till stark och W/Z-bosoner till svag växelverkan; gravitonen är inte påvisad. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></mrow></math> anger sambandet mellan massa och energi. Higgsfältet förklarar vilomassa för flera elementarpartiklar. En partikel och dess antipartikel kan annihilera. <b>Masskillnad <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,0100</mn><mspace width=".2em"/><mi mathvariant="normal">u</mi></mrow></math>:</b>${energyExit}`],
      teacher:'Tre individuella svar motsvarar startmålen. Fånga upp om elever blandar ihop lepton/hadron, gluon/foton eller Higgs och protonens totala massa. Enbart gruppsvar räcker inte som slutkontroll. Ingen ny läxa har lagts till utan lärarbeslut.',
      source:'1',tag:'Mål följdes upp'
    }
  ]
};
document.getElementById('lesson-data').textContent=JSON.stringify(data);
document.addEventListener('DOMContentLoaded',()=>{
  const root=document.querySelector('.particle-box');if(!root)return;
  const label=document.getElementById('particle-result');
  const quarks=['quark-one','quark-two','quark-three'].map(id=>document.getElementById(id));
  const render=(proton,reveal)=>{
    root.querySelectorAll('button[data-particle]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.particle==='proton')===proton)));
    (proton?['u','u','d']:['u','d','d']).forEach((q,i)=>{quarks[i].querySelector('mi').textContent=q;root.querySelector('[data-quark-fill="'+i+'"]').setAttribute('fill',q==='u'?'#0a7c93':'#b46b42');});
    label.innerHTML=!reveal?'<strong>Räkna först själv.</strong><p>Välj därefter Proton eller Neutron för att kontrollera din laddningssumma.</p>':proton?'<strong>Proton: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>u</mi><mi>d</mi></mrow></math></strong>'+protonCharge:'<strong>Neutron: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>u</mi><mi>d</mi><mi>d</mi></mrow></math></strong>'+neutronCharge;
  };
  root.querySelectorAll('button[data-particle]').forEach(button=>button.addEventListener('click',()=>render(button.dataset.particle==='proton',true)));
  root.closest('.slide').addEventListener('lesson:reset',()=>render(true,false));
});
})();
