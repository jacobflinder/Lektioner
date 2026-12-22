const origin=process.env.JAFLA_V3_ORIGIN||'http://127.0.0.1:8790';
import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';
const b=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
try{
 const lessons=Object.entries(JSON.parse(fs.readFileSync(new URL('./support-map.json',import.meta.url)))).map(([id,slides])=>({id,path:slides[0].sourcePath,slides}));let count=0;
 for(const l of lessons){
  await p.goto(origin+'/'+l.path);await p.locator('#j15-open').click();
  const panel=p.frameLocator('#j15-dialog>iframe');await panel.locator('#context').filter({hasText:'Bild 1'}).waitFor();
  const expectedConcepts={materia:12,dos:10,trig:8,area:8,induktion:17,intro:6,lada:5,val:6}[l.id];await panel.getByRole('button',{name:'Alla begrepp',exact:true}).click();assert.equal(await panel.getByRole('option').count(),expectedConcepts,'concept coverage '+l.id);await panel.getByRole('button',{name:'Stäng listan',exact:true}).click();
  assert.equal(await panel.locator('[data-mode]').count(),8);
  await panel.getByRole('button',{name:'Förklara bilden',exact:true}).click();assert.ok((await panel.locator('#response').textContent()).length>100);
  await panel.getByRole('button',{name:'Egen uppgift',exact:true}).click();
  const frames=await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count();
  if(frames){
    const practice=panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe');
    await practice.locator('#prompt').waitFor();
    console.log(l.id,await practice.locator('#prompt').textContent());
    if(l.id==='materia'){
      const avatar=practice.locator('.avatar');
      const face=async n=>assert.match(await avatar.getAttribute('src'),new RegExp('pose-'+n+'\\.jpg$'));
      await face(2);
      for(const expected of [3,4,6]){
        await practice.locator('#options input').nth(1).check();
        await face(5);
        await practice.locator('#check').click();
        await face(expected);
        if(expected!==6)await practice.locator('#new').click();
      }
    }
  }
  for(let i=0;i<l.slides.length;i++){
   await p.locator('#jump').selectOption({index:i});
   await p.waitForTimeout(35);await panel.locator('#context').filter({hasText:'Bild '+(i+1)+' ·'}).waitFor();
   if(i>0)assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0,'old exercise removed on navigation');
   const protectedSlide=l.slides[i].protected;await panel.locator('#guard').waitFor({state:protectedSlide?'visible':'hidden'});
   if(protectedSlide){assert.ok(await panel.locator('[data-mode=practice]').isDisabled());await panel.locator('[data-mode=summary]').click();assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0)}
   else {await panel.locator('[data-mode=explain]').click();assert.ok((await panel.locator('#response').textContent()).length>80)}
   count++;
  }
  await panel.locator('#close').click();await p.locator('#j15-dialog').waitFor({state:'hidden'});
 }
 assert.deepEqual(errors,[]);console.log('PASS',count,'slide mappings, eight help modes, exercise reset and protected slides');
}finally{await b.close()}
));assert.ok(await avatar.evaluate(async img=>{if(!img.complete)await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('avatar image load timeout')),10000);img.addEventListener('load',()=>{clearTimeout(timer);resolve()},{once:true});img.addEventListener('error',()=>{clearTimeout(timer);reject(new Error('avatar image failed to load'))},{once:true})});if(typeof img.decode==='function')await img.decode();return img.complete&&img.naturalWidth>0}));};await face(2);for(const expected of [3,4,6]){await practice.locator('#options input').nth(1).check();await face(5);await practice.locator('#check').click();await face(expected);if(expected!==6)await practice.locator('#new').click();}}}
  for(let i=0;i<l.slides.length;i++){
   await p.locator('#jump').selectOption({index:i});
   await p.waitForTimeout(35);await panel.locator('#context').filter({hasText:'Bild '+(i+1)+' ·'}).waitFor();
   if(i>0)assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0,'old exercise removed on navigation');
   const protectedSlide=l.slides[i].protected;await panel.locator('#guard').waitFor({state:protectedSlide?'visible':'hidden'});
   if(protectedSlide){assert.ok(await panel.locator('[data-mode=practice]').isDisabled());await panel.locator('[data-mode=summary]').click();assert.equal(await panel.locator('#practice-host .practice-view:not([hidden]) iframe').count(),0)}
   else {await panel.locator('[data-mode=explain]').click();assert.ok((await panel.locator('#response').textContent()).length>80)}
   count++;
  }
  await panel.locator('#close').click();await p.locator('#j15-dialog').waitFor({state:'hidden'});
 }
 assert.deepEqual(errors,[]);console.log('PASS',count,'slide mappings, eight help modes, exercise reset and protected slides');
}finally{await b.close()}
