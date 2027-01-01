const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const base=process.env.FY1_BASE_URL||'http://127.0.0.1:8123';
(async()=>{
 const browser=await (process.env.BROWSER==='webkit'?webkit:chromium).launch();
 try{
  for(const name of ['si-systemet','densitet']){
   const page=await browser.newPage({viewport:{width:1280,height:800}});
   const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(new URL(r.url()).origin!==new URL(base).origin&& !r.url().startsWith('data:'))external.push(r.url())});
   await page.goto(base+'/fy1/kapitel-2/'+name+'/');
   const host=page.locator('#fy1-kursstart-jafla');
   const open=()=>page.locator('#jf-start-guide').click();
   await open();
   const all=host.getByRole('button',{name:'Alla begrepp'});
   await all.click();
   const count=await host.getByRole('option').count();
   assert(count>= (name==='si-systemet'?48:19));
   for(let i=0;i<count;i++){
    const options=host.getByRole('option');
    if(!await options.count())await all.click();
    await options.nth(i).click();
    const result=host.locator('.jafla-query-results');
    assert(await result.locator('strong').isVisible());
    await result.locator('.jf-concept-why').waitFor({state:'visible'});
    assert((await result.locator('.jf-concept-why').innerText()).length>25);
    assert(await result.locator('.jf-concept-path span').count());
    await result.getByText('Förklara steg för steg').click();
    await result.getByText('Pröva en vanlig tolkning').click();
    await result.getByText('Jämför med förklaringen').click();
    const check=result.locator('details[data-reasoning] details details p');assert(await check.isVisible());assert((await check.innerText()).trim().length>0,'Kontrollfrågan måste ha ett faktiskt svar');
    assert(await result.locator('button').getByText('Visa i lektionen').count()||await result.getByRole('button',{name:'Visa i lektionen'}).count());
   }
   const input=host.locator('#jafla-free-question');
   for(const term of name==='si-systemet'?['m','M','ms','m/s','Mm/s','kelvin','värdesiffra']:['ρ','rho','rå','cm3','lutning']){
    await input.fill(term);
    await host.getByRole('button',{name:'Hitta förklaring'}).click();
    assert((await host.innerText()).length>40,term);
   }
   if(name==='si-systemet'){
    await page.locator('#jump').selectOption('7');await host.waitFor({state:'hidden'});await open();
    await page.getByRole('button',{name:'Hjälp mig med frågan på bilden'}).click();
    assert(await host.locator('.jf-si-question-art svg').isVisible());
    assert(await host.locator('math[aria-label="1 dm = 10 cm"]').count());
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert(await host.locator('math[aria-label="1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³"] mfrac').count()===0);
    assert(await host.locator('math[aria-label="1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³"] msup').count()>=3);
    assert(await host.locator('math[aria-label="1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³"] mi[mathvariant=normal]').count()>=4);
    await host.getByRole('button',{name:'Pröva själv'}).click();
    await host.getByRole('textbox',{name:'Beräkning'}).fill('100');
    await host.getByLabel('Svarets enhet').selectOption('cm³');
    await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await host.locator('.jf-math-feedback').innerText(),/tre faktorer/);
    await host.getByRole('textbox',{name:'Beräkning'}).fill('10^3');
    assert(await host.locator('.jf-math-preview math msup').count());
    await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await host.locator('.jf-math-feedback').innerText(),/värde och din enhet stämmer/);
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
    await page.locator('#jump').selectOption('7');
    await page.locator('[data-shape="volume"]').click();
    await open();
    await page.locator('.slide.active .side .jf-link').click();
    assert.match(await host.innerText(),/Varje kant är en decimeter/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert.match(await host.innerText(),/tio lager/i);
    assert(await host.locator('math[aria-label="1 dm³ = (10 cm)³ = 10³ cm³ = 1 000 cm³"]').count());
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   }
   if(name==='densitet'){
    await page.locator('#jump').selectOption('3');
    await host.waitFor({state:'hidden'});await open();
    await host.getByRole('button',{name:'Öva själv'}).click();
    const calc=host.getByRole('textbox',{name:'Beräkning'});
    await calc.fill('2/3');
    await host.getByLabel('Svarets enhet').selectOption('g');
    await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await host.locator('.jf-math-feedback').innerText(),/delat densiteten/);
    await calc.fill('2 × 3');
    await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await host.locator('.jf-math-feedback').innerText(),/värde och din enhet stämmer/);
    await host.getByRole('button',{name:'Ny uppgift'}).last().click();
    assert.match(await host.locator('.jf-math-pad').innerText(),/10ˣ/);
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
    await page.locator('#jump').selectOption('3');
    await host.waitFor({state:'hidden'});
    await open();
    await page.getByRole('button',{name:'Hjälp mig med frågan om liter och kubikcentimeter'}).click();
    assert.match(await host.locator('.jf-story').innerText(),/En liter är/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert.match(await host.locator('.jf-story').innerText(),/rader med[\s\S]*kuber/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert.match(await host.locator('.jf-story').innerText(),/tusendel av en liter/);
    assert.match(await host.locator('.jf-volume-equations').innerText(),/1000/);
    await host.getByRole('button',{name:'Tillbaka',exact:true}).click();
    assert.match(await host.locator('.jf-story').innerText(),/100\s+kuber/);
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
    await host.waitFor({state:'hidden'});await open();
    await host.getByRole('button',{name:'Visa och förklara'}).click();
    await host.getByRole('button',{name:'Visa varför',exact:true}).click();
    assert.match(await host.locator('.jf-story').innerText(),/Aluminium har alltså mer massa i samma volym/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    const story=host.locator('.jf-story');
    assert.match(await story.innerText(),/massan multiplicerar vi densiteten med volymen/);
    assert.match(await story.innerText(),/beräkna densiteten delar vi massan med volymen/);
    assert.match(await story.locator('figure').innerText(),/3 cm³ och 8,1 g/);
    const eq=await story.locator('math[display=block]').allTextContents();
    assert.equal(eq.length,2);
    assert.match(eq[0],/m=ρV=2,7g\/cm³·3cm³=8,1g/);
    assert.match(eq[1],/ρ=mV=8,1g3cm³=2,7g\/cm³/);
    assert.doesNotMatch(await story.innerText(),/Division med volymen ger just massan/);
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   }
   await page.locator('#jump').selectOption('7');
   const instruction=page.locator('.slide.active .body-copy');
   assert.match(await instruction.innerText(),/på projektorn/);
   assert.match(await instruction.innerText(),/Vid eget arbete efter genomgången/);
   assert(await page.locator('#jf-start-guide').isVisible(),'Jafla ska kännas igen även i klassrumsläget');
   if(name==='densitet'){
    assert.match(await instruction.innerText(),/Enskilt på papper/);
    assert.match(await instruction.innerText(),/Par.*Jämför era förutsägelser och motiveringar/s);
    assert.match(await instruction.innerText(),/Gemensamt.*Vi prövar modellen på projektorn/s);
   }

   if(name==='si-systemet')await page.locator('[data-shape="volume"]').click();
   await page.locator('#repeatmode').click();
   await page.locator('.slide.active .side .jf-link').waitFor({state:'visible'});
   await page.locator('#classmode').click();
   await open();
   await page.locator('.slide.active .side .jf-link').click();
   assert(await host.locator('.jf-art svg').isVisible());
   const gesture=page.locator('.jf-gesture');assert(await gesture.isVisible());
   assert.equal(await gesture.evaluate(e=>getComputedStyle(e).animationIterationCount),'1');
   assert.equal(await gesture.evaluate(e=>getComputedStyle(e).animationName),'jf-point-once');
   assert.equal(await page.locator('.jf-gesture:visible').count(),1);
   if(name==='si-systemet'){
    assert.match(await host.innerText(),/Förklara figuren eller tabellen/);
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert.match(await host.innerText(),/tio lager/i);
   }else{
    assert.match(await host.locator('.jf-cue').innerText(),/Titta först/);
    await host.getByRole('button',{name:'Visa varför',exact:true}).click();
    assert(await host.locator('.jf-new-explanation .jf-gesture').isVisible());
    await host.getByRole('button',{name:'Nästa steg',exact:true}).click();
    assert(await host.locator('[data-jf-new=answer] .jf-gesture').isVisible());
    assert.match(await host.innerText(),/27\s+extra grammen/);
   }
   await host.getByRole('button',{name:'Tillbaka',exact:true}).click();
   await host.getByRole('button',{name:'Visa igen',exact:true}).click();
   await host.locator('#jafla-free-question').fill(name==='si-systemet'?'area':'densitet');
   await host.getByRole('button',{name:'Hitta förklaring'}).click();
   await host.locator('.jf-concept-why').waitFor({state:'visible'});
   assert.match(await host.locator('.jf-concept-why').innerText(),name==='si-systemet'?/hundra kvadrater/:/fyra lika stora kuber/i);
   assert(await host.locator(name==='si-systemet'?'.jf-area-grid':'.jf-concept-art svg').isVisible());
   await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   // Astra regression: every question must open relevant authored help and point at newly revealed content.
   const cases=name==='si-systemet'?[
    ['3','Varför blir det 30 km?','Gör om tiden'],['3','Varför försvinner sekunderna?','Se enheterna'],
    ['2','Vad betyder M?','Läs prefixet'],['2','Vad betyder m?','Jämför positionen'],
    ['7','Varför blir det 1000 och inte 100?','Börja med en kant'],
    ['5','Varför räknas inte första nollan?','Visa platsvärdet'],['0','Är 10^-3 negativt?','Räkna tre faktorer tio'],
    ['6','Hur får man 5,2 mg?','Byt enhet'],
    ['2','Varför är m olika i ms och m/s?','Läs ms'],['5','Räknas sista nollan?','Jämför mätetalen']
   ]:[
    ['3','Hur många cm3 är en liter?','En liter är'],['7','Varför är lutningen densiteten?','Jämför två punkter'],
    ['7','Varför går linjen genom origo?','Noll volym'],['5','Hur får jag ut V?','Börja med definitionen'],
    ['3','Blir densiteten större om jag delar klossen?','Utgå från ett homogent material'],
    ['4','Hur gör man om g/cm3 till kg/m3?','Byt massa och volym'],['7','Varför är grafen brantare?','Samma volymändring'],
    ['3','Är det alltid den tyngsta som har högst densitet?','Jämför volymerna']
   ];
   for(let c=0;c<cases.length;c++){
    const [index,question,expected]=cases[c];await page.locator('#jump').selectOption(index);await open();
    const field=host.locator('#jafla-free-question');await field.fill(question);
    if(c%2)await field.press('Enter');else await host.getByRole('button',{name:'Hitta förklaring'}).click();
    assert((await host.locator('.jf-story').innerText()).includes(expected),question);
    if(question==='Är 10^-3 negativt?'){
     assert.match(await host.locator('.jf-current-step').innerText(),/Talet är positivt/);
     assert(await host.locator('.jf-current-step math mfrac').count());
     assert.match(await host.locator('.jf-current-step math').textContent(),/0,001/);
    }
    assert(await host.locator('.jf-new-explanation .jf-gesture').isVisible(),question);
    const next=host.getByRole('button',{name:'Nästa steg',exact:true});if(await next.count()){await next.click();assert(await host.locator('.jf-new-explanation .jf-gesture').isVisible());assert.equal(await host.locator('.jf-prior-step .jf-gesture').count(),0)}
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   }
   if(name==='si-systemet'){
    await page.locator('#jump').selectOption('6');await open();await host.getByRole('button',{name:'Öva själv'}).click();
    for(let n=0;n<3;n++){
     const question=await host.locator('.jf-math-preview').evaluate(el=>[...el.parentElement.querySelectorAll('p math')].map(x=>x.getAttribute('aria-label')).find(x=>x&&x.endsWith(' g')));
     assert.match(question,/^\d+(?:,\d+)? g$/);
     const expected=1000*Number(question.replace(' g','').replace(',','.'));
     assert(Number.isFinite(expected)&&expected>0,question);await host.getByRole('textbox',{name:'Beräkning'}).fill(String(Number(expected.toPrecision(10))).replace('.',','));
     await host.getByLabel('Svarets enhet').selectOption('mg');await host.getByRole('button',{name:'Kontrollera mitt svar'}).click();
     assert.match(await host.locator('.jf-math-feedback').innerText(),/värde och din enhet stämmer/);
     await host.getByRole('button',{name:'Ny uppgift'}).last().click()
    }
    await host.getByRole('button',{name:'Stäng Jafla – visuell handledning'}).click();
   }
   // The shared Jafla entry must close and remain unavailable during individual checks.
   const shared=page.locator('button[data-jafla-source-help]');
   await shared.waitFor({state:'attached',timeout:15000});
   assert(await shared.isHidden());
   await page.locator('#jump').selectOption('0');
   await page.locator('#jf-start-guide').waitFor({state:'visible'});
   await page.waitForFunction(()=>!document.querySelector('button[data-jafla-source-help]')?.disabled,{},{timeout:20000});
   await open();
   await host.getByText('Fler val',{exact:true}).click();
   await host.getByRole('button',{name:'Fler frågor till bilden'}).click();
   const sharedDialog=page.locator('[data-jafla-source-dialog]');
   await sharedDialog.waitFor({state:'visible'});
   for(const index of name==='si-systemet'?['8','10']:['10']){
    await page.locator('#jump').selectOption(index);
    await shared.waitFor({state:'hidden'});
    await sharedDialog.waitFor({state:'hidden'});
    assert(await host.isHidden());
    assert(await page.locator('#jf-start-guide').isHidden());
    assert.equal(await page.locator('html').getAttribute('data-fy1-protected'),'');
   }
   await page.locator('#jump').selectOption('0');
   await page.locator('#jf-start-guide').waitFor({state:'visible'});
   assert(await host.isHidden());
   await page.locator('#jump').focus();
   await page.keyboard.press('End');
   await page.keyboard.press('Home');
   await page.getByRole('button',{name:'Återställ bilden'}).click();
   assert.deepEqual(errors,[]);assert.deepEqual(external,[],'Lokalt stöd ska fungera utan externa anrop');
   const sizes=await page.evaluate(()=>performance.getEntriesByType('resource').reduce((a,r)=>a+ r.transferSize,0));
   console.log(name+' browser resource transfer bytes (inklusive lokalt stöd och cache): '+sizes);
   await page.close();
  }
 }finally{await browser.close()}
 console.log('PASS independent course-start concept explanations and guided steps');
})().catch(e=>{console.error(e);process.exit(1)});
