(() => {
  'use strict';
  const { question, graph, picture, diagram, socrative, publish, decimal } = window.Fy1Force;
  const {inline, quantity, u, v, n, o, f} = window.Fy1Force;
  const springGraph = graph({
    id:'hooke-graph',title:'Kraft som funktion av fjäderns förlängning',
    xMax:5,yMax:4,xTicks:[0,1,2,3,4,5],yTicks:[0,1,2,3,4],yLabel:'F (N)',xLabel:'Δl (cm)',
    overlay:({poly}) => `<polyline id="spring-line" points="${poly([[0,0],[4,2]])}" fill="none" stroke="#08788b" stroke-width="4" hidden="hidden"/>
      <circle id="spring-point" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/>`
  });
  const springSvg = springGraph.svg;
  const hooke = `<div id="hooke-model" class="panel chapter-model"><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><div style="flex:3 1 270px;min-width:0">${springSvg}</div><div style="flex:1 1 135px;max-width:180px;margin-inline:auto"><svg id="hooke-physical-spring" viewBox="0 0 200 182" role="img" aria-label="Fjäder med obelastad längd och förlängning på centimeterskala"><g font-family="system-ui" font-size="13" fill="#173b48"><text id="hooke-spring-state" x="100" y="12" font-size="12" text-anchor="middle">Obelastad</text><path d="M27 19H130" stroke="#173b48" stroke-width="3"/><path id="hooke-coil" stroke="#08788b" stroke-width="2.5" fill="none" d="M68 19V70"/><g id="hooke-load-group" hidden><rect x="52" y="70" width="32" height="20" rx="3" fill="#c0d0d5" stroke="#173b48"/></g><path d="M28 70H139" stroke="#69868e" stroke-dasharray="4 3"/><text x="144" y="61">Δl</text><path d="M130 70h10" stroke="#173b48"/><text x="146" y="74">0</text><path d="M130 86h10" stroke="#173b48"/><text x="146" y="90">1</text><path d="M130 102h10" stroke="#173b48"/><text x="146" y="106">2</text><path d="M130 118h10" stroke="#173b48"/><text x="146" y="122">3</text><path d="M130 134h10" stroke="#173b48"/><text x="146" y="138">4</text><text x="142" y="151">cm</text></g></svg></div></div>
    <label for="spring-choice">Fjäder</label>
    <select id="spring-choice"><option value="50">k = 50 N/m</option><option value="100">k = 100 N/m</option></select>
    <label for="hooke-force">Belastning <span id="hooke-force-label"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math></span></label>
    <input id="hooke-force" type="range" min="0" max="2" step="0.5" value="2">
    <button class="primary" type="button" aria-expanded="false">Visa förlängningen</button>
    <output aria-live="polite"></output>
  </div>`;
  const gravity = `<div id="gravity-model" class="panel chapter-model">
    ${diagram({
      id:'grav-bodies',title:'Två sfäriska kroppar och avståndet mellan kropparnas centrum',
      origin:[-10,-10],height:192,
      backdrop:`<circle cx="64" cy="93" r="23" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
        <circle id="grav-right-body" cx="156" cy="93" r="15" fill="#edcebd" stroke="#ad531c" stroke-width="2"/>
        <circle cx="64" cy="93" r="3" fill="#173b48"/><circle id="grav-right-center" cx="156" cy="93" r="3" fill="#173b48"/>
        <line id="grav-distance" x1="64" y1="150" x2="156" y2="150" stroke="#69868e" stroke-width="2" stroke-dasharray="5 4"/>
        <foreignObject id="grav-distance-label" x="85" y="156" width="50" height="28"><div xmlns="http://www.w3.org/1999/xhtml" style="text-align:center;color:#173b48;font:16px system-ui"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject>`,
      vectors:[
        {from:[64,83],to:[172,83],label:'På den vänstra',at:[38,51],name:'left-force',hidden:true},
        {from:[156,103],to:[48,103],label:'På den högra',at:[133,132],name:'right-force',hidden:true,kind:'opposing'}
      ]
    })}
    <label for="gravity-distance">Avstånd mellan centrum</label>
    <select id="gravity-distance"><option value="1">1 m</option><option value="2">2 m</option><option value="3">3 m</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa kraftparet</button>
    <output aria-live="polite"></output>
    <small id="gravity-offset" hidden>Pilarna är förskjutna i höjd så att båda syns. Krafterna verkar längs linjen mellan centrum.</small>
  </div>`;
  const pair = picture(`<svg viewBox="0 0 396 198" role="img" aria-label="Två lika fjädrar, i serie till vänster och parallellt till höger">
    <path d="M66 31h96 M226 31h108 M114 31v10l-12 8 24 8-24 8 24 8-24 8 12 7v9l-12 8 24 8-24 8 24 8-24 8 12 7v13
      M249 31v32l-11 7 22 8-22 8 22 8-22 8 11 8v22 M311 31v32l-11 7 22 8-22 8 22 8-22 8 11 8v22 M249 132h62m-31 0v25"
      fill="none" stroke="#08788b" stroke-width="3"/>
    <rect x="99" y="157" width="30" height="22" rx="3" fill="#ad531c"/>
    <rect x="265" y="157" width="30" height="22" rx="3" fill="#ad531c"/>
    <g fill="#173b48" font-family="system-ui" font-size="17" text-anchor="middle"><text x="114" y="21">Serie</text><text x="280" y="21">Parallell</text></g>
  </svg>`, 'I serie går samma drag genom båda fjädrarna. Parallella fjädrar med gemensamt fäste förlängs lika mycket.');

  function connect() {
    const spring = document.querySelector('#hooke-model'), springChoice = spring.querySelector('select');
    const load = spring.querySelector('input'), springButton = spring.querySelector('button');
    const springOutput = spring.querySelector('output'), point = spring.querySelector('#spring-point');
    const springLine = spring.querySelector('#spring-line');
    let springShown = false;

    function updateSpring() {
      const k = Number(springChoice.value), force = Number(load.value), centimeters = 100 * force / k;
      spring.querySelector('#hooke-force-label').innerHTML = inline(quantity(decimal(force),u('N')));
      load.setAttribute('aria-valuetext', decimal(force) + ' newton');
      const maxExtension = Math.min(5, 400 / k);
      springLine.setAttribute('points', springGraph.poly([[0,0],[maxExtension,k * maxExtension / 100]]));
      point.setAttribute('cx', springGraph.x(centimeters));
      point.setAttribute('cy', springGraph.y(force));
      springLine.toggleAttribute('hidden', !springShown);
      point.toggleAttribute('hidden', !springShown);
      const extension=springShown?centimeters:0, end=70+16*extension;
      spring.querySelector('#hooke-spring-state').textContent=springShown&&force>0?'Belastad':'Obelastad';
      const pts=['M68 19','L68 26'];
      for(let i=1;i<=12;i++)pts.push('L'+(i%2?53:83)+' '+(26+(end-32)*i/13));
      pts.push('L68 '+(end-5),'L68 '+end);
      spring.querySelector('#hooke-coil').setAttribute('d',pts.join(' '));
      const mass=spring.querySelector('#hooke-load-group');
      mass.toggleAttribute('hidden',!springShown||force===0);mass.setAttribute('transform','translate(0 '+(end-70)+')');
      springButton.setAttribute('aria-expanded', springShown);
      springButton.textContent = springShown ? 'Dölj förlängningen' : 'Visa förlängningen';
      springOutput.innerHTML = springShown ? `${inline(v('Δ')+v('l')+o('=')+f(v('F'),v('k'))+o('=')+quantity(decimal(centimeters),u('cm')))}. Fjäderns lutning är ${inline(quantity(k,f(u('N'),u('m'))))}.` : '';
    }

    springChoice.addEventListener('change', () => { springShown = false; updateSpring(); });
    load.addEventListener('input', () => { springShown = false; updateSpring(); });
    springButton.addEventListener('click', () => { springShown = !springShown; updateSpring(); });
    spring.closest('.slide').addEventListener('lesson:reset', () => { springShown = false; springChoice.value = '50'; load.value = '2'; updateSpring(); });
    updateSpring();

    const space = document.querySelector('#gravity-model'), distance = space.querySelector('select');
    const gravityButton = space.querySelector('button'), gravityOutput = space.querySelector('output');
    const left = space.querySelector('#grav-bodies-left-force'), right = space.querySelector('#grav-bodies-right-force');
    let gravityShown = false;

    function updateGravity() {
      const r = Number(distance.value), center = 64 + 92 * r, length = 108 / r ** 2;
      for (const id of ['grav-right-body','grav-right-center']) space.querySelector('#' + id).setAttribute('cx', center);
      space.querySelector('#grav-distance').setAttribute('x2', center);
      const label = space.querySelector('#grav-distance-label');
      label.setAttribute('x', (64 + center) / 2 - 25);
      label.querySelector('div').innerHTML = inline(quantity(r,u('m')));
      left.querySelector('line').setAttribute('x2', 64 + length);
      const rightLine = right.querySelector('line');
      rightLine.setAttribute('x1', center);
      rightLine.setAttribute('x2', center - length);
      right.querySelector('text').setAttribute('x', center - 60);
      left.toggleAttribute('hidden', !gravityShown);
      right.toggleAttribute('hidden', !gravityShown);
      space.querySelector('#gravity-offset').hidden = !gravityShown;
      gravityButton.setAttribute('aria-expanded', gravityShown);
      gravityButton.textContent = gravityShown ? 'Dölj kraftparet' : 'Visa kraftparet';
      gravityOutput.innerHTML = gravityShown
        ? `Krafterna är lika stora och motriktade. Kraften är ${r === 1 ? 'lika stor som' : inline(f(n(1),n(r ** 2))) + ' av'} kraften vid ${inline(quantity(1,u('m')))}.`
        : '';
    }
    distance.addEventListener('change', () => { gravityShown = false; updateGravity(); });
    gravityButton.addEventListener('click', () => { gravityShown = !gravityShown; updateGravity(); });
    space.closest('.slide').addEventListener('lesson:reset', () => { gravityShown = false; distance.value = '1'; updateGravity(); });
    updateGravity();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Diverse krafter – Hookes lag och gravitationslagen',
    goals:[
      {
        text:'Förklara Hookes lag och använda den för att bestämma kraft, förlängning eller fjäderkonstant.',
        exercises:'448–452, 454 och 458.',
        check:'En fjäder förlängs 0,040 m av 2,0 N. Vilken fjäderkonstant har den?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>k</mi><mo>=</mo><mfrac><mrow><mi>F</mi></mrow><mrow><mi>Δ</mi><mi>l</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mfrac><mrow><mn>2,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow><mrow><mn>0,040</mn><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>50</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math>.</p>'
      },
      {
        text:'Använda gravitationslagen och förklara hur kraften beror på massa och avstånd.',
        exercises:'453 och 455–457 samt 459.',
        check:'Vad händer med kraften om båda massorna är oförändrade och avståndet mellan centrum tredubblas?',
        answer:'<p>Kraften blir en niondel så stor, eftersom avståndet står i kvadrat i nämnaren.</p>'
      },
      {
        text:'Koppla modellerna till en mätning av tyngdkraft eller tyngdacceleration.',
        exercises:'448, 451–452, 454–455 och 459.',
        check:'Hur kan du bestämma g vid ytan av en klotformad himlakropp med massa M och radie R?',
        answer:'<p>Sätt <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>m</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>R</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math> och förkorta med föremålets massa m. Då får du <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>R</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.</p>'
      }
    ],
    start:{
      title:'Vilket samband är proportionellt?',
      body:question('Förutsäg vad som händer om du fördubblar kraften som drar i en fjäder. Vad tror du händer om du i stället fördubblar avståndet mellan två kroppar som drar i varandra med gravitation?')
    },
    activity:[
      {
        title:'Mät en fjäder',
        label:'Lärardemo och EPA',
        body:`<p>Häng en fjäder i ett stativ. Mät dess obelastade längd. Häng dit först en vikt, sedan två lika stora vikter. Läs av när fjädern står still och beräkna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>l</mi><mo>=</mo><mi>l</mi><mo>−</mo><msub><mi>l</mi><mtext>0</mtext></msub></mrow></math>. Välj belastningar inom fjäderns elastiska område.</p>
          ${question('Skriv en egen förutsägelse. Jämför i par. Rita sedan en punkt per mätning med förlängning på x-axeln och tyngdkraften mg på y-axeln. Vad säger punkterna om sambandet?')}`,
        steps:['<p>I vila är fjäderkraftens belopp lika stort som viktens tyngdkraft. I det linjära området ger dubbelt så stor belastning ungefär dubbelt så stor förlängning. Testa att fjädern går tillbaka till ursprungslängden efter avlastning.</p>']
      },
      {
        title:'Läs fjäderkonstanten i grafen',
        label:'Förutsäg och pröva',
        body:`<p>Hookes lag för kraftens belopp är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mi>k</mi><mi>Δ</mi><mi>l</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>l</mi></mrow></math> är längdändringen i meter och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>k</mi></mrow></math> är fjäderkonstanten i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>k</mi></mrow></math> är lutningen i grafen <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi></mrow></math> mot <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>l</mi></mrow></math>. Vid samma kraft ger större <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>k</mi></mrow></math> mindre längdändring.</p>
          ${question('Beräkna förlängningen vid 2 N för båda fjädrarna före visning. Vilken fjäder får brantast graf? Hur kan en dynamometer utnyttja sambandet?')}`,
        side:hooke,
        steps:['<p>Fjädern med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>50</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math> förlängs <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>50</mn></mrow></mfrac><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi><mo>=</mo><mn>4</mn><mspace width=".24em"></mspace><mi mathvariant="normal">cm</mi></mrow></math>. Fjädern med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>100</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">m</mi></mrow></mfrac></mrow></math> förlängs <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>100</mn></mrow></mfrac><mspace width=".24em"></mspace><mi mathvariant="normal">m</mi><mo>=</mo><mn>2</mn><mspace width=".24em"></mspace><mi mathvariant="normal">cm</mi></mrow></math>. I dynamometern motsvarar varje längdändring en bestämd kraft. Om två personer drar i varsin ände med 200 N visar dynamometern 200 N.</p>']
      },
      {
        title:'Vad händer när fjädrar kopplas ihop?',
        label:'Fördjupning',
        body:`<p>Två lika fjädrar med fjäderkonstanten k kan hänga i serie eller parallellt. Jämför längdändringen vid samma totala kraft F.</p>
          ${question('I vilket fall måste du lägga ihop de enskilda förlängningarna? I vilket fall adderas krafterna? Motivera vilken koppling som blir styvast.')}`,
        side:pair,
        steps:['<p>I serie drar samma F i varje fjäder. Totalt <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>Δ</mi><mi>l</mi><mo>=</mo><mfrac><mrow><mi>F</mi></mrow><mrow><mi>k</mi></mrow></mfrac><mo>+</mo><mfrac><mrow><mi>F</mi></mrow><mrow><mi>k</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>2</mn><mi>F</mi></mrow><mrow><mi>k</mi></mrow></mfrac></mrow></math>, alltså <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>k</mi><mtext>tot</mtext></msub><mo>=</mo><mfrac><mrow><mi>k</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>. Parallellt har fjädrarna gemensam Δl och krafterna adderas: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mi>k</mi><mi>Δ</mi><mi>l</mi><mo>+</mo><mi>k</mi><mi>Δ</mi><mi>l</mi></mrow></math>, alltså <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>k</mi><mtext>tot</mtext></msub><mo>=</mo><mn>2</mn><mi>k</mi></mrow></math>.</p>']
      },
      {
        title:'Avståndet mellan kropparnas centrum',
        label:'Förutsäg och pröva',
        body:`<p>Två kroppar attraherar varandra. Kraftens belopp är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><msub><mi>m</mi><mtext>1</mtext></msub><msub><mi>m</mi><mtext>2</mtext></msub></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>, där <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>m</mi><mtext>1</mtext></msub></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>m</mi><mtext>2</mtext></msub></mrow></math> är kropparnas massor och r är avståndet mellan deras centrum i modellen. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>G</mi><mo>≈</mo><mn>6,67</mn><mo>·</mo><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>11</mn></mrow></msup><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi><mo>·</mo><msup><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><msup><mrow><mi mathvariant="normal">kg</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.</p>
          ${question('Välj först 2 m och sedan 3 m med samma massor. Förutsäg kraftens storlek relativt kraften vid 1 m. Vilken riktning har kraften på respektive kropp?')}`,
        side:gravity
      },
      {
        title:'Knyt gravitationslagen till g',
        label:'Genomarbetad motivering',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-earth-distance\" viewBox=\"0 0 396 190\" role=\"img\" aria-label=\"Jordens centrum och punkterna A och B på avstånd R respektive 2R\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"98\" cy=\"89\" r=\"56\" fill=\"#c4e0de\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"98\" cy=\"89\" r=\"3\"/><path d=\"M98 89H266\" stroke=\"#173b48\" stroke-dasharray=\"4 4\" fill=\"none\"/><circle cx=\"154\" cy=\"89\" r=\"4\" fill=\"#ad531c\"/><circle cx=\"210\" cy=\"89\" r=\"4\" fill=\"#ad531c\"/><path d=\"M98 140h56m-56-6v12m56-12v12 M98 158h112m-112-6v12m112-12v12\" fill=\"none\" stroke=\"#173b48\" stroke-width=\"1.5\"/><text x=\"126\" y=\"134\" text-anchor=\"middle\">R</text><text x=\"154\" y=\"177\" text-anchor=\"middle\">2R</text><text x=\"156\" y=\"73\">A</text><text x=\"210\" y=\"73\">B</text><text x=\"98\" y=\"23\" text-anchor=\"middle\">Jorden</text></g></svg><figcaption>Avståndet mäts från centrum, inte från markytan. Jämför g i A och B.</figcaption></figure>",
        body:`<p>Nära jordytan använder vi <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>g</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math>. Gravitationslagen ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>m</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>, där M är jordens massa. Vid ytan är r ungefär jordens radie R.</p>
          ${question('Sätt de två uttrycken lika och lös ut g. Jämför en punkt på jordytan med en punkt där avståndet till centrum är dubbelt så stort. Var är fältet starkast?')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>m</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math> ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>. Dubbelt centrumavstånd ger en fjärdedel så stort g. Gravitationsfältet pekar mot jordens centrum och är i ett litet område nära marken ungefär homogent. När Cavendish mätte små gravitationskrafter gav det ett sätt att bestämma jordens massa.</p>']
      },
      {
        ...socrative('403a. Grav.lagen och Hookes lag','SOC-40056378'),
        body:'<p><strong>Fy1 · 403a. Grav.lagen och Hookes lag</strong>, <strong>SOC-40056378</strong>. Öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren har startat aktiviteten i LRJ.</p><p>Tänk först själv. Jämför i gruppen och enas om ett svar per grupp. När två grupper valt olika svar, låt dem jämföra sina motiveringar och pröva om någon vill ändra sig.</p>'
      }
    ],
    book:{
      exercisePages:'s. 126',
      body:'<p>Läs s. 119–126 och gör <strong>alla uppgifter 448–459</strong> på s. 126. Om ni fastnar, skriv först vilket samband som gäller och kontrollera meter, kilogram och centrumavstånd. Gör klart resten hemma.</p><p>Repetera med <a href="https://youtu.be/zHwz-byRgRI">Fysik 1 Fysikaliska modeller</a>. Inför nästa pass, se <a href="https://youtu.be/RbEoB8k7s2o">Friktion</a> och besvara <strong>Fy1 · 404a. Friktion och lutande plan</strong>, <strong>SOC-40123554</strong>, när läraren öppnar aktiviteten.</p>',
      summary:[[3,'Hookes lag <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>F</mi><mo>=</mo><mi>k</mi><mi>Δ</mi><mi>l</mi></mrow></math> gäller i fjäderns linjära område.'],[5,'Gravitationskraften avtar som <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math>.'],[6,'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math> fås genom att sätta två uttryck för samma kraft lika.']]
    },
    connect
  });
})();
