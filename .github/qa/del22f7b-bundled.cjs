'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22f7b-ledger.json');
const baseline='a48253798f063098fcec2180e7061ad06cdfb528';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy2-bundled-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const addon='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css" data-focus-asset><script defer src="../../../gemensamt/fokuslage.js" data-focus-asset></script>';

const modeAttr=' data-focus-pedagogical="fy2-kap3-bundled"';
const dock='html[data-focus-pedagogical="fy2-kap3-bundled"] #pf-ui[data-pf-docked="true"]{left:clamp(0px,var(--pf-dock-left,0px),max(0px,calc(100vw - 56px)))}\n';
const exportHook='window.PedagogicalFocus?.stripExport(clone);';
async function exactSource(){for(const f of ledger){
 let original=git('show',baseline+':'+f.path);
 for(const edit of f.repairs||[]){assert.equal(original.split(edit.before).length,2,f.path+' repair anchor');original=original.replace(edit.before,()=>edit.after)}
 const after=(await fs.readFile(f.path,'utf8')).replace(modeAttr,'').replace(addon,'').replace(dock,'').replace(exportHook,'');
 assert.equal(after,original,f.path+' exact content with documented repairs');
 await fs.writeFile('/tmp/before/'+f.path,original);
 const content=f.path.replace('index.html','content.js');let source=git('show',baseline+':'+content);for(const edit of f.contentRepairs||[]){assert.equal(source.split(edit.before).length,2,content);source=source.replace(edit.before,()=>edit.after)}assert.equal(await fs.readFile(content,'utf8'),source,content+' exact source');const bundled=(await fs.readFile(f.path,'utf8')).match(/<script data-fy2-bundled="content">([\s\S]*?)<\/script>/)?.[1];assert.equal(bundled?.trim(),source.trim(),content+' synchronized bundle');await fs.writeFile('/tmp/before/'+content,source);
 const teacher=f.path.replace('index.html','lararstod.html');assert.equal(await fs.readFile(teacher,'utf8'),git('show',baseline+':'+teacher),teacher);
 }
 const path='fy2/kapitel-3/gemensamt/base.js';assert.equal((await fs.readFile(path,'utf8')).replace(exportHook,''),git('show',baseline+':'+path),path);
 assert.equal(await fs.readFile('gemensamt/fokuslage.css','utf8'),git('show',baseline+':gemensamt/fokuslage.css'));
}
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
async function compare(p,a,label,paint=true){await Promise.all([p.mouse.move(0,0),a.mouse.move(0,0)]);await Promise.all([p.evaluate(()=>document.activeElement?.blur()),a.evaluate(()=>document.activeElement?.blur())]);await Promise.all([p,a].map(page=>page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}))));await Promise.all([pause(p),pause(a)]);const [x,y]=await Promise.all([snapshot(p),snapshot(a)]);for(const field of ['tree','controls','geom',...(paint?['paint']:[])]){if(field==='geom'){for(let i=0;i<Math.max(x.geom.length,y.geom.length);i++)if(JSON.stringify(x.geom[i])!==JSON.stringify(y.geom[i]))console.error('GEOM DETAIL',label,i,JSON.stringify({after:x.nodeNames[i],before:y.nodeNames[i],a:x.geom[i],b:y.geom[i]}));}if(field==='geom'){assert.equal(x.geom.length,y.geom.length,label+' geometry node count');for(let i=0;i<x.geom.length;i++){const u=x.geom[i],v=y.geom[i];if(engine==='webkit'&&u[0]==='mi'&&v[0]==='mi'&&['α','θ'].includes(x.nodeNames[i].text)&&x.nodeNames[i].text===y.nodeNames[i].text&&u[1].slice(0,3).every((n,k)=>n===v[1][k])&&Math.abs(u[1][3]-v[1][3])<=1){assert.deepEqual([u[0],...u.slice(2)],[v[0],...v.slice(2)],label+' Greek glyph ink style');continue;}assert.deepEqual(u,v,label+' geometry node '+i);}}else assert.deepEqual(x[field],y[field],label+' '+field);}assert.deepEqual(x.bad,[],label+' native MathML');assert.ok(!x.raw.some(t=>/T·m²\/s|√A|πt betyder/.test(t)),label+' fixed induction residuals '+JSON.stringify(x.raw));assert.deepEqual(x.malformed,[],label+' MathML arity');assert.deepEqual(x.overflow,[],label+' MathML viewport/figure boundaries');assert.ok(x.scroll<=width+3,label+' document overflow '+x.scroll);assert.equal(x.nested,0,label+' nested focus');assert.equal(x.heading,false,label+' heading excluded');return x;}
async function shot(p,n){await p.screenshot({path:out+'/'+n+'.png',fullPage:true,animations:'disabled'})}
async function level(p,v){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),v+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(v/100));await p.locator('#pf-close').click()}




const animations={
 'particle-play':{time:'particle-time',pause:'particle-play'},
 'loop-play':{time:'loop-t',pause:'loop-pause'},
 'pass-play':{time:'pass-time',pause:'pass-pause'}
};
(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce',acceptDownloads:true}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];
try{for(const f of ledger){const slug=f.model,url=f.path.replace(/index.html$/,''),p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(12000);a.setDefaultTimeout(12000);for(const q of [p,a])q.on('pageerror',e=>errors.push(e.message));const s=p.locator('.slide.active'),os=a.locator('.slide.active');let visits=0,steps=0,raw=[],tested={};
const both=async(sel)=>{await p.locator(sel).click();await a.locator(sel).click();await Promise.all([pause(p),pause(a)]);steps++};
const input=async(id,v,event='input')=>{for(const q of [p,a])await q.locator('#'+id).evaluate((e,{v,event})=>{e.value=String(v);e.dispatchEvent(new Event(event,{bubbles:true}))},{v,event});await Promise.all([pause(p),pause(a)]);steps++};
const active=async(sel)=>{const arr=await s.locator(sel).evaluate(e=>[...e.closest('.slide').querySelectorAll('[data-pf-block]')].filter(b=>(b.contains(e)||e.contains(b))&&b.getClientRects().length&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&![...b.closest('.slide').querySelectorAll('details:not([open])')].some(d=>d!==b&&d.contains(b)&&!d.querySelector(':scope > summary')?.contains(b))).map(b=>b.dataset.pfActive));assert.ok(arr.length&&arr.every(x=>x==='true'),slug+' '+sel+' active '+arr)};
const check=async(n)=>{const x=await compare(p,a,n+' dim',false);raw.push({state:n,text:x.raw});await panel(p,'pf-all');await compare(p,a,n+' all');await shot(p,n);await panel(p,'pf-none')};
const visible=async(sel)=>await s.locator(sel).first().isVisible();
async function details(n){const count=await s.locator('details').count();for(let i=0;i<count;i++){const d=s.locator('details').nth(i),o=os.locator('details').nth(i);if(!await d.locator(':scope > summary').isVisible()||await d.evaluate(e=>e.open))continue;await d.locator(':scope > summary').click();await o.locator(':scope > summary').click();await Promise.all([pause(p),pause(a)]);steps++;await check(n+' details-'+i);}}
async function animate(id,name){const conf=animations[id];for(const q of [p,a]){await q.locator('#'+conf.time).evaluate(e=>{e.value=e.min||0;e.dispatchEvent(new Event('input',{bubbles:true}))});const start=Number(await q.locator('#'+conf.time).inputValue());await q.locator('#'+id).click();await q.waitForFunction(({id,start})=>Number(document.getElementById(id).value)>start,{id:conf.time,start},{timeout:8000});await q.locator('#'+conf.pause).click();const stopped=await q.locator('#'+conf.time).inputValue();await pause(q);assert.equal(await q.locator('#'+conf.time).inputValue(),stopped,name+' pause preserves position');}
 await input(conf.time,await s.locator('#'+conf.time).evaluate(e=>e.min||0));await check(name+' animation-paused');}
try{
for(const mode of ['class','repeat']){
 await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);await p.locator('#pf-handle').waitFor();await pause(p);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
 assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);if(mode==='repeat')await both('#repetition');
 for(let i=0;i<f.slides;i++){
  const name=slug+'-'+(i+1)+'-'+mode;await input('jump',i,'change');await both('#reset');assert.equal(await s.evaluate(e=>[...document.querySelectorAll('.slide')].indexOf(e)),i);
  const x=await compare(p,a,name+' off');raw.push({state:name,text:x.raw});await shot(a,name+'-before');await shot(p,name+'-off');await panel(p,'pf-toggle');await panel(p,'pf-default');
  const dim=await compare(p,a,name+' dim',false);assert.ok(dim.blocks.length&&dim.blocks.every(b=>b.active==='false'),name+' initial blocks');await shot(p,name+'-dim');
  if(i===0&&mode==='class'){await level(p,5);await compare(p,a,name+' 5%',false);await level(p,100);await compare(p,a,name+' 100%',false);await panel(p,'pf-default')}
  const targets=await s.locator('[data-pf-block]:visible').evaluateAll(es=>es.map((e,i)=>({i,ok:e.matches('p,li,.question')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.textContent.trim()})).filter(x=>x.ok).map(x=>x.i));
  if(targets.length>=2){for(const k of targets.slice(0,2)){const h=s.locator('[data-pf-block]:visible').nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',name+' independently active')}}
  await check(name+' initial');
  // Open the existing details and answer sequence, not arbitrary hidden material.
  await details(name);
  const buttons=s.locator('button[data-reveal]');for(let j=0;j<await buttons.count();j++){const b=buttons.nth(j),ob=os.locator('button[data-reveal]').nth(j),answer=b.locator('xpath=following-sibling::*[1]');if(!await b.isVisible()||!await b.isEnabled()||await answer.isVisible())continue;await b.click();await ob.click();await Promise.all([pause(p),pause(a)]);steps++;assert.equal(await answer.isVisible(),true,name+' answer '+j);const states=await answer.evaluate(e=>[e,...e.querySelectorAll('[data-pf-block]')].filter(b=>b.hasAttribute('data-pf-block')&&b.getClientRects().length&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&![...e.querySelectorAll('details:not([open])')].some(d=>d!==b&&d.contains(b)&&!d.querySelector(':scope > summary')?.contains(b))).map(b=>b.dataset.pfActive));assert.ok(states.length&&states.every(v=>v==='true'),name+' revealed answer focus '+j+' '+states);await check(name+' reveal-'+j);}
  const quizzes=s.locator('[data-quiz]');for(let j=0;j<await quizzes.count();j++){const q=quizzes.nth(j),oq=os.locator('[data-quiz]').nth(j);if(!await q.isVisible())continue;const choices=q.locator('button[data-choice]');for(let k=0;k<await choices.count();k++){const b=choices.nth(k);if(!await b.isVisible()||!await b.isEnabled())continue;await b.click();await oq.locator('button[data-choice]').nth(k).click();await Promise.all([pause(p),pause(a)]);steps++;await check(name+' quiz-'+j+'-'+k)}
   const b=q.locator('button[data-feedback]');if(await b.count()&&await b.isVisible()){await b.click();await oq.locator('button[data-feedback]').click();await Promise.all([pause(p),pause(a)]);steps++;await check(name+' quiz-feedback-'+j);}
  }
  // Existing sliders and selects are exercised at minimum, maximum and original values.
  const ranges=await s.locator('input[type=range]').evaluateAll(es=>es.map(e=>({id:e.id,min:e.min,max:e.max,value:e.value})));for(const r of ranges){if(!await visible('#'+r.id))continue;for(const v of [...new Set([r.min,r.max,r.value])]){await input(r.id,v);await check(name+' '+r.id+'-'+v)}tested[r.id]=true;}
  const selects=await s.locator('select[id]').evaluateAll(es=>es.map(e=>({id:e.id,values:[...e.options].map(o=>o.value)})));for(const r of selects){if(!await visible('#'+r.id))continue;for(const v of r.values){await input(r.id,v,'change');await check(name+' '+r.id+'-'+v)}tested[r.id]=true;}
  // Every remaining visible model/demo button, stable DOM indices.
  const modelButtons=s.locator('button:not([data-reveal]):not([data-choice]):not([data-feedback])');for(let j=0;j<await modelButtons.count();j++){const b=modelButtons.nth(j),ob=os.locator('button:not([data-reveal]):not([data-choice]):not([data-feedback])').nth(j);if(!await b.isVisible()||!await b.isEnabled())continue;const id=await b.getAttribute('id')||'';if(/timer-toggle|timer-reset/.test(id))continue;if(animations[id]){await animate(id,name+' '+id);tested[id]=true;continue;}if(/^(loop|pass)-pause$/.test(id))continue;
   await b.click();await ob.click();await Promise.all([pause(p),pause(a)]);steps++;await check(name+' model-'+j+(id?'-'+id:''));tested[id||name+' model-'+j]=true;
  }
  // Numerical practice: both incorrect and accepted numerical input in original feedback paths.
  for(const [id,value] of [['voltage-1','0'],['voltage-2','0'],['voltage-3','0'],['transfer-u','1,5']])if(await visible('#'+id)){for(const q of [p,a])await q.locator('#'+id).fill(value);const btn=id.startsWith('voltage')?'#voltage-check':'#transfer-check';await both(btn);await check(name+' '+id+' feedback')}
  await both('#reset');await panel(p,'pf-toggle');await compare(p,a,name+' reset off');visits++;
 }
}
await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);await p.locator('#pf-handle').waitFor();if(await p.locator('html').getAttribute('data-pf-enabled')!=='true')await panel(p,'pf-toggle');await panel(p,'pf-all');await p.locator('#settings').click();const [dl]=await Promise.all([p.waitForEvent('download',{timeout:30000}),p.locator('#download').click()]);const file=require('node:path').resolve(out,slug+'-offline.html');await dl.saveAs(file);const offline=await ctx.newPage();offline.on('pageerror',e=>errors.push(e.message));await offline.goto('file://'+file);await offline.locator('.slide.active').waitFor();assert.equal(await offline.locator('#pf-ui,[data-focus-asset],[data-pf-block],[data-pf-ink],[data-pf-graphic]').count(),0);assert.equal(await offline.locator('html').getAttribute('data-focus-pedagogical'),null);assert.equal(await offline.locator('.slide').count(),f.slides);assert.equal(await offline.locator('script[src]').count(),0);await offline.locator('#repetition').click();await offline.locator('#next').click();await pause(offline);await offline.close();assert.deepEqual(errors,[]);results.push({slug,visits,steps,raw,tested,pass:true});console.log('PASS',slug,visits,steps);
}catch(e){console.error('FAIL',slug,e);results.push({slug,visits,steps,raw,tested,pass:false,error:String(e.stack||e),errors});await shot(p,slug+'-failure').catch(()=>{});}finally{await p.close();await a.close()}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all bundled lessons must pass');
})().catch(e=>{console.error(e);process.exitCode=1});
