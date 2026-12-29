const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');
(async()=>{
  const browser=await chromium.launch({headless:true});
  const output=process.env.QA_OUTPUT||'/tmp/fy2-brytning-qa';fs.mkdirSync(output,{recursive:true});
  const url=process.env.LESSON_URL||'file://'+path.resolve(__dirname,'../index.html');
  for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
    const page=await browser.newPage({viewport:{width:w,height:h}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
    if(await page.locator('.slide').count()!==12)throw Error('Fel antal bilder');
    if(!await page.locator('link[rel=stylesheet]').evaluateAll(els=>els.length>=2&&els.every(el=>!!el.sheet)))throw Error('Stilmall saknas');
    for(let i=0;i<12;i++){
      if(i>0)await page.locator('#next').click();
      if(await page.locator('#count').innerText()!==`${i+1} / 12`)throw Error('Navigering fel');
      if(await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error('Återkoppling syns för tidigt');
      const docWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
      if(docWidth>w+1)throw Error(`Horisontellt spill i bild ${i+1}: ${docWidth} > ${w}`);
      const bounds=await page.locator('.slide.active').boundingBox();
      if(w>=1280&&bounds.height>h+3)throw Error(`Projektorbild ${i+1} kräver scroll: ${bounds.height} > ${h}`);
      await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}.png`});
      const show=page.locator('.slide.active .show');
      if(await show.count()){
        await show.first().click();
        if(!await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error(`Återkoppling saknas i bild ${i+1}`);
        await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
      }
      const model=page.locator('.slide.active .model');
      if(await model.count()){
        const label=await model.locator('output math mn').textContent();
        if(label!=='35'||await model.locator('output math mo').textContent()!=='°')throw Error('Modellens startvinkel fel');
        await model.locator('input[type=range]').fill('50');
        if(await model.locator('output math mn').textContent()!=='50')throw Error('Reglaget fungerar inte');
        await model.locator('.model-answer').click();
        const result=await model.locator('.model-result').innerText();
        if(!(await model.locator('.model-result math mn').allTextContents()).includes('30,71'))throw Error(`Brytningsvinkel fel: ${result}`);
        await model.locator('input[type=range]').fill('0');if(!(await model.locator('.model-result').innerText()).includes('ändras inte riktningen'))throw Error('Vinkelrätt infall fel');
        await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-modell-svar.png`});
      }
    }
    const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/[₀-₉°]|\b(?:n|b)\s*[=≈]|\bc\/v\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});if(raw.length)throw Error('Rå matematik: '+JSON.stringify(raw));if(await page.locator('main math mfrac').count()<3)throw Error('Semantiska bråk saknas');if(errors.length)throw Error(errors.join('\n'));
    await page.close();console.log(`${w}x${h}: 12 bilder, facit och brytningsmodell kontrollerade`);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
