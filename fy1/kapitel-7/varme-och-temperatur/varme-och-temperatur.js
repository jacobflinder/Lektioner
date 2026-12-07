(() => {
  'use strict';
  const { question, picture, eq, f, u, v, n, o, p, quantity, decimal, socrative } = window.Fy1Force;
  const {publish,text:thermalText,Q,M}=window.Fy1HeatMath;
  const E=v('E'), c=v('c'), m=v('m'), A=v('A'), h=v('h'), V=v('V'), dT=o('Δ')+v('T');
  const K=u('K'), kg=u('kg'), J=u('J'), kJ=u('kJ'), times=o('·');
  const heatUnit=f(kJ,kg+times+K);
  const videoId='9N1TOEXN8BU', videoTitle='Cool demo is smälter';
  const film=`<div class="ice-video"><div id="ice-player" class="ice-player"><button class="primary" type="button">Spela isdemonstrationen</button></div>
    <p><a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener">Öppna isdemonstrationen på YouTube</a></p></div>`;
  const transfers=picture(`<svg viewBox="0 0 402 173" role="img" aria-label="Ledning visas mellan fasta delar. Strömning visas i en vätska som cirkulerar. Strålning visas från solen till jorden.">
    <defs><marker id="heat-transfer-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#ad531c"/></marker></defs>
    <rect x="20" y="72" width="40" height="28" rx="3" fill="#d5a076"/><rect x="60" y="72" width="49" height="28" rx="3" fill="#b9dae3"/>
    <path d="M37 85H89 M199 100q-22 0-22-21 0-19 22-19t22 19q0 17-11 20 M300 84q7-11 14 0t14 0t14 0" fill="none" stroke="#ad531c" stroke-width="3" marker-end="url(#heat-transfer-tip)"/>
    <path d="M158 60v49h83V60" stroke="#69868e" stroke-width="2" fill="none"/><circle cx="287" cy="84" r="11" fill="#f1b881"/><circle cx="361" cy="84" r="11" fill="#08788b"/>
    <g fill="#173b48" font-size="16" font-family="system-ui" text-anchor="middle"><text x="64" y="141">Ledning</text><text x="199" y="141">Strömning</text><text x="327" y="141">Strålning</text></g>
  </svg>`, 'Pilarna visar vägen som energin överförs.');
  const tank=`<div id="heat-model" class="panel chapter-model">
    <svg viewBox="0 0 402 197" role="img" aria-label="Två vattenmängder på ett och två kilogram får samma energi. Två termometrar visar temperaturökningen efter jämförelse.">
      <rect x="90" y="51" width="27" height="98" rx="12" fill="#dae7eb" stroke="#69868e" stroke-width="2"/><rect x="276" y="51" width="27" height="98" rx="12" fill="#dae7eb" stroke="#69868e" stroke-width="2"/>
      <g id="heat-bars" hidden><rect id="heat-one" x="96" width="15" rx="6" fill="#ad531c"/><rect id="heat-two" x="282" width="15" rx="6" fill="#ad531c"/></g>
      <path d="M63 139h62 M249 139h62" stroke="#69868e" stroke-width="1.5" stroke-dasharray="4 4"/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><foreignObject  x="81" y="15" width="85" height="28" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math></div></foreignObject><foreignObject  x="270" y="15" width="85" height="28" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>2</mn><mspace width=".24em"/><mi mathvariant="normal">kg</mi></mrow></math></div></foreignObject><foreignObject  x="34" y="126" width="56" height="26" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">K</mi></mrow></math></div></foreignObject><foreignObject  x="222" y="126" width="54" height="26" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:15px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>0</mn><mspace width=".24em"/><mi mathvariant="normal">K</mi></mrow></math></div></foreignObject><foreignObject  x="100" y="158" width="240" height="30" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:16px system-ui;line-height:1.15;text-align:left;white-space:nowrap">Temperaturökning <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>Δ</mo><mi>T</mi></mrow></math></div></foreignObject></g>
    </svg>
    <label for="heat-input">Energi till vartdera kärlet <strong id="heat-input-value"></strong></label>
    <select id="heat-input"><option value="4.18">4,18 kJ</option><option value="8.36">8,36 kJ</option><option value="16.72">16,72 kJ</option></select>
    <button class="primary" type="button" aria-expanded="false">Kontrollera temperaturökningen</button><output aria-live="polite"></output></div>`;
  const pool=picture(`<svg viewBox="0 0 402 196" role="img" aria-label="Poolens yta är 14 kvadratmeter och vattnets djup 1,8 meter. Temperaturen ska stiga från 18 till 26 grader.">
    <path d="M47 132L87 77H310L348 132Z" fill="#c7e4eb" stroke="#08788b" stroke-width="2"/>
    <path d="M47 132H348V162H47Z" fill="#9fcbd7" stroke="#08788b" stroke-width="2"/>
    <path d="M360 132v30m-5-7 5 7 5-7" fill="none" stroke="#ad531c" stroke-width="2"/>
    <g fill="#173b48" font-size="17" font-family="system-ui"><foreignObject  x="122" y="28" width="230" height="31" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:17px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>18</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi><mo>→</mo><mn>26</mn><mspace width=".24em"/><mi mathvariant="normal">°C</mi></mrow></math></div></foreignObject><foreignObject  x="164" y="85" width="100" height="31" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:17px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>14</mn><mspace width=".24em"/><msup><mi mathvariant="normal">m</mi><mn>2</mn></msup></mrow></math></div></foreignObject><foreignObject  x="309" y="165" width="90" height="30" stroke="none" data-thermal-math="true"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:17px system-ui;line-height:1.15;text-align:left;white-space:nowrap"><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>1,8</mn><mspace width=".24em"/><mi mathvariant="normal">m</mi></mrow></math></div></foreignObject></g>
  </svg>`, 'Räkna minsta tillförda energi.');
  function connect() {
    const host=document.querySelector('#ice-player'), play=host.querySelector('button'), movieSlide=host.closest('.slide');
    function stop() {host.querySelector('iframe')?.remove(); play.hidden=false;}
    play.addEventListener('click',()=>{
      const frame=document.createElement('iframe'); frame.title=videoTitle;
      frame.src=`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
      frame.allow='autoplay; encrypted-media; picture-in-picture'; frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin'; play.hidden=true; host.append(frame); frame.focus();
    });
    movieSlide.addEventListener('lesson:reset',stop);
    new MutationObserver(()=>{if(!movieSlide.classList.contains('active')) stop();}).observe(movieSlide,{attributes:true,attributeFilter:['class']});
    const model=document.querySelector('#heat-model'), select=model.querySelector('select'), show=model.querySelector('button');
    let explored=false;
    function update(shown) {
      const energy=Number(select.value), rise=energy/4.18;
      for(const [id,value] of [['heat-one',rise],['heat-two',rise/2]]) {
        const bar=model.querySelector('#'+id); bar.setAttribute('y',139-20*value); bar.setAttribute('height',20*value);
      }
      model.querySelector('#heat-bars').toggleAttribute('hidden',!(shown||explored));
      model.querySelector('#heat-input-value').innerHTML=Q(decimal(energy),'kJ');
      show.setAttribute('aria-expanded',shown);
      show.textContent=shown ? 'Dölj temperaturvärdena' : 'Kontrollera temperaturökningen';
      model.querySelector('output').innerHTML=shown ? thermalText(`1 kg: +${decimal(rise)} K. 2 kg: +${decimal(rise/2)} K.`) : '';
    }
    select.addEventListener('change',()=>{explored=true;update(false);});show.addEventListener('click',()=>update(show.getAttribute('aria-expanded') === 'false'));
    model.closest('.slide').addEventListener('lesson:reset',()=>{select.selectedIndex=0;explored=false;update(false);}); update(false);
  }
  publish({
    chapter:'Kapitel 7 · Värme och temperatur',title:'Värme och temperatur 1',
    goals:[
      {text:'Skilja temperatur från energi som överförs som värme.',exercises:'701–704 och 712.',check:'Vad anger temperaturen om partiklarna i ett material?',answer:'<p>Temperaturen hänger samman med partiklarnas genomsnittliga rörelseenergi.</p>'},
      {text:'Känna igen ledning, strömning och strålning.',exercises:'706–708 och 710.',check:'Hur når solens energi jorden genom rymden?',answer:'<p>Genom strålning.</p>'},
      {text:'Använda specifik värmekapacitet för att beräkna energi eller temperaturändring.',exercises:'701–705, 709 och 711–713.',check:'Hur ändras energin som behövs om massan fördubblas och temperaturökningen ska vara densamma?',answer:'<p>Det krävs dubbelt så mycket energi för samma material.</p>'}
    ],
    start:{title:'Vilken isbit smälter snabbast?',body:question('Känn på metall och skumgummi som har legat i samma rum. Lägg lika stora isbitar på dem. Förutsäg var isen smälter snabbast. Motivera innan ni ser demonstrationen.')},
    activity:[
      {title:'Se isen smälta',label:'Film och observation',body:`${question('Jämför isbitarna medan filmen går. Var överförs energi till isen snabbast? Markera riktningen från den varmare plattan till isen.')}${film}`,
        steps:['<p>Metallen leder energi från den varmare omgivningen till isen snabbare. Samma metall känns kall mot handen eftersom energi då leds från handen till metallen.</p>']},
      {title:'Tre sätt för värme att överföras',label:'Läs tre figurer',
        body:`<p>Energi överförs spontant som värme från högre till lägre temperatur. Temperaturen hänger samman med partiklarnas genomsnittliga rörelseenergi.</p>${question('Matcha ledning, strömning och strålning med en varm sked, luft som stiger över ett element och solens energi genom rymden.')}`,side:transfers,
        steps:['<p>Skeden överför energi genom materialet. Den varma luften stiger och för med sig energi. Solens strålning kan färdas genom vakuum.</p>']},
      {title:'Samma energi i två enheter',label:'Läs en energietikett',body:`<p>I originalet anges 2 090 kJ och 498 kcal för samma mängd choklad. En kilokalori motsvarar ungefär energin som höjer temperaturen i ett kilogram vatten med en kelvin.</p>${question('Dela kilojoule med kilokalorier. Jämför ditt värde med vattnets specifika värmekapacitet 4,18 kJ/(kg·K).')}`,
        steps:[`${eq(f(quantity('2 090',kJ),quantity(498,u('kcal')))+o('≈')+quantity('4,20',f(kJ,u('kcal'))))}<p>Etiketten ger ungefär 4,2 kJ per kilokalori.</p>`]},
      {title:'Samma energi till olika mycket vatten',label:'Förutsäg och pröva',
        body:`<p>Specifik värmekapacitet är energi per kilogram och kelvin. Vatten har ungefär 4,18 kJ/(kg·K).</p>${eq(E,c+m+dT)}${question('Förutsäg temperaturökningen för 1 kg och 2 kg vatten om båda får 8,36 kJ. Välj sedan energin och jämför temperaturstaplarna. Kontrollera dina beräknade värden.')}`,side:tank},
      {title:'Beräkna energin för att värma poolen',label:'Genomarbetat originalexempel · 705',
        body:`<p>Använd vattnets densitet 997 kg/m³ och värmekapacitet 4,18 kJ/(kg·K). Bortse från energiöverföring till omgivningen.</p>${question('Utgå från poolens mått. Beräkna volym, massa och temperaturökning innan du sätter in värdena i värmeformeln.')}`,side:pool,
        steps:[`${eq(V,A+h)}${eq(V,quantity('25,2',p(u('m'),n(3))))}${eq(m,v('ρ')+V)}${eq(m,n(997)+times+quantity('25,2',kg),quantity('25 124,4',kg))}`,`${eq(dT,n(26)+o('−')+quantity(18,K),quantity(8,K))}<p>Skillnaden är lika stor i kelvin och i celsiusgrader.</p>${eq(E,c+m+dT)}${eq(E,n('4,18')+times+n('25 124,4')+times+quantity(8,kJ))}${eq(E+o('≈')+quantity(840,u('MJ')))}<p>Det går åt ungefär 840 MJ.</p>`]},
      socrative('701. Värme','SOC-36255543'),
      {title:'Förklara om efter Socrative',label:'Svara, jämför och rätta',body:question('Välj en fråga där olika svar kom fram. Rita energins väg eller skriv den första formelraden för en kamrat. Gå tillbaka till uppgiften och formulera ett nytt svar med rätt enhet.')}
    ],
    book:{exercisePages:'s. 236',body:'<p>Läs s. 230–236 och gör <strong>alla uppgifter 701–713</strong> på s. 236. Börja med 701–705, fortsätt med 706–713 och markera 705 om den är gjord tillsammans. Gör klart resten hemma.</p><p><a href="https://youtu.be/NjroVBwbZCE">Värme och temperatur 1 – teori</a> · <a href="https://youtu.be/GAuGnA-1UGI">Värme och temperatur 2 – exempel</a></p>',summary:[[2,'Se ledningen från plattan till isen.'],[3,'Jämför ledning, strömning och strålning.'],[5,'Använd E = cmΔT.'],[6,'Beräkna volym och massa före energin.']]},connect
  });
})();
