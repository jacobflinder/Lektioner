const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
const data=require('../planering-data.json');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8123';
const shots=process.env.QA_SCREENSHOT_DIR||'/tmp/fy2-planering-qa';
(async()=>{
 fs.mkdirSync(shots,{recursive:true});
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
  for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
   const page=await browser.newPage({viewport:{width:w,height:h}});
   await page.clock.install({time:new Date('2026-12-02T10:00:00+01:00')});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const res=await page.goto(base+'/fy2/planering/',{waitUntil:'networkidle'});
   assert.equal(res.status(),200);
   assert.equal(await page.locator('.week').count(),40);
   assert.equal(await page.locator('.lesson').count(),72);
   assert.equal(await page.locator('.assessment-entry').count(),11);
   assert.equal(await page.locator('.lesson .building').count(),2);
   assert.equal(await page.locator('.links a').count(),43);
   assert.equal(await page.locator('.week.is-current').count(),1);
   assert.match(await page.locator('#now-title').innerText(),/Vecka 49/);
   assert.equal(await page.locator('#v2026-49').getAttribute('open'),'');
   assert.match(await page.locator('#next-text').innerText(),/vecka 50/);
   assert.equal(await page.locator('.assessment-entry.is-next').count(),1);
   assert.match(await page.locator('#v2026-34').textContent(),/under produktion[\s\S]*Teams/);
   const week35=page.locator('#v2026-35');
   assert.equal(await week35.locator('.building, .pages').count(),2);
   assert.deepEqual(await week35.locator('.pages').allTextContents(),['Boksidor: s. 14–16','Boksidor: s. 14–16']);
   assert.deepEqual(await week35.locator('.links a').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href'))),[
    '../kapitel-1/cirkular-centralrorelse/',
    '../kapitel-1/fortsatt-cirkular-centralrorelse/'
   ]);
   assert.deepEqual(await week35.locator('.tasks').allTextContents(), [
    'Uppgifter: 101, 103, 106, 108–112 och 114',
    'Uppgifter: 102, 104–105, 107, 109, 113 och 115–117'
   ]);
   const gravity = page.locator('#pass-2026-36-1');
   assert.equal(await gravity.locator('.tasks').textContent(), 'Uppgifter: 118–125');
   assert.equal(await gravity.locator('a').getAttribute('href'), '../kapitel-1/gravitation-och-keplers-lagar/');
   assert.equal(await gravity.locator('.pages').textContent(),'Boksidor: s. 22');
   for (const [id, slug, assignments] of [
    ['pass-2026-36-2', 'gravitation-och-keplers-lagar-fortsatter', '121–125'],
    ['pass-2026-37-1', 'vertikalt-och-horisontellt-kast', '126, 128, 132, 135 och 137'],
    ['pass-2026-37-2', 'snett-kast', '127, 129–131, 133–134 och 136']
   ]) {
    const lesson = page.locator('#' + id);
    assert.equal(await lesson.locator('.tasks').textContent(), 'Uppgifter: ' + assignments);
    assert.equal(await lesson.locator('a').getAttribute('href'), '../kapitel-1/' + slug + '/');
    assert.equal(await lesson.locator('.building').count(), 0);
    assert.equal(await lesson.locator('.pages').count(),1);
   }
   const lab = page.locator('#pass-2026-38-1');
   assert.equal(await lab.locator('.tasks').textContent(), 'Uppgifter: Repetition 126, 127, 129 och 134 a');
   assert.equal(await lab.locator('a').getAttribute('href'), '../kapitel-1/traffa-hinken/');
   assert.equal(await lab.locator('.building').count(), 0);
   assert.equal(await lab.locator('.pages').textContent(),'Boksidor: s. 35–36');
   assert.match(await page.locator('#pass-2026-38-2 h3').textContent(), /Veckokoll – kast/);
   assert.match(await page.locator('#pass-2026-38-2 .source-note').textContent(), /Börja med hinkförsöket/);
   for (const [id, slug, assignments] of [
    ['pass-2026-39-1', 'hookes-lag', '138–145'],
    ['pass-2026-39-2', 'harmoniska-svangningar-introduktion', '146–153']
   ]) {
    const lesson = page.locator('#' + id);
    assert.equal(await lesson.locator('.tasks').textContent(), 'Uppgifter: ' + assignments);
    assert.equal(await lesson.locator('a').getAttribute('href'), '../kapitel-2/' + slug + '/');
    assert.equal(await lesson.locator('.building').count(), 0);
    assert.equal(await lesson.locator('.pages').count(),1);
   }
   for(const [id,slug,assignments] of [
    ['pass-2026-40-1','harmoniska-svangningar-fortsattning','154–163'],
    ['pass-2026-40-2','pendlar-och-resonans','164–169']
   ]){
    const lesson=page.locator('#'+id);
    assert.equal(await lesson.locator('.tasks').textContent(),'Uppgifter: '+assignments);
    assert.equal(await lesson.locator('a').getAttribute('href'),'../kapitel-2/'+slug+'/');
    assert.equal(await lesson.locator('.building, .pages').count(),1);
   }
   for (const [id, slug, assignments, pages] of [
    ['pass-2026-41-1', 'vagrorelser-och-staende-vag-i-strang', '207–214', 's. 74–77'],
    ['pass-2026-41-2', 'ljudvagor-och-staende-vag-i-pipa', '215–216 och 219–223', 's. 78–83'],
    ['pass-2026-43-1', 'brytningslagen-och-huygens-princip', '240–242', 's. 91–106'],
    ['pass-2026-43-2', 'vagor-och-interferens', '244–247', 's. 104–109'],
    ['pass-2026-45-1', 'vagor-aterblick', 'Återbesök uppgift 240–242 och 244–247', 's. 91–109']
   ]) {
    const lesson = page.locator('#' + id);
    assert.equal(await lesson.locator('.tasks').textContent(), 'Uppgifter: ' + assignments);
    assert.equal(await lesson.locator('.pages').textContent(), 'Boksidor: ' + pages);
    assert.equal(await lesson.locator('a').getAttribute('href'), '../kapitel-2/' + slug + '/');
   }
   assert.doesNotMatch(await page.locator('#v2026-43').textContent(), /268|106–115|110–115/);
   assert.equal(await page.locator('#v2026-46 .building').count(),0);
   assert.match(await page.locator('#v2027-5').textContent(),/doppler på s\. 231 ingår inte[\s\S]*inte 424–427/);
   assert.match(await page.locator('#v2027-14').textContent(),/inte s\. 266[\s\S]*inte 468, 470, 471/);
   assert.match(await page.locator('#v2027-16').textContent(),/läser sitt område själva/);
   const staticLinks=await page.locator('.links a').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
   assert(staticLinks.every(href=>/^\.\.\/kapitel-[1-5]\/[a-z0-9-]+\/$/.test(href)||href==='../kapitel-3/induktion/#fortsattning'||href==='../kapitel-4/andra-chansen-em-vagor/#fortsattning'));
   assert.equal(staticLinks.filter(href=>href==='../kapitel-3/induktion/#fortsattning').length,1);
   assert.equal(staticLinks.filter(href=>href==='../kapitel-4/andra-chansen-em-vagor/#fortsattning').length,1);
   await page.screenshot({path:path.join(shots,'oversikt-'+w+'.png')});
   await page.locator('#toggle-all').click();
   assert.equal(await page.locator('.week[open]').count(),40);
   const size=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
   assert(size[0]<=size[1]+2,'Horizontal overflow '+size.join('/'));
   await page.screenshot({path:path.join(shots,'alla-veckor-'+w+'.png'),fullPage:true});
   await page.locator('#toggle-all').click();
   await page.locator('#now-link').click();
   assert.equal(await page.locator('#v2026-49').getAttribute('open'),'');
   await page.locator('a[href="#v2027-4"]').click();
   assert.equal(await page.locator('#v2027-4').getAttribute('open'),'');
   await page.locator('.assessment-entry.is-next a').click();
   assert.equal(await page.locator('#v2026-50').getAttribute('open'),'');
   await page.goto(base+'/fy2/planering/#v2027-10');
   assert.equal(await page.locator('#pass-2027-10-2 h3').textContent(),'Andra chansen');
   assert.equal(await page.locator('#pass-2027-10-2 .assessment-topic, #pass-2027-10-2 a').count(),0);
   await page.goto(base+'/fy2/planering/#v2026-50');
   const topics=page.locator('#pass-2026-50-2 .assessment-topic');
   assert.equal(await topics.count(),13);
   assert.equal(await topics.nth(0).locator('.review-math math').count(),10);
   assert.match(await topics.nth(12).textContent(),/arctan/);
   assert.equal(await topics.locator('summary:visible').count(),13);
   assert.equal(await page.locator('.assessment-topic[open]').count(),0);
   for(let j=0;j<13;j++){
    await topics.nth(j).locator('summary').click();
    assert.equal(await page.locator('.assessment-topic[open]').count(),1);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    await topics.nth(j).screenshot({path:path.join(shots,'v50-topic-'+j+'-'+w+'.png')});
   }
   await page.goto(base+'/fy2/planering/#v2027-10');
   assert.equal(await page.locator('#pass-2027-10-2 .assessment-topic').count(),0);
   await page.goto(base+'/fy2/planering/');
   await page.goto(base+'/fy2/planering/#v2027-3');
   assert.match(await page.locator('#pass-2027-2-2 h3').textContent(),/Induktion 1/);
   assert.match(await page.locator('#pass-2027-2-2 .source-note').textContent(),/originalbild 1–15/);
   assert.match(await page.locator('#pass-2027-3-1 h3').textContent(),/Induktion 2/);
   assert.match(await page.locator('#pass-2027-3-1 .source-note').textContent(),/originalbild 16/);
   assert.match(await page.locator('#pass-2027-3-2 h3').textContent(),/onsdag/);
   assert.equal(await page.locator('#pass-2027-3-2 .review-goals li').count(),3);
   assert.match(await page.locator('#pass-2027-3-2 .review-sequence').textContent(),/en punkt i taget/);
   const induction=page.locator('#pass-2027-3-2 .assessment-topic');
   assert.equal(await induction.count(),7);
   assert.equal(await induction.nth(1).locator('.review-math math').count(),4);
   assert.match(await induction.nth(2).textContent(),/seriekopplade/);
   await induction.first().locator('summary').waitFor({state:'visible'});
   assert.equal(await induction.locator('summary:visible').count(),7);
   assert.equal(await page.locator('#pass-2027-3-2 .assessment-topic[open]').count(),0);
   for(let j=0;j<7;j++){
    await induction.nth(j).locator('summary').click();
    assert.equal(await page.locator('#pass-2027-3-2 .assessment-topic[open]').count(),1);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    await induction.nth(j).screenshot({path:path.join(shots,'v3-topic-'+j+'-'+w+'.png')});
   }
   await induction.nth(6).locator('summary').click();
   assert.equal(await page.locator('#pass-2027-3-2 .assessment-topic[open]').count(),0);
   for(const [week,count] of [[7,10],[12,6]]){
    await page.goto(base+'/fy2/planering/#v2027-'+week);
    const block=page.locator('#pass-2027-'+week+'-2');
    const review=block.locator('.assessment-topic');
    assert.equal(await review.count(),count);
    await review.first().locator('summary').waitFor({state:'visible'});
    assert.equal(await review.locator('summary:visible').count(),count);
    assert.equal(await block.locator('.assessment-topic[open]').count(),0);
    assert.equal(await block.locator('a').count(),0);
    for(let j=0;j<count;j++){
     await review.nth(j).locator('summary').click();
     assert.equal(await block.locator('.assessment-topic[open]').count(),1);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
     assert.equal(await review.nth(j).evaluate(el=>[...el.querySelectorAll('math,svg')].every(x=>x.getBoundingClientRect().right<=el.getBoundingClientRect().right+2)),true);
     await review.nth(j).screenshot({path:path.join(shots,'v'+week+'-topic-'+j+'-'+w+'.png')});
    }
    await review.nth(count-1).locator('summary').click();
    assert.equal(await block.locator('.assessment-topic[open]').count(),0);
   }
   await page.goto(base+'/fy2/planering/#v2026-45');
   const mechanical=page.locator('#pass-2026-45-2 .assessment-topic');
   assert.equal(await mechanical.count(),6);
   await mechanical.first().locator('summary').waitFor({state:'visible'});
   assert.equal(await mechanical.locator('summary:visible').count(),6);
   assert.equal(await page.locator('#pass-2026-45-2 .assessment-topic[open]').count(),0);
   assert.equal(await page.locator('#pass-2026-45-2 a').count(),0);
   for(let j=0;j<6;j++){
    await mechanical.nth(j).locator('summary').click();
    assert.equal(await page.locator('#pass-2026-45-2 .assessment-topic[open]').count(),1);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    assert.equal(await mechanical.nth(j).evaluate(el=>[...el.querySelectorAll('math,svg')].every(x=>x.getBoundingClientRect().right<=el.getBoundingClientRect().right+2)),true);
    await mechanical.nth(j).screenshot({path:path.join(shots,'v45-topic-'+j+'-'+w+'.png')});
   }
   await mechanical.nth(5).locator('summary').click();
   assert.equal(await page.locator('#pass-2026-45-2 .assessment-topic[open]').count(),0);
   assert.deepEqual(errors,[]);
   await page.close();
  }
  const linkPage=await browser.newPage();
  const routes=new Set(data.weeks.flatMap(w=>w.items.flatMap(i=>(i.links||[]).map(l=>l[1]))));
  for(const href of routes){
   // A continuation link must be tested as a fresh document, not a same-page hash change.
   if(href.includes('#'))await linkPage.goto('about:blank');
   const response=await linkPage.goto(base+'/fy2/'+href);
   assert.equal(response?.status(),200,'Linked lesson missing: '+href);
   if(href==='kapitel-3/induktion/#fortsattning')assert.match(await linkPage.locator('.slide.active h1').innerText(),/Induktionsströmmen/);
   if(href==='kapitel-4/andra-chansen-em-vagor/#fortsattning')assert.equal(await linkPage.locator('[data-pass-heading]').innerText(),'Visa själv');
  }
  await linkPage.close();
  console.log('Fy2 planering: four viewports, 40 weeks, 11 controls and '+routes.size+' real lesson routes passed');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});


