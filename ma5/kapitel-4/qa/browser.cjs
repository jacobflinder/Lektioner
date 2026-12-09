'use strict';
const {sourceText}=require('../../qa/semantic-model-text.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const lessons=[
 ['primitiva-funktioner',9,'4129–4139','2027-04-22'],
 ['verifiering',9,'4140–4154','2027-04-23'],
 ['homogena-forsta-ordningen',8,'4201–4218','2027-04-26'],
 ['inhomogena-forsta-ordningen',9,'4219–4234','2027-04-27'],
 ['homogena-andra-ordningen',10,'4401–4431','2027-04-29'],
 ['inhomogena-andra-ordningen',9,'4432–4442','2027-04-30']
];
const screens=[[390,844],[768,900],[1280,800],[1920,1080]];
const root=path.resolve(__dirname,'..'), output=process.env.MA5_DIFF_SCREENSHOTS||path.join(require('node:os').tmpdir(),'ma5-diff-qa');
async function choose(page,id){await page.locator('#jump').selectOption(id);const slide=page.locator('.slide:visible');assert.equal(await slide.getAttribute('id'),id);return slide}
async function inspect(page,slide,label,open,classroom,w){
 const r=await slide.evaluate(s=>{
  const shown=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('details:not([open])')&&!e.closest('[hidden]');
  const rects=[...s.querySelectorAll('math,figure,svg,table,button')].filter(shown);
  const bad=rects.filter(e=>{let b=e.getBoundingClientRect();return b.left < -1 || b.right > window.innerWidth+1});
  const below=rects.filter(e=>e.matches('figure,svg')&&e.getBoundingClientRect().bottom>window.innerHeight+1);
  return {scroll:document.documentElement.scrollWidth>window.innerWidth+1,overflow:bad.map(e=>e.outerHTML.slice(0,120)),below:below.map(e=>e.outerHTML.slice(0,120)),pageOverflow:[...document.querySelectorAll('body *')].filter(shown).filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.left< -1||b.right>innerWidth+1)}).map(e=>({tag:e.tagName,id:e.id,cls:e.getAttribute('class'),right:Math.round(e.getBoundingClientRect().right)})).slice(0,15)};
 });
 assert(!r.scroll,label+': horizontal page overflow '+JSON.stringify(r.pageOverflow));
 assert.deepEqual(r.overflow,[],label+': content outside viewport');
 if(classroom&&w>=1280)assert.deepEqual(r.below,[],label+': figure below classroom viewport');
 for(const a of await slide.locator('details > .answer-body').all())assert.equal(await a.isVisible(),open,label+': answer visibility');
}
const cases={
 family:[['2',/C = 2.*y\(0\) = 2/],['-2',/C = -2.*y\(0\) = -2/]],
 cool:[['0',/37 °C/],['30',/25,05 °C/]],
 hom:[['4',/C = 4.*y\(0\) = 4/],['0',/C = 0.*y\(0\) = 0/]],
 inhom:[['3',/C = 3.*y\(0\) = 3/],['-3',/C = -3.*y\(0\) = -3/]],
 roots:[['1',/Dubbelrot/],['2',/Komplexa/]],
 max:[['0',/y = -3/],['1',/y = -5,57/]],
 second:[['5',/C = 0,05/],['-5',/C = -0,05/]]
};
async function testGraphs(page,ids){
 for(const id of ids){const slide=await choose(page,id);for(const t of await slide.locator('details>summary').all())await t.click();for(const g of await slide.locator('[data-diff-graph]').all()){
  const kind=await g.getAttribute('data-diff-graph'),input=g.locator('input'),out=g.locator('output'),curve=g.locator('.curve'),orig=await input.inputValue(),init=await curve.getAttribute('d');
  assert(init&&init.length>100);assert(cases[kind],kind);
  for(const [v,re] of cases[kind]){await input.fill(v);assert.match((await sourceText(out)).replace(/−/g,'-'),re,kind+' at '+v);assert(!(await curve.getAttribute('d')).includes('NaN'))}
  await g.locator('button').click();assert.equal(await input.inputValue(),orig);assert.equal(await curve.getAttribute('d'),init);
  for(const t of await slide.locator('details[open]>summary').all())await t.click();
  assert.equal(await input.inputValue(),orig);
 }}
}
(async()=>{
 await fs.mkdir(output,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||undefined});
 try{
  const nav=await browser.newPage();await nav.goto(pathToFileURL(path.resolve(root,'../planering/index.html')).href);
  for(const [slug,count,range,date] of lessons){const row=nav.locator('article[data-date="'+date+'"]');const week=row.locator('xpath=ancestor::details[1]');if(await week.getAttribute('open')===null)await week.locator(':scope > summary').click();assert.equal(await row.locator('a').getAttribute('href'),'../kapitel-4/'+slug+'/');assert.match(await row.locator('.tasks').innerText(),new RegExp(range))}
  await nav.goto(pathToFileURL(path.join(root,'index.html')).href);
  assert.deepEqual(await nav.locator('ol li a').evaluateAll(a=>a.map(e=>e.getAttribute('href'))),lessons.map(l=>l[0]+'/'));
  await nav.close();
  for(const [slug,count,range] of lessons)for(const [w,h] of screens){
   const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<800});const errors=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()));
   await page.goto(pathToFileURL(path.join(root,slug,'index.html')).href);
   const ids=await page.locator('#jump option').evaluateAll(a=>a.map(e=>e.value));assert.equal(ids.length,count);
   await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#jump').inputValue(),ids[1]);await page.keyboard.press('ArrowLeft');
   const work=await choose(page,'eget-arbete');assert.equal(await work.locator('.book-range').innerText(),range+' i NOKflex');assert.equal(await work.locator('.task').innerText(),'Gör alla angivna uppgifter på minst 3 av 5 nivåer.');
   const jump=work.locator('[data-diff-jump]').first(),target=await jump.getAttribute('data-diff-jump');if(w===390)await jump.tap();else await jump.click();assert.equal(await page.locator('#jump').inputValue(),target);
   assert.equal(await page.getByText('SOC-55584753',{exact:false}).count(),slug==='inhomogena-andra-ordningen'?1:0);
   for(const classroom of [false,true]){if(classroom)await page.locator('#mode').click();assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),String(classroom));
    for(const id of ids){const slide=await choose(page,id);const label=slug+'-'+w+'-'+(classroom?'classroom':'regular')+'-'+id;await inspect(page,slide,label,false,classroom,w);await page.screenshot({path:path.join(output,label+'-start.png'),fullPage:true});
     for(const t of await slide.locator('details > summary').all())await t.click();
     await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(output,label+'-answer.png'),fullPage:true});await inspect(page,slide,label,true,classroom,w);
    }
   }
   await testGraphs(page,ids);assert.deepEqual(errors,[]);await page.close();console.log(slug+' '+w+'×'+h+' OK');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
