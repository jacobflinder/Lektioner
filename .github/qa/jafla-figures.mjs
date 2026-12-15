import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
import {mkdir} from 'node:fs/promises';
const width=Number(process.env.WIDTH||390),engine=process.env.ENGINE||'chromium';
const browser=await ({chromium,webkit})[engine].launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[],external=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',route=>{if(new URL(route.request().url()).origin==='http://127.0.0.1:8123')return route.continue();external.push(route.request().url());return route.abort();});
 await page.goto('http://127.0.0.1:8123/jafla/figurer/demo.html');
 await page.locator('article').first().waitFor();
 await mkdir('jafla-figures-qa',{recursive:true});
 for(const kind of ['forces','graph','right-triangle','integral','area-between']){
  await page.selectOption('#kind',kind);
  assert.equal(await page.locator('article').count(),1);
  const old=await page.locator('.math-step').first().innerHTML();
  const oldFigure=await page.locator('figure').innerHTML();
  const firstStep=await page.locator('.math-step').first().elementHandle();
  if(kind!=='graph'){
   await page.click('#next');await page.click('#next');
   assert.equal(await page.locator('article').count(),1);
   assert.equal(await page.locator('figure').count(),1);
   assert.equal(await page.locator('.math-step').count(),3);
   assert.equal(await page.locator('.math-step').first().innerHTML(),old);
   assert(await firstStep.evaluate(e=>e.isConnected),'previous mathematics kept in the DOM');
   assert.notEqual(await page.locator('figure').innerHTML(),oldFigure,'one figure updates to the revealed step');
   assert(await page.locator('math').count()>0);
   assert(await page.locator('#next').isDisabled());
  }
  for(const param of [1,8,4]){
   await page.locator('#parameter').evaluate((e,p)=>{e.value=String(p);e.dispatchEvent(new Event('input',{bubbles:true}));},param);
   assert.equal(await page.locator('#value').textContent(),String(param));
   assert.equal(await page.locator('article').count(),1);
   assert.equal(await page.locator('figure').count(),1);
   assert.equal(await page.locator('.math-step').count(),kind==='graph'?1:3);
   assert(await page.locator('figure').innerHTML()!==oldFigure||param===4);
   if(kind==='area-between'){
    assert.equal(await page.locator('svg [data-curve="f"]').count(),1);
    assert.equal(await page.locator('svg [data-curve="g"]').count(),1);
    assert.equal(await page.locator('svg [data-area="true"]').count(),1);
    assert.equal(await page.locator('.math-step').count(),3);
   }
   if(kind==='integral'||kind==='area-between'){
    const overlap=await page.locator('article').first().evaluate(a=>{const labels=[...a.querySelectorAll('svg text')];const bounds=labels.filter(t=>/^[ab] = /.test(t.textContent));return bounds.some(b=>labels.some(t=>t!==b&&(()=>{const A=b.getBBox(),B=t.getBBox();return A.x<B.x+B.width&&B.x<A.x+A.width&&A.y<B.y+B.height&&B.y<A.y+A.height;})()));});
    assert(!overlap,'integral boundary labels must not intersect other labels');
   }
   const layout=await page.locator('article').first().evaluate(a=>{
    const f=a.querySelector('figure').getBoundingClientRect(),c=a.querySelector('section').getBoundingClientRect();
    return {f:{x:f.x,y:f.y,right:f.right,bottom:f.bottom},c:{x:c.x,y:c.y,right:c.right},scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth};
   });
   assert(layout.scroll<=layout.client+1,'horizontal document overflow');
   if(width<=700)assert(layout.c.y>=layout.f.bottom,'figure above calculation');
   else assert(layout.c.x>=layout.f.right,'figure next to calculation');
   await page.screenshot({path:'jafla-figures-qa/'+kind+'-'+param+'.png',fullPage:true});
  }
  await page.click('#reset');assert.equal(await page.locator('article').count(),1);
  assert.equal(await page.locator('.math-step').count(),1);
  assert.equal(await page.locator('figure').count(),1);
 }
 await page.selectOption('#kind','trig-graph');
 assert(await page.locator('#trig-controls').isVisible());
 assert(await page.locator('#next').isDisabled());
 for(const unit of ['deg','pi'])for(const type of ['sin','cos','tan']){
  await page.selectOption('#angle-unit',unit);await page.selectOption('#trig-type',type);await page.selectOption('#trig-k','1.5');await page.selectOption('#trig-v','30');await page.selectOption('#trig-b','2');
  assert.equal(await page.locator('figure svg').count(),1);
  assert.match(await page.locator('figure figcaption').textContent(),unit==='deg'?/grader/:/radianer/);
  assert.equal(await page.locator('figure svg polyline[data-curve="f"]').count()>0,true);
  assert.equal(await page.locator('figure svg polyline[data-curve="g"]').count()>0,true);
  assert.equal(await page.locator('.math-step').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
  await page.screenshot({path:'jafla-figures-qa/trig-'+unit+'-'+type+'.png',fullPage:true});
 }
 await page.selectOption('#kind','graph');assert(await page.locator('#trig-controls').isHidden());
 await page.selectOption('#kind','exponential-graph');
 assert(await page.locator('#next').isDisabled());
 assert.equal(await page.locator('svg [data-curve="f"]').count(),1);
 assert.equal(await page.locator('svg [data-curve="g"]').count(),1);
 const beforeExp=await page.locator('figure').innerHTML();
 await page.selectOption('#exp-base','0.97');await page.selectOption('#exp-k','1');
 assert.notEqual(await page.locator('figure').innerHTML(),beforeExp);
 assert(await page.locator('#exp-controls').isVisible());
 await page.screenshot({path:'jafla-figures-qa/exponential.png',fullPage:true});
 await page.selectOption('#kind','decay-graph');
 assert(await page.locator('#decay-controls').isVisible());
 const first=await page.locator('.math-step').first().elementHandle();
 await page.click('#next');await page.click('#next');
 assert(await first.evaluate(e=>e.isConnected));
 assert.equal(await page.locator('.math-step').count(),3);
 for(const u of ['s','min','h','d','yr']){
  await page.selectOption('#decay-unit',u);
  await page.selectOption('#decay-half','4');
  const old=await page.locator('figure').innerHTML();
  await page.selectOption('#decay-half','20');
  assert.notEqual(await page.locator('figure').innerHTML(),old);
  for(const n of [0,1,8,4]){
   await page.locator('#parameter').evaluate((e,p)=>{e.value=String(p);e.dispatchEvent(new Event('input',{bubbles:true}));},n);
   assert.equal(await page.locator('#value').textContent(),String(n*10)+' '+(u==='yr'?'år':u));
   assert.equal(await page.locator('svg [data-curve="N"]').count(),1);
   assert.equal(await page.locator('svg [data-curve="A"]').count(),1);
   assert.equal(await page.locator('.math-step').count(),3);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
  }
  await page.screenshot({path:'jafla-figures-qa/decay-'+u+'.png',fullPage:true});
 }
 await page.selectOption('#decay-year-days','365.25');await page.selectOption('#decay-initial','12800');
 assert(await page.locator('#decay-year-label').isVisible());
 await page.click('#reset');assert.equal(await page.locator('.math-step').count(),1);
 await page.locator('#parameter').evaluate(e=>{e.value='0';e.dispatchEvent(new Event('input',{bubbles:true}));});
 await page.selectOption('#kind','graph');assert(await page.locator('#decay-controls').isHidden());
 assert.equal(await page.locator('#parameter').inputValue(),'1');
 await page.selectOption('#kind','expression-graph');
 assert.equal(await page.locator('#parameter').getAttribute('max'),'40');
 for(const [i,t] of [[12,'−0,8'],[20,'0,0'],[0,'−2,0'],[40,'2,0']]){
  await page.locator('#parameter').evaluate((e,p)=>{e.value=String(p);e.dispatchEvent(new Event('input',{bubbles:true}));},i);
  assert.equal(await page.locator('#value').textContent(),t);
  assert.equal(await page.locator('svg [data-curve="f"]').count(),1);
  assert.equal(await page.locator('svg [data-curve="g"]').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),true);
 }
 await page.screenshot({path:'jafla-figures-qa/expression.png',fullPage:true});
 await page.selectOption('#kind','graph');assert.equal(await page.locator('#parameter').getAttribute('max'),'8');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS '+engine+' '+width+' five nontrig figure types, three slider states, cumulative steps, reset and layout');
}finally{await browser.close();}
