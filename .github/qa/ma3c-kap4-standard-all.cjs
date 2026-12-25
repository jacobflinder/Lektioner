'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const baseline='ca93273ef2fa119f22202eedde09a2b8d9ad581e';
const names=['ratvinkliga-trianglar','exakta-trigonometriska-varden','enhetscirkeln','trigonometriska-ekvationer','areasatsen','sinussatsen','sinussatsens-tva-fall','cosinussatsen','tillampningar-och-problemlosning'];
const counts=[10,11,15,11,10,8,9,9,9];
const width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],engine=process.env.QA_BROWSER||'chromium',dir='ma3c-chapter-standard/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const pathFor=name=>'mato1c/kapitel-4/'+name+'/index.html';
const section=x=>[...x.matchAll(/<section class="slide[\s\S]*?<\/section>/g)].map(m=>m[0]);
const title=x=>x.match(/data-title="([^"]+)"/)?.[1];
const maths=x=>[...x.matchAll(/<math\b[\s\S]*?<\/math>/g)].map(m=>m[0]);
const matches=(x,re)=>[...x.matchAll(re)].map(m=>m[0]);
const sameSet=(old,now,label)=>{const normalize=x=>label.startsWith('ratvinkliga-trianglar Bokarbete och mål')?x.replace(/<mspace[^>]*\/>/g,''):x;const a=now.map(normalize);for(const m of old){const j=a.indexOf(normalize(m));assert.ok(j>=0,label+' removed '+m.slice(0,120));a.splice(j,1)}};
async function source(){
 for(const [i,name] of names.entries()){
  const file=pathFor(name),old=execFileSync('git',['show',baseline+':'+file],{encoding:'utf8'}),now=await fs.readFile(file,'utf8');
  assert.equal(section(now).length,counts[i]);
  for(const s of section(old)){
   const t=section(now).find(x=>title(x)===title(s));assert.ok(t,name+' original slide '+title(s));
   if(name==='ratvinkliga-trianglar'&&title(s)==='Två trianglar tillsammans'){const corrected=t;assert.ok(corrected.includes('Pythagoras')&&corrected.includes('arccos')&&!corrected.includes('arctan')&&corrected.includes('143,1°'),'documented original-method correction');assert.equal(maths(corrected).length,14,'all restored math lines');for(const v of ['205','14,32','65,22°','24,78°','53,13°','12,09°','143,13°'])assert.ok(corrected.includes(v),'restored method value '+v);}else if(name==='enhetscirkeln'&&title(s).startsWith('Socrative 329')){const old=maths(s).flatMap(m=>m.includes('<mi>cos</mi>')&&m.includes('<mi>sin</mi>')&&m.includes('<mn>0,8</mn>')&&m.includes('<mo>,</mo>')?[m.split('<mo>,</mo>')[0]+'</mrow></math>','<math display="block"><mrow>'+m.split('<mo>,</mo>')[1]]:[m]);sameSet(old,maths(t),name+' separately displayed exit equalities');}else sameSet(maths(s),maths(t),name+' '+title(s)+' math');
   sameSet(matches(s,/data-reveal="[^"]+"/g),matches(t,/data-reveal="[^"]+"/g),name+' controls');
  }
  assert.deepEqual(matches(old,/class="book-number">[^<]+/g),matches(now,/class="book-number">[^<]+/g),name+' book levels');
  sameSet(matches(old,/SOC-\d+/g),matches(now,/SOC-\d+/g),name+' Socrative');
  const end=section(now).at(-1);assert.ok(end.includes('aria-labelledby="goals-and-exercises"'),name+' ends with goals');
 }
}
async function clickControl(p,h){await h.press('Enter');}
async function panel(p,id){
 await pause(p);
 const box=p.locator('#pf-panel');
 if(await box.getAttribute('hidden')!==null){await p.locator('#pf-handle').press('Enter');await box.waitFor({state:'visible'});}
 await p.locator('#'+id).press('Enter');await pause(p);
 if(await box.isVisible())await p.locator('#pf-close').press('Enter');
}
async function jump(p,i){await p.locator('#jump').selectOption({index:i});await pause(p)}
async function byTitle(p,t){const i=await p.locator('.slide[data-title="'+t+'"]').evaluate(e=>[...document.querySelectorAll('.slide')].indexOf(e));await jump(p,i)}
async function check(p,label){
 const a=await p.evaluate(()=>{
 const s=document.querySelector('.slide.active');
 const visible=e=>e.getClientRects().length&&(!e.checkVisibility||e.checkVisibility({checkVisibilityCSS:true}))&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden],details:not([open])')&&!e.closest('.answer:not(.on)');
 const math=[...s.querySelectorAll('math')].filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left< -2||b.right>innerWidth+2||e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||b.width<=0}).map(e=>e.outerHTML.slice(0,250));
 const malformed=[...s.querySelectorAll('mfrac,msup,msub,mroot,mover,munder')].filter(e=>e.children.length!==2).map(e=>e.outerHTML.slice(0,180));
 return {scroll:document.documentElement.scrollWidth,math,malformed,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length};
 });
 assert.ok(a.scroll<=width+2,label+' page overflow '+a.scroll);assert.deepEqual(a.math,[],label+' math offscreen');assert.deepEqual(a.malformed,[],label+' malformed math');assert.equal(a.nested,0,label+' nested focus');
}
async function shot(p,name){if(width===390||width===1920)await p.screenshot({path:dir+'/'+name+'.png',fullPage:true,animations:'disabled'})}
async function testNew(p,name){
 if(name==='enhetscirkeln'||name==='trigonometriska-ekvationer'){
  await byTitle(p,name==='enhetscirkeln'?'Flytta punkten runt hela cirkeln':'Extra: se vinkeln röra sig');
  const root=p.locator('.slide.active [data-circle-demo]');if(name==='enhetscirkeln'){await root.getByRole('checkbox',{name:'Cosinus på x-axeln',exact:true}).check();await root.getByRole('checkbox',{name:'Sinus på y-axeln',exact:true}).check();}
  for(const btn of await root.locator('[data-angle]').all()){
   const ang=Number(await btn.getAttribute('data-angle'));await btn.click();await pause(p);
   const cv=Number((await root.locator('[data-cos-readout]').textContent()).replace(',','.')),sv=Number((await root.locator('[data-sin-readout]').textContent()).replace(',','.'));
   assert.ok(Math.abs(cv-Math.cos(ang*Math.PI/180))<=.0051);assert.ok(Math.abs(sv-Math.sin(ang*Math.PI/180))<=.0051);
   const x=root.locator('[data-role="cosine-segment"]'),y=root.locator('[data-role="sine-segment"]');
   assert.equal(await x.count(),1);assert.equal(await y.count(),1);
   const nx=Number(await x.getAttribute('x2'))-Number(await x.getAttribute('x1')),ny=Number(await y.getAttribute('y1'))-Number(await y.getAttribute('y2'));
   assert.ok(Math.abs(nx/(name==='enhetscirkeln'?140:163)-Math.cos(ang*Math.PI/180))<1e-8);assert.ok(Math.abs(ny/(name==='enhetscirkeln'?140:163)-Math.sin(ang*Math.PI/180))<1e-8);
   await check(p,name+' projection '+ang);
  }
  if(name==='enhetscirkeln'){
   const range=root.locator('input[type=range]');
   for(const ang of [-180,-90,0,90,180,360,540]){await range.evaluate((e,a)=>{e.value=a;e.dispatchEvent(new Event('input',{bubbles:true}))},ang);await pause(p);
    const cv=Number((await root.locator('[data-cos-readout]').textContent()).replace(',','.')),sv=Number((await root.locator('[data-sin-readout]').textContent()).replace(',','.'));
    assert.ok(Math.abs(cv-Math.cos(ang*Math.PI/180))<=.0051);assert.ok(Math.abs(sv-Math.sin(ang*Math.PI/180))<=.0051);await check(p,name+' range '+ang);
   }
  }
  await shot(p,name+'-projections');
 }
 if(name==='sinussatsens-tva-fall'){
  await byTitle(p,'Så prövar vi måtten');const details=p.locator('#ssa-experiment');if(!await details.evaluate(e=>e.open))await details.locator('summary').click();
  const root=details.locator('[data-ssa-model]'),reveal=root.locator('[data-ssa-reveal]');
  const checkCase=async(expected,label)=>{
   assert.equal(await root.locator('[data-ssa-result]').isVisible(),false);assert.equal(await root.locator('[data-ssa-vertex]').count(),0);
   await reveal.click();await pause(p);assert.equal(await root.locator('[data-ssa-count]').getAttribute('data-ssa-count'),String(expected));assert.equal(await root.locator('[data-ssa-vertex]').count(),expected);
   const geom=await root.locator('svg').evaluate(svg=>{const c=svg.querySelector('circle[stroke-dasharray]');return [...svg.querySelectorAll('[data-ssa-vertex]')].map(v=>({x:Number(v.getAttribute('cx')),y:Number(v.getAttribute('cy')),cx:Number(c.getAttribute('cx')),cy:Number(c.getAttribute('cy')),r:Number(c.getAttribute('r'))}))});
   for(const v of geom){assert.ok(v.x>210+1e-7);assert.equal(v.y,263);assert.ok(Math.abs(Math.hypot(v.x-v.cx,v.y-v.cy)-v.r)<1e-6)}
   await check(p,name+' '+label);await shot(p,name+'-'+label);
  };
  for(const [i,count] of [0,1,2,1,0,1].entries()){
   await root.locator('[data-ssa-preset]').nth(i).click();await pause(p);await checkCase(count,'case-'+(i+1));
  }
  for(const [angle,length,count] of [[90,10,0],[90,11,1],[30,4.9,0],[30,5,1],[30,5.1,2],[30,9.9,2],[30,10,1],[120,10,0],[135,13,1]]){
   for(const [sel,value] of [['#ssa-angle',angle],['#ssa-length',length]])await root.locator(sel).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},value);
   await pause(p);await checkCase(count,'slider-'+angle+'-'+length);
  }
  await reveal.click();assert.equal(await root.locator('[data-ssa-result]').isVisible(),false);
  await details.locator('summary').click();
 }
 if(name==='cosinussatsen'){
  for(const [id,title] of [['cos-acute-proof','Bevis: spetsig vinkel'],['cos-obtuse-proof','Bevis: trubbig vinkel']]){
   await byTitle(p,'Satsen i tre former');
   await p.locator('[data-open-proof="'+id+'"]').click();await pause(p);
   assert.equal(await p.locator('.slide.active').getAttribute('data-title'),title);
   assert.ok(await p.locator('#'+id).isVisible());await check(p,name+' direct proof '+id);await shot(p,name+'-'+id);
  }
 }
}
(async()=>{
 await source();await fs.mkdir(dir,{recursive:true});
 const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];
 try{
 for(const [i,name] of names.entries()){
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  try{
   await p.goto('http://127.0.0.1:8123/'+pathFor(name));await p.locator('#pf-handle').waitFor();await pause(p);
   if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
   const start=p.locator('.slide').first(),end=p.locator('.slide').last();
   const goals=await start.locator('[data-lesson-goals] > li').allTextContents();
   const closing=await end.locator('[aria-labelledby="goals-and-exercises"] li').evaluateAll(es=>es.map(e=>{const c=e.cloneNode(true);const n=c.querySelector('[data-goal-exercise]');if(!n||!n.textContent.trim())throw Error('Missing book task');n.remove();return c.textContent.trim()}));
   assert.deepEqual(goals.map(s=>s.trim()),closing);assert.equal(goals.length,3);
   const recall=start.locator('[data-start-recall]');
   if(await recall.evaluate(e=>e.tagName==='DETAILS'))assert.equal(await recall.evaluate(e=>e.open),false);else assert.equal(await recall.isVisible(),false);
   for(let j=0;j<counts[i];j++){
    await jump(p,j);await check(p,name+' '+(j+1)+' start');await shot(p,name+'-'+(j+1)+'-before');
    await panel(p,'pf-toggle');
    const active=p.locator('.slide.active');
    // Existing reveal buttons plus all new proofs and exit checks; preserve prior state.
    const ctrls=await active.locator('[data-reveal], details > summary').elementHandles();
    for(const [k,h] of ctrls.entries()){
     if(!await h.isVisible()||!await h.isEnabled()||await h.evaluate(e=>!!e.parentElement.parentElement.closest('details:not([open])')))continue;
     const target=await h.getAttribute('data-reveal');
     if(target){
      const t=p.locator('#'+target),before=await h.getAttribute('aria-expanded');
      if(before==='true')continue;
      await clickControl(p,h);await pause(p);assert.ok(await t.isVisible(),name+' reveal '+target);
      if(target!=='unit-series'){
       const flags=await t.evaluate(e=>[...(e.matches('[data-pf-block]')?[e]:[]),...e.querySelectorAll('[data-pf-block]')].filter(b=>b.getClientRects().length&&!b.closest('details:not([open])')).map(b=>b.getAttribute('data-pf-active')));
       if(flags.length)assert.ok(flags.every(x=>x==='true'),name+' newly revealed focus '+target);
      }
      await check(p,name+' '+(j+1)+' '+target);await shot(p,name+'-'+(j+1)+'-'+target);
      await clickControl(p,h);await pause(p);assert.equal(await h.getAttribute('aria-expanded'),'false');
     }else{
      const open=await h.evaluate(e=>e.parentElement.open);if(open)continue;
      await clickControl(p,h);await pause(p);assert.equal(await h.evaluate(e=>e.parentElement.open),true);
      await check(p,name+' '+(j+1)+' details '+k);await shot(p,name+'-'+(j+1)+'-details-'+k);
      await clickControl(p,h);await pause(p);assert.equal(await h.evaluate(e=>e.parentElement.open),false);
     }
    }
    await panel(p,'pf-all');await check(p,name+' '+(j+1)+' focus all');await panel(p,'pf-toggle');
   }
   await testNew(p,name);
   assert.deepEqual(errors,[],name+' runtime errors');
   results.push({name,passed:true});console.log('PASS',name,engine,width);
  }catch(e){results.push({name,passed:false,error:String(e.stack||e)});console.error('FAIL',name,e.message);await shot(p,name+'-FAIL').catch(()=>{})}finally{await p.close()}
 }
 }finally{await browser.close();await fs.writeFile(dir+'/results.json',JSON.stringify(results,null,2))}
 assert.ok(results.length===9&&results.every(r=>r.passed),'chapter release gate');
})().catch(e=>{console.error(e);process.exitCode=1});
