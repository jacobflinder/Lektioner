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
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
  await fs.mkdir('/tmp/j17-evidence',{recursive:true});await page.screenshot({path:'/tmp/j17-evidence/j18-si.png',fullPage:true});assert.deepEqual(errors,[]);
  // Classroom history persists across lessons and restarts, separately from student support.
  await page.locator('#classmode').click();await page.locator('#jump').selectOption('7');
  if(await page.locator('#jf-start-guide').getAttribute('aria-expanded')!=='true')await page.locator('#jf-start-guide').click();
  await host.getByRole('button',{name:'Visa och förklara',exact:true}).click();
  const course='jafla18.course.fy1.v1';
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='si7'),course));
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
  await ctx.close();ctx=await engine.launchPersistentContext(dir,{viewport:{width:1280,height:800},reducedMotion:'reduce'});page=await ctx.newPage();
  await page.goto(base+'fy1/kapitel-2/densitet/');await page.locator('#jump').selectOption('3');await page.locator('#jf-start-guide').click();host=page.locator('#fy1-kursstart-jafla');
  await host.getByRole('button',{name:'Visa och förklara',exact:true}).click();
  assert.match(await host.innerText(),/Vi har öppnat förklaringen om längd, area och volym/);
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='d3'),course));
  await host.locator('[data-j18-course-settings] summary').click();await host.getByRole('button',{name:'Radera alla förklaringar'}).click();
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.length,course),0);
  await page.locator('#repeatmode').click();assert(await host.locator('[data-j18-settings]').isVisible());
  if(await page.locator('#jf-start-guide').getAttribute('aria-expanded')==='true')await page.locator('#jf-start-guide').click();
  await page.locator('#jf-start-guide').click();
  await host.getByRole('button',{name:'Öva själv'}).click();
  const input=host.getByRole('textbox',{name:'Beräkning'});await input.fill('2/3');await host.getByLabel('Svarets enhet').selectOption('g');await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);await page.screenshot({path:'/tmp/j17-evidence/j18-densitet.png',fullPage:true});
  await page.goto(base+'mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');await page.locator('#jump').selectOption('7');
  await page.locator('#jafla-launch').click();await page.locator('.slide.active [data-reveal="rationalize-two"]').click();await page.locator('.slide.active .j17-local-link').last().click();
  let frame=page.frameLocator('#jafla-drawer iframe');await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
  await page.locator('#mode').click();if(!await page.locator('#jafla-drawer').isVisible())await page.locator('#jafla-launch').click();
  await page.locator('.slide.active .j17-local-link:visible').first().click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.course.ma3c.v1'))?.items.some(x=>x.code==='exact7'));
  assert(await page.locator('#jafla-drawer [data-j18-course-settings]').isVisible());
  await page.screenshot({path:'/tmp/j17-evidence/j18-ma3c.png',fullPage:true});
  await page.reload();assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('jafla18.course.ma3c.v1')).items.some(x=>x.code==='exact7')));
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
  console.log('PASS J18 classroom course history and deletion, restart, student memory stays transient; Ma3c isolation');
 }finally{if(ctx)await ctx.close();await fs.rm(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
