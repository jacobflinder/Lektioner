const { chromium,webkit }=require('playwright');
const assert=require('node:assert/strict');
const path='/fy1/kapitel-4/newtons-andra-lag/';
function contentSnapshot(el){
 const clone=el.cloneNode(true);
 clone.querySelectorAll('.fy1-point').forEach(p=>p.remove());
 for(const term of clone.querySelectorAll('[data-term]')){
  if(term.classList.contains('active'))term.classList.remove('active');
  if(term.getAttribute('class')==='')term.removeAttribute('class');
  if(term.getAttribute('aria-describedby')==='local-term-tooltip')term.removeAttribute('aria-describedby');
 }
 return clone.innerHTML;
}

(async()=>{
const engine=process.env.ENGINE==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||1280);
const browser=await engine.launch({headless:true});
const page=await browser.newPage({viewport:{width,height:900}});
const errors=[],unexpected=[],requests=[];page.on('pageerror',e=>errors.push(String(e)));
page.on('request',r=>requests.push(r.url()));
await page.route('**/*',r=>{if(!r.request().url().startsWith('http://127.0.0.1:8123/')&&!r.request().url().startsWith('data:')){unexpected.push(r.request().url());return r.abort()}return r.continue()});
await page.goto('http://127.0.0.1:8123'+path);
await page.locator('#jafla-launch').waitFor();
assert.equal(await page.locator('#stage .slide').count(),10);
assert.equal(await page.locator('#jafla-drawer').isVisible(),false);
const stageWidth=await page.locator('#stage').evaluate(el=>el.getBoundingClientRect().width);
assert.equal(await page.locator('#jafla-inline').evaluate(el=>el.previousElementSibling.classList.contains('end-controls')),true);
const counts=await page.locator('#stage .slide').evaluateAll(s=>s.map(x=>x.querySelectorAll('.step').length));
const title=async()=>page.locator('.slide.active .page-title').textContent();
const open=async()=>{if(!await page.locator('#jafla-drawer').isVisible())await page.locator('#jafla-launch').click();};
const close=async()=>{if(await page.locator('#jafla-drawer').isVisible())await page.locator('.jafla-close').click()};
let f=page.frameLocator('#jafla-drawer iframe');
for(let i=0;i<10;i++){
 await page.locator('#jump').selectOption(String(i));await open();
 await f.locator('#jafla-context').filter({hasText:'Bild '+(i+1)+' av 10 · '+await title()}).waitFor();
 await f.locator('#help-menu').waitFor();
 assert.equal(await page.locator('#jafla-drawer iframe').getAttribute('sandbox'),'allow-scripts');
 assert.equal(await f.locator('#actions button:visible').count(),i===9?2:i<8?9:8);
 assert.equal(await f.getByRole('button',{name:'Träna med eget svar',exact:true}).isVisible(),i<8,'Own-answer support only on images 1–8');
 assert.ok(Math.abs(await page.locator('#stage').evaluate(el=>el.getBoundingClientRect().width)-stageWidth)<2,'Lesson width unchanged');
 assert.equal(await page.locator('.shell').evaluate(el=>el.inert),false);
 assert.equal(await page.locator('#jafla-drawer').evaluate(el=>getComputedStyle(el).position),'relative');
 const bounds=await page.evaluate(()=>({lesson:document.querySelector('#stage').getBoundingClientRect().bottom,nav:document.querySelector('.end-controls').getBoundingClientRect().bottom,help:document.querySelector('#jafla-drawer').getBoundingClientRect().top}));
 assert.ok(bounds.help>=bounds.lesson&&bounds.help>=bounds.nav,'Help must sit below the lesson and navigation');
 if(await page.locator('#pf-ui').count())assert.notEqual(await page.locator('#pf-ui').evaluate(el=>getComputedStyle(el).visibility),'hidden');
 await f.getByRole('button',{name:'Kan du sammanfatta?',exact:true}).click();
 await f.locator('.summary-point').first().waitFor();
 assert.equal(await f.locator('.summary-assignment').count(),i===8?1:0);
 if(i===9){assert.equal(await f.locator('#followup button').count(),0);continue}
 for(const text of ['Förklara varför','Vad behöver jag kunna?']){await f.getByRole('button',{name:text,exact:true}).click();assert.ok((await f.locator('#explain').textContent()).trim().length>20)}
 await f.getByRole('button',{name:'Jag fattar inte',exact:true}).click();
 await f.getByRole('button',{name:'Jag fattar fortfarande inte',exact:true}).click();
 await f.locator('#figures svg').first().waitFor();
 await f.getByRole('button',{name:'Visa ett ännu enklare exempel',exact:true}).click();
 await f.locator('#figures svg').first().waitFor();
 for(const text of ['Visa ett enklare exempel','Ge mig en uppgift','Testa om jag förstått','Utmana mig mer']){
  await f.locator('#actions').getByRole('button',{name:text,exact:true}).click();
  await f.locator('#figures svg').first().waitFor();
  if(text!=='Visa ett enklare exempel'){
    await f.locator('#choices button').first().click();await f.locator('#feedback').waitFor();
    await f.locator('#hint').click();
    await f.locator('#new').click();
  }
  let steps=0;const work=f.locator('#work-area');
  while(await f.locator('#solution').isEnabled()){
    const before=await work.evaluate((el,source)=>{const snapshot=eval('('+source+')');return {given:snapshot(el.querySelector('#figures')),steps:[...el.querySelectorAll('.solution-step')].map(snapshot)}} ,contentSnapshot.toString());
    await f.locator('#solution').click();if(++steps>10)throw Error('step limit');
    const after=await work.evaluate((el,source)=>{const snapshot=eval('('+source+')');return {given:snapshot(el.querySelector('#figures')),steps:[...el.querySelectorAll('.solution-step')].map(snapshot)}} ,contentSnapshot.toString());
    assert.equal(after.given,before.given,'Initial figure must remain');
    assert.deepEqual(after.steps.slice(0,-1),before.steps,'All earlier mathematics and figures must remain verbatim');
    assert.equal(after.steps.length,before.steps.length+1,'Exactly one new step appended');
    assert.equal(await f.locator('#math .solution-step .fy1-point').count(),1);assert.equal(await f.locator('#math .solution-step').last().locator('.fy1-point').count(),1);
  }
  assert.ok(steps>=2);
  assert.ok(await f.locator('#math math').count()>0);
  assert.equal(await f.locator('#math .solution-step').count(),steps);
  assert.equal(await f.locator('#figures svg').first().isVisible(),true);
  assert.equal(await f.locator('#work-area #figures').count(),1);
  const layout=await f.locator('#math').evaluate(el=>[...el.querySelectorAll('.solution-pair')].map(pair=>{
    const figure=pair.querySelector(':scope > .figures'),steps=pair.querySelector('.pair-steps'),fr=figure.getBoundingClientRect(),sr=steps.getBoundingClientRect();
    const mobile=matchMedia('(max-width:700px)').matches;
    return {mobile,figureCount:figure.querySelectorAll('svg').length,stepCount:steps.querySelectorAll('.solution-step').length,gap:mobile?sr.top-fr.bottom:sr.left-fr.right,refs:[...steps.querySelectorAll('.solution-step')].map((s,i)=>({i,math:s.querySelectorAll('math[display="block"]').length,near:!!s.querySelector('.mobile-figure-reference'),shown:!!s.querySelector('.mobile-figure-reference')?.getClientRects().length}))};
  }));
  assert.ok(layout.length>0);
  for(const row of layout){
    assert.ok(row.figureCount>0,'Every calculation group has a figure');
    assert.ok(row.gap>=-2&&row.gap<=18,'Figure and calculation must be adjacent: '+JSON.stringify(row));
    for(const step of row.refs)if(step.i>0&&step.math){assert.equal(step.near,true);assert.equal(step.shown,row.mobile);}
  }
  await page.waitForFunction(()=>Number.parseFloat(document.querySelector('#jafla-drawer iframe').style.height)>120);
  const fit=await f.locator('main').evaluate(el=>Math.ceil(el.getBoundingClientRect().height));
  await page.waitForFunction(h=>Math.abs(Number.parseFloat(document.querySelector('#jafla-drawer iframe').style.height)-h)<=4,fit);
 }
 if(i===3){await f.locator('#figures svg [data-term]').first().hover();await f.locator('#local-term-tooltip').waitFor();await page.screenshot({path:'jafla-newton-qa/tooltip-'+width+'.png'});}
 await page.screenshot({path:'jafla-newton-qa/slide-'+(i+1)+'-'+width+'.png'});
}
await close();
assert.equal(await page.locator('#jafla-drawer').isVisible(),false);
assert.deepEqual(await page.locator('#stage .slide').evaluateAll(s=>s.map(x=>x.querySelectorAll('.step').length)),counts);
assert.equal(await page.locator('#jafla-launch').getAttribute('aria-expanded'),'false');
if(await page.locator('#pf-ui').count())assert.notEqual(await page.locator('#pf-ui').evaluate(el=>getComputedStyle(el).visibility),'hidden');
await page.locator('#jump').selectOption('2');
await page.locator('#next').click();assert.equal(await page.locator('#counter').textContent(),'4 / 10');
await open();await f.locator('#jafla-context').filter({hasText:'Bild 4 av 10'}).waitFor();
const child=page.frames().find(x=>x.url().endsWith('jafla-panel.html'));
assert.ok(child);assert.equal(await child.evaluate(()=>{try{void parent.document;return false}catch{return true}}),true);
assert.equal(await child.evaluate(()=>{try{void localStorage.length;return false}catch{return true}}),true);
assert.equal(await child.evaluate(()=>document.querySelector('meta[http-equiv="Content-Security-Policy"]').content.includes("connect-src 'none'")),true);
// A forged message from either page itself must not change the active view or close the drawer.
await page.evaluate(()=>{window.postMessage({type:'jafla:close'},location.origin);window.postMessage({type:'jafla:height',height:23000},location.origin)});
await child.evaluate(()=>window.postMessage({type:'jafla:context',index:9},'*'));
await child.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
assert.equal(await page.locator('#jafla-drawer').isVisible(),true);
assert.ok(await page.locator('#jafla-drawer iframe').evaluate(el=>parseFloat(el.style.height)<23000));
assert.ok((await f.locator('#jafla-context').textContent()).includes('Bild 4 av 10'));
assert.equal(await child.evaluate(async()=>{try{await fetch('http://127.0.0.1:8123/jafla-prohibited-test');return false}catch{return true}}),true);
assert.ok(!requests.some(u=>u.includes('jafla-prohibited-test')));
await close();
assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[]);
assert.equal(requests.filter(u=>u.includes('jafla-panel.html')).length,1);
assert.ok(!requests.some(u=>u.includes('/v1/')||u.includes(':8000')||u.includes(':8787')));
await browser.close();console.log('PASS 10 slides, all controls, MathML, tooltips, navigation and sandbox',width,process.env.ENGINE)
})().catch(e=>{console.error(e);process.exit(1)});
