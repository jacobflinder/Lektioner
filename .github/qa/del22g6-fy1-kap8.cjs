'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22g6-ledger.json');
const baseline='c1db1336f97dc1175ed3e6292332114a63673471';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy1-kap8-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});

const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css" data-focus-asset><script defer src="../../../gemensamt/fokuslage.js" data-focus-asset></script><style data-focus-asset>html[data-focus-pedagogical="fy1-kap8"] #pf-ui[data-pf-docked="true"]{left:clamp(0px,var(--pf-dock-left,0px),max(0px,calc(100vw - 56px)))}</style>';
async function exactSource(){for(const f of ledger){
 let original=git('show',baseline+':'+f.path);
 for(const edit of f.htmlRepairs||[]){assert.equal(original.split(edit.before).length,2);original=original.replace(edit.before,()=>edit.after)}
 let actual=(await fs.readFile(f.path,'utf8')).replace(' data-focus-pedagogical="fy1-kap8"','').replace(addon,'');
 for(const addition of f.jaflaAdditions||[]){assert.equal(actual.split(addition).length,2,f.path+' exact Jafla addition');actual=actual.replace(addition,'')}
 assert.equal(actual,original,f.path);
 if(f.htmlRepairs?.length)await fs.writeFile('/tmp/before/'+f.path,original);
 for(const path of f.files){let expected=git('show',baseline+':'+path);const repairs=f.dependencyRepairs?.[path]||[];for(const edit of repairs){assert.equal(expected.split(edit.before).length,2,path+' unique edit');expected=expected.replace(edit.before,()=>edit.after)}assert.equal(await fs.readFile(path,'utf8'),expected,path);if(repairs.length)await fs.writeFile('/tmp/before/'+path,expected);}
}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide.active');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const clean=n=>{if(n.nodeType===3)return ['text',n.nodeValue];if(n.nodeType!==1)return null;const attrs=[...n.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{if(a.name!=='style')return [a.name,a.value];const v=[...n.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);return v.length?['style',v]:null}).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));return [n.namespaceURI,n.localName,attrs,[...n.childNodes].map(clean).filter(Boolean)]};
 const visible=[s,...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.matches('script,style,template,defs,defs *'));
 const nodeNames=visible.map(e=>({tag:e.localName,text:e.textContent.slice(0,100),markup:e.outerHTML.slice(0,500)}));
 const geom=visible.map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e),origin=s.getBoundingClientRect();const box=e.namespaceURI==='http://www.w3.org/2000/svg'&&e.ownerSVGElement&&typeof e.getBBox==='function'?e.getBBox():null;return [e.localName,(box?[box.x,box.y,box.width,box.height]:[b.left-origin.left,b.top-origin.top,b.width,b.height]).map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]});
 const paint=visible.map(e=>{const c=getComputedStyle(e);return [c.color,c.webkitTextFillColor,c.opacity,c.visibility]});
 const controls=[...s.querySelectorAll('button,input,select,textarea,details,a[href]')].map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
 const math=[...s.querySelectorAll('math')],bad=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||e.parentElement?.closest('math')).map(e=>e.outerHTML);
 const malformed=[...s.querySelectorAll('msub,msup,mfrac,mroot,mover,munder,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const overflow=math.filter(vis).flatMap(e=>{const r=e.getBoundingClientRect(),svg=e.closest('svg'),b=svg?.getBoundingClientRect();const box=e.closest('.practice .answer');if(box&&!svg){const c=box.getBoundingClientRect(),st=getComputedStyle(box),right=c.right-parseFloat(st.paddingRight)-parseFloat(st.borderRightWidth);if(r.right>right+2)return [{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom],answerRight:right}];}return r.left< -2||r.right>innerWidth+2||b&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)?[{text:e.textContent,rect:[r.left,r.top,r.right,r.bottom]}]:[]});
 const raw=[...s.querySelectorAll('p,li,h1,h2,h3,button,label,figcaption,summary,td,th,output,span,strong,svg text')].filter(e=>!e.closest('math,foreignObject')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=₀₁₂₃₄₅₆₇₈₉]/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 return {tree:clean(s),geom,nodeNames,paint,controls,bad,malformed,overflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1,h2')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label,paint=true){await Promise.all([p.mouse.move(0,0),a.mouse.move(0,0)]);await Promise.all([p.evaluate(()=>document.activeElement?.blur()),a.evaluate(()=>document.activeElement?.blur())]);await Promise.all([p,a].map(page=>page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}))));await Promise.all([pause(p),pause(a)]);const [x,y]=await Promise.all([snapshot(p),snapshot(a)]);for(const field of ['tree','controls','geom',...(paint?['paint']:[])]){if(field==='geom'){for(let i=0;i<Math.max(x.geom.length,y.geom.length);i++)if(JSON.stringify(x.geom[i])!==JSON.stringify(y.geom[i]))console.error('GEOM DETAIL',label,i,JSON.stringify({after:x.nodeNames[i],before:y.nodeNames[i],a:x.geom[i],b:y.geom[i]}));}if(field==='geom'){assert.equal(x.geom.length,y.geom.length,label+' geometry node count');for(let i=0;i<x.geom.length;i++){const u=x.geom[i],v=y.geom[i];if(engine==='webkit'&&u[0]==='mi'&&v[0]==='mi'&&['α','θ'].includes(x.nodeNames[i].text)&&x.nodeNames[i].text===y.nodeNames[i].text&&u[1].slice(0,3).every((n,k)=>n===v[1][k])&&Math.abs(u[1][3]-v[1][3])<=1){assert.deepEqual([u[0],...u.slice(2)],[v[0],...v.slice(2)],label+' Greek glyph ink style');continue;}assert.deepEqual(u,v,label+' geometry node '+i);}}else assert.deepEqual(x[field],y[field],label+' '+field);}assert.deepEqual(x.bad,[],label+' native MathML');assert.deepEqual(x.malformed,[],label+' MathML arity');assert.deepEqual(x.overflow,[],label+' MathML viewport/figure boundaries');assert.ok(x.scroll<=width+3,label+' document overflow '+x.scroll);assert.equal(x.nested,0,label+' nested focus');assert.equal(x.heading,false,label+' heading excluded');return x;}
async function shot(p,n){await p.screenshot({path:out+'/'+n+'.png',fullPage:true,animations:'disabled'})}
async function level(p,v){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),v+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(v/100));await p.locator('#pf-close').click()}





(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];
try{for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(12000);a.setDefaultTimeout(12000);for(const q of [p,a]){await q.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Media fixture</title>'}));for(const path of ['**/gemensamt/start-brygga-ht.js','**/jafla/vecka4/launcher.js'])await q.route(path,r=>r.fulfill({contentType:'text/javascript',body:'/* Focus-only baseline comparison. */'}));q.on('pageerror',e=>errors.push(e.message));q.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});}const s=p.locator('.slide.active'),os=a.locator('.slide.active');let visits=0,steps=0,raw=[];
const both=async(sel)=>{await p.locator(sel).click();await a.locator(sel).click();await Promise.all([pause(p),pause(a)]);steps++};
const input=async(sel,value)=>{for(const q of [p,a])await q.locator(sel).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))},value);await Promise.all([pause(p),pause(a)]);steps++};
const check=async(n)=>{const x=await compare(p,a,n+' dim',false);raw.push({state:n,text:x.raw});await panel(p,'pf-all');await compare(p,a,n+' all');await shot(p,n);await panel(p,'pf-none')};
const visible=async(sel)=>await s.locator(sel).first().isVisible();
async function focused(el,name){const states=await el.evaluate(e=>[...e.closest('.slide').querySelectorAll('[data-pf-block]')].filter(b=>(b.contains(e)||e.contains(b))&&b.getClientRects().length&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&![...b.closest('.slide').querySelectorAll('details:not([open])')].some(d=>d!==b&&d.contains(b)&&!d.querySelector(':scope > summary')?.contains(b))).map(b=>b.dataset.pfActive));assert.ok(states.length&&states.every(x=>x==='true'),name+' active blocks '+states);}
async function details(n){const count=await s.locator('details').count();for(let i=0;i<count;i++){const d=s.locator('details').nth(i),o=os.locator('details').nth(i);if(!await d.locator(':scope > summary').isVisible()||await d.evaluate(e=>e.open))continue;await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;await check(n+' details-'+i);}}
try{
for(const mode of ['class','repeat']){
 await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);await p.locator('#pf-handle').waitFor();await pause(p);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
 assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);if(mode==='repeat')await both('#repeatmode');
 for(let i=0;i<f.slides;i++){
  const name=slug+'-'+(i+1)+'-'+mode;await input('#jump',i);await both('#reset');assert.equal(await s.getAttribute('id'),'bild-'+(i+1));
  const x=await compare(p,a,name+' off');raw.push({state:name,text:x.raw});await shot(a,name+'-before');await shot(p,name+'-off');await panel(p,'pf-toggle');await panel(p,'pf-default');
  const dim=await compare(p,a,name+' dim',false);assert.ok(dim.blocks.length&&dim.blocks.every(b=>b.active==='false'),name+' initial blocks');await shot(p,name+'-dim');
  if(i===0&&mode==='class'){await level(p,5);await compare(p,a,name+' 5%',false);await level(p,100);await compare(p,a,name+' 100%',false);await panel(p,'pf-default')}
  const targets=await s.locator('[data-pf-block]:visible').evaluateAll(es=>es.map((e,i)=>({i,ok:e.matches('p,li,.question')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.textContent.trim()})).filter(x=>x.ok).map(x=>x.i));
  if(targets.length>=2){const [first,second]=targets.slice(0,2).map(k=>s.locator('[data-pf-block]:visible').nth(k));const toggle=async h=>{await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p)};await toggle(first);assert.equal(await first.getAttribute('data-pf-active'),'true',name+' first active');await toggle(second);assert.equal(await first.getAttribute('data-pf-active'),'true',name+' second click preserves first');assert.equal(await second.getAttribute('data-pf-active'),'true',name+' second active');await toggle(first);assert.equal(await first.getAttribute('data-pf-active'),'false',name+' first dimmed again');assert.equal(await second.getAttribute('data-pf-active'),'true',name+' dimming first preserves second');}
  await check(name+' initial');await details(name);
  // Never use "Visa alla" to reveal a hidden step. Click the original lesson control.
  for(let j=0;j<await s.locator('.step').count();j++){if(await s.locator('.step').nth(j).isVisible())continue;await both('#step');assert.equal(await s.locator('.step').nth(j).isVisible(),true,name+' step '+j);await focused(s.locator('.step').nth(j),name+' step '+j);await check(name+' step-'+j)}
  const quiz=s.locator('.quiz');if(await quiz.count()&&await quiz.isVisible()){
   for(let j=0;j<await quiz.locator('[data-choice]').count();j++){await quiz.locator('[data-choice]').nth(j).click();await os.locator('.quiz [data-choice]').nth(j).click();await Promise.all([pause(p),pause(a)]);steps++;if(mode==='repeat')await focused(quiz.locator('.feedback'),name+' repeat feedback');if(slug==='elektriska-kretsar'&&i===3&&mode==='repeat'&&j===0){const equation=quiz.locator('.feedback math').filter({has: p.locator('annotation[encoding="text/plain"]').filter({hasText:"0,50 A in = 0,20 A ut + 0,30 A ut"})});assert.equal(await equation.count(),1,name+' full Kirchhoff equation in one MathML expression');assert.deepEqual(await equation.locator('mn').allTextContents(),['0,50','0,20','0,30']);assert.deepEqual(await equation.locator('mtext').allTextContents(),['A in','A ut','A ut']);assert.deepEqual(await equation.locator('mo').allTextContents(),['=','+']);}await check(name+' choice-'+j)}
   if(await quiz.locator('.feedback-toggle').isVisible()){await both('.slide.active .quiz .feedback-toggle');if(/^Dölj/.test(await quiz.locator('.feedback-toggle').innerText()))await focused(quiz.locator('.feedback'),name+' explicit feedback');await check(name+' feedback')}
  }
  // Electrical models: original controls, stable rendered output and no answer leakage.
  for(let m=0;m<await s.locator('.model-root').count();m++){
   const model=s.locator('.model-root').nth(m),oldModel=os.locator('.model-root').nth(m);
   if(!await model.isVisible())continue;
   const reveal=model.locator('.reveal-model'),oldReveal=oldModel.locator('.reveal-model');
   const shown=async()=>/^Dölj/.test(await reveal.innerText());
   const click=async(b,o)=>{await b.click();await o.click();await Promise.all([pause(p),pause(a)]);steps++};
   assert.equal(await shown(),false,name+' model initially closed');
   await click(reveal,oldReveal);assert.ok(await shown());await focused(model.locator('.model-result,.coulomb-result').first(),name+' explicit model output');await check(name+' reveal');
   const ranges=await model.locator('input[type=range]').evaluateAll(es=>es.map(e=>({id:e.id,min:e.min,max:e.max,value:e.value})));
   for(const r of ranges)for(const v of [...new Set([r.min,r.max,r.value])]){const outside=s.locator('p[data-pf-block]:visible').filter({hasNot:p.locator('button,input,select,summary,a,svg,canvas')});const candidates=await outside.evaluateAll(es=>es.map((e,i)=>({i,ok:!e.closest('.model-root')&&!e.closest('.step,.feedback,.teacher-note')&&e.textContent.trim()})).filter(x=>x.ok).map(x=>x.i));const keep=candidates.length?outside.nth(candidates[0]):null;if(keep){if(width===390)await keep.tap();else await keep.click();await pause(p);assert.equal(await keep.getAttribute('data-pf-active'),'true',name+' activate independent theory');}await input('#'+r.id,v);if(keep)assert.equal(await keep.getAttribute('data-pf-active'),'true',name+' range update preserves unrelated theory focus');await check(name+' '+r.id+'-'+v)}
   const selects=await model.locator('select').evaluateAll(es=>es.map(e=>({id:e.id,values:[...e.options].map(o=>o.value)})));
   for(const r of selects)for(const v of r.values){await input('#'+r.id,v);await check(name+' '+r.id+'-'+v)}
   const cases=model.locator('[data-case],button[data-mode]'),oldCases=oldModel.locator('[data-case],button[data-mode]');
   for(let j=0;j<await cases.count();j++){await click(cases.nth(j),oldCases.nth(j));await check(name+' case-'+j)}
   if(await shown()){await click(reveal,oldReveal);assert.equal(await shown(),false);await check(name+' hidden')}
   if(await model.locator('.play-motion').count()){
    // Pause both original simulations and compare the same deterministic time state.
    await model.locator('.play-motion').click();await p.waitForTimeout(200);await model.locator('.play-motion').click();
    await oldModel.locator('.play-motion').click();await a.waitForTimeout(200);await oldModel.locator('.play-motion').click();
    const rr=ranges.find(r=>/time/.test(r.id));if(rr)await input('#'+rr.id,rr.value);
    await check(name+' motion paused');steps+=4;
   }
   await click(model.locator('.reset-model'),oldModel.locator('.reset-model'));assert.equal(await shown(),false);await check(name+' model reset');
  }
  if(i===0&&mode==='repeat'&&await p.locator('#fy1-traning-open').count()){
    await both('#fy1-traning-open');const dialog=p.locator('#fy1-traning-dialog'),oldDialog=a.locator('#fy1-traning-dialog');
    assert.ok(await dialog.isVisible());assert.ok(await oldDialog.isVisible());
    assert.equal(await dialog.innerText(),await oldDialog.innerText());await shot(p,name+' selftest');
    const paper=dialog.locator('.fy1-paper-step'),oldPaper=oldDialog.locator('.fy1-paper-step');
    for(let j=0;j<await paper.count();j++)if(await paper.nth(j).isVisible()&&await paper.nth(j).isEnabled()){await paper.nth(j).click();await oldPaper.nth(j).click();steps++;assert.equal(await dialog.innerText(),await oldDialog.innerText())}
    await both('#fy1-traning-dialog .fy1-close');
  }
  await both('#reset');await panel(p,'pf-toggle');await compare(p,a,name+' reset off');if(mode==='class'){await both('#teacher-toggle');await compare(p,a,name+' teacher notes');await both('#teacher-toggle');await compare(p,a,name+' teacher notes hidden');}visits++;
 }
}
assert.deepEqual(errors,[]);results.push({slug,visits,steps,raw,pass:true});console.log('PASS',slug,visits,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,visits,steps,raw,pass:false,error:String(e.stack||e),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close()}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all Fy1 electricity lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
