(() => {
  'use strict';
  const { question, graph, picture, diagram, eq, f, u, v, n, o, sub, quantity, decimal, publish } = window.Fy1Force;
  const momentum = v('p'), mass = v('m'), speed = v('v'), F = v('F'), I = v('I');
  const dt = o('Δ')+v('t'), dp = o('Δ')+momentum, dv = o('Δ')+speed, times = o('·');
  const Ns = u('N')+u('s'), speedUnit = f(u('m'),u('s'));
  const pUnit = u('kg')+'<mspace width=".18em"/>'+speedUnit;
  const cart = (x,y,color) => `<g transform="translate(${x} ${y})"><rect x="-28" y="-24" width="56" height="22" rx="4" fill="${color}" stroke="#315460" stroke-width="2"/><circle cx="-17" cy="1" r="5" fill="#173b48"/><circle cx="17" cy="1" r="5" fill="#173b48"/></g>`;
  const twoCarts = picture(diagram({id:'motion-directions',title:'Vagn A går åt höger och B går åt vänster. Höger är positivt.',height:158,origin:[-20,-20],
    backdrop:`<path d="M31 105h338" stroke="#69868e" stroke-width="2"/>${cart(106,98,'#bbdde5')}${cart(295,98,'#ebc6a9')}`,
    vectors:[{from:[106,58],to:[179,58],label:'A',at:[110,44]},{from:[295,58],to:[223,58],label:'B',at:[277,44],kind:'opposing'}]
  }), 'Välj höger som positiv riktning.');
  const capture = picture(diagram({id:'capture-carts',title:'Vagn A rullar åt höger mot vagn B som står still. Efteråt rullar vagnarna tillsammans åt höger.',origin:[-20,-20],height:202,
    backdrop:`<path d="M28 140h334 M197 32v123" fill="none" stroke="#69868e" stroke-width="2"/>
      ${cart(65,134,'#bbdde5')}${cart(144,134,'#ebc6a9')}${cart(246,134,'#bbdde5')}${cart(303,134,'#ebc6a9')}
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="54" y="38">Före</text><text x="242" y="38">Efter</text>
      <text x="40" y="168">0,20 kg</text><text x="120" y="168">0,40 kg</text><text x="220" y="168">Gemensam fart</text></g>`,
    vectors:[{from:[52,79],to:[120,79],label:'v?',at:[63,68]},{from:[228,79],to:[323,79],label:'0,60 m/s',at:[235,67]}]
  }), 'Vagnarna fastnar i varandra. Vagn B har farten noll före stöten.');
  const pulse = graph({id:'impulse-graph',title:'Positiv nettokraft mot tid. Hög och kort kraft eller svag och lång kraft.',xMax:.5,yMax:12,
    xTicks:[0,.1,.2,.3,.4,.5],yTicks:[0,3,6,9,12],yLabel:'F (N)',overlay:'<polygon id="pulse-area" fill="#c7e1e8" hidden/><polyline id="pulse-line" fill="none" stroke="#08788b" stroke-width="4"/>'});
  const pulseModel = `<div id="pulse-model" class="panel chapter-model">${pulse.svg}
    <label for="pulse-duration">Kraftpulsens längd</label>
    <select id="pulse-duration"><option value="0.1">0,10 s</option><option value="0.4">0,40 s</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa impulsen</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const panel = document.querySelector('#pulse-model'), select = panel.querySelector('select'), show = panel.querySelector('button');
    const line = panel.querySelector('#pulse-line'), area = panel.querySelector('#pulse-area');
    function update(shown) {
      const dt = Number(select.value), force = 1.2/dt;
      line.setAttribute('points',pulse.poly([[0,force],[dt,force],[dt,0],[.5,0]]));
      area.setAttribute('points',pulse.poly([[0,0],[0,force],[dt,force],[dt,0]]));
      area.toggleAttribute('hidden',!shown);
      show.setAttribute('aria-expanded',shown);
      show.textContent = shown ? 'Dölj impulsen' : 'Visa impulsen';
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? `${decimal(force)} N · ${decimal(dt)} s = 1,2 Ns.` : '');
    }
    select.addEventListener('change',()=>update(false));
    show.addEventListener('click',()=>update(show.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{select.value='0.1'; update(false);}); update(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Rörelsemängd och impuls',
    goals:[
      {text:'Beräkna rörelsemängd och ange riktningen med rätt tecken.',exercises:'533 a, 535 a och 537.',check:'En vagn på 2,0 kg rör sig åt vänster med farten 3,0 m/s. Vad blir dess rörelsemängd med höger som plus?',answer:eq(momentum,quantity('−6,0',pUnit))},
      {text:'Beräkna impuls ur en kraft och en tid eller ur en kraftgraf.',exercises:'533 b, 536 a och 538–542.',check:'En nettokraft på 8,0 N verkar i 0,25 s. Hur stor är impulsen?',answer:eq(I,quantity('2,0',Ns))},
      {text:'Använda impulslagen för att bestämma rörelsemängd eller fart efter en påverkan.',exercises:'534–536, 538 c och 539–541.',check:'En vagn på 3,0 kg i vila får impulsen 6,0 Ns åt höger. Vilken fart får den?',answer:eq(speed,quantity('2,0',speedUnit))}
    ],
    start:{title:'Vilken vagn är svårast att stoppa?',body:question('Jämför två lika snabba vagnar där den ena är tyngre. Vilken kräver större ändring av rörelsemängden för att stanna? Rita sedan hur du markerar motsatt rörelseriktning.')+`<details class="chapter-details"><summary>Visa återblick</summary><p>Välj först en positiv riktning och återkalla sambanden för rörelsemängd och impuls.</p>${eq(momentum,mass+speed)}${eq(I,F+dt,dp)}<p>Tecknet följer den valda riktningen.</p></details>`,side:twoCarts},
    activity:[
      {title:'Massa, hastighet och tecken',label:'Välj positiv riktning',
        body:`<p>Rörelsemängden har samma riktning som hastigheten. Enheten är kg·m/s.</p>${eq(momentum,mass+speed)}${question('Båda vagnarna har massan 2,0 kg och farten 3,0 m/s. Beräkna deras rörelsemängder med höger som plus.')}`,
        side:twoCarts.replaceAll('motion-directions','motion-directions-calc'),steps:[`${eq(sub(momentum,'A'),quantity('6,0',pUnit))}${eq(sub(momentum,'B'),quantity('−6,0',pUnit))}`]},
      {title:'Samma impuls på olika lång tid',label:'Förutsäg och pröva',
        body:`<p>Impulsen från nettokraften har kraftens riktning. För konstant kraft är impulsen kraft gånger tid. För en kraft som varierar läser vi impulsen som area under F–t-grafen, med tecken från kraftriktningen.</p>${eq(I,F+dt)}${question('Byt från 0,10 s till 0,40 s. Förutsäg om den lägre men bredare pulsen ger större, mindre eller lika stor impuls.')}`,side:pulseModel},
      {title:'Impulsen ändrar rörelsemängden',label:'Från kraftlagen till impulslagen',
        body:`<p>Vid konstant massa ger Newtons andra lag <i>F</i> = <i>ma</i>. Multiplicera med tiden och använd att <i>a</i>Δ<i>t</i> ger hastighetsändringen vid konstant acceleration.</p>${eq(I,F+dt,mass+dv,dp)}${question('En vagn rullar åt höger. Förklara vilket tecken impulsen har när vagnen bromsas.')}`,
        steps:['<p>Nettokraften och impulsen är riktade åt vänster. Med höger som plus är impulsen negativ och rörelsemängden minskar så länge vagnen fortfarande går åt höger.</p>']},
      {title:'Från knuff till hastighet',label:'Genomarbetat bokexempel · 536',
        body:`<p>En stillastående varuvagn på 20 kg knuffas åt höger med 9,0 N i 4,0 s. Försumma rullmotståndet.</p>${question('Räkna först impulsen. Använd sedan ändringen av rörelsemängden för att bestämma hastigheten.')}`,
        steps:[`${eq(I,quantity('9,0',u('N'))+times+quantity('4,0',u('s')),quantity(36,Ns))}${eq(dp,quantity(36,pUnit))}`,`${eq(speed,f(dp,mass),f(n(36),n(20))+speedUnit,quantity('1,8',speedUnit))}`]},
      {title:'Två motsatta impulser',label:'Genomarbetat originalexempel · 538',
        body:`<p>En hammare på 0,30 kg slår nedåt mot en spik. Kontakten varar 750 μs och kraften på spiken är 2,0 kN nedåt. Välj uppåt som plus. Betrakta hammaren som stilla direkt efter slaget.</p>${question('Beräkna först spikens impuls med tecken. Använd Newtons tredje lag för hammarens impuls. Vilken fart hade hammaren före slaget?')}`,
        steps:[`${eq(dt,quantity('0,000750',u('s')))}${eq(sub(I,'spik'),n('−2000')+times+quantity('0,000750',Ns),quantity('−1,5',Ns))}${eq(sub(I,'hammare'),quantity('1,5',Ns))}`,`${eq(n(0)+o('−')+mass+sub(speed,'före'),quantity('1,5',pUnit))}${eq(sub(speed,'före'),quantity('−5,0',speedUnit))}<p>Farten var ungefär 5 m/s nedåt.</p>`]},
      {title:'När bevaras summan?',label:'Välj systemet först',
        body:`<p>De inre krafterna ger två lika stora, motriktade impulser. För de två vagnarna tillsammans tar de ut varandra. När yttre impuls är försumbar gäller följande samband under stöten.</p>${eq(sub(momentum,'före'),sub(momentum,'efter'))}${question('Ringa in båda vagnarna som ett system. Förklara varför rörelsemängden för en ensam vagn kan ändras även när summan bevaras.')}`,
        side:capture,steps:['<p>Kraften från den andra vagnen ger en impuls på den enskilda vagnen. För hela systemet är den kraften en intern kraft.</p>']},
      {title:'Bestäm farten före stöten',label:'Elevernas tur',
        body:question('Den lätta vagnen fastnar i den stillastående vagnen. Skriv rörelsemängden före och efter med värden från bilden. Lös ut den lätta vagnens fart före stöten.'),side:capture.replaceAll('capture-carts','capture-carts-example'),
        steps:[`${eq(sub(momentum,'efter'),n('0,60')+times+quantity('0,60',pUnit),quantity('0,36',pUnit))}${eq(sub(momentum,'före'),sub(mass,'A')+sub(speed,'före'))}`,`${eq(sub(speed,'före'),f(n('0,36'),n('0,20'))+speedUnit,quantity('1,8',speedUnit))}`]}
    ],
    book:{exercisePages:'s. 185',body:'<p>Läs s. 180–185 och gör <strong>alla uppgifter 533–542</strong> på s. 185. Börja med 533–537 och fortsätt med 538–542. Markera 536 och 538 när de är gjorda tillsammans. Gör klart resten hemma.</p><p><a href="https://youtu.be/4xsJRQMb9cE">Rörelsemängd och impuls</a> · <a href="https://youtu.be/62j7TxqaSHY">Lagen om rörelsemängdens bevarande</a></p>',summary:[[2,'Tecknet på hastigheten ger riktningen.'],[3,'Arean under kraftgrafen ger impulsen.'],[4,'Impulsen är ändringen i rörelsemängd.'],[7,'Välj system före och efter stöten.']]},connect
  });
})();
