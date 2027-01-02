(() => {
  'use strict';
  const { n, v, o, f, quantity: q, math, eq, question, picture, table, graph, socrative, publish, decimal, inline, speed, meters, seconds } = window.Fy1Motion;
  const deltaS = o('Δ')+v('s'), deltaT = o('Δ')+v('t');
  const velocity = v('v');
  const walkPoints = [[0,0.4],[1,0.4],[3,1.4],[5,1.4],[9,0.6],[10,0.6]];
  const walks = graph({
    id:'walk-graph', title:'Målgraf: stilla vid 0,4 meter, sedan bort till 1,4 meter, stilla och tillbaka till 0,6 meter',
    xMax:10,yMax:1.6,xTicks:[0,1,3,5,7,9,10],yTicks:[0,0.4,0.8,1.2,1.6],yLabel:'s (m)',path:walkPoints,
    overlay:'<line id="walk-marker-line" stroke="#984c18" stroke-width="2" stroke-dasharray="4 4" hidden="hidden"/><circle id="walk-marker-point" r="5" fill="#984c18" stroke="white" stroke-width="1.5" hidden="hidden"/>'
  });
  const pointGraph = `<div class="panel chapter-model" id="walk-model">
    ${walks.svg}
    <svg id="walk-physical" viewBox="0 0 408 82" role="img" aria-label="Sensor och en gångsträcka i samma längdskala som läge-tid-grafen">
<g font-family="system-ui" font-size="14" fill="#173b48"><rect x="30" y="20" width="22" height="34" rx="4" fill="#dceff4" stroke="#08788b" stroke-width="2"/><path d="M52 25q12 12 0 24m4-28q18 17 0 34" stroke="#08788b" fill="none"/><path d="M52 56H372" stroke="#173b48" stroke-width="2"/>
<path d="M52 52v9" stroke="#173b48"/><foreignObject  x="29" y="60" width="46" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math></div></foreignObject><path d="M132 52v9" stroke="#173b48"/><foreignObject  x="109" y="60" width="46" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,4</mn></mrow></math></div></foreignObject><path d="M212 52v9" stroke="#173b48"/><foreignObject  x="189" y="60" width="46" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,8</mn></mrow></math></div></foreignObject><path d="M292 52v9" stroke="#173b48"/><foreignObject  x="269" y="60" width="46" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,2</mn></mrow></math></div></foreignObject><path d="M372 52v9" stroke="#173b48"/><foreignObject  x="349" y="60" width="46" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:center;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,6</mn></mrow></math></div></foreignObject><foreignObject  x="377" y="60" width="15" height="21" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:14px system-ui;text-align:right;line-height:1.15"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject>
<g id="walk-person" hidden><g transform="translate(0 56)" stroke="#173b48" stroke-width="2.7" fill="none"><circle cx="0" cy="-30" r="6" fill="#dceff4"/><path d="M0 -24v14 M-9 -18L0 -22 9 -15 M0 -10l-8 10 M0 -10l8 10"/></g></g><text x="8" y="13">Sensor</text></g></svg>
    <label for="walk-time">Tid <span id="walk-time-label"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math></span></label>
    <input id="walk-time" type="range" min="0" max="10" value="0" step="0.5">
    <button class="primary" type="button" id="walk-check">Visa läget</button>
    <button type="button" id="walk-play" disabled>Spela rörelsen</button>
    <output aria-live="polite"></output>
  </div>`;
  const tangentPoint = 85/6;
  const curve = Array.from({length:29},(_,i) => {
    const time = i/4;
    return [time,tangentPoint+(5/3)*(time-5)-(7/30)*(time-5)**2];
  });
  const tangentGraph = graph({
    id:'tangent-graph',title:'Schematiskt läge–tid-diagram med en avtagande lutning',
    xMax:7,yMax:20,xTicks:[0,1,2.5,4,5,6,7],yTicks:[0,5,10,15,20],yLabel:'s (m)',path:curve,
    overlay:({x,y})=>`<circle cx="${x(5)}" cy="${y(tangentPoint)}" r="5" fill="#984c18"/>
      <g id="st-tangent" hidden="hidden">
      <path d="M${x(2.5)} ${y(10)} L${x(7)} ${y(17.5)}" stroke="#a6541e" stroke-width="3"/>
      <path d="M${x(2.5)} ${y(10)}H${x(7)}V${y(17.5)}" fill="none" stroke="#173b48" stroke-dasharray="6 4"/>
      <circle cx="${x(2.5)}" cy="${y(10)}" r="5" fill="#a6541e"/>
      <circle cx="${x(7)}" cy="${y(17.5)}" r="5" fill="#a6541e"/></g>`
  });
  const tangentModel = `<div class="panel chapter-model" id="tangent-model">${tangentGraph.svg}
    <button class="primary" type="button">Visa tangenten</button>
    <output aria-live="polite"></output></div>`;
  const mean = (from,to,duration,result) => eq(velocity, f(deltaS,deltaT), f(n(to)+o('−')+n(from), n(duration))+speed, q(result,speed));

  function connect() {
    const model=document.querySelector('#walk-model');
    const range=model.querySelector('input');
    const line=model.querySelector('#walk-marker-line');
    const point=model.querySelector('#walk-marker-point');
    const output=model.querySelector('output');
    const button=model.querySelector('button');
    const actor=model.querySelector('#walk-person'), play=model.querySelector('#walk-play');
    let shown=false, frame=0, playing=false;
    function stopPlayback(){playing=false;if(frame)cancelAnimationFrame(frame);frame=0;play.textContent='Spela rörelsen';play.setAttribute('aria-pressed','false');}
    function updateWalk() {
      const t=Number(range.value);
      const end=walkPoints.findIndex(([next],index)=>index>0&&next>=t);
      const [x0,y0]=walkPoints[end-1], [x1,y1]=walkPoints[end];
      const position=y0+(y1-y0)*(t-x0)/(x1-x0);
      model.querySelector('#walk-time-label').innerHTML=inline(q(decimal(t),seconds));
      range.setAttribute('aria-valuetext',decimal(t)+' sekunder');
      line.toggleAttribute('hidden',!shown);
      point.toggleAttribute('hidden',!shown);
      point.setAttribute('cx',walks.x(t)); point.setAttribute('cy',walks.y(position));
      actor.toggleAttribute('hidden',!shown); actor.setAttribute('transform','translate('+(52+200*position)+' 0)');
      play.disabled=!shown;
      line.setAttribute('x1',walks.x(t)); line.setAttribute('x2',walks.x(t));
      line.setAttribute('y1',walks.y(0)); line.setAttribute('y2',walks.y(position));
      button.textContent=shown?'Dölj läget':'Visa läget';
      output.innerHTML=shown?`Efter ${inline(q(decimal(t),seconds))} är läget ${inline(q(decimal(position),meters))} från sensorn.`:'';
    }
    range.addEventListener('input',()=>{stopPlayback();updateWalk();});
    button.addEventListener('click',()=>{stopPlayback();shown=!shown;updateWalk();});
    play.addEventListener('click',()=>{
      if(playing){stopPlayback();return;}
      if(!shown)return;
      if(Number(range.value)===10)range.value='0';
      const start=performance.now(), initial=Number(range.value);
      playing=true;play.textContent='Pausa rörelsen';play.setAttribute('aria-pressed','true');
      function tick(now){
        if(!playing||!model.closest('.slide').classList.contains('active')){stopPlayback();return;}
        const t=Math.min(10,initial+Math.floor((now-start)/500)*0.5);
        range.value=String(t);updateWalk();
        if(t===10){stopPlayback();return;}
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    });
    model.closest('.slide').addEventListener('lesson:reset',()=>{stopPlayback();shown=false;range.value='0';updateWalk();});
    updateWalk();

    const tangent=document.querySelector('#tangent-model');
    const group=tangent.querySelector('#st-tangent');
    const toggle=tangent.querySelector('button');
    function showTangent(visible) {
      group.toggleAttribute('hidden',!visible);
      toggle.textContent=visible?'Dölj tangenten':'Visa tangenten';
      tangent.querySelector('output').innerHTML=visible?'Två avlästa punkter på tangenten är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>(</mo><mn>2,5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi><mo>;</mo><mspace width=".18em"/><mn>10,0</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi><mo>)</mo></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>(</mo><mn>7,0</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi><mo>;</mo><mspace width=".18em"/><mn>17,5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi><mo>)</mo></mrow></math>.':'';
    }
    toggle.addEventListener('click',()=>showTangent(group.hasAttribute('hidden')));
    tangent.closest('.slide').addEventListener('lesson:reset',()=>showTangent(false));
  }

  publish({
    title:'s–t-graf',
    goals:[
      {
        text:'Översätta mellan rörelse och läge–tid-graf.',
        exercises:'319, 321 och 323–325 tränar att läsa, skissa och tolka rörelser.',
        check:'Hur ritar du en graf för en person som först går bort från sensorn och sedan står stilla?',
        answer:'<p>Grafen lutar uppåt medan personen går bort och blir vågrät på det nya läget när personen stannar.</p>'
      },
      {
        text:'Beräkna medelhastighet och förklara vad lutningens tecken visar.',
        exercises:'319–321, 327 och 328 tränar lutning, riktning och medelhastighet.',
        check:'Läget ändras från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Vad är medelhastigheten och vad betyder dess tecken?',
        answer:mean(9,3,2,'−3')+'<p>Det negativa tecknet betyder rörelse i riktning mot minskande läge.</p>'
      },
      {
        text:'Bestämma momentan hastighet med hjälp av en tangent.',
        exercises:'322–323 och 326–328 tränar att jämföra eller beräkna lutningen vid en tidpunkt.',
        check:'Du vill veta hastigheten just vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi><mo>=</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> på en krökt graf. Vilken linje ritar du, och vad beräknar du?',
        answer:'<p>Rita en tangent till kurvan vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Använd två avlästa punkter på tangenten och räkna <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mo>Δ</mo><mi>s</mi></mrow><mrow><mo>Δ</mo><mi>t</mi></mrow></mfrac></mrow></math> på den.</p>'
      }
    ],
    start:{
      title:'Vilken rörelse hör ihop med linjen?',
      body:question('Skissa en stigande, en vågrät och en fallande linje. Bestäm vilken rörelse varje linje skulle visa om höjden i grafen betyder läge.'),
      steps:['<p>Stigande läge betyder att vi rör oss i positiv riktning. Vågrät linje betyder oförändrat läge. Fallande läge betyder rörelse i motsatt riktning.</p>']
    },
    activity:[
      {
        title:'Gå grafen',
        label:'Enskilt, par, alla',
        body:`<p>På <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>x</mi></mrow></math>-axeln finns tiden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>t</mi></mrow></math>. På <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>y</mi></mrow></math>-axeln finns läget <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>s</mi></mrow></math>, här avståndet från sensorn. Välj bort från sensorn som positiv riktning.</p>
         <ol><li><b>Enskilt.</b> Skriv när du ska stå still, gå bort och gå tillbaka.</li>
          <li><b>Par.</b> Förutsäg läget vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>7</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Pröva förslagen med reglaget på lärarens skärm, eller själva efteråt.</li>
          <li><b>Alla.</b> Ställ en rörelsesensor vid början av en fri gångsträcka. Använd <a href="https://turbo.vernier.com/ga-manual#page=45">Graph Match för position</a> eller jämför en egen mätkurva med målgrafen här. En elev går, klassen föreslår en ändring och eleven provar igen.</li></ol>`,
        side:pointGraph,
        steps:['<p>Stå vid <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,4</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mo>–</mo><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Gå bort till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,4</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mo>–</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Stå sedan still till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Gå tillbaka till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,6</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mo>–</mo><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och stanna där.</p>']
      },
      {
        title:'Läs lutningen',
        label:'Räkna från två punkter',
        body:`<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo></mrow></math> betyder slutvärde minus startvärde. På ett rakt avsnitt är hastigheten konstant och ges av lutningen.</p>
          ${eq(velocity,f(deltaS,deltaT))}
          ${question('Använd målgrafen. Beräkna hastigheten under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mo>–</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mo>–</mo><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>. Förklara varför de har olika tecken.')}`,
        side:picture(walks.svg.replaceAll('walk-graph','compare-walk').replace(/<(?:line|circle) id="walk-marker-[^"]+"[^>]+\/>/g,''),
          'Samma målgraf som i gångövningen.'),
        steps:[`<p>Under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mo>–</mo><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> ökar läget från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,4</mn></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,4</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>${mean('0,4','1,4',2,'0,5')}
          <p>Under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>5</mn><mo>–</mo><mn>9</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> minskar läget från <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,4</mn></mrow></math> till <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0,6</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>4</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>${mean('1,4','0,6',4,'−0,2')}
          <p>Den första hastigheten är bort från sensorn. Den andra är tillbaka mot den.</p>`]
      },
      {
        title:'Medelhastighet eller ögonblickshastighet?',
        label:'Välj två punkter eller en tangent',
        body:`<p>Medelhastighet hör till ett tidsintervall. En linje mellan två punkter kan ge intervallets lutning. Momentanhastighet hör till en tidpunkt. Då läser vi lutningen på tangenten i den punkten.</p>
         ${question('En radar mäter när bilen passerar. En sträckmätning tar tiden mellan två platser. Vilken mätning ger momentanhastighet och vilken ger medelhastighet?')}`,
        side:"<figure class=\"panel chapter-figure\" id=\"speed-radar\" style=\"margin:0\"><svg viewBox=\"0 0 408 166\" role=\"img\" aria-label=\"Bil vid en radar och två markeringar längs en väg\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 111H384 M24 130H384\" stroke=\"#173b48\" stroke-width=\"2\"/><g stroke=\"#08788b\" stroke-width=\"2\" fill=\"#dceff4\"><path d=\"M168 109V93l12-3 12-14h44l18 15 15 4v14Z\"/><circle cx=\"190\" cy=\"111\" r=\"6\" fill=\"#173b48\"/><circle cx=\"247\" cy=\"111\" r=\"6\" fill=\"#173b48\"/></g><rect x=\"30\" y=\"36\" width=\"50\" height=\"26\" rx=\"4\" fill=\"#dceff4\" stroke=\"#08788b\" stroke-width=\"2\"/><path d=\"M80 49L166 90M80 49L159 64\" stroke=\"#a6541e\" fill=\"none\" stroke-dasharray=\"5 4\"/><text x=\"28\" y=\"25\">Radar</text><path d=\"M112 87V130 M328 87V130\" stroke=\"#a6541e\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"112\" y=\"153\" text-anchor=\"middle\">Plats 1</text><text x=\"328\" y=\"153\" text-anchor=\"middle\">Plats 2</text></g></svg><figcaption>Jämför mätningen vid en passage med mätningen över en sträcka.</figcaption></figure>",
        steps:['<p>Radarens värde nära passagen är ett ögonblicksvärde. Mätning mellan två platser ger medelhastigheten över intervallet.</p>']
      },
      {
        title:'Dra en tangent vid 5,0 sekunder',
        label:'Genomarbetat exempel',
        body:`<p>Rita först hur en rät linje skulle luta om den låg längs kurvan precis vid den markerade punkten.</p>
         ${question('Pröva din skiss mot figuren. Välj sedan två punkter på tangenten och beräkna dess lutning.')}`,
        side:tangentModel,
        steps:[`<p>Med de avlästa tangentpunkterna blir ändringen av läget <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>17,5</mn><mo>−</mo><mn>10,0</mn><mo>=</mo><mn>7,5</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> och tiden <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>7,0</mn><mo>−</mo><mn>2,5</mn><mo>=</mo><mn>4,5</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>
         ${eq(deltaS,q('7,5',meters))}
         ${eq(deltaT,q('4,5',seconds))}
         ${math(velocity+o('=')+f(deltaS,deltaT)+o('=')+f(q('7,5',meters),q('4,5',seconds))+o('≈')+q('1,7',speed))}`]
      },
      {
        title:'Din tur att välja graf',
        label:'Enskild skiss',
        body:`<p>En person startar <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> från en sensor. Under <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>3</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> går hen bortåt med <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi><mo>/</mo><mi mathvariant="normal">s</mi></mrow></math>, står sedan still i <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math> och går tillbaka <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math> på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">s</mi></mrow></math>.</p>
         ${question('Skissa grafen. Markera när personen står still och ange tecknet för lutningen efter vändningen.')}`,
        steps:[table(['Tid (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">s</mi></mrow></math>)','Läge (<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">m</mi></mrow></math>)'],[["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>0</mn></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>2</mn></mrow></math>"],["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>3</mn></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>5</mn></mrow></math>"],["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>5</mn></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>5</mn></mrow></math>"],["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>7</mn></mrow></math>","<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mn>3</mn></mrow></math>"]])+'<p>Förbind punkterna med raka linjer. Sista lutningen är negativ.</p>']
      },
      {
        title:'Nästa fråga handlar om förändrad hastighet',
        label:'Förhandsblick',
        body:`<p>Nästa steg blir att rita hastigheten på <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>y</mi></mrow></math>-axeln. Då kan vi se hur hastigheten förändras, exempelvis när ett släppt föremål faller.</p>
          ${question('En sten släpps från vila. Hur tror du att dess läge och hastighet förändras under den första sekunden? Skriv en förutsägelse till nästa pass.')}`
      },
      socrative('202. S-t-graf','SOC-32582299')
    ],
    book:{
      exercisePages:'s. 56–57',
      body:'<p>Läs s. 52–57. Gör <strong>alla uppgifter 319–328</strong> på s. 56–57. Börja med raka grafavsnitt och fortsätt med krökta grafer. Gör klart resten hemma.</p><p>Inför nästa lektion kan du se <a href="https://youtu.be/pEx7usftf8E">Acceleration</a> och demon <a href="https://youtu.be/gaC3aHpOi-I">Fritt fall</a>.</p>',
      summary: [
        [2, 'En horisontell s–t-graf betyder oförändrat läge.'],
        [3, 'Medelhastigheten är ändring i läge delad med ändring i tid.'],
        [5, 'Tangentens lutning ger momentan hastighet.']
      ]
    },
    connect
  });
})();
