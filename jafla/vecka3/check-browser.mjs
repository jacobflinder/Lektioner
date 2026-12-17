import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const origin=process.env.JAFLA_V3_ORIGIN||'http://127.0.0.1:8790';
const browser=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();let checks=0;
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
 for(const width of [390,768,1280,1920]){
  await page.setViewportSize({width,height:900});await page.goto(origin+'/jafla/vecka3/');
  const ids=await page.locator('#lesson option').evaluateAll(xs=>xs.map(x=>x.value));
  for(const id of ids){
   await page.locator('#lesson').selectOption(id);
   const topics=await page.locator('#topic option').count();
   for(let topic=0;topic<topics;topic++){
    await page.locator('#topic').selectOption(String(topic));
    const data=await page.evaluate(()=>({expected:q.pairExpected?.join(';')||(q.pairAngles?q.pairAngles.join(';'):q.expected),correct:q.correct,options:q.options,checkpoint:q.checkpoint}));
    assert.equal(await page.locator('#steps section').count(),0,'no early solution');
    if(data.options)await page.locator('#options input').nth(data.correct).check();else{
     await page.locator('#answer').fill('alert(1)');await page.locator('#check').click();assert.match(await page.locator('#feedback').textContent(),/tolka/);
     await page.locator('#answer').fill('987654');await page.locator('#check').click();assert.ok(!await page.locator('#check').isDisabled());
     await page.locator('#answer').fill(data.expected);assert.ok(await page.locator('#preview math').count()>0);
    }
    await page.locator('#check').click();assert.ok(await page.locator('#check').isDisabled());
    while(!await page.locator('#step').isDisabled())await page.locator('#step').click();
    assert.ok(await page.locator('#steps section').count()>0);
    if(data.checkpoint){await page.locator('#diagnose').click();await page.locator('#cp-answer').fill(data.checkpoint.expected);await page.locator('#cp-form button').click();assert.match(await page.locator('#cp-feedback').textContent(),/Rätt/);await page.locator('#cp-back').click();assert.equal(await page.locator('#answer').inputValue(),data.expected)}
    const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,elements:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>({tag:e.tagName,id:e.id,width:e.getBoundingClientRect().width,right:e.getBoundingClientRect().right,text:e.textContent.slice(0,100)}))}));
    if(overflow.scroll>overflow.width)await page.screenshot({path:'/tmp/jafla-v3-overflow-'+id+'-'+topic+'-'+width+'.png',fullPage:true});
    assert.ok(overflow.scroll<=overflow.width,'no page overflow '+id+topic+' '+width+' '+JSON.stringify(overflow));checks++;
   }
   await page.locator('#transfer').click();assert.ok(!await page.locator('#hint').isVisible());assert.equal(await page.locator('#answer').inputValue(),'');
   if(width===390){await page.locator('#topic').selectOption('0');await page.screenshot({path:'/tmp/jafla-v3-'+id+'.png',fullPage:true})}
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS',checks,'topic/viewport combinations and input, solution, diagnosis, reset checks');
}finally{await browser.close()}
