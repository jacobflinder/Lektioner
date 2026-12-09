'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-19-andringar.json');
const baseline='bd49046fbfea053dbe9ef49a67e0d4bc6e653493';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='ma5-qa-screenshots/del19/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
async function exactSource(){for(const f of ledger){let text=execFileSync('git',['show',baseline+':'+f.path],{encoding:'utf8'});for(const e of f.edits.slice().reverse()){assert.equal(text.slice(e.start,e.start+e.before.length),e.before,f.path+' original edit');text=text.slice(0,e.start)+e.after+text.slice(e.start+e.before.length)}assert.equal(await fs.readFile(f.path,'utf8'),text,f.path+' complete source ledger')}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide:not([hidden])');
 const norm=x=>x.replace(/\s+/g,'').replace(/−/g,'-');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const semantic=n=>{if(n.nodeType===3)return n.nodeValue;if(n.nodeType!==1)return '';if(n.hasAttribute('data-del19-svg-math'))return '';if(n.hasAttribute('data-del19-notation'))return n.getAttribute('aria-label');if(n.localName==='sup')return [...n.textContent].map(c=>({'n':'ⁿ','k':'ᵏ','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}[c]||c)).join('');return [...n.childNodes].map(semantic).join('')};
 const struct=[...s.querySelectorAll('h1,h2,h3,p,li,details,summary,figure,figcaption,table,button,a[href],input,select,svg')].filter(e=>!e.closest('math')).map(e=>[e.localName,e.id,e.getAttribute('href'),e.getAttribute('aria-pressed'),vis(e),e.localName==='details'?e.open:null,['input','select'].includes(e.localName)?e.value:null,e.matches('button,input,select')?e.disabled:null]);
 const graph=[...s.querySelectorAll('svg path,svg line,svg circle,svg polygon,svg rect,svg polyline,svg text')].map(e=>[e.localName,e.localName==='text'?e.textContent:'',vis(e),...['d','x','y','x1','x2','y1','y2','cx','cy','r','points','width','height','fill','stroke'].map(k=>e.getAttribute(k))]);
 const svgMath=[...s.querySelectorAll('foreignObject[data-del19-svg-math]')].filter(vis).filter(e=>{const m=e.querySelector('math');const r=m?.getBoundingClientRect();return !r||!r.width||!r.height||m.namespaceURI!=='http://www.w3.org/1998/Math/MathML'}).length;const math=[...s.querySelectorAll('math')],badMath=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').length;
 const malformed=[...s.querySelectorAll('msup,msub,mfrac,mroot,munder,mover,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const glyphOverflow=[...s.querySelectorAll('math :is(mi,mn,mo,mtext,mfrac,msqrt)')].filter(vis).filter(e=>{const b=e.getBoundingClientRect();return b.right>innerWidth+2||b.left< -2}).map(e=>({text:e.textContent,rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right]}));
 const raw=[...s.querySelectorAll('p,li,h1,h2,button,label,figcaption,summary,td,th,output,svg text')].flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=∪∩∈⊆∅]|(?:[nk0-9])!/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 return {svgMath,id:s.id,text:norm(semantic(s)),struct,graph,badMath,malformed,glyphOverflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
function same(before,after,label){assert.equal(after.id,before.id,label+' slide');assert.equal(after.text,before.text,label+' semantic text');assert.deepEqual(after.struct,before.struct,label+' content and control state');assert.deepEqual(after.graph,before.graph,label+' figure geometry')}
function check(s,label){assert.equal(s.svgMath,0,label+' SVG MathML render');assert.equal(s.badMath,0,label+' MathML namespace');assert.deepEqual(s.malformed,[],label+' malformed MathML');assert.deepEqual(s.glyphOverflow,[],label+' offscreen mathematical glyphs');assert.ok(s.scroll<=width+3,label+' document overflow '+s.scroll);assert.equal(s.nested,0,label+' nested focus');assert.equal(s.heading,false,label+' heading focus')}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label){await pause(p);await pause(a);const s=await snapshot(p);check(s,label);same(await snapshot(a),s,label);
 const figures=await p.evaluate(sel=>{const slide=document.querySelector('.slide:not([hidden])'),root=document.documentElement;if(root.dataset.pfEnabled!=='true')return [];const factor=Number(getComputedStyle(root).getPropertyValue('--pf-factor'));return [...slide.querySelectorAll(sel)].filter(e=>e.getClientRects().length&&!e.closest('[hidden]')&&!e.closest('details:not([open])')).map(e=>({marked:e.hasAttribute('data-pf-graphic'),active:e.closest('[data-pf-block]')?.dataset.pfActive,opacity:Number(getComputedStyle(e).opacity),base:Number(e.style.getPropertyValue('--pf-base-opacity')||1),factor}))},".sets-figure .venn,.sets-figure .nest,.single-set .set-ring,.sets-figure .hair-comparison");
 for(const f of figures){assert.ok(f.marked,label+' CSS figure focus marker');assert.ok(Math.abs(f.opacity-f.base*(f.active==='true'?1:f.factor))<.002,label+' CSS figure opacity '+JSON.stringify(f))}
 return s}
async function shot(p,name){await p.screenshot({path:out+'/'+name+'.png',fullPage:true,animations:'disabled'})}
(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];
try{for(const f of ledger){const slug=f.path.split('/')[2],url=f.path.replace(/index.html$/,'');const p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(5000);a.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));let slides=0,steps=0,raw=[];
try{const [res,before]=await Promise.all([p.goto('http://127.0.0.1:8123/'+url),a.goto('http://127.0.0.1:8124/'+url)]);assert.equal(res.status(),200);assert.equal(before.status(),200);await p.locator('#pf-handle').waitFor();await pause(p);
if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
// The original pilot already exposes focus on the baseline. Compare it with focus OFF.
if(await a.locator('#pf-handle').count()&&await a.locator('html').getAttribute('data-pf-enabled')==='true')await panel(a,'pf-toggle');
assert.deepEqual(await p.locator('#jump option').allTextContents(),await a.locator('#jump option').allTextContents(),slug+' exact navigation labels');
assert.equal(await p.locator('.slide').count(),f.slides);assert.equal(await a.locator('.slide').count(),f.slides);
for(let i=0;i<f.slides;i++){
 const label=slug+'-'+(i+1);
 for(const pg of [p,a])await pg.locator('#jump').selectOption({index:i});
 let s=await compare(p,a,label+' focus off');raw.push({slide:i+1,text:s.raw});await shot(a,label+'-before');await shot(p,label+'-off');
 await panel(p,'pf-toggle');await panel(p,'pf-default');s=await compare(p,a,label+' focus dim');assert.ok(s.blocks.length,label+' visible blocks');assert.ok(s.blocks.every(b=>b.active==='false'),label+' initial dim');
 const blocks=p.locator('.slide:not([hidden]) [data-pf-block]:visible');
 const indices=await blocks.evaluateAll(es=>es.map((e,i)=>({i,ok:!e.matches('table,svg,figure,math')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
 if(indices.length>=2){for(const k of indices.slice(0,2)){const h=blocks.nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',label+' independent click')}await panel(p,'pf-none')}
 await panel(p,'pf-all');await compare(p,a,label+' show all');await panel(p,'pf-none');
 // Exercise models at the level where they actually become available.
 const active=p.locator('.slide:not([hidden])'),oldActive=a.locator('.slide:not([hidden])');
 async function models(scope,originalScope){
  const root=await scope.elementHandle();
  for(const selector of ['[data-add]','#box-reset','#condition','#swap','#rotate','[data-taco]','[data-sock]','#sock-reset','#pascal-next','#pascal-notation','#pascal-reset','[data-subset]','[data-reset-subsets]','[data-advance]','[data-reset]']){
   const hs=scope.locator(selector),oldHs=originalScope.locator(selector);assert.equal(await hs.count(),await oldHs.count(),label+' original control count '+selector);
   for(let j=0;j<await hs.count();j++){const h=hs.nth(j),o=oldHs.nth(j);
    if(!await h.evaluate((e,root)=>e.closest('details')===(root.matches('details')?root:null),root))continue;
    if(!await h.isVisible()||!await h.isEnabled())continue;
    if(selector==='#condition'){
     let n=await h.evaluate(e=>e.options.length);
     for(let z=0;z<n;z++){await h.selectOption({index:z});await o.selectOption({index:z});await compare(p,a,label+' select '+z);const key=await h.inputValue();if(key){const counts={shirt:16,spray:12,both:8,either:20};assert.equal(await p.locator('#result').textContent(),counts[key]+' av 24 utfall uppfyller villkoret.',label+' independent inclusion/exclusion '+key)}steps++}continue}
    const repeats=['#pascal-next','[data-advance]','[data-add]'].includes(selector)?12:1;
    for(let z=0;z<repeats&&await h.isEnabled()&&await h.isVisible();z++){const regions=p.locator('.slide:not([hidden]) figure.sets-figure .venn [data-reveal]:visible'),before=await regions.count();await h.click();await o.click();await compare(p,a,label+' model '+selector+' '+j+' '+z);if(selector==='[data-advance]'&&await regions.count()>before){assert.ok((await regions.evaluateAll(es=>es.map(e=>e.closest('[data-pf-block]')?.dataset.pfActive))).every(x=>x==='true'),label+' newly revealed Venn region fully visible')}if(selector==='#pascal-next'||selector==='#pascal-notation'||selector==='#pascal-reset'){
      const rows=await p.locator('#triangle .r').evaluateAll(es=>es.map(e=>[...e.querySelectorAll('.co')].map(c=>{const f=c.querySelector('mfrac');return f?{n:Number(f.children[0].textContent),k:Number(f.children[1].textContent)}:Number(c.textContent)})));
      for(let n=0;n<rows.length;n++){assert.equal(rows[n].length,n+1,label+' Pascal row length');let c=1;for(let k=0;k<=n;k++){if(typeof rows[n][k]==='object')assert.deepEqual(rows[n][k],{n,k},label+' binomial index');else assert.equal(rows[n][k],c,label+' independently calculated Pascal coefficient');c=c*(n-k)/(k+1)}}
     }steps++}
   }
  }
  await root.dispose();
 }
 let revealSerial=0;
 async function details(scope,originalScope){
  const root=await scope.elementHandle();
  const ds=scope.locator('details > summary'),os=originalScope.locator('details > summary');assert.equal(await ds.count(),await os.count());
  for(let j=0;j<await ds.count();j++){const d=ds.nth(j),o=os.nth(j);
   if(!await d.evaluate((e,root)=>e.parentElement.parentElement.closest('details')===(root.matches('details')?root:null),root))continue;
   if(!await d.isVisible())continue;
   await d.click();await o.click();await compare(p,a,label+' reveal '+j);assert.ok(await d.evaluate(e=>e.parentElement.open),'native details opens');
   const reveal=await d.evaluate(e=>[...e.parentElement.querySelectorAll('[data-pf-block]')].filter(x=>x.getClientRects().length&&!x.closest('[hidden]')&&!x.closest('details:not([open])')).map(x=>x.getAttribute('data-pf-active')));
   assert.ok(reveal.length&&reveal.every(x=>x==='true'),label+' reveal fully visible '+reveal);
   await shot(p,label+'-reveal-'+revealSerial++);steps++;
   const inner=d.locator('xpath=..'),oldInner=o.locator('xpath=..');
   await models(inner,oldInner);await details(inner,oldInner);
   await d.click();await o.click();await compare(p,a,label+' close '+j);
  }
  await root.dispose();
 }
 await models(active,oldActive);await details(active,oldActive);
 const forms=p.locator('.slide:not([hidden]) form.practice'),ofs=a.locator('.slide:not([hidden]) form.practice');
 for(let j=0;j<await forms.count();j++){const form=forms.nth(j),of=ofs.nth(j);const feedback=form.locator('.practice-status');for(const correct of [false,true,false]){for(const pg of [form,of])await pg.evaluate((e,correct)=>{for(const f of e.querySelectorAll('[data-answer]')){f.value=correct?f.dataset.answer:'';f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))}},correct);await form.locator('button[type="submit"],button:not([type])').first().click();await of.locator('button[type="submit"],button:not([type])').first().click();await compare(p,a,label+' practice '+correct);assert.equal(await feedback.getAttribute('data-pf-active'),'true',label+' updated feedback is fully visible');await shot(p,label+'-practice-'+j+'-'+steps);await feedback.scrollIntoViewIfNeeded();if(width===390)await feedback.tap();else await feedback.click();await pause(p);assert.equal(await feedback.getAttribute('data-pf-active'),'false',label+' manually dimmed feedback');steps++}}
 await panel(p,'pf-toggle');
 for(const pg of [p,a])await pg.locator('#mode').click();
 await compare(p,a,label+' classroom');await shot(p,label+'-classroom');
 for(const pg of [p,a])await pg.locator('#mode').click();
 await compare(p,a,label+' return to work');slides++;
}
assert.deepEqual(errors,[]);results.push({slug,slides,steps,raw,passed:true});console.log('PASS',slug,slides,steps);
}catch(e){console.error('FAIL',slug,String(e.message).slice(0,2500));results.push({slug,slides,steps,raw,passed:false,error:String(e.stack||e).slice(0,20000)});await shot(p,slug+'-FAIL').catch(()=>{})}finally{await p.close();await a.close()}}
}finally{await browser.close();await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2))}assert.ok(results.length===ledger.length&&results.every(r=>r.passed),'publication gate');
})().catch(e=>{console.error(e);process.exitCode=1});
