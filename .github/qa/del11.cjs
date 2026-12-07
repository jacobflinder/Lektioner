'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {execFileSync}=require('node:child_process');
const {chromium,webkit}=require('playwright');
const ledger=require('../../granskning/mathml-del-11-andringar.json');
const baseline='b7c071bbbdd09e8c9db374641447cdeacb284321';
const pages=ledger.filter(x=>x.path.endsWith('index.html'));
const browserName=process.env.QA_BROWSER||'chromium';
const width=Number(process.env.QA_WIDTH||390);
const height={390:844,768:1024,1280:800,1920:1080}[width];
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8123/';
const old='http://127.0.0.1:8124/';
const live=process.env.QA_LIVE==='true';
const out='mato1c-qa-screenshots/del11/'+browserName+'-'+width;
const wait=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
async function source(){
 for(const f of ledger){
   let src=git('show',baseline+':'+f.path);
   for(const e of f.edits.slice().reverse()){
    assert.equal(src.slice(e.start,e.end),e.before,'exact old span '+f.path);
    src=src.slice(0,e.start)+e.after+src.slice(e.end);
   }
   assert.equal(await fs.readFile(f.path,'utf8'),src,'exact logged transformation '+f.path);
 }
 // No unlogged chapter dependencies may differ.
 const changed=git('diff','--name-only',baseline,'HEAD','--','mato1c/kapitel-1/').trim().split('\n').filter(Boolean);
 assert.deepEqual(changed.filter(p=>!ledger.some(f=>f.path===p)),[]);
}
async function panel(p,id){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+id).click();await wait(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function jump(p,i){await p.locator('#jump').selectOption({index:i});await wait(p)}
const snapshot=p=>p.evaluate(()=>{
 const slide=document.querySelector('.slide:not([hidden])');
 const tokens=n=>{
  if(n.nodeType===3)return n.nodeValue;
  if(n.nodeType!==1)return '';
  const tag=n.localName,kids=[...n.childNodes];
  if(tag==='msup'||tag==='msub')return tokens(n.children[0])+(tag==='msup'?'^':'_')+tokens(n.children[1]);
  if(tag==='sup'||tag==='sub')return (tag==='sup'?'^':'_')+kids.map(tokens).join('');
  if(tag==='mfrac')return tokens(n.children[0])+'/'+tokens(n.children[1]);
  if(tag==='msqrt')return '√'+kids.map(tokens).join('');
  if(tag==='foreignObject'&&n.dataset.mathAxisLabel)return n.dataset.mathAxisLabel;
  return kids.map(tokens).join('');
 };
 const normalize=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>'^'+[...m].map(x=>'0123456789−'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(x)]).join('')).replace(/[₀₁₂₃₄₅₆₇₈₉]+/g,m=>'_'+[...m].map(x=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(x)).join('')).replace(/[\s()[\]]/g,'');
 const vis=e=>{if(e.closest('[hidden]')||!e.getClientRects().length)return false;for(let p=e.parentElement;p&&p!==slide;p=p.parentElement)if(p.matches('details:not([open])')&&!p.querySelector(':scope > summary')?.contains(e))return false;return getComputedStyle(e).visibility!=='hidden'};
 const formula=[...slide.querySelectorAll('math')].filter(vis);
 const box=slide.getBoundingClientRect();
 const raw=[];const walker=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const n=walker.currentNode,e=n.parentElement;if(!e.closest('math,svg,script,style,select,code')&&/[²³⁴⁵⁶⁷⁸⁹⁰¹⁻₀₁₂₃₄₅₆₇₈₉√=≠≤≥±∞]|[a-z]\/[a-z]/i.test(n.nodeValue)&&!n.nodeValue.includes('km/h'))raw.push(n.nodeValue.trim())}
 return {content:normalize(tokens(slide)),structure:[...slide.querySelectorAll('h1,h2,p,li,details,summary,figure,figcaption,table,dl,dt,dd,select,button,a[href],svg')].filter(e=>!e.closest('math,foreignObject')).map(e=>[e.localName,e.getAttribute('href'),e.getAttribute('id'),e.getAttribute('class'),e.localName==='details'?e.open:null,e.localName==='select'?e.value:null]),svg:[...slide.querySelectorAll('svg path,svg polyline,svg line,svg circle,svg rect')].map(e=>[e.localName,...['d','points','x','y','x1','x2','y1','y2','cx','cy','r','width','height'].map(k=>e.getAttribute(k))]),raw,overflows:formula.filter(e=>!e.closest('svg')&&e.getBoundingClientRect().right>box.right+1).map(e=>e.textContent),badMath:[...slide.querySelectorAll('math')].filter(e=>e.namespaceURI!=='http://www.w3.org/1998/Math/MathML').length,visibleMath:formula.length,scroll:document.documentElement.scrollWidth,details:[...slide.querySelectorAll('details')].map(e=>e.open),blocks:[...slide.querySelectorAll('[data-pf-block]')].filter(vis).map(e=>[e.localName,e.className?.baseVal??e.className,e.getAttribute('data-pf-active')]),nested:slide.querySelectorAll('[data-pf-block] [data-pf-block]').length};
});
function same(a,b,label){
 // The one known pre-existing algebraic error has an explicit, reviewed correction in the ledger.
 const normalized=a.content.replace('6x^2−16x=3x·2x−3x·3=3x2x−3','6x^2−16x=2x·3x−2x·8=2x3x−8');
 assert.equal(b.content,normalized,label+' normalized content and solution order');
 assert.deepEqual(b.structure,a.structure,label+' structural content, links and states');
 assert.deepEqual(b.svg,a.svg,label+' original graph geometry');
}
async function validate(p,label){
 const s=await snapshot(p);
 assert.deepEqual(s.raw,[],label+' raw notation');
 assert.equal(s.badMath,0,label+' MathML namespace');
 assert.deepEqual(s.overflows,[],label+' clipped math');
 assert.ok(s.scroll<=width+1,label+' document overflow '+s.scroll);
 return s;
}
(async()=>{
 await source();
 await fs.mkdir(out,{recursive:true});
 const browser=await ({chromium,webkit}[browserName]).launch();
 const context=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'});
 const originalContext=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
 const results=[];
 try{
 for(const f of pages){
  const slug=f.path.split('/')[2],url=f.path.replace(/index.html$/,'');
  const p=await context.newPage(),a=await originalContext.newPage(),errors=[];
  p.setDefaultTimeout(7000);a.setDefaultTimeout(7000);p.on('pageerror',e=>errors.push(e.message));
  let slides=0,reveals=0,model=0;
  try{
   await p.goto(new URL(url,base).href);await p.locator('#pf-handle').waitFor();
   if(!live)await a.goto(new URL(url,old).href);
   await wait(p);if(!live)await wait(a);
   if(await p.locator('html').getAttribute('data-pf-enabled')==='true')await panel(p,'pf-toggle');
   const n=await p.locator('#jump option').count();
   if(!live)assert.equal(await a.locator('#jump option').count(),n);
   for(let i=0;i<n;i++){
    await jump(p,i);if(!live)await jump(a,i);
    let s=await validate(p,slug+' '+i+' off');
    if(!live)same(await snapshot(a),s,slug+' '+i+' before/after');
    await p.screenshot({path:out+'/'+slug+'-'+(i+1)+'-off.png',fullPage:true,animations:'disabled'});
    await panel(p,'pf-toggle');await panel(p,'pf-default');
    s=await validate(p,slug+' '+i+' dim');assert.ok(s.blocks.length>=1);
    assert.equal(s.nested,0,'no nested focus units');
    assert.ok(s.blocks.every(b=>b[2]==='false'),'slide begins dim');
    assert.equal(await p.locator('.slide:not([hidden]) h1').evaluate(e=>!!e.closest('[data-pf-block]')),false,'heading fully visible');
    assert.equal(await p.locator('.slide:not([hidden]) ol > li,.slide:not([hidden]) ul > li').evaluateAll(es=>es.filter(e=>!e.closest('details:not([open])')).every(e=>e.hasAttribute('data-pf-block'))),true,'one block per list point');
    const beforeDetails=s.details;
    const visibleBlocks=p.locator('.slide:not([hidden]) [data-pf-block]:visible');
    if(await visibleBlocks.count()>=2){
     const idx=await visibleBlocks.evaluateAll(es=>es.map((e,i)=>({i,ok:!e.querySelector('button,input,select,summary,a,svg,canvas')&&e.getBoundingClientRect().height>0})).filter(x=>x.ok).map(x=>x.i));
     if(idx.length>=2){for(const k of idx.slice(0,2)){let h=await visibleBlocks.nth(k).elementHandle();await h.scrollIntoViewIfNeeded();if(width===390)await h.tap();else await h.click();await wait(p);assert.equal(await h.getAttribute('data-pf-active'),'true','independent click '+slug+' '+i)}
      await panel(p,'pf-none');
     }
    }
    await panel(p,'pf-all');s=await validate(p,slug+' '+i+' all');
    assert.deepEqual(s.details,beforeDetails,'show all preserves hidden answers');
    if(!live)same(await snapshot(a),s,slug+' '+i+' all content');
    await panel(p,'pf-none');
    const sels='.slide:not([hidden]) details > summary';
    const newHandles=await p.locator(sels).elementHandles();
    const oldHandles=live?[]:await a.locator(sels).elementHandles();
    if(!live)assert.equal(newHandles.length,oldHandles.length);
    for(let k=0;k<newHandles.length;k++){
     const nh=newHandles[k];
     await nh.click();if(!live)await oldHandles[k].click();
     await wait(p);if(!live)await wait(a);
     let state=await validate(p,slug+' '+i+' reveal '+k);
     const groups=await nh.evaluate(e=>[...e.parentElement.querySelectorAll('[data-pf-block]')].filter(b=>b.getClientRects().length).map(b=>b.getAttribute('data-pf-active')));
     assert.ok(groups.length&&groups.every(x=>x==='true'),'new answer full focus '+slug+' '+i);
     if(!live)same(await snapshot(a),state,slug+' '+i+' reveal '+k);
     await p.screenshot({path:out+'/'+slug+'-'+(i+1)+'-reveal-'+k+'.png',fullPage:true,animations:'disabled'});
     await nh.click();if(!live)await oldHandles[k].click();await wait(p);if(!live)await wait(a);
     assert.equal(await nh.evaluate(e=>e.parentElement.open),false);reveals++;
    }
    if(slug==='tangent-och-sekant'&&i===6){
     for(const [h,k,x] of [['-2','1','46'],['-1','1,5','112'],['-0.25','1,875','161.5'],['0.25','2,125','194.5'],['1','2,5','244'],['2','3','310']]){
      await p.locator('#h-steg').selectOption(h);if(!live)await a.locator('#h-steg').selectOption(h);await wait(p);if(!live)await wait(a);
      assert.equal(await p.locator('#sekant-k').textContent(),k);
      assert.equal(await p.locator('#punkt-q').getAttribute('cx'),x);
      if(!live)same(await snapshot(a),await snapshot(p),'model '+h);
      model++;
     }
    }
    await panel(p,'pf-toggle');slides++;
   }
   assert.deepEqual(errors,[]);
   results.push({slug,slides,reveals,model,passed:true});console.log('DEL11 PASS',slug,slides,reveals,model);
  }catch(e){results.push({slug,slides,reveals,model,passed:false,error:String(e.stack||e).slice(0,12000)});console.error('DEL11 FAIL',slug,String(e.message).slice(0,2000));await p.screenshot({path:out+'/'+slug+'-FAIL.png',fullPage:true}).catch(()=>{});}
  finally{await p.close();await a.close()}
 }
 }finally{await browser.close();await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2))}
 assert.ok(results.length===15&&results.every(r=>r.passed),'del 11 publication gate');
})().catch(e=>{console.error(e);process.exitCode=1});
