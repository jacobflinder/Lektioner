'use strict';
// Kör från reporoten med webbserver på 8123. BROWSER=webkit för WebKit.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const origin=process.env.FY_ORIGIN||'http://127.0.0.1:8123';
const engine=require('playwright')[process.env.BROWSER||'chromium'];
const map=require('../../jafla/vecka4/support-map.json');
const read=f=>fs.readFileSync(f,'utf8');
const models=JSON.parse(read('jafla/vecka4/support.js').split('const J15Slides=').at(-1).trim().replace(/;$/,''));
const errors=[];
async function run(){
 const browser=await engine.launch();
 try{
  for(const width of [390,768,1280,1920]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:960}});
   page.setDefaultTimeout(13000);
   page.on('pageerror',e=>errors.push(String(e)));
   const fits=async label=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),label+' '+width);
   for(const [id,index,term,question] of [['fusion',7,'Massdefekt','Vad är massdefekt?'],['medical',6,'Kollimator','Vad är en gammakamera?']]){
    const rows=map[id],slug=rows[0].sourcePath;
    assert.deepEqual(rows.map(({sourcePath,...r})=>r),models[id]);
    let data;
    vm.runInNewContext(read(slug+'lektion.js'),{document:{getElementById:()=>({set textContent(v){data=JSON.parse(v)}})}});
    assert.deepEqual(data.pages.map(p=>p.title),rows.map(r=>r.title));
    await page.goto(origin+'/'+slug);
    const jump=page.locator('#jump'),active=page.locator('.slide.active');
    await page.locator('#j15-open:enabled').waitFor();
    for(let i=0;i<rows.length;i++){
     await jump.selectOption(String(i));await fits(id+' '+i);
     if(id==='fusion'&&i===7){
      assert.equal(await active.locator('[data-given] math:visible').count(),3);
      assert.equal(await active.locator('.step:visible').count(),0);
     }
     if(id==='medical'&&i===0)assert(await active.locator('[data-hand] svg').isVisible());
     if(i===rows.length-2){
      assert.equal(await active.locator('.bookrow:visible').count(),0);
      await active.locator('summary').first().click();
      assert.equal(await active.locator('.bookrow:visible').count(),id==='medical'?11:14);
     }
     for(const d of await active.locator('[data-retry], [data-retry] details').all()){
      const summary=d.locator(':scope > summary');if(!await summary.isVisible())continue;
      assert.equal(await d.getAttribute('open'),null);await summary.click();await fits('ledtråd');
     }
    }
    if(id==="medical"){await jump.selectOption("6");assert.equal(await active.locator("svg text").count(),5);if(process.env.FY_SHOTS)await active.locator("svg").screenshot({path:process.env.FY_SHOTS+"/gamma"+width+".png"})}
    await jump.selectOption(String(index));await page.locator('#j15-open').click();
    const panel=page.frameLocator('#j15-dialog>iframe');
    const context=i=>panel.locator('#context').filter({hasText:'Bild '+(i+1)+' ·'}).waitFor();
    await context(index);
    const mode=k=>panel.locator('[data-mode="'+k+'"]'),msg=panel.locator('#message');
    await mode('difficult').click();
    const next=msg.locator('button').last();assert(await next.isDisabled());
    await msg.locator('textarea').fill('Jag börjar med figuren.');
    for(const step of rows[index].support.stages){await next.click();assert((await msg.innerText()).includes(step.text||step))}
    assert(await next.isDisabled());
    if(id==='fusion'){
     assert.equal(rows[index].support.stages.length,6);
     assert.equal(await msg.locator('.stages math').count(),10);
     assert((await msg.locator('.stages').innerText()).includes('3,27'));
     assert(await msg.locator('.stages math').evaluateAll(ms=>ms.every(m=>m.getBoundingClientRect().right<=innerWidth+1)));
     if(process.env.FY_SHOTS)await msg.screenshot({path:process.env.FY_SHOTS+'/steg'+width+'.png'});
    }else{
     await msg.locator('#source-figure img').first().waitFor();
     assert.match(await msg.locator('#source-figure img').first().getAttribute('alt'),/kollimatorns kanal/);
    }
    await mode('challenge').click();assert(!(await msg.innerText()).includes(rows[index].support.answer));
    await msg.locator('summary').click();assert((await msg.innerText()).includes(rows[index].support.answer));
    const input=panel.locator('#jafla-free-question');
    for(let i=1;i<=term.length;i++){await input.fill(term.slice(0,i));assert(await panel.locator('[role=option]').filter({hasText:term}).first().isVisible(),term.slice(0,i))}
    await panel.locator('[role=option]').filter({hasText:term}).first().click();
    assert((await panel.locator('.jafla-query-results').innerText()).includes(rows[index].concepts.find(c=>c.term===term).definition));
    await panel.getByText('Visa i lektionen',{exact:true}).click();
    await input.fill(question);await input.press('Enter');
    await panel.locator('.jafla-query-results').filter({hasText:'bild '+(index+1)}).waitFor();
    await mode('practice').click();await panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe').locator('#prompt').waitFor();
    await jump.selectOption(String(rows.length-1));await context(rows.length-1);
    assert(await mode('challenge').isDisabled());assert(await mode('practice').isDisabled());
    assert.equal(await panel.locator('#practice-host iframe:visible').count(),0);
    console.log('PASS',id,width);
   }
   await page.goto(origin+'/fy1/planering/#v2027-5');
   const rep=page.locator('[data-date="2027-02-03"] .rep9');
   assert.equal(await page.locator('[data-date="2027-02-01"] a').count(),0);
   assert.equal(await rep.locator('details[open]').count(),0);
   for(const summary of await rep.locator('summary').all()){await summary.click();await fits('v5')}
   for(const link of await rep.locator('a').all())assert.equal((await page.request.get(await link.evaluate(a=>a.href))).status(),200);
   if(process.env.FY_SHOTS)await rep.screenshot({path:process.env.FY_SHOTS+'/rep'+width+'.png'});
   await page.close();console.log('PASS v5',width);
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
