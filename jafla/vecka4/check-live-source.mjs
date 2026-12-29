import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';

const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
const engine=process.env.ENGINE==='webkit'?webkit:chromium;
const paths=[
 'mato1c/kapitel-4/tillampningar-och-problemlosning/',
 'ma5/kapitel-1/binomialsatsen/','ma5/kapitel-1/mangder-grundbegrepp/',
 'ma5/kapitel-1/mangdoperatorer/','ma5/kapitel-1/venndiagram/',
 'ma5/kapitel-2/delbarhet-och-primtal/','ma5/kapitel-2/gemensamma-och-icke-gemensamma-faktorer/',
 'ma5/kapitel-2/kongruens-och-modulorakning/','ma5/kapitel-2/talsystem-med-olika-baser/',
 'fy2/kapitel-4/interferens-spalt-gitter/','fy2/kapitel-4/diffraktion/',
 'fy2/kapitel-4/cd-laboration/','fy2/kapitel-4/brytningslagen/',
 'fy2/kapitel-4/raknestuga-v7-v8/','fy2/kapitel-4/andra-chansen-em-vagor/',
 'ma4/kapitel-1/trigonometri-och-trianglar/','ma4/kapitel-1/enhetscirkeln/',
 'ma4/kapitel-1/trigonometriska-ekvationer/','ma4/kapitel-1/enhetscirkeln-symmetrier/',
 'ma4/kapitel-1/trigonometriska-ettan/','ma4/kapitel-1/additions-och-subtraktionsformler/',
 'ma4/kapitel-1/formler-for-dubbla-vinkeln/','ma4/kapitel-1/ekvationer-och-formler/',
 'ma5/kapitel-2/talfoljder/inledning/','ma5/kapitel-2/talfoljder/rekursionsformler/',
 'ma5/kapitel-2/talfoljder/aritmetiska/','ma5/kapitel-2/talfoljder/geometriska/',
 'ma5/kapitel-2/talfoljder/tillampningar/','ma5/kapitel-2/bevis/direkta/',
 'ma5/kapitel-2/bevis/indirekta/','ma5/kapitel-2/bevis/induktion/',
 'fy2/kapitel-4/temperaturstralning/','fy2/kapitel-4/fotoelektrisk-effekt/',
 'fy2/kapitel-4/compton-parbildning-annihilation/'
];
const browser=await engine.launch(),page=await browser.newPage({viewport:{width:390,height:844}});
const pageErrors=[],requestFailures=[],consoleErrors=[],navigationErrors=[];page.on('pageerror',error=>{if(pageErrors.length<5)pageErrors.push(error.stack||error.message)});page.on('requestfailed',request=>{if(requestFailures.length<8)requestFailures.push(request.url()+': '+(request.failure()?.errorText||'request failed'))});page.on('console',message=>{if(message.type()!=='error')return;const value=message.text();if(value.includes('Jafla guide navigation')){if(navigationErrors.length<5)navigationErrors.push(value);return}if(consoleErrors.length<5)consoleErrors.push(value)});
await page.addInitScript(()=>{window.__jaflaMessageTrace=[];window.addEventListener('message',event=>{const data=event.data||{},type=data.type;if(typeof type==='string'&&type.startsWith('j15-'))window.__jaflaMessageTrace.push({type,lesson:data.lesson||null,index:Number.isInteger(data.index)?data.index:null,title:typeof data.title==='string'?data.title:null,count:Number.isInteger(data.count)?data.count:null,reset:data.reset===true,generation:Number.isInteger(data.generation)?data.generation:null,origin:event.origin})})});
const blocked=/(?:^|[^\p{L}\p{N}])(?:socrative|självkontroll|veckokoll|slutkontroll|kontrollera (?:målen|vad du kan)|stäm av lektionsmålen|visa vad du kan|vad kan du nu|prov|examination|facit|bedömningsuppgift|bedömningsfacit|andra chansen|tredje chansen|avslut)(?=$|[^\p{L}\p{N}])/iu;
try{
 for(const path of paths){
  await page.goto(origin+'/'+path,{waitUntil:'domcontentloaded'});
  try{await page.waitForFunction(()=>{const b=document.querySelector('button[data-jafla-source-help]');return b&&!b.disabled&&!document.querySelector('[data-jafla-source-status]')},null,{timeout:12000})}catch(error){
   const details={path,url:page.url(),buttonCount:await page.locator('button[data-jafla-source-help]').count(),buttonDisabled:await page.locator('button[data-jafla-source-help]').isDisabled().catch(()=>null),sourceStatus:await page.locator('[data-jafla-source-status]').textContent().catch(()=>null),launcherTags:await page.locator('script[src*="/jafla/vecka4/launcher.js"]').evaluateAll(es=>es.map(e=>({src:e.src,sourceHelp:e.hasAttribute('data-jafla-source-help')}))),pageErrors:pageErrors.splice(0),requestFailures:requestFailures.splice(0),consoleErrors:consoleErrors.splice(0)};
   console.error('Jafla live-source diagnostic',JSON.stringify(details));throw error;
  }
  // Andra chansen is an assessment page; its Jafla checks continue below.
  if(!/andra-chansen-em-vagor/u.test(path)){
  const startSupport=page.locator('.lesson-start-bridge:visible, .slide:not([hidden]) [data-start-question]:visible').first();
  await startSupport.waitFor({state:'visible',timeout:6000});
  const openingText=(await startSupport.textContent()).replace(/\\s+/gu,' ').trim();
  assert.ok(openingText.length>20&&openingText.includes('?'),'Missing actual lesson opening question for '+path);
  const recall=startSupport.locator('details').first();
  if(await recall.count()){
   const recallSummary=recall.locator('summary');
   await recallSummary.click();
   assert.equal(await recall.evaluate(element=>element.open),true,'Recall did not open for '+path);
   await recallSummary.click();
   assert.equal(await recall.evaluate(element=>element.open),false,'Recall did not close for '+path);
  }else{
   const recallButton=startSupport.locator('button[data-reveal][aria-controls]').first();
   const recallPanel=startSupport.locator('[data-start-recall]').first();
   assert.ok(await recallButton.count()&&await recallPanel.count(),'Missing clickable recall for '+path);
   assert.equal(await recallPanel.isVisible(),false,'Recall should start closed for '+path);
   await recallButton.click();
   assert.ok(await recallPanel.isVisible(),'Recall button did not open for '+path);
   await recallButton.click();
   assert.equal(await recallPanel.isVisible(),false,'Recall button did not close for '+path);
  }
  for(const width of [390,768,1280,1920]){
   await page.setViewportSize({width,height:900});
   const fit=await page.evaluate(()=>{const card=[...document.querySelectorAll('.lesson-start-bridge, .slide:not([hidden]) [data-start-question]')].find(element=>element.getClientRects().length);const button=document.querySelector('button[data-jafla-source-help]');const box=element=>{if(!element)return null;const r=element.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}};return {viewport:innerWidth,document:document.documentElement.scrollWidth,card:box(card),button:box(button)}});
   assert.ok(fit.card&&fit.card.left>=-2&&fit.card.right<=width+2,'Start question clips at '+width+'px on '+path+': '+JSON.stringify(fit));
   assert.ok(fit.button&&fit.button.left>=-2&&fit.button.right<=width+2,'Jafla launcher clips at '+width+'px on '+path+': '+JSON.stringify(fit));
  }
  }
  await page.setViewportSize({width:390,height:844});
  const candidates=await page.locator('.slide').evaluateAll(slides=>slides.map((slide,index)=>{
   const title=(slide.querySelector('h1,h2,h3')?.textContent||slide.dataset.title||'').replace(/\s+/g,' ').trim();
   const body=(slide.textContent||'').replace(/\s+/g,' ').trim();
   const safe=!/(?:socrative|veckokoll|slutkontroll|kontrollera (?:målen|vad du kan)|vad kan du nu|prov|examination|facit|bedömningsuppgift|bedömningsfacit|andra chansen|tredje chansen|avslut)/iu.test(title+' '+body)&&!slide.matches('[data-assessment],.assessment,.final-goal-slide,[aria-labelledby="goals-and-exercises"]');
   const figure=[...slide.querySelectorAll('svg,img,canvas,table')].some(el=>!el.closest('[hidden],[aria-hidden="true"],details:not([open]),.answer,.solution,.reveal,.teacher-notes,.teacher-only,[data-jafla-protected]'));
   const hidden=[...slide.querySelectorAll('.answer,.solution,.teacher-notes,.teacher-only,[data-jafla-protected]')].map(e=>e.textContent).join(' ').replace(/\s+/g,' ').trim();
   return {index,title,safe,figure,hidden};
  }));
  const target=candidates.find(x=>x.safe&&x.title&&x.figure)||candidates.find(x=>x.safe&&x.title);
  assert.ok(target,'No safe source slide for '+path);
  await page.locator('button[data-jafla-source-help]').click();
  const panel=page.frameLocator('[data-jafla-source-dialog] iframe');
  const input=panel.locator('#jafla-free-question');
  await input.waitFor({state:'visible'});
  const face=async expected=>{const avatar=panel.locator('header img');assert.match(await avatar.getAttribute('src'),new RegExp('pose-'+expected+'\\.jpg$'),'avatar pose '+path+' '+expected);assert.ok(await avatar.evaluate(async img=>{if(!img.complete)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('avatar image load timeout')),10000);img.addEventListener('load',()=>{clearTimeout(timer);resolve()}, {once:true});img.addEventListener('error',()=>{clearTimeout(timer);reject(new Error('avatar image failed to load'))}, {once:true})});if(typeof img.decode==='function')await img.decode();return img.complete&&img.naturalWidth>0}),'avatar image loaded '+path+' '+expected)};
  await face(await page.locator('script[data-jafla-guide]').count() ? 4 : 0);
  const slideQuestions=panel.locator('#slide-questions button');
  assert.ok(await slideQuestions.count()>0,'No defined questions for '+path);
  const context=await panel.locator('#context').textContent();
  const activeTitle=await page.locator('.slide.active h1').textContent().catch(()=>null);
  if(activeTitle)assert.ok(context.includes(activeTitle.trim()),'Jafla context is not aligned with the visible slide for '+path);
  const protectedCurrent=await panel.locator('#guard').isVisible();
  const fixed=slideQuestions.first();
  assert.equal(await fixed.isDisabled(),false,'The current slide question is unexpectedly disabled for '+path);
  await fixed.click();await face(1);
  const fixedExplanation=panel.locator('.jafla-source-explanation');
  await fixedExplanation.waitFor({state:'visible',timeout:5000});
  assert.ok((await fixedExplanation.locator('h3').textContent())?.trim(),'Fixed question has no lesson slide title for '+path);
  const fixedReveal=panel.getByRole('button',{name:'Visa första steget'});
  if(protectedCurrent){
   const attempt=panel.locator('#message textarea[aria-label="Mitt första försök"]');
   await attempt.waitFor({state:'visible',timeout:5000});
   assert.equal(await fixedReveal.isDisabled(),true,'Protected fixed solution opened before a student attempt for '+path);
   await attempt.fill('Jag markerar storheterna i figuren och väljer ett samband.');
   assert.equal(await fixedReveal.isDisabled(),false,'A written attempt did not unlock the fixed solution for '+path);
  }
  await fixedReveal.click();
  assert.equal(await fixedExplanation.locator('.stages p').count(),1,'The fixed slide question did not reveal its first step for '+path);
  if(protectedCurrent){
   assert.ok(await fixedExplanation.locator('textarea').count(),'Protected fixed question needs an attempt field for '+path);
  }else{
   await panel.locator('#jafla-free-question:not(:disabled)').waitFor({state:'visible',timeout:8000});
   await input.fill(target.title);
   await panel.getByRole('button',{name:'Hitta förklaring'}).click();
   const queryResults=panel.locator('.jafla-query-results');
   const targetContext=panel.locator('#context');
   const candidateTexts=await queryResults.locator('button').evaluateAll(buttons=>buttons.map(button=>button.textContent.trim()));
   const candidateIndex=candidateTexts.findIndex(text=>/^Bild \d+ ·/u.test(text)&&text.endsWith(' · '+target.title));
   if(candidateIndex>=0)await queryResults.locator('button').nth(candidateIndex).click();
   try{
    await targetContext.filter({hasText:target.title}).waitFor({state:'visible',timeout:12000});
    await panel.getByRole('heading',{level:3,name:target.title,exact:true}).waitFor({state:'visible',timeout:10000});
   }catch(error){
    const active=await page.locator('.slide.active').evaluate(el=>({title:el.querySelector('h1,h2,h3')?.textContent?.trim()||null,classes:el.className})).catch(()=>null);
    const slides=await page.locator('.slide').evaluateAll(els=>els.map((el,index)=>({index,active:el.classList.contains('active'),title:el.querySelector('h1,h2,h3')?.textContent?.trim()||null})));
    const next=await page.locator('#next').evaluate(el=>({disabled:el.disabled,text:el.textContent.trim()})).catch(()=>null);
    const headings=await panel.locator('.jafla-source-explanation h3').allTextContents().catch(()=>[]);
    const trace=await page.evaluate(()=>window.__jaflaMessageTrace||[]);
    const panelTrace=await panel.locator('body').evaluate(()=>window.__jaflaMessageTrace||[]).catch(()=>[]);
    const pageConsoleErrors=consoleErrors.splice(0);
    console.error('Jafla live-source target diagnostic',JSON.stringify({path,target,feedback:await queryResults.textContent().catch(()=>'<no results>'),context:await targetContext.textContent().catch(()=>'<no context>'),active,slides,next,headings,trace,panelTrace,pageConsoleErrors,navigationErrors}));
    throw error;
   }
   const explanation=panel.locator('.jafla-source-explanation');const shown=await explanation.textContent();
   assert.ok(shown&&shown.trim().length>10,'No lesson-specific explanation for '+path);
   assert.ok(shown.includes(target.title),'Explanation did not come from the selected lesson slide for '+path+': '+JSON.stringify({target,shown,context:await panel.locator('#context').textContent()}));
  }
  const image=panel.locator('#source-figure img');await image.waitFor({state:'visible',timeout:5000});assert.ok(await image.evaluate(el=>el.complete&&el.naturalWidth>0),'Lesson picture did not render for '+path);
  const inputWidth=await input.evaluate(el=>({right:el.getBoundingClientRect().right,width:el.getBoundingClientRect().width,viewport:innerWidth}));
  assert.ok(inputWidth.right<=inputWidth.viewport+2,'Jafla question field overflows on mobile for '+path);
  const buttonWidth=await page.locator('button[data-jafla-source-help]').evaluate(el=>({right:el.getBoundingClientRect().right,viewport:innerWidth}));
  assert.ok(buttonWidth.right<=buttonWidth.viewport+2,'Jafla button overflows on mobile for '+path);
  console.log('PASS '+path+' · image '+(target.figure?'shown':'not present on source slide'));
 }
 const mutationPath='/ma5/kapitel-2/talfoljder/inledning/';
 const mutationRoute=new RegExp(mutationPath.replace(/[.*+?^${}()|[\]\\]/gu,'\\$&')+'(?:index\\.html)?(?:\\?.*)?$','u');
 await page.route(mutationRoute,async route=>{const response=await route.fetch();const body=(await response.text()).replace('Talföljder','TalföljdeR');await route.fulfill({response,body})});
 await page.goto(origin+mutationPath,{waitUntil:'domcontentloaded'});
 await page.locator('[data-jafla-source-status]').filter({hasText:'Jafla behöver uppdateras'}).waitFor({state:'visible',timeout:8000});
 assert.ok(await page.locator('button[data-jafla-source-help]').isDisabled(),'A changed lesson source must disable stale Jafla help');
 await page.unroute(mutationRoute);
 console.log('PASS changed lesson source disables stale Jafla help');
}finally{await browser.close()}
