'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const sol=require('./fy2-v6-v8-source.cjs');
const ledger=require('../../granskning/mathml-del-22f2-support-ledger.json');
const baseline='46f86542066bf8d86ac9c78d1a92e4746a716d9c';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy2-support-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css"><script defer src="../../../gemensamt/fokuslage.js"></script>';
const mode=' data-focus-pedagogical="fy2-kap4-shared"';
const jaflaTag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-source-help></script>';
const stripAddons=s=>{assert.ok(s.split(jaflaTag).length<=2,'duplicate Jafla source-help tag');return s.replace(addon,'').replace(mode,'').replace(jaflaTag,'')}
async function exactSource(){const edits=[];for(const f of ledger){let orig=git('show',baseline+':'+f.path);for(const e of edits.filter(x=>x.path===f.path)){assert.equal(orig.split(e.before).length,2);orig=orig.replace(e.before,e.after);}if(f.path==='fy2/kapitel-4/cd-laboration/index.html'){const journal=require('../../granskning/vecka06-08-edits.json');let prior=git('show',journal.baseline+':'+f.path);assert.equal(stripAddons(prior),orig,f.path+' unchanged historical reference before spring revision');for(const e of journal.edits[f.path]){assert.equal(prior.split(e.before).length,2,f.path+' unique reviewed edit');prior=prior.replace(e.before,()=>e.after)}orig=stripAddons(prior);}orig=sol.check(f.path,orig,await fs.readFile(f.path,'utf8'),stripAddons);await fs.writeFile('/tmp/before/'+f.path,orig);if(sol.revised(f.path))sol.copyDependencies(f.path,'/tmp/before');}for(const file of ['fy2/kapitel-4/_shared/lesson.js','fy2/kapitel-4/_shared/models.js','fy2/kapitel-4/_shared/lesson.css','gemensamt/fokuslage.css']){let expected=git('show',baseline+':'+file);const journal=require('../../granskning/vecka10-12-fy2-model-edits.json');if(file===journal.path){assert.equal(git('show',journal.baseline+':'+file),expected,file+' unchanged historical reference before model correction');for(const e of journal.edits){assert.equal(expected.split(e.before).length,2,file+' unique model edit');expected=expected.replace(e.before,()=>e.after)}await fs.writeFile('/tmp/before/'+file,expected);}assert.equal(await fs.readFile(file,'utf8'),expected,file+' unchanged dependency except documented correction');}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide.active');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const clean=n=>{if(n.nodeType===3)return ['text',n.nodeValue];if(n.nodeType!==1)return null;const attrs=[...n.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{if(a.name!=='style')return [a.name,a.value];const v=[...n.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);return v.length?['style',v]:null}).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));return [n.namespaceURI,n.localName,attrs,[...n.childNodes].map(clean).filter(Boolean)]};
 const visible=[s,...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.matches('script,style,template,defs,defs *'));
 const origin=s.getBoundingClientRect();
 const geom=visible.map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.localName,[b.left-origin.left,b.top-origin.top,b.width,b.height].map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]});
 const paint=visible.map(e=>{const c=getComputedStyle(e);return [c.color,c.webkitTextFillColor,c.opacity,c.visibility]});
 const controls=[...s.querySelectorAll('button,input,select,textarea,details,a[href]')].map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
 const math=[...s.querySelectorAll('math')],bad=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').map(e=>e.outerHTML);
 const malformed=[...s.querySelectorAll('msub,msup,mfrac,mroot,mover,munder,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const overflow=math.filter(vis).flatMap(e=>{const r=e.getBoundingClientRect(),svg=e.closest('svg'),b=svg?.getBoundingClientRect();return r.left< -2||r.right>innerWidth+2||b&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)?[{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom]}]:[]});
 const raw=[...s.querySelectorAll('p,li,h1,h2,h3,button,label,figcaption,summary,td,th,output,span,strong,svg text')].filter(e=>!e.closest('math,foreignObject')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=₀₁₂₃₄₅₆₇₈₉]/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 return {tree:clean(s),geom,origin:[origin.left+scrollX,origin.top+scrollY].map(n=>Math.round(n*10)/10),paint,controls,bad,malformed,overflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1,h2')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label,paint=true){await Promise.all([p.mouse.move(0,0),a.mouse.move(0,0)]);await Promise.all([p.evaluate(()=>document.activeElement?.blur()),a.evaluate(()=>document.activeElement?.blur())]);await Promise.all([pause(p),pause(a)]);const [x,y]=await Promise.all([snapshot(p),snapshot(a)]);for(const field of ['tree','controls','geom',...(paint?['paint']:[])])assert.deepEqual(x[field],y[field],label+' '+field);assert.ok(Math.abs(x.origin[0]-y.origin[0])<=0.5,label+' slide horizontal position');assert.ok(Math.abs(x.origin[1]-y.origin[1])<=(width<=600?60:2),label+' slide header offset '+x.origin[1]+' vs '+y.origin[1]);assert.deepEqual(x.bad,[],label+' native MathML');assert.deepEqual(x.malformed,[],label+' MathML arity');assert.deepEqual(x.overflow,[],label+' MathML viewport/figure boundaries');assert.ok(x.scroll<=width+3,label+' document overflow '+x.scroll);assert.equal(x.nested,0,label+' nested focus');assert.equal(x.heading,false,label+' heading excluded');return x;}
async function shot(p,n){await p.screenshot({path:out+'/'+n+'.png',fullPage:true,animations:'disabled'})}
async function level(p,v){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),v+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(v/100));await p.locator('#pf-close').click()}
(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];try{
for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(6000);a.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.message));let slides=0,steps=0,raw=[];
try{const [res,before]=await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);assert.equal(res.status(),200);assert.equal(before.status(),200);await p.locator('#pf-handle').waitFor();await pause(p);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);assert.equal(await p.locator('main math').count(),(sol.journal.files[f.path]?.math??f.math));assert.equal(await p.locator('main button.show').count(),(sol.journal.files[f.path]?.reveals??f.reveals));
for(let i=0;i<f.slides;i++){const name=slug+'-'+(i+1),s=p.locator('.slide.active'),os=a.locator('.slide.active');assert.equal(await p.locator('#count').textContent(),(i+1)+' / '+f.slides);
let x=await compare(p,a,name+' off');raw.push({slide:i+1,text:x.raw});await shot(a,name+'-before');await shot(p,name+'-off');
await panel(p,'pf-toggle');await panel(p,'pf-default');x=await compare(p,a,name+' dim',false);assert.ok(x.blocks.length,name+' visible focus blocks');assert.ok(x.blocks.every(b=>b.active==='false'),name+' starts dimmed');await shot(p,name+'-dim');
if(i===0){await level(p,5);await compare(p,a,name+' 5%',false);await level(p,100);await compare(p,a,name+' 100%',false);await panel(p,'pf-default')}
const blocks=s.locator('[data-pf-block]:visible');const ids=await blocks.evaluateAll(es=>es.map((e,i)=>({i,ok:e.matches('p,li,.math,.question')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
if(ids.length>=1){for(const k of ids.slice(0,2)){const h=blocks.nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',name+' independent focus click');}}
await panel(p,'pf-all');await compare(p,a,name+' all');assert.equal(await s.locator('.reveal:visible').count(),0,'show all never reveals hidden answers');await shot(p,name+'-all');await panel(p,'pf-none');
// WebKit can report a nested summary as visible while its parent is closed.
 // Open top-level disclosures first, then test their nested disclosures in place.
 const details=s.locator('details'),oldDetails=os.locator('details');
 for(let di=0;di<await details.count();di++){
  const d=details.nth(di),od=oldDetails.nth(di);
  if(await d.evaluate(e=>!!e.parentElement.closest('details')))continue;
  assert.equal(await d.evaluate(e=>e.open),false);
  await d.locator(':scope > summary').click();await od.locator(':scope > summary').click();
  await pause(p);await pause(a);assert.equal(await d.evaluate(e=>e.open),true);
  await compare(p,a,name+' details '+di+' dim',false);await panel(p,'pf-all');await compare(p,a,name+' details '+di+' all');await shot(p,name+'-details-'+di);await panel(p,'pf-none');
  const nested=d.locator('details'),oldNested=od.locator('details');
  for(let ni=0;ni<await nested.count();ni++){
   const child=nested.nth(ni),oldChild=oldNested.nth(ni);
   await child.locator(':scope > summary').click();await oldChild.locator(':scope > summary').click();
   await pause(p);await pause(a);assert.equal(await child.evaluate(e=>e.open),true);
   await compare(p,a,name+' nested '+di+'/'+ni,false);await panel(p,'pf-all');await compare(p,a,name+' nested all '+di+'/'+ni);await shot(p,name+'-nested-'+di+'-'+ni);await panel(p,'pf-none');
   await child.locator(':scope > summary').click();await oldChild.locator(':scope > summary').click();steps+=2;
  }
  await d.locator(':scope > summary').click();await od.locator(':scope > summary').click();
  await pause(p);await pause(a);assert.equal(await d.evaluate(e=>e.open),false);steps+=2;
 }
 const btn=s.locator('button.show:visible'),oldbtn=os.locator('button.show:visible');assert.equal(await btn.count(),await oldbtn.count());
for(let j=0;j<await btn.count();j++){for(const b of [btn.nth(j),oldbtn.nth(j)])await b.click();await pause(p);const revealed=btn.nth(j).locator('xpath=following-sibling::*[1]');assert.equal(await revealed.isVisible(),true);const focusStates=await revealed.evaluate(e=>[e,...e.querySelectorAll('[data-pf-block]')].filter(x=>x.hasAttribute('data-pf-block')&&x.getClientRects().length).map(x=>x.getAttribute('data-pf-active')));assert.ok(focusStates.length&&focusStates.every(v=>v==='true'),name+' newly opened solution fully legible '+focusStates);await compare(p,a,name+' reveal dim',false);await panel(p,'pf-all');await compare(p,a,name+' reveal all');await shot(p,name+'-reveal-'+j);await panel(p,'pf-none');for(const b of [btn.nth(j),oldbtn.nth(j)])await b.click();await compare(p,a,name+' close',false);assert.equal(await revealed.isVisible(),false);steps+=2;}
assert.equal(await s.locator('.model').count(),0,'No new models on lab or assessment support pages');
for(const link of await s.locator('a[href]:visible').elementHandles()){const href=await link.getAttribute('href');await link.evaluate(e=>e.addEventListener('click',ev=>{ev.preventDefault();e.dataset.pfQaLink='clicked'},{once:true}));await link.click();assert.equal(await link.getAttribute('data-pf-qa-link'),'clicked');assert.equal(await link.getAttribute('href'),href);await link.evaluate(e=>delete e.dataset.pfQaLink);steps++;}
await panel(p,'pf-toggle');await compare(p,a,name+' off again');slides++;if(i+1<f.slides){await p.locator('#next').click();await a.locator('#next').click();await pause(p);await panel(p,'pf-toggle');const state=await snapshot(p);assert.ok(state.blocks.every(b=>b.active==='false'),name+' next slide resets');await panel(p,'pf-toggle');}}
assert.deepEqual(errors,[]);results.push({slug,slides,steps,raw,pass:true});console.log('PASS',slug,slides,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,slides,steps,raw,pass:false,error:String(e.stack||e).slice(0,10000),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close();}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all five pages must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
