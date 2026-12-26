'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');

const root=path.resolve(__dirname,'../..');
const lessons=[
 {id:'ratvinkliga-trianglar',levels:['4101–4106','4107–4109','4110–4111'],extras:0},
 {id:'exakta-trigonometriska-varden',levels:['4113–4115','4116–4118','4119'],extras:1},
 {id:'enhetscirkeln',levels:['4203–4208','4209–4213','4214–4215'],extras:0},
 {id:'trigonometriska-ekvationer',levels:['4218–4223','4224–4227','4228'],extras:1},
 {id:'areasatsen',levels:['4303–4307','4308–4311','4312–4313'],extras:1},
 {id:'sinussatsen',levels:['4315–4318','4319–4320'],extras:0},
 {id:'sinussatsens-tva-fall',levels:['4322–4327','4328–4336','4337–4338'],extras:0},
 {id:'cosinussatsen',levels:['4341–4346','4347–4351','4352–4353'],extras:0},
 {id:'tillampningar-och-problemlosning',levels:['4357–4362','4363–4369','4370–4372'],extras:0}
];
const socrativeActivities={
 enhetscirkeln:[['326','Ma3c Enhetscirkeln','SOC-37277932'],['329','Ma3c Enhetscirkeln 4','SOC-37278098']],
 areasatsen:[['330','Ma3c Enhetscirkeln 5 och areasats','SOC-37278150']],
 sinussatsen:[['331','Ma3c Areasats och Sinussatsen1','SOC-37278423']],
 'sinussatsens-tva-fall':[['332','Ma3c Sinussatsen2','SOC-37390020']],
 cosinussatsen:[['333','Ma3c Cosinussatsen1','SOC-37390519']]
};
// Facit, mellanled och de avgörande definitionerna ska inte synas före elevens försök.
const thoughtPauseTargets={
 'ratvinkliga-trianglar':['rat-definitions','rat-arc-defs'],
 'exakta-trigonometriska-varden':['exact-30-60','rationalize-two'],
 enhetscirkeln:['unit-coordinates','unit-sin-solve','unit-cos-solve','unit-period','unit-series'],
 'trigonometriska-ekvationer':['trig-sin-full','trig-cos-full','trig-all-symmetries','trig-exact-mirrors','trig-interval'],
 areasatsen:['area-height','area-formula','area-worked','area-inverse','area-two-triangles','area-extra-recall'],
 sinussatsen:['sine-heights','sine-theorem','sine-original'],
 'sinussatsens-tva-fall':['start-answer','height-expression','short','height','two','long','obtuse-short','obtuse-long','worked-example'],
 cosinussatsen:['cos-start','cos-pair','cos-acute-proof','cos-obtuse-proof','cos-right','cos-side','cos-angle'],
 'tillampningar-och-problemlosning':['app-recall','app-pairs','app-angles','app-sine','app-cosine','app-compare','app-choice']
};
const twoCaseLesson='sinussatsens-tva-fall';
const applicationLesson='tillampningar-och-problemlosning';
const validVertices={short:0,height:1,two:2,long:1,'obtuse-short':0,'obtuse-long':1,'worked-example':2};
const sizes=[[390,844],[768,900],[1280,800],[1920,1080]];
const screenshotDir=path.resolve(process.env.QA_SCREENSHOT_DIR||'mato1c-qa-screenshots/kapitel-4');
fs.mkdirSync(screenshotDir,{recursive:true});
let checks=0;

async function inspectLayout(page,id,width,i){
 const result=await page.evaluate(()=>{
  const rect=document.querySelector('.slide.active').getBoundingClientRect();
  const math=[...document.querySelectorAll('.slide.active .math-line math')].filter(el=>{
   let p=el;
   while(p){
    if(p.classList?.contains('answer')&&!p.classList.contains('on'))return false;
    // Explicitly hidden new controls/results are checked after reveal, not as zero-width formulae.
    if(p.hidden&&(p.classList?.contains('exact-step')||p.classList?.contains('circle-step')||p.hasAttribute?.('data-trig-step')||p.hasAttribute?.('data-trig-final')||p.hasAttribute?.('data-trig-scale-result')))return false;
    if(p.tagName==='DETAILS'&&!p.open&&!p.querySelector(':scope > summary')?.contains(el))return false;
    p=p.parentElement;
   }
   return true;
  }).map(el=>({text:el.textContent.slice(0,65),width:el.getBoundingClientRect().width,scroll:el.scrollWidth,client:el.clientWidth,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right}));
  const a=document.querySelector('#prev').getBoundingClientRect(),b=document.querySelector('#next').getBoundingClientRect();
  return {viewport:innerWidth,body:document.documentElement.scrollWidth,rect:{left:rect.left,right:rect.right},math,navDelta:Math.abs(a.top-b.top),navHeight:document.querySelector('.controls').getBoundingClientRect().height};
 });
 assert(result.body<=result.viewport+2,`${id} ${width}px slide ${i+1}: horizontal page scroll ${JSON.stringify(result)}`);checks++;
 assert(result.rect.left>=-1&&result.rect.right<=result.viewport+1,`${id} ${width}px slide ${i+1}: card offscreen`);checks++;
 for(const m of result.math){
  assert(m.width>0&&m.left>=-1&&m.right<=result.viewport+1,`${id} ${width}px slide ${i+1}: math offscreen ${JSON.stringify(m)}`);checks++;
  assert(m.scroll<=m.client+2,`${id} ${width}px slide ${i+1}: math needs horizontal scroll ${JSON.stringify(m)}`);checks++;
 }
 if(width===390){assert(result.navDelta<3&&result.navHeight<80,`${id}: mobile nav must be single row ${JSON.stringify(result)}`);checks++;}
}

(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.QA_BROWSER_PATH?{executablePath:process.env.QA_BROWSER_PATH}:{})});
 try{
  for(const lesson of lessons)for(const [width,height] of sizes){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   const url=process.env.QA_BASE_URL?`${process.env.QA_BASE_URL}/mato1c/kapitel-4/${lesson.id}/`:`file://${path.join(root,'kapitel-4',lesson.id,'index.html')}`;
   await page.goto(url,{waitUntil:'load'});
   assert(!/youtu\.be|youtube\.com|mindmap|tankekarta/i.test(await page.locator('main').evaluate(el=>el.outerHTML)),`${lesson.id}: inga filmer eller mindmap i elevlektionens källkod`);checks++;
   assert.equal(await page.locator('.head-actions').isVisible(),false,`${lesson.id}: studentvyn har inga lärarknappar`);checks++;
   assert.equal(await page.locator('.repetition').count(),0,`${lesson.id}: ingen teknisk upprepningsbanner för elever`);checks++;
   const count=await page.locator('.slide').count();
   const maxSlides=lesson.id==='enhetscirkeln'?16:13;
   const minSlides=lesson.id==='sinussatsen'?8:9;
   assert(count>=minSlides&&count<=maxSlides,`${lesson.id}: expected ${minSlides}–${maxSlides} slides, got ${count}`);checks++;
   assert.equal(await page.locator('.slide[data-optional="true"]').count(),lesson.extras);checks++;
   assert.equal(await page.locator('.slide.active .goal-list > div').count(),0); // goals are visibly at the start, no goal review there
   const newGoals=page.locator('.slide').first().locator('[data-lesson-goals] > li');
   if(await newGoals.count()){
    assert.equal(await newGoals.count(),3);
    const endGoals=page.locator('[aria-labelledby="goals-and-exercises"] li');
    assert.equal(await endGoals.count(),3);
    for(let i=0;i<3;i++){
     assert(await newGoals.nth(i).isVisible());
     assert.equal(await endGoals.nth(i).locator('[data-goal-exercise]').count(),1);
     assert((await endGoals.nth(i).locator('[data-goal-exercise]').textContent()).trim().length>0);
     assert.equal(await endGoals.nth(i).evaluate(e=>{const c=e.cloneNode(true);c.querySelector('[data-goal-exercise]').remove();return c.textContent.trim()}),(await newGoals.nth(i).textContent()).trim());
    }
   }else assert.equal(await page.locator('.slide').first().locator('.grid.three .card > strong').count(),3,`${lesson.id}: 3 goals`);checks++;
   assert.deepEqual(await page.locator('.book-number').allTextContents(),lesson.levels,`${lesson.id}: full book levels`);checks++;
   assert.equal(await page.locator((await newGoals.count())?'[aria-labelledby="goals-and-exercises"] li':' .goal-list > div').count(),3,`${lesson.id}: goal to work mapping`);checks++;
   const studentContent=await page.locator('main').textContent();
   for(const [number,name,code] of socrativeActivities[lesson.id]||[]){
    assert(studentContent.includes(`Socrative ${number}`)&&studentContent.includes(name)&&studentContent.includes(code),`${lesson.id}: fullständigt Socrative-namn och kod ${number} syns för eleverna`);checks++;
   }
   for(const id of thoughtPauseTargets[lesson.id]){
    assert.equal(await page.locator(`[data-reveal="${id}"]`).count(),1,`${lesson.id}: tankepausen ${id} har en knapp`);checks++;
    assert.equal(await page.locator(`#${id}`).count(),1,`${lesson.id}: tankepausen ${id} har en återkoppling`);checks++;
   }
   for(let i=0;i<count;i++){
    await page.locator('#jump').selectOption(String(i));
    assert.equal(await page.locator('.slide.active').count(),1);checks++;
    const studentText=await page.locator('.slide.active').innerText();
    assert(!/Originalets|originallektionen|Jacobs?|samma webblektion|Ingen information skickas|Sidan skickar|tavla-till-webb/i.test(studentText),`${lesson.id} slide ${i+1}: teknisk/lärarorienterad text i elevvyn`);checks++;
    if([twoCaseLesson,'cosinussatsen',applicationLesson].includes(lesson.id)){
     await page.screenshot({path:path.join(screenshotDir,`${lesson.id}-${width}-${i+1}-before.png`),fullPage:true});
    }
    if(lesson.id==='ratvinkliga-trianglar'&&i===0){
     const result=page.locator('[data-trig-scale-result]'),recall=page.locator('[data-start-recall]');
     assert.equal(await result.isVisible(),false,'Scale formula hidden before recall');checks++;
     await recall.locator('summary').click();
     await result.waitFor({state:'visible'});
     for(const k of ['1','2','3']){
      await page.locator('#trig-scale-k').evaluate((e,k)=>{e.value=k;e.dispatchEvent(new Event('input',{bubbles:true}))},k);
      await inspectLayout(page,lesson.id,width,i);
     }
     await recall.locator('summary').click();
     await result.waitFor({state:'hidden'});
    }
    const buttons=page.locator('.slide.active [data-reveal]');
    for(let j=0;j<await buttons.count();j++){
     const button=buttons.nth(j),id=await button.getAttribute('data-reveal');
     const target=page.locator('#'+id);
     if(id==='area-inverse'){
      assert(!(await page.locator('.slide.active').innerText()).includes('36,87°'),'Areasatsen: första värdet är dolt före klick');checks++;
     }
     if(id==='trig-interval'){
      assert(!/(510|750|870)°/.test(await page.locator('.slide.active').innerText()),'Trigekv: inga intervallösningar visas före klick');checks++;
     }
     assert.equal(await button.getAttribute('aria-expanded'),'false',`${lesson.id} bild ${i+1}: återkopplingsknapp börjar stängd`);checks++;
     if(id==='unit-series')assert.equal(await target.locator('.series-result:visible').count(),0,'Vinkelserier ska inte synas före elevens försök');
     else assert.equal(await target.isVisible(),false,`${lesson.id} bild ${i+1}: matematik i ${id} visas för tidigt`);checks++;
     if(id==='sine-original'){
      assert.equal(await page.locator('[data-reveal-label="sine-original"]').textContent(),'?','Den eftersökta vinkeln C ska vara dold på figuren');checks++;
     }
     const checksVertices=lesson.id===twoCaseLesson&&Object.hasOwn(validVertices,id);
     const diagram=checksVertices?button.locator('xpath=ancestor::*[contains(concat(" ",normalize-space(@class)," ")," ssa-case ")][1]').locator('svg'):null;
     if(diagram){
      assert.equal(await diagram.locator('.after-case').isVisible(),false,`${id}: geometrisvaret visas efter elevens försök`);checks++;
     }
     if(id==='triangle-exact'&&await button.isDisabled())await page.locator('[data-exact-attempt=correct]').click();
     if(id==='trig-all-symmetries')await button.evaluate(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true});
     if(['area-worked','area-trubbig'].includes(id)&&await button.isDisabled())await page.locator('.slide.active').getByRole('button',{name:id==='area-worked'?'C':'A',exact:true}).click();
     if(id==='sin-svar'&&await button.isDisabled())await page.getByRole('textbox',{name:'Mitt eget lösningsförsök'}).fill('Jag använder arcsin och spegling i y-axeln.');
     await button.click();
     if(diagram){
      assert(await diagram.locator('.after-case').isVisible(),`${id}: geometrisvaret visas med beräkningen`);checks++;
      assert.equal(await diagram.locator('.after-case .vertex:visible').count(),validVertices[id]);checks++;
     }
     assert(await target.isVisible(),`${lesson.id}: hidden answer missing ${id}`);checks++;
     if(lesson.id==='ratvinkliga-trianglar'){const nextStep=target.locator('[data-trig-next]');if(await nextStep.count()){const rows=target.locator('[data-trig-step]'),n=await rows.count();for(let step=1;step<=n;step++){assert.equal(await rows.evaluateAll(es=>es.filter(e=>!e.hidden).length),step);checks++;await inspectLayout(page,lesson.id,width,i);if(step<n)await nextStep.click();}assert(await nextStep.isDisabled());checks++;}}
     if(id==='unit-series')assert.equal(await target.locator('.series-result:visible').count(),4,'Fyra vinkelserier avslöjas tillsammans');
     if(id==='sine-original')assert.equal(await page.locator('[data-reveal-label="sine-original"]').textContent(),'130°','Den tredje vinkeln visas först med beräkningen');checks++;
    }
    if(lesson.id===twoCaseLesson&&i===5){
     const table=page.locator('#case-table');
     assert.equal(await table.locator('.filled:visible').count(),0);checks++;
     await page.locator('[data-table-reveal="case-table"]').click();
     assert.deepEqual(await table.locator('.filled:visible').allTextContents(),['0','1','2','1','0','1']);checks++;
    }
    await inspectLayout(page,lesson.id,width,i);
    if([twoCaseLesson,'cosinussatsen',applicationLesson].includes(lesson.id)){
     await page.screenshot({path:path.join(screenshotDir,`${lesson.id}-${width}-${i+1}-after.png`),fullPage:true});
    }
    if(width===390)await page.screenshot({path:path.join(screenshotDir,`${lesson.id}-${width}-${i+1}.png`),fullPage:true});
   }
   if(lesson.id===twoCaseLesson){
    await page.goto(url+'?larare=1');
    await page.locator('#mode').click();
    assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),'true');checks++;
    for(let i=0;i<count;i++){
     await page.locator('#jump').selectOption(String(i));
     await inspectLayout(page,lesson.id,width,i);
    }
    await page.locator('#jump').selectOption('6');
    assert.equal(await page.locator('#worked-example').isVisible(),false);checks++;
    await page.locator('[data-reveal="worked-example"]').press('Enter');
    assert.equal(await page.locator('#worked-example .math-line').count(),6);checks++;
    await inspectLayout(page,lesson.id,width,6);
   }
   if(lesson.id===applicationLesson){
    await page.goto(url+'?larare=1');
    await page.locator('#mode').click();
    assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),'true');checks++;
    for(let i=0;i<count;i++){
     await page.locator('#jump').selectOption(String(i));
     await inspectLayout(page,lesson.id,width,i);
    }
    const models=[['2','app-angles','angles',6],['3','app-sine','sine',4],['4','app-cosine','cosine',11]];
    for(const [i,target,figure,steps] of models){
     await page.locator('#jump').selectOption(i);
     const geometry=page.locator(`.slide.active [data-diagram="${figure}"] .diagram-after`);
     assert.equal(await geometry.isVisible(),false);checks++;
     await page.locator(`[data-reveal="${target}"]`).press('Enter');
     assert.equal(await geometry.isVisible(),true);checks++;
     assert.equal(await page.locator(`#${target} .math-line:visible`).count(),steps);checks++;
     await inspectLayout(page,lesson.id,width,Number(i));
     if(target==='app-cosine'){
      const pq=page.locator('.slide.active details');
      assert.equal(await pq.evaluate(element=>element.open),false);checks++;
      await pq.locator('summary').press('Enter');
      assert.equal(await pq.locator('.math-line:visible').count(),2);checks++;
      await inspectLayout(page,lesson.id,width,Number(i));
      await pq.locator('summary').press('Enter');
      assert.equal(await pq.evaluate(element=>element.open),false);checks++;
     }
    }
   }
   if(lesson.id==='cosinussatsen'){
    await page.goto(url+'?larare=1');
    await page.locator('#mode').click();
    assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),'true');checks++;
    for(let i=0;i<count;i++){
     await page.locator('#jump').selectOption(String(i));
     await inspectLayout(page,lesson.id,width,i);
    }
    const proofs=[
     ['2','cos-acute-proof','acute',9],
     ['3','cos-obtuse-proof','obtuse',10],
     ['4','cos-right','right',4],
     ['5','cos-side','side',4],
     ['6','cos-angle','angle',6]
    ];
    for(const [i,target,figure,steps] of proofs){
     await page.locator('#jump').selectOption(i);
     assert.equal(await page.locator(`.slide.active [data-cos-diagram="${figure}"]`).isVisible(),true);checks++;
     assert.equal(await page.locator('#'+target).isVisible(),false);checks++;
     await page.locator(`[data-reveal="${target}"]`).press('Enter');
     assert.equal(await page.locator(`#${target} .math-line:visible`).count(),steps);checks++;
     await inspectLayout(page,lesson.id,width,Number(i));
    }
   }
   if(lesson.id==='exakta-trigonometriska-varden'){
    await page.locator('#jump').selectOption('6');
    assert.equal(await page.locator('#exact-table tbody tr').count(),5);checks++;
    const button=page.locator('[data-table-reveal]');await button.click();
    assert.equal(await page.locator('.math-table.show-answer').count(),1);checks++;
    assert.match(await page.locator('#exact-table tbody tr').last().innerText(),/ej definierad/);checks++;
    assert(await page.locator('#exact-table').evaluate(el=>el.scrollWidth<=el.parentElement.clientWidth+2),`${lesson.id}: hela tabellen synlig utan horisontell rullning`);checks++;
    for(const slide of ['2','4','5','8']){
     await page.locator('#jump').selectOption(slide);
     assert((await page.locator('.slide.active [data-right-triangle] svg path').count())>=3,`Exakta värden bild ${Number(slide)+1}: ritad triangel`);checks++;
    }
   }
   if(lesson.id==='ratvinkliga-trianglar'){
    await page.locator('#jump').selectOption('1');
    await page.getByRole('button',{name:'Visa sidnamnen',exact:true}).click();
    const withinSvg=await page.locator('.slide.active svg').evaluateAll(svgs=>{
     const svg=svgs.find(svg=>[...svg.querySelectorAll('text')].some(text=>text.textContent==='a · motstående'));
     if(!svg)return false;
     const right=svg.getBoundingClientRect().right;
     const label=[...svg.querySelectorAll('text')].find(text=>text.textContent==='a · motstående');
     return !!label&&label.getBoundingClientRect().right<=right;
    });
    assert(withinSvg,'Rätvinkliga: motstående katets etikett får plats');checks++;
    await page.locator('#jump').selectOption('8');
    const arc=await page.locator('.slide.active [data-angle-dcb]').getAttribute('d');
    const [x1,y1,x2,y2]=arc.replace(/ A [\d.]+ [\d.]+ 0 0 1 /,' ').match(/[\d.]+/g).map(Number);
    assert(Math.abs((y1-60)/(x1-80)-180/390)<0.001&&Math.abs((y2-60)/(x2-80)-180/240)<0.001,'Rätvinkliga: vinkelbågen börjar på CB och slutar på CD');checks++;
    for(const slide of ['2','3','4','5','6','7']){
     await page.locator('#jump').selectOption(slide);
     const fig=page.locator('.slide.active [data-right-triangle] svg');
     assert((await fig.locator('path').count())>=3,`Rätvinkliga bild ${Number(slide)+1}: figur bredvid matematiken`);checks++;
     assert((await fig.locator('text, foreignObject math').count())>=3,`Rätvinkliga bild ${Number(slide)+1}: märkta sidor`);checks++;
    }
   }
   if(lesson.id==='enhetscirkeln'){
    await page.locator('#jump').selectOption('11');
    assert.match(await page.locator('.slide.active').innerText(),/4203–4208[\s\S]*4209–4213[\s\S]*4214–4215/,'Enhetscirkeln: nivåer visas före första bokarbetet');checks++;
    for(const slide of ['6','7']){
     await page.locator('#jump').selectOption(slide);
     const figure=page.locator('.slide.active [data-symmetry]');
     assert.equal(await figure.locator('svg circle').count(),2);checks++;
     assert.equal(await figure.locator('svg line[data-role="sine-guide"]').count(),1,`Enhetscirkeln bild ${Number(slide)+1}: sinusprojektion till y-axeln för P`);checks++;
     assert.equal(await figure.locator('svg line[data-role="sine-segment"]').count(),1);checks++;
     assert.equal(await figure.locator('svg text[data-role="sine-label"]').count(),1);checks++;
     await figure.locator('[data-symmetry-step="both"]').click();
     assert.equal(await figure.locator('svg circle').count(),3);checks++;
     assert((await figure.locator('svg path').count())>=4);checks++;
     assert.equal(await figure.locator('svg line[data-role="sine-guide"]').count(),2,`Enhetscirkeln bild ${Number(slide)+1}: båda punkternas sinusprojektioner`);checks++;
     assert.equal(await figure.locator('svg line[data-role="sine-segment"]').count(),slide==='6'?1:2,`Enhetscirkeln bild ${Number(slide)+1}: en gemensam eller två motsatta sinussträckor`);checks++;
     assert.equal(await figure.locator('svg text[data-role="sine-label"]').count(),slide==='6'?1:2);checks++;
     if(width===390)await page.screenshot({path:path.join(screenshotDir,`enhetscirkeln-${width}-spegling-${Number(slide)+1}.png`),fullPage:true});
    }
    for(const slide of ['2','3','5','8']){
     await page.locator('#jump').selectOption(slide);
     if(slide==='3'){
      assert.equal(await page.locator('.slide.active [data-static-circle] svg circle').count(),1,'Konstruktionen börjar med en triangel');checks++;
      for(let n=0;n<6;n++)await page.locator('.slide.active').getByRole('button',{name:'Nästa konstruktionssteg'}).click();
      assert((await page.locator('.slide.active [data-static-circle] svg circle').count())>=2,'Cirkeln visas efter konstruktionen');checks++;
      await page.locator('.slide.active').getByRole('button',{name:'Återställ konstruktionen'}).click();
     }else{
     assert((await page.locator('.slide.active [data-static-circle] svg circle').count())>=2,`Enhetscirkeln bild ${Number(slide)+1}: visad enhetscirkel`);checks++;
     }
    }
    for(const slide of ['9','10']){
     await page.locator('#jump').selectOption(slide);
     const diagram=page.locator('.slide.active [data-equation-circle]');
     assert.equal(await diagram.locator('svg circle').count(),2,'Endast första ekvationspunkten visas före elevens val');checks++;
     await diagram.locator('[data-circle-step="first"]').click();
     assert.equal(await diagram.locator('svg circle').count(),2);checks++;
     await diagram.locator('[data-circle-step="both"]').click();
     assert.equal(await diagram.locator('svg circle').count(),3);checks++;
    }
    await page.locator('#jump').selectOption('4');
    const root=page.locator('[data-circle-demo]');
    await root.locator('[data-angle="130"]').click();
    assert.match(await root.locator('[data-coordinates]').innerText(),/-0,64/);checks++;
    assert.equal(await root.locator('svg circle').count()>1,true);checks++;
    await page.locator('#jump').selectOption('12');
    assert((await page.locator('.slide[data-title="Socrative 329, bokens nivåer och mål"]').getAttribute('data-teacher')).includes('SOC-37278098'));checks++;
    const cycle=page.locator('[data-cycle-demo]');await cycle.locator('[data-cycle-angle="400"]').click();
    assert.match(await cycle.locator('[data-cycle-result]').innerText(),/400°/);checks++;
   }
   if(lesson.id==='trigonometriska-ekvationer'){
    await page.locator('#jump').selectOption('1');
    for(const figure of await page.locator('.slide.active [data-symmetry]').all()){
     assert.equal(await figure.locator('svg circle').count(),3,'Statiska symmetrifigurer ska visa båda punkterna');checks++;
    }
    for(const slide of ['3','5']){
     await page.locator('#jump').selectOption(slide);
     const model=page.locator('.slide.active .trig-support');
     await model.getByRole('button',{name:'Börja om',exact:true}).click();
     assert.equal(await model.locator('svg circle').count(),1,'Inga lösningspunkter före arcus');checks++;
     const next=model.getByRole('button',{name:'Nästa lösningssteg'});
     for(let step=1;step<=4;step++)await next.click();
     assert.equal(await model.locator('svg circle').count(),3,'Båda lösningspunkterna visas efter speglingen');checks++;
     const points=await model.locator('svg circle').evaluateAll(es=>es.slice(1).map(e=>[Number(e.getAttribute('cx')),Number(e.getAttribute('cy'))]));
     assert.ok(Math.abs((slide==='3'?points[0][1]-points[1][1]:points[0][0]-points[1][0]))<1e-8,'Samma relevanta koordinat');checks++;
     while(await next.isEnabled())await next.click();
     assert(await model.locator('.answer').isVisible(),'Kumulativ lösning bevaras');checks++;
    }
    const optionalIndex=await page.locator('.slide[data-title="Extra: se vinkeln röra sig"]').evaluate(e=>[...document.querySelectorAll('.slide')].indexOf(e));
    await page.locator('#jump').selectOption(String(optionalIndex));
    const circle=page.locator('[data-circle-demo]');await circle.locator('[data-angle="150"]').click();
    assert.match(await circle.locator('[data-coordinates]').innerText(),/0,50/);checks++;
   }
   if(lesson.id==='areasatsen'){
    assert((await page.locator('.slide[data-title="PhET och Socrative"]').getAttribute('data-teacher')).includes('SOC-37278150'));checks++;
    await page.locator('#jump').selectOption('4');
    const answer=page.locator('#area-trubbig');
    assert(await answer.isVisible());checks++;
    await page.locator('#jump').selectOption('6');
    if(!(await page.locator('#area-two-triangles').isVisible()))await page.locator('[data-reveal="area-two-triangles"]').click();
    const cases=page.locator('.slide.active [data-case-choices]');
    await cases.evaluate(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true});
    await cases.locator('[data-case-select="obtuse"]').click();
    assert(await cases.locator('[data-case-panel="obtuse"]').isVisible());checks++;
    assert.equal(await cases.locator('[data-case-figure="obtuse"].is-selected').count(),1);checks++;
   }
   if(lesson.id==='sinussatsen'){
    assert((await page.locator('.slide[data-title="Socrative 331"]').getAttribute('data-teacher')).includes('SOC-37278423'));checks++;
    assert.equal(await page.locator('.book-number').count(),2);checks++;
    await page.locator('#jump').selectOption('5');
    const cases=page.locator('.slide.active [data-case-choices]');
    assert.equal(await cases.locator('.case-panel.on').count(),0,'Sinussatsen: inga färdiga kvoter innan eleven har valt par');checks++;
    await cases.locator('[data-case-select="pair-b"]').click();
    assert(await cases.locator('[data-case-panel="pair-b"]').isVisible());checks++;
    assert.equal(await cases.locator('[data-case-figure="pair-b"].is-selected').count(),1);checks++;
    assert((await cases.locator('[data-case-panel="pair-b"]').textContent()).includes('73°'));checks++;
    const solution=page.locator('#sinus-sidpar');
    if(!(await solution.isVisible()))await page.locator('.slide.active [data-reveal="sinus-sidpar"]').click();
    assert(await solution.isVisible());checks++;
    assert((await solution.textContent()).includes('7,1'));checks++;
   }
   if(lesson.id==='enhetscirkeln')assert((await page.locator('.slide[data-title="Socrative 326 och bokarbete"]').getAttribute('data-teacher')).includes('SOC-37277932'));
   await page.goto(url+'?larare=1',{waitUntil:'load'});
   assert(await page.locator('.head-actions').isVisible(),`${lesson.id}: lärarverktyg kan öppnas separat`);checks++;
   await page.locator('#mode').click();assert.equal(await page.locator('body.classroom').count(),1);checks++;
   await page.locator('#teacher-toggle').click();assert.equal(await page.locator('body.teacher-open').count(),1);checks++;
   assert.deepEqual(errors,[],`${lesson.id} ${width}px JavaScript errors`);checks++;
   await page.close();
  }
  console.log(JSON.stringify({result:'PASS',checks,lessons:lessons.length,sizes:sizes.length,screenshots:fs.readdirSync(screenshotDir).length}));
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
