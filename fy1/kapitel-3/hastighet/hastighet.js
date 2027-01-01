(() => {
  'use strict';
  const { n, v, o, u, f, p, quantity: q, math, eq, mul, question, picture, graph, socrative, publish, inline, speed, meters, seconds } = window.Fy1Motion;
  const kmh = u('km')+o('/')+u('h');
  const position = v('s'), time = v('t'), velocity = v('v');
  const velocityAverage = '<msub><mi>v</mi><mtext>m</mtext></msub>';
  const dividedChanges = f(o('Δ') + position, o('Δ') + time);
  const approx = (left, right) => math(left + o('≈') + right);
  const travel = picture(`<svg viewBox="0 0 360 250" role="img" aria-labelledby="turn-title">
    <title id="turn-title">Från start tre meter åt höger och därefter fyra meter upp, i rät vinkel. Streckad diagonal från start till mål.</title>
    <defs><marker id="turn-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#08788b"/></marker></defs>
    <path d="M86 200H206V40" fill="none" stroke="#08788b" stroke-width="4" marker-end="url(#turn-arrow)"/>
    <path d="M86 200L206 40" fill="none" stroke="#984c18" stroke-width="3" stroke-dasharray="6 5"/><path d="M193 46L206 40L204 54" fill="none" stroke="#984c18" stroke-width="3"/>
    <path d="M190 200v-16h16" fill="none" stroke="#173b48" stroke-width="2"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="50" y="221">Start</text><text x="219" y="43">Mål</text>
      <foreignObject  x="131" y="207" width="65" height="25" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject><foreignObject  x="218" y="104" width="65" height="25" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject><foreignObject  x="127" y="93" width="30" height="25" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>c</mi></mrow></math></div></foreignObject></g>
  </svg>`, 'Den heldragna vägen har två delar. Den streckade linjen visar förflyttningens riktning.');
  const shot = picture(`<svg viewBox="0 0 380 165" role="img" aria-labelledby="kick-title">
    <title id="kick-title">Bollen går mot målet. Sträckan 10,0 meter och starthastigheten 103,4 kilometer per timme är givna.</title>
    <path d="M26 112H353 M309 108V62h45v47" fill="none" stroke="#597783" stroke-width="3"/>
    <path d="M62 82h130l-10-6m10 6-10 6" fill="none" stroke="#08788b" stroke-width="3"/>
    <circle cx="45" cy="99" r="13" fill="#d7eff3" stroke="#08788b" stroke-width="3"/>
    <g font-family="system-ui" font-size="16" fill="#173b48"><foreignObject  x="69" y="43" width="225" height="38" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>v</mi><mo>=</mo><mn>103,4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math></div></foreignObject><foreignObject  x="159" y="116" width="140" height="26" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;text-align:left;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mn>10,0</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject></g>
  </svg>`, 'Bollen antas hålla samma hastighet under den här korta sträckan.');
  const proportional = graph({
    id:'speed-proportion', title:'En rät s–t-graf genom origo, med samma lutning hela tiden',
    xMax:4, yMax:20, xTicks:[0,1,2,3,4], yTicks:[0,5,10,15,20], yLabel:'s (m)', path:[[0,0],[4,20]]
  });

  function connect() {
    const model=document.querySelector('#relative-train');
    const select=model.querySelector('select'), button=model.querySelector('button'), result=model.querySelector('output');
    const ground=model.querySelector('#train-ground'), arrow=model.querySelector('#train-ground-arrow');
    let shown=false;
    function update(){
      const forward=Number(select.value)===1, speed=15+(forward?5:-5), tip=138+6*speed;
      model.querySelector('#train-relative-forward').toggleAttribute('hidden',!forward);
      model.querySelector('#train-relative-backward').toggleAttribute('hidden',forward);
      ground.toggleAttribute('hidden',!shown);
      arrow.setAttribute('d','M138 155H'+tip+' m-9-5 9 5-9 5');
      model.querySelector('#train-ground-label div').innerHTML=inline(q(speed,u('m')+o('/')+u('s')));
      result.innerHTML=shown?inline(n(15)+o(forward?'+':'−')+n(5)+o('=')+q(speed,u('m')+o('/')+u('s')))+' framåt mot marken.':'';
      button.textContent=shown?'Dölj mot marken':'Visa mot marken';
    }
    select.addEventListener('change',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;select.value='1';update();});
    update();
  }

  publish({
    connect,
    title: 'Hastighet',
    goals: [
      {
        text:'Skilja mellan tillryggalagd sträcka, förflyttning och en vektors riktning.',
        exercises:'307, 310 och 311 tränar att rita och tolka riktningar.',
        check:'Du går <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> åt öster och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> tillbaka. Vad är sträckan och förflyttningen?',
        answer:'<p>Sträckan är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>6</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Förflyttningen är noll eftersom start- och slutpunkten är samma.</p>'
      },
      {
        text:'Beräkna hastighet, sträcka eller tid och omvandla mellan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math>.',
        exercises:'301–306 och 313 tränar hastighet, sträcka och tid. 303 tar upp momentan hastighet.',
        check:'En cyklist håller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>18</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math> i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Hur långt hinner cyklisten?',
        answer:eq(q(18,kmh),q(5,speed))+eq(position,mul(velocity,time),mul(q(5,speed),q(4,seconds)),q(20,meters))
      },
      {
        text:'Lägga ihop hastigheter i samma, motsatt och olika riktningar.',
        exercises:'307–312 och 315, 317–318 tränar relativa hastigheter och riktningsval.',
        check:'Ett tåg går framåt i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Du går bakåt i vagnen med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Vilken hastighet har du mot marken?',
        answer:'<p>Välj tågets färdriktning som positiv. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>12</mn><mo>−</mo><mn>2</mn><mo>=</mo><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> framåt i förhållande till marken.</p>'
      }
    ],
    start:{
      title:'Hur snabbt och åt vilket håll?',
      body:question('Hämta fram vad ni använde i kapitel 2. Hur byter du från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>, och vad måste stå efter mätetalet i svaret?'),
      steps:['<p>Dela hastighetsvärdet med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3,6</mn></mrow></math>. Ange den nya enheten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> efter mätetalet.</p>']
    },
    activity:[
      {
        title:'Sträcka och förflyttning',
        label:'Förutsäg före beräkningen',
        body:`<p>Sträckan följer vägen. Förflyttningen går från start till slut. En vektor har storlek och riktning.</p>
          ${question('Gå först <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> åt höger och sedan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> rakt uppåt i figuren. Beräkna sträckan och förflyttningens längd på papper.')}`,
        side:travel,
        steps:[`<p>Sträckan blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mo>+</mo><mn>4</mn><mo>=</mo><mn>7</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Triangeln är rätvinklig.</p>
          ${eq(p(v('c'),n(2)),p(n(3),n(2))+o('+')+p(n(4),n(2)),n(9)+o('+')+n(16),n(25))}
          ${eq(v('c'),'<msqrt><mn>25</mn></msqrt>'+meters,q(5,meters))}
          <p>Förflyttningens längd är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>, i den streckade pilens riktning.</p>`]
      },
      {
        title:'Lägg ihop vektorer',
        label:'Enskilt, par, alla',
        body:`<ol><li><b>Enskilt.</b> Rita <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>A</mi></mrow></math>, fem rutor åt höger och tio uppåt. Rita <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>B</mi></mrow></math>, tio åt höger och fem nedåt. Förutsäg summan i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>x</mi></mrow></math>- och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>y</mi></mrow></math>-led.</li>
          <li><b>Par.</b> Öppna <a href="https://phet.colorado.edu/en/simulations/vector-addition">PhET Vector Addition</a> och välj det tvådimensionella läget. Lägg <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>B</mi></mrow></math>:s svans vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>A</mi></mrow></math>:s spets. Slå på <em>Sum</em> när ni vill kontrollera.</li>
          <li><b>Alla.</b> Förklara var summans pil börjar och slutar. Vad händer med en vektors storlek och riktning när den bara flyttas?</li></ol>`,
        side:"<figure class=\"panel chapter-figure\" id=\"speed-vector-setup\" style=\"margin:0\"><svg viewBox=\"0 0 408 230\" role=\"img\" aria-label=\"Två vektorer med samma skala och utgångspunkt. A fem rutor höger tio upp. B tio höger fem ned.\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"#c9dce2\" stroke-width=\"1\"><path d=\"M84 24V204\"/><path d=\"M96 24V204\"/><path d=\"M108 24V204\"/><path d=\"M120 24V204\"/><path d=\"M132 24V204\"/><path d=\"M144 24V204\"/><path d=\"M156 24V204\"/><path d=\"M168 24V204\"/><path d=\"M180 24V204\"/><path d=\"M192 24V204\"/><path d=\"M204 24V204\"/><path d=\"M216 24V204\"/><path d=\"M228 24V204\"/><path d=\"M240 24V204\"/><path d=\"M252 24V204\"/><path d=\"M264 24V204\"/><path d=\"M84 24H264\"/><path d=\"M84 36H264\"/><path d=\"M84 48H264\"/><path d=\"M84 60H264\"/><path d=\"M84 72H264\"/><path d=\"M84 84H264\"/><path d=\"M84 96H264\"/><path d=\"M84 108H264\"/><path d=\"M84 120H264\"/><path d=\"M84 132H264\"/><path d=\"M84 144H264\"/><path d=\"M84 156H264\"/><path d=\"M84 168H264\"/><path d=\"M84 180H264\"/><path d=\"M84 192H264\"/><path d=\"M84 204H264\"/></g><path d=\"M60 144H304 M84 216V12\" stroke=\"#173b48\" stroke-width=\"1.5\"/><foreignObject  x=\"310\" y=\"131\" width=\"30\" height=\"24\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>x</mi></mrow></math></div></foreignObject><foreignObject  x=\"70\" y=\"0\" width=\"25\" height=\"23\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>y</mi></mrow></math></div></foreignObject><foreignObject  x=\"65\" y=\"145\" width=\"20\" height=\"20\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>0</mn></mrow></math></div></foreignObject><path d=\"M84 144L144 24 M144.32709946442688 32.99405392136225L144 24L136.60849718425408 29.134752781275836\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3.8\"/><path d=\"M84 144L204 204 M195.00594607863775 204.32709946442688L204 204L198.86524721872416 196.60849718425408\" fill=\"none\" stroke=\"#a6541e\" stroke-width=\"3.8\"/><foreignObject  x=\"151\" y=\"12\" width=\"100\" height=\"27\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>A</mi><mo>(</mo><mn>5</mn><mo>,</mo><mspace width=\".18em\"/><mn>10</mn><mo>)</mo></mrow></math></div></foreignObject><foreignObject  x=\"213\" y=\"185\" width=\"120\" height=\"27\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>B</mi><mo>(</mo><mn>10</mn><mo>,</mo><mspace width=\".18em\"/><mo>−</mo><mn>5</mn><mo>)</mo></mrow></math></div></foreignObject></g></svg><figcaption>Båda pilarna har samma skala. Rita sedan spets mot svans som i PhET.</figcaption></figure>",
        steps:['<p>Summan har <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mo>+</mo><mn>10</mn><mo>=</mo><mn>15</mn></mrow></math> rutor åt höger och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mo>−</mo><mn>5</mn><mo>=</mo><mn>5</mn></mrow></math> uppåt. Den går från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>A</mi></mrow></math>:s svans till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>B</mi></mrow></math>:s spets. Att bara flytta en pil ändrar varken dess storlek eller riktning.</p>']
      },
      {
        title:'Fart på tåget',
        label:'Välj positiv riktning',
        body:question('Ett tåg går framåt med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. En person springer i vagnen med farten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math>. Vilken hastighet har personen till marken om hen springer framåt respektive bakåt? Rita två pilar i varje fall.'),
        side:"<div class=\"panel chapter-model\" id=\"relative-train\" style=\"margin:0\">\n<svg viewBox=\"0 0 408 178\" role=\"img\" aria-label=\"Person i en tågvagn. Pilen över tåget visar tågets fart, pilen i vagnen visar personens rörelse relativt vagnen.\">\n<g font-family=\"system-ui\" font-size=\"15\" fill=\"#173b48\">\n<rect x=\"45\" y=\"48\" width=\"318\" height=\"76\" rx=\"10\" fill=\"#dceff4\" stroke=\"#08788b\" stroke-width=\"2\"/>\n<path d=\"M22 138H386\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"88\" cy=\"130\" r=\"8\" fill=\"#173b48\"/><circle cx=\"320\" cy=\"130\" r=\"8\" fill=\"#173b48\"/>\n<path d=\"M68 58h44v26H68z M128 58h44v26h-44z M236 58h44v26h-44z M296 58h44v26h-44z\" stroke=\"#08788b\" fill=\"white\"/>\n<g transform=\"translate(204 119)\" stroke=\"#173b48\" stroke-width=\"2.7\" fill=\"none\"><circle cx=\"0\" cy=\"-30\" r=\"6\" fill=\"#dceff4\"/><path d=\"M0 -24v14 M-9 -18L0 -22 9 -15 M0 -10l-8 10 M0 -10l8 10\"/></g><path d=\"M154 30L244 30 M236.10175694298664 34.31482984743783L244 30L236.10175694298664 25.685170152562172\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3\"/><foreignObject  x=\"119\" y=\"0\" width=\"160\" height=\"29\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:13px system-ui;text-align:center;line-height:1.15\">Tåg: <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>15</mn><mspace width=\".24em\"/><mfrac><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mi mathvariant=\"normal\">s</mi></mrow></mfrac></mrow></math></div></foreignObject>\n<g id=\"train-relative-forward\"><path d=\"M204 77L234 77 M226.10175694298664 81.31482984743782L234 77L226.10175694298664 72.68517015256218\" fill=\"none\" stroke=\"#a6541e\" stroke-width=\"3\"/><foreignObject  x=\"240\" y=\"62\" width=\"70\" height=\"30\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:13px system-ui;text-align:left;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>5</mn><mspace width=\".24em\"/><mfrac><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mi mathvariant=\"normal\">s</mi></mrow></mfrac></mrow></math></div></foreignObject></g>\n<g id=\"train-relative-backward\" hidden><path d=\"M204 77L174 77 M181.89824305701336 72.68517015256216L174 77L181.89824305701336 81.31482984743782\" fill=\"none\" stroke=\"#a6541e\" stroke-width=\"3\"/><foreignObject  x=\"98\" y=\"62\" width=\"70\" height=\"30\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:13px system-ui;text-align:right;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>5</mn><mspace width=\".24em\"/><mfrac><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mi mathvariant=\"normal\">s</mi></mrow></mfrac></mrow></math></div></foreignObject></g>\n<g id=\"train-ground\" hidden><path id=\"train-ground-arrow\" stroke=\"#a6541e\" stroke-width=\"3\" fill=\"none\"/><text x=\"22\" y=\"169\">Mot marken:</text><foreignObject id=\"train-ground-label\" x=\"306\" y=\"146\" width=\"80\" height=\"30\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:13px system-ui;text-align:right;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>20</mn><mspace width=\".24em\"/><mfrac><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mi mathvariant=\"normal\">s</mi></mrow></mfrac></mrow></math></div></foreignObject></g>\n</g></svg>\n<label for=\"train-direction\">Personen springer</label>\n<select id=\"train-direction\"><option value=\"1\">framåt i tåget</option><option value=\"-1\">bakåt i tåget</option></select>\n<button class=\"primary\" type=\"button\" id=\"train-check\">Visa mot marken</button><output aria-live=\"polite\"></output></div>",
        steps:['<p>Framåt på tåget ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15</mn><mo>+</mo><mn>5</mn><mo>=</mo><mn>20</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> framåt mot marken. Bakåt på tåget ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>15</mn><mo>−</mo><mn>5</mn><mo>=</mo><mn>10</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><mi mathvariant="normal">s</mi></mrow></mfrac></mrow></math> framåt mot marken. Ange alltid vad hastigheten är relativ till.</p>']
      },
      {
        title:'Hastighet och tillryggalagd sträcka',
        label:'Från kapitel 2 till en rörelse',
        body:`<p>Medelhastigheten för rörelse i en riktning fås med ändringen av läget delad med tidsintervallet. Momentanhastigheten är hastigheten vid en viss tidpunkt.</p>
          ${eq(velocityAverage,dividedChanges)}
          <p>Vid konstant hastighet från start gäller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math>.</p>
          ${question('Läs av läget efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Vad händer med sträckan om tiden fördubblas vid konstant hastighet?')}`,
        side:picture(proportional.svg,'En rät s–t-graf från startpunkten.'),
        steps:['<p>Efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> är sträckan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>, efter <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> är den <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>20</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math>. Från origo är sträckan proportionell mot tiden vid samma konstanta hastighet.</p>']
      },
      {
        title:'Mät ljudets hastighet',
        label:'Demonstration med Phyphox',
        body:`<p>Ställ två telefoner med Phyphox akustiska stoppur några meter från varandra. Mät avståndet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>d</mi></mrow></math>. Starta experimentet på båda. Gör först en kort handklapp nära den ena mobilen och sedan en nära den andra.</p>
          ${question('Vilken mobil hör varje klapp först? Vilket uppmätt tidsintervall bör bli längre?')}`
          + '<p>Jämför telefonernas tidsvärden. Se <a href="https://phyphox.org/experiment/speed-of-sound/">Phyphox instruktion för ljudhastighet</a>.</p>',
        side:"<figure class=\"panel chapter-figure\" id=\"speed-sound-setup\" style=\"margin:0\"><svg viewBox=\"0 0 408 155\" role=\"img\" aria-label=\"Två telefoner på samma linje, en klapp nära vardera telefon. Avstånd d mellan telefonerna.\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 91H392\" stroke=\"#9ab4be\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\"/><g stroke=\"#173b48\" stroke-width=\"2\" fill=\"#dceff4\"><rect x=\"58\" y=\"28\" width=\"48\" height=\"78\" rx=\"7\"/><rect x=\"302\" y=\"28\" width=\"48\" height=\"78\" rx=\"7\"/><rect x=\"64\" y=\"37\" width=\"36\" height=\"55\" rx=\"3\" fill=\"white\"/><rect x=\"308\" y=\"37\" width=\"36\" height=\"55\" rx=\"3\" fill=\"white\"/></g><text x=\"82\" y=\"64\" text-anchor=\"middle\" font-size=\"13\">A</text><text x=\"326\" y=\"64\" text-anchor=\"middle\" font-size=\"13\">B</text><g stroke=\"#a6541e\" stroke-width=\"2\" fill=\"none\"><path d=\"M22 48l14 7m-14 3 14 2m-13 12 13-7M386 48l-14 7m14 3-14 2m13 12-13-7\"/></g><text x=\"23\" y=\"22\">Klapp 1</text><text x=\"385\" y=\"22\" text-anchor=\"end\">Klapp 2</text><path d=\"M82 112v14 M326 112v14 M82 119H326\" stroke=\"#173b48\" stroke-width=\"1.5\"/><foreignObject  x=\"184\" y=\"123\" width=\"40\" height=\"28\" stroke=\"none\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"color:#173b48;font:15px system-ui;text-align:center;line-height:1.15\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>d</mi></mrow></math></div></foreignObject></g></svg><figcaption>Mät <math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>d</mi></mrow></math> mellan mikrofonerna. Figuren visar uppställningen, inte tidsutfallet.</figcaption></figure>",
        steps:[`<p>Mobilen vid första klappen startar först och stannar sist. Skillnaden mellan mättiderna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>t</mi></mrow></math> motsvarar ljudets färd två gånger mellan telefonerna.</p>
        ${eq(velocity,f(mul(n(2),v('d')),o('Δ')+time))}`]
      },
      {
        title:'Hur lång tid tar fotbollsskottet?',
        label:'Genomarbetat exempel',
        body:`<p>I exemplet är sträckan <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>10,0</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> och bollens hastighet <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>103,4</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math>.</p>
         ${question('Rita figur, skriv givet och sökt. Vilken enhet behöver du först byta innan du löser ut tiden ur <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math>?')}`,
        side:shot,
        steps:[`${eq(velocity,q('103,4',kmh))}
          ${approx(velocity,f(n('103,4'),n('3,6'))+speed)}
          ${approx(velocity,q('28,72',speed))}
          ${eq(f(position,velocity),f(mul(velocity,time),velocity),time)}
          ${approx(time,f(q('10,0',meters),q('28,72',speed)))}
          ${approx(time,q('0,35',seconds))}`]
      },
      {
        title:'Gör metoden till din egen',
        label:'Elevernas tur',
        body:'<p>Öppna uppgift 302 i din bok. Den här fotbollen har andra värden än i genomgången. Gör en figur, skriv givet och sökt, byt hastighetsenhet och lös ut tiden. Jämför rimligheten med exemplet ovan.</p>',
        steps:[`<p>I dagens bok används <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>16,5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>212</mn><mspace width=".24em"/><mfrac><mrow><mi mathvariant="normal">km</mi></mrow><mrow><mi mathvariant="normal">h</mi></mrow></mfrac></mrow></math>.</p>
          ${approx(velocity,f(n(212),n('3,6'))+speed)}
          ${approx(velocity,q('58,89',speed))}
          ${eq(time,f(position,velocity))}
          ${approx(time,q('0,28',seconds))}`]
      },
      socrative('201c. Hastighet (ej graf)','SOC-38340531')
    ],
    book:{
      exercisePages:'s. 50–51',
      body:'<p>Läs s. 47–51 och använd SI-tabellen på s. 20 vid behov. Välj <strong>några uppgifter bland 301–318</strong> på s. 50–51. Välj både en räkneuppgift om hastighet och en där riktningen påverkar svaret.</p><p>Jobba runt en whiteboard i grupp. Turas om att skriva. De andra gör egna anteckningar och motiverar stegen tillsammans. Inför nästa pass kan du se <a href="https://youtu.be/2Qpcj8fGD64">Läge-tid-graf</a>.</p>',
      summary: [
        [2, 'Sträckan följer vägen. Förflyttningen har riktning från start till mål.'],
        [5, 'För konstant hastighet från start gäller <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi><mo>=</mo><mi>v</mi><mo>·</mo><mi>t</mi></mrow></math>.'],
        [4, 'Lägg ihop hastigheter i samma referenssystem med riktning och tecken.']
      ]
    }
  });
})();
