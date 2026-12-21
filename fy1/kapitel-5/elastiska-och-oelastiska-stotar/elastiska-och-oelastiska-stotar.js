(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, p, quantity, decimal, socrative, publish } = window.Fy1Force;
  const pf = sub(v('p'),'före'), pe = sub(v('p'),'efter'), energy = v('E'), velocity = v('v');
  const J = u('J'), ms = f(u('m'),u('s')), ps = u('kg')+'<mspace width=".18em"/>'+ms;
  const velocityOf = index => sub(velocity,index);
  const term = (index,mass) => f(mass+p(velocityOf(index),n(2)),n(2));
  const plus = o('+'), minus = o('−');
  const cartsUrl = 'https://www.physicsclassroom.com/Physics-Interactives/Momentum-and-Collisions/Collision-Carts/Collision-Carts-Interactive';
  const drawCart = (name,x,y,color) => `<g id="${name}" transform="translate(${x} ${y})"><rect x="-28" y="-24" width="56" height="23" rx="4" fill="${color}" stroke="#315460" stroke-width="2"/><circle cx="-17" cy="1" r="5" fill="#173b48"/><circle cx="17" cy="1" r="5" fill="#173b48"/></g>`;
  const demo = picture(`<svg viewBox="0 0 402 150" role="img" aria-label="Två vagnar på en rak bana. A rullar åt höger och B står stilla.">
    <path d="M37 106h333 M111 54h76m-8-6 8 6-8 6" fill="none" stroke="#08788b" stroke-width="3"/>
    ${drawCart('demo-cart-a',118,99,'#edc3a5')}${drawCart('demo-cart-b',287,99,'#b9dae3')}
    <g fill="#173b48" font-size="16" font-family="system-ui"><text x="112" y="91">A</text><text x="281" y="91">B</text><text x="257" y="54">Stillastående</text></g>
  </svg>`, 'Gör båda stötarna med samma startläge.');
  const comparison = `<div id="cart-collision" class="panel chapter-model">
    <svg viewBox="0 0 402 286" role="img" aria-label="Fartpilar före och efter stöten samt staplar för hela systemets rörelseenergi.">
      <defs><marker id="collision-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#173b48"/></marker></defs>
      <path d="M25 92h355 M25 182h355" fill="none" stroke="#69868e" stroke-width="2"/>
      ${drawCart('cart-a-before',111,85,'#edc3a5')}${drawCart('cart-b-before',290,85,'#b9dae3')}
      <path id="before-a-arrow" d="M111 48h55" stroke="#173b48" stroke-width="3" marker-end="url(#collision-arrow)"/>
      <path id="before-b-arrow" d="M290 48h-55" stroke="#173b48" stroke-width="3" marker-end="url(#collision-arrow)"/>
      <g fill="#173b48" font-size="15" font-family="system-ui"><text x="27" y="29">Före</text><text x="27" y="120">Efter</text>
        <text x="86" y="112" id="collision-mass-a">A · 1 kg</text><text x="266" y="112" id="collision-mass-b">B · 2 kg</text>
        <text x="29" y="221">Eₖ före</text><text x="29" y="256">Eₖ efter</text></g>
      <g id="cart-outcome" hidden>
        ${drawCart('cart-a-after',111,175,'#edc3a5')}${drawCart('cart-b-after',290,175,'#b9dae3')}
        <path id="after-a-arrow" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#collision-arrow)"/>
        <path id="after-b-arrow" fill="none" stroke="#173b48" stroke-width="3" marker-end="url(#collision-arrow)"/>
        <rect x="103" y="206" width="229" height="18" rx="4" fill="#08788b"/>
        <rect id="collision-ek-after" x="103" y="241" height="18" rx="4" fill="#ad531c"/>
      </g>
    </svg>
    <div class="fields"><label>Startläge <select id="collision-case"><option value="opposite">Två vagnar möts</option><option value="equal">Lika massor, B i vila</option></select></label>
    <label>Stöt <select id="collision-kind"><option value="stick">Vagnarna fastnar</option><option value="bounce">Elastisk</option></select></label></div>
    <button class="primary" type="button" aria-expanded="false">Visa farten och energin efter stöten</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const model = document.querySelector('#cart-collision'), setup = model.querySelector('#collision-case');
    const kind = model.querySelector('#collision-kind'), show = model.querySelector('button');
    function arrow(id,x,y,velocity) {
      const target = model.querySelector('#'+id+'-arrow');
      target.setAttribute('d',Math.abs(velocity) < .001 ? '' : `M${x} ${y}h${11*velocity}`);
    }
    let explored=false;
    function update(shown) {
      const equal = setup.value === 'equal';
      const [mA,mB,a,b] = equal ? [1,1,2,0] : [1,2,5,-5], total = mA+mB;
      const momentum = mA*a+mB*b, energy = (mA*a*a+mB*b*b)/2;
      const stick = kind.value === 'stick', common = momentum/total;
      const relative = a-b;
      const aAfter = stick ? common : common-mB*relative/total;
      const bAfter = stick ? common : common+mA*relative/total;
      const afterEnergy = (mA*aAfter*aAfter+mB*bAfter*bAfter)/2;
      window.Fy1Force.energyMath.set(model.querySelector('#collision-mass-b'),`B · ${mB} kg`);
      arrow('before-a',111,48,a); arrow('before-b',290,48,b);
      const xA = stick ? 172 : 111, xB = stick ? 228 : 290;
      model.querySelector('#cart-a-after').setAttribute('transform',`translate(${xA} 175)`);
      model.querySelector('#cart-b-after').setAttribute('transform',`translate(${xB} 175)`);
      arrow('after-a',xA,143,aAfter); arrow('after-b',xB,143,bAfter);
      model.querySelector('#collision-ek-after').setAttribute('width',229*afterEnergy/energy);
      model.querySelector('#cart-outcome').toggleAttribute('hidden',!(shown||explored));
      show.setAttribute('aria-expanded',shown);
      show.textContent = shown ? 'Dölj beräknade värden' : 'Visa farten och energin efter stöten';
      model.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? `A ${decimal(aAfter)} m/s. B ${decimal(bAfter)} m/s. Total rörelsemängd ${decimal(momentum)} kg·m/s före och efter. Rörelseenergi ${decimal(energy)} J före och ${decimal(afterEnergy)} J efter.` : '');
    }
    for (const select of [setup,kind]) select.addEventListener('change',()=>{explored=true;update(false);});
    show.addEventListener('click',()=>update(show.getAttribute('aria-expanded') === 'false'));
    model.closest('.slide').addEventListener('lesson:reset',()=>{setup.value='opposite'; kind.value='stick';explored=false;update(false);}); update(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Elastiska och oelastiska stötar',
    goals:[
      {text:'Använda rörelsemängdens bevarande med tecken och systemgräns.',exercises:'543–546, 548 och 551–554.',check:'Två vagnar har rörelsemängderna +4 och −6 kg·m/s före stöten. Vilken är summan efter försumbar yttre impuls?',answer:eq(pe,quantity('−2',ps))},
      {text:'Bestämma den gemensamma hastigheten när två föremål fastnar.',exercises:'544 a, 545, 550–551, 554–555 och 557.',check:'En vagn på 1,0 kg med farten 3,0 m/s fastnar i en stillastående vagn på 2,0 kg. Vilken fart får de?',answer:eq(velocity,quantity('1,0',ms))},
      {text:'Skilja stötar åt genom att jämföra rörelseenergin och använda två samband vid elastisk stöt.',exercises:'545 b, 547, 549, 555–556 och 558.',check:'Vilka två storheter bevaras i en elastisk stöt utan yttre påverkan?',answer:'<p>Systemets totala rörelsemängd och totala rörelseenergi.</p>'}
    ],
    start:{title:'Studsar vagnarna eller fastnar de?',body:question('Skjut den ena vagnen långsamt mot den stillastående. Jämför först med fjädrande stötfångare och sedan med kardborre. Förutsäg om båda vagnarna får samma hastighet i båda fallen.')+`<details class="chapter-details"><summary>Visa återblick</summary><p>Återkalla vad rörelsemängd och impuls säger om systemet.</p>${eq(pf,pe)}<p>Vid elastisk stöt bevaras även systemets rörelseenergi. Jämför först med din egen förutsägelse.</p></details>`,side:demo},
    activity:[
      {title:'Välj systemet för stöten',label:'Lärardemo och EPA',
        body:`<p>Använd en plan vagnbana. Välj höger som plus och rita vagnarnas hastighetspilar före och efter. Upprepa demonstrationen med båda stötfångarna.</p>${question('Tänk själv, jämför i par och ringa sedan in systemet. Vilka krafter är inre? När kan vi försumma den yttre impulsen under den korta stöten?')}`,
        steps:[`${eq(pf,pe)}<p>Vagnarnas krafter på varandra ger motsatta impulser. För de två vagnarna tillsammans tar de ut varandra.</p>`]},
      {title:'Vad bevaras i varje stöt?',label:'Sortera efter vad du såg',
        body:`<p>Rörelsemängden bevaras i båda modellerna om den yttre impulsen är försumbar. Vid elastisk stöt bevaras också rörelseenergin. Vid fullständigt oelastisk stöt fastnar föremålen och får samma hastighet.</p>${question('Ge ett tecken du faktiskt kan se som visar att en stöt är fullständigt oelastisk. Vad måste vi jämföra för att avgöra om en studs är elastisk?')}`,
        steps:['<p>Föremålen fortsätter tillsammans när de fastnar. Vid en studs jämför vi rörelseenergierna före och efter. En studs där rörelseenergin minskar är oelastisk.</p>']},
      {title:'Två vagnar möts och fastnar',label:'Genomarbetat originalexempel',
        body:`<p>Vagn A går åt höger med 5,0 m/s och B åt vänster med 5,0 m/s. Massorna står i figuren. För startläget med lika massor rör sig A åt höger med 2,0 m/s och B är i vila.</p>${question('Börja med två vagnar som möts och fastnar. Förutsäg riktningen, beräkna den gemensamma hastigheten och kontrollera. Byt sedan till elastisk stöt och förutsäg vad som händer med rörelseenergin.')}`,
        side:comparison,
        steps:[`${eq(pf,n('1,0')+o('·')+n('5,0')+minus+n('2,0')+o('·')+quantity('5,0',ps))}${eq(pf,quantity('−5,0',ps))}${eq(pe,pf)}`,`${eq(velocity,f(pe,sub(v('m'),'tot')),f(n('−5,0'),n('3,0'))+ms)}${eq(velocity+o('≈')+quantity('−1,7',ms))}<p>Vagnarna fortsätter åt vänster.</p>`]},
      {title:'Två obekanta efter en elastisk stöt',label:'Skriv två samband',
        body:`<p>Med olika sluthastigheter behövs två samband. Rörelsemängden och rörelseenergin bevaras.</p>
          ${eq(pf,sub(v('m'),'A')+velocityOf('A,e')+plus+sub(v('m'),'B')+velocityOf('B,e'))}
          ${eq(sub(energy,'k,f'),term('A,e',sub(v('m'),'A'))+plus+term('B,e',sub(v('m'),'B')))}
          ${question('Skriv vad vA,e och vB,e betyder. Vilket villkor i figuren visar att de två vagnarna skiljs åt efter stöten?')}`,
        steps:[`<p>Vagn B ligger till höger om A. När de skiljs åt måste B:s hastighet vara större än A:s. I den elastiska modellen blir separationsfarten lika stor som närmandefarten.</p>${eq(velocityOf('B,e')+minus+velocityOf('A,e'),velocityOf('A,f')+minus+velocityOf('B,f'))}<p>Det följer genom att använda rörelsemängdens bevarande i energisambandet och faktorisera skillnaden mellan två kvadrater. Vi väljer lösningen där vagnarna skiljs åt.</p>`]},
      {title:'Två lika massor',label:'Elevernas tur · uppgift 549',
        body:`<p>Ett mynt rör sig rakt mot ett stillaliggande mynt med samma massa. Farten före är 2,0 m/s. Stöten är elastisk.</p>${question('Räkna med samma positiva riktning för båda mynten. Använd rörelsemängden och relativfarten för att bestämma båda sluthastigheterna.')}`,
        steps:[`${eq(velocityOf('A,e')+plus+velocityOf('B,e'),quantity('2,0',ms))}${eq(velocityOf('B,e')+minus+velocityOf('A,e'),quantity('2,0',ms))}`,`${eq(velocityOf('A,e'),quantity(0,ms))}${eq(velocityOf('B,e'),quantity('2,0',ms))}<p>Det första myntet stannar och det andra tar över hastigheten.</p>`]},
      {title:'Kontrollera modellen mot en simulering',label:'Jämför energi före och efter',
        body:`<p><a href="${cartsUrl}">Öppna Collision Carts</a>. Välj 1 kg och 2 kg med +5 m/s och −5 m/s. Jämför först 0 % elasticitet och sedan 100 %.</p>${question('Läs av vagnarnas riktning efter varje stöt. Förklara hur summan av rörelsemängderna kan vara densamma trots att rörelseenergin ändras när vagnarna fastnar.')}`,
        steps:['<p>Vid fastnande omvandlas en del av rörelseenergin till bland annat termisk energi, deformation och ljud. Den totala rörelsemängden bevaras i det isolerade systemet.</p>']},
      socrative('504. p före = p efter','SOC-35682301')
    ],
    book:{exercisePages:'s. 193–194',body:'<p>Läs s. 186–194 och gör <strong>alla uppgifter 543–558</strong> på s. 193–194. Börja med 543–549 och fortsätt med 550–558. Markera 549 om den gjordes gemensamt. Gör klart resten hemma.</p><p><a href="https://youtu.be/paiyUGJSNP4">Elastisk och oelastisk stöt</a></p>',summary:[[2,'Välj system och positiv riktning.'],[3,'Avgör vad som bevaras i varje stöt.'],[4,'Beräkna gemensam hastighet när vagnarna fastnar.'],[5,'Använd två samband vid en elastisk stöt.']]},connect
  });
})();
