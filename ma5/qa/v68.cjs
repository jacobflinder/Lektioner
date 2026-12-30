'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const pw = require('playwright');
const lessons = ['1/mangder-grundbegrepp','1/mangdoperatorer','1/venndiagram','2/delbarhet-och-primtal','2/gemensamma-och-icke-gemensamma-faktorer','2/kongruens-och-modulorakning','2/talsystem-med-olika-baser'];
(async()=>{
 const browser=await pw[process.env.ENGINE||'chromium'].launch();
 try {
 const errors=[];
 for(const width of (process.env.WIDTH?[Number(process.env.WIDTH)]:[390,768,1280,1920])){
 const page=await browser.newPage({viewport:{width,height:width===390?844:width===1920?1080:800},reducedMotion:width===768?'reduce':'no-preference'});
 page.setDefaultTimeout(15000);
 page.on('pageerror',e=>errors.push(String(e)));
 for(const lesson of lessons){
 const url=(process.env.BASE||'http://127.0.0.1:8246')+'/ma5/kapitel-'+lesson+'/';
 await page.goto(url);
 const panel=page.frameLocator('[data-jafla-source-frame]');
 const slides=await page.locator('.slide').evaluateAll(list=>list.map(x=>x.id));
 const data=await page.locator('[data-jafla-guide]').evaluate(el=>JSON.parse(el.textContent));
 let checked=0;
 for(const id of slides){
 if(process.env.DEBUG_JV)console.log(width,lesson,id);
 await page.selectOption('#jump',id);
 await page.click('#j15-open');
 if(process.env.DEBUG_JV)console.log(await page.getAttribute('#j15-open','aria-expanded'),await panel.locator('#context').textContent(),await panel.locator('#message').innerText());
 await panel.locator('#context').filter({hasText:new RegExp('Bild '+(slides.indexOf(id)+1)+' ·')}).waitFor();
 if(!data[id] || id==='prova-varvtider'){
 assert.ok(['avslutning','prova-varvtider'].includes(id));
 assert.equal(await panel.locator('[data-jv]:visible').count(),0);
 await page.click('#j15-open');continue;
 }
 if(id===slides[0]){
 await panel.locator('[data-jv=point]').click();
 await page.click('[data-do=stop]');
 await page.click('#j15-open');
 }
 await panel.locator('[data-jv=demo]').click();
 for(const [i,[sel,q,a]] of data[id].entries()){
 for(const [state,t] of [q,a].entries()){
 await page.waitForTimeout(45);
 const issue=await page.evaluate(({id,sel,t,state})=>{
 let el=document.getElementById(id).querySelector(sel);
 if(!state)for(let p=el.parentElement;p;p=p.parentElement){
   if(p.matches('details:not([open])')&&!p.querySelector('summary').contains(el))el=p.querySelector('summary');
 }
 const bar=document.querySelector('#jv-bar'),ring=document.querySelector('#jv-ring');
 const rect=n=>n?.getBoundingClientRect(),r=rect(el),b=rect(bar),p=rect(ring);
 if(!r||!r.height||!r.width||ring.hidden||Math.abs(r.left-p.left)>1||Math.abs(r.bottom-p.bottom)>1||r.top< -1||r.bottom>b.top+1||r.right>innerWidth+1||r.left< -1||bar.scrollWidth>bar.clientWidth+1||bar.querySelector('span').textContent!==t)return [r,b,p,bar.querySelector('span').textContent];
 },{id,sel,t,state});
 if(issue){console.log('FAIL',width,lesson,id,i,state,sel,JSON.stringify(issue));errors.push([lesson,id,i,state]);}
 assert.equal(await page.isHidden('#jv-bar'),false,'Guide closed before step '+id+' '+i);
 if(process.env.SHOTS && !state){
 await page.waitForTimeout(350);
 await page.screenshot({path:process.env.SHOTS+'/'+width+'-'+lesson.slice(2,10)+'-'+id+'-'+i+'.png'});
 }
 await page.locator('[data-do=go]').evaluate(b=>b.click());
 checked++;
 }
 if(await page.isHidden('#jv-bar')) {
 assert.ok(i===data[id].length-1,'Guide closed before final step '+id);
 break;
 }
 }
 await page.keyboard.press('Escape');
 }
 console.log(width,lesson,checked);
 }
 await page.close();
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
