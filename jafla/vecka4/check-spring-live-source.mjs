import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
const engine=process.env.ENGINE==='webkit'?webkit:chromium;
const paths=["fy1/kapitel-2/si-systemet/","fy1/kapitel-2/densitet/","fy1/kapitel-2/matnoggrannhet/","fy1/kapitel-2/storheter-och-enheter/","fy1/kapitel-3/hastighet/","fy1/kapitel-3/s-t-graf/","fy1/kapitel-3/acceleration/","fy1/kapitel-3/v-t-och-a-t-grafer/","fy1/kapitel-3/hastigheten-for-en-vagn/","fy1/kapitel-3/konstant-acceleration/","fy1/kapitel-4/newtons-forsta-lag/","fy1/kapitel-4/newtons-andra-lag/","fy1/kapitel-4/olika-krafter/","fy1/kapitel-4/vagn-och-vikt/","fy1/kapitel-4/extra-ovning-newtons-lagar/","fy1/kapitel-4/tyngdkraft-och-normalkraft/","fy1/kapitel-4/phet-newtons-andra-lag/","fy1/kapitel-4/hookes-lag-och-gravitationslagen/","fy1/kapitel-4/friktion/","fy1/kapitel-4/lutande-plan/","fy1/kapitel-4/kraftmoment-och-tyngdpunkt/","fy1/kapitel-4/extra-ovning-kraftkapitlet/","fy1/kapitel-5/arbete-och-energi/","fy1/kapitel-5/bokarbete-arbete-och-energi/","fy1/kapitel-5/lage-och-rorelseenergi/","fy1/kapitel-5/effekt-och-verkningsgrad/","fy1/kapitel-5/extra-ovning-energi/","fy1/kapitel-5/extra-vagnens-energi/","fy1/kapitel-5/extra-vinschens-effekt/","ma4/kapitel-1/forskjutna-kurvor/","ma4/kapitel-1/summan-av-sinus-och-cosinus/","ma4/kapitel-1/tangensfunktioner/","ma4/kapitel-1/radianer-och-trigonometriska-ekvationer/","ma4/kapitel-1/trigonometriska-modeller/","ma4/kapitel-2/deriveringsregler-repetition/","ma4/kapitel-2/derivatan-av-sinus-och-cosinus/","ma4/kapitel-2/kedjeregeln/","ma4/kapitel-2/produktregeln/","ma4/kapitel-2/kvotregeln/","ma4/kapitel-2/derivatan-av-exponential-och-logaritmfunktioner/","ma5/kapitel-2/bevis/induktion/exempel/","ma5/kapitel-3/repetition/","ma5/kapitel-3/implicit-derivering/","ma5/kapitel-3/partiell-integration/","ma5/kapitel-3/substitution/","ma5/kapitel-4/primitiva-funktioner/","ma5/kapitel-4/verifiering/","ma5/kapitel-4/homogena-forsta-ordningen/","ma5/kapitel-4/inhomogena-forsta-ordningen/","ma5/kapitel-4/homogena-andra-ordningen/","ma5/kapitel-4/inhomogena-andra-ordningen/","fy2/kapitel-4/rontgen/","fy2/kapitel-4/partiklars-vagegenskaper/","fy2/kapitel-4/atomens-elektronstruktur/","fy2/kapitel-4/kvanttal-pauliprincipen/","fy2/kapitel-5/grupparbete/"];
const custom='fy1/kapitel-4/newtons-andra-lag/';
const browser=await engine.launch();
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',error=>errors.push(error.stack||error.message));
try{
 for(const path of paths){
  await page.goto(origin+'/'+path,{waitUntil:'domcontentloaded'});
  const start=page.locator('.lesson-start-bridge:visible, .slide:not([hidden]) [data-start-question]:visible').first();
  await start.waitFor({state:'visible',timeout:12000});
  assert.match(await start.textContent(),/Startfråga/u,'Missing start question '+path);
  const recall=start.locator('details').first();
  assert.ok(await recall.count(),'Missing clickable recall '+path);
  assert.equal(await recall.evaluate(element=>element.open),false,'Recall should start closed '+path);
  assert.match(await recall.locator('summary').textContent(),/Visa återblick/u,'Recall label missing '+path);
  const customPanel=path===custom;
  const pilot=path==='fy1/kapitel-2/si-systemet/'||path==='fy1/kapitel-2/densitet/';
  const button=customPanel?page.locator('#jafla-launch'):pilot?page.locator('#jf-start-guide'):page.locator('button[data-jafla-source-help]');
  await button.waitFor({state:'visible',timeout:12000});
  if(!customPanel)await page.waitForFunction(()=>{const b=document.querySelector('button[data-jafla-source-help]');return b&&!b.disabled&&!document.querySelector('[data-jafla-source-status]')},null,{timeout:12000});
  for(const width of [390,768,1280,1920]){
   await page.setViewportSize({width,height:width===1920?1080:900});
   const rects=await page.evaluate(()=>{const card=[...document.querySelectorAll('.lesson-start-bridge, .slide [data-start-question]')].find(e=>e.getClientRects().length&&!e.closest('[hidden]')),button=document.querySelector('#jf-start-guide')||document.querySelector('button[data-jafla-source-help],#jafla-launch');const rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{left:r.left,right:r.right,width:r.width}};return{viewport:innerWidth,card:rect(card),button:rect(button)}});
   assert.ok(rects.card&&rects.card.left>=-2&&rects.card.right<=width+2,'Start question clips '+path+' at '+width+'px '+JSON.stringify(rects));
   assert.ok(rects.button&&rects.button.left>=-2&&rects.button.right<=width+2,'Jafla button clips '+path+' at '+width+'px '+JSON.stringify(rects));
  }
  if(!customPanel){
   await page.setViewportSize({width:390,height:844});
   await button.click();
   if(pilot){assert.equal(await page.locator('header button[data-jafla-source-help]:visible').count(),0);await page.locator('#fy1-kursstart-jafla').getByText('Fler val',{exact:true}).click();await page.locator('#fy1-kursstart-jafla').getByRole('button',{name:'Fler frågor till bilden'}).click();}
   const panel=page.frameLocator('[data-jafla-source-dialog]>iframe');
   const avatar=panel.locator('header img');
   await avatar.waitFor({state:'visible',timeout:10000});
   assert.match(await avatar.getAttribute('src'),/pose-0\.jpg$/u,'Jafla avatar initial state '+path);
   assert.ok(await avatar.evaluate(async img=>{if(typeof img.decode==='function')await img.decode();return img.complete&&img.naturalWidth>0}),'Jafla avatar image loads '+path);

   const questions=panel.locator('#slide-questions button');
   await questions.first().waitFor({state:'visible',timeout:8000});
   await questions.first().click();
   const explanation=panel.locator('.jafla-source-explanation');
   await explanation.waitFor({state:'visible',timeout:6000});
   const attempt=explanation.locator('textarea').first(),reveal=explanation.getByRole('button',{name:'Visa första steget'});
   await attempt.waitFor({state:'visible'});
   assert.equal(await reveal.isDisabled(),true,'Jafla must wait for an attempt '+path);
   await attempt.fill('Jag markerar det som är givet och väljer ett samband.');
   assert.equal(await reveal.isDisabled(),false,'A student attempt should unlock step one '+path);
   assert.ok((await avatar.getAttribute('src')).endsWith('pose-5.jpg'),'Jafla encourages a learner attempt '+path);
   await reveal.click();
   assert.equal(await explanation.locator('.stages p').count(),1,'Jafla reveals one calculation step at a time '+path);
   await panel.locator('header img[src$="pose-3.jpg"],header img[src$="pose-4.jpg"],header img[src$="pose-6.jpg"]').waitFor({state:'visible',timeout:5000});
   const successPose=await avatar.getAttribute('src');
   assert.ok(['pose-3.jpg','pose-4.jpg','pose-6.jpg'].some(pose=>successPose.endsWith(pose)),'Jafla celebrates a revealed reasoning step '+path);
   const figure=panel.locator('#source-figure img').first();
   await figure.waitFor({state:'visible',timeout:8000});
   assert.ok(await figure.evaluate(img=>img.complete&&img.naturalWidth>0),'Current lesson figure renders inside Jafla '+path);
  }
  console.log('PASS spring '+path);
 }
 assert.deepEqual(errors,[],'Browser page errors in spring/Andra chansen routes');
 console.log('PASS '+paths.length+' start recalls and Jafla entry points at 390, 768, 1280 and 1920 px in '+(process.env.ENGINE||'chromium'));
}finally{await browser.close()}
