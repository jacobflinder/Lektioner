const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_EXECUTABLE||undefined});
  const output=process.env.QA_OUTPUT||'/tmp/fy2-diffraktion-qa';fs.mkdirSync(output,{recursive:true});
  const url=process.env.LESSON_URL||'file://'+path.resolve(__dirname,'../index.html');
  const sizes=[[390,844],[768,1024],[1280,800],[1920,1080]];
  for(const [w,h] of sizes){
    const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
    if(await page.locator('.slide').count()!==10)throw Error('Fel antal bilder');
    for(let i=0;i<10;i++){
      await page.locator('.slide').nth(i).evaluate(el=>el.classList.add('active'));
      await page.locator('.slide').evaluateAll((els,active)=>els.forEach((el,j)=>el.classList.toggle('active',j===active)),i);
      if(await page.locator('.slide.active .reveal.show').count())throw Error('Facit visas för tidigt');
      const bounds=await page.locator('.slide.active').boundingBox();
      if(!bounds||bounds.width>w+1)throw Error(`Horisontellt spill i bild ${i+1}, ${w}`);
      if(w>=1280&&bounds.height>h+3)throw Error(`Projektorbild ${i+1} kräver scroll: ${bounds.height} > ${h}`);
      await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}.png`});
      if(i===3){
        const out=page.locator('#model-result');await page.locator('#mark-min').click();
        if(!await out.textContent().then(s=>s.includes('2,46 cm')))throw Error('Första minima vid startvärden fel');
        await page.locator('#width').fill('40');
        const v=await out.textContent();if(!v.includes('4,00 cm'))throw Error(`Reglage uppdaterar inte fysiken: ${v}`);
        await page.screenshot({path:`${output}/${w}x${h}-modell-markerad.png`});
      }
      const show=page.locator('.slide.active .show');if(await show.count()){await show.first().click();if(!await page.locator('.slide.active .reveal.show').count())throw Error(`Facit saknas i bild ${i+1}`);await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}-facit.png`})}
    }
    if(errors.length)throw Error(errors.join('\n'));
    await page.close();console.log(`${w}x${h}: 10 bilder, facit och modell kontrollerade`);
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
