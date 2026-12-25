'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const root='mato1c/kapitel-4/ratvinkliga-trianglar/',file=root+'index.html',baseline='4d0ef91a';
const width=Number(process.env.WIDTH||1280),height={320:844,390:844,768:1024,1280:800,1920:1080}[width],engine=process.env.ENGINE||'chromium',dir='jafla-ratvinkliga-trianglar-qa/visualisering-'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const old=path=>execFileSync('git',['show',baseline+':'+path],{encoding:'utf8',maxBuffer:10*1024*1024});
const origin='http://127.0.0.1:8123/';
const ids=['rat-definitions','answer-tan','answer-cos','answer-hyp','rat-arc-defs','answer-arc','answer-two'];
let assertions=0;
const ok=(v,msg)=>{assert.ok(v,msg);assertions++};
const equal=(a,b,msg)=>{assert.equal(a,b,msg);assertions++};
const near=(a,b,msg)=>ok(Math.abs(a-b)<1e-7,msg+': '+a+' != '+b);
const shown=async x=>x.evaluate(e=>!!e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden],details:not([open]),.answer:not(.on)'));
async function shot(p,label,fullPage=true){await p.screenshot({path:dir+'/'+label+'.png',fullPage,animations:'disabled'})}
async function jump(p,i){await p.locator('#jump').selectOption(String(i));await pause(p)}
async function focus(p,action){await pause(p);if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await pause(p);await p.locator('#'+action).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click();await pause(p)}
async function check(p,label){
 const r=await p.evaluate(()=>{
  const s=document.querySelector('.slide.active'),visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden],details:not([open]),.answer:not(.on)');
  const bad=[...s.querySelectorAll('math')].filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left< -2||b.right>innerWidth+2||b.width<=0}).map(e=>e.outerHTML.slice(0,200));
  const controls=[...s.querySelectorAll('[data-trig-angle],[data-trig-next]:not(:disabled),[data-trig-reset],#trig-scale-k,[data-trig-scale-reset]')].filter(visible);
  return {scroll:document.documentElement.scrollWidth,bad,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,dimmed:controls.filter(e=>Number(getComputedStyle(e).opacity)<.99).map(e=>e.outerHTML.slice(0,80))};
 });
 if(!label.startsWith('before-')){ok(r.scroll<=width+2,label+' page overflow '+r.scroll);equal(r.bad.length,0,label+' MathML offscreen '+r.bad.join(' '));}equal(r.nested,0,label+' nested focus');equal(r.dimmed.length,0,label+' interactive controls dimmed');
}
async function steps(p,host,label,render,expected){
 const rows=host.locator('[data-trig-step]'),n=await rows.count();
 equal(n,expected,label+' number of steps');
 const next=host.locator('[data-trig-next]'),reset=host.locator('[data-trig-reset]');
 const original=await rows.evaluateAll(es=>es.map(e=>e.textContent));
 for(let k=1;k<=n;k++){
  const actual=await rows.evaluateAll(es=>es.map(e=>!e.hidden));
  assert.deepEqual(actual,Array.from({length:n},(_,i)=>i<k),label+' visible prefix '+k);assertions++;
  const current=await rows.evaluateAll(es=>es.map(e=>e.textContent));assert.deepEqual(current,original,label+' preserved previous steps');assertions++;
  const flags=await host.evaluate(e=>[...e.querySelectorAll('[data-pf-block]')].filter(b=>b.getClientRects().length&&!b.closest('[hidden]')).map(b=>b.getAttribute('data-pf-active')));
  if(await p.locator('html').getAttribute('data-pf-enabled')==='true'&&flags.length)ok(flags.every(x=>x==='true'),label+' newly visible steps fully focused');
  if(label.includes('answer-two')){const expected={ACB:k>=4,CBD:k>=6,ACD:k>=9,DCB:k>=11,BDC:k>=12};for(const [layer,visible] of Object.entries(expected))equal(await shown(p.locator('.slide.active [data-trig-layer="'+layer+'"]')),visible,'geometry layer '+layer+' step '+k);}
  await check(p,label+' '+k);if(render&&(k===1||k===n||label.includes('answer-two')&&[4,6,9,11].includes(k)))await shot(p,label+'-step'+k);
  if(k<n){await next.click();await pause(p)}
 }
 ok(await next.isDisabled(),label+' final disabled');await reset.click();await pause(p);equal(await rows.evaluateAll(es=>es.filter(e=>!e.hidden).length),1,label+' reset');
 for(let k=1;k<n;k++){await next.click();await pause(p)}equal(await rows.evaluateAll(es=>es.filter(e=>!e.hidden).length),n,label+' repeat');
}
async function scaleState(p,k){
 const range=p.locator('#trig-scale-k');await range.evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},k);await pause(p);
 const a=await p.locator('[data-trig-triangle="scaled"]').evaluate(g=>{
  const d=g.querySelector('[data-trig-outline]').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
  const values=Object.fromEntries([...g.querySelectorAll('[data-trig-length]')].map(e=>[e.dataset.trigLength,Number(e.querySelector('mn').textContent.replace(',','.'))]));
  return {d,values,k:Number(g.dataset.k)};
 });
 equal(a.k,k,'current scale');near(a.d[2]-a.d[0],4*k*18,'scaled horizontal side');near(a.d[3]-a.d[5],3*k*18,'scaled vertical side');near(a.d[2],a.d[4],'right angle vertical');near(a.d[1],a.d[3],'right angle horizontal');near(Math.hypot(a.d[4]-a.d[0],a.d[5]-a.d[1]),5*k*18,'scaled hypotenuse');
 equal(a.values.a,3*k,'opposite label');equal(a.values.b,4*k,'adjacent label');equal(a.values.c,5*k,'hypotenuse label');
 const f=await p.locator('[data-trig-scale-result] mfrac').last().locator('mn').allTextContents();near(Number(f[0].replace(',','.'))/Number(f[1].replace(',','.')),.6,'ratio in actual MathML');
 await check(p,'scale '+k);
}
async function roleState(p,v){
 await p.locator('[data-trig-angle="'+v+'"]').click();await p.getByRole('button',{name:'Visa sidnamnen',exact:true}).click();await pause(p);
 const a=await p.locator('[data-trig-role-layer]').evaluate(g=>({path:g.querySelector('path').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number),a:g.querySelector('[data-trig-role="a"]').textContent,b:g.querySelector('[data-trig-role="b"]').textContent}));
 const expected=v==='A'?['motstående','närliggande']:['närliggande','motstående'];ok(a.a.endsWith(expected[0]),'opposite/adjacent a '+v);ok(a.b.endsWith(expected[1]),'opposite/adjacent b '+v);
 const theta=Math.atan2(225,350),x0=v==='A'?88:438,y0=v==='A'?268:43;const endX=v==='A'?x0+46*Math.cos(theta):x0-46*Math.cos(theta),endY=v==='A'?y0-46*Math.sin(theta):y0+46*Math.sin(theta);
 near(a.path.at(-2),endX,'angle endpoint x '+v);near(a.path.at(-1),endY,'angle endpoint y '+v);
 equal(await p.locator('[data-trig-angle="'+v+'"]').getAttribute('aria-pressed'),'true','selected angle');
 equal(await p.locator('.slide.active details:not(.week2-explanation)').evaluate(e=>e.open),false,'previous feedback closed');
 await check(p,'role '+v);
}
(async()=>{
 const before=old(file),after=await fs.readFile(file,'utf8');
 const splitSections=x=>[...x.matchAll(/<section class="slide(?: active)?"[\s\S]*?<\/section>/g)].map(m=>m[0]);const a=splitSections(after),b=splitSections(before);equal(a.length,10,'ten slides');equal(b.length,10,'ten baseline slides');
 const mathText=x=>[...x.matchAll(/<math\b[\s\S]*?<\/math>/g)].map(m=>m[0].replace(/<[^>]+>/g,'').replace(/&#x2061;|\s/g,''));
 const previous=mathText(before),current=mathText(after);let at=0;
 for(const row of previous){const next=current.indexOf(row,at);ok(next>=at,'all original mathematical expressions retained: '+row);at=next+1}
 equal(a[8],b[8],'all 12 BCD rows, original values and method retained verbatim');
 const panelData=x=>JSON.parse(x.match(/const data=(.*);\nconst poses=/)[1]);
 const pd=panelData(await fs.readFile(root+'jafla-panel.html','utf8')),od=panelData(old(root+'jafla-panel.html'));
 for(let i=0;i<10;i++){assert.deepEqual(pd[i].problems,od[i].problems,'all existing exercises and feedback preserved '+i);equal(pd[i].title,od[i].title,'same Jafla context')}
 await fs.mkdir(dir,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();
 try{
 for(const version of ['before','after'])for(const mode of ['repetition','classroom']){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  if(version==='before'){
   await p.route('**/'+root+'index.html*',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:old(file)}));
   await p.route('**/'+root+'visualisering.js',r=>r.fulfill({contentType:'application/javascript; charset=utf-8',body:old(root+'visualisering.js')}));
   await p.route('**/'+root+'jafla.js',r=>r.fulfill({contentType:'application/javascript; charset=utf-8',body:old(root+'jafla.js')}));
  }
  await p.goto(origin+file+(mode==='classroom'?'?larare=1':''));await p.locator('#pf-handle').waitFor();await p.locator('#jafla-launch').waitFor();await pause(p);
  if(mode==='classroom'){await p.locator('#mode').click();await pause(p);ok(await p.locator('body').evaluate(e=>e.classList.contains('classroom')),'classroom mode')}
  const tag=version+'-'+mode;
  for(let i=0;i<10;i++){
   await jump(p,i);await check(p,tag+' slide '+(i+1));await shot(p,tag+'-slide'+(i+1)+'-closed');
   const slide=p.locator('.slide.active');
   if(version==='after'&&i===0){
    equal(await p.locator('#trig-scale-k').isVisible(),false,'scale hidden before recall');ok(await p.locator('[data-trig-scale]').isVisible(),'start comparison visible');
    await p.locator('[data-start-recall] summary').click();await pause(p);await focus(p,'pf-toggle');await focus(p,'pf-all');equal(await p.locator('#pf-range').inputValue(),'20','default focus 20%');
    for(const k of [1,1.5,2,2.5,3]){await scaleState(p,k);if(k===1||k===3)await shot(p,tag+'-scale-'+k)}
    await p.locator('[data-trig-scale-reset]').click();await pause(p);equal(await p.locator('#trig-scale-k').inputValue(),'2','scale reset');
    await focus(p,'pf-toggle');await p.locator('[data-start-recall] summary').click();await pause(p);equal(await p.locator('#trig-scale-k').isVisible(),false,'scale hidden after reset');continue;
   }
   if(version==='after'&&i===1){
    await focus(p,'pf-toggle');await focus(p,'pf-none');
    await roleState(p,'B');await shot(p,tag+'-role-B');await slide.locator('details:not(.week2-explanation) > summary').click();await pause(p);await roleState(p,'A');await shot(p,tag+'-role-A');await focus(p,'pf-toggle');continue;
   }
   if(version==='after')await focus(p,'pf-toggle');
   for(const id of ids){
    const opener=slide.locator('[data-reveal="'+id+'"]');if(!await opener.count())continue;
    const host=p.locator('#'+id);ok(!await host.isVisible(),tag+' closed '+id);await opener.click();await pause(p);
    if(version==='after'){
     const n={'rat-definitions':3,'answer-tan':5,'answer-cos':5,'answer-hyp':6,'rat-arc-defs':3,'answer-arc':3,'answer-two':12}[id];
     if(id==='answer-two'){ok(!await shown(slide.locator('[data-trig-layer="ACD"]')),'smaller angle not yet shown');ok(!await shown(slide.locator('[data-trig-layer="ACB"]')),'second reference arc hidden');ok(!await shown(slide.locator('[data-trig-layer="DCB"]')),'result angle hidden');}
     await steps(p,host,tag+'-'+id,true,n);
     if(id==='answer-two'){ok(await shown(slide.locator('[data-trig-layer="ACD"]')),'first reference arc preserved');ok(await shown(slide.locator('[data-trig-layer="ACB"]')),'second reference arc visible');ok(await shown(slide.locator('[data-trig-layer="DCB"]')),'result visible');ok(!await shown(slide.locator('[data-trig-layer="question"]')),'question replaced only after result');}
    }else await shot(p,tag+'-'+id+'-open');
    await check(p,tag+' '+id+' complete');
    if(i===8)await shot(p,tag+'-slide9-viewport',false);
    await opener.click();await pause(p);ok(!await host.isVisible(),tag+' closed again '+id);
   }
   const details=await slide.locator('details').all();
   for(const [j,d] of details.entries()){
    if(!await d.isVisible()||await d.evaluate(e=>!!e.parentElement.closest('details:not([open])')))continue;await d.locator(':scope > summary').click();await pause(p);
    if(version==='after'&&await d.locator('[data-trig-step]').count())await steps(p,d,tag+'-slide'+(i+1)+'-proof'+j,true,3);
    await check(p,tag+' details '+i+' '+j);await shot(p,tag+'-slide'+(i+1)+'-details'+j+'-open');await d.locator(':scope > summary').click();await pause(p);
   }
   if(version==='after'){await focus(p,'pf-all');equal(await slide.locator('.answer.on').count(),0,'focus all cannot reveal closed answer');await focus(p,'pf-toggle')}
  }
  assert.deepEqual(errors,[],tag+' runtime errors');assertions++;await ctx.close();
 }
 }finally{await browser.close()}
 console.log('VISUALISERING PASS '+JSON.stringify({engine,width,height,assertions,baseline,mode:['repetition','classroom']}));
})().catch(e=>{console.error(e);process.exitCode=1});
