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
    if(!await page.locator('link[rel=stylesheet]').evaluate(el=>el.sheet))throw Error('Stilmall saknas');
    if(await page.locator('.slide.active').count()!==1)throw Error('Navigering saknas');
    for(let i=0;i<7;i++){
      await page.locator('.slide').evaluateAll((els,active)=>els.forEach((el,j)=>el.classList.toggle('active',j===active)),i);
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
        await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
      }
    }
    if(errors.length)throw Error(errors.join('\n'));
    await page.close();console.log(`${w}x${h}: CD-lektionens 7 bilder och svar kontrollerade`);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
