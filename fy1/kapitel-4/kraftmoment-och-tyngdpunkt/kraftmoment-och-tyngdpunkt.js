(() => {
  'use strict';
  const { question, picture, diagram, decimal, publish } = window.Fy1Force;
  const {inline, quantity, u} = window.Fy1Force;
  const armFigure = diagram({
    id:'moment-demo',title:'Kraft på hävarm. Momentarmen är avståndet vinkelrätt till kraftens riktningslinje.',
    origin:[70,119],height:238,
    backdrop:`<path id="moment-beam" d="M70 119H210" stroke="#69868e" stroke-width="8" stroke-linecap="round"/>
      <path id="force-line" fill="none" stroke="#8ba4ac" stroke-width="2" stroke-dasharray="5 4"/>
      <path id="perpendicular-arm" hidden="hidden" fill="none" stroke="#314b88" stroke-width="3" stroke-dasharray="5 4"/>
      <path id="moment-angle-marker" fill="none" stroke="#314b88" stroke-width="1.8" hidden="hidden"/>
      <text x="58" y="146" fill="#173b48" font-family="system-ui" font-size="16">O</text>`,
    vectors:[{from:[210,119],to:[210,194],label:'F = 10 N',at:[220,197],name:'main'}]
  });
  const model = `<div id="moment-arm" class="panel chapter-model">${armFigure}
    <div class="fields">
      <label>Avstånd från O till dragpunkt
        <select id="moment-distance"><option value="0.3">0,30 m</option><option value="0.6">0,60 m</option></select>
      </label>
      <label>Vinkel mellan stång och kraft
        <select id="moment-angle"><option value="90">90°</option><option value="30">30°</option><option value="0">0°</option></select>
      </label>
    </div>
    <button class="primary" type="button" aria-expanded="false">Visa momentarmen</button>
    <output aria-live="polite"></output>
  </div>`;
  const bag = picture(diagram({
    id:'bag-balance',title:'Påse till vänster om vridpunkten och motvikt till höger',
    origin:[218,96],height:216,
    backdrop:`<path d="M57 96H329 M196 170l22-71 22 71Z" fill="#dbecef" stroke="#69868e" stroke-width="3"/>
      <path d="M63 96V124 M309 96V125" stroke="#69868e" stroke-width="2"/>
      <path d="M47 125h32l8 27q2 12-10 12H49q-11 0-10-12Z" fill="#b9dae3" stroke="#08788b"/>
      <rect x="295" y="125" width="28" height="37" rx="4" fill="#edcebd" stroke="#ad531c"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="113" y="84">0,50 m</text><text x="245" y="84">0,30 m</text>
      <text x="43" y="188">Påse</text><text x="284" y="188">0,80 kg</text><text x="211" y="83">O</text></g>`,
    vectors:[]
  }), 'Balansera en lätt eller tarerad stång så att dess eget moment kan försummas.');
  const wrench = picture(diagram({
    id:'wrench',title:'Hylsnyckel med momentpunkt i vänstra änden och en lodrät kraft i den högra',
    origin:[81,94],height:200,
    backdrop:`<path d="M81 94H288" stroke="#69868e" stroke-width="12" stroke-linecap="round"/>
      <circle cx="81" cy="94" r="20" fill="#dbecef" stroke="#69868e" stroke-width="3"/>
      <path d="M81 60v-13h207v13" stroke="#69868e" stroke-width="2" fill="none"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="68" y="126">O</text><text x="157" y="39">0,45 m</text></g>`,
    vectors:[{from:[288,94],to:[288,166],label:'F',at:[300,159],kind:'opposing'}]
  }), 'Momentarmen är hela nyckelns längd när kraften är vinkelrät.');

  const stability = picture(`<svg viewBox="0 0 396 198" role="img" aria-label="Två likadana lådor står nära varsin kant. Den streckade lodlinjen från lådans mitt går ner över underlaget för A och förbi kanten för B.">
    <g fill="#e1edf0" stroke="#69868e" stroke-width="2">
      <rect x="55" y="61" width="96" height="80" rx="3"/><rect x="245" y="61" width="96" height="80" rx="3"/>
    </g>
    <path d="M30 142h107v25H30z M219 142h64v25h-64z" fill="#dde7eb" stroke="#173b48" stroke-width="2"/>
    <path d="M55 142h82 M245 142h38" stroke="#08788b" stroke-width="4"/>
    <path d="M103 101v53 M293 101v53" stroke="#ad531c" stroke-width="2" stroke-dasharray="4 4"/>
    <circle cx="103" cy="101" r="5" fill="#ad531c"/><circle cx="293" cy="101" r="5" fill="#ad531c"/>
    <g fill="#173b48" font-family="system-ui" font-size="17" text-anchor="middle"><text x="103" y="185">A</text><text x="292" y="185">B</text></g>
  </svg>`, 'Den heldragna korta linjen markerar stödytan. Pricken visar tyngdpunkten.');

  function connect() {
    const panel = document.querySelector('#moment-arm'), distance = panel.querySelector('#moment-distance');
    const angle = panel.querySelector('#moment-angle'), button = panel.querySelector('button');
    const output = panel.querySelector('output'), arrow = panel.querySelector('#moment-demo-main line');
    const label = panel.querySelector('#moment-demo-main').querySelector(window.Fy1Force.labelSelector), guide = panel.querySelector('#force-line');
    const arm = panel.querySelector('#perpendicular-arm');
    const rightAngle = panel.querySelector('#moment-angle-marker');
    let shown = false;

    function update() {
      const r = Number(distance.value), degrees = Number(angle.value), alpha = degrees * Math.PI / 180;
      const sine = Math.sin(alpha), cosine = Math.cos(alpha), startX = 70 + r * 210;
      const tipX = startX + cosine * 75, tipY = 119 + sine * 75;
      const footX = startX - r * 210 * cosine * cosine, footY = 119 - r * 210 * cosine * sine;
      panel.querySelector('#moment-beam').setAttribute('d',`M70 119H${startX}`);
      for (const [k,value] of Object.entries({x1:startX,y1:119,x2:tipX,y2:tipY})) arrow.setAttribute(k,value);
      window.Fy1Force.moveLabel(label,tipX+8,tipY-5);
      guide.setAttribute('d',`M${startX-140*cosine} ${119-140*sine}L${startX+84*cosine} ${119+84*sine}`);
      arm.setAttribute('d',`M70 119L${footX} ${footY}`);
      arm.toggleAttribute('hidden',!shown || degrees === 0);
      const marker = 10;
      rightAngle.setAttribute('d',`M${footX-sine*marker} ${footY+cosine*marker}l${cosine*marker} ${sine*marker}l${sine*marker} ${-cosine*marker}`);
      rightAngle.toggleAttribute('hidden',!shown || degrees === 0);
      button.textContent = shown ? 'Dölj momentarmen' : 'Visa momentarmen';
      button.setAttribute('aria-expanded',shown);
      output.innerHTML = shown
        ? `Momentarmen är ${inline(quantity(decimal(r*sine),u('m')))}. Momentets belopp är ${inline(quantity(decimal(10*r*sine),u('Nm')))}${degrees ? ' medurs' : ''}.`
        : '';
    }

    for (const select of [distance,angle]) select.addEventListener('change',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    panel.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;distance.value='0.3';angle.value='90';update();});
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Kraftmoment och tyngdpunkt',
    goals:[
      {
        text:'Rita momentarmen och beräkna kraftmomentets storlek och vridriktning.',
        exercises:'476–478 och 484.',
        check:'En kraft på 10 N verkar vinkelrätt mot en stång, 0,40 m från momentpunkten. Hur stort blir momentet?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mi>F</mi><mo>·</mo><mi>l</mi><mo>=</mo><mn>10</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>·</mo><mn>0,40</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>4,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">Nm</mi></mrow></math>. Använd bilden för att avgöra medurs eller moturs.</p>'
      },
      {
        text:'Använda kraft- och momentjämvikt för att bestämma massa, kraft eller avstånd.',
        exercises:'479–480, 482–483 och 486–487.',
        check:'Till vänster sitter 3,0 kg på avståndet 0,40 m. Hur långt till höger om stödet ska 2,0 kg sitta för balans?',
        answer:'<p>Likställ momenten: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3,0</mn><mi>g</mi><mo>·</mo><mn>0,40</mn><mo>=</mo><mn>2,0</mn><mi>g</mi><mo>·</mo><mi>l</mi></mrow></math>. Då blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>l</mi><mo>=</mo><mn>0,60</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></math>.</p>'
      },
      {
        text:'Använda stödytan och tyngdpunktens lodlinje för att avgöra om ett föremål välter.',
        exercises:'481 och 485.',
        check:'Var går lodlinjen genom tyngdpunkten i det gränsläge där en låda precis kan tippa?',
        answer:'<p>Lodlinjen går genom den stödjande kanten som lådan tippar kring.</p>'
      }
    ],
    start:{
      title:'Hur kan vi väga en påse utan våg?',
      body:question('Se uppställningen. Påsen hänger längre från stödet än motvikten. Förutsäg om påsen har större eller mindre massa än 0,80 kg när stången balanserar.'),
      side:bag
    },
    activity:[
      {
        title:'Rita momentarmen',
        label:'Förutsäg och pröva',
        body:`<p>Momentarmen l går vinkelrätt från O till kraftens riktningslinje. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mi>F</mi><mo>·</mo><mi>l</mi></mrow></math>.</p>
          ${question('Jämför 0,30 m och 0,60 m vid 90°. Förutsäg sedan vad som händer vid 30° och 0°. Markera det kortaste avståndet innan du visar modellen.')}`,
        side:model
      },
      {
        title:'Två sätt att räkna samma moment',
        label:'Motivera sambandet',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-moment-methods\" viewBox=\"0 0 396 156\" role=\"img\" aria-label=\"Samma kraft på två ritningar av en stång, med vinkelrät momentarm respektive kraftkomposant\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"99\" y=\"19\" text-anchor=\"middle\">Momentarm</text><text x=\"298\" y=\"19\" text-anchor=\"middle\">Komposant</text><path d=\"M24 94H152 M222 94H350\" stroke=\"#173b48\" stroke-width=\"5\"/><circle cx=\"24\" cy=\"94\" r=\"4\"/><circle cx=\"222\" cy=\"94\" r=\"4\"/><path d=\"M152 94l32 32-9-3m9 3-3-9 M350 94l32 32-9-3m9 3-3-9\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\"/><path d=\"M78 20l112 112\" stroke=\"#69868e\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><path d=\"M24 94L88 30 M81 37l7 7 7-7\" stroke=\"#314b88\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M350 94v32l-5-8m5 8 5-8\" stroke=\"#ad531c\" stroke-width=\"3\" fill=\"none\"/><path d=\"M350 126h32\" stroke=\"#69868e\" stroke-dasharray=\"4 4\"/><text x=\"49\" y=\"54\">l</text><text x=\"95\" y=\"86\">r</text><text x=\"287\" y=\"86\">r</text><text x=\"165\" y=\"112\">F</text><text x=\"373\" y=\"112\">F</text><text x=\"350\" y=\"147\" text-anchor=\"end\" font-size=\"13\">F sin α</text><text x=\"23\" y=\"115\">O</text><text x=\"221\" y=\"115\">O</text><path d=\"M152 94h32 M350 94h32\" stroke=\"#69868e\" stroke-dasharray=\"3 3\" fill=\"none\"/><path d=\"M176 94A24 24 0 0 1 168.97 110.97 M374 94A24 24 0 0 1 366.97 110.97\" stroke=\"#173b48\" stroke-width=\"1.5\" fill=\"none\"/><text x=\"155\" y=\"80\">45°</text><text x=\"353\" y=\"80\">45°</text></g></svg><figcaption>Samma kraft och 45° i båda figurerna. Till vänster används kortaste avståndet till kraftlinjen, till höger den vinkelräta komposanten.</figcaption></figure>",
        body:`<p>Avståndet från O till dragpunkten är r. När kraften bildar vinkeln α med stången ger geometrin <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>l</mi><mo>=</mo><mi>r</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math>. Du kan också ta komposanten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> vinkelrätt mot stången och använda r som hävarm.</p>
          ${question('Visa varför båda metoderna ger samma moment. När går kraftens riktningslinje genom O och vilket moment blir det?')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mi>F</mi><mo>·</mo><mi>l</mi><mo>=</mo><mi>F</mi><mo>(</mo><mi>r</mi><mi mathvariant="normal">sin</mi><mi>α</mi><mo>)</mo></mrow></math>. Med komposantmetoden blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mo>(</mo><mi>F</mi><mi mathvariant="normal">sin</mi><mi>α</mi><mo>)</mo><mi>r</mi></mrow></math>. Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>α</mi><mo>=</mo><mn>0</mn><mo>°</mo></mrow></math> går kraftens linje genom O och momentet blir noll.</p>']
      },
      {
        title:'Balansera stången och väg påsen',
        label:'Lärardemo och EPA',
        body:`<p>Häng påsen och motvikten enligt figuren. Fyll påsen tills stången balanserar.</p>
          <p>I jämvikt är ΣF = 0 och ΣM = 0. Stödets momentarm kring O är noll.</p>
          ${question('Räkna ut påsens massa själv. Jämför i par. Kontrollväg sedan påsen och jämför med klassens förutsägelser.')}`,
        side:bag,
        steps:['<p>Påsens tyngd ger moment åt ena hållet och motvikten åt det andra.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>·</mo><mn>0,50</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi><mo>=</mo><mn>0,80</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mi>g</mi><mo>·</mo><mn>0,30</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></math>.</p><p>Förkorta g. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><mn>0,80</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>0,30</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow><mrow><mn>0,50</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>0,48</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>.</p>']
      },
      {
        title:'Vilken kraft behövs på hylsnyckeln?',
        label:'Genomarbetat originalexempel · uppgift 476',
        body:`<p>Momentet ska vara <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>110</mn><mspace width=".24em"></mspace><mi mathvariant="normal">Nm</mi></mrow></math>. Hylsnyckeln är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>45</mn><mspace width=".24em"></mspace><mi mathvariant="normal">cm</mi></mrow></math> lång och kraften verkar vinkelrätt mot nyckeln längst ut. Rita momentpunkt, linje och hävarm innan du räknar.</p>
          ${question('Beräkna kraften. Behövs större eller mindre kraft om vinkeln mellan kraft och nyckel är mindre?')}`,
        side:wrench,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>l</mi><mo>=</mo><mn>45</mn><mspace width=".24em"></mspace><mi mathvariant="normal">cm</mi><mo>=</mo><mn>0,45</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mi>F</mi><mo>·</mo><mi>l</mi></mrow></math> ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>M</mi></mrow><mrow><mi>l</mi></mrow></mfrac></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mn>110</mn><mspace width=".24em"></mspace><mi mathvariant="normal">Nm</mi></mrow><mrow><mn>0,45</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></mfrac><mo>≈</mo><mn>244</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>, alltså cirka <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>240</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> med två värdesiffror.</p><p>Vid snedare drag blir det vinkelräta avståndet mindre. Samma vridmoment kräver då en större kraft.</p>']
      },
      {
        title:'Var ligger tyngdpunkten?',
        label:'Pröva och förklara',
        body:`<p>I kraftfiguren utgår tyngdkraften från tyngdpunkten.</p>
          ${question('Vilken låda börjar tippa? Rita vridpunkten vid kanten. Häng sedan en ojämn kartongbit i två olika punkter och markera lodlinjerna. Var ligger tyngdpunkten?')}`,
        side:stability,
        steps:['<p>Låda B välter åt höger eftersom lodlinjen ligger utanför stödytan. För kartongbiten är tyngdpunkten där de två lodlinjerna skär varandra.</p>']
      }
    ],
    book:{
      exercisePages:'s. 146–147',
      body:'<p>Läs s. 136–147 och gör <strong>alla uppgifter 476–487</strong> på s. 146–147. Markera 476 om du gjort den under lektionen. Börja med momentpunkten och rita kraftens riktningslinje, momentarm och vridriktning. Gör klart resten hemma.</p><p>För repetition, se <a href="https://youtu.be/vu6ZyfFA1wc">Jämvikt och kraftmoment</a>.</p>',
      summary:[[2,'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>M</mi><mo>=</mo><mi>F</mi><mo>·</mo><mi>l</mi></mrow></math>. Momentarmen är vinkelrät mot kraftens riktningslinje.'],[4,'I jämvikt är summan av krafterna och summan av momenten noll.'],[6,'Föremålet tippar när tyngdpunktens lodlinje hamnar utanför stödytan.']]
    },
    connect
  });
})();
