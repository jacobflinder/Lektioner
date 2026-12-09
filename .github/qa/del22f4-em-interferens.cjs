'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22f4-ledger.json');
const baseline='c613d2e96475573528f55ce1808f634ad11572c3';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy2-em-interferens-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css"><script defer src="../../../gemensamt/fokuslage.js"></script>';
const mode=' data-focus-pedagogical="fy2-kap4-diffraktion"';
async function exactSource(){for(const f of ledger){const orig=git('show',baseline+':'+f.path),mode=' data-focus-pedagogical="'+f.mode+'"';assert.equal((await fs.readFile(f.path,'utf8')).replace(mode,'').replace(addon,f.hadFocus?addon:''),orig,f.path+' exact source');await fs.writeFile('/tmp/before/'+f.path,orig.replace(addon,''));}for(const file of ['fy2/kapitel-4/interferens-spalt-gitter/lesson.js','fy2/kapitel-4/interferens-spalt-gitter/styles.css','gemensamt/fokuslage.css'])assert.equal(await fs.readFile(file,'utf8'),git('show',baseline+':'+file),file+' unchanged dependency');}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide:not([hidden])');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const clean=n=>{if(n.nodeType===3)return ['text',n.nodeValue];if(n.nodeType!==1)return null;const attrs=[...n.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{if(a.name!=='style')return [a.name,a.value];const v=[...n.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);return v.length?['style',v]:null}).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));return [n.namespaceURI,n.localName,attrs,[...n.childNodes].map(clean).filter(Boolean)]};
 const visible=[s,...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.matches('script,style,template,defs,defs *'));
 const nodeNames=visible.map(e=>({tag:e.localName,text:e.textContent.slice(0,100),markup:e.outerHTML.slice(0,500)}));
 const geom=visible.map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.localName,[b.left+scrollX,b.top+scrollY,b.width,b.height].map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]});
 const paint=visible.map(e=>{const c=getComputedStyle(e);return [c.color,c.webkitTextFillColor,c.opacity,c.visibility]});
 const controls=[...s.querySelectorAll('button,input,select,textarea,details,a[href]')].map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
 const math=[...s.querySelectorAll('math')],bad=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').map(e=>e.outerHTML);
 const malformed=[...s.querySelectorAll('msub,msup,mfrac,mroot,mover,munder,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const overflow=math.filter(vis).flatMap(e=>{const r=e.getBoundingClientRect(),svg=e.closest('svg'),b=svg?.getBoundingClientRect();return r.left< -2||r.right>innerWidth+2||b&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)?[{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom]}]:[]});
 const raw=[...s.querySelectorAll('p,li,h1,h2,h3,button,label,figcaption,summary,td,th,output,span,strong,svg text')].filter(e=>!e.closest('math,foreignObject')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=₀₁₂₃₄₅₆₇₈₉]/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 return {tree:clean(s),geom,nodeNames,paint,controls,bad,malformed,overflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1,h2')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label,paint=true){await Promise.all([p.mouse.move(0,0),a.mouse.move(0,0)]);await Promise.all([p.evaluate(()=>document.activeElement?.blur()),a.evaluate(()=>document.activeElement?.blur())]);await Promise.all([pause(p),pause(a)]);const [x,y]=await Promise.all([snapshot(p),snapshot(a)]);for(const field of ['tree','controls','geom',...(paint?['paint']:[])]){if(field==='geom'){for(let i=0;i<Math.max(x.geom.length,y.geom.length);i++)if(JSON.stringify(x.geom[i])!==JSON.stringify(y.geom[i]))console.error('GEOM DETAIL',label,i,JSON.stringify({after:x.nodeNames[i],before:y.nodeNames[i],a:x.geom[i],b:y.geom[i]}));}assert.deepEqual(x[field],y[field],label+' '+field);}assert.deepEqual(x.bad,[],label+' native MathML');assert.deepEqual(x.malformed,[],label+' MathML arity');assert.deepEqual(x.overflow,[],label+' MathML viewport/figure boundaries');assert.ok(x.scroll<=width+3,label+' document overflow '+x.scroll);assert.equal(x.nested,0,label+' nested focus');assert.equal(x.heading,false,label+' heading excluded');return x;}
async function shot(p,n){await p.screenshot({path:out+'/'+n+'.png',fullPage:true,animations:'disabled'})}
async function level(p,v){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),v+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(v/100));await p.locator('#pf-close').click()}
(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];try{
for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(6000);a.setDefaultTimeout(6000);p.on('pageerror',e=>errors.push(e.message));let slides=0,steps=0,raw=[];
try{const [res,before]=await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);assert.equal(res.status(),200);assert.equal(before.status(),200);await p.locator('#pf-handle').waitFor();await pause(p);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);
for(let i=0;i<f.slides;i++){const name=slug+'-'+(i+1),s=p.locator('.slide:not([hidden])'),os=a.locator('.slide:not([hidden])');assert.equal(await p.locator('#counter').textContent(),(i+1)+' / '+f.slides);
let x=await compare(p,a,name+' off');raw.push({slide:i+1,text:x.raw});await shot(a,name+'-before');await shot(p,name+'-off');
await panel(p,'pf-toggle');await panel(p,'pf-default');x=await compare(p,a,name+' dim',false);assert.ok(x.blocks.length,name+' visible focus blocks');assert.ok(x.blocks.every(b=>b.active==='false'),name+' starts dimmed');await shot(p,name+'-dim');
if(i===0){await level(p,5);await compare(p,a,name+' 5%',false);await level(p,100);await compare(p,a,name+' 100%',false);await panel(p,'pf-default')}
const blocks=s.locator('[data-pf-block]:visible');const ids=await blocks.evaluateAll(es=>es.map((e,i)=>({i,ok:e.matches('p,li,.math,.question')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
if(ids.length>=2){for(const k of ids.slice(0,2)){const h=blocks.nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',name+' independent focus click');}}
await panel(p,'pf-all');await compare(p,a,name+' all');assert.equal(await s.locator('.answer:visible').count(),0,'show all never reveals answer');await shot(p,name+'-all');await panel(p,'pf-none');

const activeFor=async(selector)=>{const states=await s.locator(selector).evaluate(e=>[...document.querySelectorAll('.slide:not([hidden]) [data-pf-block]')].filter(b=>(b===e||b.contains(e)||e.contains(b))&&b.getClientRects().length&&!b.closest('[hidden]')).map(b=>b.getAttribute('data-pf-active')));assert.ok(states.length&&states.every(v=>v==='true'),name+' full focus '+selector+' '+states)};
const both=async(selector)=>{await p.locator(selector).click();await a.locator(selector).click();await pause(p);await pause(a);steps++};
const adjust=async(id,value)=>{for(const t of [p,a])await t.locator('#'+id).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},value);await pause(p);assert.equal(await p.locator('#'+id).inputValue(),String(value));steps++};
const sim=s.locator('button.investigate');
if(await sim.count()){
 const id=await sim.getAttribute('data-sim'),sel='button[data-sim="'+id+'"]',result={distance:'intensityResults',medium:'mediumResults',pol:'polResults'}[id],svg={distance:'sphere',medium:'mediumWave',pol:'polAxis'}[id];
 assert.equal(await s.locator('#'+id).isDisabled(),true);assert.equal(await s.locator('#'+result).isHidden(),true);
 await both(sel);assert.equal(await s.locator('#'+id).isEnabled(),true);await activeFor('#'+result);await activeFor('#'+svg);
 await panel(p,'pf-all');await compare(p,a,name+' investigation');
 const cases=id==='distance'?[1,2,3,1]:id==='medium'?[1,1.33,1.5,2.42,2.5,1]:[0,45,90,0];
 for(const v of cases){await adjust(id,v);await panel(p,'pf-all');await compare(p,a,name+' '+id+' '+v);const read=async n=>Number((await s.locator('#'+n+' [data-value]').textContent()).replace(',','.'));if(id==='distance'){assert.ok(Math.abs(await read('areaOut')-v*v)<.011);assert.ok(Math.abs(await read('intOut')-100/v**2)<.051)}if(id==='medium'){assert.ok(Math.abs(await read('vOut')-1/v)<.006);assert.ok(Math.abs(await read('lambdaOut')-1/v)<.006)}if(id==='pol')assert.ok(Math.abs(await read('polLight')-100*Math.cos(v*Math.PI/180)**2)<.051);await shot(p,name+'-'+id+'-'+v);}
 if(id==='medium'){for(const v of ['1.33','1.50','2.42','1']){await both('[data-n="'+v+'"]');await panel(p,'pf-all');await compare(p,a,name+' material '+v);}const curve=s.locator('#mediumWave'),before=await curve.getAttribute('d');await both('#wavePlay');await p.waitForFunction(d=>document.getElementById('mediumWave').getAttribute('d')!==d,before);await both('#waveReset');await panel(p,'pf-all');await compare(p,a,name+' wave reset');}
 await panel(p,'pf-none');
}
if(await s.locator('#showSim').count()){
 assert.equal(await s.locator('#simFigure').isHidden(),true);await both('#showSim');await activeFor('#simFigure');await panel(p,'pf-all');
 for(const color of ['532','650']){await both('[data-wavelength="'+color+'"]');for(const v of [300,600,800,600]){await adjust('density',v);await panel(p,'pf-all');await compare(p,a,name+' density '+v+' color '+color);const angle=Math.asin(+color*v/1e6),numbers=await s.locator('#simStatus math mn').allTextContents();assert.ok(numbers.includes((angle*180/Math.PI).toFixed(1).replace('.',',')));assert.ok(numbers.includes((200*Math.tan(angle)).toFixed(1).replace('.',',')));await shot(p,name+'-'+color+'-'+v);}}
 await both('#showSim');assert.equal(await s.locator('#simFigure').isHidden(),true);await panel(p,'pf-none');
}
const btn=s.locator('button.reveal:visible:not(:disabled)'),oldbtn=os.locator('button.reveal:visible:not(:disabled)');assert.equal(await btn.count(),await oldbtn.count());
for(let j=0;j<await btn.count();j++){
 const b=btn.nth(j),ob=oldbtn.nth(j),target=await b.getAttribute('data-target');
 const revealed=target?s.locator('#'+target):b.locator('xpath=following-sibling::*[1]');
 await panel(p,'pf-none');await b.click();await ob.click();await pause(p);assert.equal(await revealed.isVisible(),true);
 const focusStates=await revealed.evaluate(e=>[e,...e.querySelectorAll('[data-pf-block]')].filter(x=>x.hasAttribute('data-pf-block')&&x.getClientRects().length&&!x.closest('[hidden]')).map(x=>x.getAttribute('data-pf-active')));assert.ok(focusStates.length&&focusStates.every(v=>v==='true'),name+' newly opened solution fully legible '+focusStates);
 await compare(p,a,name+' reveal dim',false);await panel(p,'pf-all');await compare(p,a,name+' reveal all');await shot(p,name+'-reveal-'+j);
 if(await revealed.locator('#emStep').count()){const wave=revealed.locator('#eWave'),initial=await wave.getAttribute('d');await both('#emStep');assert.notEqual(await wave.getAttribute('d'),initial);await panel(p,'pf-all');await compare(p,a,name+' em step');await both('#emPlay');await p.waitForFunction(d=>document.getElementById('eWave').getAttribute('d')!==d,initial);await both('#emReset');await panel(p,'pf-all');await compare(p,a,name+' em reset');}
 await panel(p,'pf-none');await b.click();await ob.click();await compare(p,a,name+' close',false);assert.equal(await revealed.isVisible(),false);steps+=2;
}
if(await sim.count()){const id=await sim.getAttribute('data-sim');await both('button[data-sim="'+id+'"]');assert.equal(await s.locator('#'+id).isDisabled(),true);await panel(p,'pf-all');await compare(p,a,name+' reset investigation');}
for(const link of await s.locator('a[href]:visible').elementHandles()){const href=await link.getAttribute('href');await link.evaluate(e=>e.addEventListener('click',ev=>{ev.preventDefault();e.dataset.pfQaLink='clicked'},{once:true}));await link.click();assert.equal(await link.getAttribute('data-pf-qa-link'),'clicked');assert.equal(await link.getAttribute('href'),href);await link.evaluate(e=>delete e.dataset.pfQaLink);steps++;}
await panel(p,'pf-toggle');await compare(p,a,name+' off again');slides++;if(i+1<f.slides){await p.locator('#next').click();await a.locator('#next').click();await pause(p);await panel(p,'pf-toggle');const state=await snapshot(p);assert.ok(state.blocks.every(b=>b.active==='false'),name+' next slide resets');await panel(p,'pf-toggle');}}
assert.deepEqual(errors,[]);results.push({slug,slides,steps,raw,pass:true});console.log('PASS',slug,slides,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,slides,steps,raw,pass:false,error:String(e.stack||e).slice(0,10000),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close();}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'both lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
