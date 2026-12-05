(() => {
  'use strict';
  const { question, graph, publish } = window.Fy1Force;
  const motion = graph({
    id:'check-motion', title:'Hastighet från start till åtta sekunder',
    xMax:8, yMax:32, xTicks:[0,2,4,6,8], yTicks:[0,4,12,20,28], yLabel:'v (m/s)',
    overlay:'<polyline id="practice-speed" fill="none" stroke="#08788b" stroke-width="4"/><polygon id="practice-base" fill="#bddbe3" fill-opacity=".72" hidden="hidden"/><polygon id="practice-change" fill="#f3c6a9" fill-opacity=".72" hidden="hidden"/>'
  });
  const practice = `<div id="motion-practice" class="panel chapter-model">${motion.svg}<label for="practice-type">Rörelse</label>
    <select id="practice-type"><option value="0">Konstant hastighet</option><option value="3">Konstant acceleration</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa förflyttningen</button><output aria-live="polite"></output>
  </div>`;

  function connect() {
    const model = document.querySelector('#motion-practice'), select = model.querySelector('select');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const speed = model.querySelector('#practice-speed');
    const base = model.querySelector('#practice-base'), change = model.querySelector('#practice-change');
    base.setAttribute('points', motion.poly([[0,0],[0,4],[8,4],[8,0]]));
    let shown = false;

    function update() {
      const acceleration = Number(select.value), finalSpeed = 4 + 8 * acceleration;
      speed.setAttribute('points', motion.poly([[0,4],[8,finalSpeed]]));
      change.setAttribute('points', motion.poly([[0,4],[8,4],[8,finalSpeed]]));
      base.toggleAttribute('hidden', !shown);
      change.toggleAttribute('hidden', !shown || acceleration === 0);
      button.setAttribute('aria-expanded', shown);
      button.textContent = shown ? 'Dölj förflyttningen' : 'Visa förflyttningen';
      output.textContent = shown ? `Hastigheten efter 8 s är ${finalSpeed} m/s. Arean är 32 m${acceleration ? ' + 96 m = 128 m' : ''}.` : '';
    }
    select.addEventListener('change', () => { shown = false; update(); });
    button.addEventListener('click', () => { shown = !shown; update(); });
    model.closest('.slide').addEventListener('lesson:reset', () => { shown = false; select.value = '0'; update(); });
    update();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Extra övning – Newtons första och andra lag',
    goals:[
      {
        text:'Förklara om en hastighet ändras utifrån kraftresultanten.',
        exercises:'402, 404–409, 420 och 422.',
        check:'En låda glider rakt fram med konstant hastighet medan någon drar den med 12 N. Hur stor är friktionen?',
        answer:'<p>12 N bakåt. Hastigheten är konstant och kraftresultanten är noll.</p>'
      },
      {
        text:'Rita kraftfiguren och använda kraftlagen med en tydlig riktning och rätt enheter.',
        exercises:'401, 403, 410–414, 418, 423–425 och fördjupning 488–489.',
        check:'En kraft på 10 N pekar åt höger och en på 4 N åt vänster. Massan är 3,0 kg. Beräkna accelerationen.',
        answer:'<p>Välj höger som positivt. Fᵣₑₛ = 10 − 4 = 6 N. a = 6 N / 3,0 kg = 2,0 m/s² åt höger.</p>'
      },
      {
        text:'Koppla en kraftberäkning till acceleration, hastighet och förflyttning.',
        exercises:'414, 416–417, 419, 421–422 och 424.',
        check:'Ett föremål på 2 kg accelererar från vila med en resultant på 4 N under 3 s. Hur stor blir hastigheten?',
        answer:'<p>a = 4 N / 2 kg = 2 m/s². Med start från vila blir v = at = 2 m/s² · 3 s = 6 m/s.</p>'
      }
    ],
    start:{
      title:'Vilket steg behöver du träna på?',
      body:question('Välj en av dina tidigare uppgifter 401–425. Markera var det tog stopp. Var det figuren, kraftresultanten, sambandet eller kontrollen av svaret? Berätta för en kamrat.')
    },
    activity:[
      {
        title:'Massa och tyngd på jorden och månen',
        label:'Kort repetition',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-earth-moon\" viewBox=\"0 0 396 162\" role=\"img\" aria-label=\"Samma föremål på jorden och månen, massan 2,0 kg på båda\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 121Q92 82 164 121\" fill=\"#d5e8e1\" stroke=\"#173b48\" stroke-width=\"2\"/><path d=\"M230 121Q302 82 374 121\" fill=\"#dbe1e3\" stroke=\"#173b48\" stroke-width=\"2\"/><rect x=\"74\" y=\"77\" width=\"36\" height=\"28\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><rect x=\"284\" y=\"77\" width=\"36\" height=\"28\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><text x=\"92\" y=\"64\" text-anchor=\"middle\">2,0 kg</text><text x=\"302\" y=\"64\" text-anchor=\"middle\">2,0 kg</text><text x=\"92\" y=\"29\" text-anchor=\"middle\">Jorden</text><text x=\"302\" y=\"29\" text-anchor=\"middle\">Månen</text><text x=\"92\" y=\"148\" text-anchor=\"middle\" font-size=\"13\">g = 9,82 N/kg</text><text x=\"302\" y=\"148\" text-anchor=\"middle\" font-size=\"13\">g ≈ 1,6 N/kg</text></g></svg><figcaption>Samma föremål, olika tyngdacceleration. Rita tyngdkraftspilarna i samma skala.</figcaption></figure>",
        body:`<p>Tyngdkraften är Fg = mg. g kan anges i m/s² eller N/kg. Använd 9,82 N/kg på jorden och ungefär 1,6 N/kg på månen.</p>
          ${question('Samma kropp har massan 2,0 kg på båda platserna. Beräkna tyngdkraften på jorden och månen. Förklara vad som förändras.')}`,
        steps:['<p>Jorden: Fg = 2,0 kg · 9,82 N/kg ≈ 20 N. Månen: Fg = 2,0 kg · 1,6 N/kg = 3,2 N. Massan är densamma. Tyngdkraften beror på det lokala värdet på g.</p>']
      },
      {
        title:'En hastighet, två rörelsefall',
        label:'Pröva graf och formel',
        body:`<p>Starta med v₀ = 4 m/s och t = 8 s. Jämför först a = 0 med a = 3 m/s². Vid konstant acceleration gäller v = v₀ + at och s = v₀t + at²/2. Arean under v–t-grafen ger förflyttningen.</p>
          ${question('Räkna fart och sträcka i båda fallen innan du visar arean. Vilken del av grafen motsvarar starthastigheten och vilken förändringen?')}`,
        side:practice,
        steps:['<p>Konstant hastighet: v = 4 m/s och s = 4 m/s · 8 s = 32 m.</p><p>Med a = 3 m/s²: v = (4 + 3 · 8) m/s = 28 m/s. s = (4 · 8 + 3 · 8²/2) m = (32 + 96) m = 128 m.</p>']
      },
      {
        title:'Välj mellan tröghetslagen och kraftlagen',
        label:'Tänk, jämför, dela',
        side: "<figure class=\"panel chapter-figure\" style=\"margin:0\"><svg id=\"force-motion-comparison\" viewBox=\"0 0 396 158\" role=\"img\" aria-label=\"Två likadana vagnar med lägen markerade med lika långa tidsintervall, A konstanta avstånd och B minskande avstånd\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><text x=\"15\" y=\"35\" >A</text><text x=\"15\" y=\"104\" >B</text><path d=\"M43 50L366 50\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><path d=\"M43 119L366 119\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><g transform=\"translate(65 50) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(145 50) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(225 50) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(305 50) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(65 119) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(165 119) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(235 119) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><g transform=\"translate(275 119) scale(.58)\"><rect x=\"-26\" y=\"-25\" width=\"52\" height=\"19\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"-15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/><circle cx=\"15\" cy=\"-4\" r=\"4\" fill=\"#173b48\" stroke=\"#173b48\" stroke-width=\"1.5\"/></g><text x=\"198\" y=\"145\" text-anchor=\"middle\" font-size=\"13\">Lika långa tidsintervall</text></g></svg><figcaption>Läs först av rörelsen. Rita därefter resultanten eller markera att den är noll.</figcaption></figure>",
        body:`<p>Fall A: en vagn dras framåt med konstant hastighet. Fall B: en likadan vagn saktar ner medan den fortfarande rör sig framåt.</p>
          ${question('Rita en kraftresultant i vartdera fallet eller markera att den är noll. Motivera först själv. Jämför i par och förklara ett av fallen för klassen.')}`,
        steps:['<p>I A är kraftresultanten noll, enligt tröghetslagen. I B är accelerationen riktad bakåt, alltså pekar resultanten bakåt enligt kraftlagen. Hastigheten pekar fortfarande framåt.</p>']
      },
      {
        title:'Räkna och jämför lösningar',
        label:'Grupparbete med återkoppling',
        body:`<p>Arbeta två eller tre. Börja med en oavslutad bokuppgift. Följ ordningen figur → givet → sökt → formel → svar. Förklara varje steg för varandra innan ni jämför med lösningsförslaget för kapitel 4 i Teams.</p>
          ${question('Hitta ett steg som ni gjorde på olika sätt. Välj vilken motivering ni skulle visa för någon som fastnar där. Skriv om just den delen av din egen lösning.')}`
      },
      {
        title:'Träna där du fastnade',
        label:'Gör ett nytt försök',
        body:`<p>Öppna <a href="https://km.se/">Kunskapsmatrisen</a> och välj det område läraren öppnat inom Kraft och rörelse. Börja med Tröghetslagen eller Kraftlagen. Resultant och komposanter passar om det är kraftfiguren som behöver tränas.</p>
          ${question('Välj en uppgift som tränar samma steg som du nyss rättade. Lös den utan att titta på den tidigare lösningen. Berätta sedan vad som blev lättare eller vad du fortfarande vill fråga om.')}`
      }
    ],
    book:{
      exercisePages:'s. 98–99, 103–104 och 149',
      body:'<p>Gör klart de redan tilldelade <strong>uppgifterna 401–425</strong> på s. 98–99 och 103–104. Markera en uppgift du kan motivera och en du vill ställa en fråga om.</p><p>När du är klar kan du använda 488–489 på s. 149 för vidare träning. Välj i 489 en situation med krafter ni redan har arbetat med.</p>',
      summary:[[2,'F<sub>g</sub> = mg. Samma massa har olika tyngd på jorden och månen.'],[3,'Lutningen i v–t är accelerationen. Arean är förflyttningen.'],[4,'Kraftresultanten är noll vid oförändrad hastighet och pekar annars åt accelerationens håll.']]
    },
    connect
  });
})();
