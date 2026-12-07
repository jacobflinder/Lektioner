(() => {
  'use strict';
  const { question, picture, diagram, rect, decimal, publish } = window.Fy1Force;
  const {inline, quantity, u, acceleration: accelerationUnit} = window.Fy1Force;
  const sleds = `<div id="two-sleds" class="panel chapter-model">
    ${diagram({
      id:'sled-pair',title:'Två kälkar på plan mark med en tråd emellan. Den främre dras åt höger.',
      origin:[-10,-10],height:202,
      backdrop:`<path d="M37 145H359 M134 116h75" fill="none" stroke="#69868e" stroke-width="2.5"/>
        ${rect(63,96,72,49,'rx="7" fill="#b9dae3" stroke="#08788b"')}
        ${rect(209,96,72,49,'rx="7" fill="#edcebd" stroke="#ad531c"')}
        <g fill="#173b48" font-family="system-ui" font-size="16"><text x="73" y="126">Bakre</text><text x="216" y="126">Främre</text>
        <text x="68" y="192">3,0 kg</text><text x="219" y="192">2,0 kg</text></g>`,
      vectors:[
        {from:[281,114],to:[345,114],label:'Drag',at:[290,102],name:'pull'},
        {from:[99,145],to:[81,145],label:'6 N',at:[58,163],kind:'opposing',name:'friction-back'},
        {from:[245,145],to:[233,145],label:'4 N',at:[222,163],kind:'opposing',name:'friction-front'},
        {from:[135,109],to:[171,109],label:'Fₛ',at:[144,96],name:'rope-behind',hidden:true,kind:'resultant'},
        {from:[209,123],to:[173,123],label:'Fₛ',at:[184,142],name:'rope-front',hidden:true,kind:'resultant'}
      ]
    })}
    <label for="pair-drag">Yttre dragkraft på främre kälken</label>
    <select id="pair-drag"><option value="16">16 N</option><option value="20">20 N</option><option value="24">24 N</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa accelerationen och snörkraften</button>
    <output aria-live="polite"></output>
  </div>`;
  const emptySleds = picture(`<svg viewBox="0 0 396 140" role="img" aria-label="En främre kälke och en bakre kälke kopplade med ett snöre på ett horisontellt underlag">
    <path d="M31 108H361 M127 80H200 M273 79h61l-11-7m11 7-11 7" fill="none" stroke="#69868e" stroke-width="2.5"/>
    <rect x="61" y="59" width="66" height="48" rx="6" fill="#b9dae3"/>
    <rect x="201" y="59" width="73" height="48" rx="6" fill="#edcebd"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="69" y="88">3,0 kg</text><text x="213" y="88">2,0 kg</text><text x="287" y="66">20 N</text></g>
  </svg>`, 'Glidfriktionen är 6 N på den bakre kälken och 4 N på den främre.');

  const balance = picture(diagram({
    id:'review-balance',title:'Vänster kraft pekar nedåt. Två lika långa momentarmar skiljer krafterna från stödet i mitten.',
    height:184,origin:[198,77],
    backdrop:`<path d="M67 77h262m-151 58 20-58 20 58z" fill="#dde7eb" stroke="#69868e" stroke-width="3"/>
      <path d="M82 61V45H314V61M198 45v16" fill="none" stroke="#69868e" stroke-width="1.6"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="130" y="38">l</text><text x="253" y="38">l</text>
        <text x="312" y="118">?</text></g>`,
    vectors:[{from:[82,77],to:[82,137],label:'F',at:[96,131],kind:'opposing'}]
  }), 'Avstånden till stödet är lika stora.');

  function connect() {
    const model = document.querySelector('#two-sleds'), select = model.querySelector('select');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const rope = ['behind','front'].map(name=>model.querySelector('#sled-pair-rope-'+name));
    let shown = false;

    function update() {
      const force = Number(select.value), acceleration = (force-10)/5, tension = 6+3*acceleration;
      window.Fy1Force.setLabel(model.querySelector('#sled-pair-pull').querySelector(window.Fy1Force.labelSelector),force+' N');
      model.querySelector('#sled-pair-pull line').setAttribute('x2',281+force*3);
      rope.forEach((arrow,index) => {
        arrow.toggleAttribute('hidden',!shown);
        arrow.querySelector('line').setAttribute('x2',index === 0 ? 135 + tension*3 : 209 - tension*3);
      });
      button.textContent = shown ? 'Dölj svaret' : 'Visa accelerationen och snörkraften';
      button.setAttribute('aria-expanded',shown);
      output.innerHTML = shown ? `Hela systemet accelererar ${inline(quantity(decimal(acceleration),accelerationUnit))} åt höger. Snörkraften är ${inline(quantity(decimal(tension),u('N')))}.` : '';
    }

    select.addEventListener('change',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;select.value='16';update();});
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Extra övning – kraftkapitlet',
    goals:[
      {
        text:'Välja föremål och riktning och motivera en kraftfigur.',
        exercises:'441, 460–465 och 466–475.',
        check:'Hur riktas friktionen på en kloss som glider snett uppför en ramp?',
        answer:'<p>Friktionen verkar nedför rampen eftersom klossen glider uppför.</p>'
      },
      {
        text:'Byta system och bestämma acceleration och snörkraft med kraftlagen.',
        exercises:'413–418, 423–425 och 464.',
        check:'Ett system har massan 5,0 kg och nettokraften 10 N åt höger. Bestäm accelerationen och förklara när en snörkraft är intern.',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mn>10</mn></mrow><mrow><mn>5,0</mn></mrow></mfrac><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac><mo>=</mo><mn>2,0</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> åt höger. Snörkrafterna är interna om systemet omfattar båda kropparna som tråden håller ihop.</p>'
      },
      {
        text:'Avgöra vilket jämviktsvillkor en uppgift kräver och kontrollera svarets enhet.',
        exercises:'401–411, 479–483 och 485–487.',
        check:'En stång står stilla. Vilka två summor måste vara noll?',
        answer:'<p>Summan av krafterna och summan av momenten. Kraft mäts i N och moment i Nm.</p>'
      }
    ],
    start:{
      title:'Vilket steg behöver du öva på?',
      body:question('Välj en tidigare kraftuppgift och markera var du fastnade. Var det föremålet i figuren, riktningen, kraftlagen eller valet av momentpunkt? Jämför med en kamrat.')
    },
    activity:[
      {
        title:'Börja med figuren',
        label:'Arbeta två och två',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-system-comparison\" viewBox=\"0 0 396 185\" role=\"img\" aria-label=\"Två kälkar med en tråd, först båda inramade som system och sedan den bakre inramad\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"198\" y=\"20\" text-anchor=\"middle\">System A: båda</text><g fill=\"#dcecf0\" stroke=\"#173b48\"><rect x=\"63\" y=\"40\" width=\"65\" height=\"31\" rx=\"3\"/><rect x=\"251\" y=\"40\" width=\"65\" height=\"31\" rx=\"3\"/><rect x=\"63\" y=\"131\" width=\"65\" height=\"31\" rx=\"3\"/><rect x=\"251\" y=\"131\" width=\"65\" height=\"31\" rx=\"3\"/></g><path d=\"M128 55H251 M128 146H251\" stroke=\"#173b48\" stroke-width=\"2\"/><g fill=\"none\" stroke=\"#314b88\" stroke-width=\"2\" stroke-dasharray=\"5 4\"><rect x=\"48\" y=\"29\" width=\"284\" height=\"54\" rx=\"5\"/><rect x=\"48\" y=\"120\" width=\"95\" height=\"54\" rx=\"5\"/></g><text x=\"198\" y=\"110\" text-anchor=\"middle\">System B: bakre</text></g></svg><figcaption>Samma uppställning, olika systemgränser. Vilka krafter korsar gränsen?</figcaption></figure>",
        body:`<p>Följ ordningen figur → givet → sökt → formel → svar. Markera systemgränsen och rita bara de krafter som verkar på det valda systemet. Lägg till riktning och enhet i slutsatsen.</p>
          ${question('Jämför två figurer för samma situation. Hitta en kraft som ska tas bort när man väljer ett annat föremål. Förklara om det är en intern eller extern kraft efter bytet.')}`
      },
      {
        title:'Två kälkar, ett system',
        label:'Genomarbetat övningsexempel',
        body:`<p>Kälkarna glider åt höger med en sträckt, lätt tråd mellan sig.</p>
          ${question('Rita de yttre krafterna för båda tillsammans. Bestäm accelerationen i färdriktningen. Varför tar vi med båda massorna och båda friktionskrafterna?')}`,
        side:emptySleds,
        steps:['<p>Summan av yttre krafter längs rörelsen är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mo>−</mo><mn>6</mn><mo>−</mo><mn>4</mn><mo>=</mo><mn>10</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Båda massorna accelereras, så <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>m</mi><mtext>tot</mtext></msub><mo>=</mo><mn>3,0</mn><mo>+</mo><mn>2,0</mn><mo>=</mo><mn>5,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></math>.</p><p>Newton II ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mtext>res</mtext></msub></mrow><mrow><msub><mi>m</mi><mtext>tot</mtext></msub></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mfrac><mrow><mn>10</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow><mrow><mn>5,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>2,0</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> åt höger.</p>']
      },
      {
        title:'Ta reda på snörkraften',
        label:'Elevernas tur',
        body:`<p>Byt system till den bakre kälken. I färdriktningen verkar tråden framåt och glidfriktionen 6 N bakåt. Utgå från accelerationens värde innan du varierar dragkraften.</p>
          ${question('Beräkna snörkraften först när dragkraften är 20 N. Välj sedan 16 N eller 24 N och gör om beräkningen. Kontrollera båda värdena i modellen.')}`,
        side:sleds,
        steps:['<p>För den bakre kälken ger Newton II <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>−</mo><mn>6</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>=</mo><mn>3,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mi>a</mi></mrow></math>. Vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mn>2,0</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math> blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mn>12</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Dragkraften på 20 N verkar på den främre kälken.</p>']
      },
      {
        title:'Kraftjämvikt och momentjämvikt',
        label:'Minitavlor',
        body:`<p>Rita den saknade kraftpilen på minitavlan. Markera medurs och moturs i figuren.</p>
          ${question('Vilken riktning på kraften till höger låter stången balansera? Vilken tredje kraft kan behövas för att den också ska vara i kraftjämvikt?')}`,
        side:balance,
        steps:['<p>En lika stor kraft nedåt till höger ger ett lika stort moment i motsatt vridriktning. Stödet verkar uppåt och balanserar summan av de två nedåtriktade krafterna.</p>']
      },
      {
        title:'Gör om ett steg själv',
        label:'Fokuserad räknetid',
        body:`<p>Gör om en uppgift från det område du valde i starten. Jämför sedan med en kamrat eller lösningsförslaget i Teams.</p>
          ${question('Välj ett steg som du kan förklara tydligare nu. Skriv om lösningen och motivera ditt val av system, positiv riktning eller momentpunkt.')}`
      }
    ],
    book:{
      exercisePages:'de tidigare avsnitten i kapitel 4',
      body:'<p>Fortsätt med de redan tilldelade <strong>uppgifterna 401–487</strong> i kapitel 4. Prioritera en oavslutad uppgift i det område du valde på första bilden. När bokarbetet är klart kan du träna vidare med <a href="https://km.se/">Kunskapsmatrisen</a> eller bokuppgifterna 488–489 på s. 149.</p><p>Lämna en lösning där figuren, motiveringen och enheterna går att följa.</p>',
      summary:[[2,'Börja med figur, givet och sökt.'],[3,'För hela systemet används de yttre krafterna och hela massan.'],[4,'Byt till en kropp för att bestämma snörkraften.'],[5,'En kropp i jämvikt har både summan av krafterna och summan av momenten noll.']]
    },
    connect
  });
})();
