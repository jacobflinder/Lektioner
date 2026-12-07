(() => {
  'use strict';
  const { question, picture, graph, eq, f, u, v, n, o, sub, quantity, decimal } = window.Fy1Force;
  const {publish,text:thermalText,Q,M,fitGraph}=window.Fy1HeatMath;
  const E=v('E'), P=v('P'), t=v('t'), T=v('T'), c=v('c'), m=v('m'), F=v('F'), A=v('A'), p=v('p'), V=v('V'), g=v('g'), h=v('h'), rho=v('ρ');
  const dp=o('Δ')+p, dT=o('Δ')+T, dt=o('Δ')+t, times=o('·'), approx=o('≈'), minus=o('−');
  const J=u('J'), K=u('K'), s=u('s'), kg=u('kg'), kPa=u('kPa'), ls=sub(v('L'),'s');
  const cUnit=f(J,kg+times+K);
  const wrapped=content=>`<div class="thermal-math">${content}</div>`;
  const pressure=`<div id="review-depth" class="panel thermal-model">
    <svg viewBox="0 0 390 216" role="img" aria-label="En tryckgivare kan flyttas under vattenytan. Ställ in djupet och visa vätsketryckets del av det totala trycket.">
      <path d="M37 49H206V179H37Z" fill="#c6e7ee"/>
      <path d="M37 49H206M37 49v130h169V49" fill="none" stroke="#69868e" stroke-width="2"/>
      <path id="review-depth-line" d="M95 49V49" stroke="#173b48" stroke-width="2" stroke-dasharray="4 4"/>
      <circle id="review-sensor" cx="95" cy="49" r="8" fill="#ad531c"/>
      <g fill="#173b48" font-family="system-ui" font-size="15">
        <text x="39" y="33">Vattenyta</text><text x="104" y="201">Vatten</text>
        <text x="231" y="59">Totalt tryck</text>
        <rect id="review-surface-bar" x="235" y="73" width="21" height="27" fill="#08788b"/>
        <rect id="review-water-bar" x="256" y="73" width="0" height="27" fill="#ad531c" hidden="hidden"/>
        <foreignObject  x="235" y="105" width="155" height="28" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap">Yttryck <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>100</mn><mspace width=".24em"/><mi mathvariant="normal">kPa</mi></mrow></math></div></foreignObject>
        <text x="235" y="144" fill="#934618">Vätsketryck</text>
        <foreignObject id="review-depth-label" x="112" y="57" width="90" height="26" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject>
      </g>
    </svg>
    <label for="review-depth-control">Givarens djup <strong id="review-depth-readout">0 m</strong></label>
    <input id="review-depth-control" type="range" min="0" max="60" step="10" value="0">
    <div class="thermal-controls"><button type="button" aria-pressed="false">Kontrollera trycken</button></div>
    <output aria-live="polite"></output>
  </div>`;
  const heating=graph({id:'review-heating',title:'Temperatur mot tid vid konstant effekt. Temperaturen stiger från tjugo till etthundratjugo grader och ligger sedan still i trettio sekunder.',
    xMax:100,yMax:160,xTicks:[0,25,55,85,100],yTicks:[0,20,60,120,160],yLabel:'T (°C)',
    path:[[0,20],[55,120],[85,120],[100,150]],overlay:'<path id="review-heat-segment" fill="none" stroke="#ad531c" stroke-width="8" stroke-linecap="round"/>'});
  fitGraph(heating);
  heating.svg=heating.svg.replace('<mi>T (°C)</mi>',v('T')+o('(')+u('°C')+o(')'));
  const heatPanel=`<div id="review-heat" class="panel thermal-model">
    ${heating.svg}
    <div class="thermal-controls" role="group" aria-label="Välj del av grafen">
      <button type="button" aria-pressed="false">Före platån</button>
      <button type="button" aria-pressed="false">På platån</button>
    </div><output aria-live="polite"></output>
  </div>`;
  const condensation=picture(`<svg viewBox="0 0 390 176" role="img" aria-label="Vattenånga nära en sval yta där flytande droppar bildas.">
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="50" y="34">Vattenånga</text><text x="262" y="34">Sval yta</text></g>
    <rect x="259" y="55" width="56" height="103" rx="8" fill="#c6e7ee" stroke="#69868e" stroke-width="2"/>
    <g fill="#69868e"><circle cx="60" cy="68" r="4"/><circle cx="114" cy="113" r="4"/><circle cx="164" cy="71" r="4"/><circle cx="86" cy="148" r="4"/><circle cx="207" cy="121" r="4"/></g>
    <g fill="#08788b"><path d="M253 79q-16 15-16 21a8 8 0 0 0 16 0z"/><path d="M253 115q-11 11-11 16a5.5 5.5 0 0 0 11 0z"/></g>
  </svg>`,'Varifrån och vart överförs energin när dropparna bildas?');
  function connect() {
    const model=document.querySelector('#review-depth');
    const control=model.querySelector('input'), show=model.querySelector('button');
    let explored=false;
    function updateDepth(shown) {
      const depth=Number(control.value), y=49+depth*2, water=9.82*depth;
      model.querySelector('#review-depth-readout').innerHTML=Q(depth,'m');
      control.setAttribute('aria-valuetext',`${depth} meter`);
      model.querySelector('#review-sensor').setAttribute('cy',y);
      model.querySelector('#review-depth-line').setAttribute('d',`M95 49V${y}`);
      const label=model.querySelector('#review-depth-label');
      label.setAttribute('y',Math.max(57,y-13));
      label.firstElementChild.innerHTML=Q(depth,'m');
      const bar=model.querySelector('#review-water-bar');
      bar.toggleAttribute('hidden',!(shown||explored)||depth===0);
      bar.setAttribute('width',water*.21);
      show.setAttribute('aria-pressed',shown);
      show.textContent=shown ? 'Dölj tryckvärdena' : 'Kontrollera trycken';
      model.querySelector('output').innerHTML=shown
        ? `Vätsketryck ${M(o('≈')+quantity(decimal(Math.round(water)),kPa))}. Totalt tryck ${M(o('≈')+quantity(decimal(100+Math.round(water)),kPa))}.` : '';
    }
    control.addEventListener('input',()=>{explored=true;updateDepth(false);});
    show.addEventListener('click',()=>updateDepth(show.getAttribute('aria-pressed')==='false'));
    model.closest('.slide').addEventListener('lesson:reset',()=>{control.value='0';explored=false;updateDepth(false);});
    updateDepth(false);
    const heat=document.querySelector('#review-heat');
    const options=[...heat.querySelectorAll('button')];
    const reviews=[
      {points:[[0,20],[55,120]],text:'55 s. Temperaturen stiger från 20 °C till 120 °C.'},
      {points:[[55,120],[85,120]],text:'30 s. Temperaturen är konstant vid 120 °C.'}
    ];
    function selectSegment(index) {
      options.forEach((button,j)=>button.setAttribute('aria-pressed',index===j));
      const selected=reviews[index];
      const path=selected ? 'M'+heating.poly(selected.points).replace(' ','L') : '';
      heat.querySelector('#review-heat-segment').setAttribute('d',path);
      heat.querySelector('output').innerHTML=thermalText(selected?.text ?? '');
    }
    options.forEach((button,i)=>button.addEventListener('click',()=>selectSegment(i)));
    heat.closest('.slide').addEventListener('lesson:reset',()=>selectSegment(-1));
  }

  publish({
    chapter:'Kapitel 6 och 7 · Tryck och värme',title:'Repetition – tryck och värme',
    goals:[
      {text:'Välja rätt tryck och koppla det till kraft, djup eller gasens volym.',exercises:'601–624 och 640–648. Repetera lyftkraft med 625–639.',check:'Vad behöver du lägga till vätsketrycket för att kunna använda gaslagen under vatten?',answer:'<p>Trycket vid vätskans yta. Gaslagen använder det totala trycket.</p>'},
      {text:'Välja energisamband vid uppvärmning eller fasövergång.',exercises:'701–705, 709, 711–713 och 714, 716–728.',check:'En kurva har en platå när ett fast ämne smälter. Hur använder du platån för att bestämma energin vid konstant effekt?',answer:'<p>Multiplicera effekten med tiden från platåns början till dess slut. För smältentalpiteten delar du sedan energin med massan.</p>'},
      {text:'Förklara energins riktning när den överförs eller avges.',exercises:'706–708, 710, 721, 724–725 och 728–729.',check:'Avger eller tar vattenånga upp energi när den kondenserar på en sval yta?',answer:'<p>Ångan avger energi till omgivningen när den kondenserar.</p>'}
    ],
    start:{title:'Vad fastnade du på?',body:question('Ta fram uppgiften du prövade före lektionen. Markera första raden du är osäker på. Säg i par om frågan gäller kraft, tryck, temperatur eller energi och förbered en fråga till den gemensamma genomgången.')},
    activity:[
      {title:'Vilken area bär kraften?',label:'Förklara en tryckuppgift',body:`<p>Samma kloss kan ligga på en stor sida eller stå på en liten sida. Klossens massa är densamma.</p>
        ${question('Skissa de två lägena och ringa in kontaktytan i båda. Förutsäg när trycket blir störst och förklara vad i formeln som ändras.')}`,
        side:wrapped(`<p>Tryck mot en yta</p>${eq(p,f(F,A))}${eq(F,p+A)}`),
        steps:['<p>Kraften mot den horisontella ytan är lika stor i båda lägena. Trycket blir större när samma kraft fördelas över en mindre area.</p>']},
      {title:'Vilket tryck mäts under ytan?',label:'Förutsäg och pröva',body:`<p>Djupet mäts från vattenytan. Modellen använder yttrycket 100 kPa, vattnets densitet 1 000 kg/m³ och tyngdaccelerationen 9,82 m/s².</p>
        ${wrapped(eq(dp,rho+g+h)+eq(sub(p,'tot'),sub(p,'yta')+o('+')+dp))}
        ${question('Förutsäg vätsketrycket och det totala trycket vid 10 m. Flytta givaren och jämför tryckstapeln. Kontrollera sedan dina beräknade tryckvärden. Vad händer med vätsketrycket när djupet dubblas?')}`,side:pressure},
      {title:'Vad händer med en mjuk luftpåse?',label:'Tryck, volym och lyftkraft',
        body:`<p>En sluten mjuk luftpåse är helt under vatten. Vattnets densitet, gasmängden och temperaturen är konstanta. Sänk påsen djupare med handen.</p>${question('Visa med pilar och en skiss var trycket ökar, vad som händer med påsens volym och hur det påverkar lyftkraften.')}`,
        side:wrapped(`<p>Gas vid två tillstånd</p>${eq(sub(p,1)+sub(V,1),sub(p,2)+sub(V,2))}<p>Lyftkraft</p>${eq(sub(F,'lyft'),sub(rho,'vätska')+g+sub(V,'undanträngd'))}`),
        steps:['<p>Större totalt tryck ger mindre volym vid samma temperatur. Påsen tränger undan mindre vatten och lyftkraften minskar.</p>']},
      {title:'Läs av energi ur en värmekurva',label:'Repetitionsuppgift med två grafdelar',
        body:`<p>Ett fast ämne har massan 150 g och värms med konstant effekt 200 W. Anta att all tillförd energi går till ämnet.</p>
        ${question('Bestäm ämnets specifika värmekapacitet före platån, ämnets smältpunkt och smältentalpitet. Läs först av tider och temperaturer. Välj sedan vilket energisamband du behöver på varje del.')}`,side:heatPanel,
        steps:[
          wrapped(`<p>Under den lutande delen stiger temperaturen med 100 K på 55 s.</p>
          ${eq(E,P+t,quantity(200,u('W'))+times+quantity(55,s),quantity('11 000',J))}
          ${eq(E,c+m+dT)}
          ${eq(c,f(E,m+dT),f(n('11 000'),n('0,150')+times+n(100))+cUnit)}
          ${eq(c+approx+quantity('730',cUnit))}`),
          wrapped(`<p>Smältpunkten läses av på platån vid 120 °C. Smältningen pågår från 55 till 85 s.</p>
          ${eq(dt,quantity(85,s)+minus+quantity(55,s),quantity(30,s))}
          ${eq(E,P+dt,quantity(200,u('W'))+times+quantity(30,s),quantity('6 000',J))}
          ${eq(E,ls+m)}
          ${eq(ls,f(E,m),f(n('6 000'),n('0,150'))+f(J,kg),quantity(40,f(u('kJ'),kg)))}
          <p>Om du har en tabell, sök ett ämne som ligger nära samtliga tre värden. Vilket av värdena hjälper dig mest att skilja ämnen åt?</p><p>I det äldre repetitionsbladets jämförelse ligger svavel nära de tre värdena.</p>`)
        ]},
      {title:'Från varm ånga till vattendroppe',label:'Enskilt, par, alla',
        body:`${question('På en sval yta bildas vattendroppar ur vattenånga. Rita en pil för energins riktning själv. Jämför i par och enas om en motivering. Välj sedan två par som förklarar inför klassen.')}`,
        side:condensation,
        steps:[wrapped(`<p>Ångan avger energi till den svalare ytan och omgivningen. Vid kondensation frigörs lika mycket energi som behövs för att förånga samma massa vid samma temperatur.</p>${eq(E,sub(v('L'),'å')+m)}<p>Jämför med uppgift 725 om kylvatten och kondenserad vattenånga.</p>`)]}
    ],
    book:{title:'Gör om en tryckuppgift och en värmeuppgift',goalReferenceLabel:'Bokuppgifter',exitIntro:'Svara enskilt. Använd uppgifterna under målen för att välja avsnitt att repetera.',
      body:'<p>Gör om en uppgift ur tidigare tilldelade <strong>601–648</strong>, på s. 203, 212–213, 218–219 och 223. Gör sedan om en uppgift ur <strong>701–729</strong>, på s. 236 och s. 245–246. Välj den typ du själv har svårast med.</p><p>Jämför lösningen med genomgången, rätta den rad där du fastnade och gör klart tidigare uppgifter som du har kvar. Veckokollen i tryck och värme ligger onsdag 21 oktober enligt planeringen.</p><p><a href="../../kapitel-6/repetition-infor-veckokoll-tryck/">Öppna tryckrepetitionen</a> · <a href="../varme-och-temperatur/">Värme och temperatur</a> · <a href="../smalta-och-stelna/">Smälta och stelna</a></p>',
      summary:[[2,'Kontrollera vilken area som används.'],[3,'Lägg yttrycket till vätsketrycket.'],[4,'Koppla tryck, volym och lyftkraft.'],[5,'Välj energisamband från kurvan.']]},
    connect
  });
})();
