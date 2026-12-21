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
  if(!await page.locator('link[rel=stylesheet][href*="_shared/lesson.css"]').evaluate(el=>!!el.sheet))throw Error('Stilmall saknas');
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
   const checkMathBounds=async()=>{if(!['compton-parbildning-annihilation','rontgen','atomens-elektronstruktur','kvanttal-pauliprincipen'].includes(slug))return;
    const clipped=await page.locator('.slide.active').evaluate(el=>[...el.querySelectorAll('math > mrow')].filter(m=>!m.closest('svg')&&m.getClientRects().length&&m.getBoundingClientRect().width>0).flatMap(m=>{const r=m.getBoundingClientRect(),card=m.closest('.card,.question,.model-result'),bounds=card?card.getBoundingClientRect():el.getBoundingClientRect();return r.left<bounds.left-1||r.right>bounds.right+1?[m.textContent]:[]}));
    if(clipped.length)throw Error(slug+' bild '+(i+1)+' MathML utanför svarsruta: '+JSON.stringify(clipped));
   };
   await checkMathBounds();
   const show=page.locator('.slide.active button.show');
   if(await show.count()){
    await show.first().click();
    if(!await page.locator('.slide.active .reveal').evaluateAll(els=>els.some(el=>getComputedStyle(el).display!=='none')))throw Error(`${slug} bild ${i+1}: svar saknas`);
    await checkMathBounds();
    await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}-svar.png`});
    if(slug==='rontgen'&&await show.count()>1){await show.nth(1).click();await checkMathBounds();await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-bild-${i+1}-svar2.png`});}
   }
   const model=page.locator('.slide.active .model');
   if(await model.count()){
    if(await model.locator('.model-result').isVisible())throw Error('Modellens svar syns före klick');
    const modelValues={'temperaturstralning':'6000','fotoelektrisk-effekt':'500','partiklars-vagegenskaper':'5','atomens-elektronstruktur':'3','kvanttal-pauliprincipen':'2','compton-parbildning-annihilation':'80'};
    await model.locator('input').fill(modelValues[slug]||'50');
    await model.locator('button').click();
    const result=await model.locator('.model-result').innerText();
    if(slug==='temperaturstralning'){
      const validate=async (temperature,expectedPeak)=>{
       await model.locator('input').fill(String(temperature));
       const resultMath=model.locator('.model-result math');
       if(await resultMath.count()!==4)throw Error('Wien: samtliga matematiska uttryck i svaret måste vara MathML');
       const read=await resultMath.nth(2).evaluate(el=>({numbers:[...el.querySelectorAll('mn')].map(e=>e.textContent),unit:el.querySelector(':scope > mrow > mi[mathvariant=normal]:last-child')?.textContent}));
       if(read.numbers.join(',')!==String(expectedPeak)||read.unit!=='nm')throw Error('Wien-modellen fel: '+JSON.stringify(read));
       if(await model.locator('output math mn').textContent()!==String(temperature))throw Error('Temperaturreglaget saknar korrekt MathML-värde');
       if(await model.locator('svg foreignObject math').count()!==3)throw Error('Matematiska grafetiketter saknar MathML');
      };
      for(const [t,p] of [[3000,966],[4500,644],[6000,483],[7000,414]])await validate(t,p);
      await validate(6000,483);
      if(await model.locator('.model-result').evaluate(el=>el.scrollWidth>el.clientWidth+1))throw Error('MathML-svaret ger horisontellt spill');
    }
    if(slug==='fotoelektrisk-effekt'){
      const ms=model.locator('.model-result math');const numbers=await ms.locator('mn').allTextContents();
      if(await ms.count()!==2||!numbers.includes('2,48')||!numbers.includes('0,48'))throw Error('Fotoeffektmodellen fel: '+JSON.stringify(numbers));
      if(await model.locator('output math mn').textContent()!=='500')throw Error('Fotoeffektreglagets MathML-värde fel');
      await model.locator('input').fill('750');
      if(!(await model.locator('.model-result').innerText()).includes('ingen fotoemission')||!(await ms.locator('mn').allTextContents()).includes('620'))throw Error('Tröskelvillkor eller MathML fel');
      // Verify the three nearest wavelengths on both sides of the model threshold.
      for(const [wavelength,energy,kinetic,emitted] of [['619','2,003','0,003',true],['620','2,000','0,000',true],['621','1,997',null,false]]){
        await model.locator('input').fill(wavelength);
        const shown=await ms.locator('mn').allTextContents();
        if(shown[0]!==energy||(kinetic!==null&&!shown.includes(kinetic)))throw Error('Felaktigt avrundad tröskelenergi: '+wavelength+' '+JSON.stringify(shown));
        if((await model.locator('[data-photoelectron]').count()===1)!==emitted)throw Error('Figuren motsäger tröskelvillkoret: '+wavelength);
        const feedback=await model.locator('.model-result').innerText();
        if(wavelength==='620'&&!feedback.includes('precis vid modellens tröskel'))throw Error('Tröskelfallet saknas');
        if(!emitted&&!feedback.includes('ingen fotoemission'))throw Error('Fel återkoppling under tröskeln');
        await checkMathBounds();
      }
      await model.locator('input').fill('500');
    }
    if(slug==='partiklars-vagegenskaper'){
      const ms=model.locator('.model-result math');
      if(await ms.count()!==4||!(await ms.locator('mn').allTextContents()).includes('0,15'))throw Error('de Broglie-modellen fel: '+result);
      if(await model.locator('output math msup').count()!==1)throw Error('Hastighetsreglagets tiopotens saknar MathML');
    }
    if(slug==='atomens-elektronstruktur'){const ms=model.locator('.model-result math');if(await ms.count()!==3||!(await ms.locator('mn').allTextContents()).includes('656'))throw Error('Balmer-modellen fel: '+result);}
    if(slug==='rontgen'){
      for(const [volt,expected] of [['20','0,0620'],['33','0,0376'],['100','0,0124']]){await model.locator('input').fill(volt);const ms=model.locator('.model-result math');if(!(await ms.locator('mn').allTextContents()).includes(expected))throw Error('Röntgenmodell: '+expected);if(await model.locator('output math mn').textContent()!==volt)throw Error('Spänningsreglage fel');}
      await model.locator('input').fill('33');
    }
    if(slug==='kvanttal-pauliprincipen'){
      for(const count of ['0','1','2','3']){await model.locator('input').fill(count);if(await model.locator('output math mn').textContent()!==count)throw Error('Pauli reglage fel');if(await model.locator('svg math mo').count()!==Math.min(Number(count),2))throw Error('Pauli: fel antal pilar');}
      if(!(await model.locator('.model-result').innerText()).includes('En tredje elektron'))throw Error('Pauli: gränsfallet fel');
      await model.locator('input').fill('2');
    }
    if(slug==='compton-parbildning-annihilation'){
      const ms=model.locator('.model-result math');if(await ms.count()!==3)throw Error('Compton: MathML saknas');
      for(const theta of ['30','80','150']){await model.locator('input').fill(theta);const v=await model.locator('svg').evaluate(svg=>{const p=s=>svg.querySelector(`[data-vector=${s}]`);const vec=(el)=>{const a=el.getPointAtLength(0),b=el.getPointAtLength(el.getTotalLength());return [b.x-a.x,b.y-a.y]};return [vec(p('incoming')),vec(p('photon')),vec(p('electron'))]});if(Math.abs(v[0][0]-v[1][0]-v[2][0])>.01||Math.abs(v[0][1]-v[1][1]-v[2][1])>.01)throw Error('Comptonvektorer fel');}
    }
    if(slug==='partiklars-vagegenskaper'){await model.locator('input').fill('1');const a=Number(await model.locator('[data-period]').getAttribute('data-period'));await model.locator('input').fill('10');const b=Number(await model.locator('[data-period]').getAttribute('data-period'));if(Math.abs(a/b-10)>1e-8)throw Error('Våglängdens längdskala fel');}
    if(slug==='atomens-elektronstruktur'){await model.locator('input').fill('3');const a=Number(await model.locator('[data-gap]').getAttribute('data-gap'));await model.locator('input').fill('6');const b=Number(await model.locator('[data-gap]').getAttribute('data-gap'));if(!(b>a))throw Error('Energiskillnad fel');}
    await checkMathBounds();
    await page.screenshot({fullPage:true,path:`${output}/${w}x${h}-modell-svar.png`});
   }
  }
  if(slug==='kvanttal-pauliprincipen'){const photo=page.locator('img[src*="Solvay_conference_1927"]');await photo.evaluate(async img=>{await img.decode();if(img.naturalWidth<100)throw Error('Solvayfoto saknas')});}
  if(/Skriv tillsammans|originalets|originalet|originallektionen|originalplaneringen|originalkartan|originalbladet/i.test(await page.locator('main').textContent()))throw Error('Interna anteckningar i elevtext');
  if(slug==='temperaturstralning'){
   const raw=await page.locator('main').evaluate(el=>{
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];
    while(n=walker.nextNode()){
      if(n.parentElement.closest('math,script,style'))continue;
      if(/λ|σ|[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹]|(?:\b[EMTfP]\s*[=≈]|\d+\s*(?:nm|K)\b)|W\/m/.test(n.nodeValue))fail.push(n.nodeValue.trim());
    }return fail;
   });
   if(raw.length)throw Error('Rå matematisk notation utanför MathML: '+JSON.stringify(raw));
   if(await page.locator('main math mfrac').count()<7)throw Error('Riktiga bråk saknas i härledningar');
   if(await page.locator('main math msup').count()<6)throw Error('Riktiga exponenter saknas');
  }
  if(['fotoelektrisk-effekt','partiklars-vagegenskaper'].includes(slug)){
   const raw=await page.locator('main').evaluate(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=walker.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/λ|[₀-₉ᵤₖₘᵢₙ⁰¹²³⁴⁵⁶⁷⁸⁹]|(?:\b[WfphE]\s*[=≈]|\d+\s*(?:nm|eV)\b)/.test(n.nodeValue))fail.push(n.nodeValue.trim());}return fail;});
   if(raw.length)throw Error('Rå matematisk notation: '+JSON.stringify(raw));
   if(await page.locator('main math mfrac').count()<3)throw Error('Semantiska bråk saknas');
  }
  if(['compton-parbildning-annihilation','rontgen','atomens-elektronstruktur','kvanttal-pauliprincipen'].includes(slug)){
   const raw=await page.locator('main').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,fail=[];while(n=w.nextNode()){if(n.parentElement.closest('math,script,style'))continue;if(/λ|ΔE|[₀-₉ₗₛₑₖₘᵢₙ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻½°]|\b[EWpnlfU]\s*[=≈]|\d+\s*(?:nm|kV|keV|MeV|eV)\b/.test(n.nodeValue))fail.push(n.nodeValue.trim())}return fail;});
   if(raw.length)throw Error('Rå matematisk notation: '+JSON.stringify(raw));
   if(await page.locator('main math').count()<10)throw Error('MathML saknas');
  }
  if(errors.length)throw Error(errors.join('\n'));
  await page.close();console.log(`${slug} ${w}x${h}: ${expected} bilder, svar och modell`);
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
