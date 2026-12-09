const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');
const lessons=['raknestuga-v7-v8','veckokoll-vagegenskaper','andra-chansen-em-vagor','veckokoll-fotoeffekt'];
(async()=>{
 const browser=await chromium.launch({headless:true});
 const output=process.env.QA_OUTPUT||'/tmp/fy2-support-qa';fs.mkdirSync(output,{recursive:true});
 for(const slug of lessons){
  const file=path.resolve(__dirname,`../${slug}/index.html`);if(!fs.existsSync(file))throw Error(`${slug}: lektionsfil saknas`);
  for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
   const page=await browser.newPage({viewport:{width:w,height:h}});const errors=[];
   page.on('pageerror',e=>errors.push(e.message));await page.goto('file://'+file);
   if(!await page.locator('link[rel=stylesheet][href*="_shared/lesson.css"]').evaluate(el=>!!el.sheet))throw Error(`${slug}: stilmall saknas`);
   const slides=await page.locator('.slide').count();if(slides!==5)throw Error(`${slug}: ${slides} bilder`);
   for(let i=0;i<slides;i++){
    if(i>0)await page.locator('#next').click();
    if(await page.locator('#count').innerText()!==`${i+1} / ${slides}`)throw Error('Navigering fel');
    const width=await page.evaluate(()=>document.documentElement.scrollWidth);
    if(width>w+1)throw Error(`${slug} bild ${i+1}: horisontellt spill ${width} > ${w}`);
    const bounds=await page.locator('.slide.active').boundingBox();
    if(w>=1280&&bounds.height>h+3)throw Error(`${slug} bild ${i+1}: projektorscroll`);
    await page.screenshot({fullPage:true,path:`${output}/${slug}-${w}x${h}-bild-${i+1}.png`});
   }
   if(/originalets|originalet|originallektionen|originalplaneringen|originalkartan|originalbladet/i.test(await page.locator('main').textContent()))throw Error('Interna anteckningar i elevtext');
   const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/[λΔα₀-₉ᵤₖ⁰¹²³⁴⁵⁶⁷⁸⁹°]|\b[WLdhfU]\s*[=≈]|\d+\s*(?:nm|mm)\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});if(raw.length)throw Error('Rå matematisk notation: '+JSON.stringify(raw));
   if(slug==='veckokoll-fotoeffekt'&&await page.locator('main math').count()<8)throw Error('MathML saknas');
   if(errors.length)throw Error(errors.join('\n'));
   await page.close();console.log(`${slug} ${w}x${h}: ${slides} bilder`);
  }
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
