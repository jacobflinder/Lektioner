(() => {
  'use strict';
  const { question, picture, diagram, socrative, decimal, publish } = window.Fy1Force;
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
      <title id="speed-energy-title">Två bilar med samma massa. Pilar för fart och, efter visning, staplar för rörelseenergi.</title>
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
    <button class="primary" type="button" aria-expanded="false">Visa energistaplarna</button>
    <output aria-live="polite"></output>
  </div>`;

  const airbag = `<div id="fall-energy" class="panel chapter-model">
    <svg viewBox="0 0 396 236" role="img" aria-labelledby="fall-energy-title">
      <title id="fall-energy-title">Fallet från plattformen till luftkuddens ovansida. Energistaplar kan visas för den valda höjden.</title>
      <path d="M29 39H147 M56 39v163 M104 40v140 M99 44l5-4 5 4 M99 176l5 4 5-4 M88 184H373" fill="none" stroke="#69868e" stroke-width="2"/>
      <path d="M147 39V180" fill="none" stroke="#69868e" stroke-width="1.5" stroke-dasharray="4 5"/>
      <rect x="114" y="184" width="67" height="22" rx="10" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
      <circle id="fall-position" cx="147" cy="39" r="8" fill="#173b48"/>
      <g fill="#173b48" font-family="system-ui" font-size="16">
        <text x="27" y="26">Start</text><text x="10" y="108">342 fot</text><text x="113" y="224">Luftkudde</text><text x="267" y="204">h = 0</text>
        <text x="274" y="43">Energi</text><text x="238" y="170">Eₚ</text><text x="324" y="170">Eₖ</text>
      </g>
      <path d="M212 147h149" stroke="#69868e" stroke-width="2"/>
      <path d="M212 57h149" stroke="#69868e" stroke-dasharray="4 5"/>
      <g id="fall-bars" hidden><rect id="fall-potential" x="227" width="40" fill="#ad531c"/><rect id="fall-kinetic" x="313" width="40" fill="#08788b"/></g>
      <rect id="fall-track" x="125" y="30" width="44" height="159" fill="transparent" cursor="pointer" aria-hidden="true"/>
    </svg>
    <label for="fall-height">Flytta markören längs fallet <strong id="fall-location"></strong></label>
    <input type="range" id="fall-height" min="0" max="100" step="25" value="0">
    <button type="button" class="primary" aria-expanded="false">Visa energin i figuren</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const speed = document.querySelector('#speed-energy'), speedInput = speed.querySelector('input');
    const speedButton = speed.querySelector('button');
    function updateSpeed() {
      const value = Number(speedInput.value), speedRatio = value / 90, energyRatio = speedRatio ** 2;
      const end = 108 + 82 * speedRatio, visible = speedButton.getAttribute('aria-expanded') === 'true';
      speed.querySelector('#comparison-speed-arrow').setAttribute('d', `M108 129H${end}m-9-5 9 5-9 5`);
      speed.querySelector('#comparison-speed-label').textContent = `${value} km/h`;
      speedInput.setAttribute('aria-valuetext',`${value} kilometer i timmen`);
      speed.querySelector('#comparison-energy-bar').setAttribute('width', 64 * energyRatio);
      speed.querySelector('#comparison-energy-label').textContent = `Eₖ₂ = ${decimal(energyRatio)} · Eₖ₁`;
      speed.querySelector('#comparison-energy-label').setAttribute('x', 108);
      speed.querySelector('#comparison-bars').toggleAttribute('hidden', !visible);
      speedButton.textContent = visible ? 'Dölj energistaplarna' : 'Visa energistaplarna';
      speed.querySelector('output').textContent = visible ? `Rörelseenergin är ${decimal(energyRatio)} gånger startvärdet.` : '';
    }

    const fall = document.querySelector('#fall-energy'), fallInput = fall.querySelector('input');
    const fallButton = fall.querySelector('button'), fallSvg = fall.querySelector('svg');
    fall.querySelector('#fall-track').addEventListener('click', event => {
      const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(fallSvg.getScreenCTM().inverse());
      const step = Math.max(0, Math.min(4, Math.round((point.y - 39)/141*4)));
      fallInput.value = String(step*25);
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
      fall.querySelector('#fall-bars').toggleAttribute('hidden', !visible);
      fallButton.textContent = visible ? 'Dölj energin i figuren' : 'Visa energin i figuren';
      fall.querySelector('output').textContent = visible ? `Lägesenergi ${potential} %. Rörelseenergi ${dropped} %. Summan är konstant.` : '';
    }

    for (const [panel, input, button, start, update] of [
      [speed,speedInput,speedButton,'90',updateSpeed],
      [fall,fallInput,fallButton,'0',updateFall]
    ]) {
      input.addEventListener('input', update);
      button.addEventListener('click', () => {
        button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
        update();
      });
      panel.closest('.slide').addEventListener('lesson:reset', () => {
        input.value = start;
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
        body:`<p>Bilarna har samma massa. Pilarna visar fart. Staplarna visar rörelseenergi när du öppnar kontrollen.</p>${question('Ställ den andra bilen på dubbla farten. Sätt in v₂ = 2v₁ i Eₖ. Gissa hur lång den andra energistapeln blir och visa staplarna.')}`,
        side:speedPanel,
        steps:['<p>E<sub>k,1</sub> = mv<sub>1</sub>²/2 och v<sub>2</sub> = 2v<sub>1</sub>.</p><p>E<sub>k,2</sub> = m(2v<sub>1</sub>)²/2 = 2² · mv<sub>1</sub>²/2 = 4E<sub>k,1</sub>.</p>']},
      {title:'Flytta markören genom fallet',label:'Förutsäg och pröva',
        body:`<p>E<sub>p</sub> = mgh. Mekanisk energi är E<sub>p</sub> + E<sub>k</sub>. Den bevaras om vi försummar luftmotståndet under fallet. Energi kan omvandlas mellan former. Systemets totala energi bevaras.</p>${question('Klicka längs fallinjen eller använd reglaget. Förutsäg var energistaplarna är lika höga. Visa energin och förklara vad som händer med summan.')}`,
        side:airbag},
      {title:'Farten precis före luftkudden',label:'Genomarbetat originalexempel',
        body:`<p>Kranen lyfter den som hoppar. Starten är 342 fot ovanför luftkudden och 1 fot = 0,3048 m. Startfarten är noll. Sätt h = 0 vid kuddens ovansida.</p>${question('Rita de två lägena och märk ut vilken energiform som finns i varje. Skriv energisambandet innan du räknar ut farten.')}`,
        side:picture(`<svg viewBox="0 0 396 156" role="img" aria-label="Läge 1 vid plattformen, 342 fot över luftkudden. Läge 2 precis före luftkudden, där nivån är noll.">
          <path d="M46 34h94 M61 34v98 M162 36v75 M171 36h-18 M171 111h-18 M86 115h102" fill="none" stroke="#69868e" stroke-width="2"/>
          <rect x="104" y="115" width="70" height="16" rx="7" fill="#c7e1e8" stroke="#08788b" stroke-width="2"/>
          <circle cx="132" cy="24" r="6" fill="#173b48"/><circle cx="132" cy="103" r="6" fill="#173b48"/>
          <g fill="#173b48" font-family="system-ui" font-size="16"><text x="185" y="32">Läge 1 · v₁ = 0</text><text x="176" y="77">342 fot</text><text x="193" y="117">Läge 2 · h₂ = 0</text></g>
        </svg>`, 'Beräkna farten i läge 2, precis före kontakten.'),
        steps:['<p>h = 342 · 0,3048 m = 104,2416 m.</p><p>E<sub>1</sub> = mgh och E<sub>2</sub> = mv²/2.</p>','<p>E<sub>1</sub> = E<sub>2</sub> ger mgh = mv²/2.</p><p>Förkorta m och multiplicera båda led med 2. Då blir 2gh = v².</p>','<p>v = √(2gh) = √(2 · 9,8 · 104,2416) m/s ≈ 45 m/s.</p><p>Luftmotståndet gör den verkliga farten lägre. En del av den mekaniska energin omvandlas till bland annat termisk energi.</p>']},
      socrative('502. Energiprincipen','SOC-34458172')
    ],
    book:{exercisePages:'s. 174',body:'<p>Läs s. 168–174 och gör <strong>alla uppgifter 515–524</strong> på s. 174. Börja med 515–517 och fortsätt med 518–524. Rita gärna före och efter och markera nollnivån där lägesenergin ändras. Gör klart återstående arbete hemma.</p><p>Repetera med <a href="https://youtu.be/7jbLIwLAawk">Lägesenergi</a> eller <a href="https://youtu.be/NDS9sxD1sAw">Rörelseenergi och energiprincipen</a>.</p>',
      summary:[[3,'Härled Eₖ = mv²/2 från arbetet.'],[5,'En dubblerad fart ger fyra gånger så stor rörelseenergi.'],[6,'Mekanisk energi är summan av läges- och rörelseenergi.'],[7,'Skriv energin i två lägen och välj nollnivå.']]},
    connect
  });
})();
