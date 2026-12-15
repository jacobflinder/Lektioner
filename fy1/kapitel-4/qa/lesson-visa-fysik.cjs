const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
// Regression: the shared helper must not rewrite a later chapter's content or heading.
const vm=require('node:vm');
const syncfs=require('node:fs');
const scope={window:{Fy1Motion:{n:x=>String(x),v:x=>String(x),u:x=>String(x),o:x=>String(x),f:(a,b)=>a+'/'+b,sub:(a,b)=>a+b,p:(a,b)=>a+b,quantity:(a,b)=>a+b,inline:x=>x,publish:lesson=>lesson}}};
vm.runInNewContext(syncfs.readFileSync(path.join(__dirname,'../kraftdiagram.js'),'utf8'),scope);
for(const chapter of ['Kapitel 6 · Tryck','Kapitel 7 · Värme']){
 const later={chapter,start:{body:'Oförändrad 50 N'}};
 assert.equal(scope.window.Fy1Force.publish(later),later);
}
const base=(process.env.FY1_BASE_URL||'http://127.0.0.1:8123').replace(/\/?$/,'/');
const output=path.join(process.env.FY1_SCREENSHOTS||'fy1-qa-screenshots','kapitel-4-visa-fysik');
const lessons=[
 ['newtons-forsta-lag',[[2,'#force-block-demo'],[3,'#block-motion-track']]],
 ['newtons-andra-lag',[[3,'#force-roundabout'],[4,'#crate-model svg']]],
 ['olika-krafter',[[4,'#force-lab-objects'],[6,'#force-lab-supports']]],
 ['vagn-och-vikt',[[4,'#force-cart-alone']]],
 ['extra-ovning-newtons-lagar',[[2,'#force-earth-moon'],[4,'#force-motion-comparison']]],
 ['newtons-tredje-lag',[[2,'#pair-accel-svg'],[3,'.side svg'],[4,'#force-hand-table'],[5,'#force-wall-swim']]],
 ['tyngdkraft-och-normalkraft',[[2,'#force-two-masses'],[7,'#force-elevator']]],
 ['phet-newtons-andra-lag',[[2,'#force-phet-setup']]],
 ['hookes-lag-och-gravitationslagen',[[3,'#hooke-physical-spring'],[6,'#force-earth-distance']]],
 ['friktion',[[1,'#force-sled-start'],[7,'#force-truck-load']]],
 ['lutande-plan',[[3,'#incline-friction-svg']]],
 ['kraftmoment-och-tyngdpunkt',[[3,'#force-moment-methods']]],
 ['extra-ovning-kraftkapitlet',[[2,'#force-system-comparison'],[4,'#two-sleds svg']]]
];
async function near(a,b){assert(Math.abs(a-b)<1e-8, a+' != '+b);}
async function arrowTip(node){const d=await node.getAttribute('d');const m=d.match(/^M[\d.]+ [\d.]+H([-\d.]+)/);assert(m,d);return Number(m[1]);}
async function checkModel(slug,number,page,slide,shot){
 if(slug==='newtons-forsta-lag'&&number===3){
  const m=slide.locator('#block-model'), dots=m.locator('#block-motion-dots'), select=m.locator('select'), button=m.locator('button');
  assert(await dots.isHidden());await select.selectOption('steady');await button.click();
  const positions=()=>dots.locator('circle').evaluateAll(nodes=>nodes.map(n=>Number(n.getAttribute('cx'))));
  assert.deepEqual(await positions(),[62,132,202,272]);await shot('jamn-rorelse');
  await select.selectOption('released');assert(await dots.isHidden());await button.click();
  const p=await positions();assert.equal(p.length,4);assert(p[1]-p[0]>p[2]-p[1]&&p[2]-p[1]>p[3]-p[2]);await shot('bromsning');
  await page.locator('#reset').click();assert(await dots.isHidden());assert.equal(await select.inputValue(),'rest');
 }
 if(slug==='newtons-andra-lag'&&number===4){
  const m=slide.locator('#crate-model'), a=m.locator('#crate-acceleration'), select=m.locator('select'), button=m.locator('button');
  assert(await a.isHidden());await button.click();assert(await a.isVisible());assert.equal(await m.locator('#crate-a-arrow').getAttribute('d'),'');
  for(const [key,expected] of [['sliding50',1],['sliding100',2],['sliding150',3],['loaded',106/130]]){
   await select.selectOption(key);assert(await a.isHidden());await button.click();
   await near((await arrowTip(m.locator('#crate-a-arrow'))-214)/42,expected);
  }
  await shot('resultant-och-acceleration');await page.locator('#reset').click();assert(await a.isHidden());
 }
 if(slug==='newtons-tredje-lag'&&number===2){
  const m=slide.locator('#pair-model'), a=m.locator('#pair-accelerations'), range=m.locator('input'), button=m.locator('button');
  assert(await a.isHidden());
  for(const mass of [40,60,120]){
   await range.fill(String(mass));assert(await a.isHidden());await button.click();assert(await a.isVisible());
   await near(123-await arrowTip(m.locator('#pair-kim-a')),45);
   await near(await arrowTip(m.locator('#pair-robin-a'))-264,45*60/mass);
  }
  await shot('kraftpar-olika-acceleration');await page.locator('#reset').click();assert(await a.isHidden());
 }
 if(slug==='hookes-lag-och-gravitationslagen'&&number===3){
  const m=slide.locator('#hooke-model'), mass=m.locator('#hooke-load-group'), select=m.locator('select'), button=m.locator('button'), range=m.locator('input');
  assert(await mass.isHidden());
  for(const [k,F,expected] of [[50,2,4],[100,2,2],[50,1,2]]){
   await select.selectOption(String(k));await range.fill(String(F));assert(await mass.isHidden());await button.click();
   assert(await mass.isVisible());assert.equal(await mass.getAttribute('transform'),'translate(0 '+(16*expected)+')');
   assert((await m.locator('#hooke-coil').getAttribute('d')).endsWith('L68 '+(70+16*expected)));
   await shot('fjadermodell-'+k+'-'+F);
  }
  await page.locator('#reset').click();assert(await mass.isHidden());assert((await m.locator('#hooke-coil').getAttribute('d')).endsWith('L68 70'));
 }
 if(slug==='lutande-plan'&&number===3){
  const m=slide.locator('#incline-friction-model'), result=m.locator('#incline-result-group'), select=m.locator('select'), button=m.locator('button');
  assert(await result.isHidden());
  for(const force of [3,5,7]){
   await select.selectOption(String(force));assert(await result.isHidden());await button.click();assert(await result.isVisible());
   const delta=async id=>{const d=await m.locator(id).getAttribute('d');const v=d.match(/^M([\\d.]+) ([\\d.]+)L([\\d.]+) ([\\d.]+)/);assert(v,d);return [Number(v[3])-Number(v[1]),Number(v[4])-Number(v[2])];};
   const [fx,fy]=await delta('#incline-ff-arrow');await near(fx,Math.sqrt(3)*10*force);await near(fy,-10*force);
   if(force===5)assert.equal(await m.locator('#incline-result-arrow').getAttribute('d'),'');
   else {const [rx,ry]=await delta('#incline-result-arrow');await near(rx,-Math.sqrt(3)*10*(5-force));await near(ry,10*(5-force));}
   assert.match(await m.locator('output').innerText(),force===3?/ökar/:force===5?/konstant/:/bromsar/);
   await shot('friktion-'+force);
  }
  await page.locator('#reset').click();assert(await result.isHidden());assert.equal(await select.inputValue(),'3');
 }
 if(slug==='extra-ovning-kraftkapitlet'&&number===4){
  const m=slide.locator('#two-sleds'), select=m.locator('select'), button=m.locator('button');
  const dx=async id=>m.locator('#sled-pair-'+id+' line').evaluate(el=>Number(el.getAttribute('x2'))-Number(el.getAttribute('x1')));
  assert.equal(await dx('friction-back'),-18);assert.equal(await dx('friction-front'),-12);
  for(const force of [16,20,24]){
   await select.selectOption(String(force));assert(await m.locator('#sled-pair-rope-behind').isHidden());await button.click();
   const tension=6+3*(force-10)/5;
   await near(await dx('pull'),force*3);await near(await dx('rope-behind'),tension*3);await near(await dx('rope-front'),-tension*3);
  }
  await shot('gemensam-kraftskala');await page.locator('#reset').click();assert(await m.locator('#sled-pair-rope-behind').isHidden());
 }
}
(async()=>{
 await fs.mkdir(output,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
 for(const viewport of [{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width<800,reducedMotion:'reduce'});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
  try{
   for(const [slug,figures] of lessons){
    assert((await page.goto(new URL('fy1/kapitel-4/'+slug+'/',base).href)).ok());
    const slide=page.locator('.slide.active');
    for(const [number,selector] of figures){
     await page.locator('#jump').selectOption(String(number-1));assert.equal(await slide.getAttribute('id'),'bild-'+number);
     assert.equal(await slide.locator('.step.open').count(),0);
     const figure=slide.locator(selector);assert(await figure.isVisible(),slug+' '+number+' '+selector);
     const shot=async label=>{
      const box=await figure.boundingBox();assert(box&&box.width>0&&box.height>0,slug+' '+number);
      assert(box.x>=-1&&box.x+box.width<=viewport.width+1,slug+' bild '+number+' horisontell klippning');
      if(viewport.width>=1280)assert(box.y+box.height<=viewport.height+1,slug+' bild '+number+' kritisk figur under nederkant');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),slug+' horisontell scroll');
      await page.screenshot({path:path.join(output,viewport.width+'-'+slug+'-'+number+'-'+label+'.png'),fullPage:true});
     };
     await shot('start');await checkModel(slug,number,page,slide,shot);
    }
    {
     const mathTags=await page.locator('.slide math').count();
     assert(mathTags>0,slug+' MathML saknas');
     assert.equal(await page.locator('.slide sub').count(),0,slug+' gamla HTML-index');
     assert.equal(await page.locator('.slide math mi > *, .slide math mn > *, .slide math mo > *, .slide math mtext > *').count(),0,slug+' nästlad matematik i token');
     if(['tyngdkraft-och-normalkraft','friktion','olika-krafter'].includes(slug))assert(await page.locator('.slide math msub').count()>0,slug+' semantiska index saknas');
     if(['tyngdkraft-och-normalkraft','friktion','olika-krafter'].includes(slug))assert(await page.locator('.slide math mfrac').count()>0,slug+' semantiska bråk saknas');
     if(slug==='olika-krafter')assert(await page.locator('.slide math msqrt').count()>0);
     const count=await page.locator('#jump option').count();
     for(let index=0;index<count;index++){
      await page.locator('#jump').selectOption(String(index));
      const steps=slide.locator('.step');
      assert.equal(await slide.locator('.step.open').count(),0,slug+' facit synligt före klick');
      for(let j=0;j<await steps.count();j++)await page.locator('#step').click();
      const summary=slide.locator('#work-summary');
      if(await summary.count()&&await summary.isVisible())await summary.locator('summary').click();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),slug+' MathML horisontell scroll bild '+(index+1));
      if(viewport.width===390||viewport.width===1920)await page.screenshot({path:path.join(output,viewport.width+'-'+slug+'-'+(index+1)+'-mathml.png'),fullPage:true});
     }
    }
    console.log('Visa fysik: '+slug+' '+viewport.width+' × '+viewport.height+' OK');
   }
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
