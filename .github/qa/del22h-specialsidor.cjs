'use strict';
const fs=require('node:fs/promises'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-22h-ledger.json');
const baseline='8f911c3c34357ec4f6d54e99a6e1f77dc978c9a2';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='specialsidor-focus-qa/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});

async function exactSource(){for(const f of ledger){
 let s=git('show',baseline+':'+f.path);
 for(const edit of f.repairs){assert.equal(s.split(edit.before).length,2);s=s.replace(edit.before,()=>edit.after)}
 assert.equal((await fs.readFile(f.path,'utf8')).replace(' data-focus-pedagogical="'+f.mode+'"','').replace(f.addon,''),s,f.path);
 // Compare the same typeset content, then separately review every intentional repair.
 if(f.repairs.length)await fs.writeFile('/tmp/before/'+f.path,s);
 for(const path of f.dependencies||[]){let original=git('show',baseline+':'+path);const repairs=f.dependencyRepairs?.[path]||[];for(const edit of repairs){assert.equal(original.split(edit.before).length,2,path+' unique edit');original=original.replace(edit.before,()=>edit.after)}assert.equal(await fs.readFile(path,'utf8'),original,path);if(repairs.length)await fs.writeFile('/tmp/before/'+path,original);}
}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide.active')||[...document.querySelectorAll('.slide')].find(e=>!e.hidden&&e.getClientRects().length)||document.body;
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const clean=n=>{if(n.nodeType===3)return ['text',n.nodeValue];if(n.nodeType!==1||n.id==='pf-ui')return null;const attrs=[...n.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{if(a.name!=='style')return [a.name,a.value];const v=[...n.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);return v.length?['style',v]:null}).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));return [n.namespaceURI,n.localName,attrs,[...n.childNodes].map(clean).filter(Boolean)]};
 const visible=[s,...s.querySelectorAll('*')].filter(e=>vis(e)&&!e.matches('script,style,template,defs,defs *')&&!e.closest('#pf-ui'));
 const nodeNames=visible.map(e=>({tag:e.localName,text:e.textContent.slice(0,100),markup:e.outerHTML.slice(0,500),mathParent:e.closest('math')?.outerHTML.slice(0,1200),mathRect:e.closest('math')?(()=>{const r=e.closest('math').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})():null}));
 const geom=visible.map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e),origin=s.getBoundingClientRect();const box=e.namespaceURI==='http://www.w3.org/2000/svg'&&e.ownerSVGElement&&typeof e.getBBox==='function'?e.getBBox():null;return [e.localName,(box?[box.x,box.y,box.width,box.height]:[b.left-origin.left,b.top-origin.top,b.width,b.height]).map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]});
 const paint=visible.map(e=>{const c=getComputedStyle(e);return [c.color,c.webkitTextFillColor,c.opacity,c.visibility]});
 const controls=[...s.querySelectorAll('button:not(#pf-ui *),input:not(#pf-ui *),select:not(#pf-ui *),textarea,details,a[href]')].map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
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
try{for(const f of ledger){const p=await ctx.newPage(),a=await old.newPage(),errors=[];let visits=0,steps=0,raw=[];
for(const q of [p,a]){q.setDefaultTimeout(12000);q.on('pageerror',e=>errors.push(e.message))}
const both=async(sel,i=0)=>{await p.locator(sel).nth(i).click();await a.locator(sel).nth(i).click();await Promise.all([pause(p),pause(a)]);steps++};
const check=async(n)=>{const x=await compare(p,a,n+' dim',false);raw.push({state:n,text:x.raw});await panel(p,'pf-all');await compare(p,a,n+' all');await shot(p,n);await panel(p,'pf-none')};
try{await Promise.all([p.goto('http://127.0.0.1:8123/'+f.path),a.goto('http://127.0.0.1:8124/'+f.path)]);await p.locator('#pf-handle').waitFor();await pause(p);if(f.kind==='tone'){const dock=await p.evaluate(()=>{const a=document.querySelector('body>a').getBoundingClientRect(),b=document.querySelector('#pf-handle').getBoundingClientRect(),h=document.querySelector('h1').getBoundingClientRect();const main=document.querySelector('main').getBoundingClientRect();const overlap=(x,y)=>x.left<y.right&&x.right>y.left&&x.top<y.bottom&&x.bottom>y.top;const bounds=b.right<=innerWidth+1&&b.left>=0&&b.top>=0&&b.bottom<=innerHeight+1;return bounds&&!overlap(a,b)&&!overlap(h,b)&&!overlap(main,b)&&(b.bottom<=h.top+1||b.left>=main.right+2)});assert.ok(dock,'tone focus handle stays in safe top or side margin');}if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
for(const mode of f.kind==='combo'?['elev','klassrum']:['normal']){
 if(mode==='klassrum')await both('#mode');
 for(let i=0;i<f.slides;i++){
  if(f.kind==='combo'){const value=await p.locator('.slide').nth(i).getAttribute('id');await p.locator('#jump').selectOption(value);await a.locator('#jump').selectOption(value)}
  else if(i>0)await both('#next');
  const name=f.kind+'-'+mode+'-'+i;await compare(p,a,name+' off');await shot(p,name+' before-focus');await panel(p,'pf-toggle');await panel(p,'pf-default');await check(name+' initial');
  const selector=f.kind==='tone'?'body':'.slide:visible';
  const details=p.locator(selector+' details'),od=a.locator(selector+' details');
  for(let j=0;j<await details.count();j++)if(await details.nth(j).locator('summary').first().isVisible()&&!await details.nth(j).evaluate(e=>e.open)){await details.nth(j).locator('summary').first().click();await od.nth(j).locator('summary').first().click();await pause(p);await pause(a);steps++;await check(name+' details-'+j)}
  const choices=p.locator(selector+' .choice:visible'),oc=a.locator(selector+' .choice:visible');
  for(let j=0;j<await choices.count();j++){await choices.nth(j).click();await oc.nth(j).click();await pause(p);await pause(a);steps++;if(f.kind==='combo'){const needs=await choices.nth(j).evaluate(e=>/[π′°]|1\/2|x\+1/.test(e.dataset.feedback||''));if(needs)assert.ok(await p.locator('.slide:visible .feedback math').count(),name+' mathematical feedback');}await check(name+' choice-'+j)}
  const setInput=async(sel,v,i=0)=>{for(const q of [p,a])await q.locator(sel).nth(i).evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},v);await Promise.all([pause(p),pause(a)]);steps++};
  if(f.kind==='combo'){
   assert.deepEqual(await p.locator('.slide:visible .chair td').evaluateAll(es=>es.filter(e=>e.textContent.trim()&&!e.querySelector('math')).map(e=>e.textContent)),[],name+' all division cells semantic');
   assert.deepEqual(await p.locator('.slide:visible .choice').evaluateAll(es=>es.filter(e=>!e.querySelector('math')&&/[π=⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(e.textContent)).map(e=>e.textContent)),[],name+' mathematical answer buttons semantic');
   if(await p.locator('#gap-x').isVisible()){const range=await p.locator('#gap-x').evaluate(e=>[e.min,e.max,e.value]);for(const v of [...new Set(range)]){await setInput('#gap-x',v);assert.equal(await p.locator('#gap-result math mfrac').count(),1,name+' gap MathML fraction');assert.equal(await p.locator('#gap-result math mn').first().textContent(),(3/(Number(v)+1)).toLocaleString('sv-SE',{maximumFractionDigits:3}),name+' gap numerical value');await check(name+' gap '+v)}}
  }
  if(f.kind==='tone'){
   for(const id of ['next','all','reset']){await both('#'+id);await check(name+' '+id)}
   for(const v of [110,220,440]){await setInput('#freq',v);assert.equal(await p.locator('#fval').innerText(),v+' Hz');await check(name+' frequency '+v)}
   for(const v of [0,40,100]){await setInput('#volume',v);assert.equal(await p.locator('#vval').innerText(),v+' %');await check(name+' volume '+v)}
   for(let j=0;j<await p.locator('#modes input[type=checkbox]').count();j++){for(const page of [p,a]){const cb=page.locator('#modes input[type=checkbox]').nth(j);const before=await cb.isChecked();await cb.evaluate(e=>e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));await pause(page);const point=await cb.evaluate(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return {x,y,hit:document.elementFromPoint(x,y)===e}});assert.ok(point.hit,name+' checkbox hit target '+j);if(width===390)await page.touchscreen.tap(point.x,point.y);else await page.mouse.click(point.x,point.y);assert.equal(await cb.isChecked(),!before,name+' actual checkbox toggled '+j);}steps++;await Promise.all([pause(p),pause(a)]);await check(name+' overtone '+j);for(const v of [0,50,100]){await setInput('#modes input[type=range]',v,j);await check(name+' amplitude '+j+' '+v)}}
   await both('#pause');await both('#pause');await check(name+' animation pause and resume');
   // Exercise actual Web Audio start/stop on both origins, without claiming physical audio verification.
   for(const q of [p,a]){await q.locator('#play').click();await q.waitForFunction(()=>document.querySelector('#play').textContent.includes('Stoppa ljud'));await q.locator('#play').click();await q.waitForFunction(()=>document.querySelector('#play').textContent.includes('Spela ljud'))}
   steps+=2;await check(name+' audio stopped');
  }
  await panel(p,'pf-toggle');visits++;
 }
}
assert.deepEqual(errors,[]);results.push({kind:f.kind,visits,steps,raw,pass:true});console.log('PASS',f.kind,visits,steps)
}catch(e){console.error('FAIL',f.kind,e);results.push({kind:f.kind,visits,steps,raw,pass:false,error:String(e.stack||e),errors});await shot(p,f.kind+'-failure').catch(()=>{})}finally{await p.close();await a.close()}}
}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close()}assert.ok(results.length===ledger.length&&results.every(r=>r.pass),'all special pages must pass')})().catch(e=>{console.error(e);process.exitCode=1});
