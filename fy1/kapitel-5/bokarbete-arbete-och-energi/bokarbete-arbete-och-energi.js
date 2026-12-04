(() => {
  'use strict';
  const { question, graph, picture, decimal, publish } = window.Fy1Force;
  const links = '../arbete-och-energi/';
  const pull = `<div id="review-pull" class="panel chapter-model">
    <svg viewBox="0 0 396 197" role="img" aria-labelledby="review-pull-title">
      <title id="review-pull-title">En pulka dras med en kraft som kan riktas från vågrätt till lodrätt</title>
      <defs>
        <marker id="review-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0l10 5-10 5Z" fill="#08788b"/></marker>
        <marker id="review-motion" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#ad531c"/></marker>
      </defs>
      <path d="M26 143h338 M46 130q39 26 88 0" fill="none" stroke="#69868e" stroke-width="3"/>
      <rect x="58" y="96" width="56" height="31" rx="8" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
      <path id="review-angle" fill="none" stroke="#69868e" stroke-width="1.5"/>
      <path id="review-projection" fill="none" stroke="#314b88" stroke-width="2" stroke-dasharray="5 5" hidden/>
      <line id="review-force" x1="129" y1="121" stroke="#08788b" stroke-width="4" marker-end="url(#review-arrow)"/>
      <path d="M86 162h194" fill="none" stroke="#ad531c" stroke-width="3" marker-end="url(#review-motion)"/>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text id="review-force-label">20 N</text><text x="142" y="188">Förflyttning 3,0 m</text>
      </g>
    </svg>
    <label for="review-angle-control">Dragkraftens vinkel <strong id="review-angle-value"></strong></label>
    <input id="review-angle-control" type="range" min="0" max="90" step="15" value="0">
    <button class="primary" type="button" aria-expanded="false">Visa komposanten och arbetet</button>
    <output aria-live="polite"></output>
  </div>`;
  const spring = graph({
    id:'review-spring-graph',title:'Kraften stiger från 0 till 16 N när fjädern förlängs 0,20 m',
    xMax:.2,yMax:16,xTicks:[0,.05,.1,.15,.2],yTicks:[0,4,8,12,16],xLabel:'s (m)',yLabel:'Fₛ (N)',path:[[0,0],[.2,16]],
    overlay:({poly})=>`<polygon points="${poly([[0,0],[.2,16],[.2,0]])}" fill="#bddbe3" hidden id="review-spring-area"/>`
  });
  const springModel = `<div id="review-spring" class="panel chapter-model">${spring.svg}
    <button class="primary" type="button" aria-expanded="false">Markera arean</button>
    <output aria-live="polite"></output>
  </div>`;

  const shelves = picture(`<svg viewBox="0 0 396 196" role="img" aria-label="Två hyllor ligger 0,50 respektive 1,50 meter över golvet. En låda flyttas från den lägre till den högre.">
    <path d="M33 166H366 M58 123H169 M242 40H347 M132 123v43 M310 40v126" fill="none" stroke="#69868e" stroke-width="2"/>
    <rect x="72" y="96" width="44" height="27" rx="4" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
    <rect x="258" y="13" width="44" height="27" rx="4" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
    <path d="M156 121l74-70m-11 0h11v11" fill="none" stroke="#ad531c" stroke-width="3"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="60" y="147">0,50 m</text><text x="248" y="121">1,50 m</text><text x="35" y="190">Golv</text></g>
  </svg>`, 'Båda höjderna är mätta från golvet.');

  function connect() {
    const panel = document.querySelector('#review-pull');
    const input = panel.querySelector('input'), answer = panel.querySelector('button');
    const arrow = panel.querySelector('#review-force'), label = panel.querySelector('#review-force-label');
    const guide = panel.querySelector('#review-projection'), arc = panel.querySelector('#review-angle');
    const angleReadout = panel.querySelector('#review-angle-value'), result = panel.querySelector('output');
    let showWork = false;

    function updatePull() {
      const degrees = Number(input.value), alpha = degrees * Math.PI / 180;
      const cos = degrees === 90 ? 0 : Math.cos(alpha), sin = Math.sin(alpha);
      const x = 129 + 103 * cos, y = 121 - 103 * sin;
      arrow.setAttribute('x2', x);
      arrow.setAttribute('y2', y);
      label.setAttribute('x', x + 9);
      label.setAttribute('y', Math.max(23,y - 9));
      guide.setAttribute('d', `M${x} ${y}V121H129`);
      guide.toggleAttribute('hidden', !showWork || degrees === 0 || degrees === 90);
      arc.setAttribute('d',degrees ? `M161 121A32 32 0 0 0 ${129 + 32*cos} ${121 - 32*sin}` : '');
      angleReadout.textContent = `${degrees}°`;
      input.setAttribute('aria-valuetext', `${degrees} grader`);
      answer.setAttribute('aria-expanded', showWork);
      answer.textContent = showWork ? 'Dölj komposanten och arbetet' : 'Visa komposanten och arbetet';
      result.textContent = showWork ? `Fₛ = ${decimal(20*cos)} N. W = ${decimal(60*cos)} J.` : '';
    }

    input.addEventListener('input', () => { showWork = false; updatePull(); });
    answer.addEventListener('click', () => { showWork = !showWork; updatePull(); });
    panel.closest('.slide').addEventListener('lesson:reset', () => { input.value = '0'; showWork = false; updatePull(); });
    updatePull();

    const springPanel = document.querySelector('#review-spring'), shade = springPanel.querySelector('button');
    function updateArea(visible) {
      springPanel.querySelector('#review-spring-area').toggleAttribute('hidden', !visible);
      shade.setAttribute('aria-expanded', visible);
      shade.textContent = visible ? 'Dölj arean' : 'Markera arean';
      springPanel.querySelector('output').textContent = visible ? 'W = 0,20 m · 16 N / 2 = 1,6 J.' : '';
    }
    shade.addEventListener('click', () => updateArea(shade.getAttribute('aria-expanded') === 'false'));
    springPanel.closest('.slide').addEventListener('lesson:reset', () => updateArea(false));
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',
    title:'Bokarbete, Socrative och fotad uppgift',
    goals:[
      {text:'Välja kraftkomposanten längs förflyttningen när du beräknar arbete.',exercises:'502–504 och 506.',check:'När är arbetet noll trots att kraften verkar och föremålet förflyttas?',answer:'<p>När kraften är vinkelrät mot förflyttningen är komposanten i rörelsens riktning noll.</p>'},
      {text:'Rita en kraftgraf och bestämma arbetet med grafens area.',exercises:'510 a–b.',check:'Vilka enheter har grafens två axlar? Vilken enhet får arean?',answer:'<p>Newton och meter. Areans enhet blir Nm = J.</p>'},
      {text:'Visa hur en höjdändring påverkar lägesenergin.',exercises:'507–509, 512 och 514.',check:'Hur ändras lägesenergin när en väska på 2,0 kg lyfts 0,50 m?',answer:'<p>ΔE<sub>p</sub> = mgΔh = 2,0 · 9,82 · 0,50 J ≈ 9,8 J.</p>'}
    ],
    start:{title:'Var fastnar du?',body:question('Öppna s. 167. Välj en av dina uppgifter och ringa in det du vill träna på. Är det dragriktningen, grafen eller höjdskillnaden?')},
    activity:[
      {title:'Vrid dragkraften',label:'Förutsäg och pröva',
        body:`<p>Arbetet är W = F<sub>s</sub>Δs. Den bruna pilen visar förflyttningen.</p>${question('Ställ in 0°, 60° och 90°. Förutsäg arbetet i varje läge och visa sedan kraftens komposant för att kontrollera.')}`,
        side:pull},
      {title:'Hitta arbetet i grafen',label:'Rita och kontrollera',
        body:`<p>Grafen visar kraft i newton mot förlängning i meter. Arean under linjen ger arbetet.</p>${question('Rita av grafen och markera var du hittar arbetet. Beräkna arean och tryck sedan på Markera arean.')}`,
        side:springModel},
      {title:'Vilken höjd behöver du?',label:'Jämför lösningar',
        body:`${question('Markera h₁, h₂ och Δh i en egen skiss. Jämför i par. Vilken längd avgör ändringen i lägesenergi?')}`,
        side:shelves,
        steps:['<p>Höjdskillnaden är 1,50 m − 0,50 m = 1,00 m. Förändringen är ΔE<sub>p</sub> = mgΔh. Räknar du från en annan nollnivå blir skillnaden fortfarande 1,00 m.</p>']},
      {title:'Socrative och gemensam genomgång',label:'Svara och jämför',
        body:`<p>Öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren har startat aktiviteten i klassens rum.</p>${question('Motivera ett svar för din granne. Välj en fråga där ni tänkte olika och jämför vilka storheter och enheter ni använde.')}`},
      {title:'Vad ska synas på fotot?',label:'Förbered redovisningen',
        body:`<p>Använd uppgift 510. Visa grafen i a och areaberäkningen i b. Markera området du räknar på, skriv enheter och avsluta med ett svar.</p>${question('Byt lösning med en kamrat. Kan ni följa varandras uträkning direkt från grafen? Lägg till den markering eller enhet som saknas.')}`}
    ],
    book:{exercisePages:'s. 167',body:`<p>Gör klart <strong>alla uppgifter 501–514</strong> på s. 167. Börja med de du markerade vid starten. Fotografera hela din lösning på <strong>510 a–b</strong> och lämna in enligt lärarens anvisning. Gör klart återstående bokuppgifter hemma.</p><p><a href="${links}">Öppna genomgången Arbete och energi</a></p>`,
      summary:[[2,'Använd kraftens komposant längs förflyttningen.'],[3,'Arean under F–s-grafen ger arbetet.'],[4,'Höjdskillnaden avgör ändringen i lägesenergi.']]},
    connect
  });
})();
