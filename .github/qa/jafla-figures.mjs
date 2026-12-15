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
 for(const kind of ['forces','graph','right-triangle','integral']){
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
   if(kind==='integral'){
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
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS '+engine+' '+width+' four figure types, three slider states, cumulative steps, reset and layout');
}finally{await browser.close();}
