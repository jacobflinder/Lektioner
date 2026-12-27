'use strict';
const assert=require('node:assert/strict'),pw=require('playwright');
const engine=pw[process.env.BROWSER||'chromium'];
const origin=process.env.FY_ORIGIN||'http://127.0.0.1:8123';
(async()=>{
 const browser=await engine.launch();
 try{
  for(const width of [390,768,1280,1920]){
   const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   const base=origin+'/fy1/kapitel-9/';
   try{
    await page.goto(base+'fusion-och-fission/karnmodell.html');
    for(const mode of ['fission','fusion']){
     await page.locator('[data-mode="'+mode+'"]').click();
     const setting=page.locator('#setting'),options=await setting.locator('option').all();
     for(const option of options){
      const value=await option.getAttribute('value');
      await setting.selectOption(value);
      const choices=page.locator('#answers button');
      for(let i=0;i<await choices.count();i++){
       await choices.nth(i).click();await page.locator('#run').click();
       assert(await page.locator('#result').isVisible());
       if(mode==='fission')assert.equal((await page.locator('#count mn').allTextContents()).join(','),[1,Number(value),Number(value)**2,Number(value)**3].join(','));
       await page.locator('#reaction-stage').focus();await page.keyboard.press('Home');const before=await page.locator('#reaction-drawing').innerHTML();
       await page.keyboard.press('ArrowRight');const middle=await page.locator('#reaction-drawing').innerHTML();
       await page.keyboard.press('ArrowRight');const after=await page.locator('#reaction-drawing').innerHTML();
       assert.notEqual(before,middle);assert.notEqual(middle,after);
       if(mode==='fission'||value==='high'){
        const sum=await page.locator('#reaction-drawing [data-mass]').evaluateAll(ns=>ns.reduce((a,n)=>[a[0]+Number(n.dataset.mass),a[1]+Number(n.dataset.charge)],[0,0]));
        assert.deepEqual(sum,mode==='fission'?[236,92]:[4,2]);
       }
       await page.locator('#reset').click();assert(await page.locator('#run').isDisabled());
      }
     }
    }
    await page.goto(base+'medicinska-metoder/medicinsk-modell.html');
    for(const [mode,correct] of [['xray',0],['ct',0],['mri',1],['pet',0],['gamma',0]]){
     await page.locator('[data-mode="'+mode+'"]').click();
     for(let choice=0;choice<3;choice++){
      await page.locator('#answers button').nth(choice).click();
      for(let step=1;step<=3;step++){await page.locator('#run').click();assert.equal(await page.locator('#step').innerText(),'Steg '+step+' av 3');}
      assert((await page.locator('#feedback').innerText()).startsWith(choice===correct?'Rätt':'Nej'));
      if(mode==='gamma'){
       const walls=await page.locator('#layer rect').count();assert(walls>=3);
       assert(await page.locator('#layer text').filter({hasText:'kollimator'}).isVisible());
      }
      await page.locator('#reset').click();assert(await page.locator('#run').isDisabled());
     }
    }
    await page.goto(base+'medicinska-metoder/dosmodell.html');
    for(const c of ['shallow','deep'])for(const m of ['electron','gamma','proton']){
     await page.locator('[data-case="'+c+'"]').click();await page.locator('[data-method="'+m+'"]').click();await page.locator('#run').click();
     assert.equal(await page.locator('#feedback').getAttribute('data-correct'),String(c==='shallow'?m==='electron':m==='proton'));
     await page.locator('#reset').click();assert(await page.locator('#run').isDisabled());
    }
    for(const slug of ['fusion-och-fission','medicinska-metoder']){
     await page.goto(base+slug+'/');await page.locator('#jump').selectOption('1');
     await page.locator('#repeatmode').click();assert.equal(await page.locator('#repeatmode').getAttribute('aria-pressed'),'true');
     await page.locator('#classmode').click();await page.locator('#pf-handle').click();await page.locator('#pf-toggle').click();
     assert.equal(await page.locator('#pf-value').innerText(),'20 %');
     await page.locator('#pf-range').fill('40');assert.equal(await page.locator('#pf-value').innerText(),'40 %');
     await page.locator('#pf-default').click();assert.equal(await page.locator('#pf-value').innerText(),'20 %');
     await page.locator('#pf-close').click();await page.locator('#pf-handle').click();await page.locator('#pf-toggle').click();await page.locator('#pf-close').click();
    }
    assert.deepEqual(errors,[]);console.log('PASS model, dos, visningslägen och fokus',width);
   }finally{await page.close()}
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
