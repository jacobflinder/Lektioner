'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{chromium,webkit}=require('playwright');
const engine=process.env.QA_BROWSER||'chromium',out='ma5-planering-qa/'+engine;
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8123',before='http://127.0.0.1:8124';
const snap=page=>page.locator('.lesson').evaluateAll(es=>es.map(e=>{const c=e.cloneNode(true);if(c.id==='pass-2027-5-3'){const revision=c.querySelector('.revision-topics');if(revision){const intro=revision.previousElementSibling;if(intro?.textContent.startsWith('Repetera undervisningen i kapitel 1.'))intro.remove();revision.remove();}}for(const m of c.querySelectorAll('math[data-del22c-inline]'))m.replaceWith(document.createTextNode(m.getAttribute('aria-label')));return c.outerHTML}));
(async()=>{await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();try{
for(const [width,height] of [[390,844],[768,1024],[1280,800],[1920,1080]]){
const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),old=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.clock.install({time:new Date('2027-03-19T10:00:00+01:00')});await old.clock.install({time:new Date('2027-03-19T10:00:00+01:00')});
assert.equal((await page.goto(base+'/ma5/planering/')).status(),200);assert.equal((await old.goto(before+'/ma5/planering/')).status(),200);
assert.deepEqual(await snap(page),await snap(old),'All 73 existing planning entries unchanged apart from approved combinatorics revision block');
assert.equal(await page.locator('.week').count(),20);assert.equal(await page.locator('.lesson').count(),73);assert.equal(await page.locator('.assessment-entry').count(),12);
assert.equal(await page.locator('.week.is-current').getAttribute('id'),'v2027-11');
assert.equal(await page.locator('.assessment-entry.is-next .assessment-name').textContent(),'Veckokoll – talföljder');
assert.equal(await page.locator('.assessment-topic[open]').count(),0);
const assessment=page.locator('.assessment-entry.is-next a');await assessment.click();assert.equal(new URL(page.url()).hash,'#pass-2027-11-4');
await page.screenshot({path:out+'/overview-'+width+'.png'});
const topics=page.locator('.assessment-topic');assert.equal(await topics.count(),4);
for(let i=0;i<4;i++){const t=topics.nth(i);await t.locator('summary').click();assert.equal(await page.locator('.assessment-topic[open]').count(),1);assert.equal(await t.locator('.assessment-topic-body').isVisible(),true);assert.ok(await t.locator('.seq-math math').count()>0);await t.screenshot({path:out+'/topic-'+i+'-'+width+'.png'});const problems=await t.locator('math').evaluateAll(ms=>ms.filter(m=>{const r=m.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left< -2||m.scrollWidth>m.clientWidth+2||m.hasAttribute('data-del22c-inline')&&getComputedStyle(m).display!=='inline-block')}).map(m=>m.getAttribute('aria-label')||m.textContent));assert.deepEqual(problems,[]);}
await topics.last().locator('summary').click();assert.equal(await page.locator('.assessment-topic[open]').count(),0);
await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),20);assert.equal(await page.locator('.assessment-topic[open]').count(),0);
assert.equal(await page.locator('math[data-del22c-inline]').count(),15);assert.equal(await page.locator('math:not(.revision-topics math)').count(),26);assert.equal(await page.locator('#pass-2027-5-3 .revision-topic').count(),6);assert.equal(await page.locator('#pass-2027-5-3 .revision-topic math').count(),7);
const revision=page.locator('#pass-2027-5-3 .revision-topic');assert.equal(await page.locator('.revision-topic[open]').count(),0);for(let i=0;i<6;i++){const t=revision.nth(i);await t.locator('summary').click();await page.waitForFunction(()=>document.querySelectorAll('.revision-topic[open]').length===1);assert.equal(await t.getAttribute('open'),'');const problems=await t.locator('math').evaluateAll(ms=>ms.filter(m=>{const r=m.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left< -2||m.scrollWidth>m.clientWidth+2)}).map(m=>m.textContent));assert.deepEqual(problems,[]);await t.screenshot({path:out+'/combinatorics-'+i+'-'+width+'.png'});}await revision.last().locator('summary').click();assert.equal(await page.locator('.revision-topic[open]').count(),0);
assert.equal(await page.locator('math').evaluateAll(ms=>ms.every(m=>m.namespaceURI==='http://www.w3.org/1998/Math/MathML')),true);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
assert.equal(await page.locator('#pass-2027-17-1 h3 math').isVisible(),true);await page.locator('#pass-2027-17-1').screenshot({path:out+'/diff-'+width+'.png'});
await page.locator('#v2027-17 > summary').click();await page.waitForFunction(()=>document.querySelector('#toggle-all').getAttribute('aria-pressed')==='false');
await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),20);
await page.locator('#toggle-all').click();assert.equal(await page.locator('.week[open]').count(),0);
await page.goto(base+'/ma5/planering/#pass-2027-11-4');assert.equal(await page.locator('#pass-2027-11-4').isVisible(),true);
const prev=await page.locator('.week').evaluateAll(es=>es.map(e=>e.open));await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.equal(await page.locator('.week[open]').count(),20);await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));assert.deepEqual(await page.locator('.week').evaluateAll(es=>es.map(e=>e.open)),prev);
await page.evaluate(()=>location.hash='v2027-22');await page.waitForFunction(()=>document.querySelector('#v2027-22').open);
await page.goto(base+'/ma5/planering/#%ZZ');assert.equal(await page.locator('.week').count(),20);
assert.deepEqual(errors,[]);await page.close();await old.close();
}
const page=await browser.newPage();await page.goto(base+'/ma5/planering/');const targets=await page.locator('a[href^="../"]').evaluateAll(es=>[...new Set(es.map(e=>e.href))]);for(const url of targets){assert.equal((await page.request.get(url.split('#')[0])).status(),200,url);if(url.includes('#')){await page.goto(url);const id=new URL(url).hash.slice(1);assert.equal(await page.locator('#'+id).count(),1,url);}}
await page.close();console.log('PASS',engine,'four widths, 73 entries, 12 assessments, 4 repetition cards and',targets.length,'local links');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
