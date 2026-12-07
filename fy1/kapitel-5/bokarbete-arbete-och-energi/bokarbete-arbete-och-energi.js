(() => {
  'use strict';
  const { question, graph, picture, decimal, publish } = window.Fy1Force;
  const links = '../arbete-och-energi/';
  const pull = "<div id=\"review-pull\" class=\"panel chapter-model\">\n  <label for=\"review-pull-angle-control\">Dragkraftens vinkel: <strong id=\"review-pull-angle-value\">0°</strong></label>\n  <input id=\"review-pull-angle-control\" type=\"range\" min=\"0\" max=\"90\" step=\"5\" value=\"0\">\n  <svg viewBox=\"0 0 396 282\" role=\"img\" aria-labelledby=\"review-pull-title\">\n    <title id=\"review-pull-title\">Pulka med konstant dragkraft, horisontell och vertikal komposant samt arbete vid horisontell förflyttning</title>\n    <defs>\n      <marker id=\"review-pull-force-head\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5 0 10Z\" fill=\"#173b48\"/></marker>\n      <marker id=\"review-pull-x-head\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5 0 10Z\" fill=\"#08788b\"/></marker>\n      <marker id=\"review-pull-y-head\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5 0 10Z\" fill=\"#ad531c\"/></marker>\n      <marker id=\"review-pull-move-head\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0L10 5 0 10Z\" fill=\"#38734c\"/></marker>\n    </defs>\n    <g font-family=\"system-ui,sans-serif\" fill=\"#173b48\">\n      <text x=\"14\" y=\"16\" font-size=\"13\">Samma dragkraft: 20 N</text>\n      <text x=\"255\" y=\"34\" font-size=\"13\" fill=\"#08788b\">Fₛ = längs marken</text>\n      <text x=\"255\" y=\"52\" font-size=\"13\" fill=\"#ad531c\">Fᵧ = uppåt</text>\n      <path d=\"M15 169H381\" stroke=\"#69868e\" stroke-width=\"2\"/>\n      <path d=\"M29 151q43 24 98 0l11-8\" stroke=\"#69868e\" stroke-width=\"3\" fill=\"none\"/>\n      <rect x=\"41\" y=\"113\" width=\"69\" height=\"38\" rx=\"6\" fill=\"#c7e1e8\" stroke=\"#173b48\" stroke-width=\"1.5\"/>\n      <path id=\"review-pull-projection\" stroke=\"#78909b\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\" fill=\"none\"/>\n      <path id=\"review-pull-angle\" stroke=\"#78909b\" stroke-width=\"1.4\" fill=\"none\"/>\n      <line id=\"review-pull-horizontal\" x1=\"120\" y1=\"145\" stroke=\"#08788b\" stroke-width=\"4\" marker-end=\"url(#review-pull-x-head)\"/>\n      <line id=\"review-pull-vertical\" x1=\"120\" y1=\"145\" stroke=\"#ad531c\" stroke-width=\"4\" marker-end=\"url(#review-pull-y-head)\"/>\n      <line id=\"review-pull-force\" x1=\"120\" y1=\"145\" stroke=\"#173b48\" stroke-width=\"2.5\" marker-end=\"url(#review-pull-force-head)\"/>\n      <circle cx=\"120\" cy=\"145\" r=\"3\" fill=\"#173b48\"/>\n      <text id=\"review-pull-force-label\" font-size=\"14\">F</text>\n      <text id=\"review-pull-angle-label\" font-size=\"12\">α</text>\n      <path d=\"M137 182H300\" stroke=\"#38734c\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#review-pull-move-head)\"/>\n      <text x=\"218\" y=\"197\" text-anchor=\"middle\" fill=\"#38734c\" font-size=\"13\">Förflyttning 3,0 m</text>\n      <text x=\"12\" y=\"220\" font-size=\"13\">Fₛ</text><rect x=\"123\" y=\"208\" width=\"205\" height=\"13\" rx=\"3\" fill=\"#dce8eb\"/><rect id=\"review-pull-bar-x\" x=\"123\" y=\"208\" width=\"0\" height=\"13\" rx=\"3\" fill=\"#08788b\"/><text x=\"335\" y=\"220\" font-size=\"12\">20 N</text>\n      <text x=\"12\" y=\"244\" font-size=\"13\">Fᵧ</text><rect x=\"123\" y=\"232\" width=\"205\" height=\"13\" rx=\"3\" fill=\"#dce8eb\"/><rect id=\"review-pull-bar-y\" x=\"123\" y=\"232\" width=\"0\" height=\"13\" rx=\"3\" fill=\"#ad531c\"/><text x=\"335\" y=\"244\" font-size=\"12\">20 N</text>\n      <text x=\"12\" y=\"268\" font-size=\"13\">Arbete W</text><rect x=\"123\" y=\"256\" width=\"205\" height=\"13\" rx=\"3\" fill=\"#dce8eb\"/><rect id=\"review-pull-bar-work\" x=\"123\" y=\"256\" width=\"0\" height=\"13\" rx=\"3\" fill=\"#38734c\"/><text x=\"335\" y=\"268\" font-size=\"12\">60 J</text>\n    </g>\n  </svg>\n  <small>Pilarna Fₛ och Fᵧ är komposanter av samma dragkraft, inte extra krafter. Staplarna har fasta skalor; den lodräta komposanten uträttar inget arbete vid horisontell förflyttning.</small>\n  <button class=\"primary\" type=\"button\" aria-expanded=\"false\">Visa beräkningen</button>\n  <output aria-live=\"polite\"></output>\n </div>";
  const spring = graph({
    id:'review-spring-graph',title:'Kraften stiger från 0 till 16 N när fjädern förlängs 0,20 m',
    xMax:.2,yMax:16,xTicks:[0,.05,.1,.15,.2],yTicks:[0,4,8,12,16],xLabel:'s (m)',yLabel:'Fₛ (N)',path:[[0,0],[.2,16]],
    overlay:({poly})=>`<polygon points="${poly([[0,0],[.2,16],[.2,0]])}" fill="#bddbe3" hidden id="review-spring-area"/>`
  });
  const springModel = `<div id="review-spring" class="panel chapter-model">${spring.svg}
    <button class="primary" type="button" aria-expanded="false">Markera arean</button>
    <output aria-live="polite"></output>
  </div>`;

  const shelves = picture(`<svg viewBox="0 0 396 196" role="img" aria-label="Två hyllor ligger 0,50 respektive 1,50 meter över golvet. En låda flyttas från den lägre till den högre.">
    <path d="M33 166H366 M58 123H169 M242 40H347 M132 123v43 M310 40v126" fill="none" stroke="#69868e" stroke-width="2"/>
    <rect x="72" y="96" width="44" height="27" rx="4" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
    <rect x="258" y="13" width="44" height="27" rx="4" fill="#d5e8ed" stroke="#08788b" stroke-width="2"/>
    <path d="M156 121l74-70m-11 0h11v11" fill="none" stroke="#ad531c" stroke-width="3"/>
    <g fill="#173b48" font-family="system-ui" font-size="16"><text x="60" y="147">0,50 m</text><text x="248" y="121">1,50 m</text><text x="35" y="190">Golv</text></g>
  </svg>`, 'Båda höjderna är mätta från golvet.');


  function connectPull() {
    const panel=document.querySelector('#review-pull'), input=panel.querySelector('input'), button=panel.querySelector('button'), result=panel.querySelector('output');
    const get=key=>panel.querySelector('#review-pull-'+key);
    let shown=false;
    const fmt=n=>Number(n.toFixed(2)).toLocaleString('sv-SE',{maximumFractionDigits:2});
    function update(){
      const degrees=Number(input.value), rad=degrees*Math.PI/180;
      const cos=degrees===90?0:Math.cos(rad), sin=degrees===0?0:Math.sin(rad);
      const ox=120,oy=145,L=112,x=ox+L*cos,y=oy-L*sin;
      const endpoint=(key,x2,y2,visible=true)=>{const a=get(key);a.setAttribute('x2',x2);a.setAttribute('y2',y2);a.toggleAttribute('hidden',!visible);a.style.display=visible?'':'none';};
      endpoint('force',x,y);
      endpoint('horizontal',x,oy,cos!==0);
      endpoint('vertical',ox,y,sin!==0);
      get('projection').setAttribute('d',degrees===0||degrees===90?'':'M'+ox+' '+y+'H'+x+'V'+oy);
      get('angle').setAttribute('d',degrees===0?'':'M'+(ox+26)+' '+oy+'A26 26 0 0 0 '+(ox+26*cos)+' '+(oy-26*sin));
      window.Fy1Force.moveLabel(get('force-label'),x+8,Math.max(28,y-8));
      window.Fy1Force.moveLabel(get('angle-label'),ox+38*Math.cos(rad/2),oy-38*Math.sin(rad/2)-5);
      get('bar-x').setAttribute('width',205*cos);
      get('bar-y').setAttribute('width',205*sin);
      get('bar-work').setAttribute('width',205*cos);
      get('angle-value').innerHTML = window.Fy1Force.energyMath.text(degrees+'°');input.setAttribute('aria-valuetext',degrees+' grader');
      button.setAttribute('aria-expanded',shown);
      button.textContent=shown?'Dölj beräkningen':'Visa beräkningen';

      // Only numeric values derived from the range input are interpolated into MathML.
      const sub=k=>'<msub><mi>F</mi><mi>'+k+'</mi></msub>';
      const angle='<mn>'+degrees+'</mn><mo>°</mo>';
      const num=n=>'<mn>'+fmt(n)+'</mn>';
      const line=body=>'<span style="display:block;margin-top:16px"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mrow>'+body+'</mrow></math></span>';
      const trig=name=>'<mi mathvariant="normal">'+name+'</mi>';
      const N='<mspace width="0.15em"/><mtext>N</mtext>',J='<mspace width="0.15em"/><mtext>J</mtext>';
      result.innerHTML=shown?line(sub('s')+'<mo>=</mo><mi>F</mi>'+trig('cos')+'<mi>α</mi><mo>=</mo>'+num(20)+N+'<mo>·</mo>'+trig('cos')+angle+'<mo>≈</mo>'+num(20*cos)+N)+
        line(sub('y')+'<mo>=</mo><mi>F</mi>'+trig('sin')+'<mi>α</mi><mo>=</mo>'+num(20)+N+'<mo>·</mo>'+trig('sin')+angle+'<mo>≈</mo>'+num(20*sin)+N)+
        line('<mi>W</mi><mo>=</mo>'+sub('s')+'<mi>Δ</mi><mi>s</mi><mo>=</mo>'+num(20)+N+'<mo>·</mo>'+trig('cos')+angle+'<mo>·</mo><mn>3,0</mn><mspace width="0.15em"/><mtext>m</mtext><mo>≈</mo>'+num(60*cos)+J):'';

    }
    input.addEventListener('input',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    panel.closest('.slide').addEventListener('lesson:reset',()=>{input.value='0';shown=false;update();});
    update();
  }

  function connect() {
    connectPull();
    const springPanel = document.querySelector('#review-spring'), shade = springPanel.querySelector('button');
    function updateArea(visible) {
      springPanel.querySelector('#review-spring-area').toggleAttribute('hidden', !visible);
      shade.setAttribute('aria-expanded', visible);
      shade.textContent = visible ? 'Dölj arean' : 'Markera arean';
      springPanel.querySelector('output').innerHTML = window.Fy1Force.energyMath.text(visible ? 'W = 0,20 m · 16 N / 2 = 1,6 J.' : '');
    }
    shade.addEventListener('click', () => updateArea(shade.getAttribute('aria-expanded') === 'false'));
    springPanel.closest('.slide').addEventListener('lesson:reset', () => updateArea(false));
  }

  publish({
    chapter:'Kapitel 5 · Energi och rörelsemängd',
    title:'Bokarbete, Socrative och fotad uppgift',
    goals:[
      {text:'Välja kraftkomposanten längs förflyttningen när du beräknar arbete.',exercises:'502–504 och 506.',check:'När är arbetet noll trots att kraften verkar och föremålet förflyttas?',answer:'<p>När kraften är vinkelrät mot förflyttningen är komposanten i rörelsens riktning noll.</p>'},
      {text:'Rita en kraftgraf och bestämma arbetet med grafens area.',exercises:'510 a–b.',check:'Vilka enheter har grafens två axlar? Vilken enhet får arean?',answer:'<p>Newton och meter. Areans enhet blir Nm = J.</p>'},
      {text:'Visa hur en höjdändring påverkar lägesenergin.',exercises:'507–509, 512 och 514.',check:'Hur ändras lägesenergin när en väska på 2,0 kg lyfts 0,50 m?',answer:'<p>ΔE<sub>p</sub> = mgΔh = 2,0 · 9,82 · 0,50 J ≈ 9,8 J.</p>'}
    ],
    start:{title:'Var fastnar du?',body:question('Öppna s. 167. Välj en av dina uppgifter och ringa in det du vill träna på. Är det dragriktningen, grafen eller höjdskillnaden?')},
    activity:[
      {title:'Vrid dragkraften',label:'Förutsäg och pröva',
        body:`<p>Arbetet är W = F<sub>s</sub>Δs. Den gröna pilen visar förflyttningen.</p>${question('Ställ in 0°, 60° och 90°. Förutsäg arbetet i varje läge och visa sedan beräkningen för att kontrollera.')}`,
        side:pull},
      {title:'Hitta arbetet i grafen',label:'Rita och kontrollera',
        body:`<p>Grafen visar kraft i newton mot förlängning i meter. Arean under linjen ger arbetet.</p>${question('Rita av grafen och markera var du hittar arbetet. Beräkna arean och tryck sedan på Markera arean.')}`,
        side:springModel},
      {title:'Vilken höjd behöver du?',label:'Jämför lösningar',
        body:`${question('Markera h₁, h₂ och Δh i en egen skiss. Jämför i par. Vilken längd avgör ändringen i lägesenergi?')}`,
        side:shelves,
        steps:['<p>Höjdskillnaden är 1,50 m − 0,50 m = 1,00 m. Förändringen är ΔE<sub>p</sub> = mgΔh. Räknar du från en annan nollnivå blir skillnaden fortfarande 1,00 m.</p>']},
      {title:'Socrative och gemensam genomgång',label:'Svara och jämför',
        body:`<p>Öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren har startat aktiviteten i klassens rum.</p>${question('Motivera ett svar för din granne. Välj en fråga där ni tänkte olika och jämför vilka storheter och enheter ni använde.')}`},
      {title:'Vad ska synas på fotot?',label:'Förbered redovisningen',
        body:`<p>Använd uppgift 510. Visa grafen i a och areaberäkningen i b. Markera området du räknar på, skriv enheter och avsluta med ett svar.</p>${question('Byt lösning med en kamrat. Kan ni följa varandras uträkning direkt från grafen? Lägg till den markering eller enhet som saknas.')}`}
    ],
    book:{exercisePages:'s. 167',body:`<p>Gör klart <strong>alla uppgifter 501–514</strong> på s. 167. Börja med de du markerade vid starten. Fotografera hela din lösning på <strong>510 a–b</strong> och lämna in enligt lärarens anvisning. Gör klart återstående bokuppgifter hemma.</p><p><a href="${links}">Öppna genomgången Arbete och energi</a></p>`,
      summary:[[2,'Använd kraftens komposant längs förflyttningen.'],[3,'Arean under F–s-grafen ger arbetet.'],[4,'Höjdskillnaden avgör ändringen i lägesenergi.']]},
    connect
  });
})();
