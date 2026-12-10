(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, sub, quantity, mul, socrative } = window.Fy1Force;
  const {publish,text:thermalText,Q,M}=window.Fy1HeatMath;
  const E=v('E'), c=v('c'), m=v('m'), T=v('T'), dT=o('Δ')+T, L=v('L'), ts=sub(T,'s'), t0=sub(T,'0');
  const ci=sub(c,'is'), cv=sub(c,'v'), mi=sub(m,'is'), ls=sub(L,'s'), la=sub(L,'å');
  const e1=sub(E,'1'), e2=sub(E,'2'), e3=sub(E,'3'), eu=sub(E,'U'), ea=sub(E,'A');
  const minus=o('−'), plus=o('+'), dot=o('·'), approx=o('≈');
  const J=u('J'), kg=u('kg'), kJ=u('kJ'), degree=u('°C');
  const par=content=>o('(')+content+o(')');
  const q=(value,unit)=>quantity(value,unit);
  const wrapped=content=>`<div class="thermal-math">${content}</div>`;
  // Keep the entire equality chain in one focus block; break only at a natural equality.
  const energyChain=(lhs,formula,calculation,result)=>eq('<mtable columnalign="left" rowspacing=".25em"><mtr><mtd><mrow>'+lhs+o('=')+formula+'</mrow></mtd></mtr><mtr><mtd><mrow>'+o('=')+calculation+o('=')+result+'</mrow></mtd></mtr></mtable>');
  const film=(id,title)=>`<details class="chapter-details thermal-film" data-video="${id}" data-title="${title}">
    <summary>Spela ${title}</summary><div class="thermal-player"></div>
    <p><a href="https://youtu.be/${id}" target="_blank" rel="noopener">Öppna ${title} på YouTube</a></p></details>`;

  const demo=picture(`<svg viewBox="0 0 390 176" role="img" aria-label="Tre observationer i ett öppet kärl: is och vatten, flytande vatten och kokande vatten.">
    <g fill="#173b48" font-family="system-ui" font-size="15" text-anchor="middle">
      <path d="M37 50v74h68V50m56 0v74h68V50m56 0v74h68V50" stroke="#69868e" stroke-width="3" fill="none"/>
      <path d="M39 102h64v20H39zm124-13h64v33h-64zm124 0h64v33h-64z" fill="#b9dae3"/>
      <path d="m49 95 14-8 12 13-9 12-15-3zm26-14 14-5 7 11-7 12-13-5z" fill="#e1f4f8" stroke="#08788b" stroke-width="2"/>
      <path d="M307 62q-10-12 0-23m12 18q-10-12 0-23m12 29q-10-12 0-23" stroke="#69868e" stroke-width="2" fill="none"/>
      <g fill="none" stroke="#08788b" stroke-width="2"><circle cx="310" cy="104" r="5"/><circle cx="332" cy="99" r="4"/><circle cx="323" cy="113" r="3"/></g>
      <path d="M49 134h46m77 0h46m79 0h46" stroke="#ad531c" stroke-width="4" stroke-linecap="round"/>
      <text x="71" y="160">Is smälter</text><text x="195" y="160">Vatten värms</text><text x="319" y="160">Vatten kokar</text>
    </g></svg>`,'Följ samma vatten från is till vätska och ånga.');
  const segments=['M72 186L83 164','M83 164H152','M152 164L254 54','M254 54H356'];
  const graph=`<div id="phase-model" class="panel thermal-model">
    <svg viewBox="0 0 390 260" role="img" aria-labelledby="phase-name">
      <title id="phase-name">Uppvärmningskurva med platåer vid noll och hundra grader och en figur av partiklarna i valt steg.</title>
      <g fill="#173b48" font-family="system-ui" font-size="15">
        <path d="M56 35V204H365" fill="none" stroke="#69868e" stroke-width="2"/>
        <path d="M56 54H365 M56 164H365 M56 186H365" fill="none" stroke="#aac8d0" stroke-dasharray="4 4"/>
        <foreignObject  x="0" y="41" width="50" height="24" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:right;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>100</mn></mrow></math></div></foreignObject><foreignObject  x="0" y="151" width="50" height="24" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:right;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn></mrow></math></div></foreignObject><foreignObject  x="0" y="173" width="50" height="24" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:right;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><mn>20</mn></mrow></math></div></foreignObject>
        <foreignObject  x="54" y="2" width="200" height="30" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap">Temperatur <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>(</mo><mi mathvariant="normal">°C</mi><mo>)</mo></mrow></math></div></foreignObject><text x="365" y="228" text-anchor="end">Tillförd energi</text>
        <path d="M72 186L83 164H152L254 54H356" fill="none" stroke="#69868e" stroke-width="3" stroke-linejoin="round"/>
        <path id="phase-active" fill="none" stroke="#ad531c" stroke-width="6" stroke-linecap="round"/>
        <rect x="270" y="94" width="82" height="75" rx="8" fill="#f3fbfc" stroke="#aac8d0"/>
        <g id="phase-particles" fill="#08788b"></g>
        <text id="phase-particle-label" x="311" y="191" text-anchor="middle" font-size="12"></text>
        ${segments.map((path,index)=>`<path data-phase="${index}" d="${path}" fill="none" stroke="transparent" stroke-width="24" pointer-events="stroke" class="phase-hit"/>`).join('')}
      </g>
    </svg>
    <p>Tryck på kurvan eller välj ett steg.</p>
    <div class="thermal-controls" role="group" aria-label="Kurvans avsnitt">
      <button type="button" aria-pressed="true">Isen värms</button>
      <button type="button" aria-pressed="false">Isen smälter</button>
      <button type="button" aria-pressed="false">Vattnet värms</button>
      <button type="button" aria-pressed="false">Vattnet kokar</button>
    </div><output aria-live="polite"></output>
  </div>`;
  const stages=[
    ['Is','−20 till 0 °C. Energin höjer temperaturen i isen.',
      [[294,121],[309,121],[324,121],[294,137],[309,137],[324,137],[294,153],[309,153],[324,153]]],
    ['Is + vatten','0 °C. Fast is blir vatten. Temperaturen är konstant medan isen smälter.',
      [[287,137],[300,137],[287,151],[300,151],[316,143],[332,151],[343,136],[322,155],[338,159]]],
    ['Vatten','0 till 100 °C. Energin höjer temperaturen i det flytande vattnet.',
      [[283,144],[302,141],[322,145],[340,141],[292,155],[310,157],[330,156],[346,153],[316,133]]],
    ['Vatten + ånga','100 °C vid normalt lufttryck. Flytande vatten övergår till vattenånga.',
      [[285,109],[325,105],[345,121],[309,128],[291,150],[305,155],[321,148],[335,156],[346,148]]]
  ];
  const saft=picture(`<svg viewBox="0 0 390 207" role="img" aria-label="Saft kyls från fjorton grader till sluttemperaturen. Is vid minus arton grader värms till noll, smälter och värms sedan till samma sluttemperatur.">
    <g fill="#173b48" font-family="system-ui" font-size="15">
      <path d="M52 48H341M52 185H341" stroke="#aac8d0" stroke-dasharray="4 4"/>
      <path d="M87 49L336 91" stroke="#ad531c" stroke-width="4" fill="none"/>
      <path d="M87 185L155 135H235L336 91" stroke="#08788b" stroke-width="4" fill="none"/>
      <circle cx="336" cy="91" r="5" fill="#173b48"/>
      <foreignObject  x="55" y="17" width="180" height="27" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap">Saft <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>14</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi></mrow></math></div></foreignObject><foreignObject  x="36" y="181" width="160" height="26" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap">Is <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>−</mo><mn>18</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi></mrow></math></div></foreignObject><foreignObject  x="148" y="139" width="70" height="25" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi></mrow></math></div></foreignObject>
      <text x="95" y="146">1</text><text x="190" y="126">2</text><text x="269" y="111">3</text>
      <foreignObject  x="342" y="77" width="47" height="27" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>T</mi><mtext>s</mtext></msub></mrow></math></div></foreignObject>
    </g></svg>`,'Förloppet är schematiskt. De tre blå stegen slutar vid saftens sluttemperatur.');
  const cube=picture(`<svg viewBox="0 0 390 194" role="img" aria-label="Kub av is med kanten en meter och starttemperaturen noll grader.">
    <path d="M95 71L170 29H292L216 71Z" fill="#e1f4f8" stroke="#08788b" stroke-width="2"/>
    <path d="M216 71L292 29V128L216 169Z" fill="#a5d5df" stroke="#08788b" stroke-width="2"/>
    <path d="M95 71H216V169H95Z" fill="#c6e8f0" stroke="#08788b" stroke-width="2"/>
    <path d="M95 177V185M95 181H216M216 177V185" stroke="#69868e" stroke-width="2"/>
    <g fill="#173b48" font-family="system-ui" font-size="17"><foreignObject  x="138" y="105" width="100" height="28" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:17px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi></mrow></math></div></foreignObject><foreignObject  x="141" y="157" width="72" height="25" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:17px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject></g>
  </svg>`,'Isens densitet är 917 kg/m³.');
  function connect() {
    const model=document.querySelector('#phase-model');
    const buttons=[...model.querySelectorAll('button')];
    function select(index) {
      const [label,feedback,points]=stages[index];
      buttons.forEach((button,j)=>button.setAttribute('aria-pressed',j===index));
      model.querySelector('#phase-active').setAttribute('d',segments[index]);
      model.querySelector('#phase-particle-label').textContent=label;
      const particles=model.querySelector('#phase-particles');
      particles.replaceChildren(...points.map(([x,y])=>{
        const particle=document.createElementNS('http://www.w3.org/2000/svg','circle');
        particle.setAttribute('cx',x);
        particle.setAttribute('cy',y);
        particle.setAttribute('r',3.3);
        return particle;
      }));
      model.querySelector('output').innerHTML=thermalText(feedback);
    }
    buttons.forEach((button,index)=>button.addEventListener('click',()=>select(index)));
    model.querySelectorAll('[data-phase]').forEach(hit=>hit.addEventListener('click',()=>select(Number(hit.dataset.phase))));
    model.closest('.slide').addEventListener('lesson:reset',()=>select(0));
    select(0);
    document.querySelectorAll('[data-video]').forEach(details=>{
      const slide=details.closest('.slide'), player=details.querySelector('.thermal-player');
      const close=()=>{details.open=false;player.replaceChildren();};
      details.addEventListener('toggle',()=>{
        if (!details.open) player.replaceChildren();
        else if (!player.firstElementChild) {
          const frame=document.createElement('iframe');
          frame.title=details.dataset.title;
          frame.src=`https://www.youtube-nocookie.com/embed/${details.dataset.video}?autoplay=1&rel=0&playsinline=1`;
          frame.allow='autoplay; encrypted-media; picture-in-picture';
          frame.allowFullscreen=true;
          frame.referrerPolicy='strict-origin-when-cross-origin';
          player.append(frame);
        }
      });
      slide.addEventListener('lesson:reset',close);
      new MutationObserver(()=>{if (!slide.classList.contains('active')) close();})
        .observe(slide,{attributes:true,attributeFilter:['class']});
    });
  }

  const quiz=socrative('702. Smältvärme','SOC-36374243');
  publish({
    chapter:'Kapitel 7 · Värme och temperatur',title:'Smälta och stelna',
    goals:[
      {text:'Läsa av i en uppvärmningskurva när temperaturen ändras och när vattnet byter fas.',exercises:'714–715, 721 och 729. Jämför kurvan i exempel 7.7 på s. 243.',check:'Vad händer med vattnet på de två platåerna?',answer:'<p>Is smälter vid 0 °C. Flytande vatten kokar vid ungefär 100 °C vid normalt lufttryck. Temperaturen hålls konstant under respektive fasövergång.</p>'},
      {text:'Beräkna hur mycket energi som krävs för en temperaturändring eller en fasövergång.',exercises:'714, 716–723 och 725–727.',check:'Vilket samband använder du när vatten vid kokpunkten ska bli ånga?',answer:`<p>Multiplicera ångbildningsentalpiteten med vattenmassan.</p>${eq(sub(E,'å'),la+m)}`},
      {text:'Ställa upp en energibalans med flera steg när ett ämne avger energi som ett annat tar upp.',exercises:'725 och 728. Jämför flera energisteg i 720, 722, 727 och exempel 7.6 på s. 242.',check:'Vilka tre energitermer behövs för is vid −18 °C som smälter och blir varmare än 0 °C?',answer:'<p>Energi för att värma isen till 0 °C, smälta isen och värma smältvattnet. Tillsammans är de lika med den energi som den varmare delen avger i den idealiserade modellen.</p>'}
    ],
    start:{title:'Från is till vattenånga',body:question('Energi tillförs hela tiden. När är temperaturen ändå konstant? Rita kurvan du förväntar dig innan ni tittar.')},
    activity:[
      {title:'Följ isen hela vägen till vattenånga',label:'Lärardemonstration',body:`<p>Läraren värmer is i ett öppet, värmetåligt kärl på värmeplatta och visar temperaturen med en givare i innehållet, fri från botten. Följ smältningen, uppvärmningen av vattnet och när vattnet börjar koka. Stäng av plattan när kokningen syns.</p>${question('Skriv vad som förändras vid smältning och kokning. Jämför de tre observationerna med din skiss.')}${film('TjFfFQfHVYA','Värme och temperatur 3')}`,side:demo},
      {title:'Läs kurvan från vänster till höger',label:'Förutsäg och pröva',body:`<p>Vågrätt visas tillförd energi, lodrätt temperatur. Energiavstånden är schematiska. En lutande del visar en temperaturändring. En platå visar en fasövergång vid samma temperatur. Isen har lägre specifik värmekapacitet än vatten och värms därför snabbare vid samma massa och samma tillförda energi per sekund.</p>${question('Var skulle du hitta både is och vatten? Peka först på kurvan. Välj sedan det avsnitt du pekade på.')}`,side:graph},
      {title:'Vad går energin till på platåerna?',label:'Partiklar och energi',
        body:`<p>När temperaturen ökar ökar molekylernas genomsnittliga rörelseenergi. Vid smältning och kokning ökar i stället den potentiella energin i molekylernas växelverkan medan deras genomsnittliga rörelseenergi är konstant.</p>${question('När vatten stelnar, tar det då upp eller avger det energi? Vad händer vid kondensation? Motivera för en kamrat.')}`,
        side:wrapped(`<p>Vid temperaturändring</p>${eq(E,c+m+dT)}
          <p>Vid smältning</p>${eq(sub(E,'s'),ls+m)}${eq(ls,q(334,f(kJ,kg)))}
          <p>Vid kokning</p>${eq(sub(E,'å'),la+m)}${eq(la,q('2 260',f(kJ,kg)))}
          <p>Smältentalpitet och ångbildningsentalpitet är energi per kilogram. Det specifika smältvärmet och ångbildningsvärmet har enheten J/kg.</p>`),
        steps:['<p>Vid stelning och kondensation avges lika stor energi per kilogram som behövs för motsvarande övergång åt andra hållet. Vid avdunstning under kokpunkten lämnar molekyler vätskans yta och vätskan kan kylas.</p>']},
      {title:'Is i saftglaset',label:'Genomarbetat originalexempel',body:`<p>Häll 33 cl saft vid 14 °C i ett glas och tänk dig att 10 g is vid −18 °C läggs i. Använd saftens massa 0,33 kg och behandla den som vatten. Bortse från energiöverföring till glaset och luften.</p>
        <p>Räkna med 2 200 J/(kg·K) för is och 4 180 J/(kg·K) för vatten.</p>${question('Rita energins väg. Skriv vad saften avger och vad isen behöver ta upp i de tre blå stegen. Skatta sedan sluttemperaturen.')}`,side:saft,
        steps:[
          wrapped(`<p>Saften avger energi när den kyls.</p>${eq(ea,cv+m+par(t0+minus+ts))}
            <p>Isen värms till 0 °C, smälter och det smälta vattnet värms till samma sluttemperatur som saften.</p>
            ${eq(e1,ci+mi+sub('<mrow>'+dT+'</mrow>','is'))}${eq(sub('<mrow>'+dT+'</mrow>','is'),par(n(0)+minus+par(minus+n(18)))+u('K'),q(18,u('K')))}
            ${eq(e2,ls+mi)}${eq(e3,cv+mi+par(ts+minus+n(0)))}${eq(eu,e1+plus+e2+plus+e3)}`),
          wrapped(`<p>Sätt upptagen energi lika med avgiven energi och multiplicera in parentesen.</p>
            ${eq(eu,ea)}${eq(e1+plus+e2+plus+e3,ea)}
            ${eq(e1+plus+e2+plus+cv+mi+ts,cv+m+t0+minus+cv+m+ts)}
            ${eq(e1+plus+e2+minus+cv+m+t0,minus+cv+m+ts+minus+cv+mi+ts)}
            ${eq(e1+plus+e2+minus+cv+m+t0,ts+par(minus+cv+m+minus+cv+mi))}
            ${eq(ts,f(e1+plus+e2+minus+cv+m+t0,minus+cv+m+minus+cv+mi))}`),
          wrapped(`<p>Räkna täljaren i joule och nämnaren i joule per kelvin. Talen i beräkningen anges i SI-enheter.</p>
            ${eq(e1,mul(n('2 200'),n('0,010'),n(18))+u('J'),q(396,J))}
            ${eq(e2,mul(n('334 000'),n('0,010'))+u('J'),q('3 340',J))}
            ${eq(ts,f(n(396)+plus+n('3 340')+minus+mul(n('4 180'),n('0,33'),n(14)),minus+mul(n('4 180'),n('0,33'))+minus+mul(n('4 180'),n('0,010')))+degree)}
            ${eq(ts+approx+q('10,96',degree))}${eq(ts+approx+q(11,degree))}
            <p>Sluttemperaturen är över 0 °C, vilket stämmer med att all is smälte. Kontrollera gärna genom att lösa balansens ekvation med <em>x</em> som sluttemperatur i Desmos. I Socrative anger du två värdesiffror utan enhet.</p>`)
        ]},
      {title:'Er tur – från iskub till ånga',label:'Räkna tre delenergier',body:`<p>En iskub med sidan 1 m och temperaturen 0 °C ska bli vattenånga vid 100 °C. Beräkna den totala energin. Jämför sedan smältningen och förångningen var för sig med uppvärmningen.</p>${question('Skissa de tre stegen, räkna massan och välj ett samband för varje steg. Jämför din indelning med en kamrats innan ni visar lösningen.')}`,side:cube,
        steps:[
          wrapped(`${eq(m,v('ρ')+v('V'))}${eq(m,mul(n(917),n(1))+kg,q(917,kg))}
            ${energyChain(e1,ls+m,mul(n('334 000'),n(917))+J,q('306 278 000',J))}
            ${energyChain(e2,cv+m+dT,mul(n('4 180'),n(917),n(100))+J,q('383 306 000',J))}
            ${energyChain(e3,la+m,mul(n('2 260 000'),n(917))+J,q('2 072 420 000',J))}`),
          wrapped(`${eq(sub(E,'tot'),e1+plus+e2+plus+e3,q('2 762 004 000',J))}${eq(sub(E,'tot')+approx+q('2,76',u('GJ')))}
          ${eq(f(e3,e2)+approx+n('5,4'))}${eq(f(e1,e2)+approx+n('0,80'))}
          <p>Förångningen kräver cirka 5,4 gånger så mycket energi som uppvärmningen. Smältningen kräver ungefär 80 % av energin för uppvärmningen.</p>`)
        ]},
      {...quiz,body:quiz.body+
        '<p><a href="https://exam.net/fysik" target="_blank" rel="noopener">Öppna formelsamlingen i fysik</a>.</p>'},
      {title:'Följ upp en fråga och rätta den',label:'Jämför lösningar',body:`${question('Välj en fråga där olika svar kom fram. Markera på kurvan vilket förlopp frågan handlar om. Jämför sedan formelvalet med en kamrats och skriv en ny motivering.')}${film('NTJ2K7BZN8Q','Värme och temperatur 4')}`}
    ],
    book:{exercisePages:'s. 245–246',body:'<p>Läs s. 237–246. Börja med 714–720, fortsätt med 721–726 och avsluta med 727–729. <strong>Alla uppgifter 714–729 ska göras.</strong> Uppgifterna finns på s. 245–246. Gör klart resten hemma.</p><p>Inför nästa lektion: läs instruktionen till <a href="../laboration-specifik-varmekapacitet/">laborationen om specifik värmekapacitet</a> och ta reda på din labbgrupp.</p>',
      summary:[[3,'Hitta de två platåerna i uppvärmningskurvan.'],[4,'Välj samband för temperaturändring eller fasövergång.'],[5,'Följ energin från saft till is.'],[6,'Beräkna tre delenergier för iskuben.']]},
    connect
  });
})();
