(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, p, quantity, decimal, inline, socrative, publish } = window.Fy1Force;
  const pressure = v('p'), liquid = sub(pressure,'vätska'), total = sub(pressure,'tot'), p0 = sub(pressure,0);
  const F = v('F'), A = v('A'), rho = v('ρ'), g = v('g'), h = v('h');
  const pa = u('Pa'), kpa = u('kPa'), newton = u('N'), kgPerM3 = f(u('kg'),p(u('m'),n(3)));
  const m2=p(u('cm'),n(2)), acceleration=f(u('m'),p(u('s'),n(2)));
  const Q=(value,unit)=>inline(quantity(value,unit));
  const M=expression=>inline(expression);
  const label=(x,y,w,expression,align='left',size=16)=>`<foreignObject class="pressure-math-label" x="${x}" y="${y-size-2}" width="${w}" height="${size*1.65}" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:${size}px system-ui;text-align:${align};white-space:nowrap;line-height:1.15">${M(expression)}</div></foreignObject>`;
  const areaModel = `<div id="contact-model" class="panel chapter-model">
    <svg viewBox="0 0 402 190" role="img" aria-label="En vikt belastar en platta på skumgummi. Plattans kontaktyta kan ändras medan kraften är oförändrad.">
      <path d="M37 145H371" stroke="#69868e" stroke-width="2"/>
      <path id="contact-foam" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
      <rect id="contact-plate" height="8" rx="3" fill="#ad531c"/>
      <rect id="contact-weight" x="176" width="50" height="35" rx="6" fill="#69868e"/>
      <path d="M201 28v30m-5-6 5 6 5-6" stroke="#173b48" stroke-width="2.5" fill="none"/>
      <g fill="#173b48" font-size="16" font-family="system-ui">${label(216,41,95,quantity(80,newton))}<text x="42" y="175">Skumgummi</text></g>
    </svg>
    <label for="contact-area">Kontaktarea</label>
    <select id="contact-area"><option value="20">20 kvadratcentimeter</option><option value="40">40 kvadratcentimeter</option><option value="80">80 kvadratcentimeter</option></select>
    <span class="pressure-selected" aria-hidden="true"></span><button class="primary" type="button" aria-expanded="false">Visa trycket</button><output aria-live="polite"></output></div>`;
  const waterModel = `<div id="water-pressure" class="panel chapter-model">
    <svg viewBox="0 0 402 300" role="img" aria-label="Två kärl med olika form och samma vattennivå. Markörerna står på samma djup och tryckstaplarna har samma fasta skala.">
      <path d="M41 49H169V184H41Z M219 49H371L344 184H246Z" fill="#c7e4eb"/>
      <path d="M41 33V184H169V33 M216 34l30 150h98l30-150" fill="none" stroke="#69868e" stroke-width="3"/>
      <path d="M41 49H169 M219 49H371" fill="none" stroke="#08788b" stroke-width="2"/>
      <path id="pressure-level" fill="none" stroke="#ad531c" stroke-width="2" stroke-dasharray="5 5"/>
      <circle id="pressure-a" cx="109" r="7" fill="#ad531c"/><circle id="pressure-b" cx="294" r="7" fill="#ad531c"/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="89" y="27">A</text><text x="283" y="27">B</text><text x="50" y="207">Djup mäts från vattenytan.</text></g>
      <g id="pressure-bars" hidden font-family="system-ui" font-size="14" fill="#173b48">
        <text x="23" y="231">A</text><text x="23" y="253">B</text>
        <rect x="43" y="218" width="300" height="16" rx="3" fill="#e1ebee"/><rect x="43" y="240" width="300" height="16" rx="3" fill="#e1ebee"/>
        <rect id="pressure-surface-a" x="43" y="218" height="16" fill="#08788b"/><rect id="pressure-liquid-a" y="218" height="16" fill="#ad531c"/>
        <rect id="pressure-surface-b" x="43" y="240" height="16" fill="#08788b"/><rect id="pressure-liquid-b" y="240" height="16" fill="#ad531c"/>
        ${label(43,273,40,n(0),'left',14)}${label(248,273,95,quantity(170,kpa),'right',14)}
        <rect x="43" y="280" width="12" height="12" fill="#08788b"/><text x="60" y="291">Lufttryck</text>
        <rect x="155" y="280" width="12" height="12" fill="#ad531c"/><text x="172" y="291">Vätsketryck</text>
      </g>
    </svg>
    <label for="pressure-depth">Djup i båda kärlen</label>
    <select id="pressure-depth"><option value="1">1,0 meter</option><option value="3">3,0 meter</option><option value="6">6,0 meter</option></select>
    <span class="pressure-selected" aria-hidden="true"></span><button class="primary" type="button" aria-expanded="false">Kontrollera tryckvärdena</button><output aria-live="polite"></output></div>`;
  const column = picture(`<svg viewBox="0 0 402 194" role="img" aria-label="En vätskepelare med tvärsnittsarean A och höjden h. Dess tyngd verkar mot bottenytan.">
    <path d="M62 36H282V154H62Z" fill="#d3eaf0" stroke="#69868e" stroke-width="2"/>
    <path d="M134 36h76v117h-76Z" fill="#8fc5d1" stroke="#08788b" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M173 69v69m-5-6 5 6 5-6 M226 37v116m-5-7 5 7 5-7" stroke="#ad531c" stroke-width="2.5" fill="none"/>
    <g fill="#173b48" font-size="17" font-family="system-ui">${label(235,105,34,h)}${label(150,178,35,A)}${label(184,116,48,v('m')+g)}</g>
  </svg>`, `Tänk dig en vätskepelare ovanför ytan ${M(A)}.`);
  const pistons = picture(`<svg viewBox="0 0 404 209" role="img" aria-label="Två kolvar i kommunicerande olja. Lilla kolvens area är 2 kvadratcentimeter och stora kolvens 400 kvadratcentimeter.">
    <path d="M57 94H106V149H211V94H361V175H57Z" fill="#c7e4eb" stroke="#69868e" stroke-width="3"/>
    <path d="M53 94h57 M208 94h157 M82 46v42m-5-6 5 6 5-6 M284 88V46m-5 6 5-6 5 6" fill="none" stroke="#08788b" stroke-width="3"/>
    <g fill="#173b48" font-size="16" font-family="system-ui">${label(51,35,90,quantity(80,newton))}${label(262,35,45,sub(F,2))}${label(48,198,100,quantity(2,m2))}${label(259,198,120,quantity(400,m2))}</g>
  </svg>`, 'Kolvarna ligger på samma nivå. Areorna anges i figuren.');

  function connect() {
    const area = document.querySelector('#contact-model'), water = document.querySelector('#water-pressure');
    let waterExplored=false;
    function updateContact(selection,visible) {
      const a=Number(selection), width=72*Math.sqrt(a/20), y=99+18*20/a;
      const x=201-width/2, plate=area.querySelector('#contact-plate');
      plate.setAttribute('x',x); plate.setAttribute('width',width); plate.setAttribute('y',y-8);
      area.querySelector('#contact-weight').setAttribute('y',y-43);
      area.querySelector('#contact-foam').setAttribute('d',`M37 99H${x-13}L${x} ${y}H${x+width}L${x+width+13} 99H371V145H37Z`);
      area.querySelector('.pressure-selected').innerHTML=Q(a,m2);
      area.querySelector('output').innerHTML=visible ? `Samma kraft på ${Q(a,m2)} ger ${Q(decimal(800/a),kpa)}.` : '';
    }
    function updateWater(selection,visible) {
      const d=Number(selection),y=49+21*d;
      water.querySelector('#pressure-level').setAttribute('d',`M65 ${y}H338`);
      for(const id of ['pressure-a','pressure-b']) water.querySelector('#'+id).setAttribute('cy',y);
      const scale=300/170;
      for(const id of ['a','b']){
        water.querySelector('#pressure-surface-'+id).setAttribute('width',101.3*scale);
        const liquid=water.querySelector('#pressure-liquid-'+id);
        liquid.setAttribute('x',43+101.3*scale);
        liquid.setAttribute('width',9.82*d*scale);
      }
      water.querySelector('#pressure-bars').toggleAttribute('hidden',!(waterExplored||visible));
      water.querySelector('.pressure-selected').innerHTML=Q(d.toFixed(1).replace('.',','),u('m'));
      water.querySelector('output').innerHTML=visible ? `Samma i A och B. Vätsketryck ${Q(decimal(9.82*d),kpa)}. Totalt ${Q(decimal(101.3+9.82*d),kpa)}.` : '';
    }
    for (const [panel,update] of [[area,updateContact],[water,updateWater]]) {
      const select=panel.querySelector('select'), button=panel.querySelector('button'), label=button.textContent;
      function render(visible) {
        button.setAttribute('aria-expanded',visible);
        button.textContent=visible ? 'Dölj svaret' : label;
        update(select.value,visible);
      }
      select.addEventListener('change',()=>{if(panel===water)waterExplored=true;render(false);});
      button.addEventListener('click',()=>render(button.getAttribute('aria-expanded') === 'false'));
      panel.closest('.slide').addEventListener('lesson:reset',()=>{select.selectedIndex=0;if(panel===water)waterExplored=false;render(false);}); render(false);
    }
  }

  publish({
    chapter:'Kapitel 6 · Tryck',title:'Tryck',
    goals:[
      {text:'Beräkna tryck från kraft och kontaktyta och förklara hur arean påverkar trycket.',exercises:'601–610 och 621.',check:'Vad händer med trycket om arean fördubblas och kraften är oförändrad?',answer:'<p>Trycket halveras.</p>'},
      {text:'Beräkna vätsketryck och skilja det från det totala trycket på ett djup.',exercises:'611–614, 618–620 och 622.',check:'Vad måste du lägga till vätsketrycket för att få totalt tryck i en öppen sjö?',answer:'<p>Lufttrycket vid vattenytan.</p>'},
      {text:'Använda en tryckskillnad för att resonera om hydraulik eller lufttryck.',exercises:'615–617 och 623–624.',check:'Samma tryckökning når två kolvar. Vilken får störst ökning av tryckkraften?',answer:'<p>Kolven med störst area, eftersom tryckkraften är tryck gånger area.</p>'}
    ],
    start:{title:'Samma vikt, olika avtryck',body:question('Lägg en vikt direkt på skumgummit. Lägg sedan en styv, bred skiva mellan vikten och skumgummit. Förutsäg var skumgummit trycks ihop mest och förklara vad skivan gör.')},
    activity:[
      {title:'Fördela kraften över en större yta',label:'Förutsäg och pröva',
        body:`<p>Tryck är vinkelrät kraft per area. En pascal är en newton per kvadratmeter.</p>${eq(pressure,f(F,A))}${question('Fördubbla kontaktytan med samma kraft. Förutsäg trycket och kontrollera sedan i figuren. Förklara också skillnaden mellan att vika ett papper och att dela det på mitten.')}`,side:areaModel,
        steps:['<p>Vikning halverar arean med samma tyngd. Trycket fördubblas. Om pappret delas och en halva används, halveras både tyngden och arean. Trycket blir oförändrat.</p>']},
      {title:'Härled trycket från en vätskepelare',label:'Fyll i kedjan',
        body:`<p>Pelaren är ${M(h)} hög, har tvärsnittsarean ${M(A)} och består av vätska med densiteten ${M(rho)}.</p>${question('Ersätt först kraften med pelarens tyngd. Använd sedan densiteten och volymen. Visa vilken faktor som förkortas.')}`,side:column,
        steps:[`${eq(liquid,f(F,A),f(v('m')+g,A))}${eq(v('m'),rho+v('V'),rho+A+h)}${eq(liquid,f(rho+A+h+g,A),rho+g+h)}`]},
      {title:'Hur mycket trycker vattnet på tre meters djup?',label:'Elevernas tur · uppgift 611',
        body:`<p>Sötvatten har densiteten ${Q('1 000',kgPerM3)}. Använd ${M(g+o('=')+quantity('9,82',acceleration))}. Lufttrycket vid ytan är ${Q('101,3',kpa)} i modellen.</p>${eq(total,p0+o('+')+rho+g+h)}${question(`Ställ in ${Q('3,0',u('m'))}. Beräkna vätsketrycket och sedan totaltrycket. Förutsäg om kärlens form påverkar något när djupet är lika.`)}`,side:waterModel,
        steps:[`${eq(liquid,rho+g+h)}${eq(liquid,quantity('29,46',kpa))}${eq(total,quantity('130,76',kpa))}`]},
      {title:'Stor kraft med hydraulik',label:'Genomarbetat originalexempel',
        body:`<p>En tryckökning i instängd vätska fortplantas åt alla håll. Kolvarna är på samma höjd. Försumma friktionen.</p>${eq(f(sub(F,1),sub(A,1)),f(sub(F,2),sub(A,2)))}${question('Vilken kolv får störst kraft? Utgå från areorna i figuren och lös ut kraften på den stora kolven.')}`,side:pistons,
        steps:[`${eq(sub(F,2),sub(F,1)+f(sub(A,2),sub(A,1)))}${eq(sub(F,2),quantity(80,newton)+f(n(400),n(2)),quantity(16,u('kN')))}<p>Stora kolven går kortare väg i den ideala modellen.</p>`]},
      {title:'Mät tryckskillnaden mellan bord och golv',label:'Barometerdemo',
        body:`<p>Öppna tryckmätningen i phyphox på en enhet med barometer. Mät vid bordet och på golvet, och mät också höjdskillnaden. Originalets värden var ${Q('100 951',pa)} och ${Q('100 970',pa)} vid ${Q('0,91',u('m'))} höjdskillnad.</p>${question('Vilket värde hör till golvet? Beräkna densiteten från tryckskillnaden. Hur skulle fler mätpunkter göra jämförelsen säkrare?')}`,
        steps:[`${eq(rho,f(o('Δ')+pressure,g+h))}${eq(rho,f(n(19),n('9,82')+o('·')+n('0,91'))+kgPerM3)}${eq(rho+o('≈')+quantity('2,1',kgPerM3))}<p>Med flera punkter kan du rita trycket mot djupet räknat nedåt. Lutningen blir ${M(rho+g)} om densiteten är nästan konstant. Över stora höjdskillnader varierar luftens densitet.</p>`]},
      {title:'Jämför vätsketryck och lufttryck',label:'Minitavlor',
        body:question('Rita trycket precis vid vattenytan och en bit ned. Ange vilket tryck en mätare som nollställts vid ytan visar där nere. Jämför med en mätare som visar totalt tryck.'),
        steps:['<p>Den nollställda mätaren visar tryckökningen från vätskan. Den absoluta mätaren visar den ökningen plus lufttrycket vid ytan.</p>']},
      socrative('601. Tryck, lufttryck, vätsketryck','SOC-41558807')
    ],
    book:{exercisePages:'s. 203 och 212–213',body:'<p>Läs s. 200–213. Gör <strong>alla uppgifter 601–610 och 611–624</strong> på s. 203 och 212–213. Börja med 601–610. Fortsätt med 611–624 och markera 611 om ni redan gjort den gemensamt. Gör klart resten hemma.</p><p><a href="https://youtu.be/9ufZnOEI3Hs">Fysik 1 Tryck och tryckkraft</a></p>',summary:[[2,'Tryck är kraft per area.'],[3,'Härled vätsketryck från tyngden.'],[4,'Lägg till yttrycket för totalt tryck.'],[5,'Samma tryckökning ger olika kraft på olika stora kolvar.']]},connect
  });
})();
