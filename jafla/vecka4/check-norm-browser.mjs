import {chromium,webkit} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('./norm-tasks.js',import.meta.url),'utf8'),ctx);
const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874';
const browser=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();
let count=0;
try{
 for(const width of [390,768,1280,1920]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const lesson of ctx.J15NormTasks.lessons){
   await page.goto(origin+'/'+lesson.path,{waitUntil:'domcontentloaded'});
   const open=page.locator('#j15-open[data-jafla-source-help]');
   await open.waitFor();await page.waitForFunction(()=>!document.querySelector('#j15-open')?.disabled);
   await open.click();
   const panel=page.frameLocator('#j15-dialog iframe');
   await panel.locator('#context').filter({hasText:'Bild 1'}).waitFor();
   const concepts=panel.getByRole('combobox',{name:'Sök bland lektionens begrepp'});
   await concepts.waitFor();await concepts.focus();
   const suggestions=panel.locator('#norm-concept-options [role=option]');
   await suggestions.first().waitFor();assert((await suggestions.count())>=2,lesson.id+' begrepp');
   const term=await suggestions.first().innerText();await concepts.fill(term[0]);
   assert((await suggestions.count())>=1,lesson.id+' förslag vid en bokstav');
   assert.equal(await concepts.getAttribute('aria-expanded'),'true');
   await concepts.press('ArrowDown');await concepts.press('Enter');
   await panel.locator('#norm-concepts').getByRole('button',{name:'Visa i lektionen'}).waitFor();
   await concepts.fill('zzzzzz');assert.equal(await suggestions.count(),0);
   await concepts.press('Escape');assert.equal(await concepts.getAttribute('aria-expanded'),'false');
   await panel.locator('[data-mode=practice]').click();
   const practice=panel.frameLocator('#practice-host iframe');
   await practice.locator('#visual svg').waitFor();
   const input=practice.locator('#answer');
   const expected=await practice.locator('body').evaluate(()=>q.expected);
   const options=await practice.locator('#options input').count();
   if(options){const correct=await practice.locator('body').evaluate(()=>q.correct);await practice.locator('#options input').nth(correct).check();}
   else {await input.fill(expected);assert((await practice.locator('#preview').innerHTML()).length>0,lesson.id+' matematikförhandsvisning');}
   await practice.locator('#check').click();
   await practice.locator('#feedback').filter({hasText:/^(Rätt!|Valet stämmer\.)/}).waitFor();
   assert(await practice.locator('#check').isDisabled(),lesson.id+' korrekt svar');
   if(lesson.id==='live-norm-enhetscirkel'){
    await page.locator('#tab-challenge').click();
    await panel.locator('#guard').waitFor({state:'visible'});
    assert(await panel.locator('[data-mode=practice]').isDisabled(),'Snabbkoll ska vara skyddad');
    await page.locator('#tab-train').click();await panel.locator('#guard').waitFor({state:'hidden'});
    assert(!(await panel.locator('[data-mode=practice]').isDisabled()),'Övningsstöd ska återställas');
   }
   assert.deepEqual(errors,[],lesson.id+' webbläsarfel');
   count++;
  }
  await page.close();
 }
}finally{await browser.close()}
console.log('PASS',count,'Jafla-vyer med begrepp, figur och matematikfält');
