const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright'),fs=require('node:fs/promises');
(async()=>{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,browser=await engine.launch();
 try{for(const width of [390,768,1280,1920]){
  const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const base='http://127.0.0.1:8123/';
  for(const name of ['si-systemet','densitet']){
   await page.goto(base+'fy1/kapitel-2/'+name+'/');
   await page.locator('#jump').selectOption(name==='si-systemet'?'7':'3');
   await page.locator('#jf-start-guide').click();const host=page.locator('#fy1-kursstart-jafla');
   await host.getByRole('button',{name:'Öva själv'}).click();
   const input=host.getByRole('textbox',{name:'Beräkning'}),unit=host.getByLabel('Svarets enhet');
   await input.fill(name==='si-systemet'?'1 000':'2/3');await unit.selectOption(name==='si-systemet'?'cm³':'g');
   await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
   if(name==='si-systemet')assert.match(await host.locator('.jf-math-feedback').innerText(),/stämmer/);
   else {
    assert.match(await host.locator('.jf-math-feedback').innerText(),/delat densiteten/);
    await host.getByRole('button',{name:'Undersök mina mellanled'}).click();assert(await host.locator('.j15-diagnosis').isVisible());
    await host.getByRole('button',{name:'Pausa kontrollfrågorna'}).click();assert.equal(await input.inputValue(),'2/3');
    await host.getByText('Kontrollera min formelomskrivning',{exact:true}).click();
    const equations=host.getByLabel('Mina formelomskrivningar');await equations.fill('ρ=m/V\nm=ρ/V');await host.getByRole('button',{name:'Kontrollera mina ekvationer'}).click();assert.match(await host.innerText(),/Rad 2 har ändrat sambandet/);
    await equations.fill('ρ=m/V\nρV=m');await host.getByRole('button',{name:'Kontrollera mina ekvationer'}).click();assert.match(await host.innerText(),/Sambandet är bevarat på alla rader/);
    await input.fill('2×3');await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();assert.match(await host.locator('.jf-math-feedback').innerText(),/stämmer/);
   }
   await fs.mkdir('/tmp/j17-evidence',{recursive:true});await page.screenshot({path:'/tmp/j17-evidence/'+name+'-'+width+'.png',fullPage:true});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  await page.goto(base+'mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');
  await page.locator('#jafla-launch').waitFor();
  await page.locator('#jump').selectOption('2');
  await page.locator('#jafla-launch').click();
  const frame=page.frameLocator('#jafla-drawer iframe');
  await frame.getByRole('button',{name:'Träna med eget svar'}).click();
  const input=frame.getByRole('textbox').last();await input.fill('1/2');await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();
  assert.match(await frame.locator('#feedback').innerText(),/30°/);
  await input.fill('sqrt(2)/2');await frame.getByRole('button',{name:'Kontrollera',exact:true}).click();assert.match(await frame.locator('#feedback').innerText(),/Rätt/);
  await page.locator('#jump').selectOption('7');
  await page.locator('.slide.active [data-reveal="rationalize-two"]').click();
  await page.locator('.slide.active .j17-local-link').last().click();
  await frame.locator('#j17-local').waitFor();assert.match(await frame.locator('#j17-local').innerText(),/roten ur tre/);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();assert(await frame.locator('#j17-local math mfrac').count());
  assert.equal(await frame.locator('#j17-local .j17-point').count(),1);
  await page.screenshot({path:'/tmp/j17-evidence/exakta-'+width+'.png',fullPage:true});
  assert.deepEqual(errors,[]);await page.close();
 }}finally{await browser.close()}
 console.log('PASS J17 browser pilots');
})().catch(e=>{console.error(e);process.exit(1)});
