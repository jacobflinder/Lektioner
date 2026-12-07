'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const slug=process.argv[2];if(!slug)throw Error('Missing lesson slug');
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const viewport of [{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}]){
   const page=await browser.newPage({viewport,reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   assert((await page.goto('http://127.0.0.1:8123/fy1/kapitel-8/'+slug+'/')).ok());
   const slides=page.locator('.slide.active'),count=await page.locator('#jump option').count();
   let labels=0;
   async function audit(state){
    const checks=await slides.evaluate(active=>{
     const problems=[];let count=0;
     for(const e of active.querySelectorAll('svg foreignObject[data-physics-label]')){
      const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
      count++;
      const svg=e.ownerSVGElement.getBoundingClientRect(),ink=(e.querySelector('[data-label-ink]')||e.querySelector('math')).getBoundingClientRect();
      const math=[...e.querySelectorAll('math')];
      if(!math.length||math.some(m=>m.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||m.getBoundingClientRect().width<=0||m.querySelector('mi > *,mn > *,mo > *,mtext > *')))problems.push('Invalid MathML '+e.dataset.physicsLabel);
      if(ink.left<svg.left-1||ink.right>svg.right+1||ink.top<svg.top-1||ink.bottom>svg.bottom+1||e.firstElementChild.scrollWidth>e.firstElementChild.clientWidth+1)problems.push('Clipped '+e.dataset.physicsLabel+' ['+[ink.left-svg.left,ink.right-svg.right,ink.top-svg.top,ink.bottom-svg.bottom,e.firstElementChild.scrollWidth,e.firstElementChild.clientWidth].join(',')+']');
     }
     // Inspect actual visible ink, not the larger foreignObject layout boxes.
     if(active.id==='bild-4'&&document.body.dataset.fy1Lesson==='effekt'){
      const find=t=>active.querySelector('[data-physics-label="'+t+'"] [data-label-ink]').getBoundingClientRect();
      const svg=active.querySelector('.effect-figure svg');
      const u=find('U över R'),r=find('Resistor R'),i=find('I genom R');
      const wire=svg.querySelector('path[stroke="#b9693d"]').getBoundingClientRect();
      const resistor=svg.querySelector('rect[stroke="#18778c"]').getBoundingClientRect();
      if(!(u.bottom<wire.top&&r.top>resistor.bottom&&u.bottom<r.top&&i.left>resistor.right))problems.push('Overlapping resistor, current and voltage labels');
     }
     if(active.id==='bild-5'&&document.body.dataset.fy1Lesson==='effekt'){
      const find=t=>active.querySelector('[data-physics-label="'+t+'"] [data-label-ink]').getBoundingClientRect();
      if(find('4P = R(2I)²').bottom>=find('Dubbel ström vid oförändrat R → fyrdubbel effekt').top)problems.push('Power equation overlaps explanatory caption');
     }
     if(document.body.dataset.fy1Lesson==='potential'&&['bild-5','bild-6'].includes(active.id)){
      for(const svg of active.querySelectorAll('svg')){
       const headings=[...svg.querySelectorAll('text')].filter(e=>/^(Referens [12]|Samma plattor och samma avstånd)$/.test(e.textContent));
       const numbers=[...svg.querySelectorAll('foreignObject[data-physics-label]')].filter(e=>/^[+−-]?\d+ V$/.test(e.dataset.physicsLabel));
       for(const a of headings)for(const b of numbers){
        const x=a.getBoundingClientRect(),y=b.querySelector('[data-label-ink]').getBoundingClientRect();
        if(x.width&&y.width&&Math.min(x.right,y.right)>Math.max(x.left,y.left)&&Math.min(x.bottom,y.bottom)>Math.max(x.top,y.top))problems.push('Overlapping heading and plate potential '+b.dataset.physicsLabel);
       }
      }
     }
     for(const e of active.querySelectorAll('svg text')){
      const r=e.getBoundingClientRect();
      if(r.width&&r.height&&/^(?:I|R|U|E|F|Q|ℰ|r|d|l|P|[+−]Q|\|(?:E|I)[₀₁₂₃₄₅₆₇₈₉ₜₒₓ]*\|)$/.test(e.textContent.trim())){
       // P is a named observation point, not a physical quantity.
       if(e.textContent.trim()==='P'&&document.body.dataset.fy1Lesson==='elektriska-falt')continue;
       problems.push('Plain physical symbol '+e.textContent);
      }
     }
     // Inspect model prose and label nodes, including pre-reveal captions and post-reveal results.
     const selectors='.figcap, .model-controls label, .compare-strip, .model-result > p, .model-result > b';
     for(const e of active.querySelectorAll(selectors)){
      if(!e.closest('[data-model]')||!e.getBoundingClientRect().width)continue;
      const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;
      while((n=walker.nextNode())){
       if(n.parentElement.closest('math,svg,select'))continue;
       if(/N=Q\/e|10⁻|ρ=|Rₐ≈|R\/4|1\/r²|R₁|R₂|x\/d|∝d²|\d\s*(?:kJ|kN\/C|kV\/m|µN|Ω|V|A)\b|\d\s*Ω/.test(n.nodeValue))problems.push('Raw model prose '+n.nodeValue);
      }
      for(const m of e.querySelectorAll('math'))if(m.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||m.getBoundingClientRect().width<=0||m.querySelector('mi > *,mn > *,mo > *,mtext > *'))problems.push('Invalid inline model math '+m.textContent);
     }
     // Previously missed standalone indexed expressions, including question/quiz text.
     const walker=document.createTreeWalker(active,NodeFilter.SHOW_TEXT);let raw;
     while((raw=walker.nextNode())){
      const p=raw.parentElement;if(!p||p.closest('math,svg,select,option,code,script,style')||!p.getBoundingClientRect().width)continue;
      if(/(?<![\p{L}\p{N}_])(?:[EFqRUIVm][₀₁₂₃₄₅₆₇₈₉ₑₓₐᵦᵣₛ]+|[UV]_[ABCD]{1,2}|R_ers|r²|I²|d²)(?![\p{L}\p{N}_])/u.test(raw.nodeValue))problems.push('Raw indexed prose '+raw.nodeValue);
     }
     if(active.querySelector('sub:not(math sub)'))problems.push('HTML subscript in pupil/teacher content');
     for(const m of active.querySelectorAll('math:not(svg math) mtext')){
      if(m.getBoundingClientRect().width&&/^(?:N·m²\/C²|Ω·mm²\/m|C\/s|J\/C|kV\/m|kN\/C|N\/C|V\/m|m\/s²|m\/s|mm²|cm²|m²)$/.test(m.textContent.trim()))problems.push('Nonstructural compound unit '+m.textContent);
     }
     return {problems,count};
    });
    labels+=checks.count;
    assert.deepEqual(checks.problems,[],slug+' '+viewport.width+' '+state);
   }
   for(let i=0;i<count;i++){
    await page.locator('#jump').selectOption(String(i));await audit('bild '+(i+1)+' start');
    const steps=await slides.locator('.step').count();for(let j=0;j<steps;j++)await page.locator('#step').click();
    await audit('bild '+(i+1)+' svar');
    const quiz=slides.locator('.quiz:visible');if(await quiz.count()){await quiz.locator('button[data-choice]').first().click();await quiz.locator('.feedback-toggle').click();await audit('bild '+(i+1)+' quizfeedback');await quiz.locator('.feedback-toggle').click();}
    for(const recap of await slides.locator('details:visible').all()){const summary=recap.locator('summary').first();if(await summary.count()){await summary.click();await audit('bild '+(i+1)+' stöd');await summary.click();}}
    for(const reveal of await slides.locator('.reveal-model:visible').all()){
      await reveal.click();await audit('bild '+(i+1)+' modell');
      await reveal.click();
    }
    await page.locator('#reset').click();
   }
   assert(labels>0,slug+' missing native SVG math');assert.deepEqual(errors,[]);
   console.log(slug+' '+viewport.width+' '+labels+' visible semantic figure labels PASS');
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
