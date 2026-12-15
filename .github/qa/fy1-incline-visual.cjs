const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium,webkit} = require('playwright');
const sizes = [{width:390,height:844},{width:768,height:1024},{width:1280,height:800},{width:1920,height:1080}];
const base=(process.env.FY1_BASE_URL||'http://127.0.0.1:8123').replace(/\/?$/,'/');
const url=new URL('fy1/kapitel-4/lutande-plan/',base).href;
const out='fy1-qa-screenshots/lutande-plan-visual';
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b);
(async()=>{
 await fs.mkdir(out,{recursive:true});
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  if(process.env.INCLINE_BROWSER&&process.env.INCLINE_BROWSER!==name)continue;
  const browser=await engine.launch();
  try{
   for(const viewport of sizes){
    const page=await browser.newPage({viewport,hasTouch:viewport.width<800,reducedMotion:'reduce'});
    try{
     const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
     assert((await page.goto(url)).ok());
     await page.locator('#jump').waitFor();
     assert.equal(await page.locator('#jump option').count(),8);
     const slide=page.locator('.slide.active');
     const go=n=>page.locator('#jump').selectOption(String(n-1));
     const shot=async label=>{await page.screenshot({path:path.join(out,name+'-'+viewport.width+'-'+label+'.png'),fullPage:true,animations:'disabled'});};
     const fit=async()=>{const bad=await slide.evaluate(s=>[...s.querySelectorAll('svg,math,input,button,select')].filter(el=>{const r=el.getBoundingClientRect();return r.width&&r.height&&(r.left<-1||r.right>innerWidth+1);}).map(el=>el.id||el.tagName));assert.deepEqual(bad,[]);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));};
     for(let i=1;i<=8;i++){await go(i);await fit();await shot('bild-'+i+'-start');for(let j=0;j<await slide.locator('.step').count();j++)await page.locator('#step').click();await fit();if(await slide.locator('.step').count())await shot('bild-'+i+'-svar');}
     if(viewport.width===390||viewport.width===1280){
      for(const i of [1,4,5,6]){
       await go(i);
       const jpeg=await slide.locator('.side svg').first().screenshot({type:'jpeg',quality:55,scale:'css'});
       console.log('VISUAL '+name+' '+viewport.width+' plank-'+i+' '+jpeg.toString('base64'));
      }
     }
     await go(2);
     const model=slide.locator('#incline-model'), range=model.locator('input'), show=model.locator('button'), along=model.locator('#slope-diagram-along'), across=model.locator('#slope-diagram-across');
     const vector=id=>model.locator('#slope-diagram-'+id+' line').evaluate(el=>({x:Number(el.getAttribute('x1')),y:Number(el.getAttribute('y1')),dx:Number(el.getAttribute('x2'))-Number(el.getAttribute('x1')),dy:Number(el.getAttribute('y2'))-Number(el.getAttribute('y1'))}));
     assert(await along.isHidden());await show.click();
     for(const deg of [0,1,5,15,30,45]){
      await range.fill(String(deg));
      const [w,n,x,y]=await Promise.all(['weight','normal','along','across'].map(vector));
      const a=deg*Math.PI/180,s=Math.sin(a),c=Math.cos(a);
      near(w.dx,0);near(w.dy,82);near(x.dx+y.dx,0);near(x.dy+y.dy,82);near(n.dx,-y.dx);near(n.dy,-y.dy);
      near(x.dx,-82*s*c);near(x.dy,82*s*s);near(y.dx,82*c*s);near(y.dy,82*c*c);
      for(const v of [n,x,y]){near(v.x,w.x);near(v.y,w.y);}
      const ramp=await model.locator('#incline-edge').getAttribute('d'), m=ramp.match(/l([\d.e+-]+) ([-\d.e+]+)/);assert(m);near(+m[1],250*c);near(+m[2],-250*s);
      assert.equal(await along.isHidden(),deg===0);assert.equal(await across.isHidden(),deg===0);
      assert(await model.locator('output math').count()===4);
      await fit();await shot('komposanter-'+deg);
      if(deg===30||(viewport.width===390&&[0,1,15,45].includes(deg))){
       const jpeg=await model.screenshot({type:'jpeg',quality:55,scale:'css'});
       console.log('VISUAL '+name+' '+viewport.width+' component-'+deg+' '+jpeg.toString('base64'));
      }
     }
     await page.locator('#reset').click();assert.equal(await range.inputValue(),'15');assert(await along.isHidden());
     const readout=model.locator('#incline-angle-value math');
     const angleColor=await readout.evaluate(e=>getComputedStyle(e).color);
     // Focus mode: controls remain usable, while deliberate reveal and change retain visibility.
     await page.locator('#pf-handle').click();await page.locator('#pf-toggle').click();await page.locator('#pf-close').click();
     assert.equal(await page.locator('html').getAttribute('data-pf-enabled'),'true');
     await range.fill('30');await show.click();assert(await along.isVisible());assert(await show.isEnabled());
     assert.equal(await range.evaluate(e=>getComputedStyle(e).opacity),'1');
     assert.equal(await readout.evaluate(e=>getComputedStyle(e).color),angleColor);
     assert.equal(await readout.evaluate(e=>getComputedStyle(e).opacity),'1');
     await range.fill('45');assert(await along.isVisible());await fit();await shot('fokus-komposanter');if(viewport.width===390){const jpeg=await model.screenshot({type:'jpeg',quality:55,scale:'css'});console.log('VISUAL '+name+' '+viewport.width+' focus '+jpeg.toString('base64'));}
     await page.locator('#pf-handle').click();await page.locator('#pf-toggle').click();await page.locator('#pf-close').click();
     await go(3);
     const friction=slide.locator('#incline-friction-model'),choice=friction.locator('select'),button=friction.locator('button'),result=friction.locator('#incline-result-group');
     const delta=async id=>{const d=await friction.locator(id).getAttribute('d');const m=d.match(/^M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/);assert(m,d);return [+m[3]-+m[1],+m[4]-+m[2]];};
     for(const f of [3,5,7]){
      await choice.selectOption(String(f));assert(await result.isHidden());await button.click();assert(await result.isVisible());
      const [fx,fy]=await delta('#incline-ff-arrow');near(fx,Math.sqrt(3)*10*f);near(fy,-10*f);
      if(f===5)assert.equal(await friction.locator('#incline-result-arrow').getAttribute('d'),'');
      else {const [rx,ry]=await delta('#incline-result-arrow');near(rx,-Math.sqrt(3)*10*(5-f));near(ry,10*(5-f));}
      assert.match(await friction.locator('output').innerText(),f===3?/ökar/:f===5?/konstant/:/bromsar/);
      await fit();await shot('friktion-'+f);
      if(f===7||(viewport.width===390&&[3,5].includes(f))){
       const jpeg=await friction.screenshot({type:'jpeg',quality:55,scale:'css'});
       console.log('VISUAL '+name+' '+viewport.width+' friction-'+f+' '+jpeg.toString('base64'));
      }
     }
     await page.locator('#reset').click();assert.equal(await choice.inputValue(),'3');assert(await result.isHidden());
     await page.locator('#repeatmode').click();await go(2);await range.fill('30');if(await along.isHidden())await show.click();assert(await along.isVisible());await fit();await shot('repetition');
     assert.deepEqual(errors,[]);
     console.log('PASS '+name+' '+viewport.width+'x'+viewport.height);
    }finally{await page.close();}
   }
  }finally{await browser.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
