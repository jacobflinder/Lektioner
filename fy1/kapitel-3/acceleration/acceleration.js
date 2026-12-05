(() => {
  'use strict';
  const { n, v, o, f, u, p, sub, quantity: q, math, eq, mul, question, table, graph, socrative, publish, decimal, speed, acceleration, meters, seconds } = window.Fy1Motion;
  const a=v('a'), velocity=v('v'), v0=sub(velocity,'0'), v1=sub(velocity,'1'), t=v('t');
  const dv=o('Δ')+velocity, dt=o('Δ')+t, g=v('g');
  const law=eq(a,f(dv,dt),f(v1+o('−')+v0,dt));
  const falling=graph({
    id:'fall-curve',title:'Hastighet mot tid när nedåt valts som positiv riktning',
    xMax:3,yMax:30,xTicks:[0,1,2,3],yTicks:[0,10,20,30],yLabel:'v (m/s)',
    overlay:`<line id="fall-graph-line" stroke="#08788b" stroke-width="4" hidden="hidden"/>
       <circle id="fall-graph-point" r="6" fill="#ad531c" stroke="white" stroke-width="2" hidden="hidden"/>`
  });
  const fallModel=`<div class="panel chapter-model" id="fall-model"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start"><div style="flex:2 1 250px;min-width:0">${falling.svg}</div><div style="flex:1 1 110px;max-width:145px;margin-inline:auto"><svg id="fall-physical" viewBox="0 0 140 241" role="img" aria-label="Fallsträcka nedåt från startpunkten, med skalstreck var femtonde meter" style="display:block;width:100%;height:auto">
<g font-family="system-ui" font-size="13" fill="#173b48">
<text x="70" y="14" text-anchor="middle">Fallsträcka</text><path d="M40 26V222" stroke="#173b48" stroke-width="1.5"/>
<path d="M35 26h10" stroke="#173b48"/><text x="30" y="30" text-anchor="end">0</text><path d="M35 90.5h10" stroke="#173b48"/><text x="30" y="94.5" text-anchor="end">15</text><path d="M35 155h10" stroke="#173b48"/><text x="30" y="159" text-anchor="end">30</text><path d="M35 219.5h10" stroke="#173b48"/><text x="30" y="223.5" text-anchor="end">45</text>
<text x="18" y="235">m</text><path d="M82 26V222" stroke="#9ab4be" stroke-dasharray="5 5"/>
<g id="fall-trail" hidden></g><circle id="fall-object" cx="82" cy="26" r="7" fill="#a6541e" stroke="#173b48" stroke-width="1.5" hidden/>
<circle cx="82" cy="26" r="7" fill="none" stroke="#08788b" stroke-width="1.5" stroke-dasharray="3 2"/>
<text x="95" y="30" font-size="12">Start</text></g></svg></div></div>
    <label for="fall-time">Tid sedan föremålet släpptes <span id="fall-time-label">1 s</span></label>
    <input id="fall-time" type="range" min="0" max="3" step="0.5" value="1">
    <button class="primary" type="button">Pröva i modellen</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const model=document.querySelector('#fall-model');
    const range=model.querySelector('input'), button=model.querySelector('button'), result=model.querySelector('output');
    const line=model.querySelector('#fall-graph-line'), point=model.querySelector('#fall-graph-point');
    let shown=false;
    function update() {
      const t=Number(range.value), velocity=9.82*t, distance=9.82*t*t/2;
      model.querySelector('#fall-time-label').textContent=decimal(t)+' s';
      range.setAttribute('aria-valuetext',decimal(t)+' sekunder');
      line.toggleAttribute('hidden',!shown); point.toggleAttribute('hidden',!shown);
      line.setAttribute('x1',falling.x(0)); line.setAttribute('y1',falling.y(0));
      line.setAttribute('x2',falling.x(t)); line.setAttribute('y2',falling.y(velocity));
      point.setAttribute('cx',falling.x(t)); point.setAttribute('cy',falling.y(velocity));
      const object=model.querySelector('#fall-object'), trail=model.querySelector('#fall-trail');
      object.setAttribute('cy',26+4.3*distance);
      object.toggleAttribute('hidden',!shown);trail.toggleAttribute('hidden',!shown);
      trail.innerHTML=Array.from({length:Math.floor(t)+1},(_,i)=>'<circle cx="82" cy="'+(26+4.3*9.82*i*i/2)+'" r="4" fill="#08788b" opacity=".55"/>').join('');
      button.textContent=shown?'Dölj modellens svar':'Pröva i modellen';
      result.textContent=shown?`Efter ${decimal(t)} s är hastigheten ${decimal(velocity)} m/s nedåt. Fallsträckan är ${decimal(distance)} m.`:'';
    }
    range.addEventListener('input',update);
    button.addEventListener('click',()=>{shown=!shown;update();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;range.value='1';update();});
    update();
  }

  publish({
    title:'Acceleration och tyngdacceleration',
    goals:[
      {
        text:'Förklara acceleration och använda tecknet för att beskriva en hastighetsändring.',
        exercises:'329–333 och 337–341 tränar acceleration, hastighetsändring, enhet eller tecken.',
        check:'En cykel rör sig i positiv riktning men saktar ned. Vilket tecken har hastigheten och accelerationen?',
        answer:'<p>Hastigheten är positiv. Accelerationen är negativ eftersom hastigheten minskar.</p>'
      },
      {
        text:'Beräkna medelacceleration från ändring i hastighet och tid.',
        exercises:'329–333, 337 och 339–341 använder ändring i hastighet, tid och acceleration.',
        check:'En vagn ökar från 4 till 10 m/s på 3 s. Beräkna medelaccelerationen.',
        answer:eq(a,f(dv,dt),f(n(10)+o('−')+n(4),n(3))+acceleration,q(2,acceleration))
      },
      {
        text:'Beskriva fritt fall och använda tyngdaccelerationen vid försumbart luftmotstånd.',
        exercises:'334–335 och 338 prövar tyngdacceleration, riktning och jämförelser.',
        check:'Ett föremål släpps från vila och faller fritt i 2,0 s. Hur stor är farten ungefär och åt vilket håll är accelerationen?',
        answer:'<p>Farten är ungefär 20 m/s eftersom hastigheten ändras med cirka 9,82 m/s varje sekund. Accelerationen är riktad nedåt.</p>'
      }
    ],
    start:{
      title:'Vilket föremål kommer först?',
      side:"<figure class=\"panel chapter-figure\" id=\"fall-start\" style=\"margin:0\"><svg viewBox=\"0 0 408 164\" role=\"img\" aria-label=\"Två lika stora föremål av olika material hålls vid samma höjd\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M33 47H375\" stroke=\"#173b48\" stroke-dasharray=\"6 4\" stroke-width=\"1.5\"/><path d=\"M33 132H375\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"133\" cy=\"62\" r=\"15\" fill=\"#c6d9df\" stroke=\"#173b48\" stroke-width=\"2\"/><circle cx=\"277\" cy=\"62\" r=\"15\" fill=\"#a5b4bc\" stroke=\"#173b48\" stroke-width=\"2\"/><text x=\"133\" y=\"96\" text-anchor=\"middle\">Lättare</text><text x=\"277\" y=\"96\" text-anchor=\"middle\">Tyngre</text><text x=\"204\" y=\"28\" text-anchor=\"middle\">Samma starthöjd</text><text x=\"204\" y=\"153\" text-anchor=\"middle\">Mark</text></g></svg><figcaption>Släpps samtidigt från vila. Förutsäg innan vi ser demonstrationen.</figcaption></figure>",
      body:`<p>Två föremål med olika massa släpps samtidigt från samma höjd.</p>
         ${question('Skriv en förutsägelse för fallet i luft och en för fallet när luftmotståndet kan försummas. Vad bygger skillnaden på?')}`
    },
    activity:[
      {
        title:'Observera fritt fall',
        label:'Förutsäg, observera, förklara',
        body:`<p>Jämför din förutsägelse med en kamrats. Se originalets demo <a href="https://youtu.be/gaC3aHpOi-I">Fritt fall</a>. Lägg särskilt märke till hur föremålen släpps och vad som påverkar deras rörelse.</p>
          ${question('Vad såg du som stödjer din förklaring? Vad måste hållas lika för att jämföra falltiderna?')}`,
        steps:['<p>Jämför föremål som släpps från samma höjd samtidigt. Vid försumbart luftmotstånd är accelerationen densamma. I luft kan föremålens form och luftmotstånd påverka hur de faller.</p>']
      },
      {
        title:'Påverkar massan fallet?',
        label:'Motivera i par',
        body:question('Anta att det tyngre föremålet skulle falla snabbare när luftmotståndet kan försummas. Tänk dig att du binder ihop det med ett lättare. Vilka två olika förutsägelser kan samma antagande ge?'),
        steps:['<p>Tillsammans har de större massa, vilket enligt antagandet skulle ge snabbare fall. Men det långsammare föremålet skulle också hålla tillbaka det snabbare. Motsägelsen visar vad som brister i antagandet. Nära jordytan har fritt fall samma tyngdacceleration, oberoende av föremålets massa.</p>']
      },
      {
        title:'Hastighetsändring per sekund',
        label:'Genomarbetat exempel',
        body:`<p><i>a</i> betecknar medelaccelerationen över ett intervall, <i>Δv</i> hastighetsändringen och <i>Δt</i> tiden för ändringen. <i>v₀</i> är hastigheten vid början och <i>v₁</i> vid slutet av intervallet.</p>
         ${law}<p>Enheten blir (m/s)/s = m/s².</p>
         ${question('En vagn går från 3 till 15 m/s på 4 s. Hur mycket ändras hastigheten totalt och per sekund?')}`,
        side:"<figure class=\"panel chapter-figure\" id=\"accel-speed-change\" style=\"margin:0\"><svg viewBox=\"0 0 408 140\" role=\"img\" aria-label=\"Vagnens hastighet vid början och slutet av tidsintervallet\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M28 53H380 M28 125H380\" stroke=\"#173b48\" stroke-width=\"2\"/><g transform=\"translate(68 53)\"><rect x=\"-18\" y=\"-19\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#08788b\"/><circle cx=\"-11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/><circle cx=\"11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/></g><g transform=\"translate(68 125)\"><rect x=\"-18\" y=\"-19\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#08788b\"/><circle cx=\"-11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/><circle cx=\"11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/></g><path d=\"M98 36L140 36 M132.10175694298664 40.31482984743783L140 36L132.10175694298664 31.685170152562172\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3\"/><path d=\"M98 108L308 108 M300.10175694298664 112.31482984743782L308 108L300.10175694298664 103.68517015256218\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3\"/><text x=\"24\" y=\"19\">Start: 3 m/s</text><text x=\"24\" y=\"91\">Efter 4 s: 15 m/s</text></g></svg><figcaption>Pilarnas längder har samma hastighetsskala. Vagnens läge är schematiskt.</figcaption></figure>",
        steps:[`${eq(dv,v1+o('−')+v0,q(15,speed)+o('−')+q(3,speed),q(12,speed))}
          ${eq(a,f(dv,dt),f(q(12,speed),q(4,seconds)),q(3,acceleration))}
          <p>Medelaccelerationen är 3 m/s². Om accelerationen är konstant ökar hastigheten med 3 m/s varje sekund.</p>`]
      },
      {
        title:'Tecknet vid bromsning',
        label:'Elevernas tur',
        body:`<p>Rita en pil i vagnens positiva färdriktning innan du räknar.</p>
         ${question('Vagnen går från 12 till 4 m/s på 2 s. Räkna accelerationen. Hur kan hastigheten fortfarande vara positiv när accelerationen har ett annat tecken?')}`,
        side:"<figure class=\"panel chapter-figure\" id=\"accel-braking\" style=\"margin:0\"><svg viewBox=\"0 0 408 140\" role=\"img\" aria-label=\"Vagnens hastighet vid början och slutet av tidsintervallet\" style=\"display:block;width:100%;height:auto\"><g font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#173b48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M28 53H380 M28 125H380\" stroke=\"#173b48\" stroke-width=\"2\"/><g transform=\"translate(68 53)\"><rect x=\"-18\" y=\"-19\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#08788b\"/><circle cx=\"-11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/><circle cx=\"11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/></g><g transform=\"translate(68 125)\"><rect x=\"-18\" y=\"-19\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#08788b\"/><circle cx=\"-11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/><circle cx=\"11\" cy=\"-4\" r=\"4\" fill=\"#173b48\"/></g><path d=\"M98 36L266 36 M258.10175694298664 40.31482984743783L266 36L258.10175694298664 31.685170152562172\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3\"/><path d=\"M98 108L154 108 M146.10175694298664 112.31482984743782L154 108L146.10175694298664 103.68517015256218\" fill=\"none\" stroke=\"#08788b\" stroke-width=\"3\"/><text x=\"24\" y=\"19\">Start: 12 m/s</text><text x=\"24\" y=\"91\">Efter 2 s: 4 m/s</text></g></svg><figcaption>Pilarnas längder har samma hastighetsskala. Vagnens läge är schematiskt.</figcaption></figure>",
        steps:[`${eq(dv,q(4,speed)+o('−')+q(12,speed),q('−8',speed))}
          ${eq(a,f(q('−8',speed),q(2,seconds)),q('−4',acceleration))}
          <p>Den rör sig fortfarande framåt men hastigheten minskar.</p>`]
      },
      {
        title:'Fallet sekund för sekund',
        label:'Förutsäg och pröva',
        body:`<p>Tyngdaccelerationen <i>g</i> är cirka 9,82 m/s² nära jordytan. Välj nedåt som positiv riktning i modellen. Väljer du uppåt blir accelerationen −g.</p>
          <p>Vid konstant acceleration gäller ${'<i>v</i> = <i>v</i><sub>0</sub> + <i>at</i>'}, där <i>v</i> är hastigheten efter tiden <i>t</i>.</p>
          ${question('Gör ett överslag med g ≈ 10 m/s² för 1, 2 och 3 s. Är fallsträckan varje sekund lika stor? Pröva med reglaget.')}`,
        side:fallModel,
        steps:[`<p>Överslag för ett föremål som släpps från vila:</p>
         ${table(['Tid (s)','Fart (m/s)','Fallsträcka (m)'],[['0','0','0'],['1','10','5'],['2','20','20'],['3','30','45']])}
         <p>Medelfarten under sekunderna är 5, 15 och 25 m/s. Det ger först 5 m, sedan ytterligare 15 m och ytterligare 25 m. Hastigheten ökar lika mycket varje sekund. Fallsträckan gör det inte.</p>`]
      },
      socrative('203. Acceleration och v-t-graf','SOC-38479479')
    ],
    book:{
      exercisePages:'s. 62',
      body:'<p>Läs s. 58–62. Gör <strong>alla uppgifter 329–341</strong> på s. 62. Markera 330 om du löste den på bilden Elevernas tur. Gör klart resten hemma.</p><p>Inför nästa lektion kan du se <a href="https://youtu.be/uotOGiOCP2M">Hastighet-tid-graf</a> och <a href="https://youtu.be/1pI8b_B59Sk">Arean under v-t-grafen</a>.</p>',
      summary: [
        [4, 'Medelaccelerationen är Δv/Δt. Enheten är m/s².'],
        [5, 'Hastighetens och accelerationens tecken utgår från vald positiv riktning.'],
        [6, 'I fritt fall nära jordytan är accelerationen cirka 9,82 m/s² nedåt.']
      ]
    },
    connect
  });
})();
