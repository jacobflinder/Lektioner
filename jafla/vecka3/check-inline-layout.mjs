import {chromium,webkit} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';
const b=await (process.env.ENGINE==='webkit'?webkit:chromium).launch();const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
const origin=process.env.JAFLA_V3_ORIGIN||'http://127.0.0.1:8790';
const map=JSON.parse(fs.readFileSync(new URL('./support-map.json',import.meta.url)));
try{let count=0;for(const width of [390,768,1280]){
 await p.setViewportSize({width,height:900});
 for(const [id,rows] of Object.entries(map)){
  await p.goto(origin+'/'+rows[0].sourcePath);assert.equal(await p.locator('#j15-open').textContent(),'Jafla');await p.locator('#j15-open').click();
  const panel=p.frameLocator('#j15-dialog>iframe');await panel.locator('#context').filter({hasText:'Bild 1 ·'}).waitFor();await panel.locator('[data-mode=explain]').click();await p.waitForTimeout(100);
  await p.waitForFunction(()=>{const f=document.querySelector('#j15-dialog iframe'),main=f?.contentDocument?.querySelector('main');return !!main&&f.getBoundingClientRect().height>=Math.ceil(main.getBoundingClientRect().bottom+f.contentWindow.scrollY)},{},{timeout:5000});
  const metrics=await p.evaluate(()=>{const box=document.querySelector('#j15-dialog'),main=document.querySelector('main'),f=box.querySelector('iframe');const r=box.getBoundingClientRect(),m=main?.getBoundingClientRect();return {position:getComputedStyle(box).position,top:r.top+scrollY,lessonBottom:m?.bottom+scrollY,padding:getComputedStyle(document.body).paddingRight,frameHeight:f.getBoundingClientRect().height,overflow:document.documentElement.scrollWidth>innerWidth}});
  assert.equal(metrics.position,'static');assert.ok(metrics.top>=metrics.lessonBottom-2);assert.ok(!metrics.overflow);
  const needed=await panel.locator('main').evaluate(el=>Math.ceil(el.getBoundingClientRect().bottom+scrollY));assert.ok(metrics.frameHeight>=needed,'frame expands '+id+width);
  assert.doesNotMatch(await panel.locator('header').textContent(),/1\.5/);
  await panel.getByRole('button',{name:'Till lektionsbilden',exact:true}).click();await p.waitForTimeout(80);assert.ok(await p.locator('#j15-dialog').isVisible());
  if(id==='area'&&width===1280){await p.locator('#jump').selectOption({index:3});await panel.locator('[data-mode=practice]').click();const practice=panel.frameLocator('#practice-host .practice-view:not([hidden]) iframe');await practice.locator('#answer').fill('5/2');await panel.locator('[data-mode=prior]').click();await panel.locator('[data-mode=practice]').click();assert.equal(await practice.locator('#answer').inputValue(),'5/2')}
  count++;
 }
}assert.deepEqual(errors,[]);console.log('PASS',count,'lesson/viewports: inline flow, expanding frame, no version labels, source return and preserved answers');
}finally{await b.close()}
