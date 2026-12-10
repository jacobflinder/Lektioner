'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium,webkit}=require('playwright');
const engine=process.env.QA_BROWSER,width=Number(process.env.QA_WIDTH);
const height={390:844,768:1024,1280:800,1920:1080}[width];
assert.ok(height&&['chromium','webkit'].includes(engine));
const paths=['ma5/index.html','ma5/kapitel-4/index.html'];
const norm=s=>s.replace(/\u00ad/g,'').replace(/\s+/g,' ').trim();
const stripStyle=s=>s.replace(/<style>[\s\S]*?<\/style>/,'');
const oldFormula='y′ + ay = 0';
const newFormula="<math aria-label=\"y prim plus a y lika med noll\"><msup><mi>y</mi><mo>′</mo></msup> <mo>+</mo> <mi>a</mi><mi>y</mi> <mo>=</mo> <mn>0</mn></math>";
fs.mkdirSync('ma5-nav-evidence',{recursive:true});
(async()=>{
 const browser=await ({chromium,webkit}[engine]).launch();
 try {
  for(const file of paths){
   const original=fs.readFileSync('/tmp/before/'+file,'utf8'),revised=fs.readFileSync(file,'utf8');
   assert.equal(stripStyle(revised).replace(newFormula,oldFormula).replace('<h1>4 Differential&shy;ekvationer</h1>','<h1>4 Differentialekvationer</h1>').replace('href="kapitel-4/">4 Differential&shy;ekvationer</a>','href="kapitel-4/">4 Differentialekvationer</a>'),stripStyle(original),'Non-presentation content changed: '+file);
   const name=file.replaceAll('/','-');
   const pages=[];
   const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390||width===768});
   try{
    for(const [label,port] of [['before',8124],['after',8123]]){
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',e=>errors.push(e.message));
     const r=await page.goto('http://127.0.0.1:'+port+'/'+file);
     assert.ok(r.ok());
     const metrics=await page.evaluate(()=>{
      const body=document.body;
      const text=body.textContent.replace(/\s+/g,' ').trim();
      const links=[...body.querySelectorAll('a')].map(a=>[a.textContent.replace(/\u00ad/g,'').replace(/\s+/g,' ').trim(),a.getAttribute('href')]);
      const over=[...body.querySelectorAll('h1,h2,a,small,.check-list span')].flatMap(e=>{const range=document.createRange();range.selectNodeContents(e);return [...range.getClientRects()].filter(r=>r.right>innerWidth+1||r.left< -1).map(r=>({text:e.textContent,right:r.right,left:r.left}));});
      return {text,links,width:document.documentElement.scrollWidth,viewport:innerWidth,over};
     });
     await page.screenshot({path:'ma5-nav-evidence/'+name+'-'+label+'.png',fullPage:true});
     assert.equal(errors.length,0);
     if(label==='after'){
      assert.ok(metrics.width<=width,'Horizontal overflow '+JSON.stringify(metrics));
      assert.equal(metrics.over.length,0,'Clipped text '+JSON.stringify(metrics.over));
      if(file.includes('kapitel-4')){
       assert.equal(await page.locator('a math').count(),1);
       assert.equal(await page.locator('a math msup').count(),1);
      }
      const links=page.locator('a');
      for(let i=0;i<await links.count();i++){
       const link=links.nth(i);await link.scrollIntoViewIfNeeded();
       await link.click({trial:true});
       const href=await link.getAttribute('href');
       if(!href||href.startsWith('#'))continue;
       const url=new URL(href,page.url());url.hash='';
       const response=await page.request.get(url.href);
       assert.ok(response.ok(),'Broken link '+href);
      }
     }else if(width===390){assert.ok(metrics.width>width,'Baseline overflow not reproduced '+file);}
     pages.push(metrics);
     await page.close();
    }
    assert.equal(norm(pages[1].text),norm(pages[0].text),'Visible text changed '+file);
    assert.deepEqual(pages[1].links,pages[0].links,'Link text or destinations changed '+file);
    fs.writeFileSync('ma5-nav-evidence/'+name+'.json',JSON.stringify({file,engine,width,before:pages[0],after:pages[1]},null,2));
    console.log('NAV_PASS '+file+' '+engine+' '+width+' '+pages[0].width+' -> '+pages[1].width+'; '+pages[1].links.length+' links');
   }finally{await ctx.close();}
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
