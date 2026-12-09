'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-21-andringar.json');
const baseline='444d8faef261de2f2d02cc02a4f61fc3fca08fd1';
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='ma5-qa-screenshots/del21/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
async function exactSource(){for(const f of ledger){let text=execFileSync('git',['show',baseline+':'+f.path],{encoding:'utf8'});for(const e of f.edits.slice().reverse()){assert.equal(text.slice(e.start,e.start+e.before.length),e.before,f.path+' original edit');text=text.slice(0,e.start)+e.after+text.slice(e.start+e.before.length)}assert.equal(await fs.readFile(f.path,'utf8'),text,f.path+' complete source ledger')}}
async function snapshot(p){return p.evaluate(()=>{
 const s=document.querySelector('.slide:not([hidden])');
 const norm=x=>x.replace(/\s+/g,'').replace(/−/g,'-');
 const vis=e=>{if(!e.getClientRects().length||e.closest('[hidden]'))return false;for(let a=e;a&&a!==s;a=a.parentElement){if(a.matches('details:not([open])')&&a!==e&&!a.querySelector(':scope > summary')?.contains(e))return false;const c=getComputedStyle(a);if(c.visibility==='hidden'||c.display==='none')return false}return true};
 const semantic=n=>{if(n.nodeType===3)return n.nodeValue;if(n.nodeType!==1)return '';if(n.hasAttribute('data-ma5-svg-math'))return '';if(n.hasAttribute('data-del21-notation')||n.hasAttribute('data-ma5-model-math'))return n.getAttribute('aria-label');if(n.localName==='sup')return [...n.textContent].map(c=>({'n':'ⁿ','k':'ᵏ','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}[c]||c)).join('');return [...n.childNodes].map(semantic).join('')};
 const struct=[...s.querySelectorAll('h1,h2,h3,p,li,details,summary,figure,figcaption,table,button,a[href],input,select,svg')].filter(e=>!e.closest('math')).map(e=>[e.localName,e.id,e.getAttribute('href'),e.getAttribute('aria-pressed'),vis(e),e.localName==='details'?e.open:null,['input','select'].includes(e.localName)?e.value:null,e.matches('button,input,select')?e.disabled:null]);
 const graph=[...s.querySelectorAll('svg path,svg line,svg circle,svg polygon,svg rect,svg polyline,svg text')].map(e=>[e.localName,e.localName==='text'?e.textContent:'',vis(e),...['d','x','y','x1','x2','y1','y2','cx','cy','r','points','width','height','fill','stroke'].map(k=>e.getAttribute(k))]);
 const svgMath=[...s.querySelectorAll('foreignObject[data-ma5-svg-math]')].filter(vis).filter(e=>{const m=e.querySelector('math');const r=m?.getBoundingClientRect();return !r||!r.width||!r.height||m.namespaceURI!=='http://www.w3.org/1998/Math/MathML'}).length;const math=[...s.querySelectorAll('math')],badMath=math.filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').length;
 const malformed=[...s.querySelectorAll('msup,msub,mfrac,mroot,munder,mover,msubsup,munderover')].filter(e=>e.children.length!==(['msubsup','munderover'].includes(e.localName)?3:2)).map(e=>e.outerHTML);
 const glyphOverflow=[...s.querySelectorAll('math :is(mi,mn,mo,mtext,mfrac,msqrt)')].filter(vis).filter(e=>{const b=e.getBoundingClientRect();return b.right>innerWidth+2||b.left< -2}).map(e=>({text:e.textContent,rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right]}));
 const raw=[...s.querySelectorAll('p,li,h1,h2,h3,button,label,figcaption,summary,td,th,dd,dt,output,span,strong,svg text')].filter(e=>!e.closest('math,foreignObject')&&!e.hasAttribute('data-ma5-svg-source')).flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[²³⁴√π≤≥≠°=∪∩∈⊆∅]|(?:[nk0-9])!/.test(t)));
 const blocks=[...s.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>({tag:e.localName,active:e.getAttribute('data-pf-active')}));
 const svgLabelIssues=[...s.querySelectorAll('svg text[data-ma5-svg-source]')].filter(vis).flatMap(t=>{const m=t.nextElementSibling?.querySelector('math'),svg=t.closest('svg'),r=m?.getBoundingClientRect(),b=svg.getBoundingClientRect();return !r||!r.width||!r.height||r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2?[{label:t.textContent,math:r&&[r.left,r.top,r.right,r.bottom],svg:[b.left,b.top,b.right,b.bottom]}]:[]});
 return {svgLabelIssues,svgMath,id:s.id,text:norm(semantic(s)),struct,graph,badMath,malformed,glyphOverflow,raw,blocks,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,heading:!!s.querySelector('h1')?.closest('[data-pf-block]'),scroll:document.documentElement.scrollWidth};
})}
function same(before,after,label){assert.equal(after.id,before.id,label+' slide');assert.equal(after.text,before.text,label+' semantic text');assert.deepEqual(after.struct,before.struct,label+' content and control state');assert.deepEqual(after.graph,before.graph,label+' figure geometry')}
function check(s,label){assert.deepEqual(s.svgLabelIssues,[],label+' native SVG labels inside figure');assert.equal(s.svgMath,0,label+' SVG MathML render');assert.equal(s.badMath,0,label+' MathML namespace');assert.deepEqual(s.malformed,[],label+' malformed MathML');assert.deepEqual(s.glyphOverflow,[],label+' offscreen mathematical glyphs');assert.ok(s.scroll<=width+3,label+' document overflow '+s.scroll);assert.equal(s.nested,0,label+' nested focus');assert.equal(s.heading,false,label+' heading focus')}
async function focusLevel(p,value){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#pf-range').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}))},value);await pause(p);assert.equal(await p.locator('#pf-value').innerText(),value+' %');assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),String(value/100));await p.locator('#pf-close').click()}
async function geom(p){return p.evaluate(()=>[...document.querySelectorAll('.slide:not([hidden]) :is(h1,h2,h3,p,math,figure,svg,button,input,select,li,table)')].filter(e=>e.getClientRects().length&&!e.closest('[hidden]')&&!e.closest('details:not([open])')).map(e=>{const b=e.getBoundingClientRect();return [e.localName,Math.round((b.left+scrollX)*10),Math.round((b.top+scrollY)*10),Math.round(b.width*10),Math.round(b.height*10),getComputedStyle(e).backgroundColor]}))}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function compare(p,a,label){await pause(p);await pause(a);const s=await snapshot(p);check(s,label);same(await snapshot(a),s,label);return s}
async function shot(p,name){await p.screenshot({path:out+'/'+name+'.png',fullPage:true,animations:'disabled'})}
(async()=>{await exactSource();await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),old=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});const results=[];
try{for(const f of ledger){const slug=f.path.split('/').slice(2,-1).join('-'),url=f.path.replace(/index.html$/,'');const p=await ctx.newPage(),a=await old.newPage(),errors=[];p.setDefaultTimeout(5000);a.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));let slides=0,steps=0,raw=[];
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
 const geometry=await geom(p);await panel(p,'pf-toggle');await panel(p,'pf-default');s=await compare(p,a,label+' focus dim');assert.ok(s.blocks.length,label+' visible blocks');assert.ok(s.blocks.every(b=>b.active==='false'),label+' initial dim');assert.deepEqual(await geom(p),geometry,label+' focus does not change background or geometry');if(i===0){await focusLevel(p,5);await focusLevel(p,100);await panel(p,'pf-default');assert.deepEqual(await geom(p),geometry,label+' focus slider does not change geometry');}
 const blocks=p.locator('.slide:not([hidden]) [data-pf-block]:visible');
 const indices=await blocks.evaluateAll(es=>es.map((e,i)=>({i,ok:!e.matches('table,svg,figure,math')&&!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
 if(indices.length>=2){for(const k of indices.slice(0,2)){const h=blocks.nth(k);await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await pause(p);assert.equal(await h.getAttribute('data-pf-active'),'true',label+' independent click')}await panel(p,'pf-none')}
 await panel(p,'pf-all');await compare(p,a,label+' show all');assert.deepEqual(await geom(p),geometry,label+' show all does not change geometry');await panel(p,'pf-none');
 // Exercise models at the level where they actually become available.
 const active=p.locator('.slide:not([hidden])'),oldActive=a.locator('.slide:not([hidden])');
 async function models(scope,originalScope){
  const root=await scope.elementHandle();
  const hs=scope.locator('input[type=range]'),os=originalScope.locator('input[type=range]');
  assert.equal(await hs.count(),await os.count(),label+' original sliders');
  for(let j=0;j<await hs.count();j++){
   const h=hs.nth(j),o=os.nth(j);
   if(!await h.evaluate((e,root)=>e.closest('details')===(root.matches('details')?root:null),root)||!await h.isVisible())continue;
   const [lo,hi,step,def]=await h.evaluate(e=>[+e.min,+e.max,+e.step||1,+e.defaultValue]);
   const values=[...new Set([lo,lo+Math.round((hi-lo)/2/step)*step,hi,def,0].filter(v=>v>=lo&&v<=hi))];
   const figure=h.locator('xpath=ancestor::figure[1]'),orig=o.locator('xpath=ancestor::figure[1]');
   for(const v of values){
    for(const x of [h,o])await x.evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},v);
    await compare(p,a,label+' range '+v);steps++;
    const data=await figure.evaluate(e=>({kind:e.dataset.diffGraph||'secant',value:+e.querySelector('input').value,out:[...e.querySelector('output').childNodes].map(n=>n.nodeType===3?n.nodeValue:n.getAttribute('aria-label')||n.textContent).join(''),curve:e.querySelector('.curve')?.getAttribute('d'),line:e.querySelector('[data-line]')?.getAttribute('x1'),point:e.querySelector('[data-point]')?.getAttribute('cy')}));
    const k=data.value,fmt=n=>n.toLocaleString('sv-SE',{maximumFractionDigits:2});
    const norm=s=>s.replace(/\s+/g,'').replace(/−/g,'-');
    if(data.kind==='secant'){
     assert.ok(Math.abs(+data.point-(164-34*(1+k/10)**2))<1e-6,label+' independent secant point');
     if(k===0)assert.match(data.out,/gränsvärdet är 2/);else assert.ok(norm(data.out).includes(norm('lutning är '+fmt(2+k/10))),label+' independent secant slope');
    }else{
     assert.ok(data.curve&&!/NaN|Infinity/.test(data.curve),label+' finite graph');
     const ranges={family:[-4,4,-5,12],cool:[0,65,0,45],hom:[0,4,-5,8],inhom:[0,3,-3,10],roots:[0,1.5,-25,25],max:[-1.6,1.6,-30,1],second:[0,1,-10,12]};
     const [xmin,xmax,ymin,ymax]=ranges[data.kind];
     const f={family:x=>x*x/2+x+k,cool:x=>37*Math.exp(-.013*x),hom:x=>k*Math.exp(-x),inhom:x=>k*Math.exp(-5*x)+3*x,roots:x=>k===0?Math.exp(4*x)/10+Math.exp(2*x):k===1?Math.exp(2*x)*(x+1):Math.exp(2*x)*Math.cos(4*x),max:x=>-2*Math.exp(x)-Math.exp(-2*x),second:x=>k/100*Math.exp(5*x)+Math.exp(-x)-2}[data.kind];
     const coords=[...data.curve.matchAll(/[ML](-?[\d.]+)\s+(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]);
     assert.equal(coords.length,201,label+' graph sample count');
     for(const i of [0,50,100,150,200]){
      const x=xmin+(xmax-xmin)*i/200,y=f(x);
      assert.ok(Math.abs(coords[i][0]-(38+292*i/200))<=.011&&Math.abs(coords[i][1]-(12+160*(ymax-y)/(ymax-ymin)))<=.011,label+' independent graph sample '+data.kind+' '+i);
     }
     if(['family','hom','inhom'].includes(data.kind))assert.ok(norm(data.out).includes(norm('y(0) = '+fmt(k))),label+' initial condition');
     if(data.kind==='cool'||data.kind==='max')assert.ok(norm(data.out).includes(norm('y = '+fmt(f(k)))),label+' independent y value');
    }
   }
   for(const x of [figure,orig])await x.locator('button').first().click();await compare(p,a,label+' slider reset');assert.equal(await h.inputValue(),String(def));steps++;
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
   if(reveal.length)assert.ok(reveal.every(x=>x==='true'),label+' reveal fully visible '+reveal);
   else{const nested=await d.locator('xpath=..').locator(':scope > :not(summary) details:not([open]) > summary:visible').count();assert.ok(nested>0,label+' outer disclosure contains only visible nested step controls');}
   await shot(p,label+'-reveal-'+revealSerial++);steps++;
   const inner=d.locator('xpath=..'),oldInner=o.locator('xpath=..');
   await models(inner,oldInner);await details(inner,oldInner);
   await d.click();await o.click();await compare(p,a,label+' close '+j);
  }
  await root.dispose();
 }
 await models(active,oldActive);await details(active,oldActive);
 const forms=p.locator('.slide:not([hidden]) form.practice'),ofs=a.locator('.slide:not([hidden]) form.practice');
 for(let j=0;j<await forms.count();j++){const form=forms.nth(j),of=ofs.nth(j);for(const correct of [false,true]){for(const pg of [form,of])await pg.evaluate((e,correct)=>{for(const f of e.querySelectorAll('[data-answer]')){f.value=correct?f.dataset.answer:'';f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))}},correct);await form.locator('button[type="submit"],button:not([type])').first().click();await of.locator('button[type="submit"],button:not([type])').first().click();await compare(p,a,label+' practice '+correct);steps++}}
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
