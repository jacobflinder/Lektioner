const {chromium}=require('playwright');
const path=require('path');
const fs=require('fs');
const slug=process.env.LESSON_SLUG||'temperaturstralning';
const expected=Number(process.env.SLIDE_COUNT||12);
(async()=>{
 const browser=await chromium.launch({headless:true});
 const output=process.env.QA_OUTPUT||`/tmp/fy2-${slug}-qa`;fs.mkdirSync(output,{recursive:true});
 const url=process.env.LESSON_URL||'file://'+path.resolve(__dirname,`../${slug}/index.html`);
 for(const [w,h] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
  const page=await browser.newPage({viewport:{width:w,height:h}});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
  if(await page.locator('.slide').count()!==expected)throw Error(`${slug}: fel antal bilder`);
  if(!await page.locator('link[rel=stylesheet]').evaluate(el=>!!el.sheet))throw Error('Stilmall saknas');
  for(let i=0;i<expected;i++){
   await page.locator('.slide').evaluateAll((els,active)=>els.forEach((el,j)=>el.classList.toggle('active',j===active)),i);
   const hidden=await page.locator('.slide.active .reveal').evaluateAll(els=>els.every(el=>getComputedStyle(el).display==='none'));
   if(!hidden)throw Error(`${slug} bild ${i+1}: svar syns före klick`);
   const width=await page.evaluate(()=>document.documentElement.scrollWidth);
   if(width>w+1)throw Error(`${slug} bild ${i+1}: horisontellt spill ${width} > ${w}`);
   const bounds=await page.locator('.slide.active').boundingBox();
   if(w>=1280&&bounds.height>h+3)throw Error(`${slug} bild ${i+1}: projektorscroll`);
   await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}.png`});
   const show=page.locator('.slide.active button.show');
   if(await show.count()){
    await show.first().click();
    if(!await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error(`${slug} bild ${i+1}: svar saknas`);
    await page.screenshot({path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
   }
   const model=page.locator('.slide.active .model');
   if(await model.count()){
    const modelValues={'temperaturstralning':'6000','fotoelektrisk-effekt':'500','partiklars-vagegenskaper':'5','atomens-elektronstruktur':'3','kvanttal-pauliprincipen':'2','compton-parbildning-annihilation':'80'};
    await model.locator('input').fill(modelValues[slug]||'50');
    await model.locator('button').click();
    const result=await model.locator('.model-result').innerText();
    if(slug==='temperaturstralning'&&!result.includes('483 nm'))throw Error(`Wien-modellen fel: ${result}`);
    if(slug==='fotoelektrisk-effekt'&&(!result.includes('2,48 eV')||!result.includes('0,48 eV')))throw Error(`Fotoeffektmodellen fel: ${result}`);
    if(slug==='partiklars-vagegenskaper'&&!result.includes('0,15 nm'))throw Error(`de Broglie-modellen fel: ${result}`);
    if(slug==='atomens-elektronstruktur'&&!result.includes('656 nm'))throw Error(`Balmer-modellen fel: ${result}`);
    await page.screenshot({path:`${output}/${w}x${h}-modell-svar.png`});
   }
  }
  if(errors.length)throw Error(errors.join('\n'));
  await page.close();console.log(`${slug} ${w}x${h}: ${expected} bilder, svar och modell`);
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
