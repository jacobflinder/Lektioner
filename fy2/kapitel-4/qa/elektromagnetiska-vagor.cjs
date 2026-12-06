const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
 const browser = await chromium.launch({headless:true});
 const qa='fy2-kap4-qa';fs.mkdirSync(qa,{recursive:true});
 const report=[];
 try {
 for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
  const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const base='http://127.0.0.1:8123';
  await page.goto(base+'/fy2/');await page.locator('a[href="kapitel-4/"]').click();
  await page.locator('a[href="elektromagnetiska-vagor/"]').click();
  assert.equal(await page.locator('.slide').count(),10);
  for(let i=0;i<10;i++){
   await page.locator('#jump').selectOption(String(i));
   const slide=page.locator('.slide').nth(i);
   assert(await slide.isVisible());
   assert.equal(await slide.locator('.answer:visible').count(),0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.screenshot({path:qa+'/'+w+'-'+(i+1)+'-before.png',fullPage:true,animations:'disabled'});
   for(const b of await slide.locator('.investigate').all()){await b.click();assert.equal(await slide.locator('.answer:visible').count(),0);}
   for(const b of await slide.locator('.reveal').all())await b.click();
   assert.equal(await slide.locator('.answer:visible').count(),await slide.locator('.answer').count());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   for(const math of await slide.locator('math:visible').all()){const b=await math.boundingBox();assert(b.x>=0&&b.x+b.width<=w+1);}
   const p=id=>page.locator(id);
   if(i===2){for(const r of [1,2,3]){await p('#distance').fill(String(r));assert(Math.abs(Number((await p('#intOut [data-value]').textContent()).replace(',','.'))-100/r**2)<.06);assert.equal(Number(await p('#sphere').getAttribute('r')),40*r);}}
   if(i===3){await p('[data-n="1.33"]').click();assert.equal(await p('#nOut [data-value]').textContent(),'1,33');assert.equal(await p('#vOut [data-value]').textContent(),'0,75');await p('[data-n="2.42"]').click();assert.equal(await p('#lambdaOut [data-value]').textContent(),'0,41');await p('#medium').fill('2');assert.equal(await p('#lambdaOut [data-value]').textContent(),'0,50');assert.equal(await p('#vOut [data-value]').textContent(),'0,50');const prev=await p('#mediumWave').getAttribute('d');await p('#wavePlay').click();await page.waitForTimeout(120);assert.notEqual(await p('#mediumWave').getAttribute('d'),prev);await p('#wavePlay').click();}
   if(i===4){const prev=await p('#eWave').getAttribute('d');await p('#emStep').click();assert.notEqual(await p('#eWave').getAttribute('d'),prev);await p('#emReset').click();assert.equal(await p('#eWave').getAttribute('d'),prev);}
   if(i===5){assert.equal(await p('#crossAfter').getAttribute('visibility'),'visible');await p('#pol').fill('90');assert.equal(await p('#polLight [data-value]').textContent(),'0,0');await p('#pol').fill('45');assert.equal(await p('#polLight [data-value]').textContent(),'50,0');}
   await page.screenshot({path:qa+'/'+w+'-'+(i+1)+'-after.png',fullPage:true,animations:'disabled'});
   if(w===1920)assert(await page.evaluate(()=>document.documentElement.scrollHeight)<=1080,'Projector slide '+(i+1));
  }
  const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/λ|[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]|\d+\s*(?:nm|THz|MHz|EHz|W|m²|%|°)|\b[cfInAP]\s*[≈=]/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});assert.deepEqual(raw,[],'Rå matematisk notation');
  assert.deepEqual(errors,[]);assert(await page.locator('#next').isDisabled());await page.locator('#prev').click();assert.equal(await page.locator('#counter').innerText(),'9 / 10');await page.locator('#resetAll').click();assert.equal(await page.locator('#counter').innerText(),'1 / 10');assert.equal(await page.locator('.answer:visible').count(),0);for(const id of ['#distance','#medium','#pol'])assert(await page.locator(id).isDisabled());
  report.push({viewport:[w,h],slides:10,passed:true});await page.close();
 }
 }finally{await browser.close();}
 fs.writeFileSync(qa+'/report.json',JSON.stringify(report,null,2));
 console.log(report);
})().catch(e=>{console.error(e);process.exit(1);});
