'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const html=path.resolve(__dirname,'../interferens-spalt-gitter/index.html');
const url=process.env.QA_URL||pathToFileURL(html).href;
// Käll- och bygganteckningar hör hemma i QA-dokumentation, inte i elevbilderna.
for(const file of [html,path.resolve(__dirname,'../elektromagnetiska-vagor/index.html')]){
 const markup=fs.readFileSync(file,'utf8')
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'')
  .replace(/<!--[\s\S]*?-->/g,'');
 assert.doesNotMatch(markup,/\b(?:Jacobs|originaldemo|originalexemplen|originalets ordning)\b/i,
  'Intern käll- eller författarnotis i elevmaterial: '+path.basename(path.dirname(file)));
}
assert.match(fs.readFileSync(html,'utf8'),/SOC-38484959/);
assert.match(fs.readFileSync(html,'utf8'),/https:\/\/youtu\.be\/wEeBNXoy29c/);
const out=process.env.QA_OUTPUT||path.resolve(process.cwd(),'fy2-kap4-interferens-qa');
fs.mkdirSync(out,{recursive:true});
const report=[];
const parseSv=s=>Number(s.match(/[0-9]+(?:,[0-9]+)?/)?.[0].replace(',','.')||'NaN');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.QA_USE_SYSTEM_CHROMIUM==='1'?{executablePath:'/usr/bin/chromium'}:{})});
 try{
 for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
  const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url);
  if(/^https?:/.test(url))await page.waitForFunction(()=>{const b=document.querySelector('button[data-jafla-source-help]');return b&&!b.disabled;});
  assert.equal(await page.locator('.slide').count(),10);
  for(let i=0;i<10;i++){
   await page.locator('#jump').selectOption(String(i));
   const slide=page.locator('.slide').nth(i);
   assert(await slide.isVisible());
   assert.equal(await slide.locator('.answer:visible').count(),0,'Premature answer on slide '+(i+1));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),'Horizontal overflow before: '+w+'/'+(i+1));
   await page.screenshot({path:path.join(out,w+'-'+String(i+1).padStart(2,'0')+'-before.png'),fullPage:true,animations:'disabled'});
   if(i===4){
    assert.equal(await page.locator('#simFigure').isVisible(),false);
    await page.locator('#showSim').click();
    assert(await page.locator('#simFigure').isVisible());
    const red=parseSv(await page.locator('#simStatus math').nth(1).locator('mn').last().textContent());
    assert(Math.abs(red-84.7)<1.0,'Red order1 position');
    await page.locator('[data-wavelength="532"]').click();
    const green=parseSv(await page.locator('#simStatus math').nth(1).locator('mn').last().textContent());
    assert(green<red&&Math.abs(green-67.3)<2,'Green order1 position');
    await page.locator('#density').fill('400');
    const wideD=parseSv(await page.locator('#simStatus math').nth(1).locator('mn').last().textContent());
    assert(wideD<green,'Smaller density means larger d and smaller x');
    await page.locator('[data-wavelength="650"]').click();
    await page.locator('#density').fill('800');
    assert.equal(await page.locator('#simDots circle').count(),3,'Only 0 and ±1 red maxima on bounded screen');
   }
   for(const button of await slide.locator('button.reveal').all())await button.click();
   assert.equal(await slide.locator('.answer:visible').count(),await slide.locator('.answer').count());
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow after: '+w+'/'+(i+1));
   for(const el of await slide.locator('.formula:visible').all()){
    const box=await el.boundingBox();
    assert(box && box.x>=-1 && box.x+box.width<=w+1,'Math box clipped: '+w+'/'+(i+1));
   }
   await page.screenshot({path:path.join(out,w+'-'+String(i+1).padStart(2,'0')+'-after.png'),fullPage:true,animations:'disabled'});
   if(w===1920)assert(await page.evaluate(()=>document.documentElement.scrollHeight)<=1080,'Projector height exceeds 1080 on slide '+(i+1));
  }
  const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/λ|α|Δs|[₀-₉]|\b[dkLx]\s*[=≈]|\d+\s*(?:nm|µm|cm|°)\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});assert.deepEqual(raw,[],'Rå matematisk notation');
  assert.deepEqual(errors,[]);
  assert(await page.locator('#next').isDisabled());
  await page.locator('#resetAll').click();
  assert.equal(await page.locator('#counter').innerText(),'1 / 10');
  assert.equal(await page.locator('.answer:visible').count(),0);
  assert.equal(await page.locator('#simFigure').isVisible(),false);
  assert.equal(await page.locator('#density').inputValue(),'600');
  report.push({viewport:[w,h],slides:10,passed:true});
  await page.close();
 }
 }finally{await browser.close();}
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));
 console.log(report);
})().catch(err=>{console.error(err);process.exit(1);});
