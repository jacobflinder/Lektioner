const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');

(async()=>{
  const browser=await chromium.launch({headless:true});
  const output=process.env.QA_OUTPUT||'/tmp/fy2-cd-qa';
  fs.mkdirSync(output,{recursive:true});
  const url=process.env.LESSON_URL||'file://'+path.resolve(__dirname,'../index.html');
  for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
    const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url);
    if(await page.locator('.slide').count()!==7)throw Error('Fel antal bilder');
    if(!await page.locator('link[rel=stylesheet][href*="_shared/lesson.css"]').evaluate(el=>el.sheet))throw Error('Stilmall saknas');
    if(await page.locator('.slide.active').count()!==1)throw Error('Navigering saknas');
    for(let i=0;i<7;i++){
      if(i>0)await page.locator('#next').click();
      if(await page.locator('#count').textContent()!==`${i+1} / 7`)throw Error('Navigering fel');
      if(await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error('Svar syns för tidigt');
      const docWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
      if(docWidth>w+1)throw Error(`Horisontellt spill i bild ${i+1}: ${docWidth} > ${w}`);
      const bounds=await page.locator('.slide.active').boundingBox();
      if(w>=1280&&bounds.height>h+3)throw Error(`Projektorbild ${i+1} kräver scroll: ${bounds.height} > ${h}`);
      await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}.png`});
      const show=page.locator('.slide.active .show');
      if(await show.count()){
        await show.first().click();
        if(!await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error(`Svar saknas i bild ${i+1}`);
        if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('Horisontellt spill i facit');
        await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
      }
    }
    if(/originalets|originalet|mindmap|utkast/i.test(await page.locator('main').textContent()))throw Error('Interna anteckningar i elevtext');
    const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/[λΔα₀-₉ᵤₖ⁰¹²³⁴⁵⁶⁷⁸⁹°]|\b[WLdhfU]\s*[=≈]|\d+\s*(?:nm|mm)\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});if(raw.length)throw Error('Rå matematisk notation: '+JSON.stringify(raw));
    if(await page.locator('main math mfrac').count()<7)throw Error('Semantiska bråk saknas');
    if(errors.length)throw Error(errors.join('\n'));
    await page.close();console.log(`${w}x${h}: CD-lektionens 7 bilder och svar kontrollerade`);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
