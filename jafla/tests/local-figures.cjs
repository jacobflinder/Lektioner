// Actual source-to-panel rendering: delayed labels, protected content, focus,
// tables, zoom and live models. No alternative lesson content is installed.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const origin=process.env.JAFLA_ORIGIN||'http://127.0.0.1:8875';
const widths=(process.env.WIDTHS||'390,768,1280,1920').split(',').map(Number);
const engine=process.env.BROWSER==='webkit'?webkit:chromium;
const cases=[
 ['mato1c/kapitel-4/ratvinkliga-trianglar','motstående katet',true,2],
 ['mato1c/kapitel-4/areasatsen','areasatsen',false,3],
 ['ma5/kapitel-1/kombinatorik-och-sannolikhetslara','fyrfältstabell',false,6],
 ['ma5/kapitel-1/ladprincipen','lådprincipen',false,2],
 ['fy1/kapitel-9/fusion-och-fission','kedjereaktion',false,null]
];
(async()=>{
 const browser=await engine.launch(process.env.BROWSER==='webkit'?{}:{executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox']});
 let checked=0;const inventory=[];
 try{for(const width of widths)for(const [path,question,v2,target] of cases){
  const context=await browser.newContext({viewport:{width,height:width>=1920?1080:width>=1280?800:900}});
  await context.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
  const page=await context.newPage();
  try{
   await page.goto(origin+'/'+path+'/',{waitUntil:'domcontentloaded'});
   await page.locator(v2?'#jafla-launch':'#j15-open').click();
   const panel=page.frameLocator(v2?'#jafla-drawer iframe':'#j15-dialog iframe');
   await panel.locator('#jafla-free-question').fill(question);
   await panel.getByRole('button',{name:'Hitta förklaring'}).click();
   const result=panel.locator('.jafla-query-results');
   await result.getByText(/Vilken av|Från bild|Visa i lektionen/).waitFor();
   const lessonButton=result.getByRole('button',{name:'Visa i lektionen'});
   if(await lessonButton.count())await lessonButton.click();
   if((await result.innerText()).includes('Vilken av')){
    const match=target?result.getByRole('button',{name:new RegExp('^Bild '+target+' ·')}):result.locator('button').first();
    await match.click();
   }
   await result.getByText(/Från bild/).waitFor();
   const imgs=panel.locator('.jafla-source-figures img');
   await imgs.first().waitFor();
   await imgs.first().evaluate(img=>img.decode());
   const snapshot=()=>imgs.evaluateAll(nodes=>nodes.map(img=>decodeURIComponent(img.src)).join('\n'));
   const currentSlide=page.locator('.slide.active').first();
   const source=currentSlide.locator('svg').first();
   if(await source.count()){
    const labels=await currentSlide.locator('svg foreignObject[data-del14-label]').evaluateAll(nodes=>nodes.filter(n=>n.getBoundingClientRect().width>0).map(n=>n.getAttribute('data-del14-label')));
    let copiedLabels=[];
    for(let attempt=0;attempt<160;attempt++){
     copiedLabels=await imgs.evaluateAll(nodes=>nodes.flatMap(img=>{
      if(!img.src.startsWith('data:image/svg+xml'))return [];
      const source=decodeURIComponent(img.src.slice(img.src.indexOf(',')+1));
      const parsed=new DOMParser().parseFromString(source,'image/svg+xml');
      return [...parsed.querySelectorAll('foreignObject')].map(node=>node.getAttribute('data-del14-label')||node.textContent.replace(/\\s+/g,' ').trim());
     }));
     if(labels.every(label=>copiedLabels.includes(label)))break;
     await page.waitForTimeout(25);
    }
    for(const label of labels)assert.ok(copiedLabels.includes(label),'MathML label '+label);
    // Change the visible source after the initial response, without a click.
    await source.evaluate(svg=>{
     svg.dataset.snapshotProbe='updated-without-click';
     const secret=document.createElementNS('http://www.w3.org/2000/svg','text');secret.classList.add('answer');secret.textContent='PROTECTED-FIGURE-PROBE';svg.append(secret);
    });
    await panel.locator('.jafla-source-figures').evaluate(async holder=>{for(let i=0;i<80;i++){if(decodeURIComponent(holder.querySelector('img').src).includes('updated-without-click'))return;await new Promise(r=>setTimeout(r,25))}throw Error('Live SVG update did not reach panel')});
    assert.ok(!(await snapshot()).includes('PROTECTED-FIGURE-PROBE'),'Hidden answer must not enter figure');
    // Source dimming must be independent from the help panel's focus block.
    await source.evaluate(svg=>{document.documentElement.dataset.pfEnabled='true';const block=svg.closest('[data-pf-block]');if(block)block.dataset.pfActive='false';svg.dataset.snapshotProbe='focus-check'});
    await page.waitForTimeout(100);
    const copy=await snapshot();
    const rootOpacity=copy.match(/<svg\b[^>]*style="[^"]*?opacity:\s*([^;]+);/);
    if(rootOpacity)assert.equal(Number(rootOpacity[1]),1,'Source focus must not be baked into copy');
   }
   if(path.includes('sannolikhetslara')){
    const markup=await snapshot();assert.match(markup,/<table\b/);assert.match(markup,/<mfrac\b/);assert.match(markup,/Med hänsyn till ordning/);assert.match(markup,/Utan hänsyn till ordning/);
    const sourceMath=await page.locator('.slide:visible table math').evaluateAll(nodes=>nodes.map(n=>n.textContent));
    assert.ok(sourceMath.length>=6,'Actual four-field formulas present');
    if(width>=768){
     const fits=await imgs.first().evaluate(img=>img.getBoundingClientRect().width<=img.closest('.jafla-figure-window').getBoundingClientRect().width+1);
     assert.ok(fits,'The complete four-field table must fit a wide view');
     const readable=await imgs.first().evaluate(img=>{
      const svg=new DOMParser().parseFromString(decodeURIComponent(img.src.split(',').slice(1).join(',')),'image/svg+xml');
      const view=svg.documentElement.getAttribute('viewBox').split(/[ ,]+/).map(Number);
      const scale=img.getBoundingClientRect().width/view[2];
      const formulas=[...svg.querySelectorAll('table math')];
      return formulas.length>=6&&formulas.every(math=>Number(math.getAttribute('style')?.match(/font-size:\s*([0-9.]+)px/)?.[1])*scale>=16);
     });assert.ok(readable,'Table formulas keep a readable base size');
    }
   }
   if(path.endsWith('ladprincipen')){
    const before=await snapshot();const controls=page.locator('#box-model button');
    await controls.first().click();await page.waitForTimeout(100);assert.notEqual(await snapshot(),before,'Box distribution follows its control');
    assert.equal(((await snapshot()).match(/<circle /g)||[]).length,3,'Three objects preserved');
   }
   const figures=await imgs.count();
   const holder=panel.locator('.jafla-source-figures');
   await holder.screenshot({path:'/tmp/jafla-figure-'+path.split('/').at(-1)+'-'+width+'.png'});
   const zoom=holder.getByRole('button',{name:'Förstora figur'}).first();await zoom.click();
   assert.ok(await holder.locator('.zoomed').count());
   if(await source.count()){
    await source.evaluate(svg=>svg.dataset.snapshotProbe='zoomed-update');await page.waitForTimeout(100);
    assert.ok((await snapshot()).includes('zoomed-update'),'Live update while zoomed');
    assert.ok(await holder.locator('.zoomed').count(),'Zoom persists across live update');
   }
   const zoomWidth=await imgs.first().evaluate(img=>img.getBoundingClientRect().width);assert.ok(zoomWidth>=850,'Enlarged image stays readable');
   await holder.getByRole('button',{name:'Återställ figur'}).first().click();
   assert.equal(await holder.locator('.zoomed').count(),0);
   const overflow=await panel.locator('body').evaluate(body=>body.scrollWidth>body.clientWidth+2);assert.equal(overflow,false,'No horizontal page overflow');
   inventory.push({width,path,figures,result:(await result.innerText()).split('\n')[0]});checked++;
   console.log('PASS figures',width,path,figures);
  }finally{await context.close()}
 }
 fs.writeFileSync('/tmp/jafla-figure-review-'+(process.env.BROWSER||'chromium')+'.json',JSON.stringify(inventory,null,2));
 console.log('PASS',checked,'rendered figure cases');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
