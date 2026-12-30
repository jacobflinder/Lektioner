const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const fs=require('node:fs/promises');
const base=process.env.FY1_BASE_URL||'http://127.0.0.1:8123';
(async()=>{
 const browser=await (process.env.BROWSER==='webkit'?webkit:chromium).launch();
 try {
  for(const name of ['si-systemet','densitet'])for(const width of [320,390,768,1280,1920]){
   const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'});
   const errors=[];const remote=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))remote.push(r.url())});
   await page.goto(base+'/fy1/kapitel-2/'+name+'/');
   const host=page.locator('#fy1-kursstart-jafla'), launch=page.locator('#jf-start-guide');
   const go=async n=>{await page.locator('#jump').selectOption(String(n-1));await page.waitForTimeout(20)};
   const open=async()=>{if(!await prompt.isVisible()){await launch.waitFor({state:'visible'});await launch.click();await prompt.waitFor({state:'visible',timeout:5000})}};
   const prompt=host.locator('#jafla-free-question');
   for(let n=1;n<=11;n++){await go(n);const blocked=n===11||(name==='si-systemet'&&n===9);assert.equal(await launch.isHidden(),blocked);assert(await host.isHidden());
    if(blocked)continue;
    assert.equal(await page.locator('header button[data-jafla-source-help]:visible').count(),0);
    await open();assert(await prompt.isVisible(),name+' '+width+' slide '+n);
    assert.equal(await host.getByRole('button',{name:'Jag fattar fortfarande inte',exact:true}).count(),0);
    await host.getByRole('button',{name:'Jag fattar inte',exact:true}).click();
    assert(await host.locator('.jf-art').first().isVisible());
    await host.getByRole('button',{name:'Jag fattar fortfarande inte',exact:true}).click();
    assert(await host.getByRole('button',{name:'Visa ett ännu enklare exempel',exact:true}).isVisible());
    const before=await host.innerText();
    await host.getByRole('button',{name:'Visa ett ännu enklare exempel',exact:true}).click();assert.notEqual(await host.innerText(),before);
    await host.getByRole('button',{name:'Öva själv'}).click();await host.getByRole('button',{name:'Jämför med förklaringen'}).click();assert(await host.getByRole('button',{name:'Jag vill försöka igen'}).isVisible());
    await host.getByRole('button',{name:'Jag kunde förklara'}).click();
    const overflowing=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1?[]:[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>innerWidth+1).slice(0,12).map(e=>[e.tagName,e.id,String(e.className),Math.round(e.getBoundingClientRect().right),e.textContent.slice(0,60)]));
    assert.deepEqual(overflowing,[],'overflow '+name+' '+width+' slide '+n);
   }
   await go(name==='si-systemet'?3:4);await open();
   await prompt.fill(name==='si-systemet'?'m':'rå');await host.getByRole('button',{name:'Hitta förklaring'}).click();
   assert.match(await host.innerText(),name==='si-systemet'?/meter.*milli/:/Densitet/i);
   await go(8);await open();
   await host.getByRole('button',{name:'Visa och förklara'}).click();
   assert(await host.getByRole('button',{name:'Visa varför',exact:true}).isVisible());
   await host.getByRole('button',{name:'Visa varför',exact:true}).click();
   const gesture=page.locator('.jf-gesture:visible');assert.equal(await gesture.count(),1);
   assert.equal(await gesture.evaluate(e=>getComputedStyle(e).animationName),'none','reduced motion is respected');
   assert(await host.locator('.jf-new-explanation .jf-gesture').isVisible());
   if([390,1280].includes(width)&&process.env.BROWSER!=='webkit'){
    await fs.mkdir('fy1-qa-screenshots/luna-chromium',{recursive:true});
    await host.screenshot({path:'fy1-qa-screenshots/luna-chromium/'+name+'-'+width+(width===390?'-repeatmode-':'-classmode-')+'pilot-jafla-pektext.png'});
   }
   await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
   assert(await host.locator('[data-jf-new=answer] .jf-gesture').isVisible());
   if([390,1280].includes(width)&&process.env.BROWSER!=='webkit'){
    await fs.mkdir('fy1-qa-screenshots/luna-chromium',{recursive:true});
    if(width===390)await page.locator('#repeatmode').click();
    await host.screenshot({path:'fy1-qa-screenshots/luna-chromium/'+name+'-'+width+(width===390?'-repeatmode-':'-classmode-')+'pilot-jafla.png'});
    if(width===390)await page.locator('#classmode').click();
   }
   await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   await page.locator('#reset').click();
   if(name==='si-systemet'){
    await page.locator('[data-shape="volume"]').click();
    const layers=page.locator('#dimension-layers');assert(await layers.isVisible());await layers.locator('summary').click();assert.equal(await layers.locator('svg > g').count(),1);
    await layers.locator('input').fill('10');assert.equal(await layers.locator('svg > g').count(),10);
    assert.equal(await page.locator('#dimension-model output').innerText(),'');
   }else{
    await page.locator('#density-reveal').click();await page.locator('#density-volume').fill('20');
    assert(await page.locator('[data-triangle]').isVisible());assert.match(await page.locator('#density-result').innerText(),/ΔV = 10 cm³.*Δm = 27 g/);
    await page.locator('#density-material').selectOption('water');assert(await page.locator('#density-comparison').isHidden());
    await page.locator('#density-reveal').click();assert.match(await page.locator('#density-comparison').textContent(),/Aluminium/);
   }
   await fs.mkdir('fy1-qa-screenshots/kursstart-jafla',{recursive:true});await page.screenshot({path:'fy1-qa-screenshots/kursstart-jafla/'+name+'-'+width+'.png',fullPage:true});
   await page.locator('#reset').click();assert(await launch.isVisible());assert(await host.isHidden());
   if([390,1280].includes(width)&&process.env.BROWSER!=='webkit'){
    await fs.mkdir('fy1-qa-screenshots/luna-chromium',{recursive:true});
    await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'fy1-qa-screenshots/luna-chromium/'+name+'-'+width+(width===390?'-repeatmode-':'-classmode-')+'pilot-jafla-enda-ingang.png',fullPage:true});
   }
   assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);await page.close();
  }
 }finally{await browser.close()}
 console.log('PASS Fy1 course start, local support, protected slides, replay, responsive, model comparisons')
})().catch(e=>{console.error(e);process.exit(1)});
