'use strict';
const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright');
const fs=require('node:fs/promises');
const {cards,makePractice}=require('../../jafla/pedagogik/fy1-question-support.js');
const base='http://127.0.0.1:8123/';
const cases=[
 ['kapitel-9/karnreaktioner','Varför ökar atomnumret vid beta minus?','Laddningen vid beta minus'],
 ['kapitel-9/aktivitet-och-halveringstid','Gjorde vi fel om 13 tärningar blev kvar?','Slump och förväntat värde'],
 ['kapitel-9/stralning-moter-materia','Betyder 50 Bq att vi hör 50 klick varje sekund?','Källa och detektor'],
 ['kapitel-9/straldoser','Varför delar vi med massan?','Energi per kilogram'],
 ['kapitel-9/fusion-och-fission','Hur kan kedjan vara oförändrad?','Kedja i medeltal'],
 ['kapitel-9/medicinska-metoder','Varför vet vi inte exakt var det hände vid PET?','PET och möjliga platser'],
 ['kapitel-2/matnoggrannhet','Varför är ena punkten tom?','Avrundningens gränser'],
 ['kapitel-2/storheter-och-enheter','Hur märker jag att jag vänt på divisionen?','Kontrollera kvotens enhet'],
 ['kapitel-3/hastighet','Varför delar vi med 3,6 när vi går från km/h till m/s?','Omvandla hastigheten'],
 ['kapitel-3/s-t-graf','Står jag vid noll när linjen är vågrät?','Läge och lutning'],
 ['kapitel-3/acceleration','Är hastigheten negativ när jag bromsar?','Hastighetens och accelerationens tecken'],
 ['kapitel-3/v-t-och-a-t-grafer','Varför blir det meter av en area?','Area under hastighetsgrafen'],
 ['kapitel-3/konstant-acceleration','Var kommer halvan ifrån?','Rektangel och triangel'],
 ['kapitel-4/newtons-forsta-lag','Hur kan klossen röra sig när summan är noll?','Tröghetslagen'],
 ['kapitel-4/newtons-andra-lag','Varför får jag inte använda dragkraften direkt?','Resultanten före kraftlagen'],
 ['kapitel-4/newtons-tredje-lag','Varför tar krafterna inte ut varandra?','Två olika kroppar']
];
(async()=>{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||1280),b=await engine.launch();
 await fs.mkdir('/tmp/fy1-v28',{recursive:true}); let failures=[];
 try{
 for(const [route,question,heading] of cases){
  const page=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(base+'fy1/'+route+'/');
   const launcher=page.locator('#jafla-launch:visible,#j15-open:visible,#j15-open-v4:visible').first();await launcher.click({timeout:15000});
   const frame=page.frameLocator('#jafla-drawer iframe,#j15-dialog iframe,#j15-dialog-v4 iframe').first();
   const input=frame.locator('#jafla-free-question');await input.fill(question,{timeout:15000});await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
   const explanation=frame.locator('.jafla-specific-explanation');await explanation.getByText(heading,{exact:true}).waitFor({timeout:7000});
   await explanation.getByRole('button',{name:'Visa första steget'}).click();
   for(let i=0;i<2;i++)await explanation.getByRole('button',{name:'Visa nästa steg'}).click();
   assert(await explanation.getByRole('button',{name:'Alla steg visas'}).isDisabled());
   assert.equal(await explanation.locator('.stages > div').count(),3);
   assert.equal(await explanation.locator('.fy1-point').count(),1);assert.equal(await explanation.locator('figure svg').count(),1);
   await explanation.getByRole('button',{name:'Pröva själv',exact:true}).waitFor({state:'visible'});
   const iframe=page.locator('#jafla-drawer:not([hidden]) iframe,#j15-dialog:not([hidden]) iframe,#j15-dialog-v4:not([hidden]) iframe').first();
   async function ensureFullPanel(){
    for(let wait=0;wait<50;wait++){
     const panelHeight=await frame.locator('main').evaluate(el=>Math.ceil(el.getBoundingClientRect().bottom+scrollY));
     const iframeHeight=await iframe.evaluate(f=>f.clientHeight);
     if(iframeHeight>=panelHeight-4){
      await frame.locator('main').evaluate(()=>window.scrollTo(0,0));
      return;
     }
     await page.waitForTimeout(100);
    }
    assert.fail('Jafla iframe is shorter than its content');
   }
   await ensureFullPanel();
   await page.screenshot({path:'/tmp/fy1-v28/'+route.split('/').pop()+'.png',fullPage:true});
   async function exerciseFlow(title){
    await explanation.getByRole('button',{name:'Pröva själv',exact:true}).click();
    await explanation.getByRole('heading',{name:'Pröva själv',exact:true}).waitFor();
    const exercise=explanation.locator('section').last(),prompt=await exercise.locator('p').first().textContent();
    const variants=Array.from({length:36},(_,i)=>makePractice(title,i%12,Math.floor(i/12)));
    const task=variants.find(q=>q?.prompt===prompt);assert(task,'Unexpected practice prompt: '+title+' '+prompt);
    assert.equal(await exercise.getByRole('button',{name:'Visa nästa steg',exact:true}).count(),0,'No worked answer before an attempt');
    if(task.options){
     for(let i=0;i<task.options.length;i++){if(i===task.correct)continue;
      await exercise.getByRole('button',{name:task.options[i],exact:true}).click();
      await exercise.getByText('Inte riktigt. '+task.hints[i],{exact:true}).waitFor();
     }
     await exercise.getByRole('button',{name:task.options[task.correct],exact:true}).click();
     await exercise.getByText('Rätt! '+task.why,{exact:true}).waitFor();
    }else{
     const answer=exercise.getByRole('textbox').first();
     await answer.fill(task.errors[0].value);
     await exercise.getByRole('button',{name:'Kontrollera mitt svar'}).click();
     await exercise.getByText(/Ett möjligt tankefel:|Flera olika räknesätt/).waitFor();
     assert(await exercise.getByLabel('Matematisk förhandsvisning').locator('math').count());
     await exercise.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
     assert(await exercise.locator('math').count()>1);
     await answer.fill(task.expected.replace('.',','));
     await exercise.getByRole('button',{name:'Kontrollera mitt svar'}).click();
     await exercise.getByText(/Rätt!/).waitFor();
    }
    await exercise.getByRole('button',{name:'Ny uppgift'}).click();
    const nextPrompt=await exercise.locator('p').first().textContent();
    assert.notEqual(nextPrompt,prompt,'New exercise must change its question');
    assert.equal(await exercise.getByText(/Rätt!|Ett möjligt tankefel:/).count(),0);
   }
   await exerciseFlow(heading);

   const slug=route.split('/').pop(),kind=({'karnreaktioner':'nuclear','aktivitet-och-halveringstid':'decay','stralning-moter-materia':'materia','straldoser':'dos','fusion-och-fission':'fusion','medicinska-metoder':'medical','newtons-andra-lag':'newton'})[slug]||slug;
   // Check every authored specific route, not only one question per lesson.
   for(const card of cards[kind]||[]){if(card[3]===heading)continue;
    await input.fill(card[1]);await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
    await explanation.getByText(card[3],{exact:true}).waitFor();
    await explanation.getByRole('button',{name:'Visa första steget'}).click();
    for(let i=0;i<2;i++)await explanation.getByRole('button',{name:'Visa nästa steg'}).click();
    assert.equal(await explanation.locator('.stages > div').count(),3);
    assert.equal(await explanation.locator('.fy1-point').count(),1);
    assert.equal(await explanation.locator('figure svg').count(),1);
    await ensureFullPanel();
    await iframe.screenshot({path:'/tmp/fy1-v28/'+slug+'-fraga-'+card[0]+'-'+(cards[kind].indexOf(card)+1)+'.jpg',type:'jpeg',quality:75});
    await exerciseFlow(card[3]);
   }
      // A closed panel must also discard student drafts when returning to the projector.
   await page.locator('#repeatmode').click();
   if(await launcher.getAttribute('aria-expanded')!=='true')await launcher.click();
   await page.locator('[data-j18-mode-pending]').waitFor({state:'detached'});
   await input.fill('Mitt privata utkast');
   assert.equal(await input.inputValue(),'Mitt privata utkast');
   if(await launcher.getAttribute('aria-expanded')==='true')await launcher.click();
   await page.locator('#classmode').click();
   if(await launcher.getAttribute('aria-expanded')!=='true')await launcher.click();
   await page.locator('[data-j18-mode-pending]').waitFor({state:'detached'});
   await input.waitFor({state:'visible'});
   assert.equal(await input.inputValue(),'');
   assert.equal(await explanation.count(),0);
   assert.deepEqual(errors,[]);console.log('PASS',width,route);
  }catch(e){failures.push(route+': '+e.message);console.log('FAIL',width,route,e.message);await page.screenshot({path:'/tmp/fy1-v28/FAIL-'+route.split('/').pop()+'.png',fullPage:true}).catch(()=>{});}
  finally{await page.close()}
 }

 // Visit every existing slide in both teaching and individual-study modes.
 const routes=[...cases.map(c=>c[0]),'kapitel-2/si-systemet','kapitel-2/densitet'];
 let visited=0;
 for(const route of routes){
  const page=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(base+'fy1/'+route+'/');
   await page.locator('#jump option').first().waitFor({state:'attached'});
   const count=await page.locator('#jump option').count();assert(count>=7);
   if(route==='kapitel-9/stralning-moter-materia')assert.equal(await page.locator('.sim-frame').getAttribute('src'),null,'GM must not load before slide 6');
   for(const mode of ['classmode','repeatmode']){
    await page.locator('#'+mode).click();
    for(let i=0;i<count;i++){
     await page.locator('#jump').selectOption(String(i));const active=page.locator('.slide.active');
     assert.equal(await active.count(),1);assert(await active.isVisible());assert((await active.innerText()).trim().length>20);
     const invalid=await active.locator('math').evaluateAll(nodes=>nodes.filter(m=>!m.textContent.trim()).length);assert.equal(invalid,0);
     if(route==='kapitel-9/karnreaktioner'&&i===8){
      await page.locator('#reset').click();
      for(let step=0;step<6;step++)await page.locator('#step').click();
      const conversion=active.locator('.step[data-step="5"]');
      await conversion.waitFor({state:'visible'});
      const math=await conversion.locator('math').allTextContents();
      assert(math.some(m=>m.includes('J/eV')),'Conversion must show J/eV');
      assert(math.some(m=>m.includes('eV'))&&math.some(m=>m.includes('MeV')),'Conversion must show eV and MeV');
      if(mode==='classmode')await active.screenshot({path:'/tmp/fy1-v28/karnreaktioner-conversion.jpg',type:'jpeg',quality:75});
     }
     if(route==='kapitel-9/stralning-moter-materia'&&i===5){
      await active.locator('.sim-frame').scrollIntoViewIfNeeded();
      await page.frameLocator('.slide.active .sim-frame').locator('#run').waitFor({state:'visible'});
     }
     await active.screenshot({path:'/tmp/fy1-v28/'+route.split('/').pop()+'-'+mode+'-'+i+'.jpg',type:'jpeg',quality:75});
     visited++;
    }
   }
   assert.deepEqual(errors,[]);
  }catch(e){failures.push(route+' slides: '+e.message);console.log('FAIL slides',route,e.message)}
  finally{await page.close()}
 }
 console.log('PASS navigation visits',visited,width);
 // Test the actual plan-to-lesson round trip, not just a synthetic query URL.
 // Test sequential navigation in a fresh browser process, independently of the 372 slide visits.
 const planningBrowser=await engine.launch();
 const planning=await planningBrowser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 const planErrors=[],planRequests=[];
 planning.on('pageerror',e=>planErrors.push(e.message));
 planning.on('requestfailed',r=>planRequests.push(r.url()+' '+(r.failure()?.errorText||'')));
 planning.on('crash',()=>console.log('Planning browser process crash',width,planning.url()));
 // Model actual use: wait for a loaded document and its first rendered frames
 // before proceeding or pressing Back. The earlier synthetic loop could leave
 // the page while an embedded panel was still initializing.
 async function rendered(){
  await planning.waitForLoadState('load');
  await planning.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 }
 async function followPlanLink(link,expected){
  await link.click();
  await planning.waitForURL(expected,{waitUntil:'load'});
  await rendered();
 }
 async function openWeek(hash){
  // A teacher returns to the plan and opens a week by its visible summary.
  // Repeated goto() on a fragment after Back is a different WebKit history
  // operation. Fresh deep links are tested independently below.
  if(!new URL(planning.url()).pathname.endsWith('/fy1/planering/')){
   await planning.goto(base+'fy1/planering/'+hash,{waitUntil:'load'});
  }else if(!await planning.locator(hash).evaluate(el=>el.open)){
   await planning.locator(hash+' > summary').click();
  }
  await planning.waitForFunction(h=>document.querySelector(h)?.open===true,hash);
  await rendered();
 }
 // Independent deep-link probe: prove whether a fresh plan link to 9.6
 // works before the round-trip chain. Do not mask a failure of either test.
 const fresh=await planningBrowser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 try{
  await fresh.goto(base+'fy1/planering/#v2027-3',{waitUntil:'load'});
  await fresh.waitForFunction(()=>document.querySelector('#v2027-3')?.open===true);
  await fresh.locator('#v2027-3 a[href^="../kapitel-9/stralning-moter-materia/"]').first().click();
  await fresh.waitForURL(u=>u.pathname.endsWith('/fy1/kapitel-9/stralning-moter-materia/'),{waitUntil:'load'});
  await fresh.locator('.slide.active').waitFor();
  console.log('PASS fresh plan link to 9.6',width);
 }catch(e){failures.push('fresh plan link 9.6: '+e.message);console.log('FAIL fresh plan link to 9.6',width,e.message);}
 finally{await fresh.close();}
 try{
  for(const [w,paths] of [[2,cases.slice(0,2)],[3,cases.slice(2,4)],[4,cases.slice(4,6)],[6,[['kapitel-2/si-systemet'],['kapitel-2/densitet'],...cases.slice(6,8)]],[7,cases.slice(8,13)],[8,cases.slice(13,16)]]){
   for(const [route] of paths){
    const hash='#v2027-'+w;
    await openWeek(hash);
    const returnUrl=planning.url();
    const link=planning.locator(hash+' a[href^="../'+route+'/"]').first();
    console.log('Planning route',width,w,route);
    await followPlanLink(link,u=>u.pathname.endsWith('/fy1/'+route+'/'));
    await planning.locator('.slide.active').waitFor();
    assert(planning.url().includes('/fy1/'+route+'/'));
    // Verify that the existing Jafla launcher is initialized, not just the
    // first bit of lesson markup. This also covers a pending defer/iframe load.
    await planning.locator('#jafla-launch:visible,#j15-open:visible,#j15-open-v4:visible,#jf-start-guide:visible').first().waitFor({state:'visible'});
    console.log('Planning lesson ready',width,w,route);
    if(route==='kapitel-9/stralning-moter-materia'){
     // The actual GM demo must also load, rather than only the outer page.
     await planning.locator('#jump').selectOption('5');
     await planning.locator('.slide.active .sim-frame').scrollIntoViewIfNeeded();
     const gm=planning.frameLocator('.slide.active .sim-frame');
     await gm.locator('#run').waitFor({state:'visible'});
     await planning.waitForFunction(()=>{const f=document.querySelector('.slide.active .sim-frame'),m=f?.contentDocument?.querySelector('main');return m&&f.clientHeight>=Math.ceil(m.getBoundingClientRect().height);});
     assert(await gm.locator('#run').isDisabled());
     await gm.locator('[data-pred="less"]').click();
     assert(await gm.locator('#run').isEnabled());
     await planning.locator('#reset').click();
     assert(await gm.locator('#run').isDisabled());
    }
    if(w>=6){
     const back=planning.getByRole('link',{name:'Till kursplaneringen',exact:true});await back.waitFor();
     await planning.waitForFunction(h=>document.querySelector('.crumbs a')?.hash===h,hash);
     await followPlanLink(back,u=>u.hash===hash&&u.pathname.endsWith('/planering/'));
    }else{await planning.goBack({waitUntil:'load'});await planning.waitForURL(u=>u.href===returnUrl,{waitUntil:'load'});await rendered();}
    console.log('Planning return ready',width,w,route);
   }
  }
  for(const [slug,slide] of [['aktivitet-och-halveringstid',5],['fusion-och-fission',4],['medicinska-metoder',6]]){
   await openWeek('#v2027-5');
   const group=planning.locator('#v2027-5 .rep9');
   await group.locator(':scope > summary').click();
   const track=group.locator(':scope > details').filter({has:planning.locator('a[href*="'+slug+'"]')});
   await track.locator(':scope > summary').click();
   const hint=track.locator(':scope > details').first(),check=track.locator(':scope > details').nth(1);
   const follow=check.locator('details');
   assert.equal(await hint.evaluate(e=>e.open),false);assert.equal(await check.evaluate(e=>e.open),false);assert.equal(await follow.evaluate(e=>e.open),false);
   await hint.locator('summary').click();await check.locator(':scope > summary').click();
   assert.equal(await follow.evaluate(e=>e.open),false);
   await follow.locator('summary').click();assert.equal(await follow.evaluate(e=>e.open),true);
   await followPlanLink(track.locator('a[href*="'+slug+'"]'),u=>u.pathname.endsWith('/'+slug+'/'));await planning.locator('#jump').selectOption(String(slide-1));
   assert(await planning.locator('.slide.active').isVisible());
   await followPlanLink(planning.getByRole('link',{name:'Till frågestunden i kursplaneringen',exact:true}),u=>u.hash==='#v2027-5'&&u.pathname.endsWith('/planering/'));
   assert.equal(await planning.locator('#v2027-5 .rep9').evaluate(e=>e.open),false);
  }
  await planning.locator('#v2027-5 .rep9 > summary').click();await followPlanLink(planning.getByRole('link',{name:'Välj en annan del av kapitel 9'}),u=>u.pathname.endsWith('/kapitel-9/'));assert(await planning.getByRole('heading',{name:/Kapitel 9/}).isVisible());
  assert.deepEqual(planErrors,[]);
  console.log('PASS',width,'planering: 18 lektionslänkar och tre frivilliga spår');
 }catch(e){failures.push('planning: '+e.message);console.log('Planning failure URL',planning.url(),'errors',planErrors,'failed requests',planRequests);await planning.screenshot({path:'/tmp/fy1-v28/FAIL-planning.png',fullPage:true}).catch(()=>{});}
 finally{await planningBrowser.close()}
 const memoryPage=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 try{
  async function open(route,question){
   await memoryPage.goto(base+'fy1/'+route+'/');
   await memoryPage.locator('#jafla-launch:visible,#j15-open:visible,#j15-open-v4:visible').first().click({timeout:15000});
   await memoryPage.locator('[data-fy1-legacy-memory]').waitFor({timeout:15000});
   const frame=memoryPage.frameLocator('#jafla-drawer iframe,#j15-dialog iframe,#j15-dialog-v4 iframe').first();
   await frame.locator('#jafla-free-question').fill(question);await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
   await frame.locator('.jafla-specific-explanation').getByRole('button',{name:'Visa första steget'}).click();
   return frame;
  }
  await open('kapitel-9/karnreaktioner','Varför ökar atomnumret vid beta minus?');
  await memoryPage.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.course.fy1.v1')||'{}').items?.some(x=>x.code==='fy1:karnreaktioner:3'));
  await open('kapitel-9/aktivitet-och-halveringstid','Gjorde vi fel om 13 tärningar blev kvar?');
  await memoryPage.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.course.fy1.v1')||'{}').items?.some(x=>x.code==='fy1:aktivitet-och-halveringstid:1'));
  assert(await memoryPage.locator('[data-j18-course-recap]').isVisible());
  await memoryPage.locator('#repeatmode').click();
  await memoryPage.locator('[data-j18-settings]').waitFor({state:'visible'});
  await memoryPage.locator('[data-j18-mode-pending]').waitFor({state:'detached'});
  const frame=memoryPage.frameLocator('#jafla-drawer iframe').first();
  await frame.locator('#jafla-free-question').fill('Gjorde vi fel om 13 tärningar blev kvar?');
  assert.equal(await frame.locator('#jafla-free-question').inputValue(),'Gjorde vi fel om 13 tärningar blev kvar?');
  await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();await frame.locator('.jafla-specific-explanation').getByRole('button',{name:'Visa första steget'}).click();
  await memoryPage.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.explanations.v1')||'{}').items?.some(x=>x.code==='fy1:aktivitet-och-halveringstid:1'));
  await memoryPage.locator('#classmode').click();
  await memoryPage.locator('[data-j18-settings]').waitFor({state:'hidden'});
  await memoryPage.locator('[data-j18-mode-pending]').waitFor({state:'detached'});
  await frame.locator('.jafla-specific-explanation').waitFor({state:'detached'});
  const c=await memoryPage.evaluate(()=>JSON.parse(localStorage.getItem('jafla18.course.fy1.v1')));assert(c.items.some(x=>x.code==='fy1:karnreaktioner:3'));assert(c.items.some(x=>x.code==='fy1:aktivitet-och-halveringstid:1'));assert(c.items.every(x=>Object.keys(x).sort().join(',')==='code,day,step'));
  await memoryPage.goto(base+'fy1/kapitel-3/hastighet/?fran=v2027-7');await memoryPage.getByRole('link',{name:'Till kursplaneringen'}).waitFor();await memoryPage.waitForFunction(()=>document.querySelector('.crumbs a')?.hash==='#v2027-7'); 
  console.log('PASS',width,'kursminne, elevminne, isolering, återväg');
 }catch(e){failures.push('memory: '+e.message);await memoryPage.screenshot({path:'/tmp/fy1-v28/FAIL-memory.png',fullPage:true}).catch(()=>{});}
 finally{await memoryPage.close()}
 }finally{await b.close()}
 assert.deepEqual(failures,[]);
})().catch(e=>{console.error(e);process.exitCode=1});
