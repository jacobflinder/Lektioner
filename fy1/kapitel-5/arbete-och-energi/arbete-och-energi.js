(() => {
  'use strict';
  const { question, graph, picture, diagram, publish } = window.Fy1Force;
  const workGraph = graph({
    id:'work-graph',title:'Kraftens komposant i rörelseriktningen som funktion av sträckan',
    xMax:.15,yMax:15,xTicks:[0,.05,.1,.15],yTicks:[0,5,10,15],yLabel:'Fₛ (N)',xLabel:'s (m)',
    overlay:'<polygon id="work-area" fill="#bddbe3" hidden="hidden"/><polyline id="work-line" fill="none" stroke="#08788b" stroke-width="4"/>'
  });
  const workModel = `<div id="work-model" class="panel chapter-model">${workGraph.svg}
    <label for="work-shape">Kraftprofil</label>
    <select id="work-shape"><option value="spring">Fjäderkraft, 0–15 N</option><option value="constant">Konstant kraft, 15 N</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa arean och arbetet</button>
    <output aria-live="polite"></output>
  </div>`;
  const forceFigure = picture(diagram({
    id:'work-drag',title:'Pulkan dras snett uppåt men förflyttas horisontellt',
    origin:[118,131],height:202,
    backdrop:`<path d="M37 151H360 M55 146q35 16 84 1" stroke="#69868e" stroke-width="3" fill="none"/>
      <path d="M118 131H234V64" fill="none" stroke="#69868e" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M168 131a50 50 0 0 0-7-25" stroke="#69868e" stroke-width="2" fill="none"/>
      <text x="170" y="117" fill="#173b48" font-family="system-ui" font-size="16">30°</text>`,
    vectors:[
      {to:[234,64],label:'30 N',at:[234,50]},
      {from:[150,172],to:[277,172],label:'Förflyttning 5,0 m',at:[158,195],kind:'opposing'}
    ]
  }), 'Vinkeln ligger mellan dragkraften och förflyttningen.');
  const ramps = picture(`<svg viewBox="0 0 396 190" role="img" aria-label="En lång och en kort ramp når samma höjd">
    <path d="M28 140H368 M40 140l198-78h66l52 78" fill="none" stroke="#69868e" stroke-width="3"/>
    <path d="M40 140l198-78 M304 62l52 78" fill="none" stroke="#08788b" stroke-width="5"/>
    <path d="M269 67v66m-5-8 5 8 5-8m-10-49 5-8 5 8" stroke="#ad531c" stroke-width="2" fill="none"/>
    <rect x="95" y="94" width="38" height="20" rx="4" fill="#b9dae3" transform="rotate(-21.5 120 111)"/>
    <rect x="319" y="77" width="37" height="20" rx="4" fill="#edcebd" transform="rotate(56 328 91)"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="72" y="166">Lång ramp</text><text x="280" y="165">Kort ramp</text><text x="278" y="112">h</text></g>
  </svg>`, 'Start- och sluthöjd är samma för båda vägarna.');

  const bagMotions = picture(`<svg viewBox="0 0 396 192" role="img" aria-label="Samma uppåtriktade bärkraft i tre fall: stilla väska, horisontell förflyttning och lyft.">
    <path d="M132 45v99 M264 45v99" stroke="#b6c8ce" stroke-width="1"/>
    <g fill="#d9eaf0" stroke="#08788b" stroke-width="2">
      <rect x="39" y="91" width="51" height="34" rx="5"/><rect x="146" y="91" width="45" height="34" rx="5"/>
      <rect x="326" y="91" width="50" height="34" rx="5"/>
    </g>
    <g fill="none" stroke="#08788b" stroke-width="2.5">
      <path d="M64 88V44m-6 7 6-7 6 7M169 88V44m-6 7 6-7 6 7M351 88V44m-6 7 6-7 6 7"/>
    </g>
    <g fill="none" stroke="#ad531c" stroke-width="2.5">
      <path d="M192 108h51m-7-6 7 6-7 6M301 125V77m-6 7 6-7 6 7"/>
    </g>
    <g fill="#173b48" font-family="system-ui" font-size="16" text-anchor="middle">
      <text x="64" y="35">F</text><text x="169" y="35">F</text><text x="351" y="35">F</text>
      <text x="64" y="156">Stilla</text><text x="198" y="156">Bärs i sidled</text><text x="330" y="156">Lyfts</text>
      <text x="64" y="113">Δs = 0</text><text x="220" y="99">Δs</text><text x="299" y="68">Δs</text>
    </g>
  </svg>`, 'Blå pil visar bärkraften. Brun pil visar förflyttningen.');
  const lift = picture(`<svg viewBox="0 0 396 210" role="img" aria-label="Väskan före och efter lyftet. Höjderna h₁ och h₂ mäts från samma nollnivå. Höjdskillnaden Δh är avståndet mellan lägena.">
    <path d="M32 175h334 M105 129h221 M105 62h221" fill="none" stroke="#69868e" stroke-width="1.7" stroke-dasharray="5 4"/>
    <g fill="#d9eaf0" stroke="#08788b" stroke-width="2">
      <rect x="50" y="113" width="54" height="31" rx="5"/><rect x="50" y="47" width="54" height="31" rx="5"/>
    </g>
    <g fill="none" stroke="#08788b" stroke-width="2">
      <path d="M154 175v-46m-5 7 5-7 5 7M217 175V62m-5 7 5-7 5 7"/>
      <path d="M280 129V62m-5 7 5-7 5 7M275 122l5 7 5-7" stroke="#ad531c"/>
    </g>
    <g fill="#173b48" font-family="system-ui" font-size="16">
      <text x="162" y="156">h₁</text><text x="225" y="123">h₂</text><text x="289" y="101">Δh</text><text x="34" y="198">Nollnivå</text>
    </g>
  </svg>`, 'Peka ut vilka två längder som beror på var nollnivån ligger.');

  function connect() {
    const model = document.querySelector('#work-model'), select = model.querySelector('select');
    const button = model.querySelector('button'), output = model.querySelector('output');
    const curve = model.querySelector('#work-line'), area = model.querySelector('#work-area');
    let shown = false;

    function update() {
      const constant = select.value === 'constant';
      const profile = [[0,constant?15:0],[.15,15]];
      curve.setAttribute('points',workGraph.poly(profile));
      area.setAttribute('points',workGraph.poly([[0,0],...profile,[.15,0]]));
      area.toggleAttribute('hidden',!shown);
      button.textContent = shown ? 'Dölj arean och arbetet' : 'Visa arean och arbetet';
      button.setAttribute('aria-expanded',shown);
      output.textContent = !shown ? '' : constant
        ? 'Rektangel. 0,15 m · 15 N = 2,25 J.'
        : 'Triangel. 0,15 m · 15 N / 2 = 1,125 J.';
    }

    select.addEventListener('change',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;select.value='spring';update();});
    update();
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',
    title:'Arbete och energi',
    goals:[
      {
        text:'Förklara vad arbete betyder i fysiken och beräkna det med kraften längs förflyttningen.',
        exercises:'501 a, 502–504, 506 och 510.',
        check:'Hur stort arbete uträttar en kraft på 10 N som verkar parallellt med en förflyttning på 3,0 m?',
        answer:'<p>W = F<sub>s</sub> Δs = 10 N · 3,0 m = 30 Nm = 30 J.</p>'
      },
      {
        text:'Beräkna lägesenergi och förklara hur energi kan överföras och omvandlas.',
        exercises:'501 b och 507–512.',
        check:'En låda med massan 2,0 kg lyfts 0,50 m. Hur mycket ökar lägesenergin?',
        answer:'<p>ΔE<sub>p</sub> = mgΔh = 2,0 kg · 9,82 m/s² · 0,50 m ≈ 9,8 J. En annan nollnivå skulle ge samma förändring.</p>'
      },
      {
        text:'Använda mekanikens gyllene regel för att jämföra arbete, kraft och sträcka.',
        exercises:'505 och 513–514.',
        check:'Hur ändras den nödvändiga kraften när en ideal ramp blir dubbelt så lång men når samma höjd?',
        answer:'<p>Arbetet mot tyngdkraften är detsamma. När vägen blir dubbelt så lång räcker hälften så stor kraft längs rampen, om friktionen försummas.</p>'
      }
    ],
    start:{
      title:'När betyder arbete något i fysiken?',
      body:question('När uträttar bärkraften arbete på väskan? Välj ett fall och jämför med en kamrat.'),
      side:bagMotions
    },
    activity:[
      {
        title:'Kraft och förflyttning',
        label:'Jämför och förklara',
        body:`<p>W = F<sub>s</sub>Δs när kraftkomposanten längs förflyttningen är konstant. 1 Nm = 1 J.</p>
          ${question('Följ kraftpilen och förflyttningen i varje bild. I vilket fall är kraftens komposant längs förflyttningen noll?')}`,
        side:bagMotions,
        steps:['<p>När väskan står stilla är förflyttningen noll. Vid horisontell förflyttning pekar bärkraften vinkelrätt mot rörelsen. Vid lyftet finns både en uppåtriktad kraft och en uppåtriktad förflyttning. Då gör den ett positivt arbete.</p>']
      },
      {
        title:'En pulka dras med snett snöre',
        label:'Genomarbetat exempel',
        body:`<p>Använd kraften, vinkeln och förflyttningen i figuren.</p>
          ${question('Rita kraftens komposant längs marken och beräkna den först. Använd sedan den komposanten för att bestämma arbetet.')}`,
        side:forceFigure,
        steps:['<p>F<sub>s</sub> = F cos α = 30 N · cos 30° ≈ 26 N.</p><p>W = F<sub>s</sub>Δs = 30 N · cos 30° · 5,0 m ≈ 130 Nm.</p>']
      },
      {
        title:'När kraften förändras längs vägen',
        label:'Förutsäg och pröva med F–s-graf',
        body:`<p>Arean under F–s-grafen ger arbetet. Fjädern i exempel 5.3 har k = 100 N/m och dras ut 0,15 m.</p>
          ${question('Beräkna slutkraften med Hookes lag. Jämför sedan fjäderns medelkraft med konstant kraft på 15 N. Räkna areorna före visning.')}`,
        side:workModel,
        steps:['<p>Slutkraften är kΔl = 100 N/m · 0,15 m = 15 N. Medelkraften är (0 + 15)/2 N = 7,5 N.</p><p>W = 7,5 N · 0,15 m = 1,125 Nm. Triangelns area (0,15 m · 15 N)/2 ger samma värde, cirka 1,1 Nm.</p>']
      },
      {
        title:'Lyft väskan och välj nollnivå',
        label:'Motivera sambandet',
        body:`<p>Vid ett långsamt lyft är lyftkraften ungefär mg. Lägesenergin är E<sub>p</sub> = mgh.</p>
          ${question('Visa hur W = mgΔh blir samma sak som skillnaden mellan lägesenergierna på två höjder. Kan en lägesenergi vara negativ? Vad händer med arbetet om man flyttar nollnivån?')}`,
        side:lift,
        steps:['<p>W = mgΔh = mg(h₂ − h₁) = mgh₂ − mgh₁ = ΔE<sub>p</sub>.</p><p>Under den valda nollnivån är h negativ. Flyttas nollnivån ändras båda lägesenergierna med samma belopp, så skillnaden och arbetet är desamma.</p>']
      },
      {
        title:'Fjädern kan göra arbete på vagnen',
        label:'Lärardemo och EPA',
        body:`<p>Tryck ihop en svag fjäder. Låt den skjuta iväg vagnen längs banan.</p>
          ${question('Enskilt: följ energin före, under och efter att vagnen börjar rulla. Par: jämför med en cykelpump eller en bilmotor. Alla: rita en energikedja och ange systemets gräns.')}`,
        steps:['<p>Arbetet vid kompressionen ökar fjäderns lagrade energi. Fjädern överför sedan energi till vagnen genom arbete. När vagnen bromsas kan rörelseenergi bland annat omvandlas till termisk energi. I ett isolerat system är den totala energin konstant även när den byter form.</p>']
      },
      {
        title:'Samma höjd på två sätt',
        label:'Mekanikens gyllene regel',
        body:`<p>Två ramper når samma höjd. Anta oförändrad fart och försumbar friktion. Det som vinns i kraft förloras i väg.</p>
          ${question('Välj ramp om du vill använda den minsta kraften. Jämför sedan arbetet mot tyngdkraften. När kan en längre väg i verkligheten kräva mer arbete?')}`,
        side:ramps,
        steps:['<p>Båda ger samma höjdskillnad och därmed samma ΔE<sub>p</sub> = mgΔh. Den långa rampen kräver mindre kraft under en längre sträcka. Med friktion kan den längre rampen kräva mer tillförd energi.</p>']
      },
      {
        title:'Pröva resonemanget i par',
        label:'Välj och motivera',
        body:`<p>Tänk först själv. Jämför i par och enas om ett svar. Motivera varför ett av de andra alternativen verkar lockande.</p>
          ${question('Två likadana väskor lyfts till samma höjd. Den ena lyfts rakt upp, den andra förs upp på en längre ideal ramp. Jämför arbetet mot tyngdkraften.')}`,
        quiz:{prompt:'Vilken väg kräver mer arbete mot tyngdkraften?',options:['Det lodräta lyftet','Den längre rampen','Båda kräver samma arbete'],correct:2,why:'Höjdskillnaden är densamma. I den ideala modellen ger mindre kraft längs rampen samma arbete över en längre sträcka.'}
      }
    ],
    book:{
      exercisePages:'s. 167',
      body:'<p>Läs s. 158–167 och gör <strong>alla uppgifter 501–514</strong> på s. 167. Börja med 501–506. Fortsätt med 507–514 och rita graf eller figur där det behövs. Slutför kvarvarande arbete på nästa bokpass eller hemma.</p><p>För repetition, se <a href="https://youtu.be/4xcUdtgSg2g">Arbete och energi</a>.</p>',
      summary:[[2,'W = F<sub>s</sub>Δs för en konstant kraftkomposant längs förflyttningen.'],[4,'Arean under F–s-grafen ger arbetet.'],[5,'ΔE<sub>p</sub> = mgΔh. Nollnivån påverkar inte förändringen.'],[7,'Samma höjdskillnad ger samma arbete mot tyngdkraften.']]
    },
    connect
  });
})();
