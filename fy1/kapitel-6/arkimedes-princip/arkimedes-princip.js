(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, p, quantity, decimal, inline, socrative, publish } = window.Fy1Force;
  const Fy = sub(v('F'),'lyft'), Fg = sub(v('F'),'g'), T = v('T'), V = v('V'), Vu = sub(V,'undan'), rho = sub(v('ρ'),'vätska'), g = v('g');
  const N = u('N'), m3 = p(u('m'),n(3)), kg = u('kg');
  const Q=(value,unit)=>inline(quantity(value,unit));
  const M=expression=>inline(expression);
  const label=(x,y,w,expression,align='left',size=16)=>`<foreignObject class="pressure-math-label" x="${x}" y="${y-size-2}" width="${w}" height="${size*1.65}" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:${size}px system-ui;text-align:${align};white-space:nowrap;line-height:1.15">${M(expression)}</div></foreignObject>`;
  const dm3=p(u('dm'),n(3)), density=f(kg,m3), accel=f(u('m'),p(u('s'),n(2)));
  const bath = `<div id="immersion-model" class="panel chapter-model">
    <svg viewBox="0 0 402 268" role="img" aria-label="En kloss hänger i en kraftsensor ovanför en bägare på en våg. Den nedsänkta delen och lyftkraften beror på klossens läge.">
      <defs><clipPath id="immersion-water"><rect x="77" y="130" width="155" height="84"/></clipPath>
      <marker id="buoyancy-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#ad531c"/></marker></defs>
      <rect x="117" y="22" width="76" height="27" rx="5" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
      <path d="M77 130H232V214H77Z" fill="#c7e4eb"/>
      <path d="M77 112V214H232V112 M77 130H232" fill="none" stroke="#69868e" stroke-width="2"/>
      <path id="immersion-string" fill="none" stroke="#173b48" stroke-width="2"/>
      <rect id="immersion-block" x="134" width="42" height="52" rx="4" fill="#b7c8ce" stroke="#315460" stroke-width="2"/>
      <rect id="immersion-submerged" x="135" width="40" height="51" rx="4" fill="#4ba4b5" clip-path="url(#immersion-water)"/>
      <g id="immersion-force" hidden><path stroke="#ad531c" stroke-width="3" marker-end="url(#buoyancy-tip)"/>${label(198,100,75,Fy,'left',15)}</g>
      <rect x="88" y="222" width="133" height="27" rx="5" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="245" y="37">Kraftsensor</text><text x="131" y="241">Våg</text><text x="250" y="135">Vattenyta</text></g>
      <g id="immersion-meter-bars" hidden font-family="system-ui" font-size="14" fill="#173b48">
        <rect x="245" y="45" width="132" height="12" rx="3" fill="#dce8eb"/><rect id="immersion-sensor-bar" x="245" y="45" height="12" rx="3" fill="#08788b"/>
        <text x="245" y="81">Ökning på vågen</text>
        <rect x="245" y="89" width="132" height="12" rx="3" fill="#dce8eb"/><rect id="immersion-scale-bar" x="245" y="89" height="12" rx="3" fill="#ad531c"/>
        ${label(245,118,35,n(0),'left',14)}${label(302,118,75,quantity(15,N),'right',14)}
      </g>
    </svg>
    <label for="immersion-share">Nedsänkt del av klossen <strong id="immersion-label"></strong></label>
    <input id="immersion-share" type="range" min="0" max="100" step="25" value="0">
    <button class="primary" type="button" aria-expanded="false">Kontrollera kraftvärdena</button><output aria-live="polite"></output></div>`;
  const pressureFigure = picture(`<svg viewBox="0 0 402 193" role="img" aria-label="Två motriktade tryckkrafter på en nedsänkt kloss. Pilen uppåt från undersidan är längre än pilen nedåt från ovansidan.">
    <path d="M29 36H370V162H29Z" fill="#c7e4eb"/><path d="M29 36H370" stroke="#08788b" stroke-width="2"/>
    <rect x="139" y="78" width="109" height="50" fill="#adc1c7" stroke="#315460" stroke-width="2"/>
    <path d="M187 51v24m-5-6 5 6 5-6 M203 176v-45m-5 7 5-7 5 7" fill="none" stroke="#ad531c" stroke-width="3"/>
    <g fill="#173b48" font-size="16" font-family="system-ui"><text x="255" y="81">Grundare</text><text x="255" y="133">Djupare</text></g>
  </svg>`, 'Ovansida och undersida har samma area.');
  const submerged = picture(`<svg viewBox="0 0 402 170" role="img" aria-label="En sten och en kopparkula är helt under vattenytan. Lyftkraften på båda pekar uppåt.">
    <path d="M33 53H371V141H33Z" fill="#c7e4eb"/><path d="M33 53H371" stroke="#08788b" stroke-width="2"/>
    <path d="M76 124l20-27 56-3 28 30Z" fill="#8fa6ad" stroke="#315460" stroke-width="2"/><circle cx="289" cy="112" r="24" fill="#c68857" stroke="#925425" stroke-width="2"/>
    <path d="M126 94V60m-6 7 6-7 6 7 M289 88V60m-6 7 6-7 6 7" fill="none" stroke="#08788b" stroke-width="2.5"/>
    <g fill="#173b48" font-size="16" font-family="system-ui">${label(81,159,115,quantity('0,14',m3))}${label(242,159,135,v('r')+o('=')+quantity('4,2',u('cm')))}</g>
  </svg>`, 'I båda fallen är den undanträngda volymen lika med hela föremålets volym.');
  const raft = picture(`<svg viewBox="0 0 402 176" role="img" aria-label="En flotte flyter stilla. Lyftkraft och tyngdkraft visas med två lika långa, motsatt riktade pilar.">
    <path d="M28 92H371V148H28Z" fill="#c7e4eb"/><path d="M28 92H371" stroke="#08788b" stroke-width="2"/>
    <rect x="116" y="74" width="163" height="39" rx="6" fill="#d6b48f" stroke="#925425" stroke-width="2"/>
    <path d="M185 94V44m-6 7 6-7 6 7" fill="none" stroke="#08788b" stroke-width="3"/>
    <path d="M210 94v50m-6-7 6 7 6-7" fill="none" stroke="#ad531c" stroke-width="3"/>
    <g fill="#173b48" font-size="16" font-family="system-ui"><text x="197" y="51">Lyftkraft</text><text x="224" y="142">Tyngdkraft</text>${label(33,166,100,quantity(120,kg))}</g>
  </svg>`, 'Vissa delar av flotten ligger ovanför vattenytan.');

  function connect() {
    const panel=document.querySelector('#immersion-model'), slider=panel.querySelector('input'), button=panel.querySelector('button');
    const arrow=panel.querySelector('#immersion-force');
    let explored=false;
    function update(shown) {
      const share=Number(slider.value), y=78+.52*share, lift=9.82*share/100;
      panel.querySelector('#immersion-block').setAttribute('y',y);
      panel.querySelector('#immersion-submerged').setAttribute('y',y+1);
      panel.querySelector('#immersion-string').setAttribute('d',`M155 49V${y}`);
      panel.querySelector('#immersion-label').innerHTML=M(n(share)+o('%'));
      slider.setAttribute('aria-valuetext',`${share} procent`);
      const start=y+26;
      arrow.querySelector('path').setAttribute('d',`M190 ${start}V${start-4*lift}`);
      arrow.querySelector('.pressure-math-label').setAttribute('y',start-2*lift-17);
      arrow.toggleAttribute('hidden',!(shown||explored) || share===0);
      panel.querySelector('#immersion-meter-bars').toggleAttribute('hidden',!(shown||explored));
      panel.querySelector('#immersion-sensor-bar').setAttribute('width',132*(14.73-lift)/15);
      panel.querySelector('#immersion-scale-bar').setAttribute('width',132*lift/15);
      button.setAttribute('aria-expanded',shown);
      button.textContent=shown ? 'Dölj kraftvärdena' : 'Kontrollera kraftvärdena';
      panel.querySelector('output').innerHTML=shown ? `Lyftkraft ${Q(decimal(lift),N)}. Kraftsensorn visar ${Q(decimal(14.73-lift),N)}. Belastningen på vågen ökar med ${Q(decimal(lift),N)}.` : '';
    }
    slider.addEventListener('input',()=>{explored=true;update(false);});
    button.addEventListener('click',()=>update(button.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{slider.value='0';explored=false;update(false);}); update(false);
  }

  publish({
    chapter:'Kapitel 6 · Tryck',title:'Arkimedes princip',
    goals:[
      {text:'Förklara varför vätskan ger en uppåtriktad lyftkraft och använda undanträngd volym.',exercises:'625, 626 a–b, 630 och 631.',check:'Vad händer med lyftkraften om en stel, helt nedsänkt kloss flyttas djupare i vatten med konstant densitet?',answer:'<p>Den är oförändrad. Klossen tränger undan samma volym och vattnets densitet är samma.</p>'},
      {text:'Tolka vågen och kraftsensorn när ett föremål sänks ner i vatten.',exercises:'632, 634–635 och 637.',check:`Kraftsensorns utslag minskar med ${Q('0,36',N)}. Hur ändras belastningen på vågen under bägaren om ingenting vidrör den?`,answer:`<p>Den ökar med ${Q('0,36',N)}.</p>`},
      {text:'Använda kraftjämvikt för att avgöra vad som flyter eller sjunker.',exercises:'626 c, 627–629, 633 och 636–639.',check:'En flotte flyter stilla. Vilket samband gäller mellan tyngdkraft och lyftkraft?',answer:eq(Fy,Fg)}
    ],
    start:{title:'Vad visar vågen när kulan sänks ner?',body:question('Ställ en bägare med vatten på en våg. Häng en metallkula i en kraftsensor och läs av den i luft. Sänk sedan ner kulan utan kontakt med botten eller väggarna. Förutsäg om varje visning ökar eller minskar.')},
    activity:[
      {title:'Jämför två mätare samtidigt',label:'Lärardemo och EPA',
        body:`<p>Läs båda mätarna före och under nedsänkningen. Upprepa med en träkloss som du låter flyta. Vägningen i gram kan räknas om till belastningsändring i newton.</p>${question('Rita kraftpilar på kulan. Tänk själv, jämför i par och förklara sedan för klassen varför vågens belastning ökar samtidigt som snörets dragkraft minskar.')}`,
        steps:[`${eq(T+o('+')+Fy,Fg)}<p>Kraften som vattnet ger kulan uppåt har en lika stor motkraft på vattnet nedåt. Den kraften påverkar vågens utslag.</p>`]},
      {title:'Trycket under föremålet är större',label:'Från tryckskillnad till lyftkraft',
        body:`<p>Vätsketrycket ökar med djupet. För en rät kloss ligger undersidan djupare än ovansidan. De horisontella krafterna tar ut varandra.</p>${question('Förklara varför pilen under klossen är längre. Multiplicera tryckskillnaden med arean och visa var volymen dyker upp.')}`,side:pressureFigure,
        steps:[`${eq(Fy,o('Δ')+v('p')+v('A'))}${eq(Fy,rho+g+o('Δ')+v('h')+v('A'))}${eq(Fy,rho+Vu+g)}<p>Lyftkraften motsvarar tyngden av den undanträngda vätskan. Det gäller även föremål som inte är rätblock och i gaser.</p>`]},
      {title:'Sänk ned olika stor del av klossen',label:'Förutsäg och pröva',
        body:`<p>Hela klossen har volymen ${Q('1,0',dm3)} och tyngden ${Q('14,73',N)}. Vattnets densitet är ${Q('1 000',density)}.</p>${eq(Fy,rho+Vu+g)}${question('Jämför halvt och helt nedsänkt. Förutsäg vilket av vågens ändrade utslag och kraftsensorns ändrade utslag som växer mest, i newton.')}`,side:bath},
      {title:'Stenen och kopparkulan',label:'Genomarbetat originalexempel · 626 a–b',
        body:`<p>Båda är helt nedsänkta. Använd värdena i figuren och ${M(g+o('=')+quantity('9,82',accel))}.</p>${question('Räkna lyftkraften på stenen. Beräkna sedan kulans volym med radien i meter och använd vattnets densitet för att bestämma lyftkraften.')}`,side:submerged,
        steps:[`${eq(Fy,rho+Vu+g)}${eq(Fy,n(1000)+o('·')+n('0,14')+o('·')+quantity('9,82',N),quantity('1 374,8',N))}<p>Stenens lyftkraft är cirka ${Q('1,4',u('kN'))}.</p>`,
          `${eq(Vu,f(n(4)+v('π')+p(v('r'),n(3)),n(3)))}${eq(Vu,f(n(4)+v('π')+p(o('(')+n('0,042')+o(')'),n(3)),n(3))+m3)}${eq(Vu+o('≈')+quantity('0,000310',m3))}${eq(Fy+o('≈')+quantity('3,0',N))}`]},
      {title:'Vilken volym tränger flotten undan?',label:'Elevernas tur · uppgift 626 c',
        body:`<p>Flotten på ${Q(120,kg)} flyter i vila. Utgå från kraftfiguren.</p>${question('Bestäm lyftkraften. Lös sedan ut volymen under vattenytan. Varför kunde du börja med kraftjämvikt?')}`,side:raft,
        steps:[`${eq(Fy,Fg,v('m')+g)}${eq(Fy,n(120)+o('·')+quantity('9,82',N),quantity('1 178,4',N))}${eq(Vu,f(Fy,rho+g))}${eq(Vu,quantity('0,120',m3))}`]},
      {title:'När räcker lyftkraften?',label:'Förklara med kraftpilar',
        body:`${question('Jämför en kompakt metallbit med ett ihåligt skrov av samma massa. Vad avgör om de kan tränga undan tillräckligt med vatten för att flyta? Använd samma idé för en heliumballong i luft.')}
          <p><a href="https://youtu.be/KOWYFHBvwws">Se även originalets film Archimedes Principle</a></p>`,
        steps:['<p>Skrovet kan tränga undan mer vatten innan det blir helt nedsänkt. Ballongen stiger om den undanträngda luftens tyngd överstiger ballongens sammanlagda tyngd.</p>']},
      socrative('604. Arkimedes princip mm','SOC-35909611')
    ],
    book:{exercisePages:'s. 218–219',body:'<p>Läs s. 214–219. Gör <strong>alla uppgifter 625–639</strong> på s. 218–219. Börja med 625–631 och fortsätt med 632–639. Markera 626 om ni gjort den gemensamt. Gör klart resten hemma.</p><p><a href="https://youtu.be/3ZC4R6IKrGQ">Vätsketryck och Arkimedes princip</a></p>',summary:[[2,'Jämför våg och kraftsensor.'],[3,'Tryckskillnaden ger lyftkraft.'],[4,'Använd den nedsänkta volymen.'],[6,'En flytande flotte är i kraftjämvikt.']]},connect
  });
})();
