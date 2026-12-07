(() => {
  'use strict';
  const { question, picture, diagram, decimal, publish, inline, quantity, u, v, sub, o } = window.Fy1Force;
  const forceValue = value => inline(quantity(decimal(value),u('N')));

  function plank(height, lengthMeters, mass, label) {
    const length = 252, rise = height / lengthMeters * length, run = Math.sqrt(length ** 2 - rise ** 2);
    const topX = 64 + run, topY = 171 - rise, angle = Math.asin(height / lengthMeters) * 180 / Math.PI;
    return picture(`<svg viewBox="0 0 396 213" role="img" aria-label="En ramp på ${decimal(lengthMeters)} meter når ${label} meter upp. Föremålets massa är ${mass}.">
      <path d="M64 171H${topX}V${topY}Z" fill="#e1edf0" stroke="#69868e" stroke-width="2"/>
      <path d="M64 171L${topX} ${topY}" stroke="#08788b" stroke-width="4"/>
      <path d="M${topX-16} 171v-16h16" fill="none" stroke="#69868e" stroke-width="1.5"/>
      <rect x="-20" y="-25" width="40" height="24" rx="4" fill="#ad531c" transform="translate(${64+run/2} ${171-rise/2}) rotate(${-angle})"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="89" y="160">α</text>
      <text x="137" y="${147-rise/2}">${mass}</text><text x="238" y="${141-rise*.72}">${lengthMeters},0 m</text>
      <text x="${topX+8}" y="${174-rise/2}">${label} m</text></g>
    </svg>`, 'Vinkeln α ligger mellan plankan och golvet.');
  }

  const modelFigure = diagram({
    id:'slope-diagram', title:'Kloss på ett lutande plan med tyngdkraft, normalkraft och tyngdens två komposanter',
    origin:[-10,-10],height:230,
    backdrop:`<path id="incline-body" fill="#e1edf0" stroke="#69868e" stroke-width="2"/>
      <path id="incline-edge" fill="none" stroke="#08788b" stroke-width="4"/>
      <g id="incline-guides" hidden="hidden" fill="none" stroke="#314b88" stroke-width="1.7" stroke-dasharray="5 4"><path id="incline-components"/></g>
      <path id="ramp-angle" fill="none" stroke="#173b48" stroke-width="1.7"/>
      <text id="ramp-angle-label" fill="#173b48" font-size="16" font-family="system-ui">α</text>
      <rect id="incline-block" x="-26" y="-30" width="52" height="29" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>`,
    vectors:[
      {from:[192,120],to:[192,187],label:'mg',at:[204,189],name:'weight',kind:'opposing'},
      {from:[192,120],to:[164,66],label:'Fₙ',at:[145,58],name:'normal'},
      {from:[192,120],to:[167,131],label:'Fₓ',at:[148,152],name:'along',kind:'resultant',hidden:true},
      {from:[192,120],to:[218,173],label:'Fᵧ',at:[229,171],name:'across',kind:'resultant',hidden:true}
    ]
  });
  const model = `<div id="incline-model" class="panel chapter-model">${modelFigure}
    <label for="incline-angle">Lutningsvinkel</label>
    <select id="incline-angle"><option value="15">15°</option><option value="30">30°</option><option value="45">45°</option></select>
    <button class="primary" type="button" aria-expanded="false">Visa tyngdkraftens komposanter</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const panel = document.querySelector('#incline-model'), select = panel.querySelector('select');
    const button = panel.querySelector('button'), output = panel.querySelector('output');
    const arrows = Object.fromEntries(['weight','normal','along','across'].map(key => [key,panel.querySelector('#slope-diagram-'+key)]));
    let shown = false;

    function update() {
      const degrees = Number(select.value), angle = degrees * Math.PI / 180;
      const sine = Math.sin(angle), cosine = Math.cos(angle), run = cosine * 250, rise = sine * 250;
      const x = 70 + run * .54, y = 206 - rise * .54;
      const middleX = x - 15 * sine, middleY = y - 15 * cosine;
      panel.querySelector('#incline-body').setAttribute('d',`M70 206H${70+run}V${206-rise}Z`);
      panel.querySelector('#incline-edge').setAttribute('d',`M70 206l${run} ${-rise}`);
      panel.querySelector('#incline-block').setAttribute('transform',`translate(${x} ${y}) rotate(${-degrees})`);
      const length = 61;
      const set = (key, x1, y1, dx, dy, lx, ly) => {
        const line = arrows[key].querySelector('line'), text = arrows[key].querySelector('text');
        for (const [k,value] of Object.entries({x1,y1,x2:x1+dx,y2:y1+dy})) line.setAttribute(k,value);
        text.setAttribute('x',x1+dx+lx); text.setAttribute('y',y1+dy+ly);
      };
      set('weight',middleX,middleY,0,length,-25,0);
      set('normal',x,y,-length*cosine*sine,-length*cosine*cosine,-17,-8);
      set('along',middleX,middleY,-length*sine*cosine,length*sine*sine,-25,14);
      set('across',middleX,middleY,length*cosine*sine,length*cosine*cosine,7,5);
      panel.querySelector('#incline-components').setAttribute('d',
        `M${middleX-length*sine*cosine} ${middleY+length*sine*sine}L${middleX} ${middleY+length}L${middleX+length*cosine*sine} ${middleY+length*cosine*cosine}`);
      panel.querySelector('#incline-guides').toggleAttribute('hidden',!shown);
      panel.querySelector('#ramp-angle').setAttribute('d',`M${70+48*cosine} ${206-48*sine}A48 48 0 0 1 118 206`);
      panel.querySelector('#ramp-angle-label').setAttribute('x',70+60*Math.cos(angle/2));
      panel.querySelector('#ramp-angle-label').setAttribute('y',210-60*Math.sin(angle/2));
      arrows.along.toggleAttribute('hidden',!shown);
      arrows.across.toggleAttribute('hidden',!shown);
      button.textContent = shown ? 'Dölj tyngdkraftens komposanter' : 'Visa tyngdkraftens komposanter';
      button.setAttribute('aria-expanded',shown);
      output.innerHTML = shown ? `Av en tyngdkraft på ${forceValue(10)} verkar ${forceValue(10*sine)} längs planet och ${forceValue(10*cosine)} vinkelrätt in mot planet. Vid kontakt utan acceleration i y-led är ${inline(sub(v('F'),'n')+o('=')+quantity(decimal(10*cosine),u('N')))}.` : '';
    }

    select.addEventListener('change',()=>{shown=false;update();});
    button.addEventListener('click',()=>{shown=!shown;update();});
    panel.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;select.value='15';update();});
    update();
    const model=document.querySelector('#incline-friction-model'), choice=model.querySelector('select'), show=model.querySelector('button'), result=model.querySelector('output');
    let visible=false;
    function drawArrow(x,y,tip){if(tip===x)return '';return 'M'+x+' '+y+'H'+tip+' m'+(tip>x?-7:7)+' -4 '+(tip>x?7:-7)+' 4 '+(tip>x?-7:7)+' 4';}
    function updateFriction(){
      const fr=Number(choice.value), net=5-fr;
      model.querySelector('#incline-ff-arrow').setAttribute('d',drawArrow(198,69,198-20*fr));
      model.querySelector('#incline-ff-label').textContent='Friktion '+fr+' N';
      model.querySelector('#incline-result-group').toggleAttribute('hidden',!visible);
      model.querySelector('#incline-result-arrow').setAttribute('d',drawArrow(198,124,198+20*net));
      model.querySelector('#incline-result-label').textContent='Fᵣₑₛ = '+String(net).replace('-','−')+' N';
      result.textContent=visible?(net>0?'Farten ökar utför.':net===0?'Farten är konstant.':'Klossen bromsar medan den glider utför.'):'';
      show.setAttribute('aria-expanded',visible);show.textContent=visible?'Dölj resultanten':'Visa resultanten';
    }
    choice.addEventListener('change',()=>{visible=false;updateFriction();});
    show.addEventListener('click',()=>{visible=!visible;updateFriction();});
    model.closest('.slide').addEventListener('lesson:reset',()=>{visible=false;choice.value='3';updateFriction();});updateFriction();
  }

  publish({
    chapter:'Kapitel 4 · Kraft',
    title:'Lutande plan',
    goals:[
      {
        text:'Rita kraftfiguren och dela upp tyngdkraften längs och vinkelrätt mot planet.',
        exercises:'466, 468–469 och 471–474.',
        check:'Hur riktas normalkraften när planet lutar? Varför används <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math> för tyngdkraftens vinkelräta komposant?',
        answer:'<p>Normalkraften är vinkelrät ut från planet. Komposanten in mot planet är den närliggande kateten till vinkeln α i tyngdkraftens komposanttriangel och blir <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math>.</p>'
      },
      {
        text:'Bestämma statisk friktion eller glidfriktion med tröghetslagen.',
        exercises:'467, 469, 472 och 474–475.',
        check:'En kloss glider nerför ett plan med konstant hastighet. Vilken kraft balanserar tyngdkraftens komposant längs planet?',
        answer:'<p>Glidfriktionen verkar uppför planet och har samma belopp som <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math>.</p>'
      },
      {
        text:'Använda kraftlagen för att bestämma resultant eller acceleration längs planet.',
        exercises:'468 och 470–473 samt 475 b.',
        check:'Längs planet verkar 8 N utför och 3 N uppför. Massan är 2,0 kg. Vilken acceleration får föremålet?',
        answer:'<p>Med utför som plus blir resultanten <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mn>8</mn><mo>−</mo><mn>3</mn><mo>=</mo><mn>5</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math>. Accelerationen är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mfrac><mrow><mn>5</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow><mrow><mn>2,0</mn><mspace width=".24em"></mspace><mi mathvariant="normal">kg</mi></mrow></mfrac><mo>=</mo><mn>2,5</mn><mspace width=".24em"></mspace><mfrac><mrow><mi mathvariant="normal">m</mi></mrow><mrow><msup><mrow><mi mathvariant="normal">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></mrow></math> utför.</p>'
      }
    ],
    start:{
      title:'Vilken del av tyngden drar utför?',
      body:question('Rita tyngdkraften på en kloss på en ramp. Rita in x längs rampen och y vinkelrätt mot den. Vilka krafter eller komposanter behövs för att klossen ska ligga kvar?'),
      side:plank(.5,2,'200 g','0,50')
    },
    activity:[
      {
        title:'Dela upp tyngdkraften',
        label:'Förutsäg och pröva',
        body:`<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>x</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> längs planet. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>y</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math> in mot planet.</p>
          ${question('Välj 30°. Beräkna båda komposanterna för en tyngdkraft på 10 N. Öka sedan vinkeln. Vilken komposant växer? Följ de streckade linjerna i figuren.')}`,
        side:model
      },
      {
        title:'Jämför krafterna längs planet',
        label:'Tänk, jämför, dela',
        side: "<div class=\"panel chapter-model\" id=\"incline-friction-model\"><svg id=\"incline-friction-svg\" viewBox=\"0 0 396 158\" role=\"img\" aria-label=\"Kraftkomposant utför och friktion uppför längs planet, uträtad koordinataxel\" style=\"display:block;width:100%;height:auto\"><g fill=\"#173b48\" font-family=\"system-ui,sans-serif\" font-size=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 88L372 88\" stroke=\"#173b48\" stroke-width=\"2\" fill=\"none\" /><rect x=\"167\" y=\"52\" width=\"62\" height=\"35\" rx=\"3\" fill=\"#dcecf0\" stroke=\"#173b48\" stroke-width=\"1.5\"/><path d=\"M198 69L298 69 M291.0574465625788 72.9750411027499L298 69L291.0574465625788 65.0249588972501\" stroke=\"#08788b\" stroke-width=\"3\" fill=\"none\"/><text x=\"256\" y=\"51\" text-anchor=\"middle\">Fₓ = 5 N</text><path id=\"incline-ff-arrow\" stroke=\"#ad531c\" stroke-width=\"3\" fill=\"none\"/><text id=\"incline-ff-label\" x=\"85\" y=\"51\" text-anchor=\"middle\"></text><path d=\"M245 22L315 22 M308.0574465625788 25.975041102749895L315 22L308.0574465625788 18.024958897250105\" stroke=\"#173b48\" stroke-width=\"3\" fill=\"none\"/><text x=\"235\" y=\"16\" font-size=\"13\">v utför</text><g id=\"incline-result-group\" hidden><path id=\"incline-result-arrow\" stroke=\"#314b88\" stroke-width=\"3\" fill=\"none\"/><text id=\"incline-result-label\" x=\"198\" y=\"148\" text-anchor=\"middle\"></text></g><text x=\"198\" y=\"109\" text-anchor=\"middle\" font-size=\"12\">Axeln längs planet · utför är positivt</text></g></svg><label for=\"incline-friction-choice\">Glidfriktion i exemplet</label><select id=\"incline-friction-choice\"><option value=\"3\">3 N</option><option value=\"5\">5 N</option><option value=\"7\">7 N</option></select><button class=\"primary\" type=\"button\" aria-expanded=\"false\">Visa resultanten</button><output aria-live=\"polite\"></output></div>",
        body:`<p>För en kloss som redan glider nedåt verkar friktionen uppåt. Välj positiv riktning utför.</p>
          ${question('Förutsäg vad som händer med farten i tre lägen. Friktionen är mindre än, lika stor som eller större än <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math>. Motivera med tecknet på kraftresultanten.')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi><mo>−</mo><msub><mi>F</mi><mtext>fr</mtext></msub></mrow></math>. Positiv resultant ger ökande fart utför. Noll ger konstant hastighet. Negativ resultant bromsar klossen. En kloss som från början står still kan bli kvar med hjälp av vilofriktion.</p>']
      },
      {
        title:'En planka som höjs 0,50 m',
        label:'Genomarbetat exempel 4.32 a',
        body:`<p>Klossen ligger stilla. Utgå från måtten i figuren och rita kraftpilarna.</p>
          ${question('Beräkna sin α. Ange sedan vilket kraftbelopp som är lika stort som friktionen före insättning av tal.')}`,
        side:plank(.5,2,'200 g','0,50'),
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">sin</mi><mi>α</mi><mo>=</mo><mfrac><mrow><mn>0,50</mn></mrow><mrow><mn>2,0</mn></mrow></mfrac><mo>=</mo><mn>0,25</mn></mrow></math>.</p><p>Eftersom klossen står stilla ger Newtons första lag <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><msub><mi>F</mi><mtext>x</mtext></msub></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mn>0,200</mn><mo>·</mo><mn>9,82</mn><mo>·</mo><mn>0,25</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>≈</mo><mn>0,49</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></math> uppför planet.</p>']
      },
      {
        title:'Klossen glider med konstant fart',
        label:'Elevernas tur · exempel 4.32 b',
        body:`<p>Klossen glider ned med konstant fart. Beräkna vinkeln med måtten i figuren.</p>
          ${question('Rita friktion, normalkraft och tyngdkraft. Beräkna μ från de två komposanterna och kontrollera vilka faktorer som förkortas bort.')}`,
        side:plank(.7,2,'200 g','0,70'),
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">sin</mi><mi>α</mi><mo>=</mo><mfrac><mrow><mn>0,70</mn></mrow><mrow><mn>2,0</mn></mrow></mfrac><mo>=</mo><mn>0,35</mn></mrow></math>, alltså <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>α</mi><mo>≈</mo><mn>20,5</mn><mo>°</mo></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>N</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>fr</mtext></msub><mo>=</mo><mi>μ</mi><msub><mi>F</mi><mtext>N</mtext></msub></mrow></math> ger <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi><mo>=</mo><mfrac><mrow><msub><mi>F</mi><mtext>fr</mtext></msub></mrow><mrow><msub><mi>F</mi><mtext>N</mtext></msub></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mfrac><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></mfrac></mrow></math> <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mo>=</mo><mi mathvariant="normal">tan</mi><mi>α</mi><mo>≈</mo><mn>0,37</mn></mrow></math>.</p>']
      },
      {
        title:'Skjut en låda uppför rampen',
        label:'Genomarbetat exempel 4.33',
        body:`<p>Lådan skjuts parallellt med rampen, med konstant fart. Glidfriktionstalet är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi><mo>=</mo><mn>0,26</mn></mrow></math>.</p>
          ${question('Beräkna vinkeln först. Vilka två krafter längs rampen pekar utför nu och hur stor kraft behövs uppför?')}`,
        side:plank(1,4,'120 kg','1,0'),
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi mathvariant="normal">sin</mi><mi>α</mi><mo>=</mo><mfrac><mrow><mn>1,0</mn></mrow><mrow><mn>4,0</mn></mrow></mfrac><mo>=</mo><mn>0,25</mn></mrow></math>, så <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>α</mi><mo>≈</mo><mn>14,5</mn><mo>°</mo></mrow></math>.</p><p>Tyngdkraftens komposant och glidfriktionen pekar båda utför. <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>skjut</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi><mo>+</mo><mi>μ</mi><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math>.</p><p><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mtable columnalign="left"><mtr><mtd><mrow><msub><mi>F</mi><mtext>skjut</mtext></msub><mo>≈</mo><mo>(</mo><mn>120</mn><mo>·</mo><mn>9,82</mn><mo>·</mo><mi mathvariant="normal">sin</mi><mn>14,5</mn><mo>°</mo></mrow></mtd></mtr><mtr><mtd><mrow><mo>+</mo><mn>0,26</mn><mo>·</mo><mn>120</mn><mo>·</mo><mn>9,82</mn><mo>·</mo><mi mathvariant="normal">cos</mi><mn>14,5</mn><mo>°</mo><mo>)</mo><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></mtd></mtr><mtr><mtd><mrow><mo>≈</mo><mn>590</mn><mspace width=".24em"></mspace><mi mathvariant="normal">N</mi></mrow></mtd></mtr></mtable></math>.</p>']
      }
    ],
    book:{
      exercisePages:'s. 135',
      body:'<p>Läs s. 131–135 och gör <strong>alla uppgifter 466–475</strong> på s. 135. Börja med att markera x längs planet och y vinkelrätt mot det. Rita krafter, ange glidriktningen och välj tecken innan du räknar. Gör klart resten hemma.</p>',
      summary:[[2,'<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>x</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math> och <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>y</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">cos</mi><mi>α</mi></mrow></math>.'],[3,'Resultanten längs planet avgör hur hastigheten ändras.'],[5,'Vid konstant fart utför, med enbart tyngd, normalkraft och friktion, är <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>μ</mi><mo>=</mo><mi mathvariant="normal">tan</mi><mi>α</mi></mrow></math>.']]
    },
    connect
  });
})();
