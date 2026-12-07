(() => {
  'use strict';
  const { question, picture, diagram, publish } = window.Fy1Force;

  const tableScene = `<path d="M56 119H341 M95 119v73 M301 119v73 M38 192h318" fill="none" stroke="#69868e" stroke-width="4"/>
    <path d="M171 80h54l-7 39h-38Z" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>
    <path d="M225 85h10q13 0 10 11-2 10-22 10" fill="none" stroke="#08788b" stroke-width="3"/>`;
  const openingFigure = picture(diagram({
    id:'cup-claim', title:'Två kraftpilar med samma längd på en kopp i vila',
    origin:[198,99], height:218,
    backdrop:tableScene + '<path d="M191 99h7 M198 119h7" fill="none" stroke="#69868e" stroke-width="1.5" stroke-dasharray="2 2"/>',
    vectors:[
      {from:[191,99],to:[191,163],label:'Tyngdkraft',at:[205,165],name:'weight'},
      {from:[205,119],to:[205,55],label:'Normalkraft',at:[219,61],name:'normal',kind:'opposing'}
    ]
  }), 'En elev säger att pilarna är motkrafter enligt Newtons tredje lag.');
  const selection = `<div id="support-case" class="panel chapter-model">
    ${diagram({
      id:'support-forces',title:'Välj kopp eller bord. Kraftpilarna visas efter ditt eget försök.',
      origin:[-10,-10],backdrop:tableScene,height:220,
      vectors:[
        {from:[191,99],to:[191,131],label:'Jorden på koppen',at:[208,148],name:'cup-down',hidden:true,kind:'opposing'},
        {from:[205,119],to:[205,87],label:'Bordet på koppen',at:[210,70],name:'cup-up',hidden:true},
        {from:[198,119],to:[198,151],label:'Koppen på bordet',at:[212,148],name:'table-contact',hidden:true,kind:'opposing'},
        {from:[181,119],to:[181,183],label:'Jorden på bordet',at:[193,176],name:'table-weight',hidden:true,kind:'opposing'},
        {from:[95,192],to:[95,144],label:'Golvets stöd',at:[39,211],name:'left',hidden:true},
        {from:[301,192],to:[301,144],label:'Golvets stöd',at:[259,211],name:'right',hidden:true}
      ]
    })}
    <label for="support-body">Föremålet du ritar krafter på</label>
    <select id="support-body"><option value="cup">Koppen</option><option value="table">Bordet</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa krafterna</button>
    <output aria-live="polite"></output>
  </div>`;
  const carPair = picture(`<svg viewBox="0 0 396 203" role="img" aria-label="Två bilar på 200 gram kopplade med en lätt tråd över en bordskant med trissa">
    <path d="M36 102H291v79 M60 102v79" fill="none" stroke="#69868e" stroke-width="3"/>
    <circle cx="289" cy="93" r="13" fill="#d9e8ed" stroke="#69868e" stroke-width="2"/>
    <path d="M152 77h137a16 16 0 0 1 16 16v43" fill="none" stroke="#173b48" stroke-width="2"/>
    <g fill="#08788b"><path d="M83 94V81l14-4 9-9h24l10 9 12 4v13Z"/><circle cx="99" cy="97" r="6"/><circle cx="134" cy="97" r="6"/></g>
    <g transform="translate(321 125) rotate(90)" fill="#ad531c"><path d="M11 24V10l9-2 6-7h17l8 7 11 2v14Z"/><circle cx="23" cy="26" r="5"/><circle cx="52" cy="26" r="5"/></g>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="84" y="52">200 g</text><text x="327" y="157">200 g</text></g>
  </svg>`, 'Modellen har en lätt tråd och en trissa där friktion och tröghet kan försummas.');

  function connect() {
    const model = document.querySelector('#support-case'), select = model.querySelector('select');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const components = {
      cup: ['cup-down','cup-up'],
      table: ['table-contact','table-weight','left','right']
    };
    let shown = false;

    function update() {
      for (const [body, arrows] of Object.entries(components)) {
        for (const arrow of arrows) model.querySelector('#support-forces-' + arrow).toggleAttribute('hidden', !shown || select.value !== body);
      }
      button.setAttribute('aria-expanded', shown);
      button.textContent = shown ? 'Dölj krafterna' : 'Visa krafterna';
      output.textContent = !shown ? '' : select.value === 'cup'
        ? 'Tyngdkraften och normalkraften verkar båda på koppen.'
        : 'Golvets två stödkrafter balanserar bordets egen tyngd och koppens nedåtriktade kontaktkraft.';
    }

    select.addEventListener('change', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.value = 'cup'; update(); });
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Tyngdkraft och normalkraft',
    goals:[
      {
        text:'Beräkna tyngdkraften och skilja den från föremålets massa.',
        exercises:'433–440 och 445.',
        check:'Hur stor är tyngdkraften på ett föremål med massan 5,0 kg nära jordytan?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>g</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mo>=</mo><mn>5,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>9,82</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">kg</mi></mrow></mfrac><mo>≈</mo><mn>49</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>, riktad nedåt.</p>'
      },
      {
        text:'Rita normalkraften på rätt föremål och skilja kraftjämvikt från ett kraftpar.',
        exercises:'441–446.',
        check:'En kopp står på ett bord. Vilken är motkraften till bordets normalkraft på koppen?',
        answer:'<p>Koppens kontaktkraft på bordet, riktad nedåt. Koppens tyngdkraft bildar ett kraftpar med koppens gravitationskraft på jorden.</p>'
      },
      {
        text:'Använda Newtons lagar för att bestämma en stöd- eller snörkraft.',
        exercises:'439–440 och 442–447. Originalexemplet med bilarna.',
        check:'En väska har tyngdkraften 100 N och dras lodrätt uppåt med 30 N medan den står kvar i vila. Vilken normalkraft verkar?',
        answer:'<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub><mo>+</mo><mn>30</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>−</mo><mn>100</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi><mo>=</mo><mn>0</mn></mrow></math>. Normalkraften är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>70</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> uppåt.</p>'
      }
    ],
    start:{
      title:'Hitta felet i kraftfiguren',
      body:question('Peka ut vad som stämmer i figuren och vad som behöver rättas i elevens förklaring. Skriv vem som utövar varje kraft och på vilket föremål den verkar.'),
      side:openingFigure,
      steps:['<p>Pilarna på koppen är rätt som jämviktskrafter. Ett kraftpar enligt tredje lagen verkar på två olika föremål. Här verkar båda på koppen.</p>']
    },
    activity:[
      {
        title:'Massa och tyngdkraft',
        label:'Förutsäg och beräkna',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-two-masses\" viewBox=\"0 0 396 130\" role=\"img\" aria-label=\"Två föremål av olika massa släpps från samma höjd\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M25 36L370 36\" stroke=\"#173b48\" stroke-width=\"1.5\" fill=\"none\" stroke-dasharray=\"5 4\"/><circle cx=\"114\" cy=\"53\" r=\"13\" fill=\"#dbe6e8\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"282\" cy=\"53\" r=\"13\" fill=\"#9eb3bd\" stroke=\"#173b48\" stroke-width=\"1.5\"/><text x=\"114\" y=\"91\" text-anchor=\"middle\">m₁</text><text x=\"282\" y=\"91\" text-anchor=\"middle\">m₂ &gt; m₁</text><text x=\"198\" y=\"118\" text-anchor=\"middle\">Samma starthöjd</text></g></svg><figcaption>Rita tyngdkraften på båda och jämför accelerationerna när luftmotståndet försummas.</figcaption></figure>",
        body:`<p>Tyngdkraften pekar lodrätt nedåt nära jordytan. Vi ritar den från masscentrum. Tyngdkraftens belopp är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>g</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math>. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>g</mi><mo>≈</mo><mn>9,82</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac><mo>=</mo><mn>9,82</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math> här på jorden och ungefär <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,6</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">N</mi></mrow><mrow><mi mathvariant="normal">kg</mi></mrow></mfrac></mrow></math> på månen.</p>
          ${question('Två föremål med olika massor faller fritt. Vilket påverkas av störst tyngdkraft och vilket får störst acceleration? Förklara med kraftlagen.')}`,
        steps:['<p>Föremålet med större massa har större tyngdkraft. När luftmotståndet försummas blir ändå <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mtext>g</mtext></msub></mrow><mrow><mi>m</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi></mrow><mrow><mi>m</mi></mrow></mfrac><mo>=</mo><mi>g</mi></mrow></math> för båda.</p>']
      },
      {
        title:'Välj föremålet först',
        label:'Genomarbetat exempel · uppgift 441 a–b',
        body:`<p>Normalkraft är en kontaktkraft vinkelrät mot stödytan. Den verkar där föremål och underlag har kontakt. När koppen står i vila på ett horisontellt bord balanserar bordets normalkraft koppens tyngd.</p>
          ${question('Byt system från kopp till bord. Rita krafterna på bordet innan du visar modellen. Vilka pilar måste du ta bort från din första figur och vilka ska du lägga till?')}`,
        side:selection
      },
      {
        title:'Följ upp kraftparen',
        label:'Socrative och parförklaring',
        body:`<p>Följ upp <strong>Fy1 · 403. Krafter i vardagen</strong>, <strong>SOC-39702713</strong>. Om du behöver svara, öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren startat aktiviteten i LRJ.</p>
          ${question('Motivera om kraft och motkraft alltid verkar på var sitt föremål. Rita sedan ett kraftpar mellan koppen och jorden och ett mellan koppen och bordet.')}`,
        steps:['<p>I gravitationsparet drar jorden i koppen och koppen i jorden. I kontaktparet trycker bordet upp på koppen och koppen ner på bordet. I respektive par har krafterna samma belopp och motsatt riktning längs samma linje.</p>']
      },
      {
        title:'Två bilar när den ena hålls fast',
        label:'Genomarbetat originalexempel',
        body:`<p>Bilarna väger 200 g vardera. Bilen på bordet hålls fast. Välj den hängande bilen som system och uppåt som positiv riktning.</p>
          ${question('Rita dess två krafter och bestäm kraften i snöret med tröghetslagen.')}`,
        side:carPair,
        steps:['<p>För den hängande bilen gäller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>s</mtext></msub><mo>−</mo><mi>m</mi><mi>g</mi><mo>=</mo><mn>0</mn></mrow></math>.</p><p>Lägg till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi></mrow></math> på båda sidor: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mo>=</mo><mn>0,200</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi><mo>·</mo><mn>9,82</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mn>2</mn></msup></mrow></mfrac><mo>≈</mo><mn>2,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>.</p>']
      },
      {
        title:'När bilarna släpps',
        label:'Elevernas tur',
        body:`<p>Välj åt höger för bilen på bordet och nedåt för den hängande bilen. Tråden håller ihop rörelsen så att accelerationerna har samma belopp. I idealmodellen har spännkraften samma belopp längs tråden.</p>
          ${question('Skriv Newtons andra lag för varje bil. Sätt in uttrycket för ma från bilen på bordet i ekvationen för den hängande bilen. Hur ändras snörkraften?')}`,
        side:carPair,
        steps:['<p>På bordet: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>. För den hängande bilen: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>−</mo><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>.</p>',
          '<p>Sätt in <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>a</mi><mo>=</mo><msub><mi>F</mi><mtext>s</mtext></msub></mrow></math>: <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>−</mo><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>s</mtext></msub></mrow></math>. Alltså <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mo>=</mo><mn>2</mn><msub><mi>F</mi><mtext>s</mtext></msub></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>s</mtext></msub><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mo>≈</mo><mn>0,98</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Spännkraften blir hälften av vad den var när bilen hölls fast.</p>']
      },
      {
        title:'Hur mycket visar vågen?',
        label:'Tänk, jämför, dela',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-elevator\" viewBox=\"0 0 396 189\" role=\"img\" aria-label=\"En person står på en våg i en hiss som rör sig uppåt men bromsar\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"78\" y=\"20\" width=\"232\" height=\"133\" rx=\"3\" fill=\"#edf5f6\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"194\" cy=\"50\" r=\"12\" fill=\"#eacbb3\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M194 62v37m-17-24 17-11 17 11m-17 24-15 22m15-22 15 22\" stroke=\"#173b48\" stroke-width=\"4\" fill=\"none\"/><rect x=\"163\" y=\"125\" width=\"62\" height=\"17\" rx=\"3\" fill=\"#b8cbd0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"186\" y=\"128\" width=\"15\" height=\"7\" rx=\"3\" fill=\"white\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M43 112L43 37 M46.97504110274989 43.942553437421196L43 37L39.02495889725011 43.942553437421196\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\"/><text x=\"26\" y=\"25\" >v</text><text x=\"333\" y=\"66\" >Hissen</text><text x=\"333\" y=\"85\" >bromsar</text><text x=\"198\" y=\"177\" text-anchor=\"middle\">Vågen</text></g></svg><figcaption>Hastigheten pekar uppåt. Rita själv acceleration och krafter på personen.</figcaption></figure>",
        body:`<p>Vågen under en person visar en avläsning som bygger på personens kontaktkraft på vågen. Den är lika stor som vågens normalkraft på personen.</p>
          ${question('En hiss åker uppåt och bromsar. Är normalkraften större, lika stor eller mindre än tyngdkraften? Förutsäg själv och jämför sedan era pilar i par.')}`,
        steps:['<p>Hissen accelererar nedåt när den bromsar på väg upp. Då är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub><mo>−</mo><mi>m</mi><mi>g</mi><mo>&lt;</mo><mn>0</mn></mrow></math> med uppåt som plus, så vågens normalkraft och avläsning minskar.</p>']
      }
    ],
    book:{
      exercisePages:'s. 113 och 117–118',
      body:'<p>Läs s. 109–118 och gör <strong>alla uppgifter 433–440 och 441–447</strong> på s. 113 och 117–118. Markera 441 a–b om du gjorde dem under genomgången och slutför övriga delar. Gör klart resten hemma.</p><p>Till nästa pass behöver du dator och laddare. Repetera vid behov med <a href="https://youtu.be/lbOyl3CwZhM">Tyngdkraft och normalkraft</a>.</p>',
      summary:[[2,'Tyngdkraften är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>g</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math> och verkar nedåt.'],[3,'Normalkraften är vinkelrät mot stödytan.'],[4,'Kraft och motkraft verkar på olika föremål.'],[7,'Normalkraften kan ändras även när massan och tyngdkraften är konstanta.']]
    },
    connect
  });
})();
