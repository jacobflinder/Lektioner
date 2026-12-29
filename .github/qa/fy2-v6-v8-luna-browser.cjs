'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
const out='fy2-v6-v8-luna-qa';fs.mkdirSync(out,{recursive:true});
const base='http://127.0.0.1:8123/fy2/kapitel-4/';
const lessons=[['cd-laboration',7],['brytningslagen',12],['raknestuga-v7-v8',5],['andra-chansen-em-vagor',5]];
async function stable(p){await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
async function bounds(p,tag){assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),tag+' horizontal overflow')}
(async()=>{
const browser=await chromium.launch();
try{
for(const [width,height,touch] of [[320,720,true],[390,844,true],[1366,768,false]]){
const context=await browser.newContext({viewport:{width,height},hasTouch:touch});
for(const [slug,count] of lessons){
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const url=base+slug+'/';await p.goto(url);
 const open=p.locator('#j15-open'),dialog=p.locator('[data-jafla-source-dialog]'),frame=p.frameLocator('[data-jafla-source-frame]');
 await p.waitForFunction(()=>{const b=document.querySelector('#j15-open');return b&&!b.disabled},null,{timeout:30000});
 await p.locator('#next').focus();await p.keyboard.press('ArrowRight');
 assert.equal(await p.locator('#count').innerText(),'2 / '+count);
 await p.keyboard.press('ArrowLeft');assert.equal(await p.locator('#count').innerText(),'1 / '+count);
 if(slug==='cd-laboration'){
  const cdp=await context.newCDPSession(p);await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1.25});
  await bounds(p,'zoom');await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1});await cdp.detach();
  if(await p.evaluate(()=>document.fullscreenEnabled)){
   await p.evaluate(()=>{const b=document.createElement('button');b.id='qa-fullscreen';b.textContent='Fullscreen';b.onclick=()=>document.documentElement.requestFullscreen();document.body.append(b)});
   await p.locator('#qa-fullscreen').click();await p.waitForFunction(()=>!!document.fullscreenElement);
   await p.evaluate(()=>document.exitFullscreen());await p.locator('#qa-fullscreen').evaluate(e=>e.remove());
  }
 }
 const focus=async action=>{await p.locator('#pf-handle').click();await p.locator('#'+action).click();await p.locator('#pf-close').click();await stable(p)};
 await focus('pf-toggle');assert.equal(await p.locator('html').getAttribute('data-pf-enabled'),'true');
 await focus('pf-all');await focus('pf-none');await focus('pf-toggle');
 for(let i=0;i<count;i++){
  const slide=p.locator('.slide.active');assert.equal(await p.locator('#count').innerText(),(i+1)+' / '+count);
  await bounds(p,slug+' '+i);
  // Open each disclosure, including nested figures, and inspect its layout.
  for(const d of await slide.locator('details').all()){
   const summary=d.locator(':scope > summary');if(!await summary.isVisible())continue;
   await summary.click();await stable(p);await bounds(p,slug+' detail');
   if(width===390)await p.screenshot({path:out+'/'+slug+'-'+width+'-'+(i+1)+'-detail-'+(await d.evaluate(e=>[...document.querySelectorAll('.slide.active details')].indexOf(e)))+'.png',fullPage:true});
   // Open nested disclosures before closing the parent.
   for(const nested of await d.locator('details').all()){
    const n=nested.locator(':scope > summary');if(await n.isVisible()){await n.click();await bounds(p,slug+' nested');await n.click()}
   }
   await summary.click();
  }
  for(const b of await slide.locator('button.show:visible').all()){await b.click();await bounds(p,slug+' reveal');await b.click()}
  if(slug==='brytningslagen'&&i===8){
   const range=slide.locator('input[type=range]');await range.focus();const before=Number(await range.inputValue());
   await p.keyboard.press('ArrowRight');assert.equal(Number(await range.inputValue()),before+1);
   assert.equal(await p.locator('#count').innerText(),'9 / '+count);
  }
  const buttonBox=await open.boundingBox(),imageBox=await open.locator('img').boundingBox();
  assert.ok(buttonBox&&imageBox&&imageBox.x>=buttonBox.x-1&&imageBox.x+imageBox.width<=buttonBox.x+buttonBox.width+1,slug+' avatar inside button');
  await open.click();await dialog.waitFor({state:'visible'});
  await frame.locator('#context').filter({hasText:new RegExp('Bild '+(i+1)+' ·')}).waitFor({timeout:15000});
  if(i===0){
   for(const [mode,label] of [['summary','Det viktigaste här'],['prior','Det här behöver du kunna'],['example','Ett enklare exempel'],['practice','Din egen uppgift'],['test','Pröva utan hjälp'],['challenge','Gå ett steg längre']]){
    const b=frame.locator('[data-mode='+mode+']');
    if(!await b.isEnabled()){assert.ok(await frame.locator('#guard').isVisible());continue}
    await b.click();await frame.locator('#message h2').filter({hasText:label}).waitFor();
    assert.equal(await b.getAttribute('aria-pressed'),'true');
   }
   const question=frame.locator('#slide-questions button').first();
   if(await question.count()&&await question.isEnabled()){
    await question.click();await frame.locator('#message .jafla-source-explanation').waitFor();
   }
   const test=frame.locator('[data-mode=test]');
   if(await test.isEnabled()){
    await test.click();
    const attempt=frame.locator('#practice-host .practice-view:visible textarea');
    if(await attempt.count()){
     const next=frame.locator('#practice-host .practice-view:visible button').first();
     assert.equal(await next.isEnabled(),false);await attempt.fill('Jag ritar och väljer samband.');
     assert.equal(await next.isEnabled(),true);await next.click();
    }
   }
  }
  const explain=frame.locator('[data-mode=explain]');
  if(await explain.isEnabled()){
   await explain.click();await frame.locator('#message h2').filter({hasText:'Förklaring till bilden'}).waitFor();
   assert.match(await frame.locator('header img').getAttribute('src'),/pose-1/);
   if(slug==='cd-laboration'&&i===2){
    await frame.locator('#source-figure img').first().waitFor({state:'visible',timeout:15000});
    const zoom=frame.locator('#source-figure button').first();await zoom.click();await zoom.click();
    await p.screenshot({path:out+'/'+slug+'-'+width+'-jafla-figure.png',fullPage:true});
   }
   await frame.locator('[data-mode=difficult]').click();
   const attempt=frame.locator('#message textarea');await attempt.fill('Jag markerar det som är känt i figuren.');
   await frame.locator('#message button').filter({hasText:'Visa första steget'}).click();
   assert.ok(await frame.locator('#message .stages').innerText());
  }else{
   assert.equal(await frame.locator('#guard').isVisible(),true,'protected context must remain guarded');
  }
  await frame.locator('#close').click();await dialog.waitFor({state:'hidden'});
  if(i<count-1){await p.locator('#next').click();await stable(p)}
 }
 // Test actual free-question lookup and return, without sending data externally.
 await p.locator('#prev').click();await open.click();
 await frame.locator('#context').filter({hasText:'Bild '+(count-1)+' ·'}).waitFor();
 const input=frame.locator('#jafla-free-question');await input.fill('Förklara vad normalen betyder');
 await frame.locator('.jafla-query-controls button').click();
 await frame.locator('.jafla-query-results').evaluate(e=>e.textContent);
 assert.ok((await frame.locator('.jafla-query-results').innerText()).trim(),'free question gives feedback');
 await frame.locator('#close').click();
 if(slug==='andra-chansen-em-vagor'){
  await p.goto(url+'?pass=1');assert.equal(await p.locator('[data-pass-heading]').innerText(),'Hitta och rätta');
  await p.locator('#j15-open').waitFor();await p.waitForFunction(()=>!document.querySelector('#j15-open').disabled);
  await p.goto(url+'#fortsattning');assert.equal(await p.locator('[data-pass-heading]').innerText(),'Visa själv');
  await p.waitForFunction(()=>!document.querySelector('#j15-open').disabled);
  await p.reload();assert.equal(await p.locator('[data-pass-heading]').innerText(),'Visa själv');
  await p.goto(url+'?pass=1#fortsattning');assert.equal(await p.locator('[data-pass-heading]').innerText(),'Hitta och rätta');
  await p.goBack();assert.equal(await p.locator('[data-pass-heading]').innerText(),'Visa själv');
 }
 assert.deepEqual(errors,[],slug);await p.close();console.log('PASS',slug,width);
}
await context.close();
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
