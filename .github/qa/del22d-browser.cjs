'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{chromium,webkit}=require('playwright');
const engine=process.env.QA_BROWSER||'chromium',out='fy1-planering-qa/'+engine,base='http://127.0.0.1:8123',before='http://127.0.0.1:8124';
const snap=page=>page.locator('.lesson').evaluateAll(es=>es.map(e=>{const c=e.cloneNode(true);if(c.id.startsWith('koll-'))c.removeAttribute('id');for(const m of c.querySelectorAll('math[data-del22d-inline]')){const t=document.createElement('template');t.innerHTML=m.getAttribute('aria-label');m.replaceWith(t.content);}return c.outerHTML}));
(async()=>{await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();try{
for(const [width,height] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),old=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.clock.install({time:new Date('2026-09-28T10:00:00+02:00')});await old.clock.install({time:new Date('2026-09-28T10:00:00+02:00')});
assert.equal((await page.goto(base+'/fy1/planering/')).status(),200);assert.equal((await old.goto(before+'/fy1/planering/')).status(),200);
assert.deepEqual(await snap(page),await snap(old),'All 106 planning entries unchanged after normalizing notation and new assessment anchors');
assert.equal(await page.locator('.week').count(),65);assert.equal(await page.locator('.lesson').count(),106);assert.equal(await page.locator('.assessment-entry').count(),17);assert.equal(await page.locator('.week.is-current').getAttribute('id'),'v2026-40');
assert.equal(await page.locator('.assessment-entry.is-next .assessment-name').textContent(),'Veckokoll – tryck');
assert.equal(await page.locator('.koll-point[open]').count(),0);
await page.locator('.assessment-entry.is-next a').click();assert.equal(new URL(page.url()).hash,'#koll-2026-09-28');await page.screenshot({path:out+'/overview-'+width+'.png'});
await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),65);assert.equal(await page.locator('.koll-point[open]').count(),0);
assert.equal(await page.locator('math').count(),19);assert.equal(await page.locator('math').evaluateAll(ms=>ms.every(m=>m.namespaceURI==='http://www.w3.org/1998/Math/MathML')),true);
const topics=page.locator('.koll-point');assert.equal(await topics.count(),19);
for(let i=0;i<19;i++){const t=topics.nth(i);await t.locator('summary').click();const name=await t.getAttribute('name');assert.equal(await page.locator('.koll-point[name="'+name+'"][open]').count(),1);await t.screenshot({path:out+'/topic-'+i+'-'+width+'.png'});const problems=await t.locator('math').evaluateAll(ms=>ms.filter(m=>{const r=m.getBoundingClientRect();return r.width<=0||r.right>innerWidth+2||r.left< -2||m.scrollWidth>m.clientWidth+2||getComputedStyle(m).display!=='inline-block'}).map(m=>m.getAttribute('aria-label')));assert.deepEqual(problems,[]);await t.locator('summary').click();assert.equal(await t.getAttribute('open'),null);}
assert.equal(await page.locator('.koll-point[open]').count(),0);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
await page.locator('#v2027-17 > summary').click();await page.waitForFunction(()=>document.querySelector('#toggle-all').getAttribute('aria-pressed')==='false');
await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),65);await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),0);
await page.goto(base+'/fy1/planering/#koll-2026-03-24');assert.equal(await page.locator('#koll-2026-03-24').isVisible(),true);assert.equal(await page.locator('.koll-point[open]').count(),0);
const prev=await page.locator('.week').evaluateAll(es=>es.map(e=>e.open));await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.equal(await page.locator('.week[open]').count(),65);await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));assert.deepEqual(await page.locator('.week').evaluateAll(es=>es.map(e=>e.open)),prev);
await page.evaluate(()=>location.hash='v2027-22');await page.waitForFunction(()=>document.querySelector('#v2027-22').open);
await page.goto(base+'/fy1/planering/#%ZZ');assert.equal(await page.locator('.week').count(),65);
assert.deepEqual(errors,[]);await page.close();await old.close();
}
const page=await browser.newPage();await page.goto(base+'/fy1/planering/');const targets=await page.locator('a[href^="../"]').evaluateAll(es=>[...new Set(es.map(e=>e.href))]);for(const url of targets){assert.equal((await page.request.get(url.split('#')[0])).status(),200,url);if(url.includes('#')){await page.goto(url);const id=new URL(url).hash.slice(1);const direct=await page.locator('#'+id).count();if(!direct){const valid=await page.evaluate(id=>[...document.querySelectorAll('section,article,.slide')].some(e=>e.id===id||e.dataset.slide===id||e.dataset.slideId===id),id);assert(valid,url);} }}
await page.close();console.log('PASS',engine,'four widths, 106 entries, 17 assessments, 19 repetition cards and',targets.length,'local links');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
