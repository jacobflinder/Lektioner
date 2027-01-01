const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
(async()=>{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,dir=await fs.mkdtemp(path.join(os.tmpdir(),'j18-profile-')),base='http://127.0.0.1:8123/';
 const key='jafla18.explanations.v1';let ctx;
 try{
  ctx=await engine.launchPersistentContext(dir,{viewport:{width:1280,height:800},reducedMotion:'reduce'});let page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'fy1/kapitel-2/si-systemet/');await page.locator('#repeatmode').click();await page.locator('#jump').selectOption('7');await page.locator('#jf-start-guide').click();let host=page.locator('#fy1-kursstart-jafla');
  await host.locator('[data-j18-settings] summary').click();assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
  await page.locator('.slide.active').getByRole('button',{name:'Hjälp mig med frågan på bilden',exact:true}).first().click();
  await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
  const studentSnapshot=await page.evaluate(k=>localStorage.getItem(k),key);
  assert(JSON.parse(studentSnapshot).items.some(x=>x.code==='volume'));
  assert(!/answer|task|error|raw/i.test(studentSnapshot));
  await fs.mkdir('/tmp/j17-evidence',{recursive:true});await page.screenshot({path:'/tmp/j17-evidence/j18-si.png',fullPage:true});assert.deepEqual(errors,[]);
  // Classroom history persists across lessons and restarts, separately from student support.
  await page.locator('#classmode').click();await page.locator('#jump').selectOption('7');
  if(await page.locator('#jf-start-guide').getAttribute('aria-expanded')!=='true')await page.locator('#jf-start-guide').click();
  await host.getByRole('button',{name:'Visa och förklara',exact:true}).click();
  const course='jafla18.course.fy1.v1';
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='si7'),course));
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),studentSnapshot);
  await host.locator('[data-j18-course-settings] summary').click();
  await host.getByRole('button',{name:'Markera aktuellt avsnitt som genomgånget'}).click();
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='si7'&&x.step===1),course));
  await ctx.close();ctx=await engine.launchPersistentContext(dir,{viewport:{width:1280,height:800},reducedMotion:'reduce'});page=await ctx.newPage();
  await page.goto(base+'fy1/kapitel-2/densitet/');await page.locator('#jump').selectOption('3');await page.locator('#jf-start-guide').click();host=page.locator('#fy1-kursstart-jafla');
  await host.getByRole('button',{name:'Visa och förklara',exact:true}).click();
  await host.getByText('Knyt an till tidigare moment',{exact:true}).click();
  assert.match(await host.innerText(),/Vi har tidigare gått igenom längd, area och volym/);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),studentSnapshot);
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='d3'),course));
  await host.locator('[data-j18-course-settings] summary').click();await host.getByRole('button',{name:'Radera alla förklaringar'}).click();
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.length,course),0);
  await page.locator('#repeatmode').click();assert(await host.locator('[data-j18-settings]').isVisible());
  if(await page.locator('#jf-start-guide').getAttribute('aria-expanded')==='true')await page.locator('#jf-start-guide').click();
  await page.locator('#jf-start-guide').click();
  await host.getByRole('button',{name:'Öva själv'}).click();
  const input=host.getByRole('textbox',{name:'Beräkning'});await input.fill('2/3');await host.getByLabel('Svarets enhet').selectOption('g');await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),studentSnapshot);await page.screenshot({path:'/tmp/j17-evidence/j18-densitet.png',fullPage:true});
  assert(!await host.getByText('Visa återblick',{exact:true}).count(),'Massuppgiften ska inte föreslå literomvandling');
  for(const [question,heading] of [
   ['Hur räknar jag ut massan om jag vet volymen och densiteten?','Hur beräknar vi massan?'],
   ['Hur får jag ut volymen om jag känner massan och densiteten?','Hur får vi volymen ensam?'],
   ['Varför delar man massan med volymen för att få densiteten?','Varför delar vi massan med volymen?'],
   ['Hur räknar jag ut densiteten om jag vet massan och volymen?','Varför delar vi massan med volymen?']
  ]){
   await host.locator('#jafla-free-question').fill(question);
   await host.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
   await host.getByText(heading,{exact:true}).waitFor({timeout:5000});
   await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
   assert(await host.locator('.jf-current-step math').count());
   assert.equal(await host.getByText('Inga begrepp hittades. Prova en hel fråga.',{exact:true}).count(),0);
   assert(!(await host.locator('.jafla-query-results').innerText()).includes('Inga begrepp hittades'));
  }
  await page.screenshot({path:'/tmp/j17-evidence/j18-density-question.png',fullPage:true});
  for(const [question,heading] of [['Vad är densitet?','Vad är densitet?'],['Hur beräknar jag densiteten med hjälp av grafens lutning?','Varför är lutningen densiteten?']]){
   const field=host.locator('#jafla-free-question');await field.fill(question);await field.press('Enter');
   await host.getByText(heading,{exact:true}).first().waitFor({timeout:5000});
   await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
   if(question.includes('grafens')){
    assert.match(await host.locator('.jf-story').innerText(),/27 g/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert(await host.locator('.jf-current-step math mfrac').count()>=2);
    await page.screenshot({path:'/tmp/j17-evidence/j18-slope.png',fullPage:true});
   }
  }
  await page.goto(base+'mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');await page.locator('#jump').selectOption('7');
  await page.locator('#jafla-launch').click();await page.locator('.slide.active [data-reveal="rationalize-two"]').click();await page.locator('.slide.active .j17-local-link').last().click();
  let frame=page.frameLocator('#jafla-drawer iframe');await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  await page.waitForFunction(k=>{const x=JSON.parse(localStorage.getItem(k));return x?.items.some(i=>i.code==='exact7')&&x?.items.some(i=>i.code==='radical')},key);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  assert.equal(await frame.locator('#j17-local .j17-point').count(),1);
  assert(await frame.locator('#j17-local math mfrac').count()>=4);
  await page.screenshot({path:'/tmp/j17-evidence/j18-extend.png',fullPage:true});
  const canonical=raw=>{const x=JSON.parse(raw);return {...x,items:x.items.slice().sort((a,b)=>a.code.localeCompare(b.code))}};
  const studentWithTrig=await page.evaluate(k=>localStorage.getItem(k),key);
  assert(JSON.parse(studentWithTrig).items.some(x=>x.code==='volume'));
  await page.locator('#mode').click();if(!await page.locator('#jafla-drawer').isVisible())await page.locator('#jafla-launch').click();
  await page.locator('.slide.active .j17-local-link:visible').first().click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.course.ma3c.v1'))?.items.some(x=>x.code==='exact7'));
  assert(await page.locator('#jafla-drawer [data-j18-course-settings]').isVisible());
  await page.screenshot({path:'/tmp/j17-evidence/j18-ma3c.png',fullPage:true});
  await page.reload();assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('jafla18.course.ma3c.v1')).items.some(x=>x.code==='exact7')));
  assert.deepEqual(canonical(await page.evaluate(k=>localStorage.getItem(k),key)),canonical(studentWithTrig));
  console.log('PASS J18 classroom course history and deletion, restart, persistent student memory; Ma3c isolation');
 }finally{if(ctx)await ctx.close();await fs.rm(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
