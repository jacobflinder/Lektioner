(() => {
  'use strict';
  const { question, eq, f, u, v, n, o, sub, quantity, decimal, publish } = window.Fy1Force;
  const p = v('p'), I = v('I'), dt = o('Δ')+v('t');
  const before = sub(p,'före'), after = sub(p,'efter'), Ns = u('N')+u('s');
  const pUnit = u('kg')+'<mspace width=".18em"/>'+f(u('m'),u('s'));
  const impulse = `<div id="review-impulse" class="panel chapter-model">
    <svg viewBox="0 0 402 163" role="img" aria-label="En rörelsemängdsaxel med startvärde fyra och två möjliga negativa impulser. Förutsäg var slutpunkten hamnar.">
      <defs><marker id="review-impulse-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#ad531c"/></marker></defs>
      <path d="M26 112h347 M64 107v10 M129 107v10 M194 103v18 M259 107v10 M324 107v10" fill="none" stroke="#69868e" stroke-width="2"/>
      <path id="review-impulse-arrow" fill="none" stroke="#ad531c" stroke-width="3" marker-end="url(#review-impulse-tip)"/>
      <circle cx="324" cy="112" r="7" fill="#08788b"/>
      <circle id="review-impulse-end" cy="112" r="6" fill="#ad531c" hidden/>
      <g fill="#173b48" font-size="16" font-family="system-ui"><text x="56" y="139">−4</text><text x="119" y="139">−2</text><text x="188" y="139">0</text><text x="254" y="139">2</text><text x="319" y="139">4</text><text x="285" y="31">p (kg·m/s)</text></g>
    </svg>
    <label for="review-impulse-value">Impuls åt vänster</label>
    <select id="review-impulse-value"><option value="2">−2 Ns</option><option value="6">−6 Ns</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa rörelsemängden efter</button>
    <output aria-live="polite"></output></div>`;

  function connect() {
    const panel = document.querySelector('#review-impulse'), select = panel.querySelector('select'), button = panel.querySelector('button');
    const arrow = panel.querySelector('#review-impulse-arrow'), marker = panel.querySelector('#review-impulse-end');
    let explored=false;
    function update(shown) {
      const shift = Number(select.value), final = 4-shift;
      arrow.setAttribute('d',`M324 77h${-32.5*shift}`);
      marker.setAttribute('cx',194+32.5*final);
      marker.toggleAttribute('hidden',!(shown||explored));
      button.setAttribute('aria-expanded',shown);
      button.textContent = shown ? 'Dölj rörelsemängden efter' : 'Visa rörelsemängden efter';
      panel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(shown ? `4 − ${shift} = ${decimal(final)} kg·m/s. Rörelsen går åt ${final===0?'inte alls':final<0?'vänster':'höger'}.` : '');
    }
    select.addEventListener('change',()=>{explored=true;update(false);});
    button.addEventListener('click',()=>update(button.getAttribute('aria-expanded') === 'false'));
    panel.closest('.slide').addEventListener('lesson:reset',()=>{select.value='2';explored=false;update(false);}); update(false);
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',title:'Repetition inför veckokoll – rörelsemängd',
    goals:[
      {text:'Använda tecken för rörelsemängd och impuls.',exercises:'533–535, 537 och 539–542.',check:'När kan en impuls åt vänster få ett föremål som rör sig åt höger att vända?',answer:'<p>När impulsens belopp är större än rörelsemängden åt höger före påverkan.</p>'},
      {text:'Välja ett system och avgöra om dess rörelsemängd bevaras.',exercises:'543–544, 548 och 551–554.',check:'Varför tar två motriktade inre impulser ut varandra i systemets summa?',answer:'<p>De har lika stora belopp och motsatta riktningar. Båda impulsbidragen ingår i summan för systemet.</p>'},
      {text:'Välja rätt samband för elastisk respektive fullständigt oelastisk stöt.',exercises:'545, 547, 549 och 555–556.',check:'Vilket samband ersätter gemensam sluthastighet vid en elastisk stöt?',answer:'<p>Systemets rörelseenergi före är lika stor som dess rörelseenergi efter. Rörelsemängdens bevarande används också.</p>'}
    ],
    start:{title:'Vilket steg behöver du repetera?',body:question('Välj tecken, impuls, systemgräns eller stöttyp. Hitta en tidigare bokuppgift där just det steget spelar roll och skriv vad du behöver kunna för att börja.')},
    activity:[
      {title:'Tecknet visar riktningen',label:'Välj riktning före räkning',
        body:question('Ange positiv riktning och rita två lika långa fartpilar i motsatta riktningar. Vad händer med den totala rörelsemängden om föremålen har samma massa?'),
        steps:[`${eq(p,v('m')+v('v'))}<p>Med lika massa och lika stor fart får rörelsemängderna motsatta tecken och samma belopp. Summan blir noll.</p>`]},
      {title:'Bromsas föremålet eller vänder det?',label:'Förutsäg och pröva',
        body:`<p>Höger är plus. Punkten på axeln visar värdet före. Den bruna pilen visar impulsen som en ändring längs samma axel.</p>${eq(after,before+o('+')+I)}${question('Välj −2 Ns och −6 Ns. Förutsäg i vilket fall slutpunkten hamnar till vänster om noll. Ändra sedan impulsen och jämför slutpunkten. Kontrollera det beräknade värdet.')}`,side:impulse},
      {title:'Välj system och bedöm yttre påverkan',label:'Rita gränsen',
        body:question('Två vagnar krockar på en plan bana. Rita en systemgräns runt en ensam vagn och sedan runt båda. Var hamnar kraften från den andra vagnen i respektive figur?'),
        steps:[`${eq(before,after)}<p>Med båda vagnarna i systemet tar deras motriktade impulser ut varandra. Sambandet gäller när yttre impuls under stöten är försumbar.</p>`]},
      {title:'Välj ett villkor till',label:'Förklara den andra ekvationen',
        body:question('Skriv rörelsemängdens bevarande för båda stöttyperna. Förklara sedan för en kamrat vilket extra villkor du använder när två vagnar fastnar respektive när de studsar elastiskt.'),
        steps:['<p>Vid fastnande får vagnarna gemensam sluthastighet. Vid en elastisk stöt bevaras den totala rörelseenergin. En studs där rörelseenergin minskar är oelastisk.</p>']},
      {title:'Gå tillbaka till rätt genomgång',label:'Elevernas tur',
        body:`${question('Försök göra om ett steg från den uppgift du valde i början. Jämför först med din egen skiss och öppna sedan rätt genomgång.')}
          <ul><li><a href="../rorelsemangd-och-impuls/#bild-4">Impulslagen från kraftlagen</a></li><li><a href="../elastiska-och-oelastiska-stotar/#bild-5">Två samband vid elastisk stöt</a></li><li><a href="../laboration-impuls-och-rorelsemangd/#bild-4">Vagnens och påsens rörelsemängd</a></li></ul>`}
    ],
    book:{exercisePages:'s. 185 och 193–194',body:'<p>Repetera med <strong>tidigare tilldelade 533–558</strong> på s. 185 och 193–194. Välj först en uppgift som tränar steget du markerade vid starten. Skriv teckenvalet, rita före och efter och kontrollera enheten.</p>',
      summary:[[2,'Tecknet visar rörelsemängdens riktning.'],[3,'Impuls ändrar rörelsemängden.'],[4,'Välj system och bedöm yttre impuls.'],[5,'Välj rätt villkor för stöttypen.']]},connect
  });
})();
