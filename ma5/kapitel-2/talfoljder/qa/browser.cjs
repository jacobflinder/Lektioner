'use strict';
const {sourceText}=require('../../../qa/semantic-model-text.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const lessons=[['inledning',11,'2201–2215','2027-03-08'],['rekursionsformler',9,'2216–2234','2027-03-09'],['aritmetiska',8,'2235–2246','2027-03-11'],['geometriska',11,'2247–2261','2027-03-12'],['tillampningar',8,'2262–2276','2027-03-15']];
const screens=[[390,844],[768,900],[1280,800],[1920,1080]];
const output=process.env.MA5_TALFOLJDER_SCREENSHOTS||path.join(require('node:os').tmpdir(),'ma5-seq-qa');
const root=path.resolve(__dirname,'..');
async function choose(page,id){await page.locator('#jump').selectOption(id);const slide=page.locator('.slide:visible');assert.equal(await slide.getAttribute('id'),id);return slide}
async function inspect(page,slide,label,open,classroom,w){
 const r=await slide.evaluate(s=>{
  const shown=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('details:not([open])')&&!e.closest('[hidden]');
  const rects=[...s.querySelectorAll('math,figure,svg,table,button,.seq-grid,.seq-timeline,.seq-model,.seq-bar,.seq-rabbit-months')].filter(shown);
  const bad=rects.filter(e=>{let b=e.getBoundingClientRect();return b.left < -1 || b.right > window.innerWidth+1});
  const below=rects.filter(e=>e.matches('figure,svg,.seq-grid,.seq-timeline,.seq-bar,.seq-rabbit-months')&&e.getBoundingClientRect().bottom>window.innerHeight+1);
  return {scroll:document.documentElement.scrollWidth>window.innerWidth+1,overflow:bad.map(e=>e.outerHTML.slice(0,120)),below:below.map(e=>e.outerHTML.slice(0,120))};
 });
 assert(!r.scroll,label+': horizontal page overflow');
 assert.deepEqual(r.overflow,[],label+': content outside viewport');
 if(classroom&&w>=1280)assert.deepEqual(r.below,[],label+': figure below classroom viewport');
 for(const a of await slide.locator('details > .answer-body').all())assert.equal(await a.isVisible(),open,label+': answer visibility');
}
async function testModels(page,slug){
 if(slug==='inledning'){
  const slide=await choose(page,'start'),model=slide.locator('[data-hanoi]');
  await model.locator('select').selectOption('2');
  const move=async(a,b)=>{await model.locator('[data-peg="'+a+'"]').click();await model.locator('[data-peg="'+b+'"]').click()};
  await move(0,1);await move(0,1);assert.match(await sourceText(model.locator('output')),/större bricka/);
  await move(0,2);await move(1,2);assert.match(await sourceText(model.locator('output')),/Drag: 3.*Alla brickor/);
  await model.locator('[data-reset]').click();assert.match(await sourceText(model.locator('output')),/Drag: 0/);
 }
 if(slug==='rekursionsformler'){
  const slide=await choose(page,'plus-tre');await slide.locator('summary').click();const model=slide.locator('[data-steps]');
  assert.equal(await model.locator('[data-step]:visible').count(),0);
  for(let i=1;i<=5;i++){await model.locator('[data-forward]').click();assert.equal(await model.locator('[data-step]:visible').count(),i)}
  await model.locator('[data-reset]').click();assert.equal(await model.locator('[data-step]:visible').count(),0);
 }
 if(slug==='geometriska'){
  const slide=await choose(page,'grans');await slide.locator('summary').click();const model=slide.locator('[data-halves]');
  const sums = ['1', '1,5', '1,75', '1,875', '1,9375', '1,96875', '1,984375', '1,9921875', '1,99609375', '1,998046875'];
  const add = model.locator('[data-forward]');
  const value = model.locator('output');
  for (const [index, sum] of sums.entries()) {
   if (index > 0) await add.click();
   assert.equal(await sourceText(value), `Termer: ${index + 1} · Summa: ${sum}`);
  }
  assert(await add.isDisabled());
  await model.locator('[data-reset]').click();
  assert.equal(await sourceText(value), 'Termer: 1 · Summa: 1');
  assert(await add.isEnabled());
 }
}
(async()=>{
 await fs.mkdir(output,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||undefined});
 try{
  const nav=await browser.newPage();await nav.goto(pathToFileURL(path.resolve(root,'../../planering/index.html')).href);
  for(const [slug,count,range,date] of lessons){const row=nav.locator('article[data-date="'+date+'"]');assert.equal(await row.locator('a').getAttribute('href'),'../kapitel-2/talfoljder/'+slug+'/');const week=row.locator('xpath=ancestor::details[1]');if(await week.getAttribute('open')===null)await week.locator(':scope > summary').click();assert(await row.locator('.tasks').isVisible());assert.match(await row.locator('.tasks').innerText(),new RegExp(range))}
  await nav.close();
  // Repetition at the actual weekly-check position: each link opens the relevant lesson image.
  const reviewLinks=["aritmetiska/index.html#formel","aritmetiska/index.html#motivering-summa","geometriska/index.html#formel","geometriska/index.html#motivering-summa"];
  for(const [w,h] of screens){
   const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<800});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const planUrl=pathToFileURL(path.resolve(root,'../../planering/index.html')).href;
   await page.goto(planUrl);
   await page.locator('.assessment-entry[data-date="2027-03-19"] a').click();
   const assessment=page.locator('#pass-2027-11-4');
   const links=assessment.locator('.assessment-topics a');
   assert.equal(await links.count(),4);
   assert(await assessment.isVisible());
   const topics=assessment.locator('.assessment-topic');
   assert.equal(await topics.count(),4);
   assert.equal(await topics.locator('summary:visible').count(),4);
   assert.equal(await topics.locator('a:visible').count(),0);
   assert.equal(await topics.locator('.assessment-topic-label > span:visible').count(),4);
   assert.equal(await topics.locator('.assessment-explanation math:visible').count(),0);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1),false);
   await assessment.screenshot({path:path.join(output,'veckokoll-talfoljder-'+w+'.png')});
   await topics.nth(0).locator('summary').click();
   await topics.nth(1).locator('summary').click();
   assert.equal(await topics.locator('a:visible').count(),1);
   assert.equal(await topics.nth(0).getAttribute('open'),null);
   await topics.nth(1).locator('summary').click();
   assert.equal(await topics.locator('a:visible').count(),0);
   for(const [i,link] of reviewLinks.entries()){
    if(i>0)await page.goto(planUrl+'#v2027-11');
    await topics.nth(i).locator('summary').click();
    assert(await links.nth(i).isVisible());
    assert.equal(await topics.locator('a:visible').count(),1);
    const inlineMath=await topics.nth(i).locator('.assessment-explanation .seq-math math[display="block"]:visible').evaluateAll(ms=>ms.map(m=>m.textContent));
    assert.equal(inlineMath.length,[1,4,1,5][i]);
    assert.equal(await topics.locator('.assessment-explanation:visible').count(),1);
    assert(await topics.nth(i).locator('.assessment-explanation p').first().isVisible());
    assert.equal(await topics.nth(i).locator('.assessment-explanation math').evaluateAll(ms=>ms.some(m=>m.getBoundingClientRect().right>innerWidth)),false);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1),false);
    assert.equal(await links.nth(i).getAttribute('href'),'../kapitel-2/talfoljder/'+link);
    if(i===1)await assessment.screenshot({path:path.join(output,'veckokoll-talfoljder-oppet-'+w+'.png')});
    await links.nth(i).click();
    const proof=link.includes('motivering-summa'),expectedSlide=proof?'summa':'formel';
    await page.waitForFunction(id=>{const visible=[...document.querySelectorAll('.slide')].filter(s=>s.getClientRects().length&&getComputedStyle(s).display!=='none'&&getComputedStyle(s).visibility!=='hidden');return visible.length===1&&visible[0].id===id},expectedSlide,{timeout:10000});
    const visibleSlides=page.locator('.slide:visible');assert.equal(await visibleSlides.count(),1);assert.equal(await visibleSlides.first().getAttribute('id'),expectedSlide);
    if(proof)assert(await page.locator('#motivering-summa .answer-body').isVisible());
    const lessonMath=await page.locator(proof?'#motivering-summa .seq-math math[display="block"]':'#formel > .seq-math math[display="block"]').evaluateAll(ms=>ms.map(m=>m.textContent));
    assert.deepEqual(inlineMath,proof?lessonMath:[lessonMath[1]]);
    if(i===3){assert.equal(await page.locator('#motivering-summa math[data-del20-notation][aria-label="k ≠ 1"]').count(),1);const plan=await browser.newPage({viewport:{width:w,height:h}});try{await plan.goto(planUrl+'#v2027-11');const condition=plan.locator('#pass-2027-11-4 .assessment-topic').nth(3).locator('math[aria-label="k ≠ 1"]');assert.equal(await condition.count(),1);assert.equal(await condition.textContent(),'k≠1');assert.equal(await page.locator('#motivering-summa math[data-del20-notation][aria-label="k ≠ 1"]').textContent(),await condition.textContent());}finally{await plan.close()}}
    const viewport=await page.evaluate(()=>({
     width:window.innerWidth,scrollWidth:document.documentElement.scrollWidth,
     overflow:[...document.querySelectorAll('body *')].map(element=>{
      const rect=element.getBoundingClientRect(),style=getComputedStyle(element);
      return {tag:element.tagName.toLowerCase(),id:element.id||null,className:typeof element.className==='string'?element.className:null,left:Math.round(rect.left),right:Math.round(rect.right),width:Math.round(rect.width),position:style.position,text:(element.innerText||'').replace(/\s+/gu,' ').slice(0,100)};
     }).filter(element=>element.width>0&&element.right>innerWidth+2&&element.left<innerWidth-1).sort((a,b)=>b.right-a.right).slice(0,12)
    }));
    assert.equal(viewport.scrollWidth>viewport.width+1,false,link+' opened lesson overflowed at '+viewport.width+' px (scrollWidth '+viewport.scrollWidth+'); elements='+JSON.stringify(viewport.overflow));
   }
   assert.deepEqual(errors,[]);await page.close();
  }
  for(const [slug,count,range] of lessons)for(const [w,h] of screens){
   const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<800});const errors=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()));
   await page.goto(pathToFileURL(path.join(root,slug,'index.html')).href);
   const ids=await page.locator('#jump option').evaluateAll(a=>a.map(e=>e.value));assert.equal(ids.length,count);
   await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#jump').inputValue(),ids[1]);await page.keyboard.press('ArrowLeft');
   const work=await choose(page,'eget-arbete');assert.equal(await work.locator('.book-range').innerText(),range+' i NOKflex');assert.equal(await work.locator('.task').innerText(),'Gör alla angivna uppgifter på minst 3 av 5 nivåer.');
   const jump=work.locator('[data-slide]').first(),target=await jump.getAttribute('data-slide');if(w===390)await jump.tap();else await jump.click();assert.equal(await page.locator('#jump').inputValue(),target);
   for(const classroom of [false,true]){if(classroom)await page.locator('#mode').click();assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),String(classroom));
    for(const id of ids){const slide=await choose(page,id);const label=slug+'-'+w+'-'+(classroom?'classroom':'regular')+'-'+id;await inspect(page,slide,label,false,classroom,w);await page.screenshot({path:path.join(output,label+'-start.png'),fullPage:true});
     for(const t of await slide.locator('details > summary').all())await t.click();for(const m of await slide.locator('[data-steps]:visible').all()){const b=m.locator('[data-forward]');while(await b.isEnabled())await b.click()}
     await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(output,label+'-answer.png'),fullPage:true});await inspect(page,slide,label,true,classroom,w);
    }
   }
   if (['aritmetiska','geometriska'].includes(slug)) {
    const proof=await choose(page,'summa');const rationale=proof.locator('#motivering-summa');assert.equal(await rationale.count(),1);
    assert.equal(await rationale.locator('.answer-body').isVisible(),false);
    await rationale.locator('summary').click();assert(await rationale.locator('.answer-body').isVisible());
    assert.equal(await rationale.locator('.seq-math math[display="block"]').count(),slug==='aritmetiska'?4:5);
    const review=await choose(page,'eget-arbete');await review.locator('summary').click();
    await review.locator('a[href="#motivering-summa"]').click();
    assert.equal(await page.locator('#jump').inputValue(),'summa');
    assert(await rationale.locator('.answer-body').isVisible());
    await page.goto(pathToFileURL(path.join(root,slug,'index.html')).href+'#motivering-summa');
    assert.equal(await page.locator('#jump').inputValue(),'summa');
    assert(await page.locator('#motivering-summa .answer-body').isVisible());
   }
   await testModels(page,slug);assert.deepEqual(errors,[]);await page.close();console.log(slug+' '+w+'×'+h+' OK');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
