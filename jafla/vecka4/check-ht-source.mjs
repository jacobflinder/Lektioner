import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium,webkit} from 'playwright';

const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
const engine=process.env.ENGINE==='webkit'?webkit:chromium;
const manifest=JSON.parse(fs.readFileSync(new URL('./live-source-versions.json',import.meta.url)));
const routes=Object.entries(manifest).filter(([id])=>id.startsWith('live-ht-')).map(([id,files])=>{
 const index=files.find(file=>file.path.endsWith('/index.html'))?.path;
 assert.ok(index,'Missing HT entry page for '+id);
 return {id,path:index.replace(/\/index\.html$/u,'')};
}).sort((a,b)=>a.path.localeCompare(b.path));
assert.equal(routes.length,94,'Every newly connected HT route must get a browser check');

const browser=await engine.launch();
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];
page.on('pageerror',error=>errors.push(error.stack||String(error)));
const browserManifest=Object.fromEntries(routes.map(({id})=>[id,manifest[id].filter(file=>file.path.endsWith('/index.html'))]));
await page.route('**/jafla/vecka4/live-source-versions.json',route=>route.fulfill({contentType:'application/json',body:JSON.stringify(browserManifest)}));
let checks=0;
try{
 for(const width of [390,1280]){
  await page.setViewportSize({width,height:width===390?844:800});
  for(const route of routes){
   await page.goto(origin+'/'+route.path+'/',{waitUntil:'domcontentloaded'});
   console.log('HT source route',width,route.path);
   // Fy2 chapter 2 uses its own verified Jafla launcher and panel.
   if(await page.locator('script[data-jafla-kapitel-2]').count()){
    const launcher=page.locator('#j15-open');
    await launcher.waitFor({state:'visible',timeout:30000});
    try{
     await page.waitForFunction(()=>{const b=document.querySelector('#j15-open'),s=document.querySelector('#j15-source-status');return b&&(!b.disabled||s&&!s.classList.contains('j15-checking'))},null,{timeout:90000});
    }catch(error){console.error('Chapter 2 Jafla verification timeout',route.path);throw error}
    assert.equal(await launcher.isDisabled(),false,'Chapter 2 Jafla verification failed for '+route.path);
    assert.equal(await page.locator('#j15-source-status').count(),0,'Chapter 2 source status should clear after verification');
    await launcher.click();
    await page.locator('#j15-dialog:not([hidden]) iframe').waitFor({state:'visible'});
    const panel=page.frameLocator('#j15-dialog>iframe');
    await panel.locator('#context').filter({hasText:/Bild 1 ·/}).waitFor({state:'visible'});
    const explain=panel.locator('[data-mode="explain"]');
    assert.equal(await explain.isEnabled(),true,'Chapter 2 explanation should be available on the first image');
    await explain.click();
    await panel.locator('#message h2').filter({hasText:'Förklaring till bilden'}).waitFor({state:'visible'});
    assert.ok((await panel.locator('#message').textContent()).trim().length>30,'Chapter 2 explanation should contain teaching content');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Chapter 2 Jafla should fit viewport width '+width);
    await panel.locator('#close').click();
    await page.waitForFunction(()=>document.querySelector('#j15-open')?.getAttribute('aria-expanded')==='false');
    checks++;
    continue;
   }
   const localLauncher=page.locator('#jafla-launch');
   if(await localLauncher.count()){
    await localLauncher.waitFor({state:'visible',timeout:30000});
    assert.equal(await localLauncher.isDisabled(),false,'Local Jafla launcher stayed disabled for '+route.path);
    await localLauncher.click();
    await page.locator('#jafla-drawer:not([hidden]) iframe').waitFor({state:'visible',timeout:30000});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Local Jafla should fit viewport width '+width+' on '+route.path);
    checks++;
    continue;
   }
   try{await page.waitForFunction(()=>{const button=document.querySelector('button[data-jafla-source-help]'),status=document.querySelector('[data-jafla-source-status]');return button&&(!button.disabled&&!status||status&&!status.classList.contains('j15-checking'))},null,{timeout:90000})}catch(error){console.error('HT source verification timeout',JSON.stringify({width,path:route.path,url:page.url(),buttons:await page.locator('button[data-jafla-source-help]').count(),statuses:await page.locator('[data-jafla-source-status]').allTextContents(),errors}));throw error}
   const sourceState=await page.evaluate(()=>{const button=document.querySelector('button[data-jafla-source-help]'),status=document.querySelector('[data-jafla-source-status]');return {disabled:button?.disabled??null,status:status?.textContent?.trim()||null}});
   assert.equal(sourceState.status,null,'Jafla source verification failed for '+route.path+': '+sourceState.status);
   assert.equal(sourceState.disabled,false,'Jafla source help stayed disabled for '+route.path);
   assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('[id^="j15-"]')].map(e=>e.id).filter((id,i,all)=>all.indexOf(id)!==i)),[],'Jafla buttons and dialogs have unique DOM ids');
   if(await page.locator('script[data-start-bridge-ht]').count()){
    const start=page.locator('.lesson-start-bridge:visible, .slide:not([hidden]) [data-start-question]:visible').first();
    try{await start.waitFor({state:'visible',timeout:30000})}catch(error){
     console.error('HT start question missing',JSON.stringify({path:route.path,readyState:await page.evaluate(()=>document.readyState),startQuestions:await page.locator('[data-start-question]').count()}));
     throw error;
    }
    const bridge=page.locator('.lesson-start-bridge:visible').first();
    if(await bridge.count()){
     assert.ok((await bridge.textContent()).includes('Visa återblicken från'),'Missing previous-lesson recall for '+route.path);
     assert.equal(await bridge.locator('details').evaluate(element=>element.open),false,'Recall should stay closed until requested');
    }else{
     const existing=page.locator('.slide:not([hidden]) [data-start-question]:visible').first();
     const details=existing.locator('details').first();
     if(await details.count()){
      assert.match(await details.locator('summary').textContent(),/Visa (återblick|startfrågans återkoppling)/u,'Missing recall label for '+route.path);
      assert.equal(await details.evaluate(element=>element.open),false,'Recall should stay closed until requested');
      await details.locator('summary').click();
      assert.equal(await details.evaluate(element=>element.open),true,'Recall should open on request');
      await details.locator('summary').click();
     }else{
      const recall=existing.locator('[data-start-recall]').first();
      const toggle=existing.locator('button[aria-controls]').first();
      assert.ok(await recall.count()&&await toggle.count(),'Missing clickable previous-lesson recall for '+route.path);
      assert.equal(await toggle.getAttribute('aria-controls'),await recall.getAttribute('id'),'Recall button should control the recall');
      assert.equal(await toggle.getAttribute('aria-expanded'),'false','Recall should stay closed until requested');
      await toggle.click();
      await recall.waitFor({state:'visible'});
      await toggle.click();
      await recall.waitFor({state:'hidden'});
     }
    }
   }
   await page.locator('button[data-jafla-source-help]').click();
   const panel=page.frameLocator('[data-jafla-source-dialog]>iframe');
   await panel.locator('#slide-questions button').first().waitFor({state:'visible'});
   const context=await panel.locator('#context').textContent();
   assert.match(context,/Bild 1 ·/,'Jafla context did not follow the first lesson image for '+route.path);
   const activeMath=await page.evaluate(()=>{
    const slide=document.querySelector('.slide.active')||Array.from(document.querySelectorAll('.slide')).find(el=>!el.hidden&&getComputedStyle(el).display!=='none');
    if(!slide)return false;
    const scopes=[slide];for(const frame of slide.querySelectorAll('iframe'))try{if(frame.contentDocument?.body)scopes.push(frame.contentDocument.body)}catch{}
    return scopes.some(scope=>Array.from(scope.querySelectorAll('math')).some(node=>{
     const box=node.getBoundingClientRect(),style=getComputedStyle(node);
     return box.width>0&&box.height>0&&style.display!=='none'&&style.visibility!=='hidden'&&!node.closest('[hidden],[aria-hidden="true"],details:not([open]),.answer,.solution,.teacher-notes,.teacher-only,[data-jafla-protected]');
    }));
   });
   const fixed=panel.locator('#slide-questions button').first();
   await fixed.click();
   const explanation=panel.locator('.jafla-source-explanation');
   await explanation.waitFor({state:'visible'});
   const attempt=explanation.locator('textarea').first();
   const reveal=explanation.locator('button[type="button"]');
   assert.ok(await attempt.isVisible(),'The learner needs an attempt field for '+route.path);
   assert.equal(await reveal.isDisabled(),true,'Steps must wait for an attempt on '+route.path);
   await attempt.fill('Jag markerar det som är givet och väljer ett samband.');
   assert.equal(await reveal.isDisabled(),false,'A written attempt should unlock step one on '+route.path);
   let shown=0;
   for(let i=0;i<8;i++){
    let disabled;
    try{disabled=await reveal.isDisabled({timeout:5000})}catch(error){
     console.error('HT staged-help diagnostic',JSON.stringify({route:route.path,width,context:await panel.locator('#context').textContent().catch(()=>null),questionButtons:await panel.locator('#slide-questions button').allTextContents().catch(()=>[]),message:await panel.locator('#message').textContent().then(text=>text?.slice(0,600)).catch(()=>null),messageButtons:await panel.locator('#message button').allTextContents().catch(()=>[]),revealCount:await reveal.count().catch(()=>null)}));
     throw error;
    }
    if(disabled)break;
    await reveal.click();shown++;
    assert.equal(await explanation.locator('.stages p').count(),shown,'One explanation step should appear at a time for '+route.path);
   }
   assert.ok(shown>=4,'At least four explanation stages should be available for '+route.path);
   assert.equal(await reveal.isDisabled(),true,'Every explanation stage should stop after the final step for '+route.path);
   if(activeMath)assert.ok(await explanation.locator('.stages .math-lines math').count()>0,'Visible lesson MathML should appear in staged help for '+route.path);
   const figure=panel.locator('#source-figure img').first();
   await figure.waitFor({state:'visible'});
   assert.ok(await figure.evaluate(async image=>{if(typeof image.decode==='function')await image.decode();return image.complete&&image.naturalWidth>0}),'The current lesson figure should render for '+route.path);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Jafla should fit viewport width '+width+' on '+route.path);
   checks++;
  }
 }
 assert.deepEqual(errors,[]);
 console.log('PASS',checks,'HT live-source browser checks across 94 lesson routes at 390 px and 1280 px; staged help, MathML, source figures and start recalls verified where present.');
}finally{await browser.close()}
