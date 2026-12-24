import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';
const origin=process.env.JAFLA_V4_ORIGIN||'http://127.0.0.1:8874',b=await(process.env.ENGINE==='webkit'?webkit:chromium).launch(),p=await b.newPage();const map=JSON.parse(fs.readFileSync(new URL('./support-map.json',import.meta.url)));let checks=0;
try{for(const width of [390,1280]){await p.setViewportSize({width,height:width===390?844:800});for(const [id,rows]of Object.entries(map)){
 await p.goto(origin+'/'+rows[0].sourcePath+'?larare=1');const mode=p.locator('#mode, #rep').first();const repetition=p.getByRole('button',{name:'Repetition',exact:true}),classroom=p.getByRole('button',{name:'Klassrum',exact:true});
 const controls=await mode.count()?[mode,mode]:await repetition.count()&&await classroom.count()?[repetition,classroom]:[null];
 for(const control of controls){
  if(control)await control.click();await p.locator('button[data-jafla-source-help],#j15-open').click();const panel=p.frameLocator('[data-jafla-source-dialog] iframe');await panel.locator('[data-mode=explain]').click();assert((await panel.locator('#message').textContent()).length>80);assert(await panel.locator('body').evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'helper width '+id+width);
  await panel.locator('#close').click();await p.locator('[data-jafla-source-dialog]').waitFor({state:'hidden'});assert(await p.locator('button[data-jafla-source-help],#j15-open').evaluate(e=>e===document.activeElement));checks++;
 }
}}console.log('PASS',checks,'available lesson-view/viewport combinations; classroom/repetition where offered, explanation, sizing and return focus');}finally{await b.close()}
