const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:process.env.FY2_BROWSER_CHANNEL});
 try{
 for(const width of [1440,1280,768,390]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 page.setDefaultTimeout(5000);
 await page.goto((process.env.FY2_URL||'http://127.0.0.1:8123/fy2/kapitel-3/')+'induktion/');
 await page.locator('#jafla-launch').waitFor();
 const slide=page.locator('.slide.active');
 assert.equal(await page.locator('#counter').innerText(),'1 / 14');
 for(const [n,k] of [[6,0],[7,2],[10,3],[12,0],[15,0],[16,4],[18,6],[21,3]]){
  await page.selectOption('#jump',String(n-1));
  if(n===6||n===12)await slide.locator('details.visual-demo summary').click();
  for(let i=0;i<k;i++)await slide.locator('.explain-steps button').first().click();
  assert.ok(await slide.locator('svg:visible').count(),String(n));
  if(n===21)assert.equal(await slide.locator('[data-interval]').count(),6);
  if(n===18)assert.match(await slide.innerText(),/Båda krafterna/);
  if(n===15)assert.equal(await slide.locator('.thirds svg').count(),3);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width '+width+' slide '+n);
  if(process.env.SHOTS)await slide.screenshot({path:process.env.SHOTS+'/'+width+'-'+n+'.png'});
 }
 await page.click('#j15-open');
 const panel=page.frameLocator('#j15-dialog iframe'),input=panel.locator('input[type=search]');
 for(const [term,match] of [['Varför blir det ingen spänning när magneten står still?','Magnet och spole'],['Virvelströmmar','Virvelströmmar'],['Area','Area'],['Flödesgraf','Flödesgraf'],['Vad säger Lenz lag?', 'Lenz lag']]){
  await input.fill(term);await input.press('Enter');
  await panel.locator('.jafla-query-results figure svg').waitFor();
  if(process.env.SHOTS&&match==='Magnet och spole')await panel.locator('.jafla-query-results').screenshot({path:process.env.SHOTS+'/'+width+'-guide.png'});
  assert.equal(await panel.locator('.jafla-query-results strong').innerText(),match);
  assert.equal(await page.locator('#counter').innerText(),'13 / 14');
 }
 assert.deepEqual(errors,[]);await page.close();
 console.log('PASS',width);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
