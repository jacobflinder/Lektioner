'use strict';
// Kör från reporoten med webbserver på FY_ORIGIN. BROWSER väljer motor.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const map=require('../../jafla/vecka4/support-map.json');
const engine=process.env.BROWSER==='webkit'?webkit:chromium;
const origin=process.env.FY_ORIGIN||'http://127.0.0.1:8123';
async function run(){
 const browser=await engine.launch();
 try{
  for(const width of (process.env.FY_TOUCH_ONLY?[]:[390,1280])){
   const page=await browser.newPage({viewport:{width,height:900}});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   try{
    for(const id of ['fusion','medical']){
     const rows=map[id],slug=rows[0].sourcePath;
     await page.goto(origin+'/'+slug);
     const jump=page.locator('#jump');await page.locator('#j15-open:enabled').waitFor();
     await page.locator('#j15-open').click();
     const f=page.frameLocator('#j15-dialog>iframe');
     const context=i=>f.locator('#context').filter({hasText:'Bild '+(i+1)+' ·'}).waitFor();
     const input=f.locator('#jafla-free-question'),results=f.locator('.jafla-query-results');
     const mode=k=>f.locator('[data-mode="'+k+'"]'),msg=f.locator('#message');
     await context(0);
     for(const row of rows)for(const c of row.concepts||[]){
      // Start on a different slide, then choose the term with the keyboard.
      const other=row.index===0?1:0;await jump.selectOption(String(other));await context(other);
      await input.fill(c.term);const opt=f.locator('[role=option]').filter({hasText:c.term}).first();
      await opt.waitFor();await input.press('ArrowDown');await input.press('Enter');
      await results.getByText(c.definition,{exact:true}).waitFor();
      await results.getByText('Visa i lektionen',{exact:true}).click();
      await context(row.index);
      assert.equal(await jump.inputValue(),String(row.index),c.term+' navigation');
      await input.fill(c.question);await input.press('Enter');
      // A full question must lead to a relevant explanation or an explicit source choice.
      await results.locator('p,button,strong').first().waitFor();
      assert(!(await results.innerText()).includes('Jag hittar ingen tillräckligt säker'),c.term+' question');
      console.log('concept',id,width,c.term);
     }
     for(const row of rows.filter((r,i)=>id==='fusion'?[3,6,7].includes(i):[3,5,6,7].includes(i))){
      await jump.selectOption(String(row.index));await context(row.index);
      await mode('difficult').click();
      assert.match(await f.locator('header img').getAttribute('src'),/pose-1\.jpg$/);
      if(!(id==='fusion'&&row.index===7)){
       await msg.locator('#source-figure img').first().waitFor();
       const zoom=msg.getByRole('button',{name:'Förstora figur'}).first();
       await zoom.click();assert(await msg.locator('.jafla-figure-window.zoomed').first().isVisible());
       await msg.getByRole('button',{name:'Återställ figur'}).first().click();
      }
      const next=msg.locator('button').last(),attempt=msg.locator('textarea');
      assert(await next.isDisabled());await attempt.fill('Jag har försökt själv.');
      for(const s of row.support.stages){await next.click();assert((await msg.innerText()).includes(s.text||s));}
      assert(await next.isDisabled());
      if(id==='fusion'&&row.index===7)assert((await msg.innerText()).includes('3,27'));
      await mode('challenge').click();
      assert.match(await f.locator('header img').getAttribute('src'),/pose-2\.jpg$/);
      const detail=msg.locator('details');assert.equal(await detail.getAttribute('open'),null);
      await detail.locator('summary').click();assert.notEqual(await detail.getAttribute('open'),null);
      await mode('practice').click();
      await f.frameLocator('#practice-host .practice-view:not([hidden]) iframe').locator('#prompt').waitFor();
     }
     await jump.selectOption(String(rows.length-1));await context(rows.length-1);
     for(const k of ['difficult','explain','example','practice','test','challenge'])assert(await mode(k).isDisabled(),'protected '+k);
     await mode('summary').click();await msg.locator('p').first().waitFor();
     await f.locator('#close').click();await page.locator('#j15-dialog').waitFor({state:'hidden'});
    }
    assert.deepEqual(errors,[]);
   }finally{await page.close()}
  }
  const touch=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  try{
   await touch.goto(origin+'/fy1/kapitel-9/medicinska-metoder/');
   await touch.locator('#j15-open:enabled').tap();
   const f=touch.frameLocator('#j15-dialog>iframe');
   await f.locator('#jafla-free-question').fill('Kollimator');
   await f.locator('[role=option]').filter({hasText:'Kollimator'}).first().tap();
   await f.getByText('Visa i lektionen',{exact:true}).tap();
   await f.locator('#context').filter({hasText:'Bild 7 ·'}).waitFor();
   await f.locator('#close').tap();
   assert.equal(await touch.locator('#jump').inputValue(),'6');
  }finally{await touch.close()}
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
