'use strict';
// Compare actual rendered lesson content against a separately served, immutable baseline.
// Keep all hidden content, attributes, links and formulas in the canonical DOM snapshot.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium,webkit}=require('playwright');
const {execFileSync}=require('node:child_process');
const paths=JSON.parse(process.env.FOCUS_PAGES||'["mato1c/kapitel-1/polynomfunktioner/","ma4/kapitel-1/enhetscirkeln/","ma5/kapitel-1/ladprincipen/","fy1/kapitel-9/straldoser/","fy2/kapitel-4/interferens-spalt-gitter/"]');
const base='http://127.0.0.1:8123/',beforeBase='http://127.0.0.1:8124/';
const browserName=process.env.FOCUS_BROWSER||'chromium';
const baseline=process.env.FOCUS_BASELINE||'60569c5703a6a31d0e342e8669551a6429a42a2f';
const sizes=[{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}];
const wait=async page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
function sourceCheck(){
 const allowed=new Set(paths.map(p=>p+'index.html'));
 const changed=git('diff','--name-only',baseline,'HEAD').trim().split('\n').filter(Boolean);
 const unexpected=changed.filter(p=>!allowed.has(p)&&!p.startsWith('.github/')&&!p.startsWith('granskning/')&&!p.startsWith('gemensamt/fokuslage.')&&p!=='AGENTS.md');
 assert.deepEqual(unexpected,[],'no existing content dependencies may change in a pure focus pilot');
 for(const path of allowed){
  const before=git('show',baseline+':'+path),after=require('node:fs').readFileSync(path,'utf8');
  const addition='<link rel="stylesheet" href="../../../gemensamt/fokuslage.css"><script defer src="../../../gemensamt/fokuslage.js"></script>\n';
  assert.equal(after.replace(addition,''),before,'exact source equivalence '+path);
 }
}
async function snapshot(page){
 return page.evaluate(()=>{
  const slide=[...document.querySelectorAll('.slide')].find(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none'&&!e.hidden);
  if(!slide)throw Error('Missing active slide');
  const clean=node=>{
   if(node.nodeType===3)return ['text',node.nodeValue];
   if(node.nodeType!==1)return null;
   const attrs=[...node.attributes].filter(a=>!a.name.startsWith('data-pf-')).map(a=>{
     if(a.name!=='style')return [a.name,a.value];
     const props=[...node.style].filter(k=>!k.startsWith('--pf-')).map(k=>[k,node.style.getPropertyValue(k),node.style.getPropertyPriority(k)]);
     return props.length?['style',props]:null;
   }).filter(Boolean).sort((a,b)=>a[0].localeCompare(b[0]));
   return [node.namespaceURI,node.localName,attrs,[...node.childNodes].map(clean).filter(Boolean)];
  };
  const visible=e=>{
   if(e.closest('[hidden]')||!e.getClientRects().length)return false;
   for(let p=e.parentElement;p&&p!==slide;p=p.parentElement){
     if(p.matches('details:not([open])')&&!p.querySelector(':scope > summary')?.contains(e))return false;
   }
   const cs=getComputedStyle(e);
   return cs.display!=='none'&&cs.visibility!=='hidden';
  };
  const metrics=[slide,...slide.querySelectorAll('*')].filter(e=>visible(e)&&!e.matches('script,style,template,defs,defs *')).map(e=>{
   const c=getComputedStyle(e),b=e.getBoundingClientRect();
   return [e.localName,[b.x+scrollX,b.y+scrollY,b.width,b.height].map(n=>Math.round(n*10)/10),c.color,c.webkitTextFillColor,c.backgroundColor,c.fontSize,c.opacity,c.visibility];
  });
  const controlState=[...slide.querySelectorAll('input,select,textarea,button,details,a[href]')].map(e=>[e.localName,e.getAttribute('href'),e.value??null,e.checked??null,e.disabled??null,e.open??null,e.getAttribute('aria-expanded'),e.getAttribute('aria-pressed')]);
  return {tree:clean(slide),metrics,controlState};
 });
}
const panel=async(page,id)=>{if(await page.locator('#pf-panel').isHidden())await page.locator('#pf-handle').click();await page.locator('#'+id).click();await wait(page);if(await page.locator('#pf-panel').isVisible())await page.locator('#pf-close').click()};
async function jump(page,i){await page.locator('#jump').selectOption({index:i});await wait(page)}
async function compare(a,b,label){
 // Compare the same neutral pointer/focus state rather than a hovered original summary
 // against an unhovered afterversion (the focus panel was used in the latter).
 await Promise.all([a.mouse.move(0,0),b.mouse.move(0,0)]);
 await Promise.all([a.evaluate(()=>document.activeElement?.blur()),b.evaluate(()=>document.activeElement?.blur())]);
 await Promise.all([wait(a),wait(b)]);
 const [before,after]=await Promise.all([snapshot(a),snapshot(b)]);
 assert.deepEqual(after.tree,before.tree,label+' DOM content incl hidden solutions and resources');
 assert.deepEqual(after.controlState,before.controlState,label+' original control states');
 assert.deepEqual(after.metrics,before.metrics,label+' actual visible geometry/colors/opacity');
}
(async()=>{
 sourceCheck();
 const browser=await ({chromium,webkit}[browserName]).launch();
 const out='focus-qa/'+browserName+'/before-after';
 await fs.mkdir(out,{recursive:true});
 const results=[];
 try{
 for(const vp of sizes){
  const context=await browser.newContext({viewport:vp,reducedMotion:'reduce'});
  for(const path of paths){
   const a=await context.newPage(),b=await context.newPage();
   a.setDefaultTimeout(6000);b.setDefaultTimeout(6000);
   let count=0,reveals=0;
   try{
    await Promise.all([a.goto(beforeBase+path,{waitUntil:'domcontentloaded'}),b.goto(base+path,{waitUntil:'domcontentloaded'})]);
    await b.locator('#pf-handle').waitFor();
    await Promise.all([wait(a),wait(b)]);
    if(await b.locator('html').getAttribute('data-pf-enabled')==='true')await panel(b,'pf-toggle');
    const n=await a.locator('#jump option').count();
    assert.equal(await b.locator('#jump option').count(),n,'slide count');
    for(let i=0;i<n;i++){
      await Promise.all([jump(a,i),jump(b,i)]);
      await compare(a,b,path+' slide '+(i+1)+' focus off');
      if(i===0){
        const name=path.split('/')[0]+'-'+vp.width;
        await a.screenshot({path:out+'/'+name+'-before.png',animations:'disabled'});
        await b.screenshot({path:out+'/'+name+'-off.png',animations:'disabled'});
      }
      await panel(b,'pf-toggle');
      await panel(b,'pf-all');
      await compare(a,b,path+' slide '+(i+1)+' focus on + all');
      if(i===0)await b.screenshot({path:out+'/'+path.split('/')[0]+'-'+vp.width+'-all.png',animations:'disabled'});
      // Existing reveal controls in document order. Stable handles survive attribute changes.
      const selector='.slide:visible details > summary:visible,.slide:visible button.reveal:visible,.slide:visible button.feedback-toggle:visible';
      const [old,newer]=await Promise.all([a.locator(selector).elementHandles(),b.locator(selector).elementHandles()]);
      assert.equal(newer.length,old.length,'same reveal controls at baseline');
      for(let j=0;j<old.length;j++){
        const [disabledOld,disabledNew]=await Promise.all([old[j].isDisabled(),newer[j].isDisabled()]);
        assert.equal(disabledOld,disabledNew,'same original locked state before answer');
        if(disabledOld){
          // Stråldoser deliberately requires a student choice before enabling feedback.
          const [oldChoice,newChoice]=await Promise.all([old[j].evaluateHandle(e=>e.closest('.quiz')?.querySelector('button[data-choice]')),newer[j].evaluateHandle(e=>e.closest('.quiz')?.querySelector('button[data-choice]'))]);
          assert.ok(oldChoice.asElement()&&newChoice.asElement(),'locked feedback requires original choice');
          await oldChoice.asElement().click();await newChoice.asElement().click();await Promise.all([wait(a),wait(b)]);
          await panel(b,'pf-all');await compare(a,b,path+' slide '+(i+1)+' answer chosen, before feedback');
        }
        await old[j].click();await newer[j].click();await Promise.all([wait(a),wait(b)]);
        await panel(b,'pf-all');
        await compare(a,b,path+' slide '+(i+1)+' reveal '+(j+1));
        await old[j].click();await newer[j].click();await Promise.all([wait(a),wait(b)]);
        await panel(b,'pf-all');
        await compare(a,b,path+' slide '+(i+1)+' reclose '+(j+1));
        reveals++;
      }
      if(path.startsWith('fy1/')){
        const steps=await a.locator('.slide:visible .step:not(.open)').count();
        for(let j=0;j<steps;j++){
          await a.locator('#step').click();await b.locator('#step').click();await Promise.all([wait(a),wait(b)]);
          await panel(b,'pf-all');
          await compare(a,b,path+' slide '+(i+1)+' step '+(j+1));
          reveals++;
        }
      }
      await panel(b,'pf-toggle');
      count++;
    }
    results.push({path,width:vp.width,passed:true,slides:count,reveals});
    console.log('BEFORE AFTER PASS',path,vp.width,count,reveals);
   }catch(e){
    results.push({path,width:vp.width,passed:false,slides:count,reveals,error:String(e.stack||e).slice(0,8000)});
    console.error('BEFORE AFTER FAIL',path,vp.width,String(e.message).slice(0,1200));
   }finally{await a.close();await b.close()}
  }
  await context.close();
 }
 }finally{await browser.close();await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2))}
 assert.ok(results.length===paths.length*sizes.length&&results.every(r=>r.passed),'before/after gate');
})().catch(e=>{console.error(e);process.exitCode=1});
