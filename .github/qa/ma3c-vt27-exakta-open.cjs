const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
for(const engine of ['chromium','webkit'])for(const width of [320,1280]){
 const browser=await ({chromium,webkit}[engine]).launch();
 try{
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8123/mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');
  await page.locator('#jafla-launch').waitFor();
  await page.locator('#jump').selectOption('4');
  await page.getByRole('button',{name:'Vinkel 60°',exact:true}).click();
  await page.getByRole('button',{name:'Markera sidor för sin',exact:true}).click();
  assert.equal(await page.locator('.slide.active [data-exact-mark]').first().getAttribute('data-exact-mark'),'b');
  await page.getByRole('button',{name:'Vinkel 30°',exact:true}).click();
  assert.equal(await page.locator('.slide.active [data-exact-mark]').first().getAttribute('data-exact-mark'),'a');
  await page.locator('#jump').selectOption('6');
  for(let i=0;i<15;i++){
   await page.getByLabel('Välj tabellvärde').selectOption(String(i));
   await page.getByRole('button',{name:'Visa varför',exact:true}).click();
   assert(await page.locator('.exact-stage').isVisible());
   assert.equal(await page.locator('.exact-stage svg').count(),1);
   if(i===14)assert((await page.locator('.exact-stage').textContent()).includes('inte definierad'));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'table overflow '+i);
   await page.screenshot({path:'/tmp/exact-why-'+engine+'-'+width+'-'+i+'.png',fullPage:true});
  }
  for(let i=0;i<11;i++){
   await page.locator('#jump').selectOption(String(i));const active=page.locator('.slide.active');
   if(i===8){const reveal=active.locator('[data-reveal=triangle-exact]');assert(await reveal.isDisabled());await active.locator('[data-exact-attempt=correct]').click();assert(!(await reveal.isDisabled()));}
   for(const b of await active.locator('[data-reveal]').all())if(await b.isVisible()&&await b.getAttribute('aria-expanded')!=='true')await b.press('Enter');
   for(const d of await active.locator('details').all())if(await d.isVisible()&&!await d.evaluate(e=>e.open))await d.locator(':scope > summary').press('Enter');
   for(const b of await active.getByRole('button',{name:'Visa nästa beräkningsled',exact:true}).all())for(let n=0;n<12&&!await b.isDisabled();n++)await b.press('Enter');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'slide overflow '+i);
   await page.screenshot({path:'/tmp/exact-open-'+engine+'-'+width+'-'+i+'.png',fullPage:true});
  }
  await page.locator('#jump').selectOption('2');await page.locator('#jafla-launch').click();
  const frame=page.frameLocator('#jafla-drawer iframe');
  const input=frame.getByLabel('Fråga Jafla om lektionen');
  for(const term of ['Sidan 1','Sidan 2','Likbent triangel','Toppvinkeln 30°','Höjden √3','Pythagoras sats','Förlängning','Exakt svar','Komplementvinklar','Division med noll','Rotregler']){
   await input.fill(term);
   const option=frame.getByRole('option',{name:new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))});
   await option.first().click();
   assert(await frame.getByText(term,{exact:true}).count()>0,term);
  }
  await frame.getByRole('button',{name:'Träna med eget svar'}).click();
  const answer=frame.getByRole('textbox').last();await answer.fill('999');await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();
  assert(await frame.locator('#feedback').isVisible());
  assert.deepEqual(errors,[]);
  console.log('OPEN PASS',engine,width,'11 slides, 15 explanations and angle switching');
 }finally{await browser.close()}
}
})().catch(e=>{console.error(e);process.exitCode=1});
