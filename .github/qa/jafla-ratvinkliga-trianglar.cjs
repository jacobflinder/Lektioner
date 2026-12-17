const { chromium,webkit }=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const lesson='/mato1c/kapitel-4/ratvinkliga-trianglar/';
const panel=fs.readFileSync('.'+lesson+'jafla-panel.html','utf8');
const data=JSON.parse(panel.match(/const data=(.*);\nconst poses=/)[1]);
assert.equal(data.length,10);
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/\s/g,'');
for(const [i,t] of data.entries()){
 if(i===9){assert.equal(t.problems.length,0);continue}
 assert.equal(t.problems.length,3);
 for(const level of t.problems){assert.equal(level.length,4);for(const q of level){assert.equal(q.options.filter(o=>o.correct).length,1);assert.equal(new Set(q.options.map(o=>plain(o.text))).size,3);assert.ok(q.steps.length>=2);assert.ok(q.hint.length>0)}}
}
(async()=>{
 const engine=process.env.ENGINE==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||1280);
 const browser=await engine.launch({headless:true}),page=await browser.newPage({viewport:{width,height:900}});
 const errors=[],external=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>{if(!r.request().url().startsWith('http://127.0.0.1:8123/')&&!r.request().url().startsWith('data:')){external.push(r.request().url());return r.abort()}return r.continue()});
 await page.goto('http://127.0.0.1:8123'+lesson);
 await page.locator('#jafla-launch').waitFor();
 // The old fixed navigation must remain clickable while the helper is active.
 assert.ok(await page.locator('nav.controls').isVisible());
 assert.equal(await page.locator('main .slide').count(),10);
 const stageWidth=await page.locator('main').evaluate(el=>el.getBoundingClientRect().width);
 assert.equal(await page.locator('#jafla-inline').evaluate(el=>el.previousElementSibling.matches('nav.controls')),true);
 const f=page.frameLocator('#jafla-drawer iframe');
 await page.locator('#jafla-launch').click();
 for(let i=0;i<10;i++){
   await page.locator('#jump').selectOption(String(i));
   await f.locator('#context').filter({hasText:'Bild '+(i+1)+' av 10 · '+data[i].title}).waitFor();
   assert.equal(await f.locator('#actions button').count(),i===9?2:8+([3,4,5,7].includes(i)?1:0));
   assert.ok(Math.abs(await page.locator('main').evaluate(el=>el.getBoundingClientRect().width)-stageWidth)<2);
   assert.equal(await page.locator('#jafla-drawer iframe').getAttribute('sandbox'),'allow-scripts');
   await f.getByRole('button',{name:'Kan du sammanfatta?',exact:true}).click();
   assert.ok((await f.locator('#explain').textContent()).trim().length>20,'summary '+(i+1));
   await f.getByRole('button',{name:'Vad behöver jag kunna?',exact:true}).click();
   if(i===9){assert.equal(await f.locator('#nav button').count(),0);await page.locator('#jafla-drawer').screenshot({path:'jafla-ratvinkliga-trianglar-qa/slide-10-'+width+'.png'});continue}
   await f.getByRole('button',{name:'Jag fattar inte',exact:true}).click();
   await f.getByRole('button',{name:'Jag fattar fortfarande inte',exact:true}).click();
   await f.getByRole('button',{name:'Visa ett ännu enklare exempel',exact:true}).click();
   await f.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
   await f.getByRole('button',{name:'Förklara varför',exact:true}).click();
   // A solved example and a subsequent quiz/self-test must not have identical prompts and figures.
   const questionKey=async()=>[await f.locator('#explain').innerHTML(),await f.locator('#figure').innerHTML()].join('\u0000');
   await f.locator('#actions').getByRole('button',{name:'Visa ett enklare exempel',exact:true}).click();
   const solved=await questionKey();
   await f.locator('#actions').getByRole('button',{name:'Ge mig en uppgift',exact:true}).click();
   const practice=await questionKey();assert.notEqual(practice,solved,'practice repeats solved example '+i);
   await f.locator('#actions').getByRole('button',{name:'Testa om jag förstått',exact:true}).click();
   assert.notEqual(await questionKey(),practice,'self-test repeats practice '+i);
   // Exercise all three answer buttons; feedback must exist regardless of shuffled position.
   for(const b of await f.locator('#choices button').all()){await b.click();assert.ok((await f.locator('#feedback').textContent()).trim().length>0);}
   for(const name of ['Visa ett enklare exempel','Ge mig en uppgift','Testa om jag förstått','Utmana mig mer']){
     await f.locator('#actions').getByRole('button',{name,exact:true}).click();
     if(name!=='Visa ett enklare exempel'){
       assert.equal(await f.locator('#choices button').count(),3);
       await f.locator('#choices button').first().click();await f.locator('#feedback').waitFor();
       await f.getByRole('button',{name:'Ge mig en ledtråd',exact:true}).click();
       await f.getByRole('button',{name:'Ny variant',exact:true}).click();
     }
     let n=0;while(await f.getByRole('button',{name:'Visa nästa steg',exact:true}).count()){
       const before=await f.locator('.solution-step').evaluateAll(s=>s.map(x=>x.innerHTML));
       await f.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
       const after=await f.locator('.solution-step').evaluateAll(s=>s.map(x=>x.innerHTML));
       assert.deepEqual(after.slice(0,-1),before);assert.equal(after.length,before.length+1);if(++n>10)throw Error('step limit');
     }
     assert.ok(n>=2);
     assert.equal(await f.locator('.solution-pair').count(),1);
     assert.equal(await f.locator('#figure').evaluate(el=>el.childElementCount),0,'move, do not duplicate the original diagram');
   }
   await page.locator('#jafla-drawer').screenshot({path:'jafla-ratvinkliga-trianglar-qa/slide-'+(i+1)+'-'+width+'.png'});
 }
 const child=page.frames().find(x=>x.url().endsWith('jafla-panel.html'));
 assert.ok(child);assert.equal(await child.evaluate(()=>{try{void parent.document;return false}catch{return true}}),true);
 assert.equal(await child.evaluate(()=>{try{void localStorage.length;return false}catch{return true}}),true);
 assert.equal(await child.evaluate(async()=>{try{await fetch('http://127.0.0.1:8123/jafla-prohibited-test');return false}catch{return true}}),true);
 await page.locator('.jafla-close').click();assert.equal(await page.locator('#jafla-drawer').isVisible(),false);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await browser.close();console.log('PASS 10 slides, controls, cumulative steps and sandbox',width,process.env.ENGINE);
})().catch(e=>{console.error(e);process.exit(1)});
