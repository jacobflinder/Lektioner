(() => {
  'use strict';
  const { question, picture, graph, eq, f, u, v, n, o, sub, quantity, decimal } = window.Fy1Force;
  const {publish,text:thermalText,Q,M,fitGraph}=window.Fy1HeatMath;
  const E=v('E'), c=v('c'), m=v('m'), P=v('P'), t=v('t'), T=v('T'), k=v('k');
  const dT=o('Δ')+T, times=o('·'), approx=o('≈');
  const K=u('K'), s=u('s'), cUnit=f(u('J'),u('kg')+times+K);
  const wrapped=content=>`<div class="thermal-math">${content}</div>`;
  const line=[[0,0],[120,4.8]];
  const points=[[0,0],[30,1.2],[60,2.4],[90,3.6],[120,4.8]];
  const readings=[[0,0],[30,1.1],[60,2.5],[90,3.5],[120,4.9]];
  const example=graph({id:'report-graph',title:'Övningsgraf med mätpunkter och en anpassad linje för vattnets temperaturökning.',
    xMax:120,yMax:6,xTicks:[0,30,60,90,120],yTicks:[0,2,4,6],yLabel:'ΔT (K)',
    overlay:({x,y,poly})=>`
      <polyline points="${poly(line)}" fill="none" stroke="#08788b" stroke-width="3.6"/>
      <polyline id="report-triangle" points="" fill="none" stroke="#ad531c" stroke-width="2" stroke-dasharray="5 4"/>
      <g fill="#173b48">${readings.map(([time,rise])=>`<circle cx="${x(time)}" cy="${y(rise)}" r="3.5"/>`).join('')}</g>
      <g id="report-markers"></g>
      ${points.map(([time,rise],index)=>`<circle data-graph-point="${index}" cx="${x(time)}" cy="${y(rise)}" r="13" fill="transparent" style="cursor:pointer"/>`).join('')}`});
  fitGraph(example);
  example.svg=example.svg.replace('<mi>ΔT (K)</mi>',o('Δ')+v('T')+o('(')+u('K')+o(')'));
  const graphPanel=`<div id="report-model" class="panel thermal-model">
    ${example.svg}
    <p>Övningsgraf. Prickarna är mätvärden och linjen är anpassad till dem.</p>
    <div class="thermal-controls" role="group" aria-label="Välj tid på linjen">
      ${points.map(([time],index)=>`<button type="button" aria-pressed="false" aria-label="${time} s" data-point="${index}">${Q(time,'s')}</button>`).join('')}
    </div>
    <output aria-live="polite">Välj två tider.</output>
  </div>`;
  const coast=picture(`<svg viewBox="0 0 390 160" role="img" aria-label="Kust i genomskärning med sjö till vänster och land till höger.">
    <path d="M22 104H184L205 153H22Z" fill="#b9dae3"/>
    <path d="M184 104L226 82H368V153H205Z" fill="#d9b795"/>
    <path d="M22 104H184L226 82H368" fill="none" stroke="#69868e" stroke-width="2"/>
    <circle cx="291" cy="33" r="15" fill="#e2a35c"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="66" y="130">Sjö</text><text x="246" y="116">Land</text></g>
  </svg>`,'Rita pilar i luften ovanför sjön och land.');
  function connect() {
    const model=document.querySelector('#report-model');
    const buttons=[...model.querySelectorAll('button')];
    const markers=model.querySelector('#report-markers'), triangle=model.querySelector('#report-triangle');
    const result=model.querySelector('output');
    let selected=[];
    function draw() {
      buttons.forEach((button,index)=>button.setAttribute('aria-pressed',selected.includes(index)));
      const pair=selected.map(index=>points[index]).sort(([a],[b])=>a-b);
      const positions=pair.map(([time,rise])=>[example.x(time),example.y(rise)]);
      markers.replaceChildren(...positions.map(([x,y])=>{
        const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
        dot.setAttribute('cx',x);
        dot.setAttribute('cy',y);
        dot.setAttribute('r',6);
        dot.setAttribute('fill','#ad531c');
        return dot;
      }));
      triangle.setAttribute('points','');
      if (pair.length===2) {
        const [[xa,ya],[xb,yb]]=positions;
        triangle.setAttribute('points',`${xa},${ya} ${xb},${ya} ${xb},${yb}`);
        const [[t1,y1],[t2,y2]]=pair;
        result.innerHTML=`Från ${M(n(t1))} till ${Q(t2,'s')} stiger linjen ${Q(decimal(y2-y1),'K')}. Dividera höjdskillnaden med ${Q(t2-t1,'s')}.`;
      } else {
        result.textContent=pair.length ? 'Välj en andra tid.' : 'Välj två tider.';
      }
    }
    function choose(index) {
      if (selected.includes(index)) selected=selected.filter(value=>value!==index);
      else selected=[...selected.slice(-1),index];
      draw();
    }
    buttons.forEach((button,index)=>button.addEventListener('click',()=>choose(index)));
    model.querySelectorAll('[data-graph-point]').forEach(hit=>{
      hit.addEventListener('click',()=>choose(Number(hit.dataset.graphPoint)));
    });
    model.closest('.slide').addEventListener('lesson:reset',()=>{selected=[];draw();});
    draw();
  }
  publish({
    chapter:'Kapitel 7 · Värme och temperatur',title:'Uppgifter och labbrapport',
    goals:[
      {text:'Använda två punkter på den anpassade linjen för att bestämma vattnets värmekapacitet.',exercises:'Grafövningen och beräkningen med gruppens egna värden.',check:'Vad behöver du förutom lutningen för att bestämma c?',answer:'<p>Vattnets massa och värmarens effekt. Dividera effekten med produkten av massan och lutningen.</p>'},
      {text:'Skriva en resultatdel och diskutera åt vilket håll en felkälla påverkar värdet.',exercises:'Rapportens resultat, jämförelse med tabellvärde och diskussion.',check:'Hur påverkas beräknat c om mätkurvan har blivit för flack?',answer:'<p>Det beräknade värdet blir för högt eftersom lutningen finns i nämnaren.</p>'},
      {text:'Välja energisamband vid temperaturändring och fasövergång.',exercises:'Bokuppgifter 701–705 och 714, 716–720 och 722.',check:'Vilket samband använder du för is vid 0 °C som ska smälta?',answer:`<p>Multiplicera isens smältentalpitet med massan.</p>${eq(E,sub(v('L'),'s')+m)}`}
    ],
    start:{title:'Vad behöver bli klart i dag?',body:question('Ta fram mättabellen, rapporten och en värmeuppgift där du fastnat. Markera vad du kan göra själv och skriv en fråga som du vill reda ut med gruppen eller läraren.')},
    activity:[
      {title:'Från mätvärden till lutning',label:'Välj två punkter',body:`<p>Tid ligger på x-axeln och temperaturökning på y-axeln. Använd två avläsningar på den anpassade linjen, gärna långt ifrån varandra. Lutningens enhet är K/s.</p>${question('Välj först 30 s och 90 s. Beräkna lutningen. Välj sedan två andra tider och förutsäg om lutningen ändras.')}`,side:graphPanel,
        steps:[wrapped(`${eq(k,f(sub(T,'2')+o('−')+sub(T,'1'),sub(t,'2')+o('−')+sub(t,'1')))}
          ${eq(k,f(quantity('2,4',K),quantity(60,s)),quantity('0,040',f(K,s)))}
          <p>Avståndet mellan punkterna ändras, men kvoten är densamma på den raka linjen.</p>`)]},
      {title:'Bestäm c med era egna värden',label:'Skriv beräkningen i rapporten',
        body:`<p>Vid konstant effekt ger värmaren energin <em>P·t</em>. Vattnets temperaturökning kräver <em>cmΔT</em>. I labbmodellen sätter vi energierna lika.</p>${question('Ta er egen graf, massa och effekt. Läs av två punkter, bestäm lutningen och räkna ut c. Kontrollera enheten med en kamrat.')}`,
        side:wrapped(`${eq(E,P+t)}${eq(E,c+m+dT)}${eq(dT,f(P,c+m)+times+t)}${eq(k,f(P,c+m))}${eq(c,f(P,m+k))}`),
        steps:[wrapped(`<p>Rimlighetskontroll med övningsgrafen. Om effekten är 84 W och vattenmassan 0,50 kg blir resultatet:</p>${eq(c,f(P,m+k))}${eq(c,f(n(84),n('0,50')+times+n('0,040'))+cUnit,quantity('4 200',cUnit))}${eq(c+approx+n('4,2')+f(u('kJ'),u('kg')+times+K))}<p>Använd gruppens egna värden i rapporten.</p>`)]},
      {title:'Resultat eller diskussion?',label:'Jämför i grupp',body:`${question('Var ska följande stå i rapporten? A. Grafen ger lutningen 0,040 K/s. B. Kärlet tog sannolikt upp en del energi. Placera meningarna, och markera ett motsvarande ställe i din egen rapport.')}`,
        side:`<div class="panel"><h2>På bordet</h2><ul><li>Syfte och teori med storheter och enheter</li><li>Materiel och metod som går att upprepa</li><li>Tabell, graf och resultat med enheter</li><li>Diskussion och referenser</li></ul></div>`,
        steps:['<p>A hör till resultatet. B hör till diskussionen. Jämför ert värde med ungefär 4 180 J/(kg·K) och förklara om den felkälla ni valt kan göra värdet större eller mindre.</p>']},
      {title:'Välj första formelraden',label:'Bokarbete i värme',body:`${question('Öppna 717 och 720. Markera när temperaturen ändras och när isen byter fas. Skriv första formelraden för varje del innan du sätter in tal.')}`,
        side:wrapped(`<p>Temperaturändring</p>${eq(E,c+m+dT)}<p>Smältning</p>${eq(E,sub(v('L'),'s')+m)}`),
        steps:['<p>717 gäller smältning av nollgradig is. I 720 behövs smältvärmet för den första delen och vattnets värmekapacitet för uppvärmningen av smältvattnet. Visa läraren vilken rad du vill ha hjälp med.</p>']},
      {title:'Värme och rörelse vid kusten',label:'Tillämpa en förklaring',body:`<p>På en solig dag värms marken snabbare än sjön. Vatten har hög specifik värmekapacitet.</p>${question('Rita kustlinjen från sidan. Peka ut var luften stiger och rita vindens riktning nära marken. Förklara med värmekapacitet och strömning.')}`,side:coast,steps:['<p>Luften över det varmare landet stiger. Nära marken strömmar svalare luft från sjön mot land och ersätter den stigande luften.</p><p>Om din klass har fått instuderingsfrågorna om klimat och väder i Teams finns uppgiften där också.</p>']}
    ],
    book:{title:'Arbeta vidare med uppgifterna och rapporten',goalReferenceLabel:'Uppgift',exitIntro:'Svara enskilt. Använd sedan din rapport och ditt bokarbete för att visa var du arbetat med varje mål.',
      body:'<p>Gör klart rapportens graf, beräkning och diskussion. Läs rapporten en gång som om du själv skulle upprepa försöket och lämna enligt klassens instruktion.</p><p>Fortsätt med tidigare tilldelade <strong>701–729</strong>, på s. 236 och s. 245–246. Gör klart uppgifter du har kvar. Inför nästa pass, försök lösa om en uppgift där du fastnade och markera raden du vill gå igenom.</p><p><a href="../laboration-specifik-varmekapacitet/#bild-4">Tillbaka till laborationens beräkning</a></p>',
      summary:[[2,'Bestäm lutningen med två punkter.'],[3,'Räkna ut c.'],[4,'Skilj resultat från diskussion.'],[5,'Välj energisamband i boken.']]},
    connect
  });
})();
