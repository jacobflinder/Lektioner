'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const journal=require('../../granskning/vecka10-12-fy2-edits.json');
const files=Object.keys(journal.edits),lessons=files.filter(p=>!p.includes('/planering/'));
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='spring-week10-12-fy2/'+engine+'-'+width;
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const norm=s=>s.replace(/\s+/g,' ').trim();
const shot=async(p,name)=>p.screenshot({path:out+'/'+name+'.png',fullPage:true,animations:'disabled'});
const active=p=>p.locator('.slide:visible').first();
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function select(p,i){const j=p.locator('#jump');if(await j.count())await j.selectOption({index:i});else if(i>0)await p.locator('#next').click();await pause(p)}
async function source(){const modelJournal=require('../../granskning/vecka10-12-fy2-model-edits.json');let expected=git('show',modelJournal.baseline+':'+modelJournal.path);for(const edit of modelJournal.edits){assert.equal(expected.split(edit.before).length,2,'unique model correction');expected=expected.replace(edit.before,()=>edit.after)}assert.equal(await fs.readFile(modelJournal.path,'utf8'),expected,'exact model correction');for(const path of files){let before=git('show',journal.baseline+':'+path);for(const edit of journal.edits[path]){assert.equal(before.split(edit.before).length,2,path+' exact edit anchor');before=before.replace(edit.before,()=>edit.after)}assert.equal(await fs.readFile(path,'utf8'),before,path+' exact documented changes only')}}
function subset(before,after,label){const counts=new Map();for(const x of after)counts.set(x,(counts.get(x)||0)+1);for(const x of before){assert.ok(counts.get(x)>0,label+' missing original '+x.slice(0,200));counts.set(x,counts.get(x)-1)}}
async function expressions(p){return p.locator('.slide math').evaluateAll(ms=>ms.map(m=>{const c=m.cloneNode(true);for(const e of [c,...c.querySelectorAll('*')]){for(const a of [...e.attributes])if(a.name.startsWith('data-pf-')||a.name==='style')e.removeAttribute(a.name)}return c.outerHTML}))}
async function figures(p){return p.locator('.slide svg').evaluateAll(es=>es.map(m=>{const c=m.cloneNode(true);for(const e of [c,...c.querySelectorAll('*')]){for(const a of [...e.attributes])if(a.name.startsWith('data-pf-')||a.name==='style')e.removeAttribute(a.name)}return c.outerHTML}))}
async function bounds(p,scope,label){const x=await scope.evaluate(s=>{const visible=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;if(getComputedStyle(a).display==='none'||getComputedStyle(a).visibility==='hidden')return false}return true};const bad=[...s.querySelectorAll('math')].filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||e.parentElement?.closest('math')).map(e=>e.outerHTML);const arity=[...s.querySelectorAll('mfrac,msup,msub,msubsup,mroot,mover,munder')].filter(e=>e.children.length!==(e.localName==='msubsup'?3:2)).map(e=>e.outerHTML);const overflow=[...s.querySelectorAll('math')].filter(visible).flatMap(m=>{const r=m.getBoundingClientRect(),f=m.closest('foreignObject')?.getBoundingClientRect();return r.left< -2||r.right>innerWidth+2||f&&(r.left<f.left-2||r.right>f.right+2||r.top<f.top-2||r.bottom>f.bottom+2)?[{text:m.textContent,rect:[r.left,r.right],width:innerWidth}]:[]});return {bad,arity,overflow,width:document.documentElement.scrollWidth}});assert.deepEqual(x.bad,[],label+' native math');assert.deepEqual(x.arity,[],label+' arity');assert.deepEqual(x.overflow,[],label+' math bounds');assert.ok(x.width<=width+3,label+' horizontal spill '+x.width)}
async function goals(p,label){const start=p.locator('.slide').first(),end=p.locator('.slide').last(),gs=(await start.locator('[data-lesson-goals]>li').allTextContents()).map(norm);assert.equal(gs.length,3,label);const closing=end.locator('[aria-labelledby="goals-and-exercises"]');assert.equal(await closing.count(),1,label);assert.deepEqual((await closing.locator('ol>li').evaluateAll(es=>es.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('[data-goal-exercise]').forEach(x=>x.remove());return c.textContent}))).map(norm),gs,label+' identical goals');assert.equal(await closing.locator('[data-goal-exercise]').count(),3,label);const recall=start.locator('details[data-start-recall]');assert.equal(await recall.count(),1,label);assert.equal(await recall.evaluate(e=>e.open),false,label)}
async function checkGeometry(p){const data=await p.locator('.huygens-proof-figure svg').evaluate(svg=>{const d=svg.querySelectorAll('path')[1].getAttribute('d');const nums=[...d.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>Number(m[0]));return Array.from({length:nums.length/2},(_,i)=>nums.slice(i*2,i*2+2))});const [A,P,B,A2,Q,B2]=data;assert.deepEqual(A,A2);assert.deepEqual(B,B2);const vec=(a,b)=>a.map((v,i)=>v-b[i]);const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);const length=v=>Math.hypot(...v);for(const [x,y,z] of [[A,P,B],[A,Q,B]]){const u=vec(x,y),v=vec(z,y);assert.ok(Math.abs(dot(u,v)/(length(u)*length(v)))<.0002,'Huygens right angle');}const s=length(vec(B,A));assert.ok(Math.abs(length(vec(B,P))/s-Math.sin(50*Math.PI/180))<.0001);assert.ok(Math.abs(length(vec(A,Q))/s-Math.sin(30*Math.PI/180))<.0001);}
async function checkSolar(s,name){const solar=s.locator('svg[data-solar-ray]');if(!await solar.count())return;const r=await solar.evaluate(svg=>{const [star,sun,earth]=[...svg.querySelectorAll('circle')].map(e=>({x:+e.getAttribute('cx'),y:+e.getAttribute('cy'),r:+e.getAttribute('r')}));const ray=svg.querySelector('path.ray'),len=ray.getTotalLength(),first=ray.getPointAtLength(0),last=ray.getPointAtLength(len),startDirection=ray.getPointAtLength(8),endDirection=ray.getPointAtLength(len-8);let min=Infinity;for(let i=0;i<=200;i++){const q=ray.getPointAtLength(len*i/200);min=Math.min(min,Math.hypot(q.x-sun.x,q.y-sun.y));}return {start:Math.hypot(first.x-star.x,first.y-star.y),end:Math.hypot(last.x-earth.x,last.y-earth.y),fill:ray.getAttribute('fill'),min,sunRadius:sun.r,approach:startDirection.y-first.y,departure:last.y-endDirection.y}});assert.ok(r.start<.01&&r.end<.01,name+' ray joins star and Earth');assert.equal(r.fill,'none');assert.ok(r.min>r.sunRadius,name+' ray does not enter Sun');assert.ok(r.departure>r.approach,name+' schematic deflection toward Sun');await checkModelLabels(solar,name);}
async function checkModelLabels(svg,name){if(width!==390)return;const data=await svg.evaluate(g=>{const box=g.getBoundingClientRect();return [...g.querySelectorAll('text')].map(e=>{const r=e.getBoundingClientRect(),m=e.getScreenCTM();return {text:e.textContent,px:parseFloat(getComputedStyle(e).fontSize)*Math.hypot(m.a,m.b),inside:r.left>=box.left-2&&r.right<=box.right+2&&r.top>=box.top-2&&r.bottom<=box.bottom+2}})});for(const d of data){assert.ok(d.px>=11.5,name+' mobile label readable: '+d.text+' '+d.px);assert.ok(d.inside,name+' mobile label clipped: '+d.text);}}
async function checkPhysicsModel(p,s,slug,name){
 const root=s.locator('.model');if(!(await root.count()))return;
 assert.equal(await root.count(),1,name+' model count');
 const range=root.locator('input[type=range]'),button=root.locator('.model-answer'),result=root.locator('.model-result');
 const initial=await range.inputValue();
 const values=slug==='temperaturstralning'?[3000,3500,4500,6000,7000]:slug==='fotoelektrisk-effekt'?[300,500,619,620,621,750]:[30,60,80,90,120,150];
 const near=(a,b,tol,label)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol,name+' '+label+': '+a+' vs '+b);
 const numbers=async locator=>(await locator.locator('mn').allTextContents()).map(x=>Number(x.replace(',','.')));
 assert.equal(await result.isVisible(),false,name+' hidden feedback');
 await button.click();assert.equal(await result.isVisible(),true);
 for(const v of values){
  await range.evaluate((e,value)=>{e.value=String(value);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);
  assert.equal(await range.inputValue(),String(v));
  assert.equal((await numbers(root.locator('output')))[0],v);
  if(slug==='temperaturstralning'){
   const peak=2.897771955e6/v;
   const pts=(await root.locator('svg polyline').getAttribute('points')).trim().split(/\s+/).map(x=>x.split(',').map(Number));
   const peakPoint=pts.reduce((a,b)=>a[1]<=b[1]?a:b);
   near(350+(peakPoint[0]-80)*650/630,peak,3,name+' curve maximum nm');
   const marker=await root.locator('svg path[stroke-dasharray]').getAttribute('d');
   const x=Number(marker.match(/^M([\d.]+)/)[1]);
   near(350+(x-80)*650/630,peak,0.2,'Wien marker');
   const vals=await numbers(result);near(vals.at(-1),Math.round(peak),1,'displayed Wien maximum');
  }else if(slug==='fotoelektrisk-effekt'){
   const emission=v<=620,energy=1239.841984/v;
   assert.equal(await root.locator('svg circle').count(),emission?1:0,name+' emission');
   const vals=await numbers(result);near(vals[0],energy,Math.abs(1240/v-2)<0.01?0.001:0.006,'photon energy');
   if(emission){near(vals[1],Math.max(0,energy-2),Math.abs(1240/v-2)<0.01?0.001:0.006,'kinetic energy');if(v===619){assert.ok(vals[0]>2);assert.ok(vals[1]>0)}if(v===620){assert.equal(vals[0],2);assert.equal(vals[1],0)}}
   else{assert.match(await result.innerText(),/ingen fotoemission/);if(v===621)assert.ok(vals[0]<2,name+' no rounded equality at threshold')}
  }else if(slug==='compton-parbildning-annihilation'){
   const expected=511/(1+(511/510.99895)*(1-Math.cos(v*Math.PI/180)));
   const vector=async key=>{const d=await root.locator('[data-vector="'+key+'"]').getAttribute('d');const q=d.match(/-?\d+(?:\.\d+)?/g).map(Number);assert.equal(q.length,4);return [q[2]-q[0],q[3]-q[1]]};
   const a=await vector('photon'),b=await vector('electron');
   near(a[0]+b[0],150,1e-8,'momentum x');near(a[1]+b[1],0,1e-8,'momentum y');
   near(Math.hypot(...a)/150*511,expected,0.01,'photon vector energy');
   near(Math.atan2(-a[1],a[0])*180/Math.PI,v,1e-8,'scattering angle');
   const vals=await numbers(result);near(vals[0],expected,0.6,'displayed scattered energy keV');
  }else throw Error('Unexpected model '+slug);
  await bounds(p,s,name+' model '+v);await checkModelLabels(root.locator('svg'),name+' model '+v);await shot(p,name+'-model-'+v);
 }
 await range.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},initial);await button.click();assert.equal(await result.isVisible(),false);
}
async function checkProofLayout(p,d,name){if(width!==1920||!(await d.getAttribute('class')||'').includes('lesson-motivation'))return;await p.evaluate(()=>window.scrollTo(0,0));await pause(p);const r=await d.evaluate(e=>{const s=e.closest('.slide'),m=s.querySelector('.spring-proof-main'),a=m.getBoundingClientRect(),b=e.getBoundingClientRect();return {mainRight:a.right,proofLeft:b.left,mainBottom:a.bottom+scrollY,proofBottom:b.bottom+scrollY,viewport:innerHeight,grid:getComputedStyle(s).display}});assert.equal(r.grid,'grid',name+' wide proof columns');assert.ok(r.mainRight<=r.proofLeft,name+' proof beside main content');assert.ok(r.mainBottom<=r.viewport+3&&r.proofBottom<=r.viewport+3,name+' main and derivation fit projector height '+JSON.stringify(r));}
async function focusProof(p,d,name){await panel(p,'pf-toggle');await panel(p,'pf-default');assert.equal(await p.locator('#pf-range').inputValue(),'20');await panel(p,'pf-all');assert.equal(await d.evaluate(e=>e.open),false,name+' show-all never opens answer');await panel(p,'pf-none');await d.locator(':scope > summary').click();await pause(p);assert.equal(await d.evaluate(e=>e.open),true,name+' opens under focus');const states=await d.evaluate(e=>[...e.querySelectorAll('[data-pf-block]')].filter(x=>x.getClientRects().length&&!x.closest('[hidden]')&&getComputedStyle(x).visibility!=='hidden'&&![...x.closest('.slide').querySelectorAll('details:not([open])')].some(z=>z.contains(x)&&!z.querySelector(':scope > summary')?.contains(x))).map(x=>x.dataset.pfActive));assert.ok(states.length&&states.every(x=>x==='true'),name+' revealed content fully focused '+states);await bounds(p,d,name);await checkProofLayout(p,d,name);await shot(p,name+'-focus');await d.locator(':scope > summary').click();await pause(p);assert.equal(await d.evaluate(e=>e.open),false,name);await panel(p,'pf-toggle');}
(async()=>{await source();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const results=[];
try{for(const path of lessons){const slug=path.split('/').at(-2),ma=path.startsWith('ma5/');const context=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),oldContext=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const p=await context.newPage(),o=await oldContext.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));o.on('pageerror',e=>errors.push('before: '+e.message));p.setDefaultTimeout(10000);o.setDefaultTimeout(10000);
try{
assert.equal((await p.goto('http://127.0.0.1:8123/'+path)).status(),200);assert.equal((await o.goto('http://127.0.0.1:8124/'+path)).status(),200);await p.locator('#pf-handle').waitFor();await pause(p);await goals(p,slug);
const n=await p.locator('.slide').count();assert.equal(n,await o.locator('.slide').count(),slug+' no removed slides');
subset(await expressions(o),await expressions(p),slug+' original MathML');const oldFigures=await figures(o),newFigures=await figures(p);if(slug==='compton-parbildning-annihilation'){const isSolar=x=>x.includes('aria-label="Schematisk böjning av ljus från en stjärna förbi solen till jorden"');assert.equal(oldFigures.filter(isSolar).length,1);assert.equal(newFigures.filter(isSolar).length,1);assert.equal(await p.locator('svg[data-solar-ray]').count(),1);assert.equal(oldFigures.length,newFigures.length);subset(oldFigures.filter(x=>!isSolar(x)),newFigures.filter(x=>!isSolar(x)),slug+' all other original SVGs');}else subset(oldFigures,newFigures,slug+' original SVG');subset(await o.locator('.slide a[href]').evaluateAll(es=>es.map(e=>e.getAttribute('href'))),await p.locator('.slide a[href]').evaluateAll(es=>es.map(e=>e.getAttribute('href'))),slug+' original links');
let details=0,proofs=0;
for(const mode of ma?['repetition','classroom']:['lesson']){if(mode==='classroom'){await p.locator('#mode').click();await o.locator('#mode').click()}if(ma){await p.locator('#jump').selectOption({index:0});await o.locator('#jump').selectOption({index:0});}
for(let i=0;i<n;i++){await select(p,i);await select(o,i);const s=active(p),os=active(o);const name=slug+'-'+mode+'-'+String(i+1).padStart(2,'0');assert.equal(await s.count(),1);assert.equal(await os.count(),1);await bounds(p,s,name);await shot(o,name+'-before');await shot(p,name+'-after');
const newDetails=await s.locator('details:visible').all();
for(const [j,d] of newDetails.entries()){if(await d.evaluate(e=>e.open))continue;const summary=d.locator(':scope > summary');if(!await summary.isVisible())continue;await summary.click();await pause(p);assert.equal(await d.evaluate(e=>e.open),true,name);await bounds(p,d,name+' details '+j);await checkProofLayout(p,d,name+' details '+j);await shot(p,name+'-open-'+j);await summary.click();await pause(p);assert.equal(await d.evaluate(e=>e.open),false,name);details++;
if(await d.getAttribute('data-reasoning')!==null||await d.getAttribute('data-start-recall')!==null){await focusProof(p,d,name+'-proof-'+j);proofs++;}
}
for(const [j,b] of (await s.locator('button.show:visible').all()).entries()){const body=b.locator('xpath=following-sibling::*[1]');assert.equal(await body.isVisible(),false,name+' existing answer hidden');await b.click();await pause(p);assert.equal(await body.isVisible(),true);await bounds(p,body,name+' original button '+j);await shot(p,name+'-button-'+j);await b.click();assert.equal(await body.isVisible(),false)}
await checkSolar(s,name);await checkPhysicsModel(p,s,slug,name);
}}
if(slug==='brytningslagen')await checkGeometry(p);
assert.deepEqual(errors,[],slug+' browser errors');results.push({slug,slides:n,details,proofs,pass:true});console.log('PASS',JSON.stringify(results.at(-1)));
}catch(e){console.error('FAIL',slug,e);results.push({slug,pass:false,error:String(e.stack||e)});await shot(p,slug+'-failure').catch(()=>{});}finally{await context.close();await oldContext.close()}
}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===lessons.length&&results.every(r=>r.pass),'all three Fy2 lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
