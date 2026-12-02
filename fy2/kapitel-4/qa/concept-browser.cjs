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
   if(i>0)await page.locator('#next').click();
   if(await page.locator('#count').innerText()!==`${i+1} / ${expected}`)throw Error('Navigering fel');
   const hidden=await page.locator('.slide.active .reveal').evaluateAll(els=>els.every(el=>getComputedStyle(el).display==='none'));
   if(!hidden)throw Error(`${slug} bild ${i+1}: svar syns före klick`);
   const width=await page.evaluate(()=>document.documentElement.scrollWidth);
   if(width>w+1)throw Error(`${slug} bild ${i+1}: horisontellt spill ${width} > ${w}`);
   const bounds=await page.locator('.slide.active').boundingBox();
   if(w>=1280&&bounds.height>h+3)throw Error(`${slug} bild ${i+1}: projektorscroll`);
   await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}.png`});
   const show=page.locator('.slide.active button.show');
   if(await show.count()){
    await show.first().click();
    if(!await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error(`${slug} bild ${i+1}: svar saknas`);
    await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
   }
   const model=page.locator('.slide.active .model');
   if(await model.count()){
    if(await model.locator('.model-result').isVisible())throw Error('Modellens svar syns före klick');
    const modelValues={'temperaturstralning':'6000','fotoelektrisk-effekt':'500','partiklars-vagegenskaper':'5','atomens-elektronstruktur':'3','kvanttal-pauliprincipen':'2','compton-parbildning-annihilation':'80'};
    await model.locator('input').fill(modelValues[slug]||'50');
    await model.locator('button').click();
    const result=await model.locator('.model-result').innerText();
    if(slug==='temperaturstralning'&&!result.includes('483 nm'))throw Error(`Wien-modellen fel: ${result}`);
    if(slug==='fotoelektrisk-effekt'&&(!result.includes('2,48 eV')||!result.includes('0,48 eV')))throw Error(`Fotoeffektmodellen fel: ${result}`);
    if(slug==='partiklars-vagegenskaper'&&!result.includes('0,15 nm'))throw Error(`de Broglie-modellen fel: ${result}`);
    if(slug==='atomens-elektronstruktur'&&!result.includes('656 nm'))throw Error(`Balmer-modellen fel: ${result}`);
    if(slug==='compton-parbildning-annihilation'){
      for(const theta of ['30','80','150']){await model.locator('input').fill(theta);const v=await model.locator('svg').evaluate(svg=>{const p=s=>svg.querySelector(`[data-vector=${s}]`);const vec=(el)=>{const a=el.getPointAtLength(0),b=el.getPointAtLength(el.getTotalLength());return [b.x-a.x,b.y-a.y]};return [vec(p('incoming')),vec(p('photon')),vec(p('electron'))]});if(Math.abs(v[0][0]-v[1][0]-v[2][0])>.01||Math.abs(v[0][1]-v[1][1]-v[2][1])>.01)throw Error('Comptonvektorer fel');}
    }
    if(slug==='partiklars-vagegenskaper'){await model.locator('input').fill('1');const a=Number(await model.locator('[data-period]').getAttribute('data-period'));await model.locator('input').fill('10');const b=Number(await model.locator('[data-period]').getAttribute('data-period'));if(Math.abs(a/b-10)>1e-8)throw Error('Våglängdens längdskala fel');}
    if(slug==='atomens-elektronstruktur'){await model.locator('input').fill('3');const a=Number(await model.locator('[data-gap]').getAttribute('data-gap'));await model.locator('input').fill('6');const b=Number(await model.locator('[data-gap]').getAttribute('data-gap'));if(!(b>a))throw Error('Energiskillnad fel');}
    await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-modell-svar.png`});
   }
  }
  if(slug==='kvanttal-pauliprincipen'){const photo=page.locator('img[src*="Solvay_conference_1927"]');await photo.evaluate(async img=>{await img.decode();if(img.naturalWidth<100)throw Error('Solvayfoto saknas')});}
  if(slug!=='grupparbete' && /Skriv tillsammans|originalets|originalet|originallektionen|originalplaneringen|originalkartan|originalbladet/i.test(await page.locator('main').textContent()))throw Error('Interna anteckningar i elevtext');
  if(errors.length)throw Error(errors.join('\n'));
  await page.close();console.log(`${slug} ${w}x${h}: ${expected} bilder, svar och modell`);
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
