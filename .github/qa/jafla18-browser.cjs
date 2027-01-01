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
  assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='volume'),key));
  await fs.mkdir('/tmp/j17-evidence',{recursive:true});await page.screenshot({path:'/tmp/j17-evidence/j18-si.png',fullPage:true});assert.deepEqual(errors,[]);
  await ctx.close();ctx=await engine.launchPersistentContext(dir,{viewport:{width:1280,height:800},reducedMotion:'reduce'});page=await ctx.newPage();
  await page.goto(base+'fy1/kapitel-2/densitet/');await page.locator('#repeatmode').click();await page.locator('#jump').selectOption('3');await page.locator('#jf-start-guide').click();host=page.locator('#fy1-kursstart-jafla');await host.getByRole('button',{name:'Öva själv'}).click();
  const input=host.getByRole('textbox',{name:'Beräkning'});await input.fill('2/3');await host.getByLabel('Svarets enhet').selectOption('g');await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
  await host.getByRole('button',{name:'Visa återblick'}).waitFor();await host.getByRole('button',{name:'Visa återblick'}).click();assert.match(await host.innerText(),/Hur stor del av en liter är 1 cm³/);assert.match(await host.innerText(),/1 dm = 10 cm/);await page.screenshot({path:'/tmp/j17-evidence/j18-densitet.png',fullPage:true});
  const studentBefore=await page.evaluate(k=>localStorage.getItem(k),key);
  await page.locator('#classmode').click();assert(await host.locator('[data-j18-settings]').isHidden());assert.equal(await host.locator('[data-j18-recall]').count(),0);
  await page.locator('#jump').selectOption('3');
  if(await page.locator('#jf-start-guide').getAttribute('aria-expanded')==='true')await page.locator('#jf-start-guide').click();await page.locator('#jf-start-guide').click();
  await host.getByRole('button',{name:'Visa och förklara',exact:true}).click();
  assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('jafla18.course.fy1.v1')).items.some(x=>x.code==='d3')));
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),studentBefore);
  assert(await host.locator('[data-j18-course-settings]').isVisible());
  
  await page.locator('#repeatmode').click();const other=await ctx.newPage();await other.goto(base+'fy1/kapitel-2/si-systemet/');await other.evaluate(k=>localStorage.setItem(k,JSON.stringify({v:1,enabled:false,items:[]})),key);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.enabled===false,key);
  await page.goto(base+'mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');await page.locator('#jump').selectOption('7');
  await page.locator('#jafla-launch').click();await page.locator('#jafla-drawer [data-j18-settings] summary').click();await page.getByRole('button',{name:'Slå på lokalt minne'}).click();
  await page.locator('.slide.active [data-reveal="rationalize-two"]').click();await page.locator('.slide.active .j17-local-link').last().click();
  let frame=page.frameLocator('#jafla-drawer iframe');await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).items.some(x=>x.code==='radical'),key);
  await page.reload();await page.locator('#jump').selectOption('7');await page.locator('#jafla-launch').click();frame=page.frameLocator('#jafla-drawer iframe');
  await frame.getByRole('button',{name:'Träna med eget svar'}).click();await frame.getByRole('textbox').last().fill('1');await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();
  await frame.getByRole('button',{name:'Visa återblick'}).waitFor();await frame.getByRole('button',{name:'Visa återblick'}).click();assert.equal(await frame.locator('#feedback [data-j18-recall] math').count(),1);assert.equal(await frame.locator('#feedback [data-j18-recall] .j17-point').count(),1);
  await page.screenshot({path:'/tmp/j17-evidence/j18-ma3c.png',fullPage:true});
  await page.locator('#mode').click();assert(await page.locator('#jafla-drawer [data-j18-settings]').isHidden());await frame.locator('[data-j18-recall]').waitFor({state:'detached'});
  assert.equal(await page.evaluate(()=>localStorage.getItem('jafla18.course.ma3c.v1')),null);
  if(!await page.locator('#jafla-drawer').isVisible())await page.locator('#jafla-launch').click();
  await page.locator('.slide.active .j17-local-link:visible').first().click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('jafla18.course.ma3c.v1'))?.items.some(x=>x.code==='exact7'));
  assert(await page.locator('#jafla-drawer [data-j18-course-settings]').isVisible());
  
  console.log('PASS J18 SI→Densitet restart, voluntary recall, classroom and deletion; Ma3c radical recall');
 }finally{if(ctx)await ctx.close();await fs.rm(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exit(1)});
