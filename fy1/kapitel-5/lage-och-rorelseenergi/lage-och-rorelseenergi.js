(() => {
  'use strict';
  const { question, picture, diagram, socrative, decimal, publish, n, v, u, o, f, p, sub, eq, mul, quantity } = window.Fy1Force;
  const videoTitle = 'Highest air bag dive';
  const videoId = '3KwyftaLT-k';
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const m = v('m'), g = v('g'), h = v('h');
  const speedAt = i => sub(v('v'), i);
  const energyAt = i => sub(v('E'), i);
  const square = base => p(base, n(2));
  const rootOf = value => `<msqrt>${value}</msqrt>`;
  const meters = u('m'), feet = u('fot'), seconds = u('s');
  const speedUnit = f(meters, seconds), gravityUnit = f(meters, square(seconds));
  const kinetic = speed => f(m + square(speed), n(2));
  const film = `<div class="airbag-film">
    <div id="airbag-player" class="airbag-player">
      <button type="button" class="primary"><span aria-hidden="true">▶</span> Spela ${videoTitle}</button>
    </div>
    <p><a href="${watchUrl}" target="_blank" rel="noopener">Öppna ${videoTitle} på YouTube</a></p>
  </div>`;
  const box = picture(diagram({
    id:'kinetic-box',title:'En låda startar i vila och accelererar åt höger under sträckan Δs',origin:[91,105],height:183,
    backdrop:`<path d="M38 131H362 M91 151v13h194v-13" fill="none" stroke="#69868e" stroke-width="2"/>
      <rect x="59" y="81" width="64" height="50" rx="5" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
      <rect x="253" y="81" width="64" height="50" rx="5" fill="#e6eff1" stroke="#69868e" stroke-width="2" stroke-dasharray="5 4"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="60" y="65">v₀ = 0</text><text x="253" y="65">Slutfart v</text><text x="173" y="151">Δs</text></g>`,
    vectors:[{to:[186,105],label:'Fₛ',at:[155,94]}]
  }), 'Fₛ är resultanten längs förflyttningen.');
  const car = `<path d="M0 32h7l12-16h43l17 16h14v19H0Z" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/><circle cx="19" cy="51" r="8" fill="#173b48"/><circle cx="74" cy="51" r="8" fill="#173b48"/>`;
  const carExample = picture(`<svg viewBox="0 0 396 170" role="img" aria-label="Bilen har massan 1 000 kilogram och farten 90 kilometer i timmen">
    <path d="M23 119h350" stroke="#69868e" stroke-width="2"/>
    <g transform="translate(77 53) scale(1.1)">${car}</g>
    <path d="M181 98h120m-11-7 11 7-11 7" fill="none" stroke="#08788b" stroke-width="3"/>
    <g fill="#173b48" font-family="system-ui" font-size="18"><text x="198" y="84">90 km/h</text><text x="76" y="144">m = 1 000 kg</text></g>
  </svg>`, 'Omvandla farten till m/s.');

  const speedPanel = `<div id="speed-energy" class="panel chapter-model">
    <svg viewBox="0 0 396 192" role="img" aria-labelledby="speed-energy-title">
      <title id="speed-energy-title">Två bilar med samma massa. Pilar för fart och proportionella staplar för rörelseenergi.</title>
      <g transform="translate(19 19) scale(.8)">${car}</g><g transform="translate(19 102) scale(.8)">${car}</g>
      <path d="M108 46h82m-9-5 9 5-9 5" fill="none" stroke="#08788b" stroke-width="3"/>
      <path id="comparison-speed-arrow" fill="none" stroke="#08788b" stroke-width="3"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="108" y="31">90 km/h</text><text x="108" y="114" id="comparison-speed-label"></text></g>
      <g id="comparison-bars" hidden>
        <rect x="108" y="63" width="64" height="16" rx="4" fill="#314b88"/>
        <rect id="comparison-energy-bar" x="108" y="146" height="16" rx="4" fill="#314b88"/>
        <g fill="#173b48" font-family="system-ui" font-size="16"><text x="179" y="77">Eₖ₁</text><text id="comparison-energy-label" y="183"></text></g>
      </g>
    </svg>
    <label for="car-speed">Ändra den andra bilens fart</label>
    <input id="car-speed" type="range" min="90" max="180" step="15" value="90">
    <button class="primary" type="button" aria-expanded="false">Visa beräkningen</button>
    <output aria-live="polite"></output>
  </div>`;

  const airbag = `<div id="fall-energy" class="panel chapter-model">
    <svg viewBox="0 0 396 236" role="img" aria-labelledby="fall-energy-title">
      <title id="fall-energy-title">Fallet från plattformen till luftkuddens ovansida. Energistaplar kan visas för den valda höjden.</title>
      <path d="M29 39H147 M104 40v144 M99 44l5-4 5 4 M99 176l5 4 5-4 M88 184H373" fill="none" stroke="#69868e" stroke-width="2"/>
      <path d="M147 39V180" fill="none" stroke="#69868e" stroke-width="1.5" stroke-dasharray="4 5"/>
      <rect x="114" y="184" width="67" height="22" rx="10" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
      <circle id="fall-position" cx="147" cy="39" r="8" fill="#173b48"/>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text x="27" y="26">Start</text><text x="36" y="108">342 fot</text><text x="113" y="224">Luftkudde</text><text x="267" y="204">h = 0</text>
        <text x="274" y="43">Energi</text><text x="238" y="170">Eₚ</text><text x="324" y="170">Eₖ</text>
      </g>
      <path d="M212 147h149" stroke="#69868e" stroke-width="2"/>
      <path d="M212 57h149" stroke="#69868e" stroke-dasharray="4 5"/>
      <g id="fall-bars" hidden><rect id="fall-potential" x="227" width="40" fill="#ad531c"/><rect id="fall-kinetic" x="313" width="40" fill="#08788b"/></g>
      <rect id="fall-track" x="125" y="30" width="44" height="159" fill="transparent" cursor="pointer" aria-hidden="true"/>
    </svg>
    <label for="fall-height">Flytta markören längs fallet <strong id="fall-location"></strong></label>
    <input type="range" id="fall-height" min="0" max="100" step="25" value="0">
    <button type="button" class="primary" aria-expanded="false">Visa energivärdena</button>
    <output aria-live="polite"></output>
  </div>`;

  function connectVideo() {
    const host = document.querySelector('#airbag-player');
    const slide = host.closest('.slide');
    const play = host.querySelector('button');
    function stop() {
      host.querySelector('iframe')?.remove();
      play.hidden = false;
    }
    play.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = videoTitle;
      frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      play.hidden = true;
      host.append(frame);
      frame.focus();
    });
    slide.addEventListener('lesson:reset', stop);
    new MutationObserver(() => {
      if (!slide.classList.contains('active')) stop();
    }).observe(slide, {attributes:true, attributeFilter:['class']});
  }

  function connect() {
    connectVideo();
    const speed = document.querySelector('#speed-energy'), speedInput = speed.querySelector('input');
    const speedButton = speed.querySelector('button');
    let speedExplored=false, fallExplored=false;
    function updateSpeed() {
      const value = Number(speedInput.value), speedRatio = value / 90, energyRatio = speedRatio ** 2;
      const end = 108 + 82 * speedRatio, visible = speedButton.getAttribute('aria-expanded') === 'true';
      speed.querySelector('#comparison-speed-arrow').setAttribute('d', `M108 129H${end}m-9-5 9 5-9 5`);
      window.Fy1Force.energyMath.set(speed.querySelector('#comparison-speed-label'),`${value} km/h`);
      speedInput.setAttribute('aria-valuetext',`${value} kilometer i timmen`);
      speed.querySelector('#comparison-energy-bar').setAttribute('width', 64 * energyRatio);
      window.Fy1Force.energyMath.set(speed.querySelector('#comparison-energy-label'),`Eₖ₂ = ${decimal(energyRatio)} · Eₖ₁`);
      window.Fy1Force.moveLabel(speed.querySelector('#comparison-energy-label'),108,null);
      speed.querySelector('#comparison-bars').toggleAttribute('hidden', !(visible||speedExplored));
      speed.querySelector('#comparison-energy-label').toggleAttribute('hidden', !visible);
      speedButton.textContent = visible ? 'Dölj beräkningen' : 'Visa beräkningen';
      speed.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(visible ? `Rörelseenergin är ${decimal(energyRatio)} gånger startvärdet.` : '');
    }

    const fall = document.querySelector('#fall-energy'), fallInput = fall.querySelector('input');
    const fallButton = fall.querySelector('button'), fallSvg = fall.querySelector('svg');
    fall.querySelector('#fall-track').addEventListener('click', event => {
      const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(fallSvg.getScreenCTM().inverse());
      const step = Math.max(0, Math.min(4, Math.round((point.y - 39)/141*4)));
      fallInput.value = String(step*25);
      fallExplored=true;fallButton.setAttribute('aria-expanded','false');
      updateFall();
    });
    function updateFall() {
      const dropped = Number(fallInput.value), visible = fallButton.getAttribute('aria-expanded') === 'true';
      const potential = 100 - dropped;
      const place = dropped === 0 ? 'vid starten' : dropped === 100 ? 'vid luftkudden' : `${dropped} % av fallhöjden`;
      fall.querySelector('#fall-position').setAttribute('cy', 39 + 141 * dropped / 100);
      fall.querySelector('#fall-location').textContent = place;
      fallInput.setAttribute('aria-valuetext',place);
      for (const [id, fraction] of [['fall-potential',potential],['fall-kinetic',dropped]]) {
        const bar = fall.querySelector('#' + id), height = 90 * fraction / 100;
        bar.setAttribute('height', height);
        bar.setAttribute('y', 147 - height);
      }
      fall.querySelector('#fall-bars').toggleAttribute('hidden', !(visible||fallExplored));
      fallButton.textContent = visible ? 'Dölj energivärdena' : 'Visa energivärdena';
      fall.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(visible ? `Lägesenergi ${potential} %. Rörelseenergi ${dropped} %. Summan är konstant.` : '');
    }

    for (const [panel, input, button, start, update] of [
      [speed,speedInput,speedButton,'90',updateSpeed],
      [fall,fallInput,fallButton,'0',updateFall]
    ]) {
      input.addEventListener('input',()=>{if(panel===speed)speedExplored=true;else fallExplored=true;button.setAttribute('aria-expanded','false');update();});
      button.addEventListener('click', () => {
        button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
        update();
      });
      panel.closest('.slide').addEventListener('lesson:reset', () => {
        input.value = start;
        if(panel===speed)speedExplored=false;else fallExplored=false;
        button.setAttribute('aria-expanded','false');
        update();
      });
      update();
    }
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',
    title:'Läges- och rörelseenergi',
    goals:[
      {text:'Härleda rörelseenergin från arbetet på ett föremål som startar i vila.',exercises:'515 a och 523.',check:'Vad ersätter du Fₛ, Δs och at med i härledningen från W = FₛΔs?',answer:'<p>Fₛ = ma. Från vila är Δs = at²/2 och v = at, så W = m(at)²/2 = mv²/2.</p>'},
      {text:'Beräkna rörelseenergi och förklara hur den beror på farten.',exercises:'517, 519 och 521.',check:'Hur ändras rörelseenergin om samma föremål får dubbelt så stor fart?',answer:'<p>m(2v)²/2 = 4 · mv²/2. Rörelseenergin blir fyra gånger så stor.</p>'},
      {text:'Använda energiprincipen för att jämföra läges- och rörelseenergi i två lägen.',exercises:'515 b, 516, 518, 520, 522 och 524.',check:'En boll släpps från vila. Välj den lägsta punkten som nollnivå och skriv energisambandet om luftmotståndet försummas.',answer:'<p>E<sub>p,1</sub> + E<sub>k,1</sub> = E<sub>p,2</sub> + E<sub>k,2</sub>. Från vila till nollnivån blir det mgh = mv²/2.</p>'}
    ],
    start:{title:'När ändrar arbete energin?',body:question('Tänk på att gå uppför en trappa, börja springa eller gnugga händerna. Vilken energi ökar i varje fall? Välj ett exempel och förklara vilket arbete som görs.')},
    activity:[
      {title:'Från vila till fart',label:'Läs figuren och välj samband',
        body:`<p>Arbete överför energi. Energi är förmågan att utföra arbete. Lådan startar från vila och den resulterande kraften F<sub>s</sub> är konstant längs Δs.</p><p>W = F<sub>s</sub>Δs<br>F<sub>s</sub> = ma<br>Δs = v<sub>0</sub>t + at²/2<br>v = v<sub>0</sub> + at</p>${question('Vilken term blir noll när lådan startar? Peka ut vad som motsvarar Δs och Fₛ i figuren.')}`,
        side:box},
      {title:'Härled rörelseenergin',label:'Fyll i kedjan',
        body:`<p>Rörelseenergi, E<sub>k</sub>, är energin som hör till föremålets rörelse. Från vila är E<sub>k</sub> lika med nettokraftens arbete.</p>${question('Sätt in Fₛ och Δs i arbetsformeln. Ringa in den del som kan ersättas med slutfarten v.')}`,
        side:box.replaceAll('kinetic-box','kinetic-box-derivation'),
        steps:['<p>v<sub>0</sub> = 0 ger Δs = at²/2 och v = at.</p><p>W = F<sub>s</sub>Δs = ma · at²/2.</p>','<p>W = ma²t²/2 = m(at)²/2 = mv²/2.</p><p>E<sub>k</sub> = mv²/2. Enheten är joule, J.</p>']},
      {title:'Bilens rörelseenergi',label:'Genomarbetat originalexempel',
        body:`<p>Beräkna E<sub>k</sub> = mv²/2 med massan i kg och farten i m/s.</p>${question('Omvandla först farten i figuren. Beräkna rörelseenergin och skriv resultatet i MJ med två värdesiffror.')}`,
        side:carExample,
        steps:['<p>v = (90/3,6) m/s = 25 m/s.</p>','<p>E<sub>k</sub> = mv²/2 = (1 000 · 25²)/2 J = 312 500 J ≈ 0,31 MJ.</p>']},
      {title:'Dubbla farten',label:'Elevernas tur',
        body:`<p>Bilarna har samma massa. Pilarna visar fart. När du ändrar farten följer energistaplarna med direkt.</p>${question('Förutsäg hur lång energistapeln blir vid dubbel fart. Ställ sedan in dubbla farten och jämför. Sätt in v₂ = 2v₁ i Eₖ och kontrollera beräkningen.')}`,
        side:speedPanel,
        steps:['<p>E<sub>k,1</sub> = mv<sub>1</sub>²/2 och v<sub>2</sub> = 2v<sub>1</sub>.</p><p>E<sub>k,2</sub> = m(2v<sub>1</sub>)²/2 = 2² · mv<sub>1</sub>²/2 = 4E<sub>k,1</sub>.</p>']},
      {title:'Se hoppet mot luftkudden',label:'Film och observation',
        body:`${question('Följ Stig från plattformen till luftkudden. När är farten störst? Var befinner han sig då?')}${film}`},
      {title:'Hur ändras energin under fallet?',label:'Förutsäg och pröva',
        body:`<p>Lägesenergin är <i>E</i><sub>p</sub> = <i>mgh</i>. Summan <i>E</i><sub>p</sub> + <i>E</i><sub>k</sub> bevaras när vi försummar luftmotståndet.</p>${question('Hitta läget i figuren där du såg störst fart i filmen. Förutsäg sedan var energistaplarna är lika höga. Klicka längs fallinjen för att se energins fördelning. Visa energivärdena för att kontrollera.')}`,
        side:airbag},
      {title:'Farten precis före luftkudden',label:'Genomarbetat originalexempel',
        body:`<p>Fallet från plattformen till luftkudden är 342 fot. Sätt nollnivån vid kuddens ovansida och försumma luftmotståndet.</p>
          <div class="chapter-columns fall-givens">${eq(quantity(1,feet),quantity('0,3048',meters))}${eq(g,quantity('9,8',gravityUnit))}</div>
          ${question('Märk ut energiformen i de två lägena. Skriv energisambandet och beräkna farten precis före luftkudden.')}`,
        side:picture(`<svg viewBox="0 0 396 156" role="img" aria-label="Läge 1 vid plattformen, 342 fot över luftkudden. Läge 2 precis före luftkudden, där nivån är noll.">
          <path d="M46 34h94 M61 34v98 M162 36v75 M171 36h-18 M171 111h-18 M86 115h102" fill="none" stroke="#69868e" stroke-width="2"/>
          <rect x="104" y="115" width="70" height="16" rx="7" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
          <circle cx="132" cy="24" r="6" fill="#173b48"/><circle cx="132" cy="103" r="6" fill="#173b48"/>
          <g fill="#173b48" font-family="system-ui" font-size="16"><text x="185" y="32">Läge 1 · v₁ = 0</text><text x="176" y="77">342 fot</text><text x="193" y="117">Läge 2 · h₂ = 0</text></g>
        </svg>`, 'Sökt fart är v₂ i läge 2.'),
        steps:[
          `<div class="fall-calculation"><p><strong>Omvandla höjden.</strong></p>
            ${eq(h,mul(quantity(342,feet),quantity('0,3048',f(meters,feet))))}
            ${eq(h,quantity('104,2416',meters))}</div>`,
          `<div class="fall-calculation"><p><strong>Jämför energin i de två lägena.</strong></p>
            <div class="chapter-columns fall-states">
              <div><p>Läge 1 · På plattformen</p>${eq(energyAt(1),m+g+h)}</div>
              <div><p>Läge 2 · Vid luftkudden</p>${eq(energyAt(2),kinetic(speedAt(2)))}</div>
            </div>
            ${eq(energyAt(1),energyAt(2))}
            ${eq(m+g+h,kinetic(speedAt(2)))}
            <p>Förkorta med <i>m</i> och multiplicera båda leden med 2.</p>
            ${eq(n(2)+g+h,square(speedAt(2)))}</div>`,
          `<div class="fall-calculation"><p><strong>Lös ut farten.</strong></p>
            ${eq(speedAt(2),rootOf(n(2)+g+h))}
            ${eq(speedAt(2),rootOf(mul(n(2),n('9,8'),n('104,2416')))+'<mspace width=".24em"/>'+speedUnit)}
            <div class="fall-answer">${eq(speedAt(2)+o('≈')+quantity(45,speedUnit))}</div>
            <p>Med luftmotstånd överförs en del av den mekaniska energin till omgivningen. Farten före luftkudden blir lägre.</p></div>`
        ]},
      socrative('502. Energiprincipen','SOC-34458172')
    ],
    book:{exercisePages:'s. 174',body:'<p>Läs s. 168–174 och gör <strong>alla uppgifter 515–524</strong> på s. 174. Börja med 515–517 och fortsätt med 518–524. Rita gärna före och efter och markera nollnivån där lägesenergin ändras. Gör klart återstående arbete hemma.</p><p>Repetera med <a href="https://youtu.be/7jbLIwLAawk">Lägesenergi</a> eller <a href="https://youtu.be/NDS9sxD1sAw">Rörelseenergi och energiprincipen</a>.</p>',
      summary:[[3,'Härled Eₖ = mv²/2 från arbetet.'],[5,'En dubblerad fart ger fyra gånger så stor rörelseenergi.'],[7,'Mekanisk energi är summan av läges- och rörelseenergi.'],[8,'Skriv energin i två lägen och välj nollnivå.']]},
    connect
  });
})();
