'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
const out='fy2-v6-v8-sol-qa';fs.mkdirSync(out,{recursive:true});
(async()=>{
const browser=await chromium.launch();
try{
for(const [w,h] of [[320,720],[390,844],[1024,768],[1366,768],[1920,1080]]){
 for(const [slug,count] of [['cd-laboration',7],['brytningslagen',12],['raknestuga-v7-v8',5],['andra-chansen-em-vagor',5]]){
 const p=await browser.newPage({viewport:{width:w,height:h}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const url='http://127.0.0.1:8123/fy2/kapitel-4/'+slug+'/';await p.goto(url);
 assert.equal(await p.locator('.slide').count(),count);
 const bounds=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),slug+' '+w+' horizontal overflow');
 const jafla=p.locator('#j15-open');await jafla.waitFor();await assert.doesNotReject(()=>p.waitForFunction(()=>!document.querySelector('#j15-open').disabled,{},{timeout:20000}));
 for(let i=0;i<count;i++){
 const s=p.locator('.slide.active');assert.equal(await s.count(),1);await bounds();
 await p.screenshot({path:out+'/'+slug+'-'+w+'-'+(i+1)+'.png',fullPage:true});
 for(const d of await s.locator('details:visible').all()){
 const summary=d.locator(':scope > summary');if(!await summary.isVisible())continue;await summary.click();await bounds();assert.ok(await d.evaluate(x=>x.open));await summary.click();
 }
 for(const b of await s.locator('button.show:visible').all()){await b.click();await bounds();await b.click();}
 if(slug==='brytningslagen'&&i===8){
 const model=s.locator('.model'),range=model.locator('input[type=range]');
 await range.fill('30');await model.locator('.model-answer').click();assert.match(await model.locator('.model-result').innerText(),/19,47/);await model.locator('.reverse').check();assert.match(await model.locator('.model-result').innerText(),/48,59/);await model.locator('.critical').check();assert.equal(await model.getAttribute('data-state'),'granslage');await range.fill('45');assert.equal(await model.getAttribute('data-state'),'totalreflektion');await model.locator('.model-reset').click();assert.equal(await range.inputValue(),'35');await bounds();
 }
 if(i+1<count)await p.locator('#next').click();
 }
 await jafla.click();await p.locator('[data-jafla-source-dialog]').waitFor({state:'visible'});await p.locator('[data-jafla-source-frame]').waitFor();await p.screenshot({path:out+'/'+slug+'-'+w+'-jafla.png',fullPage:true});
 if(slug==='andra-chansen-em-vagor'){await p.goto(url+'#fortsattning');assert.equal(await p.locator('[data-pass-heading]').innerText(),'Visa själv');await p.goto(url+'?pass=1');assert.equal(await p.locator('[data-pass-heading]').innerText(),'Hitta och rätta');await p.goBack();assert.equal(await p.locator('[data-pass-heading]').innerText(),'Visa själv');}
 assert.deepEqual(errors,[],slug);await p.close();
 }
 const p=await browser.newPage({viewport:{width:w,height:h}});await p.goto('http://127.0.0.1:8123/fy2/planering/#v2027-7');const topics=p.locator('#v2027-7 .assessment-topic');assert.equal(await topics.count(),10);
 for(const t of await topics.all()){await t.locator('summary').click();assert.ok(await t.evaluate(x=>x.open));assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3));await p.screenshot({path:out+'/review-'+w+'-'+await topics.evaluateAll((es)=>es.findIndex(x=>x.open))+'.png',fullPage:true});}
 await p.close();console.log('PASS',w,h);
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
