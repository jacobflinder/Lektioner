const { chromium,webkit }=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const lesson='/fy1/kapitel-9/karnreaktioner/';
const panel=fs.readFileSync('.'+lesson+'jafla-panel.html','utf8');
const data=JSON.parse(panel.match(/const data=(.*);\nconst poses=/)[1]);
assert.equal(data.length,14);
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/\s/g,'');
for(const [i,t] of data.entries()){
 if(i===13){assert.equal(t.problems.length,0);continue}
 assert.equal(t.problems.length,3);
 for(const level of t.problems){assert.equal(level.length,4);for(const q of level){assert.equal(q.options.filter(o=>o.correct).length,1);assert.equal(new Set(q.options.map(o=>plain(o.text))).size,3);assert.ok(q.steps.length>=2);assert.ok(q.hint.length>0)}}
}

 // Regression: a final step must be a complete answer, not an appended one-word fragment.
 const stabilityAnswers=new Map([
 ['Hur påverkar två protoner varandra elektriskt?',/Båda protonerna är positivt laddade.*Lika laddningar repellerar varandra\./],
 ['Vilka nukleoner deltar i den starka kärnkraften?',/Både protoner och neutroner deltar i den starka kärnkraften.*inte att nukleonen är elektriskt laddad\./],
 ['Om en neutron läggs till utan att protonantalet ändras, vad händer med den elektriska repulsionen mellan protonerna?',/Neutronen har ingen elektrisk laddning.*neutronen neutraliserar inte protonerna\./],
 ['Vilken partikel ger inte extra elektrisk repulsion mellan nukleoner?',/Neutronen är elektriskt neutral.*Svaret är neutronen\./],
 ['Vilken kraft håller samman nukleoner på mycket kort avstånd?',/starka kärnkraften som håller samman kärnan.*repellerande\./],
 ['Varför kan fler neutroner bidra till bindningen?',/utan att tillföra elektrisk repulsion.*inte att ett godtyckligt stort antal neutroner gör kärnan stabil\./],
 ['Kan man avgöra stabiliteten enbart från masstalet?',/Masstalet anger bara.*Fördelningen mellan dem spelar roll.*stabil\./]
 ]);
 for(const q of data[1].problems.flat()){
   const answer=q.steps.at(-1).body.replace(/<[^>]*>/g,'');
   const expected=stabilityAnswers.get(q.prompt);
   assert.ok(expected,'known stability question');
   assert.match(answer,expected,'complete stability explanation: '+q.prompt);
 }
 for(const t of data)for(const q of t.problems.flat())for(const step of q.steps){
   assert.ok(!/<p>[^<]*[\p{L}\d]<\/p>$/u.test(step.body),'suspected unfinished prose step: '+t.title+' / '+step.title);
 }

(async()=>{
 const engine=process.env.ENGINE==='webkit'?webkit:chromium,width=Number(process.env.WIDTH||1280);
 const browser=await engine.launch({headless:true}),page=await browser.newPage({viewport:{width,height:900}});
 const errors=[],external=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>{if(!r.request().url().startsWith('http://127.0.0.1:8123/')&&!r.request().url().startsWith('data:')){external.push(r.request().url());return r.abort()}return r.continue()});
 await page.goto('http://127.0.0.1:8123'+lesson);
 await page.locator('#jafla-launch').waitFor();
 assert.equal(await page.locator('#stage .slide').count(),14);
 const stageWidth=await page.locator('#stage').evaluate(el=>el.getBoundingClientRect().width);
 assert.equal(await page.locator('#jafla-inline').evaluate(el=>el.previousElementSibling.classList.contains('end-controls')),true);
 const sig=await page.evaluate(()=>{let h=2166136261;for(const c of document.getElementById('lesson-data').textContent){h=Math.imul(h^c.charCodeAt(0),16777619)>>>0}return h.toString(16)});
 assert.equal(sig,'f15f80d4','reviewed lesson data fingerprint'); console.log('SOURCE_FNV',sig);
 const f=page.frameLocator('#jafla-drawer iframe');
 await page.locator('#jafla-launch').click();
 for(let i=0;i<14;i++){
   await page.locator('#jump').selectOption(String(i));
   await f.locator('#context').filter({hasText:'Bild '+(i+1)+' av 14 · '+data[i].title}).waitFor();
   assert.equal(await f.locator('#actions button').count(),i===13?2:8+([0,2,7,10,11].includes(i)?1:0));
   assert.ok(Math.abs(await page.locator('#stage').evaluate(el=>el.getBoundingClientRect().width)-stageWidth)<2);
   assert.equal(await page.locator('#jafla-drawer iframe').getAttribute('sandbox'),'allow-scripts');
   await f.getByRole('button',{name:'Kan du sammanfatta?',exact:true}).click();
   assert.ok((await f.locator('#explain').textContent()).trim().length>20,'summary '+(i+1));
   await f.getByRole('button',{name:'Vad behöver jag kunna?',exact:true}).click();
   if(i===13){assert.equal(await f.locator('#nav button').count(),0);await page.locator('#jafla-drawer').screenshot({path:'jafla-karnreaktioner-qa/slide-14-'+width+'.png'});continue}

   if(i===1){
     // Visit every variant in all three difficulty banks and assert the rendered conclusion.
     for(const mode of ['easier','example','challenge']){
       if(mode==='easier'){
         await f.getByRole('button',{name:'Jag fattar inte',exact:true}).click();
         await f.getByRole('button',{name:'Jag fattar fortfarande inte',exact:true}).click();
         await f.getByRole('button',{name:'Visa ett ännu enklare exempel',exact:true}).click();
       }else{
         await f.locator('#actions').getByRole('button',{name:mode==='example'?'Visa ett enklare exempel':'Utmana mig mer',exact:true}).click();
       }
       for(let v=0;v<4;v++){
         const question=(await f.locator('#explain').textContent()).trim();
         const expected=stabilityAnswers.get(question);
         assert.ok(expected,'known rendered stability question');
         assert.equal(await f.locator('.solution-step').count(),0);
         await f.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
         await f.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
         const conclusion=f.locator('.solution-step').last();
         assert.match(await conclusion.textContent(),expected);
         assert.equal(await f.getByRole('button',{name:'Hela lösningen visas',exact:true}).isDisabled(),true);
         assert.ok(await conclusion.isVisible());
         if(mode==='easier'&&v===0)await page.locator('#jafla-drawer').screenshot({path:'jafla-karnreaktioner-qa/stability-full-answer-'+width+'.png'});
         if(v<3)await f.getByRole('button',{name:'Ny variant',exact:true}).click();
       }
     }
   }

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
       const before=await f.locator('.solution-step').evaluateAll(s=>s.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
       await f.getByRole('button',{name:'Visa nästa steg',exact:true}).click();
       const after=await f.locator('.solution-step').evaluateAll(s=>s.map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.fy1-point').forEach(p=>p.remove());return c.innerHTML}));
       assert.deepEqual(after.slice(0,-1),before);assert.equal(after.length,before.length+1);assert.equal(await f.locator('.solution-step .fy1-point').count(),1);assert.equal(await f.locator('.solution-step').last().locator('.fy1-point').count(),1);if(++n>10)throw Error('step limit');
     }
     assert.ok(n>=2);
     assert.equal(await f.locator('.solution-pair').count(),1);
     assert.equal(await f.locator('#figure').evaluate(el=>el.childElementCount),0,'do not duplicate the original diagram');
     for(const m of await f.locator('#steps math:has(mtable)').all()){
       assert.ok(await m.evaluate(el=>{const box=el.getBoundingClientRect(),table=el.querySelector('mtable').getBoundingClientRect();return table.left>=box.left-2&&table.right<=box.right+2&&el.scrollWidth<=el.clientWidth+2}),'radbruten fysikekvation ryms på bild '+(i+1));
     }
   }
   await page.locator('#jafla-drawer').screenshot({path:'jafla-karnreaktioner-qa/slide-'+(i+1)+'-'+width+'.png'});
 }
 const child=page.frames().find(x=>x.url().endsWith('jafla-panel.html'));
 assert.ok(child);assert.equal(await child.evaluate(()=>{try{void parent.document;return false}catch{return true}}),true);
 assert.equal(await child.evaluate(()=>{try{void localStorage.length;return false}catch{return true}}),true);
 assert.equal(await child.evaluate(async()=>{try{await fetch('http://127.0.0.1:8123/jafla-prohibited-test');return false}catch{return true}}),true);
 await page.locator('.jafla-close').click();assert.equal(await page.locator('#jafla-drawer').isVisible(),false);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await browser.close();console.log('PASS 14 slides, controls, cumulative steps and sandbox',width,process.env.ENGINE);
})().catch(e=>{console.error(e);process.exit(1)});
