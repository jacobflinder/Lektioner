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
   assert.equal(await page.locator('.lesson .building').count(),18);
   assert.equal(await page.locator('.links a').count(),29);
   assert.equal(await page.locator('.week.is-current').count(),1);
   assert.match(await page.locator('#now-title').innerText(),/Vecka 49/);
   assert.equal(await page.locator('#v2026-49').getAttribute('open'),'');
   assert.match(await page.locator('#next-text').innerText(),/vecka 50/);
   assert.equal(await page.locator('.assessment-entry.is-next').count(),1);
   assert.match(await page.locator('#v2026-34').textContent(),/under produktion[\s\S]*Teams/);
   assert.match(await page.locator('#v2026-39').textContent(),/under produktion[\s\S]*Teams/);
   assert.equal(await page.locator('#v2026-46 .building').count(),0);
   assert.match(await page.locator('#v2027-5').textContent(),/doppler på s\. 231 ingår inte[\s\S]*inte 424–427/);
   assert.match(await page.locator('#v2027-14').textContent(),/inte s\. 266[\s\S]*inte 468, 470, 471/);
   assert.match(await page.locator('#v2027-16').textContent(),/läser sitt område själva/);
   const staticLinks=await page.locator('.links a').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
   assert(staticLinks.every(href=>/^\.\.\/kapitel-[345]\/[a-z0-9-]+\/$/.test(href)));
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
   // Review only at the first-chance Veckokoll.
   for(const week of [7]){
    await page.goto(base+'/fy2/planering/#v2027-'+week);
    const row=page.locator('#pass-2027-'+week+'-2');
    const topics=row.locator('.assessment-topic');
    assert.equal(await topics.count(),2);
    assert.equal(await topics.locator('summary:visible').count(),2);
    assert.equal(await topics.locator('a:visible').count(),0);
    await row.screenshot({path:path.join(shots,'repetition-v'+week+'-'+w+'.png')});
    await topics.nth(0).locator('summary').click();
    assert.equal(await topics.locator('a:visible').count(),1);
    await topics.nth(1).locator('summary').click();
    assert.equal(await topics.nth(0).getAttribute('open'),null);
    assert.equal(await topics.locator('a:visible').count(),1);
    await topics.nth(1).locator('summary').click();
    assert.equal(await topics.locator('a:visible').count(),0);
    for(const [i,id] of ['gitterekvation','gitter-skarm'].entries()){
     if(i)await page.goto(base+'/fy2/planering/#v2027-'+week);
     const topic=topics.nth(i);
     await topic.locator('summary').click();
     const before=await topic.locator('.assessment-explanation math').evaluateAll(ms=>ms.map(m=>m.textContent));
     assert.equal(before.length,[4,3][i]);
     assert(await topic.locator('svg').isVisible());
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
     await topic.screenshot({path:path.join(shots,'repetition-v'+week+'-'+id+'-'+w+'.png')});
     await topic.locator('a').click();
     assert.equal(await page.locator('.slide:visible').getAttribute('id'),id);
     const after=await page.locator('#'+id+' .review-math math').evaluateAll(ms=>ms.map(m=>m.textContent));
     assert.deepEqual(before,after);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    }
   }
   await page.goto(base+'/fy2/planering/#v2027-10');
   assert.equal(await page.locator('#pass-2027-10-2 h3').textContent(),'Andra chansen');
   assert.equal(await page.locator('#pass-2027-10-2 .assessment-topic, #pass-2027-10-2 a').count(),0);
   assert.deepEqual(errors,[]);
   await page.close();
  }
  const linkPage=await browser.newPage();
  const routes=new Set(data.weeks.flatMap(w=>w.items.flatMap(i=>(i.links||[]).map(l=>l[1]))));
  for(const href of routes){
   const response=await linkPage.goto(base+'/fy2/'+href);
   assert.equal(response.status(),200,'Linked lesson missing: '+href);
  }
  await linkPage.close();
  console.log('Fy2 planering: four viewports, 40 weeks, 11 controls and '+routes.size+' real lesson routes passed');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});

