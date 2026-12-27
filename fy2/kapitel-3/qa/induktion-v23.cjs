const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();
 try {
  for(const [width,height] of [[375,812],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1920,1080]]){
   const page=await browser.newPage({viewport:{width,height}}),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('http://127.0.0.1:8790/fy2/kapitel-3/induktion/#fortsattning');
   assert.match(await page.locator('.slide.active h1').innerText(),/Induktionsströmmen/);
   await page.locator('#lenz-jamforelse > summary').click();
   for(const f of ['in','ut'])for(const change of ['up','down','same']){
    await page.selectOption('#lenz-ext',f);await page.selectOption('#lenz-change',change);
    // When the previous values didn't change, explicitly restart the stage.
    await page.locator('#lenz-ext').dispatchEvent('change');
    await page.locator('#lenz-jamforelse > button').click();
    await page.locator('#lenz-jamforelse > button').click();
    const actual=await page.locator('#lenz-v23-out').innerText();
    if(change==='same')assert.match(actual,/ingen inducerad/);
    else assert.match(actual,(change==='down'?f:f==='in'?'ut':'in')==='in'?/medurs/:/moturs/);
   }
   await page.evaluate(()=>Fy2Nav.go(22));
   await page.locator('#tangent-jamforelse > summary').click();
   await page.click('#ind-tangent-show');await page.locator('#tangent-voltage svg').waitFor();
   for(const name of ['0 s','0,5 s','1 s'])await page.locator('#tangent-quick').getByRole('button',{name,exact:true}).click();
   await page.evaluate(()=>Fy2Nav.go(11));await page.locator('#flode-cos > summary').click();
   await page.evaluate(()=>Fy2Nav.go(14));await page.locator('#ind-tva-satt > summary').click();
   assert.equal(await page.locator('#ind-tva-satt math').count(),8);
   for(const n of [0,5,6,7,9,11,13,14,15,17,18,20,22,23]){
    await page.evaluate(i=>Fy2Nav.go(i),n);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width '+width+' slide '+(n+1));
   }
   assert.deepEqual(errors,[]);
   await page.close();
   console.log('PASS induction v2–3',width,height);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
