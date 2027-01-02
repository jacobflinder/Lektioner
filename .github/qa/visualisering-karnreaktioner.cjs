'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{execFileSync}=require('node:child_process'),{chromium,webkit}=require('playwright');
const root='fy1/kapitel-9/karnreaktioner/',file=root+'index.html',baseline='a3ef6731bdcd2a10cf4c6455ccfb5c5ea500ad32';
const width=Number(process.env.WIDTH||1280),height={390:844,768:1024,1280:800,1920:1080}[width],engine=process.env.ENGINE||'chromium',dir='jafla-karnreaktioner-qa/visualisering-'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
const old=path=>execFileSync('git',['show',baseline+':'+path],{encoding:'utf8',maxBuffer:10*1024*1024});
const origin='http://127.0.0.1:8123/';
let count=0;const eq=(a,b,msg)=>{assert.equal(a,b,msg);count++},ok=(a,msg)=>{assert.ok(a,msg);count++};
async function shot(p,label,fullPage=true){await p.screenshot({path:dir+'/'+label+'.png',fullPage,animations:'disabled'})}
async function jump(p,i){await p.locator('#jump').selectOption(String(i));await pause(p)}
async function focus(p,action){if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await p.locator('#'+action).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click();await pause(p)}
async function check(p,label){
 const r=await p.evaluate(()=>{
  const s=document.querySelector('.slide.active'),visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden],details:not([open]),.step:not(.open)');
  const bad=[...s.querySelectorAll('math')].filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left< -2||b.right>innerWidth+2||b.width<=0}).map(e=>e.outerHTML.slice(0,200));
  const controls=[...s.querySelectorAll('[data-nuclear-mode]')].filter(visible);
  return {scroll:document.documentElement.scrollWidth,bad,nested:s.querySelectorAll('[data-pf-block] [data-pf-block]').length,dimmed:controls.filter(e=>Number(getComputedStyle(e).opacity)<.99).map(e=>e.outerHTML.slice(0,80))};
 });
 ok(r.scroll<=width+2,label+' page overflow '+r.scroll);eq(r.bad.length,0,label+' MathML offscreen '+r.bad.join(' '));eq(r.nested,0,label+' nested focus');eq(r.dimmed.length,0,label+' interactive controls dimmed');
}
async function focusActive(locator,label){const actual=await locator.evaluate(e=>{const b=e.closest('[data-pf-block]');return b?.getAttribute('data-pf-active')});eq(actual,'true',label)}
async function mass(p,mode,tag){
 const model=p.locator('[data-nuclear-electrons]');ok(await model.isVisible(),'mass explanation available');eq(await model.evaluate(e=>e.open),false,'mass initially closed');
 await model.locator('summary').click();await pause(p);
 const expected={minus:[1,-1,0],plus:[-1,-1,-2],capture:[-1,1,0]};
 for(const [id,v] of Object.entries(expected)){
  await model.locator('[data-nuclear-mode="'+id+'"]').click();await pause(p);
  const a=await model.locator('[data-nuclear-term="table"]').evaluate(g=>({from:Number(g.dataset.from),to:Number(g.dataset.to),x1:Number(g.querySelector('line').getAttribute('x1')),x2:Number(g.querySelector('line').getAttribute('x2'))}));
  const b=await model.locator('[data-nuclear-term="particle"]').evaluate(g=>({from:Number(g.dataset.from),to:Number(g.dataset.to),x1:Number(g.querySelector('line').getAttribute('x1')),x2:Number(g.querySelector('line').getAttribute('x2'))}));
  eq(a.from,0,'neutral atom comparison starts at zero');eq(a.to,v[0],'table correction');eq(b.from,v[0],'second arrow starts after first');eq(b.to,v[2],'combined correction');eq(a.x2-a.x1,v[0]*120,'table arrow actual direction and scale');eq(b.x2-b.x1,v[1]*120,'particle arrow actual direction and scale');eq(a.x2,b.x1,'same scale and endpoint');
  const formula=await model.locator('[data-nuclear-result] math').textContent();eq(await model.locator('[data-nuclear-result]').getAttribute('data-nuclear-correction'),String(v[2]),'displayed coefficient');ok(v[2]===-2?formula.includes('−2me'):!formula.includes('−2me'),'formula follows selected decay');
  eq(await model.locator('[data-nuclear-mode="'+id+'"]').getAttribute('aria-pressed'),'true','selected decay');await check(p,tag+' mass '+id);await shot(p,tag+'-mass-'+id);
 }
 await p.locator('#reset').click();await pause(p);eq(await model.evaluate(e=>e.open),false,'mass reset closes');eq(await model.getAttribute('data-nuclear-selected'),'minus','mass reset choice');
}
async function chain(p,tag){
 const root=p.locator('[data-nuclear-chain]');ok(await root.isVisible(),'number lines visible before solution');
 const layers=root.locator('[data-chain-layer]');eq(await layers.count(),3,'three graphic solution layers');eq(await layers.evaluateAll(es=>es.filter(e=>!e.hasAttribute('hidden')).length),0,'no answer layers visible initially');
 const step=p.locator('#step'),rs=p.locator('#bild-12 .step[data-step]');eq(await rs.count(),3,'all original calculation stages');
 for(let n=1;n<=3;n++){
  await step.click();await pause(p);
  const actual=await layers.evaluateAll(es=>es.map(e=>!e.hasAttribute('hidden')));
  assert.deepEqual(actual,[n>=1,n>=2,n>=3],'visible graphic prefix');count++;
  eq(await rs.evaluateAll(es=>es.filter(e=>e.classList.contains('open')).length),n,'original algebra prefix');
  eq(await root.getAttribute('data-nuclear-step'),String(n),'sync model and algebra');
  const a=layers.nth(n-1);await focusActive(a,'new figure layer at full focus '+n);
  await focusActive(root.locator('[data-chain-base]'),'reference axis fully legible with step '+n);
  await check(p,tag+' chain '+n);await shot(p,tag+'-chain-'+n);
 }
 for(const [name,dx,points] of [['A',-400,9],['Z-alpha',-384,9],['Z-beta',144,7]]){
  const arrow=root.locator('[data-chain-arrow="'+name+'"]'),g=await arrow.evaluate(l=>({dx:Number(l.getAttribute('x2'))-Number(l.getAttribute('x1')),points:l.parentElement.querySelectorAll('circle').length}));
  eq(g.dx,dx,'actual scaled number-line movement '+name);eq(g.points,points,'step endpoints '+name);
 }
 await shot(p,tag+'-chain-viewport',false);await p.locator('#reset').click();await pause(p);eq(await layers.evaluateAll(es=>es.filter(e=>!e.hasAttribute('hidden')).length),0,'graphic reset');eq(await rs.evaluateAll(es=>es.filter(e=>e.classList.contains('open')).length),0,'algebra reset');
 await step.click();await pause(p);eq(await layers.evaluateAll(es=>es.filter(e=>!e.hasAttribute('hidden')).length),1,'can replay');await p.locator('#reset').click();await pause(p);
}
(async()=>{
 const html=await fs.readFile(file,'utf8');
 const figureTag='\n<script defer src="../../../gemensamt/lektionsfigurer-vecka2.js" data-week2-kind="nuclear"></script>';
 eq(html.split(figureTag).length,2,'one additive week-2 nuclear explanation script');
 eq(html.replace(figureTag,'').replace('\n  <script src="visualisering.js"></script>',''),old(file),'exact original HTML plus reviewed visualization and figure additions');
 for(const name of ['karnreaktioner.js','beta-modell.js'])eq(await fs.readFile(root+name,'utf8'),name==='karnreaktioner.js'?require('./fy1-unit-spacing.cjs').expectedSpacing(old(root+name),true):old(root+name),'original content preserved '+name);
 // The separate support panel has an intentionally revised runtime and twelve
 // reviewed completions of truncated explanations on slide 2.
 const panel=await fs.readFile(root+'jafla-panel.html','utf8');
 const bridge=await fs.readFile('jafla/pedagogik/jafla-lesson-bridge.js','utf8');
 const adapter=await fs.readFile('jafla/pedagogik/jafla-local-parent-adapter.js','utf8');
 const launcher=await fs.readFile(root+'jafla.js','utf8');
 ok(launcher.startsWith(bridge+'\n'),'exact shared figure bridge prefix');
 eq(launcher.split(adapter).length,2,'one exact navigation adapter');
 const bootstrapMarker='/* Fy1 1.8 legacy memory: only the selected teaching/repetition routes. */';
 const launcherBootstrap=launcher.slice(launcher.indexOf(bootstrapMarker)).trim();
 const referenceBootstrap=(await fs.readFile('jafla/vecka3/launcher.js','utf8')).split(bootstrapMarker)[1];
 eq(launcher.split(bootstrapMarker).length,2,'one scoped memory bootstrap');
 eq(launcherBootstrap,(bootstrapMarker+referenceBootstrap).trim(),'exact shared Fy1 bootstrap');
 eq(launcher.slice(bridge.length,launcher.indexOf(bootstrapMarker)).replace(adapter,'').trim(),old(root+'jafla.js').trim().replace('14cb3b42','aec82e40'),'preserved original guarded launcher with didactic lesson fingerprint');

 const supportOrder=await fs.readFile('jafla/pedagogik/jafla-support-order.js','utf8');
 const supportBlock='\n/* Jafla support order begin */\n'+supportOrder+'\n/* Jafla support order end */\n';
 ok(panel.split(supportBlock).length===2,'exactly one shared support-order block');
 // The current panel has separately reviewed Jafla 1.5 runtime, concise feedback,
 // and five explicit replacement questions. Pin that exact tested revision.
 const reviewedPanel=execFileSync('git',['show','2926e656ae31c03c19543803a7b3448194426a34:'+root+'jafla-panel.html'],{encoding:'utf8',maxBuffer:10*1024*1024});
 const oldCosine="m(v2,eq,minus,arc,mo('+'),degree(360),mo('≈'),minus,degree(a1),mo('+'),degree(360))",newCosine="m(v2,eq,minus,arc,mo('+'),degree(360))+m(v2,mo('≈'),minus,degree(a1),mo('+'),degree(360))";
 ok(reviewedPanel.split(oldCosine).length===2,'known shared math-line change');
 const oldSupport="  if(!result.hidden&&heading)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!result.hidden){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'instant'});}}));",newSupport="  // Move keyboard focus during the activation, not on a later animation frame.\n  // Delayed focus must never interrupt a learner who has already started typing.\n  if(!result.hidden&&heading){\n   heading.focus({preventScroll:true});\n   requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!result.hidden&&document.activeElement===heading)heading.scrollIntoView({block:'start',behavior:'instant'});}));\n  }";
 ok(reviewedPanel.split(oldSupport).length===2,'known support focus change');
 const oldChoice="b.setAttribute('aria-pressed','true');$('feedback').textContent=opt.feedback;$('feedback').hidden=false";
 const newChoice="b.setAttribute('aria-pressed','true');$('feedback').textContent=opt.feedback;j15React(opt.correct);$('feedback').hidden=false";
 ok(reviewedPanel.split(oldChoice).length===2,'known positive reaction for concept answer');
 const previousPanel=reviewedPanel.replace(oldCosine,newCosine).replace(oldSupport,newSupport).replace(oldChoice,newChoice);
 // Use the PR's reviewed panel snapshot, which includes the approved avatar
 // reactions. The publication sync check separately proves it matches the shared templates.
 const unitReviewedPanel=execFileSync('git',['show','8ac3b5942270c98d9dd04134475ee076ac1983e4:'+root+'jafla-panel.html'],{encoding:'utf8',maxBuffer:10*1024*1024});
 const withoutRuntime=h=>{
  const withoutLocal=h.replace(/\n?\/\* Jafla local CSS begin \*\/[\s\S]*?\/\* Jafla local CSS end \*\/\n?/,'').replace(/\n?\/\* Jafla local guide begin \*\/[\s\S]*?\/\* Jafla local guide end \*\/\n?/,'');
  const poseStart=withoutLocal.indexOf('const poses=['),poseEnd=withoutLocal.indexOf('];',poseStart);
  ok(poseStart>=0&&poseEnd>poseStart&&withoutLocal.indexOf('const poses=[',poseStart+1)<0,'bounded generated avatar assets');
  const withoutPoses=withoutLocal.slice(0,poseStart)+'const poses=[];'+withoutLocal.slice(poseEnd+2);
  const start=withoutPoses.indexOf('/* Jafla 1.5:'),end=withoutPoses.indexOf('function context(',start);
  ok(start>=0&&end>start,'bounded Jafla runtime anchors');
  return withoutPoses.slice(0,start)+withoutPoses.slice(end);
 };
 eq(withoutRuntime(unitReviewedPanel),withoutRuntime(previousPanel),'unit repair changes only shared runtime and UI');
 const stripLocal=h=>h.replace(/\n?\/\* Jafla local CSS begin \*\/[\s\S]*?\/\* Jafla local CSS end \*\/\n?/,'').replace(/\n?\/\* Jafla local guide begin \*\/[\s\S]*?\/\* Jafla local guide end \*\/\n?/,'');
 // The shared nuclear figure correction is checked against pinned sources.
 const figurePath='gemensamt/lektionsfigurer-vecka2.js';
 const previousFigure=execFileSync('git',['show','deb876e4730e5c14195c6fb5ecad05ed1f7464f8:'+figurePath],{encoding:'utf8'});
 const didacticFigure=execFileSync('git',['show','2519e0cb51b7f06d60153fffac6651744d82aa5d:'+figurePath],{encoding:'utf8'});
 eq(await fs.readFile(figurePath,'utf8'),didacticFigure,'pinned didactic figure source');
 eq(unitReviewedPanel.split(previousFigure).length,2,'one exact previous shared figure source');
 const didacticPanel=unitReviewedPanel.replace(previousFigure,didacticFigure);
 // The shared runtime is regenerated separately and checked by sync-jafla15.
 // Preserve the rest of the reviewed panel and its authored question bank.
 eq(withoutRuntime(panel).replace(/\s+<\/style>/,'</style>').replace(/\s+<\/script>/,'</script>'),withoutRuntime(didacticPanel).replace(/\s+<\/style>/,'</style>').replace(/\s+<\/script>/,'</script>'),'preserved reviewed panel outside generated runtime, local guide and intentional shared figure change');

 const bank=h=>JSON.parse(h.match(/const data=(\[[^\n]*\]);/)[1]);
 const before=bank(old(root+'jafla-panel.html')),after=bank(panel);
 const endings={"Vilken partikel ger inte extra elektrisk repulsion mellan nukleoner?":"<p>Både protoner och neutroner deltar i den starka kärnkraften. Neutronen är elektriskt neutral och tillför därför ingen elektrisk repulsion mellan nukleonerna. Svaret är neutronen.</p>","Vilken kraft håller samman nukleoner på mycket kort avstånd?":"<p>På mycket korta avstånd mellan nukleonerna är det den starka kärnkraften som håller samman kärnan. Den elektriska kraften mellan protonerna är däremot repellerande.</p>","Varför kan fler neutroner bidra till bindningen?":"<p>Neutroner deltar i den starka kärnkraften utan att tillföra elektrisk repulsion. Därför kan fler neutroner bidra till bindningen. Det betyder inte att ett godtyckligt stort antal neutroner gör kärnan stabil.</p>","Kan man avgöra stabiliteten enbart från masstalet?":"<p>Nej. Masstalet anger bara det totala antalet protoner och neutroner. Fördelningen mellan dem spelar roll för stabiliteten. Använd kärnkartan för att avgöra om en bestämd nuklid är stabil.</p>"};
 for(const q of before[1].problems.flat()){ok(endings[q.prompt],'known reviewed explanation');q.steps[1].body=endings[q.prompt];}
 // Precisely five reviewed replacements of duplicate questions, all within the original topics.
 const replacements=[[1,0,2],[1,0,3],[1,1,3],[4,1,2],[4,1,3]];
 const expectedBank=bank(reviewedPanel);
 for(const [i,l,j] of replacements){
  assert.notDeepEqual(before[i].problems[l][j],expectedBank[i].problems[l][j]);
  before[i].problems[l][j]=expectedBank[i].problems[l][j];
 }
 assert.deepEqual(after,before,'original bank except twelve explicit completions and five reviewed replacements');
 for(const slide of after)for(const level of slide.problems)eq(new Set(level.map(q=>q.prompt+'\0'+q.figure)).size,level.length,'no repeated variant inside a level');
 await fs.mkdir(dir,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();
 try{
 for(const version of ['before','after'])for(const mode of ['classroom','repetition']){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:width===390,reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  if(version==='before')await p.route('**/'+root+'index.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:old(file)}));
  await p.goto(origin+file);await p.locator('#pf-handle').waitFor();await p.locator('#jafla-launch').waitFor();await pause(p);
  if(mode==='repetition'){await p.locator('#repeatmode').click();await pause(p);ok(await p.locator('body').evaluate(e=>e.classList.contains('repeat')),'repetition mode')}
  const tag=version+'-'+mode;
  eq(await p.locator('#stage .slide').count(),14,'14 original slides');
  const sig=await p.evaluate(()=>{let h=2166136261;for(const c of document.getElementById('lesson-data').textContent){h=Math.imul(h^c.charCodeAt(0),16777619)>>>0}return h.toString(16)});
  eq(sig,'aec82e40','pinned didactic lesson data fingerprint');
  for(let i=0;i<14;i++){
   await jump(p,i);await check(p,tag+' slide '+(i+1));await shot(p,tag+'-slide'+(i+1)+'-closed');
   if(version==='after'&&(i===9||i===11)){
    await focus(p,'pf-toggle');eq(await p.locator('#pf-range').inputValue(),'20','default 20 percent');
    if(i===9)await mass(p,mode,tag);
    else await chain(p,tag);
    await focus(p,'pf-all');eq(await p.locator('.slide.active .step.open').count(),0,'focus all cannot reveal answers');await focus(p,'pf-toggle');
   }
   const rows=p.locator('.slide.active .step[data-step]'),n=await rows.count();
   for(let j=0;j<n;j++){await p.locator('#step').click();await pause(p);eq(await rows.evaluateAll(es=>es.filter(e=>e.classList.contains('open')).length),j+1,'all original algebra steps');await check(p,tag+' slide '+(i+1)+' step '+(j+1));if(j===0||j===n-1)await shot(p,tag+'-slide'+(i+1)+'-step'+(j+1))}
   if(i===3){for(const id of ['minus','plus']){await p.locator('[data-beta="'+id+'"]').click();await pause(p);eq(await p.locator('[data-beta="'+id+'"]').getAttribute('aria-pressed'),'true','existing beta model '+id);await check(p,tag+' beta '+id);await shot(p,tag+'-beta-'+id)}}
   const quiz=p.locator('.slide.active .quiz');if(await quiz.count()){for(const b of await quiz.locator('[data-choice]').all()){await b.click();await pause(p);await check(p,tag+' quiz selection');}if(mode==='classroom'){await quiz.locator('.feedback-toggle').click();await pause(p)}await shot(p,tag+'-slide'+(i+1)+'-quiz')}
   await p.locator('#reset').click();await pause(p);
  }
  assert.deepEqual(errors,[],tag+' runtime errors');count++;await ctx.close();
 }
 }finally{await browser.close()}
 console.log('VISUALISERING PASS '+JSON.stringify({engine,width,height,count,baseline,mode:['classroom','repetition']}));
})().catch(e=>{console.error(e);process.exitCode=1});
