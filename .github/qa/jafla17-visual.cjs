'use strict';
// Capture the actual rendered lesson and each available sequential reveal.
const fs=require('node:fs/promises');
const {chromium,webkit}=require('playwright');
const width=Number(process.env.QA_WIDTH||1280);
const engine=process.env.QA_BROWSER||'chromium';
const height=({390:844,768:1024,1280:800,1920:1080})[width];
const out='/tmp/j17-visual/'+engine+'-'+width;
const settle=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
(async()=>{
 await fs.mkdir(out,{recursive:true});
 const browser=await ({chromium,webkit}[engine]).launch();
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const errors=[],records=[];page.on('pageerror',e=>errors.push(e.message));
 async function capture(label,selector){
  await settle(page);
  const el=page.locator(selector).first();
  if(!await el.isVisible())throw Error('Missing visible '+selector+' '+label);
  const metrics=await el.evaluate(e=>{
   const box=e.getBoundingClientRect();
   const visible=n=>!!n.getClientRects().length&&!n.closest('[hidden]')&&getComputedStyle(n).visibility!=='hidden'&&getComputedStyle(n).display!=='none';
   const overflow=[...e.querySelectorAll('math,svg,button,input,select')].filter(visible).filter(n=>{const r=n.getBoundingClientRect();return r.left< -2||r.right>innerWidth+2}).map(n=>n.localName+':'+n.textContent.slice(0,40));
   for(const row of e.querySelectorAll('math[display="block"] > mrow')){
    if(row.closest('svg')||!visible(row))continue;
    const r=row.getBoundingClientRect();
    if(r.left<box.left-2||r.right>box.right+2)overflow.push('math utanför bildytan: '+row.textContent.slice(0,60));
   }
   const malformed=[...e.querySelectorAll('mfrac,msup,msub,mroot')].filter(n=>n.children.length!==2).map(n=>n.outerHTML.slice(0,150));
   return {width:box.width,height:box.height,documentWidth:document.documentElement.scrollWidth,overflow,malformed};
  });
  const file=label+'.jpg';await el.screenshot({path:out+'/'+file,type:'jpeg',quality:78,animations:'disabled'});
  records.push({file,...metrics});
 }
 try{
  for(const [slug,url] of [
   ['si','fy1/kapitel-2/si-systemet/'],['densitet','fy1/kapitel-2/densitet/'],
   ['exakta','mato1c/kapitel-4/exakta-trigonometriska-varden/?larare=1']]){
   await page.goto('http://127.0.0.1:8123/'+url);
   await page.locator('#jump').waitFor();
   const modes=slug==='exakta'?['lesson']:['classmode','repeatmode'];
   for(const mode of modes){
    if(mode!=='lesson')await page.locator('#'+mode).click();
    const count=await page.locator('#jump option').count();
    for(let i=0;i<count;i++){
     await page.locator('#jump').selectOption({index:i});await settle(page);
     const prefix=slug+'-'+mode+'-'+String(i+1).padStart(2,'0');
     const slide=page.locator('.slide.active');
     await capture(prefix+'-start','.slide.active');
     if(slug!=='exakta'){
      const step=page.locator('#step');
      for(let j=1;j<=20&&await slide.locator('.step:not(.open)').count()>0&&await step.isEnabled();j++){
       await step.click();await capture(prefix+'-step'+j,'.slide.active');
      }
     }else{
      const reveals=slide.locator('[data-reveal]:visible');
      for(let k=0;k<await reveals.count();k++){
       const button=reveals.nth(k);if(!await button.isEnabled()){const decision=slide.locator('[data-exact-attempt=correct]:visible');if(await decision.count()){await decision.click();await capture(prefix+'-decision','.slide.active')}else continue}if(!await button.isEnabled())continue;await button.click();await capture(prefix+'-reveal'+k,'.slide.active');
      }
     }
     const summaries=slide.locator('details > summary:visible');
     for(let k=0;k<await summaries.count();k++){
      const summary=summaries.nth(k);await summary.click();await capture(prefix+'-detail'+k,'.slide.active');await summary.click();
     }
    }
   }
  }
 }finally{
  await fs.writeFile(out+'/index.json',JSON.stringify({engine,width,height,errors,records},null,2));
  await browser.close();
 }
 if(errors.length)throw Error(errors.join('\n'));
 const clipped=records.filter(r=>r.overflow.length||r.malformed.length);
 if(clipped.length)throw Error('Klippning eller ogiltig MathML: '+JSON.stringify(clipped.map(r=>[r.file,r.overflow,r.malformed])));
 console.log('Captured '+records.length+' states');
})().catch(e=>{console.error(e);process.exit(1)});
