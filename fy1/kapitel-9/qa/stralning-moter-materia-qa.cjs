'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'../stralning-moter-materia'),tag={textContent:''};
vm.runInNewContext(fs.readFileSync(path.join(base,'stralning-moter-materia.js'),'utf8'),{document:{getElementById:()=>tag}});
const data=JSON.parse(tag.textContent);
assert.equal(data.pages.length,10);
assert.equal(data.goals.length,3);
assert.equal(data.pages[6].steps.length,3);
assert.equal(data.pages[7].steps.length,4);
for(let n=951;n<=961;n++)assert.ok(data.pages[8].body.includes(String(n)),'assigned task '+n);
assert.ok(Math.abs(2e10*1.602e-19-3.204e-9)<1e-14);
assert.ok(Math.abs(Math.exp(-.063*10)-.533)<.001);
const model=fs.readFileSync(path.join(base,'demo.html'),'utf8');
new vm.Script(model.match(/<script>([\s\S]*?)<\/script>/)[1]);
(async()=>{
 const {chromium}=require('playwright'),browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const out=path.resolve(__dirname,'../../../fy1-qa-screenshots/stralning-moter-materia');fs.mkdirSync(out,{recursive:true});
 try{for(const [width,height] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8123/fy1/kapitel-9/stralning-moter-materia/',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.slide').count(),10);
  for(let i=0;i<10;i++){
   await page.selectOption('#jump',String(i));
   const metrics=await page.evaluate(()=>({w:document.documentElement.scrollWidth,v:innerWidth}));
   assert.ok(metrics.w<=metrics.v+2,'horizontal overflow '+width+' slide '+(i+1));
   if(i===5)await page.waitForFunction(()=>{const f=document.querySelector('.slide.active iframe');return f&&f.contentDocument?.body&&f.clientHeight>=f.contentDocument.body.getBoundingClientRect().height;});
   await page.screenshot({path:path.join(out,width+'-slide-'+(i+1)+'.png'),fullPage:true});
   const q=page.locator('.slide.active .quiz');
   if(await q.count()){
    const toggle=q.locator('.feedback-toggle');assert.ok(await toggle.isDisabled(),'thinking before choice');
    for(let n=0;n<data.pages[i].quiz.options.length;n++){
     await q.locator('[data-choice="'+n+'"]').click();
     if((await toggle.innerText())!=='Dölj återkoppling')await toggle.click();
     const expected=data.pages[i].quiz.mathExplanations[n];
     assert.equal(await q.locator('.feedback').innerHTML(),expected,'exact selected explanation including MathML');
    }
    await page.locator('#reset').click();assert.ok(await toggle.isDisabled());
   }
   if(i===6||i===7){
    for(let j=0;j<data.pages[i].steps.length;j++)await page.locator('#step').click();
    assert.equal(await page.locator('.slide.active .step.open').count(),data.pages[i].steps.length);
    assert.deepEqual(await page.locator('.slide.active .math-block:visible').evaluateAll(a=>a.filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>e.textContent)),[]);
    await page.screenshot({path:path.join(out,width+'-solution-'+(i+1)+'.png'),fullPage:true});
    await page.locator('#reset').click();assert.equal(await page.locator('.slide.active .step.open').count(),0);
   }
  }
  await page.selectOption('#jump','7');
  const att=page.locator('.slide.active .attenuation-model');
  assert.ok(await att.locator('#att-feedback').isVisible(),'graph visible immediately');
  if(width>=1180){
   await page.evaluate(()=>window.scrollTo(0,0));
   for(const selector of ['#att-x','.att-beam','.att-graph']){
    const box=await att.locator(selector).boundingBox();
    assert.ok(box&&box.y>=0&&box.y+box.height<=height+2,'attenuation visible without scrolling '+width+' '+selector+' '+JSON.stringify(box));
   }
  }
  assert.ok(await att.locator('#att-result').isHidden(),'exact numerical answer hidden');assert.equal(await att.locator('.att-tick-math math').count(),7,'all numerical axis ticks semantic');
  for(const x of [0,10,20,30]){
   await att.locator('#att-x').fill(String(x));
   assert.ok(await att.locator('#att-feedback').isVisible(),'graph reacts without reveal');
   assert.ok(await att.locator('#att-out').isVisible(),'beam reacts without reveal');
   assert.ok(await att.locator('#att-result').isHidden(),'exact answer hidden on input');
   const expected=Math.exp(-.063*x);
   const beam=att.locator('#att-out'),v=await beam.getAttribute('height');
   const painted=await beam.boundingBox();
   assert.ok(painted&&painted.width>0&&painted.height>0,'transmitted beam has positive rendered area');
   assert.equal(await beam.getAttribute('fill'),'#ce7833');
   assert.ok(Math.abs(Number(await beam.getAttribute('y'))+Number(v)/2-60)<1e-8,'beam stays centred');
   assert.equal(Number(await beam.getAttribute('x'))+Number(await beam.getAttribute('width')),318,'beam reaches detector side');
   assert.ok(Math.abs(Number(v)-16*expected)<1e-8);
   assert.ok(Math.abs(Number(await att.locator('#att-point').getAttribute('cy'))-(175-150*expected))<1e-8);
   assert.ok(Math.abs(Number(await att.locator('#att-point').getAttribute('cx'))-(50+260*x/30))<1e-8);
   assert.equal(Number(await beam.getAttribute('x')),135+3*x);
   await page.screenshot({path:path.join(out,width+'-attenuation-live-'+x+'.png'),fullPage:true});
   await att.locator('#att-reveal').click();
   assert.ok(await att.locator('#att-result').isVisible());assert.equal(await att.locator('#att-result math').count(),3,'thickness, transmitted and attenuated fractions');
   assert.equal(await att.locator('#att-result math').nth(0).locator('mn').textContent(),String(x));
   assert.equal(await att.locator('#att-result math').nth(2).locator('mn').textContent(),(100*(1-expected)).toFixed(1).replace('.',','));
   assert.match(await att.locator('#att-result').innerText(),new RegExp((100*expected).toFixed(1).replace('.',',')));
   await page.screenshot({path:path.join(out,width+'-attenuation-'+x+'.png'),fullPage:true});
   await att.locator('#att-reveal').click();
  }
  await page.locator('#reset').click();assert.equal(await att.locator('#att-x').inputValue(),'10');
  assert.ok(await att.locator('#att-feedback').isVisible());
  assert.ok(await att.locator('#att-result').isHidden());
  await page.selectOption('#jump','5');const frame=page.frameLocator('.slide.active iframe');
  assert.ok(await frame.locator('#run').isDisabled());
  await frame.locator('[data-mat="none"]').click();assert.ok(await frame.locator('#thick').isDisabled());assert.ok(await frame.locator('#shield').isHidden());
  await frame.locator('[data-mat="paper"]').click();assert.ok(await frame.locator('#thick').isEnabled());
  for(const rad of ['alpha','beta','gamma']){
   await frame.locator('[data-rad="'+rad+'"]').click();assert.ok(await frame.locator('#run').isDisabled());
   await frame.locator('[data-pred="less"]').click();assert.ok(await frame.locator('#run').isEnabled());
   await frame.locator('#run').click();assert.ok(await frame.locator('#stop').isEnabled());
   await frame.locator('#stop').click();assert.ok(await frame.locator('#stop').isDisabled());
  }
  await frame.locator('[data-rad="gamma"]').click();await frame.locator('[data-mat="lead"]').click();
  await frame.locator('[data-pred="less"]').click();await frame.locator('#run').click();
  await frame.locator('#run').filter({hasText:'Kör igen'}).waitFor({timeout:30000});
  assert.equal(await frame.locator('#time math mn').textContent(),'10,0');assert.equal((await frame.locator('#time math mtext').textContent()).trim(),'s');
  assert.equal(await frame.locator('#passlabel').innerText(),'Delvis');
  assert.ok(Number(await frame.locator('#count').innerText())>=Number(await frame.locator('#back').innerText()));
  assert.equal(await frame.locator('#particles circle').count(),0,'no frozen particles after experiment');
  await page.screenshot({path:path.join(out,width+'-gm-complete.png'),fullPage:true});
  await page.locator('#reset').click();assert.equal(await frame.locator('#count').innerText(),'0');assert.ok(await frame.locator('#run').isDisabled());
  await frame.locator('[data-pred="less"]').click();await frame.locator('#run').click();
  await page.selectOption('#jump','6');await page.selectOption('#jump','5');
  assert.ok(await frame.locator('#run').isDisabled(),'navigation resets model');
  assert.equal(await frame.locator('#time math mn').textContent(),'0,0');
  assert.deepEqual(errors,[],'no JS errors');
  await page.close();
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
