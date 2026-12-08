'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const part=18,baseline='bd49046fbfea053dbe9ef49a67e0d4bc6e653493';
const ledger=[...require('../../granskning/mathml-del-18-andringar-a.json'),...require('../../granskning/mathml-del-18-andringar-b.json')];
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='mato1c-qa-screenshots/del'+part+'/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
async function source(){for(const f of ledger){let text=git('show',baseline+':'+f.path);for(const e of f.edits.slice().reverse()){assert.equal(text.slice(e.start,e.start+e.before.length),e.before);text=text.slice(0,e.start)+e.after+text.slice(e.start+e.before.length)}assert.equal(await fs.readFile(f.path,'utf8'),text,f.path+' exact source ledger')}}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function jump(p,i){if(await p.locator('#jump').count())await p.locator('#jump').selectOption({index:i});else await p.evaluate(i=>{const n=[...document.querySelectorAll('.slide')].findIndex(x=>x.classList.contains('active'));for(let j=0;j<Math.abs(i-n);j++)document.getElementById(i>n?'next':'prev').click()},i);await pause(p)}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide.active')||document.querySelector('main');
 const norm=x=>x.replace(/\s+/g,'').replace(/−/g,'-');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let p=e;p&&p!==s;p=p.parentElement){if(p.matches('details:not([open])')&&p!==e&&!p.querySelector(':scope > summary')?.contains(e))return false;if(getComputedStyle(p).visibility==='hidden'||getComputedStyle(p).display==='none')return false}return true};
 const semantic=n=>{if(n.nodeType===3)return n.nodeValue;if(n.nodeType!==1)return '';if(n.hasAttribute('data-del18-label'))return '';if(n.localName==='math'&&n.hasAttribute('aria-label'))return n.getAttribute('aria-label');return [...n.childNodes].map(semantic).join('')};
 const graph=[...s.querySelectorAll('svg path,svg line,svg circle,svg polygon,svg rect,svg polyline,svg text')].map(e=>[e.localName,e.localName==='text'?e.textContent:'',vis(e),...['d','x','y','x1','x2','y1','y2','cx','cy','r','points','width','height'].map(k=>e.getAttribute(k))]);
 const structure=[...s.querySelectorAll('h1,h2,h3,p,li,details,summary,figure,figcaption,table,button,a[href],input,select,svg')].filter(e=>!e.closest('math')).map(e=>[e.localName,e.id,e.getAttribute('href'),e.getAttribute('data-reveal'),vis(e),e.localName==='details'?e.open:null,['input','select'].includes(e.localName)?e.value:null]);
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,cls:e.getAttribute('class'),active:e.getAttribute('data-pf-active')}));
 const malformed=[...s.querySelectorAll('msup,msub,mfrac,mroot,munder,mover,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const box=s.getBoundingClientRect(),overflow=[...s.querySelectorAll('math')].filter(vis).filter(e=>e.getBoundingClientRect().right>innerWidth+2||e.getBoundingClientRect().left< -2).map(e=>({label:e.getAttribute('aria-label'),math:e.textContent,rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right],parent:e.parentElement.className?.baseVal??e.parentElement.className}));
 const glyphOverflow=[...s.querySelectorAll('math:not(svg math) :is(mi,mn,mo,mtext,mfrac,msqrt)')].filter(vis).filter(e=>e.getBoundingClientRect().right>innerWidth+2||e.getBoundingClientRect().left< -2).map(e=>({text:e.textContent,rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right]}));
 const splitLabels=[...s.querySelectorAll('.practice-fields label > math[data-del18-added]')].filter(vis).map(e=>e.getAttribute('aria-label'));
 return {splitLabels,glyphOverflow,labelIssues:[...s.querySelectorAll('foreignObject[data-del18-label]')].filter(vis).filter(e=>{const m=e.querySelector('math'),b=m.getBoundingClientRect();return !b.width||!b.height||m.namespaceURI!=='http://www.w3.org/1998/Math/MathML'||e.previousElementSibling?.textContent.trim()!==e.getAttribute('data-del18-label')}).map(e=>e.getAttribute('data-del18-label')),rawText:[...s.querySelectorAll('p,li,h1,h2,button,label,figcaption,summary,td,th,output')].flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=<>′″]|\b(?:sin|cos|tan|ln)\s+[a-z0-9]/i.test(t))),text:norm(semantic(s)),plain:norm(s.textContent),structure,graph,blocks,malformed,overflow,badMath:[...s.querySelectorAll('math')].filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').length,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,scroll:document.documentElement.scrollWidth,raw:[...s.querySelectorAll('svg text')].map(e=>e.textContent).filter(t=>/[=²³°π√₁₂]/.test(t)),heading:!!s.querySelector('h1,h2')?.closest('[data-pf-block]'),rect:[box.x,box.y,box.width,box.height]};
})}
function same(a,b,label){assert.equal(b.text,a.text,label+' semantic content');assert.deepEqual(b.structure,a.structure,label+' structure and reveal state');assert.deepEqual(b.graph,a.graph,label+' exact figure data and visibility')}
function check(s,label){assert.deepEqual(s.malformed,[],label+' malformed MathML');assert.deepEqual(s.labelIssues,[],label+' figure MathML rendering');assert.equal(s.badMath,0,label+' MathML namespace');assert.deepEqual(s.overflow,[],label+' math offscreen');assert.deepEqual(s.glyphOverflow,[],label+' math glyph offscreen');assert.deepEqual(s.splitLabels,[],label+' inline notation split into independent grid rows');assert.ok(s.scroll<=width+2,label+' document overflow '+s.scroll);assert.equal(s.nested,0,label+' nested focus');assert.equal(s.heading,false,label+' heading focus')}
const controls=['details > summary','input[type=range]','.slide select:not(#jump)','[data-reveal]','[data-show]','[data-seq-next]','button[data-vector-op]','button[data-circle]','button[data-region]','button[data-set-x]','button[data-angle]','button[data-quadrant]','button[data-stage]','button[data-step]'];

async function workshop(p,a,out){
 let views=0,steps=0,raw=[];
 const capture=async name=>{
  await pause(p);await pause(a);const s=await snapshot(p),b=await snapshot(a);check(s,'workshop '+name);same(b,s,'workshop '+name);
  raw.push({view:name,svg:s.raw,text:s.rawText});if(width===390||width===1920){await p.screenshot({path:out+'/enhetscirkeln-'+name+'-off.png',fullPage:true,animations:'disabled'});await a.screenshot({path:out+'/enhetscirkeln-'+name+'-before.png',fullPage:true,animations:'disabled'})}
  await panel(p,'pf-toggle');await panel(p,'pf-default');const t=await snapshot(p);assert.ok(t.blocks.length,'workshop blocks');assert.ok(t.blocks.every(x=>x.active==='false'),'workshop initial dim');await panel(p,'pf-all');same(b,await snapshot(p),'workshop show all '+name);await panel(p,'pf-toggle');views++;
 };
 await capture('foundation-1');
 for(let i=2;i<=6;i++){await p.locator('#u-next').click();await a.locator('#u-next').click();await capture('foundation-'+i)}
 for(const name of ['study','train','challenge']){await p.locator('#tab-'+name).click();await a.locator('#tab-'+name).click();await capture(name);
  if(name==='study'){await panel(p,'pf-toggle');for(const deg of [0,30,90,150,240,360]){for(const pg of [p,a]){await pg.locator('#angle-buttons button[data-angle="'+deg+'"]').click();await pg.locator('#study-reveal').click()}await pause(p);await pause(a);same(await snapshot(a),await snapshot(p),'study '+deg);steps++}await panel(p,'pf-toggle')}
  if(name==='train'){await panel(p,'pf-toggle');for(const pg of [p,a]){await pg.locator('#q-answer').fill('fel');await pg.locator('#check-btn').click()}await pause(p);await pause(a);same(await snapshot(a),await snapshot(p),'train wrong answer');steps++;await panel(p,'pf-toggle')}
 }
 return {views,steps,raw}
}

(async()=>{await source();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});const results=[];
try{for(const f of ledger){const slug=f.path.split('/')[2],url=f.path.replace(/index.html$/,'');const p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(5000);a.setDefaultTimeout(5000);p.setDefaultNavigationTimeout(20000);a.setDefaultNavigationTimeout(20000);p.on('pageerror',e=>errors.push(e.message));let slides=0,steps=0,raw=[];
try{if(f.engine==='workshop'){for(const pg of [p,a])await pg.addInitScript(()=>{let seed=123456;Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)});}
await p.goto('http://127.0.0.1:8123/'+url);await a.goto('http://127.0.0.1:8124/'+url);await p.locator('#pf-handle').waitFor();await pause(p);await pause(a);if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
if(f.engine==='workshop'){const s=await workshop(p,a,out);results.push({slug,slides:s.views,steps:s.steps,raw:s.raw,passed:true});console.log('PASS',slug,s.views,s.steps);continue}
const count=await p.locator('.slide').count();assert.equal(count,f.slides);for(let i=0;i<count;i++){
const label=slug+' '+(i+1);await jump(p,i);await jump(a,i);let s=await snapshot(p);check(s,label+' off');assert.deepEqual(s.labelIssues,[],label+' native MathML figure labels');
raw.push({slide:i+1,svg:s.raw,text:s.rawText});same(await snapshot(a),s,label+' off');if(width===390||width===1920)await p.screenshot({path:out+'/'+slug+'-'+(i+1)+'-off.png',fullPage:true,animations:'disabled'});
await panel(p,'pf-toggle');await panel(p,'pf-default');s=await snapshot(p);check(s,label+' dim');assert.ok(s.blocks.length,label+' no blocks');assert.ok(s.blocks.every(b=>b.active==='false'),label+' initial dim');
const blocks=p.locator('.slide.active [data-pf-block]:visible');const ids=await blocks.evaluateAll(es=>es.map((e,i)=>({i,ok:!e.matches('table,svg,figure')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
if(ids.length>=2){for(const k of ids.slice(0,2)){const h=blocks.nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',label+' independent click')}await panel(p,'pf-none')}
await panel(p,'pf-all');s=await snapshot(p);same(await snapshot(a),s,label+' show all');await panel(p,'pf-none');
for(const selector of controls){const selectorFull='.slide.active '+selector.replace(/^\.slide /,'');const handles=await p.locator(selectorFull).elementHandles(),orig=await a.locator(selectorFull).elementHandles();assert.equal(handles.length,orig.length,label+' controls '+selector);
for(let k=0;k<handles.length;k++){const h=handles[k],o=orig[k];if(!await h.isVisible()||!await h.isEnabled())continue;
if(selector==='.slide select:not(#jump)'){let n=await h.evaluate(e=>e.options.length);for(let z=0;z<n;z++){await h.selectOption({index:z});await o.selectOption({index:z});await pause(p);await pause(a);let ss=await snapshot(p);check(ss,label+' select model');same(await snapshot(a),ss,label+' select '+z);steps++}continue}
if(selector==='input[type=range]'){for(const v of ['min','mid','max']){for(const h2 of [h,o])await h2.evaluate((e,v)=>{e.value=v==='mid'?String((Number(e.min)+Number(e.max))/2):e[v];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},v);await pause(p);await pause(a);let ss=await snapshot(p);check(ss,label+' model');same(await snapshot(a),ss,label+' model '+v);steps++}continue}
const before=await h.getAttribute('aria-expanded'),target=await h.getAttribute('data-reveal')||await h.getAttribute('data-show');
if(selector==='[data-seq-next]'){for(let j=0;j<30&&await h.isEnabled();j++){await h.click();await o.click();await pause(p);await pause(a);let ss=await snapshot(p);check(ss,label+' step');same(await snapshot(a),ss,label+' step '+j);steps++}continue}
await h.click();await o.click();await pause(p);await pause(a);let ss=await snapshot(p);check(ss,label+' reveal/model');same(await snapshot(a),ss,label+' '+selector+' '+k);
if(target&&before==='false'){let result=await p.locator('#'+target).evaluate(e=>[...e.querySelectorAll('[data-pf-block]'),...(e.hasAttribute('data-pf-block')?[e]:[])].filter(x=>x.getClientRects().length).map(x=>x.getAttribute('data-pf-active')));assert.ok(result.length&&result.every(x=>x==='true'),label+' newly revealed solution '+target+' '+result)}
if(selector==='details > summary'&&await h.evaluate(e=>e.parentElement.open)){const result=await h.evaluate(e=>[...e.parentElement.querySelectorAll('[data-pf-block]')].filter(x=>x.getClientRects().length).map(x=>x.getAttribute('data-pf-active')));assert.ok(result.length&&result.every(x=>x==='true'),label+' newly revealed solution '+result);}
if((selector==='[data-reveal]'||selector==='[data-show]'||selector==='details > summary')&&await h.isVisible()){if(width===390||width===1920)await p.screenshot({path:out+'/'+slug+'-'+(i+1)+'-reveal-'+steps+'.png',fullPage:true,animations:'disabled'});await h.click();await o.click();await pause(p);await pause(a);same(await snapshot(a),await snapshot(p),label+' close');}
steps++;
}}
// Submit every original practice form, preserving wrong and correct feedback and full focus.
const forms=p.locator('.slide.active form.practice'),oldForms=a.locator('.slide.active form.practice');assert.equal(await forms.count(),await oldForms.count(),label+' practice forms');
for(let j=0;j<await forms.count();j++){const form=forms.nth(j),before=oldForms.nth(j);if(!await form.isVisible())continue;
 for(const correct of [false,true]){
  await panel(p,'pf-none');
  for(const f of [form,before])await f.evaluate((e,correct)=>{for(const field of e.querySelectorAll('[data-answer]')){field.value=correct?field.dataset.answer:'';field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}))}},correct);
  await form.locator('button[type="submit"],button:not([type])').first().click();await before.locator('button[type="submit"],button:not([type])').first().click();await pause(p);await pause(a);
  const st=await snapshot(p);check(st,label+' practice '+correct);same(await snapshot(a),st,label+' practice '+correct);
  const feedback=await form.locator('.practice-status').evaluate(e=>({text:e.textContent.trim(),active:e.closest('[data-pf-block]')?.getAttribute('data-pf-active')}));
  assert.ok(feedback.text&&feedback.active==='true',label+' immediate full feedback '+JSON.stringify(feedback));
  const marks=await form.locator('[data-answer]').evaluateAll(es=>es.map(e=>e.getAttribute('aria-invalid')));assert.ok(correct?marks.every(x=>x==='false'):marks.some(x=>x==='true'),label+' practice result');steps++;
 }
}
await panel(p,'pf-toggle');slides++}
assert.deepEqual(errors,[]);results.push({slug,slides,steps,raw,passed:true});console.log('PASS',slug,slides,steps);
}catch(e){console.error('FAIL',slug,String(e.message).slice(0,1500));results.push({slug,slides,steps,passed:false,error:String(e.stack||e).slice(0,20000)});await p.screenshot({path:out+'/'+slug+'-FAIL.png',fullPage:true}).catch(()=>{})}finally{await p.close();await a.close()}}
}finally{await browser.close();await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2))}assert.ok(results.length===ledger.length&&results.every(r=>r.passed),'publication gate');
})().catch(e=>{console.error(e);process.exitCode=1});