'use strict';
const {teachingHTML,focusOnly}=require('./jafla-v4-compat.cjs');
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22g7-ledger.json');
const baseline='fcfe41f890edf19ec885e8bd851a97c34bfd03f3';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy1-kap9-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});

const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css" data-focus-asset><script defer src="../../../gemensamt/fokuslage.js" data-focus-asset></script><style data-focus-asset>html[data-focus-pedagogical="fy1-kap9"] #pf-ui[data-pf-docked="true"]{left:clamp(0px,var(--pf-dock-left,0px),max(0px,calc(100vw - 56px)))}</style>';
// The original focus-only baseline stays in force for all unchanged files.
 // Explicit approved lesson updates are pinned per file, never to a moving branch.
async function exactSource(){for(const f of ledger){
 let originalHTML=git('show',baseline+':'+f.path).replace(f.pilot?"<link rel=\"stylesheet\" href=\"../../../gemensamt/fokuslage.css\"><script defer src=\"../../../gemensamt/fokuslage.js\"></script>\n":'\u0000','');
 for(const edit of f.htmlRepairs||[]){assert.equal(originalHTML.split(edit.before).length,2);originalHTML=originalHTML.replace(edit.before,()=>edit.after)}
 const approvedHTML=f.approvedSources?.[f.path];
 if(approvedHTML){originalHTML=git('show',approvedHTML+':'+f.path).replace(' data-focus-pedagogical="fy1-kap9"','').replace(addon,'');}
 let actual=teachingHTML(await fs.readFile(f.path,'utf8'),f.path).replace(' data-focus-pedagogical="fy1-kap9"','').replace(addon,'');
 // The helper is an additive sibling after navigation; assert exactly the two documented integration tags, then verify every byte of the original lesson.
 for(const addition of f.jaflaAdditions||[]){assert.equal(actual.split(addition).length,2,f.path+' exact Jafla addition');actual=actual.replace(addition,'');}
 // The 2026-12-15 additive visualisation is verified separately against the
 // previous published lesson by visualisering-karnreaktioner.cjs. For this
 // focus-only comparison use identical lesson content on both sides.
 if(f.model==='aktivitet-och-halveringstid'){
  const tag='<script defer src="../../../gemensamt/lektionsfigurer-vecka2.js" data-week2-kind="decay"></script>\n';
  assert.equal(actual.split(tag).length,2,f.path+' exact week-2 figure integration');
  actual=actual.replace(tag,'');
 }
 let focusBaseline=originalHTML;
 if(f.model==='karnreaktioner'){
  const tag='  <script src="visualisering.js"></script>\n';
  assert.equal(actual.split(tag).length,2,f.path+' exact visualisation integration');
  actual=actual.replace(tag,'');
  const sourcePath='fy1/kapitel-9/karnreaktioner/visualisering.js';
  const visual=git('show','b4db03161f84bc3191c4ab010c377298cf69e8b3:'+sourcePath);
  assert.equal(await fs.readFile(sourcePath,'utf8'),visual,sourcePath+' pinned visualisation');
  assert.equal(originalHTML.split('</body>').length,2);
  focusBaseline=originalHTML.replace('</body>',tag+'</body>');
  await fs.writeFile('/tmp/before/'+sourcePath,visual);
 }
 assert.equal(actual,originalHTML,f.path);
 if(approvedHTML||f.htmlRepairs?.length)await fs.writeFile('/tmp/before/'+f.path,focusBaseline);
 for(const path of f.files){const approved=f.didacticSources?.[path]||f.approvedSources?.[path];let original=git('show',(approved||baseline)+':'+path);const repairs=approved?[]:(f.dependencyRepairs?.[path]||[]);for(const edit of repairs){assert.equal(original.split(edit.before).length,2);original=original.replace(edit.before,()=>edit.after)}const appended=f.approvedAppends?.[path];if(appended)original+=appended;if(path==="fy1/kapitel-9/stralning-moter-materia/stralning-moter-materia.js"){const before=String.raw`<mfrac><mrow><mi mathvariant=\"normal\">C</mi></mrow><mrow><mi mathvariant=\"normal\">s</mi></mrow></mfrac>`,after=String.raw`<mi mathvariant=\"normal\">C</mi><mo>/</mo><mi mathvariant=\"normal\">s</mi>`;assert.equal(original.split(before).length,2,"Exactly one reviewed C/s unit token");original=original.replace(before,after);}if(require('./fy1-unit-spacing.cjs').sources.has(path))original=require('./fy1-unit-spacing.cjs').expectedSpacing(original,true);original=require('./fy1-classroom-wording.cjs').applyWording(original,path);if(path==='fy1/kapitel-9/stralning-moter-materia/gm-frame.js'){const sha=raw=>require('node:crypto').createHash('sha1').update('blob '+Buffer.byteLength(raw)+'\0').update(raw).digest('hex');assert.equal(sha(original),'869f1e2c0930d4ff8bb3c51f05d2f61ec7f50c56','original GM resize adapter');const reviewed=await fs.readFile(path,'utf8');assert.equal(sha(reviewed),'d71993aa24e722abb6d952e7678c903933955419','Sol GM resize adapter');original=reviewed;await fs.writeFile('/tmp/before/'+path,original);}assert.equal(await fs.readFile(path,'utf8'),original,path);if(approved||repairs.length||appended||require('./fy1-unit-spacing.cjs').sources.has(path)||require('./fy1-classroom-wording.cjs').edits.some(e=>e[0]===path))await fs.writeFile('/tmp/before/'+path,original);}
}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide.active');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const clean=n=>{if(n.nodeType===1&&n.matches('.week2-explanation'))return null;if(n.nodeType===3)return ['text',n.nodeValue];if(n.nodeType!==1)return null;const attrs=[...n.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{if(a.name!=='style')return [a.name,a.value];const v=[...n.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);return v.length?['style',v]:null}).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));return [n.namespaceURI,n.localName,attrs,[...n.childNodes].map(clean).filter(Boolean)]};
 const visible=[s,...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.closest('.week2-explanation')&&!e.matches('script,style,template,defs,defs *'));
 const nodeNames=visible.map(e=>({tag:e.localName,text:e.textContent.slice(0,100),markup:e.outerHTML.slice(0,500)}));
 // The additive V2 explanations have dedicated figure/layout coverage. Hide them only while synchronously measuring the pre-existing lesson geometry, then restore the exact inline styles before returning.
 const additions=[...s.querySelectorAll('.week2-explanation')],savedStyles=additions.map(e=>e.getAttribute('style'));
 let geom;
 try{
  additions.forEach(e=>e.style.setProperty('display','none','important'));
  geom=visible.map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e),origin=s.getBoundingClientRect();const box=e.namespaceURI==='http://www.w3.org/2000/svg'&&e.ownerSVGElement&&typeof e.getBBox==='function'?e.getBBox():null;return [e.localName,(box?[box.x,box.y,box.width,box.height]:[b.left-origin.left,b.top-origin.top,b.width,b.height]).map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]});
 }finally{additions.forEach((e,i)=>savedStyles[i]===null?e.removeAttribute('style'):e.setAttribute('style',savedStyles[i]))}
 const paint=visible.map(e=>{const c=getComputedStyle(e);return [c.color,c.webkitTextFillColor,c.opacity,c.visibility]});
 const controls=[...s.querySelectorAll('button,input,select,textarea,details,a[href]')].filter(e=>!e.closest('.week2-explanation')).map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
 const math=[...s.querySelectorAll('math')].filter(e=>!e.closest('.week2-explanation')),bad=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||e.parentElement?.closest('math')).map(e=>e.outerHTML);
 const malformed=[...s.querySelectorAll('msub,msup,mfrac,mroot,mover,munder,msubsup,munderover')].filter(e=>!e.closest('.week2-explanation')).filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const overflow=math.filter(vis).flatMap(e=>{const r=e.getBoundingClientRect(),svg=e.closest('svg'),b=svg?.getBoundingClientRect();const box=e.closest('.practice .answer');if(box&&!svg){const c=box.getBoundingClientRect(),st=getComputedStyle(box),right=c.right-parseFloat(st.paddingRight)-parseFloat(st.borderRightWidth);if(r.right>right+2)return [{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom],answerRight:right}];}return r.left< -2||r.right>innerWidth+2||b&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)?[{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom]}]:[]});
 const raw=[...s.querySelectorAll('p,li,h1,h2,h3,button,label,figcaption,summary,td,th,output,span,strong,svg text')].filter(e=>!e.closest('math,foreignObject,.week2-explanation')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=₀₁₂₃₄₅₆₇₈₉]/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(e=>vis(e)&&!e.closest('.week2-explanation')).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 return {tree:clean(s),geom,nodeNames,paint,controls,bad,malformed,overflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1,h2')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label,paint=true){await Promise.all([p.mouse.move(0,0),a.mouse.move(0,0)]);await Promise.all([p.evaluate(()=>document.activeElement?.blur()),a.evaluate(()=>document.activeElement?.blur())]);await Promise.all([p,a].map(page=>page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}))));await Promise.all([pause(p),pause(a)]);const [x,y]=await Promise.all([snapshot(p),snapshot(a)]);for(const field of ['tree','controls','geom',...(paint?['paint']:[])]){if(field==='geom'){for(let i=0;i<Math.max(x.geom.length,y.geom.length);i++)if(JSON.stringify(x.geom[i])!==JSON.stringify(y.geom[i]))console.error('GEOM DETAIL',label,i,JSON.stringify({after:x.nodeNames[i],before:y.nodeNames[i],a:x.geom[i],b:y.geom[i]}));}if(field==='geom'){assert.equal(x.geom.length,y.geom.length,label+' geometry node count');for(let i=0;i<x.geom.length;i++){const u=x.geom[i],v=y.geom[i];if(engine==='webkit'&&u[0]==='mi'&&v[0]==='mi'&&['α','θ'].includes(x.nodeNames[i].text)&&x.nodeNames[i].text===y.nodeNames[i].text&&u[1].slice(0,3).every((n,k)=>n===v[1][k])&&Math.abs(u[1][3]-v[1][3])<=1){assert.deepEqual([u[0],...u.slice(2)],[v[0],...v.slice(2)],label+' Greek glyph ink style');continue;}assert.deepEqual(u,v,label+' geometry node '+i);}}else assert.deepEqual(x[field],y[field],label+' '+field);}assert.deepEqual(x.bad,[],label+' native MathML');assert.deepEqual(x.malformed,[],label+' MathML arity');assert.deepEqual(x.overflow,[],label+' MathML viewport/figure boundaries');assert.ok(x.scroll<=width+3,label+' document overflow '+x.scroll);assert.equal(x.nested,0,label+' nested focus');assert.equal(x.heading,false,label+' heading excluded');return x;}
async function shot(p,n){await p.screenshot({path:out+'/'+n+'.png',fullPage:true,animations:'disabled'})}
async function level(p,v){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),v+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(v/100));await p.locator('#pf-close').click()}





(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];await focusOnly(ctx);await focusOnly(old);
for(const c of [ctx,old])await c.addInitScript(()=>{let seed=123456789;Math.random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}});
try{for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(12000);a.setDefaultTimeout(12000);for(const q of [p,a]){await q.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Media fixture</title>'}));q.on('pageerror',e=>errors.push(e.message));q.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});}const s=p.locator('.slide.active'),os=a.locator('.slide.active');let visits=0,steps=0,raw=[];
const both=async(sel)=>{await p.locator(sel).click();await a.locator(sel).click();await Promise.all([pause(p),pause(a)]);steps++};
const input=async(sel,value)=>{for(const q of [p,a])await q.locator(sel).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))},value);await Promise.all([pause(p),pause(a)]);steps++};
const check=async(n)=>{const x=await compare(p,a,n+' dim',false);raw.push({state:n,text:x.raw});await panel(p,'pf-all');await compare(p,a,n+' all');await shot(p,n);await panel(p,'pf-none')};
const visible=async(sel)=>await s.locator(sel).first().isVisible();
async function focused(el,name){const states=await el.evaluate(e=>[...e.closest('.slide').querySelectorAll('[data-pf-block]')].filter(b=>(b.contains(e)||e.contains(b))&&b.getClientRects().length&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&![...b.closest('.slide').querySelectorAll('details:not([open])')].some(d=>d!==b&&d.contains(b)&&!d.querySelector(':scope > summary')?.contains(b))).map(b=>b.dataset.pfActive));assert.ok(states.length&&states.every(x=>x==='true'),name+' active blocks '+states);}
async function details(n){const selector='details:not(.week2-explanation)',count=await s.locator(selector).count();for(let i=0;i<count;i++){const d=s.locator(selector).nth(i),o=os.locator(selector).nth(i);if(!await d.locator(':scope > summary').isVisible()||await d.evaluate(e=>e.open))continue;await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;await check(n+' details-'+i);}}
try{
for(const mode of ['class','repeat']){
 await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);await p.locator('#pf-handle').waitFor();await pause(p);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
 assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);if(mode==='repeat')await both('#repeatmode');
 for(let i=0;i<f.slides;i++){
  const name=slug+'-'+(i+1)+'-'+mode;await input('#jump',i);await both('#reset');assert.equal(await s.getAttribute('id'),'bild-'+(i+1));
  if(slug==='stralning-moter-materia'&&i===5){for(const page of [p,a]){await page.locator('.slide.active .sim-frame').scrollIntoViewIfNeeded();await page.frameLocator('.slide.active .sim-frame').locator('#run').waitFor({state:'visible'});}await Promise.all([pause(p),pause(a)]);}
  const x=await compare(p,a,name+' off');if(slug==='isotoper-och-nuklider'&&width===1280&&(i===5||i===6)){assert.ok(await s.evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight+12),name+' projector content');assert.ok(await p.locator('.end-controls').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight+12),name+' projector navigation');}if(slug==='aktivitet-och-halveringstid'&&i===7){assert.equal(await s.locator('.source-note .text math').count(),2,name+' source formula MathML');assert.equal(await s.locator('.eyebrow math').count(),1,name+' header formula MathML');}raw.push({state:name,text:x.raw});await shot(a,name+'-before');await shot(p,name+'-off');await panel(p,'pf-toggle');await panel(p,'pf-default');
  const dim=await compare(p,a,name+' dim',false);assert.ok(dim.blocks.length&&dim.blocks.every(b=>b.active==='false'),name+' initial blocks');await shot(p,name+'-dim');
  if(i===0&&mode==='class'){await level(p,5);await compare(p,a,name+' 5%',false);await level(p,100);await compare(p,a,name+' 100%',false);await panel(p,'pf-default')}
  const targets=await s.locator('[data-pf-block]:visible').evaluateAll(es=>es.map((e,i)=>({i,ok:e.matches('p,li,.question')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.textContent.trim()})).filter(x=>x.ok).map(x=>x.i));
  if(targets.length>=2){for(const k of targets.slice(0,2)){const h=s.locator('[data-pf-block]:visible').nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',name+' independently active')}}
  await check(name+' initial');await details(name);
  // Never use "Visa alla" to reveal a hidden step. Click the original lesson control.
  for(let j=0;j<await s.locator('.step').count();j++){if(await s.locator('.step').nth(j).isVisible())continue;await both('#step');assert.equal(await s.locator('.step').nth(j).isVisible(),true,name+' step '+j);await focused(s.locator('.step').nth(j),name+' step '+j);await check(name+' step-'+j)}
  const quiz=s.locator('.quiz');if(await quiz.count()&&await quiz.isVisible()){
   for(let j=0;j<await quiz.locator('[data-choice]').count();j++){await quiz.locator('[data-choice]').nth(j).click();await os.locator('.quiz [data-choice]').nth(j).click();await Promise.all([pause(p),pause(a)]);steps++;if(slug==='straldoser'){for(const q of [quiz,os.locator('.quiz')]){assert.equal(await q.locator('.feedback-toggle').innerText(),'Visa återkoppling',name+' explicit feedback required');assert.equal(await q.locator('button.good,button.wrong').count(),0,name+' correctness hidden until explicit reveal');assert.equal(await q.locator('.feedback').innerText(),'Förklara ditt val för en kamrat innan facit visas.',name+' no premature hint');}}if(mode==='repeat'&&/^Dölj/.test(await quiz.locator('.feedback-toggle').innerText()))await focused(quiz.locator('.feedback'),name+' repeat feedback');await check(name+' choice-'+j)}
   if(await quiz.locator('.feedback-toggle').isVisible()){await both('.slide.active .quiz .feedback-toggle');if(/^Dölj/.test(await quiz.locator('.feedback-toggle').innerText()))await focused(quiz.locator('.feedback'),name+' explicit feedback');await check(name+' feedback')}
  }
  const ranges=await s.locator('input[type=range]').evaluateAll(es=>es.map(e=>({id:e.id,min:e.min,max:e.max,value:e.value})));
  for(const r of ranges)if(r.id&&await s.locator('#'+r.id).isVisible())for(const v of [...new Set([r.min,r.max,r.value])]){await input('#'+r.id,v);await check(name+' '+r.id+'-'+v)}
  const choiceSelector='button[data-particle],button[data-band],button[data-isotope],button[data-transition],button[data-beta],#dice-roll,#dice-reset,#em-values,#att-reveal';
  const choice=s.locator(choiceSelector),oldChoice=os.locator(choiceSelector);
  for(let j=0;j<await choice.count();j++)if(await choice.nth(j).isVisible()&&await choice.nth(j).isEnabled()){
   await choice.nth(j).click();await oldChoice.nth(j).click();await Promise.all([pause(p),pause(a)]);steps++;await check(name+' local-control-'+j);
  }
  for(let j=0;j<await s.locator('iframe').count();j++){
   const h=s.locator('iframe').nth(j),oh=os.locator('iframe').nth(j);if(!await h.isVisible())continue;
   const src=await h.getAttribute('src');assert.equal(src,await oh.getAttribute('src'));if(!src||/^https?:/.test(src))continue;
   const frame=await (await h.elementHandle()).contentFrame(),of=await (await oh.elementHandle()).contentFrame();
   await frame.locator('body').waitFor();await of.locator('body').waitFor();
   const frameState=f=>f.evaluate(()=>({controls:[...document.querySelectorAll('button,input,select')].map(e=>[e.localName,e.textContent,e.value,e.disabled,e.getAttribute('aria-pressed')]),math:[...document.querySelectorAll('math')].map(e=>e.outerHTML),text:document.body.innerText}));
   assert.deepEqual(await frameState(frame),await frameState(of),name+' embedded initial');
   for(const selector of ['button[data-mode]','button[data-case]','button[data-method]','button[data-rad]','button[data-mat]','button[data-choice]','button[data-pred]']){
    const b=frame.locator(selector),ob=of.locator(selector);
    for(let k=0;k<await b.count();k++)if(await b.nth(k).isVisible()&&await b.nth(k).isEnabled()){await b.nth(k).click();await ob.nth(k).click();await Promise.all([pause(p),pause(a)]);steps++;assert.deepEqual(await frameState(frame),await frameState(of),name+' embedded '+selector+'-'+k);await focused(h,name+' embedded active')}
   }
   await check(name+' embedded-'+j);
  }
  await both('#reset');await panel(p,'pf-toggle');await compare(p,a,name+' reset off');if(mode==='class'){if(['fusion-och-fission','medicinska-metoder'].includes(slug)){/* Original elevvy.js removes internal teacher controls and notes in both versions. Require this, rather than inventing a teacher mode. */for(const q of [p,a]){assert.equal(await q.locator('#teacher-toggle,#teacher-link,.teacher-note,.source-note').count(),0,name+' original clean student view');assert.equal(await q.locator('body').evaluate(e=>e.classList.contains('teacher-on')),false,name+' teacher mode remains off');}await compare(p,a,name+' original student view');}else{assert.equal(await p.locator('#teacher-toggle').count(),1,name+' teacher control present');assert.equal(await a.locator('#teacher-toggle').count(),1,name+' baseline teacher control present');await both('#teacher-toggle');await compare(p,a,name+' teacher notes');await both('#teacher-toggle');await compare(p,a,name+' teacher notes hidden');}}visits++;
 }
}
assert.deepEqual(errors,[]);results.push({slug,visits,steps,raw,pass:true});console.log('PASS',slug,visits,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,visits,steps,raw,pass:false,error:String(e.stack||e),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close()}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all Fy1 nuclear lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
