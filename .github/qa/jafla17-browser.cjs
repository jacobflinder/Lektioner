const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright'),fs=require('node:fs/promises');
(async()=>{
 const engine=process.env.BROWSER==='webkit'?webkit:chromium,browser=await engine.launch();
 try{for(const width of [390,768,1280,1920]){
  const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'}),errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{const url=r.url();if(!url.startsWith('http://127.0.0.1:8123/')&&!/^(data:|blob:|about:)/.test(url))external.push(url)});
  const base='http://127.0.0.1:8123/';
  for(const name of ['si-systemet','densitet']){
   await page.goto(base+'fy1/kapitel-2/'+name+'/');
   await page.locator('#jump').selectOption(name==='si-systemet'?'3':'3');
   assert.equal(await page.locator('#stage math mfrac').evaluateAll(nodes=>nodes.filter(n=>[...n.querySelectorAll('mi')].length>0&&[...n.querySelectorAll('mi')].every(m=>m.getAttribute('mathvariant')==='normal')&&[...n.querySelectorAll('mn')].every(m=>m.closest('msup'))&&!n.querySelector('mo')).length),0);
   if(name==='si-systemet'){
    await page.locator('#jump').selectOption('0');
    await page.locator('#jf-start-guide').click();const guide=page.locator('#fy1-kursstart-jafla');
    await guide.getByRole('button',{name:'Öva själv'}).click();
    const answer=guide.getByRole('textbox',{name:'Beräkning'});
    assert.equal(await guide.getByLabel('Svarets enhet').count(),0,'Rena tal ska sakna enhetsväljare');
    await answer.fill('100');
    assert.doesNotMatch(await guide.locator('.jf-math-preview').innerText(),/cm|kg/);
    await guide.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await guide.locator('.jf-math-feedback').textContent(),/3 faktorer 10/);
    await answer.fill('1000');await guide.getByRole('button',{name:'Kontrollera mitt svar'}).click();
    assert.match(await guide.locator('.jf-math-feedback').innerText(),/Ditt värde stämmer/);
    await guide.getByRole('button',{name:'Ny uppgift',exact:true}).click();
    assert.equal(await guide.getByLabel('Svarets enhet').count(),0);
    await page.goto(base+'fy1/kapitel-2/si-systemet/');
   }
   if(name==='densitet'){
    await page.locator('#jump').selectOption('5');
    await page.locator('#jf-start-guide').click();
    const guide=page.locator('#fy1-kursstart-jafla');
    await guide.getByRole('button',{name:'Visa och förklara',exact:true}).click();
    const equation=guide.locator('.jf-art math').last();
    assert(await equation.evaluate(e=>e.style.outline.includes('solid')),'Jafla ska markera den aktuella formeln');
    await guide.getByRole('button',{name:'Visa varför',exact:true}).click();
    await guide.getByRole('button',{name:'Nästa steg',exact:true}).click();
    await page.locator('#jump').selectOption('3');
    for(const mode of ['classmode','repeatmode']){
     await page.locator('#'+mode).click();
     await page.locator('#jump').selectOption('4');await page.locator('#reset').click();await page.locator('#step').click();
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Densitetens enhetskedjor ska rymmas på skärmen');
    }
    await page.locator('#classmode').click();
    await page.locator('#jump').selectOption('6');await page.locator('#step').click();
    const label=page.locator('#stage svg text').filter({hasText:'startavgift'});
    assert(await label.isVisible());
    const geometry=await label.evaluate(e=>({top:e.getBBox().y,baseline:Number(e.getAttribute('y'))}));
    assert(geometry.top>90 && geometry.baseline<118,'Startavgift ska ligga under grafen och över x-axeln');
   }
   await page.locator('#jump').selectOption(name==='si-systemet'?'7':'3');
   await page.locator('#jf-start-guide').click();const host=page.locator('#fy1-kursstart-jafla');
   await host.getByRole('button',{name:'Öva själv'}).click();
   const input=host.getByRole('textbox',{name:'Beräkning'}),unit=host.getByLabel('Svarets enhet');
   await input.fill(name==='si-systemet'?'1 000':'2/3');await unit.selectOption(name==='si-systemet'?'cm³':'g');
   const original=await input.inputValue(),originalUnit=await unit.inputValue();
   await host.getByRole('button',{name:'Jag fattar inte',exact:true}).click();
   await host.getByRole('button',{name:'Tillbaka till min uppgift'}).click();assert.equal(await input.inputValue(),original);assert.equal(await unit.inputValue(),originalUnit);
   assert.equal(await host.locator('.jf-math-preview math').count(),1);
   assert(await host.locator('.jf-math-preview math mi[mathvariant=normal]').count());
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
   assert.equal(await host.getByRole('button',{name:'Ny uppgift',exact:true}).count(),1);assert(await input.evaluate(e=>e.readOnly));
   await fs.mkdir('/tmp/j17-evidence',{recursive:true});await page.screenshot({path:'/tmp/j17-evidence/'+name+'-'+width+'.png',fullPage:true});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  await page.goto(base+'mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1');
  await page.locator('#jafla-launch').waitFor();
  // Check the fallback SVG and the rendered construction independently.
  const source=await fs.readFile('mato1c/kapitel-4/exakta-trigonometriska-varden/index.html','utf8');
  const triangleSlide=source.match(/<section[^>]*data-title="Den halva liksidiga triangeln"[\s\S]*?<\/section>/)?.[0];
  assert(triangleSlide,'Bilden med den liksidiga triangeln ska finnas');
  const match=triangleSlide.match(/class="triangle-outline" d="M (\d+) (\d+) L (\d+) (\d+) L (\d+) ([\d.]+) Z"/);
  assert(match,'Liksidig triangel ska ha mätbara hörn');
  const [,x1,y1,x2,y2,x3,y3]=match.map(Number);
  const lengths=[Math.hypot(x2-x1,y2-y1),Math.hypot(x3-x2,y3-y2),Math.hypot(x1-x3,y1-y3)];
  assert(Math.max(...lengths)/Math.min(...lengths)<1.001,'Reservfiguren ska vara liksidig');
  await page.locator('#jump').selectOption('3');
  const sides=await page.locator('.slide.active figure svg').evaluate(svg=>{
   const p=svg.querySelector('path'),l=p.getTotalLength(),pts=[0,1/3,2/3].map(t=>p.getPointAtLength(t*l));
   return pts.map((a,i)=>Math.hypot(a.x-pts[(i+1)%3].x,a.y-pts[(i+1)%3].y));
  });
  assert(Math.max(...sides)/Math.min(...sides)<1.002,'Den stegvisa triangeln ska vara liksidig');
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
  await frame.locator('#j17-local').waitFor();assert(await frame.locator('#actions').isHidden());assert.equal((await frame.locator('#exact-encouragement').innerText()).trim(),'');assert.match(await frame.locator('#j17-local').innerText(),/roten ur tre/i);assert.match(await frame.locator('#j17-local').innerText(),/skilt från noll/);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();assert(await frame.locator('#j17-local math mfrac').count());
  assert.equal(await frame.locator('#j17-local .j17-point').count(),1);
  const mathLayout=await frame.locator('#j17-local math').first().evaluate(math=>{
   const cell=math.parentElement, row=cell.parentElement;
   return {cell:cell.getBoundingClientRect().width,row:row.getBoundingClientRect().width,
    scroll:cell.scrollWidth,client:cell.clientWidth};
  });
  assert(mathLayout.cell>mathLayout.row*0.65,'Matematiska mellanled ska få plats bredvid avataren');
  assert(mathLayout.scroll<=mathLayout.client+2,'Ett kort bråk ska inte kräva rullning');
  await frame.locator('#j17-local').getByRole('button',{name:'Föregående steg'}).click();assert.equal(await frame.locator('#j17-local math mfrac').count(),0);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  await page.screenshot({path:'/tmp/j17-evidence/exakta-'+width+'.png',fullPage:true});
  await page.locator('#jump').selectOption('1');await frame.locator('#j17-local').waitFor({state:'detached'});
  assert(await frame.locator('#result').isHidden());assert(await frame.locator('#actions').isVisible());
  await page.locator('.slide.active').getByRole('button',{name:'Förklara figuren',exact:true}).click();
  await frame.locator('#j17-local').getByRole('heading',{name:'Förklara figuren'}).waitFor();
  await frame.locator('#j17-local svg').waitFor();
  assert.equal(await frame.locator('#j17-local [data-construction-mark]').count(),1);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  assert.equal(await frame.locator('#j17-local [data-construction-mark]').count(),1);
  assert.match(await frame.locator('#j17-local').innerText(),/diagonalen/i);
  await frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'}).click();
  assert.equal(await frame.locator('#j17-local [data-construction-mark]').count(),1);
  await frame.locator('#j17-local').getByRole('button',{name:'Föregående steg'}).click();
  await page.screenshot({path:'/tmp/j17-evidence/exakta-figur-'+width+'.png',fullPage:true});
  async function checkConstructionLabels(){
   for(let step=0;step<3;step++){
    const overlaps=await frame.locator('#j17-local svg').evaluate(svg=>{
     const mark=svg.querySelector('[data-construction-mark]');
     const start=mark.getPointAtLength(0),end=mark.getPointAtLength(mark.getTotalLength());
     return [...svg.querySelectorAll('text')].filter(label=>{
      const b=label.getBBox();
      return start.y>=b.y&&start.y<=b.y+b.height&&Math.min(start.x,end.x)<b.x+b.width&&Math.max(start.x,end.x)>b.x;
     }).map(label=>label.textContent);
    });
    assert.deepEqual(overlaps,[],'Peklinjen får inte täcka figurens etiketter');
    const next=frame.locator('#j17-local').getByRole('button',{name:'Nästa steg'});
    if(await next.isVisible())await next.click();else break;
   }
  }
  await frame.locator('#j17-local').getByRole('button',{name:'Börja om'}).click();
  await checkConstructionLabels();
  await frame.locator('#j17-local').getByRole('button',{name:'Tillbaka till Jafla'}).click();assert(await frame.locator('#actions').isVisible());
  await page.locator('#jump').selectOption('3');
  await page.locator('.slide.active').getByRole('button',{name:'Förklara figuren',exact:true}).click();
  await frame.locator('#j17-local svg').waitFor();
  await checkConstructionLabels();
  await frame.locator('#j17-local').getByRole('button',{name:'Tillbaka till Jafla'}).click();
  for(const i of [0,1,2,3,4,5,6,8,9]){
   await page.locator('#jump').selectOption(String(i));await frame.locator('#context').filter({hasText:'Bild '+(i+1)+' av '}).waitFor();
   const links=page.locator('.slide.active .j17-local-link:visible');
   for(let j=0;j<await links.count();j++){
    await links.nth(j).click();await frame.locator('#j17-local').waitFor();
    assert((await frame.locator('#j17-local').innerText()).length>40);
    if(i===8&&await links.nth(j).evaluate(e=>e.previousElementSibling?.textContent.includes('Vilken operation')))assert.match(await frame.locator('#j17-local').innerText(),/a ensam/);
    await frame.locator('#j17-local').getByRole('button',{name:'Tillbaka till Jafla'}).click();
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(external,[],'Piloten får inte skicka elevsvar eller ladda externa resurser');await page.close();
 }}finally{await browser.close()}
 console.log('PASS J17 browser pilots');
})().catch(e=>{console.error(e);process.exit(1)});
