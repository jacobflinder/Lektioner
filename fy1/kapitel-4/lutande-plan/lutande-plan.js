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
      <path d="M${64+46*run/length} ${171-46*rise/length}A46 46 0 0 1 110 171" fill="none" stroke="#173b48" stroke-width="1.5"/>
      <g fill="#173b48" font-family="system-ui" font-size="16"><text x="${64+82*Math.cos(angle*Math.PI/360)}" y="${175-82*Math.sin(angle*Math.PI/360)}" text-anchor="middle">α</text>
      <text x="${64+run/2}" y="${125-rise/2}" text-anchor="middle">${mass}</text><text x="${64+run*.72}" y="${171-rise*.72+22}" text-anchor="middle">${lengthMeters},0 m</text>
      <text x="${topX+8}" y="${174-rise/2}">${label} m</text></g>
    </svg>`, 'Vinkeln α ligger mellan plankan och golvet.');
  }

  const modelFigure = diagram({
    id:'slope-diagram', title:'Kloss på ett lutande plan med tyngdkraft, normalkraft och tyngdens två komposanter',
    origin:[-10,-10],height:310,
    backdrop:`<defs><marker id="incline-axis-tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4 0 8Z" fill="#72848c"/></marker></defs><path id="incline-body" d="M70 206H311.48V141.30Z" fill="#e1edf0" stroke="#69868e" stroke-width="2"/>
      <path id="incline-edge" d="M70 206L311.48 141.30" fill="none" stroke="#08788b" stroke-width="4"/>
      <g id="incline-guides" hidden="hidden" fill="none" stroke="#314b88" stroke-width="1.7" stroke-dasharray="5 4"><path id="incline-components"/><path id="incline-component-angle" stroke-dasharray="none"/><text id="incline-component-angle-label" x="0" y="0" text-anchor="middle" fill="#314b88" stroke="none" font-family="system-ui" font-size="14">α</text></g>
      <g fill="none" stroke="#72848c" stroke-width="1.2" stroke-dasharray="5 4"><path id="incline-x-axis" marker-end="url(#incline-axis-tip)"/><path id="incline-y-axis" marker-end="url(#incline-axis-tip)"/></g>
      <text id="incline-x-label" x="0" y="0" fill="#526771" font-family="system-ui" font-size="15">x</text><text id="incline-y-label" x="0" y="0" fill="#526771" font-family="system-ui" font-size="15">y</text>
      <path id="ramp-angle" fill="none" stroke="#173b48" stroke-width="1.7"/>
      <text id="ramp-angle-label" x="0" y="0" text-anchor="middle" fill="#173b48" font-size="16" font-family="system-ui">α</text>
      <rect id="incline-block" transform="translate(200.40 171.06) rotate(-15)" x="-26" y="-30" width="52" height="30" rx="4" fill="#b9dae3" stroke="#08788b" stroke-width="2"/>`,
    vectors:[
      {from:[192,120],to:[192,187],label:'mg',at:[204,189],name:'weight',kind:'opposing'},
      {from:[192,120],to:[164,66],label:'Fₙ',at:[145,58],name:'normal',kind:'force'},
      {from:[192,120],to:[167,131],label:'Fₓ',at:[148,152],name:'along',kind:'resultant',hidden:true},
      {from:[192,120],to:[218,173],label:'Fᵧ',at:[229,171],name:'across',kind:'resultant',hidden:true}
    ]
  });
  const model = `<div id="incline-model" class="panel chapter-model">${modelFigure.replace('<svg ','<svg style="max-height:min(38vh,360px)" ')}
    <label for="incline-angle">Lutningsvinkel</label>
    <div><input id="incline-angle" type="range" min="0" max="45" step="1" value="15" aria-label="Lutningsvinkel"><span id="incline-angle-value" data-focus-exclude aria-hidden="true"></span></div>
    <button class="primary" type="button" aria-expanded="false">Visa tyngdkraftens komposanter</button>
    <output aria-live="polite"></output>
  </div>`;

  function connect() {
    const panel = document.querySelector('#incline-model'), select = panel.querySelector('input');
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
      const length = 82;
      panel.querySelector('#incline-angle-value').innerHTML = inline(window.Fy1Force.n(degrees)+o('°'));
      const pos = (a,b) => `${a} ${b}`;
      const axis = (key,dx,dy) => {
        panel.querySelector('#incline-'+key+'-axis').setAttribute('d',`M${pos(middleX-70*dx,middleY-70*dy)}L${pos(middleX+116*dx,middleY+116*dy)}`);
        window.Fy1Force.moveLabel(panel.querySelector('#incline-'+key+'-label'),middleX+116*dx+(key==='x'?-15:6),middleY+116*dy+(key==='x'?15:0));
      };
      axis('x',-cosine,sine); axis('y',-sine,-cosine);
      const set = (key, x1, y1, dx, dy, lx, ly) => {
        const line = arrows[key].querySelector('line'), text = arrows[key].querySelector(window.Fy1Force.labelSelector);
        for (const [k,value] of Object.entries({x1,y1,x2:x1+dx,y2:y1+dy})) line.setAttribute(k,value);
        if(key==='along'||key==='across')line.setAttribute('stroke-dasharray','5 3');
        window.Fy1Force.moveLabel(text,x1+dx+lx,y1+dy+ly);
      };
      set('weight',middleX,middleY,0,length,-32,23);
      set('normal',middleX,middleY,-length*cosine*sine,-length*cosine*cosine,9,-9);
      set('along',middleX,middleY,-length*sine*cosine,length*sine*sine,degrees<15?-58:-37,degrees<15?-21:-16);
      set('across',middleX,middleY,length*cosine*sine,length*cosine*cosine,15,9);
      const arcX=middleX+38*sine,arcY=middleY+38*cosine;
      const smallAngle=degrees<15;
      const arc=`M${arcX} ${arcY}A38 38 0 0 1 ${middleX} ${middleY+38}`;
      panel.querySelector('#incline-component-angle').setAttribute('d',arc+(smallAngle?` M${arcX} ${arcY}L${middleX+43} ${middleY+47}`:''));
      window.Fy1Force.moveLabel(panel.querySelector('#incline-component-angle-label'),smallAngle?middleX+52:middleX+57*Math.sin(angle/2),smallAngle?middleY+53:middleY+57*Math.cos(angle/2)+4);
      panel.querySelector('#incline-components').setAttribute('d',
        `M${middleX-length*sine*cosine} ${middleY+length*sine*sine}L${middleX} ${middleY+length}L${middleX+length*cosine*sine} ${middleY+length*cosine*cosine}`);
      const rampArc=`M${70+48*cosine} ${206-48*sine}A48 48 0 0 1 118 206`;
      panel.querySelector('#ramp-angle').setAttribute('d',rampArc+(smallAngle&&degrees>0?' M118 206L128 216':''));
      window.Fy1Force.moveLabel(panel.querySelector('#ramp-angle-label'),smallAngle?132:70+82*Math.cos(angle/2),smallAngle?229:210-82*Math.sin(angle/2));
      panel.querySelector('#ramp-angle-label').toggleAttribute('hidden',degrees===0);
      arrows.along.toggleAttribute('hidden',!shown || degrees===0);
      arrows.across.toggleAttribute('hidden',!shown || degrees===0);
      panel.querySelector('#incline-guides').toggleAttribute('hidden',!shown || degrees===0);
      button.textContent = shown ? 'Dölj tyngdkraftens komposanter' : 'Visa tyngdkraftens komposanter';
      button.setAttribute('aria-expanded',shown);
      select.setAttribute('aria-valuetext',degrees+' grader');
      output.innerHTML = shown ? `<p style="margin:.35em 0">Tyngdkraft: ${forceValue(10)}. Längs planet: ${forceValue(10*sine)}. Vinkelrätt in mot planet: ${forceValue(10*cosine)}</p><p style="margin:.35em 0">${degrees===0?'När planet är horisontellt sammanfaller den vinkelräta komposanten med tyngdkraften.':'Streckade blå pilar: delar av tyngdkraften, inte ytterligare krafter.'}</p><p style="margin:.35em 0">Utan andra krafter i y-led och utan acceleration där: ${inline(sub(v('F'),'n')+o('=')+quantity(decimal(10*cosine),u('N')))}</p>` : '';
    }

    select.addEventListener('input',update);
    button.addEventListener('click',()=>{shown=!shown;update();});
    panel.closest('.slide').addEventListener('lesson:reset',()=>{shown=false;select.value='15';update();});
    update();
    const model=document.querySelector('#incline-friction-model'), choice=model.querySelector('select'), show=model.querySelector('button'), result=model.querySelector('output');
    let visible=false;
    function drawArrow(x,y,force){if(!force)return '';const dx=-Math.sqrt(3)/2*20*force,dy=.5*20*force,tipX=x+dx,tipY=y+dy,dir=Math.sign(force),ux=-Math.sqrt(3)/2*dir,uy=.5*dir;return `M${x} ${y}L${tipX} ${tipY}M${tipX-8*ux+4*uy} ${tipY-8*uy-4*ux}L${tipX} ${tipY}L${tipX-8*ux-4*uy} ${tipY-8*uy+4*ux}`;}
    function updateFriction(){
      const fr=Number(choice.value), net=5-fr;
      model.querySelector('#incline-ff-arrow').setAttribute('d',drawArrow(186.25,108.74,-fr));
      window.Fy1Force.setLabel(model.querySelector('#incline-ff-label'),'Friktion '+fr+' N');
      window.Fy1Force.moveLabel(model.querySelector('#incline-ff-label'),186.25+5*Math.sqrt(3)*fr-12,108.74-5*fr-25);
      model.querySelector('#incline-result-group').toggleAttribute('hidden',!visible);
      model.querySelector('#incline-result-arrow').setAttribute('d',drawArrow(190,258,net));
      window.Fy1Force.setLabel(model.querySelector('#incline-result-label'),'Fᵣₑₛ = '+String(net).replace('-','−')+' N');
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
          ${question('Dra reglaget till 30°. Beräkna båda komposanterna för en tyngdkraft på 10 N. Öka sedan vinkeln. Vilken komposant växer? Följ hur koordinataxlarna vrids men tyngdkraften alltid är lodrät. Jämför vinkeln vid rampens fot med vinkeln i komposanttriangeln.')}`,
        side:model
      },
      {
        title:'Jämför krafterna längs planet',
        label:'Tänk, jämför, dela',
        side: `<div class="panel chapter-model" id="incline-friction-model">
          <svg id="incline-friction-svg" viewBox="0 0 396 300" role="img" aria-label="Kloss på ett 30 graders lutande plan. Tyngdkraftens komposant utför och glidfriktionen uppför. Resultanten visas separat parallellt med planet." style="display:block;width:100%;height:auto;max-height:min(38vh,360px)">
            
            <path d="M32 218H350V34.4Z" fill="#e1edf0" stroke="#69868e" stroke-width="2"/>
            <path d="M32 218L350 34.4" stroke="#08788b" stroke-width="4" fill="none"/>
            <path d="M75.3 193A50 50 0 0 1 82 218" stroke="#173b48" fill="none"/>
            <g font-family="system-ui,sans-serif" fill="#173b48" font-size="15" stroke-linecap="round" stroke-linejoin="round">
              <text x="87" y="210">30°</text>
              <rect x="-26" y="-35" width="52" height="35" rx="3" transform="translate(195 123.9) rotate(-30)" fill="#b9dae3" stroke="#08788b" stroke-width="1.5"/>
              <path d="M186.25 108.74L99.65 158.74 M108.55 157.24L99.65 158.74L105.55 151.74" stroke="#08788b" stroke-width="3" fill="none"/>
              <text x="48" y="143">Fₓ = 5 N</text>
              <path id="incline-ff-arrow" stroke="#ad531c" stroke-width="3" fill="none"/>
              <text id="incline-ff-label" x="258" y="100" text-anchor="middle" fill="#ad531c"></text>
              <path d="M153 43L105 70 M113 69L105 70L109 62" stroke="#173b48" stroke-width="2.5" fill="none"/>
              <text x="93" y="39" font-size="13">v utför</text>
              <g id="incline-result-group" hidden>
                <path d="M138 288L242 228" stroke="#72848c" stroke-width="1" stroke-dasharray="4 4"/>
                <path id="incline-result-arrow" stroke="#314b88" stroke-width="3" fill="none"/>
                <text id="incline-result-label" x="305" y="270" text-anchor="middle"></text>
              </g>
            </g>
          </svg>
          <p class="figcap">Krafterna längs planet är markerade. Utför är positivt.</p>
          <label for="incline-friction-choice">Glidfriktion i exemplet</label>
          <select id="incline-friction-choice"><option value="3">3 N</option><option value="5">5 N</option><option value="7">7 N</option></select>
          <button class="primary" type="button" aria-expanded="false">Visa resultanten</button><output aria-live="polite"></output></div>`,
        body:`<p>För en kloss som redan glider nedåt verkar friktionen uppåt. Välj positiv riktning utför.</p>
          ${question('Förutsäg vad som händer med farten i tre lägen. Friktionen är mindre än, lika stor som eller större än <math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi></mrow></math>. Motivera med tecknet på kraftresultanten.')}`,
        steps:['<p><math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow><msub><mi>F</mi><mtext>res</mtext></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi mathvariant="normal">sin</mi><mi>α</mi><mo>−</mo><msub><mi>F</mi><mtext>fr</mtext></msub></mrow></math>. Positiv resultant ger ökande fart utför. Noll ger konstant hastighet. Negativ resultant bromsar klossen. En kloss som från början står still kan bli kvar med hjälp av vilofriktion.</p>']
      },
      {
        title:'En planka som höjs en halv meter',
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
