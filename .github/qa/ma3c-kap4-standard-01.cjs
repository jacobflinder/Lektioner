'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {execFileSync}=require('node:child_process');
const {chromium,webkit}=require('playwright');
const file='mato1c/kapitel-4/ratvinkliga-trianglar/index.html';
const baseline='180a5b220d38070a59d6d3a4b17f6c3e2415a41b';
const width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],engine=process.env.QA_BROWSER||'chromium';
const dir='ma3c-standard-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
async function panel(p,id){await pause(p);if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await pause(p);await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function check(p,label){
 const result=await p.evaluate(()=>{
 const slide=document.querySelector('.slide.active');
 const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('details:not([open])');
 return {overflow:document.documentElement.scrollWidth>innerWidth+2,math:[...slide.querySelectorAll('math')].filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left< -2||b.right>innerWidth+2||e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'}).map(e=>e.outerHTML),nested:slide.querySelectorAll('[data-pf-block] [data-pf-block]').length};
 });
 assert.equal(result.overflow,false,label+' page overflow');
 assert.deepEqual(result.math,[],label+' math overflow');
 assert.equal(result.nested,0,label+' nested focus');
}
(async()=>{
 const before=execFileSync('git',['show',baseline+':'+file],{encoding:'utf8'});
 const after=await fs.readFile(file,'utf8');
 const maths=x=>[...x.matchAll(/<math\b[\s\S]*?<\/math>/g)].map(m=>m[0]);
 const withoutCorrectedSlide=x=>x.replace(/<section class="slide" data-title="Två trianglar tillsammans"[\s\S]*?<\/section>/,'');
 const normalize=x=>x.replace(/<mspace[^>]*\/>/g,'');
 const newMath=maths(withoutCorrectedSlide(after)).map(normalize);let at=0;
 const corrected=after.match(/<section class="slide" data-title="Två trianglar tillsammans"[\s\S]*?<\/section>/)[0];assert.ok(corrected.includes('Pythagoras')&&corrected.includes('arccos')&&!corrected.includes('arctan')&&corrected.includes('143,1°'),'documented original-method correction');assert.equal(maths(corrected).length,14,'all restored math lines');for(const v of ['205','14,32','65,22°','24,78°','53,13°','12,09°','143,13°'])assert.ok(corrected.includes(v),'restored method value '+v);
 for(const expr of maths(withoutCorrectedSlide(before))){const i=newMath.indexOf(normalize(expr),at);assert.ok(i>=at,'original expression lost: '+expr);at=i+1}
 assert.equal((before.match(/<section class="slide/g)||[]).length,(after.match(/<section class="slide/g)||[]).length);
 await fs.mkdir(dir,{recursive:true});
 const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
 await p.goto('http://127.0.0.1:8123/'+file);await p.locator('#pf-handle').waitFor();await pause(p);
 const goals=await p.locator('[data-lesson-goals] > li').allTextContents();
 const end=await p.locator('[aria-labelledby="goals-and-exercises"] li').evaluateAll(es=>es.map(e=>{const c=e.cloneNode(true);c.querySelector('[data-goal-exercise]').remove();return c.textContent.trim()}));
 assert.deepEqual(goals.map(s=>s.trim()),end);assert.equal(goals.length,3);
 assert.equal(await p.locator('[data-start-recall]').getAttribute('open'),null);
 const count=await p.locator('.slide').count();assert.equal(count,10);
 for(let i=0;i<count;i++){
  await p.locator('#jump').selectOption({index:i});await pause(p);await check(p,'slide '+i+' closed');
  await p.screenshot({path:dir+'/slide-'+(i+1)+'-before.png',fullPage:true,animations:'disabled'});
  await panel(p,'pf-toggle');
  const controls=await p.locator('.slide.active [data-reveal], .slide.active details > summary').elementHandles();
  for(let j=0;j<controls.length;j++){
   const h=controls[j];if(!await h.isVisible()||await h.evaluate(e=>!!e.parentElement.parentElement.closest('details:not([open])')))continue;
   const target=await h.getAttribute('data-reveal');
   if(target)assert.equal(await p.locator('#'+target).isVisible(),false);
   else assert.equal(await h.evaluate(e=>e.parentElement.open),false);
   await h.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await pause(p);
   await h.click();await pause(p);
   if(target){
    const t=p.locator('#'+target);assert.equal(await t.isVisible(),true);
    const blocks=await t.evaluate(e=>[...(e.matches('[data-pf-block]')?[e]:[]),...e.querySelectorAll('[data-pf-block]')].filter(b=>b.getClientRects().length).map(b=>b.getAttribute('data-pf-active')));
    assert.ok(blocks.length&&blocks.every(b=>b==='true'),'opened solution must be fully visible '+target);
   }else assert.equal(await h.evaluate(e=>e.parentElement.open),true);
   await check(p,'slide '+i+' opened '+j);
   await p.screenshot({path:dir+'/slide-'+(i+1)+'-open-'+j+'.png',fullPage:true,animations:'disabled'});
   await h.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await pause(p);
   await h.click();await pause(p);
   if(target)assert.equal(await p.locator('#'+target).isVisible(),false);
   else assert.equal(await h.evaluate(e=>e.parentElement.open),false);
  }
  await panel(p,'pf-all');await check(p,'slide '+i+' focus all');
  assert.equal(await p.locator('.slide.active .answer.on').count(),0);
  assert.equal(await p.locator('.slide.active details[open]').count(),0);
  await panel(p,'pf-toggle');
 }
 await p.locator('#jump').selectOption({index:8});await p.locator('[data-reveal="answer-two"]').click();await pause(p);
 const geom=await p.locator('[data-figure-work]').filter({has:p.locator('#answer-two')}).evaluate(e=>{const f=e.querySelector('figure').getBoundingClientRect(),r=e.querySelector('#answer-two').getBoundingClientRect();return {left:r.left>=f.right-2,below:r.top>=f.bottom-2}});
 assert.ok(width>790?geom.left:geom.below,'figure and calculation arrangement');
 assert.deepEqual(errors,[]);console.log('PASS',engine,width,count,'slides');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
