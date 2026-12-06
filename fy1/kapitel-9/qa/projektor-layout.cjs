'use strict';
/* Targeted regression for the already identified projection layout defects. */
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const cases=[
 ['elektromagnetisk-stralning',6,null,['#em-lambda','.em-wave-model svg']],
 ['karnreaktioner',4,null,['.beta-actions','.beta-model svg']],
 ['aktivitet-och-halveringstid',2,null,['#dice-roll','#dice-tiles','#dice-graph']],
 ['stralning-moter-materia',8,null,['#att-x','.att-beam','.att-graph']],
 ['straldoser',7,'iframe.dose-animation',['#dose','#rad','#organ','.diagram','#dose-scales .bar']],
 ['fusion-och-fission',4,'iframe.embedded-demo',['#setting','#scene','#reaction-stage','#reaction-scene']],
 ['fusion-och-fission',7,'iframe.embedded-demo',['#setting','#scene','#reaction-stage','#reaction-scene']],
 ['medicinska-metoder',8,'iframe.dose-demo',['#cases','#methods','.figure svg']],
 ['medicinska-metoder',9,'iframe.medical-demo',['#modes','#svg']]
];
(async()=>{
 const browser=await chromium.launch();
 const out='fy1-qa-screenshots/kapitel-9-projektor';
 await fs.mkdir(out,{recursive:true});
 const failures=[];
 try{
 for(const vp of [{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}]){
  const page=await browser.newPage({viewport:vp,reducedMotion:'reduce'});
  for(const [slug,slide,iframe,selectors] of cases){
   await page.goto('http://127.0.0.1:8123/fy1/kapitel-9/'+slug+'/',{waitUntil:'domcontentloaded'});
   await page.locator('#jump').selectOption(String(slide-1));
   const active=page.locator('.slide.active');
   const model=iframe?active.frameLocator(iframe):active;
   for(const selector of selectors){
    for(const node of await model.locator(selector).all()){
     if(!await node.isVisible()){failures.push(slug+' '+slide+' '+vp.width+' '+selector+' not visible');continue;}
    }
    await model.locator(selector).first().waitFor({state:'visible',timeout:10000});
   }
   await page.evaluate(()=>window.scrollTo(0,0));
   for(const selector of selectors){
    const nodes=await model.locator(selector).all();
    assert.ok(nodes.length,slug+' missing '+selector);
    for(const node of nodes){
     const b=await node.boundingBox();
     if(!b||b.width<=0||b.height<=0||b.x< -2||b.x+b.width>vp.width+2||vp.width>=1180&&(b.y<0||b.y+b.height>vp.height+2)){
      failures.push(slug+' bild '+slide+' '+vp.width+'×'+vp.height+' '+selector+' '+JSON.stringify(b));
     }
    }
   }
   await page.screenshot({path:path.join(out,vp.width+'-'+slug+'-'+slide+'.png'),fullPage:vp.width<1180});
  }
  await page.close();
 }
 }finally{await browser.close()}
 assert.deepEqual(failures,[],'Central models must fit the projection viewport');
 console.log('FY1 chapter 9 targeted projection layout PASS');
})().catch(err=>{console.error(err);process.exitCode=1;});
