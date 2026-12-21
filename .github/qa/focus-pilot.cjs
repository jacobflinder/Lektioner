'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium,webkit}=require('playwright');
const paths=JSON.parse(process.env.FOCUS_PAGES||'["mato1c/kapitel-1/polynomfunktioner/","ma4/kapitel-1/enhetscirkeln/","ma5/kapitel-1/ladprincipen/","fy1/kapitel-9/straldoser/","fy2/kapitel-4/interferens-spalt-gitter/"]');
const base=process.env.FOCUS_BASE||'http://127.0.0.1:8123/';
const sizes=[{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}];
const browserName=process.env.FOCUS_BROWSER||'chromium';
const wait=async page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const slide=page=>page.locator('.slide:visible').first();
const blocks=page=>slide(page).locator('[data-pf-block]:visible');
const active=page=>slide(page).locator('[data-pf-block][data-pf-active="true"]:visible');
const hiddenState=page=>slide(page).evaluate(el=>[...el.querySelectorAll('details,[hidden],[aria-hidden],.answer,.step')].map(e=>[e.hasAttribute('hidden'),e.getAttribute('aria-hidden'),e.tagName==='DETAILS'?e.open:null,getComputedStyle(e).display,getComputedStyle(e).visibility]));
const geometry=page=>slide(page).evaluate(el=>[...el.querySelectorAll('h1,h2,p,figure,svg,math,section,article,.card,.panel,.step')].filter(e=>{if(!e.getClientRects().length||e.closest('[hidden]')||getComputedStyle(e).visibility==='hidden')return false;for(let p=e.parentElement;p&&p!==el;p=p.parentElement)if(p.matches('details:not([open])')&&!p.querySelector(':scope > summary')?.contains(e))return false;return true}).map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.tagName,...[b.x+scrollX,b.y+scrollY,b.width,b.height].map(n=>Math.round(n*10)/10),c.backgroundColor,c.fontSize]}));
async function showPanel(page){if(await page.locator('#pf-panel').isHidden())await page.locator('#pf-handle').click()}
async function button(page,id){await showPanel(page);await page.locator('#'+id).click();await wait(page)}
async function closePanel(page){const panel=page.locator('#pf-panel');if(!(await panel.evaluate(e=>e.hidden)))await page.locator('#pf-close').click();await page.waitForFunction(()=>document.querySelector('#pf-panel')?.hidden===true)}
async function navigate(page,index){const j=page.locator('#jump');assert.ok(await j.count(),'jump missing');await j.selectOption({index});await wait(page)}
(async()=>{
 const browser=await ({chromium,webkit}[browserName]).launch();
 const out='focus-qa/'+browserName;await fs.mkdir(out,{recursive:true});
 const results=[];
 try{
 for(const vp of sizes){
  const context=await browser.newContext({viewport:vp,hasTouch:vp.width===390});
  let persistence=false;
  for(const path of paths){
   const page=await context.newPage(),errors=[];
   page.setDefaultTimeout(6000);
   const name=path.split('/')[0]+'-'+vp.width;
   page.on('pageerror',e=>errors.push(e.message));
   try{
    await page.goto(base+path,{waitUntil:'domcontentloaded'});
    await page.locator('#pf-handle').waitFor();
    await wait(page);
    if(await page.locator('script[data-start-bridge-ht]').count()){await page.locator('.lesson-start-bridge').waitFor({state:'visible'});await wait(page)}
    assert.equal(await page.locator('html').getAttribute('data-pf-enabled'),persistence?'true':null,path+' cross-course setting');
    if(persistence)assert.equal(await page.locator('#pf-range').inputValue(),'35','saved visibility');
    if(persistence){await button(page,'pf-toggle');await closePanel(page)}
    const before=await geometry(page),hiddenBefore=await hiddenState(page);
    assert.ok(before.length,path+' visible content');
    const dock=await page.evaluate(()=>{
      const ui=document.querySelector('#pf-ui'),h=document.querySelector('#pf-handle');
      const slide=[...document.querySelectorAll('.slide')].find(e=>e.getClientRects().length&&!e.hidden&&getComputedStyle(e).display!=='none');
      const a=h.getBoundingClientRect(),b=slide.getBoundingClientRect();
      return {failed:ui.hasAttribute('data-pf-dock-failed'),overlap:a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top,visible:a.width>0&&a.height>0};
    });
    assert.ok(dock.visible&&!dock.failed&&!dock.overlap,'focus handle cannot cover any lesson content: '+JSON.stringify(dock));
    await button(page,'pf-toggle');await button(page,'pf-default');await closePanel(page);
    assert.equal(await page.locator('html').getAttribute('data-pf-enabled'),'true');
    assert.equal(await page.locator('#pf-range').inputValue(),'20');
    assert.deepEqual(await geometry(page),before,path+' geometry and background unchanged');
    assert.deepEqual(await hiddenState(page),hiddenBefore,path+' hidden states unchanged');
    assert.ok(await blocks(page).count()>=2,path+' at least two blocks');
    assert.equal(await active(page).count(),0);
    const h=slide(page).locator('.page-title,h1,h2').first();
    assert.equal(await h.evaluate(e=>Boolean(e.closest('[data-pf-block]'))),false,'title excluded');
    const clickables=await blocks(page).evaluateAll(els=>els.map((e,i)=>({i,ok:e.matches('p,div,section,article,li,blockquote')&&!![...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim())&&!e.querySelector('button,input,select,textarea,summary,a[href],iframe')})).filter(x=>x.ok).map(x=>x.i));
    let directClicks=false;
    if(clickables.length>=2){
      for(const i of clickables.slice(0,2)){const el=blocks(page).nth(i);await el.scrollIntoViewIfNeeded();const handle=await el.elementHandle();if(vp.width===390)await handle.tap();else await handle.click();await page.waitForFunction(e=>e.getAttribute('data-pf-active')==='true',handle);}
      assert.equal(await active(page).count(),2);
      const el=await blocks(page).nth(clickables[0]).elementHandle();await el.click();await page.waitForFunction(e=>e.getAttribute('data-pf-active')==='false',el);directClicks=true;
    }else{
      await showPanel(page);const picker=page.locator('#pf-block-picker');await picker.selectOption({index:0});await page.locator('#pf-block-toggle').click();await picker.selectOption({index:1});await page.locator('#pf-block-toggle').click();assert.equal(await active(page).count(),2);await closePanel(page);
    }
    await button(page,'pf-all');assert.equal(await slide(page).locator('[data-pf-block][data-pf-active="false"]:visible').count(),0);
    assert.deepEqual(await hiddenState(page),hiddenBefore,'Visa alla must not reveal hidden content');
    // Close the focus panel before clicking lesson content underneath it.
    await button(page,'pf-none');assert.equal(await active(page).count(),0);await closePanel(page);
    if(await page.locator('script[data-start-bridge-ht]').count()){
      const recall=slide(page).locator('.lesson-start-bridge-recall');
      if(await recall.count()){
        await recall.locator(':scope > summary').click();await wait(page);
        assert.equal(await recall.evaluate(e=>e.open),true,'start recall opens');
        assert.equal(await recall.locator('[data-start-recall]').getAttribute('data-pf-active'),'true','opened start recall is fully focused');
        await recall.locator(':scope > summary').click();await wait(page);
      }
    }
    await button(page,'pf-default');await page.locator('#pf-range').fill('5');assert.equal(await page.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),'0.05');
    await page.locator('#pf-range').fill('100');assert.equal(await page.locator('html').evaluate(e=>e.style.getPropertyValue('--pf-factor')),'1');
    await button(page,'pf-default');await button(page,'pf-all');await closePanel(page);
    await navigate(page,1);assert.equal(await active(page).count(),0,'slide change resets active blocks');
    await navigate(page,0);assert.equal(await active(page).count(),0,'return to slide resets');
    let checkedGraphic=false,checkedMath=false,checkedInk=false,checkedReveal=false,checkedModel=false,checkedLink=false;
    const n=await page.locator('#jump option').count();
    for(let i=0;i<n;i++){
      await navigate(page,i);
      if(!checkedGraphic){const g=slide(page).locator('[data-pf-graphic]:visible').first();if(await g.count()){
        const dim=await g.evaluate(e=>Number(getComputedStyle(e).opacity));await button(page,'pf-all');const full=await g.evaluate(e=>Number(getComputedStyle(e).opacity));assert.ok(full>0&&Math.abs(dim/full-.2)<.01,'graphic dim ratio');await button(page,'pf-none');await closePanel(page);checkedGraphic=true;
      }}
      if(!checkedMath){const m=slide(page).locator('math[data-pf-math-ink]:visible,math [data-pf-math-ink]:visible,math[data-pf-graphic]:visible').first();if(await m.count()){
        const graphic=await m.evaluate(e=>e.matches('math[data-pf-graphic]'));
        if(graphic){
          const dim=await m.evaluate(e=>Number(getComputedStyle(e).opacity));await button(page,'pf-all');const full=await m.evaluate(e=>Number(getComputedStyle(e).opacity));assert.ok(full>0&&Math.abs(dim/full-.2)<.01,'MathML graphic opacity actually changes to 20%');
        }else{
          const dim=await m.evaluate(e=>getComputedStyle(e).color);await button(page,'pf-all');const full=await m.evaluate(e=>getComputedStyle(e).color);assert.notEqual(dim,full,'MathML ink actually changes');
        }
        await button(page,'pf-none');await closePanel(page);checkedMath=true;
      }}
      if(!checkedInk){const t=slide(page).locator('[data-pf-ink]:not([data-pf-math-ink]):visible').first();if(await t.count()){
        const dim=await t.evaluate(e=>getComputedStyle(e).webkitTextFillColor);await button(page,'pf-all');const full=await t.evaluate(e=>getComputedStyle(e).webkitTextFillColor);assert.notEqual(dim,full,'HTML ink actually changes');await button(page,'pf-none');await closePanel(page);checkedInk=true;
      }}
      if(!checkedReveal){
        const summary=slide(page).locator('details:not(.lesson-start-bridge-recall):not([open]) > summary:visible').first();
        const reveal=slide(page).locator('button.reveal[aria-expanded="false"]:visible').first();
        const step=slide(page).locator('.step:not(.open)').first();
        let target,control,kind;
        if(await summary.count()){control=await summary.elementHandle();target=await control.evaluateHandle(e=>e.parentElement);kind='details'}
        else if(await reveal.count()){control=await reveal.elementHandle();target=await control.evaluateHandle(e=>e.nextElementSibling);kind='reveal'}
        else if(path.startsWith('fy1/')&&await step.count()){control=await page.locator('#step').elementHandle();target=await step.elementHandle();kind='step'}
        if(control){
          await button(page,'pf-none');await closePanel(page);
          const previouslyVisible=await slide(page).locator('[data-pf-block]:visible').elementHandles();
          await control.click();await wait(page);
          if(kind==='details')assert.equal(await target.evaluate(e=>e.open),true,'details opens');
          if(kind==='reveal')assert.equal(await control.getAttribute('aria-expanded'),'true','reveal opens');
          if(kind==='step')assert.equal(await target.evaluate(e=>e.classList.contains('open')),true,'step opens');
          const exposed=await target.evaluate(e=>[...(e.matches('[data-pf-block]')?[e]:[]),...e.querySelectorAll('[data-pf-block]')].filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden'&&getComputedStyle(n).display!=='none').map(n=>n.getAttribute('data-pf-active')));
          assert.ok(exposed.length&&exposed.every(v=>v==='true'),'new solution is immediately at full focus: '+kind+' '+JSON.stringify(exposed));
          for(const old of previouslyVisible)assert.equal(await old.getAttribute('data-pf-active'),'false','other visible block stays dim');
          if(kind!=='step'){await control.click();await wait(page);if(kind==='details')assert.equal(await target.evaluate(e=>e.open),false);else assert.equal(await control.getAttribute('aria-expanded'),'false')}
          checkedReveal=true;
        }
      }
      if(!checkedLink){
        const lessonLink=slide(page).locator('a[href]:visible').first();
        const link=await lessonLink.count()?lessonLink:path.startsWith('ma4/')?page.locator('.lesson-header a[href]:visible').first():lessonLink;
        if(await link.count()){
          const handle=await link.elementHandle();
          const href=await handle.getAttribute('href');
          const beforeColor=await handle.evaluate(e=>getComputedStyle(e).webkitTextFillColor);
          await button(page,'pf-all');await closePanel(page);
          assert.equal(await handle.evaluate(e=>getComputedStyle(e).webkitTextFillColor),beforeColor,'link remains fully legible');
          await button(page,'pf-none');await closePanel(page);
          // Probe click delivery without visiting an external service or leaving the pilot.
          await handle.evaluate(e=>e.addEventListener('click',ev=>{e.dataset.pfQaLink='clicked';ev.preventDefault()},{once:true}));
          await handle.click();assert.equal(await handle.getAttribute('data-pf-qa-link'),'clicked');
          assert.equal(await handle.getAttribute('href'),href,'link target unchanged');
          assert.equal(await active(page).count(),0,'link does not toggle focus');
          checkedLink=true;
        }
      }
      if(!checkedModel){const range=slide(page).locator('input[type="range"]:visible').first();if(await range.count()){
        const previous=await range.inputValue(),max=await range.getAttribute('max'),min=await range.getAttribute('min');
        if(max!==null&&min!==null&&max!==min){await range.fill(previous===max?min:max);await wait(page);assert.notEqual(await range.inputValue(),previous,'model slider input still changes');await range.fill(previous);checkedModel=true}
      }
      const add=slide(page).locator('#box-model [data-add]:visible').first();if(await add.count()){
        const tokens=slide(page).locator('.ma5-token'),beforeCount=await tokens.count();await add.click();await wait(page);assert.ok(await tokens.count()>beforeCount,'Ma5 model still adds objects');checkedModel=true;
      }}
      if(checkedGraphic&&checkedMath&&checkedInk&&checkedReveal&&checkedModel&&checkedLink)break;
    }
    assert.ok(checkedGraphic,path+' graphical proof');
    assert.ok(checkedInk,path+' text proof');
    assert.ok(checkedReveal,path+' solution reveal proof');
    assert.ok(checkedLink,path+' link proof');
    if(path!=='mato1c/kapitel-1/polynomfunktioner/')assert.ok(checkedMath,path+' math proof');
    await navigate(page,0);
    await page.screenshot({path:out+'/'+name+'-dim.png',fullPage:false});
    await button(page,'pf-all');await closePanel(page);
    await page.screenshot({path:out+'/'+name+'-all.png',fullPage:false});
    await button(page,'pf-toggle');await closePanel(page);
    assert.deepEqual(await geometry(page),before,'disabled restores geometry/background');
    assert.equal(await page.locator('html').getAttribute('data-pf-enabled'),null);
    await button(page,'pf-toggle');await page.locator('#pf-range').fill('35');await closePanel(page);
    persistence=true;
    assert.deepEqual(errors,[],path+' errors');
    const result={path,browserName,width:vp.width,passed:true,directClicks,checkedGraphic,checkedMath,checkedInk,checkedReveal,checkedModel,checkedLink};
    results.push(result);console.log('FOCUS PILOT PASS',JSON.stringify(result));
   }catch(e){
    results.push({path,browserName,width:vp.width,passed:false,error:String(e.stack||e),pageErrors:errors});
    console.error('FOCUS PILOT FAIL',path,vp.width,e);
    await page.screenshot({path:out+'/'+name+'-failure.png',fullPage:false}).catch(()=>{});
    await page.evaluate(()=>localStorage.removeItem('lektioner.pedagogiskt-fokus.v1')).catch(()=>{});persistence=false;
   }finally{await page.close()}
  }
  await context.close();
 }
 }finally{await browser.close();await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2))}
 assert.ok(results.length===paths.length*sizes.length&&results.every(r=>r.passed),'One or more focus pilot cases failed');
})().catch(e=>{console.error(e);process.exitCode=1;});
