(() => {
  'use strict';
  const { question, picture, diagram, table, publish, decimal, n, u, v, o, f, sub, eq, math } = window.Fy1Force;
  const inline = window.Fy1Force.inline, qty = value => n(value) + '<mspace width=".24em"></mspace>' + u('N');
  const F = v('F'), friction = sub(F,'fr'), normal = sub(F,'N'), pull = sub(F,'d'), weight = sub(F,'g');
  const pullX = sub(F,'d,x'), pullY = sub(F,'d,y'), net = sub(F,'res');
  const a = v('α'), mu = v('μ'), plus = o('+'), minus = o('−');
  const cosine = pull + u('cos') + a, sine = pull + u('sin') + a;
  const frontGraph = picture(diagram({
    id:'sled-forces',title:'Krafter på en pulka som dras snett uppåt med konstant hastighet',
    origin:[186,109],height:224,
    backdrop:`<path d="M37 145H359 M107 132Q154 153 240 136L265 123" fill="none" stroke="#69868e" stroke-width="3"/>`,
    vectors:[
      {to:[186,193],label:'Tyngdkraft',at:[195,198],kind:'opposing'},
      {from:[186,143],to:[186,67],label:'Normalkraft',at:[83,69]},
      {from:[250,131],to:[297,92],label:'Dragkraft',at:[286,84]},
      {from:[173,142],to:[115,142],label:'Friktion',at:[111,163],kind:'opposing'}
    ]
  }), 'Färg, pilar och namn skiljer krafterna åt. Pilarna visar riktning schematiskt.');
  const components = `<div id="sled-angle" class="panel chapter-model">
    ${diagram({
      id:'sled-triangle',title:'Dragkraften och dess komposanter längs x- och y-axeln',
      origin:[65,179],height:217,
      backdrop:'<path d="M65 179H373 M65 179V28" fill="none" stroke="#69868e" stroke-width="1.5"/><text x="379" y="185" fill="#173b48" font-family="system-ui" font-size="16">x</text><text x="53" y="27" fill="#173b48" font-family="system-ui" font-size="16">y</text>',
      vectors:[
        {to:[199,67],label:'2 N',at:[125,98],name:'main'},
        {to:[199,179],label:'Fₓ',at:[118,202],name:'x',hidden:true,kind:'resultant'},
        {from:[199,179],to:[199,67],label:'Fᵧ',at:[210,115],name:'y',hidden:true,kind:'opposing'}
      ]
    })}
    <label for="sled-pull-angle">Vinkel över marken <span id="sled-pull-label"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>40</mn><mo>°</mo></mrow></math></span></label>
    <input id="sled-pull-angle" type="range" min="0" max="60" step="10" value="40">
    <button class="primary" type="button" aria-expanded="false">Visa komposanterna</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const model = document.querySelector('#sled-angle'), range = model.querySelector('input');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const pullArrow = model.querySelector('#sled-triangle-main');
    const xArrow = model.querySelector('#sled-triangle-x'), yArrow = model.querySelector('#sled-triangle-y');
    let shown = false;

    function update() {
      const degrees = Number(range.value), theta = degrees * Math.PI / 180;
      const xForce = 2 * Math.cos(theta), yForce = 2 * Math.sin(theta);
      const xEnd = 65 + 84 * xForce, yEnd = 179 - 84 * yForce;
      const set = (group, coordinates) => {
        for (const [name,val] of Object.entries(coordinates)) group.querySelector('line').setAttribute(name,val);
      };

      set(pullArrow,{x2:xEnd,y2:yEnd});
      set(xArrow,{x2:xEnd});
      set(yArrow,{x1:xEnd,x2:xEnd,y2:yEnd});
      pullArrow.querySelector('text').setAttribute('x', 46 + 42 * xForce);
      pullArrow.querySelector('text').setAttribute('y', 161 - 42 * yForce);
      yArrow.querySelector('text').setAttribute('x', xEnd + 11);
      yArrow.querySelector('text').setAttribute('y', 181 - 42 * yForce);
      xArrow.toggleAttribute('hidden', !shown);
      yArrow.toggleAttribute('hidden', !shown || degrees === 0);
      model.querySelector('#sled-pull-label').innerHTML = `<math display="inline"><mn>${degrees}</mn><mo>°</mo></math>`;
      range.setAttribute('aria-valuetext', degrees + ' grader');
      button.setAttribute('aria-expanded', shown);
      button.textContent = shown ? 'Dölj komposanterna' : 'Visa komposanterna';
      output.innerHTML = shown
        ? `Horisontellt ${inline(qty(decimal(xForce)))}. Uppåt ${inline(qty(decimal(yForce)))}. Normalkraften blir ${inline(qty(decimal(1.5 * 9.82 - yForce)))} om pulkan ligger kvar på marken.`
        : '';
    }
    range.addEventListener('input', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; range.value = '40'; update(); });
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Friktion',
    goals:[
      {
        text:'Förklara friktionens riktning och skilja mellan vilofriktion och glidfriktion.',
        exercises:'460 c, 462 och 465.',
        check:'En låda står stilla när du ökar en horisontell skjutkraft från 10 N till 15 N. Hur ändras vilofriktionen?',
        answer:'<p>Den motriktade vilofriktionen ökar från 10 N till 15 N så länge lådan fortfarande står stilla.</p>'
      },
      {
        text:'Bestämma glidfriktionskraften eller friktionstalet med normalkraften.',
        exercises:'460–464.',
        check:'En kropp glider med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub><mo>=</mo><mn>100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi><mo>=</mo><mn>0,25</mn></mrow></math>. Hur stor är glidfriktionen?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>μ</mi><msub><mi>F</mi><mtext>N</mtext></msub><mo>=</mo><mn>0,25</mn><mo>·</mo><mn>100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>=</mo><mn>25</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>, riktad mot glidningen.</p>'
      },
      {
        text:'Dela upp ett snett drag i komposanter och använda Newtons lagar i båda riktningarna.',
        exercises:'Originalets sneda pulkaexempel. Tillämpa metoden med kraftbalans i 460, 462 och 464.',
        check:'Vad händer med normalkraften om du drar snett uppåt i stället för horisontellt, medan pulkan stannar på marken?',
        answer:'<p>Den uppåtriktade komposanten av dragkraften tar över en del av stödet. Normalkraften minskar.</p>'
      }
    ],
    start:{
      title:'Vilken kraft bromsar pulkan?',
      side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-sled-start\" viewBox=\"0 0 396 134\" role=\"img\" aria-label=\"Pulka på snö med två alternativ för snörets riktning\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 114L372 114\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M85 95h112l18-12 M70 105q78 12 151 0l17-14\" fill=\"none\" stroke=\"#173b48\" stroke-width=\"3\"/><rect x=\"98\" y=\"61\" width=\"83\" height=\"35\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M215 83L355 83\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\" /><path d=\"M215 83L329 20\" stroke=\"#ad531c\" stroke-width=\"3\" fill=\"none\" stroke-dasharray=\"6 4\"/><text x=\"275\" y=\"103\" text-anchor=\"middle\" font-size=\"13\">Horisontellt</text><text x=\"282\" y=\"31\" text-anchor=\"middle\" font-size=\"13\">Snett uppåt</text></g></svg><figcaption>Två alternativa drag, inte två samtidiga krafter. Rita de fyra krafterna för varje fall.</figcaption></figure>",
        body:question('En pulka glider framåt på plan snö. Rita krafterna först med ett horisontellt snöre och sedan med ett snett uppåtriktat snöre. Vilken pil behöver ändra längd?')
    },
    activity:[
      {
        title:'Friktion före och under glidning',
        label:'Förutsäg och förklara',
        body:`<p>Friktion motverkar att två ytor glider i förhållande till varandra. Vilofriktionen anpassar sig upp till ett maxvärde. För glidning använder vi <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>μ</mi><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi></mrow></math> är enhetslöst och beror på bland annat material och ytförhållanden.</p>
          ${table(['Materialpar','Exempel på μ'],[['Is mot is','0,03'],['Skida mot snö','0,05'],['Trä mot trä','0,3'],['Gummi mot betong','0,8']])}
          ${question('Rangordna glidfriktionen vid samma normalkraft. Förklara varför det kan krävas större kraft för att sätta en bokhylla i rörelse än för att hålla den i jämn rörelse.')}`,
        steps:['<p>Större μ ger större glidfriktion när normalkraften är densamma. Vilofriktionens maxvärde är ofta större än glidfriktionen. Värdena i tabellen är ungefärliga och kan bero på till exempel temperatur och fukt.</p>']
      },
      {
        title:'Följ upp friktionen i Socrative',
        label:'Förklara i par',
        body:`<p>Följ upp <strong>Fy1 · 404a. Friktion och lutande plan</strong>, <strong>SOC-40123554</strong>. Om du behöver svara, öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren startat aktiviteten i LRJ.</p>
          ${question('Välj en fråga där två i gruppen resonerade olika. Rita vilken väg föremålet skulle glida på ett nästan friktionsfritt underlag. Använd bilden för att motivera friktionens riktning.')}`
      },
      {
        title:'Horisontellt drag med jämn fart',
        label:'Återkalla kraftjämvikten',
        body:`<p>En kälke med massan 6,0 kg dras horisontellt med 12 N och rör sig med konstant hastighet. Underlaget är plant.</p>
          ${question('Bestäm normalkraft och glidfriktion. Vilket antagande gör att dragkraften direkt ger friktionskraftens belopp?')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mo>≈</mo><mn>59</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> i höjdled. I x-led är accelerationen noll, så <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mn>12</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Då är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mtext>fr</mtext></msub></mrow><mrow><msub><mi>F</mi><mtext>N</mtext></msub></mrow></mfrac><mo>≈</mo><mn>0,20</mn></mrow></math>.</p>']
      },
      {
        title:'Pulkan dras snett uppåt',
        label:'Genomarbetat originalexempel',
        body:`<p>Pulkan väger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,5</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>. Dragkraften <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>d</mtext></msub></mrow></math> är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> och verkar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>40</mn><mo>°</mo></mrow></math> över snön. Pulkan glider med konstant hastighet. Välj x horisontellt framåt och y lodrätt uppåt. Rita först de fyra krafterna.</p>
          ${question('Vilken dragkomposant minskar normalkraften? Identifiera närliggande och motstående katet. Varför blir summan av krafterna noll i både x- och y-led?')}`,
        side:frontGraph,
        steps:[`${eq(pullY,sine)}${eq(pullX,cosine)}
          <p>Konstant hastighet längs marken och ingen vertikal rörelse ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>a</mi><mtext>x</mtext></msub><mo>=</mo><msub><mi>a</mi><mtext>y</mtext></msub><mo>=</mo><mn>0</mn></mrow></math>.</p>`]
      },
      {
        title:'Räkna först i y-led, sedan i x-led',
        label:'Fortsättning på exemplet',
        body:`<p>Använd samma pulka. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>d,y</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>d</mtext></msub><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>d,x</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>d</mtext></msub><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math>. Bestäm <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math> först och använd sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>μ</mi><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math>.</p>
          ${question('Lös ut μ innan du sätter in tal. Pröva sedan i figuren hur en annan vinkel skulle påverka uppåtriktad komposant och normalkraft vid samma dragkraft.')}`,
        side:components,
        steps:[
          `${eq(sub(net,'y'), normal + plus + pullY + minus + weight,n(0))}
          ${eq(normal,weight + minus + pullY,weight + minus + sine)}
          ${eq(friction,mu + o('(') + weight + minus + sine + o(')'))}`,
          `${eq(sub(net,'x'),pullX + minus + friction,n(0))}
          ${eq(friction,pullX,cosine)}
          ${eq(cosine,mu + o('(') + weight + minus + sine + o(')'))}`,
          `${eq(mu,f(cosine,weight + minus + sine))}
          <p>Med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>d</mtext></msub><mo>=</mo><mn>2,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>, <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>=</mo><mn>1,5</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>α</mi><mo>=</mo><mn>40</mn><mo>°</mo></mrow></math> blir uttrycket <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>2,0</mn><mi mathvariant="normal">cos</mi><mn>40</mn><mo>°</mo></mrow><mrow><mn>1,5</mn><mo>·</mo><mn>9,82</mn><mo>−</mo><mn>2,0</mn><mi mathvariant="normal">sin</mi><mn>40</mn><mo>°</mo></mrow></mfrac></mrow></math>.</p>
          ${math(mu + o('≈') + n('0,11'))}<p>Avrunda först i sista steget. Täljaren och nämnaren mäts i newton, så μ saknar enhet.</p>`
        ]
      },
      {
        title:'Vilken kraft får lasten att följa med?',
        label:'Elevernas tur',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-truck-load\" viewBox=\"0 0 396 150\" role=\"img\" aria-label=\"Last på ett lastbilsflak som accelererar framåt\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"54\" y=\"78\" width=\"214\" height=\"37\" rx=\"3\" fill=\"#9fbac4\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"50\" width=\"70\" height=\"65\" rx=\"3\" fill=\"#b9dae3\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"31\" width=\"86\" height=\"47\" rx=\"3\" fill=\"#e4c69f\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"95\" cy=\"121\" r=\"13\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"294\" cy=\"121\" r=\"13\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M20 135L375 135\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M252 22L360 22 M353.0574465625788 25.975041102749895L360 22L353.0574465625788 18.024958897250105\" stroke=\"#314b88\" stroke-width=\"3\" fill=\"none\"/><text x=\"252\" y=\"15\" font-size=\"13\">a för flaket</text><text x=\"143\" y=\"60\" text-anchor=\"middle\">Last</text></g></svg><figcaption>Lasten glider ännu inte. Rita kraften på lasten som får den att accelerera tillsammans med flaket.</figcaption></figure>",
        body:`<p>En last ligger på ett flak som accelererar framåt. Lasten glider ännu inte. Friktionen mellan flak och last behövs för att lasten ska accelerera tillsammans med flaket.</p>
          ${question('Åt vilket håll verkar friktionen på lasten? Vad händer vid gränsen där den maximala vilofriktionen inte längre räcker?')}`,
        steps:['<p>Utan friktion skulle flaket röra sig framåt under lasten. Friktionen på lasten verkar därför framåt. Gränsen nås när <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>a</mi></mrow></math> blir lika stort som den maximala vilofriktionen. Därefter börjar lasten glida i förhållande till flaket.</p>']
      }
    ],
    book:{
      exercisePages:'s. 130',
      body:'<p>Läs s. 127–130 och gör <strong>alla uppgifter 460–465</strong> på s. 130. Rita krafterna och välj positiv riktning innan du räknar. Gör klart resten hemma.</p><p>Repetera gärna med <a href="https://youtu.be/RbEoB8k7s2o">Friktion</a>. Nästa pass handlar om lutande plan. Repetera hur en kraft delas upp i två komposanter.</p>',
      summary:[[2,'Glidfriktionen beskrivs med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>μ</mi><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math>.'],[5,'En sned dragkraft delas upp med sinus och cosinus.'],[6,'Beräkna normalkraften i y-led innan den sätts in i friktionsuttrycket.']]
    },
    connect
  });
})();
