'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22g1-ledger.json');
const baseline='f57c18585e92ff704505d3af9553dc96ab76e418';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy1-kap2-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});

const approvedPilot='9eb1cb44d18d967437f01461885761dd9732914e';
const jaflaTags=['<link rel="stylesheet" href="../../../jafla/pedagogik/jafla-local-guide.css">','<script src="../../../jafla/pedagogik/jafla-local-guide.js"></script>','<script src="../kursstart-jafla.js"></script>'];
const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css" data-focus-asset><script defer src="../../../gemensamt/fokuslage.js" data-focus-asset></script><style data-focus-asset>html[data-focus-pedagogical="fy1-kap2"] #pf-ui[data-pf-docked="true"]{left:clamp(0px,var(--pf-dock-left,0px),max(0px,calc(100vw - 56px)))}</style>';
async function exactSource(){for(const f of ledger){
 let originalHTML=git('show',baseline+':'+f.path),originalScript=git('show',baseline+':'+f.script);
 for(const edit of f.htmlRepairs||[]){assert.equal(originalHTML.split(edit.before).length,2);originalHTML=originalHTML.replace(edit.before,()=>edit.after)}
 for(const edit of f.scriptRepairs||[]){assert.equal(originalScript.split(edit.before).length,2);originalScript=originalScript.replace(edit.before,()=>edit.after)}
 const pilot=/\/(si-systemet|densitet)\/index\.html$/.test(f.path);
 const actual=await fs.readFile(f.path,'utf8');
 if(pilot){
  const approvedHTML=git('show',approvedPilot+':'+f.path),approvedScript=git('show',approvedPilot+':'+f.script);
  assert.equal(actual,approvedHTML,f.path+' approved pilot HTML');
  assert.equal(await fs.readFile(f.script,'utf8'),approvedScript,f.script+' approved pilot script');
  assert(jaflaTags.every(t=>actual.split(t).length===2),f.path+' exactly three Jafla resources');
  assert(jaflaTags.every((t,i)=>!i||actual.indexOf(t)>actual.indexOf(jaflaTags[i-1])),f.path+' Jafla resource order');
  await fs.writeFile('/tmp/before/'+f.path,approvedHTML.replace(' data-focus-pedagogical="fy1-kap2"','').replace(addon,''));
  await fs.writeFile('/tmp/before/'+f.script,approvedScript);
  const teacher=f.path.replace('index.html','lararstod.html');assert.equal(git('ls-tree','--name-only',baseline,teacher).trim(),'');await assert.rejects(fs.access(teacher),{code:'ENOENT'});
  continue;
 }
 assert.equal(actual.replace(' data-focus-pedagogical="fy1-kap2"','').replace(addon,''),originalHTML,f.path);
 assert.equal(await fs.readFile(f.script,'utf8'),originalScript,f.script);
 if(f.htmlRepairs?.length)await fs.writeFile('/tmp/before/'+f.path,originalHTML);
 if(f.scriptRepairs?.length)await fs.writeFile('/tmp/before/'+f.script,originalScript);
 const teacher=f.path.replace('index.html','lararstod.html');assert.equal(git('ls-tree','--name-only',baseline,teacher).trim(),'');await assert.rejects(fs.access(teacher),{code:'ENOENT'});
}
 for(const path of ['fy1/kapitel-2/kursstart-jafla.js','jafla/pedagogik/jafla-local-guide.js','jafla/pedagogik/jafla-local-guide.css']){
  const content=git('show',approvedPilot+':'+path);await fs.mkdir('/tmp/before/'+require('node:path').dirname(path),{recursive:true});await fs.writeFile('/tmp/before/'+path,content);
 }
 for(const path of ['fy1/gemensamt/app.js','fy1/gemensamt/lektion.css','fy1/kapitel-2/lektion.js','fy1/kapitel-2/lektion.css','fy1/kapitel-2/si-systemet/si-systemet.css','gemensamt/fokuslage.css'])assert.equal(await fs.readFile(path,'utf8'),git('show',baseline+':'+path),path);}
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
try{for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(12000);a.setDefaultTimeout(12000);for(const q of [p,a]){q.on('pageerror',e=>errors.push(e.message));q.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});}const s=p.locator('.slide.active'),os=a.locator('.slide.active');let visits=0,steps=0,raw=[];
const both=async(sel)=>{await p.locator(sel).click();await a.locator(sel).click();await Promise.all([pause(p),pause(a)]);steps++};
const input=async(sel,value)=>{for(const q of [p,a])await q.locator(sel).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}))},value);await Promise.all([pause(p),pause(a)]);steps++};
const check=async(n)=>{const x=await compare(p,a,n+' dim',false);raw.push({state:n,text:x.raw});await panel(p,'pf-all');await compare(p,a,n+' all');await shot(p,n);await panel(p,'pf-none')};
const visible=async(sel)=>await s.locator(sel).first().isVisible();
async function focused(el,name){const states=await el.evaluate(e=>[...e.closest('.slide').querySelectorAll('[data-pf-block]')].filter(b=>(b.contains(e)||e.contains(b))&&b.getClientRects().length&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&![...b.closest('.slide').querySelectorAll('details:not([open])')].some(d=>d!==b&&d.contains(b)&&!d.querySelector(':scope > summary')?.contains(b))).map(b=>b.dataset.pfActive));assert.ok(states.length&&states.every(x=>x==='true'),name+' active blocks '+states);}
async function details(n){const count=await s.locator('details').count();for(let i=0;i<count;i++){const d=s.locator('details').nth(i),o=os.locator('details').nth(i);if(!await d.locator(':scope > summary').isVisible()||await d.evaluate(e=>e.open))continue;await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;await check(n+' details-'+i);await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;assert.equal(await d.evaluate(e=>e.open),false,n+' details closed');await check(n+' details-'+i+' closed');await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;assert.equal(await d.evaluate(e=>e.open),true,n+' details reopened');await check(n+' details-'+i+' reopened');}}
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
  if(targets.length>=2){const [first,second]=targets.slice(0,2).map(k=>s.locator('[data-pf-block]:visible').nth(k));const toggle=async h=>{await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p)};await toggle(first);assert.equal(await first.getAttribute('data-pf-active'),'true',name+' first active');await toggle(second);assert.equal(await first.getAttribute('data-pf-active'),'true',name+' second click preserves first');assert.equal(await second.getAttribute('data-pf-active'),'true',name+' second active');await toggle(first);assert.equal(await first.getAttribute('data-pf-active'),'false',name+' first can be dimmed again');assert.equal(await second.getAttribute('data-pf-active'),'true',name+' dimming first preserves second');}
  await check(name+' initial');await details(name);
  // Never use "Visa alla" to reveal a hidden step. Click the original lesson control.
  for(let j=0;j<await s.locator('.step').count();j++){if(await s.locator('.step').nth(j).isVisible())continue;await both('#step');assert.equal(await s.locator('.step').nth(j).isVisible(),true,name+' step '+j);await focused(s.locator('.step').nth(j),name+' step '+j);await check(name+' step-'+j)}
  const quiz=s.locator('.quiz');if(await quiz.count()&&await quiz.isVisible()){
   for(let j=0;j<await quiz.locator('[data-choice]').count();j++){await quiz.locator('[data-choice]').nth(j).click();await os.locator('.quiz [data-choice]').nth(j).click();await Promise.all([pause(p),pause(a)]);steps++;if(mode==='repeat')await focused(quiz.locator('.feedback'),name+' repeat feedback');await check(name+' choice-'+j)}
   if(await quiz.locator('.feedback-toggle').isVisible()){await both('.slide.active .quiz .feedback-toggle');if(/^Dölj/.test(await quiz.locator('.feedback-toggle').innerText()))await focused(quiz.locator('.feedback'),name+' explicit feedback');await check(name+' feedback')}
  }
  // Existing interactive figures, answer outputs and physical controls.
  const models=['#density-model','#rounding-model','#precision-ruler','#dimension-model','#instrument-choice'];
  for(const id of models)if(await visible(id)){
   const model=s.locator(id);
   const selectors=await model.locator('select').evaluateAll(es=>es.map(e=>({id:e.id,values:[...e.options].map(o=>o.value)})));
   for(const r of selectors)for(const value of r.values){await input('#'+r.id,value);await check(name+' '+r.id+'-'+value);}
   if(id==='#dimension-model'){for(const shape of ['length','area','volume']){await both(id+' [data-shape="'+shape+'"]');await focused(model.locator('svg'),name+' '+shape);await check(name+' '+shape);await both(id+' [data-check-dimension]');await focused(model.locator('output'),name+' '+shape+' result');await check(name+' '+shape+' result');}}
   else{const buttons=model.locator('button');for(let j=0;j<await buttons.count();j++){if(!await buttons.nth(j).isVisible())continue;await buttons.nth(j).click();await os.locator(id+' button').nth(j).click();await Promise.all([pause(p),pause(a)]);steps++;const output=model.locator('output');if(await output.count()&&(await output.innerText()).trim())await focused(output,name+' model result');await check(name+' model-button-'+j);}}
   const ranges=await model.locator('input[type=range]').evaluateAll(es=>es.map(e=>({id:e.id,min:e.min,max:e.max,value:e.value})));for(const r of ranges){for(const v of [...new Set([r.min,r.max,r.value,...(r.id==='rounding-slider'?['1549','1550','1649','1650']:[])])]){await input('#'+r.id,v);await check(name+' '+r.id+'-'+v)}}
   if(id==='#precision-ruler'){for(const v of ['coarse','fine']){await input('#precision-scale',v);await both('#precision-check');await focused(model.locator('output'),name+' ruler '+v);await check(name+' ruler-'+v);}}
   if(id==='#instrument-choice'){for(const [q,tool] of [['length','ruler'],['time','watch'],['mass','scale'],['temperature','thermometer']]){await input('#instrument-quantity',q);await input('#instrument-tool',tool);await both(id+' button');assert.match(await model.locator('output').innerText(),/^Rätt/);await focused(model.locator('output'),name+' instrument '+q);await check(name+' instrument-'+q);}}
  }
  await both('#reset');await panel(p,'pf-toggle');await compare(p,a,name+' reset off');if(mode==='class'){await both('#teacher-toggle');await compare(p,a,name+' teacher notes');await both('#teacher-toggle');await compare(p,a,name+' teacher notes hidden');}visits++;
 }
}
assert.deepEqual(errors,[]);results.push({slug,visits,steps,raw,pass:true});console.log('PASS',slug,visits,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,visits,steps,raw,pass:false,error:String(e.stack||e),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close()}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all Fy1 chapter 2 lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
