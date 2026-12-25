/* VT27 reference lesson: real pupil decisions, mathematical geometry and recovery.
   Run with NODE_PATH pointing to Playwright and a repository HTTP server on 8123. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{chromium,webkit}=require('playwright');
const engine=process.env.ENGINE||'chromium',width=Number(process.env.WIDTH||390),height=width===1920?1080:width===1280?800:width===768?1024:844;
const root='mato1c/kapitel-4/ratvinkliga-trianglar/',dir=(process.env.QA_OUTPUT||'/tmp/ma3c-vt27-evidence')+'/'+engine+'-'+width;
let assertions=0;const ok=(v,m)=>{assert.ok(v,m);assertions++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);assertions++},near=(a,b,t,m)=>ok(Math.abs(a-b)<=t,m+': '+a+' / '+b);
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const jump=async(p,i)=>{await p.locator('#jump').selectOption(String(i));await pause(p)};
async function shot(p,label){await p.screenshot({path:dir+'/'+label+'.png',fullPage:true,animations:'disabled'})}
async function layout(p,label){const r=await p.evaluate(()=>{
 const slide=document.querySelector('.slide.active'),visible=e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
 return {width:document.documentElement.scrollWidth,nested:slide.querySelectorAll('[data-pf-block] [data-pf-block]').length,bad:[...slide.querySelectorAll('math')].filter(visible).filter(e=>{const b=e.getBoundingClientRect();return b.left< -2||b.right>innerWidth+2||e.namespaceURI!=='http://www.w3.org/1998/Math/MathML'}).map(e=>e.textContent)}
 });ok(r.width<=width+2,label+' page overflow');eq(r.bad,[],label+' MathML bounds');eq(r.nested,0,label+' focus grouping')}
async function focus(p,id){await pause(p);if(await p.locator('#pf-panel').isHidden())await p.locator('#pf-handle').click();await pause(p);await p.locator('#'+id).click();await pause(p);if(await p.locator('#pf-panel').isVisible())await p.locator('#pf-close').click()}
async function allSteps(p,id,n,label){
 await pause(p);
 const host=p.locator('#'+id),rows=host.locator('[data-trig-step]');eq(await rows.count(),n,label+' count');
 const original=await rows.allTextContents();
 for(let k=1;k<=n;k++){
  eq(await rows.evaluateAll(es=>es.map(e=>!e.hidden)),Array.from({length:n},(_,i)=>i<k),label+' prefix '+k);
  eq(await rows.allTextContents(),original,label+' immutable chain '+k);
  if(k<n){await host.locator('[data-trig-next]').click();await pause(p)}
 }
 ok(await host.locator('[data-trig-next]').isDisabled(),label+' last step');await layout(p,label);await shot(p,label);
 await host.locator('[data-trig-reset]').click();eq(await rows.evaluateAll(es=>es.filter(e=>!e.hidden).length),1,label+' reset');
 for(let k=1;k<n;k++)await host.locator('[data-trig-next]').click();
}
(async()=>{
 await fs.mkdir(dir,{recursive:true});
 const browser=await ({chromium,webkit}[engine]).launch();
 try{
 for(const mode of ['repetition','classroom']){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<=390,reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[],failed=[],outside=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)failed.push(r.status()+' '+r.url())});
 p.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1:8123\/|data:)/.test(r.url()))outside.push(r.url())});
 await p.goto('http://127.0.0.1:8123/'+root+'index.html?larare=1');await p.locator('#jafla-launch').waitFor();await p.locator('#pf-handle').waitFor();
 ok(await p.locator('html').getAttribute('data-pf-enabled')!=='true','focus off initially');
 if(mode==='classroom')await p.locator('#mode').click();
 await p.locator('#teacher-toggle').click();ok(await p.locator('.teacher').isVisible(),'teacher notes open');await p.locator('#teacher-toggle').click();
 for(let i=0;i<10;i++){await jump(p,i);await layout(p,mode+' closed '+i);await shot(p,mode+'-'+(i+1)+'-closed')}
 await jump(p,0);eq(await p.locator('#trig-scale-k').isVisible(),false,'no scale-answer control before attempt');
 await p.locator('[data-start-recall] summary').click();
 for(const k of [1,1.5,2,2.5,3]){
  await p.locator('#trig-scale-k').evaluate((e,k)=>{e.value=k;e.dispatchEvent(new Event('input',{bubbles:true}))},k);await pause(p);
  const actual=await p.locator('[data-trig-triangle="scaled"]').evaluate(g=>({d:g.querySelector('path').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number),values:[...g.querySelectorAll('[data-trig-length] mn')].map(e=>Number(e.textContent.replace(',','.')))}));
  near(actual.d[2]-actual.d[0],72*k,1e-8,'scale horizontal');near(actual.d[1]-actual.d[5],54*k,1e-8,'scale vertical');eq(actual.values,[4*k,3*k,5*k],'all lengths same scale');
  const fractions=await p.locator('[data-trig-scale-result] mfrac').allTextContents();ok(fractions[1].includes(String(k).replace('.',',')),'factor appears in MathML');
  if(k===1||k===3)await shot(p,mode+'-scale-'+k);
 }
 await p.locator('[data-trig-scale-reset]').click();eq(await p.locator('#trig-scale-k').inputValue(),'2','scale reset');
 await jump(p,1);
 for(const v of ['A','B']){
  await p.locator('[data-trig-angle="'+v+'"]').click();
  ok(!/motstående|närliggande/.test(await p.locator('[data-trig-role-layer]').textContent()),'names not revealed '+v);
  await p.locator('#role-c').selectOption('a');await p.getByRole('button',{name:'Kontrollera sidnamnen'}).click();ok((await p.locator('[data-role-attempt] [role=status]').textContent()).includes('90°'),'hypotenuse error explains location');
  for(const [sel,val] of [['c','c'],['a',v==='A'?'a':'b'],['b',v==='A'?'b':'a']])await p.locator('#role-'+sel).selectOption(val);
  await p.getByRole('button',{name:'Kontrollera sidnamnen'}).click();ok((await p.locator('[data-role-attempt] [role=status]').textContent()).startsWith('Rätt'),'correct roles '+v);const free=await p.locator('[data-role-hypotenuse]').evaluate(e=>{const b=e.getBBox();return b.y+b.height+4<268-225/350*(b.x+b.width-88)});ok(free,'hypotenuse name clears the side');await shot(p,mode+'-roles-'+v);await layout(p,'roles '+v);
  await p.getByRole('button',{name:'Försök igen',exact:true}).click();eq(await p.locator('#role-c').inputValue(),'','retry clears attempt');
 }
 await jump(p,2);await p.locator('[data-reveal="rat-definitions"]').click();await allSteps(p,'rat-definitions',3,mode+'-definitions');
 for(const [i,f] of ['sin','cos','tan'].entries()){
  await p.locator('[data-trig-function="'+f+'"]').click();const expected=[['a','c'],['b','c'],['a','b']][i];eq(await p.locator('.slide.active [data-ratio-side]').evaluateAll(es=>es.map(e=>e.dataset.ratioSide)),expected,'definition side linkage '+f);await shot(p,mode+'-definition-'+f);
 }
 for(const id of ['rat-likformighet','rat-tangens']){await p.locator('#'+id+' > summary').click();await allSteps(p,id,3,mode+'-'+id)}
 const outline=await p.locator('.slide.active [data-right-triangle] svg > path').first().getAttribute('d');
 await p.locator('#rat-komplement > summary').click();await p.locator('[data-complement-swap]').click();eq(await p.locator('[data-complement-angle]').count(),1,'complement angle drawn');eq(await p.locator('.slide.active [data-right-triangle] svg > path').first().getAttribute('d'),outline,'same triangle for complement');await shot(p,mode+'-complement');await p.locator('#rat-komplement > summary').click();await pause(p);eq(await p.locator('[data-complement-angle]').count(),0,'complement reset');
 for(const [i,id,n,correct] of [[3,'answer-tan',5,'tan'],[4,'answer-cos',5,'cos'],[5,'answer-hyp',6,'sin'],[7,'answer-arc',3,'cos']]){
  await jump(p,i);const slide=p.locator('.slide.active');eq(await p.locator('#'+id).isVisible(),false,'solution closed before choice');
  for(const f of ['sin','cos','tan']){await slide.locator('[data-choose-function="'+f+'"]').click();const text=await slide.locator('[role=status]').textContent();ok(f===correct?text.startsWith('Rätt'):text.includes('annan sidkombination'),'meaningful choice feedback '+f)}
  await focus(p,'pf-toggle');await focus(p,'pf-all');eq(await p.locator('#'+id).isVisible(),false,'focus all cannot reveal answer');
  await slide.locator('[data-reveal="'+id+'"]').click();await allSteps(p,id,n,mode+'-'+id);await focus(p,'pf-toggle');
 }
 await jump(p,6);
 for(const deg of [10,42,80])for(const f of ['sin','cos','tan']){
  await p.locator('#trig-arc-angle').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},deg);await p.locator('#trig-arc-function').selectOption(f);
  const xy=await p.locator('.slide.active [data-right-triangle] svg > path').first().getAttribute('d');const v=xy.match(/-?\d+(?:\.\d+)?/g).map(Number),a=v[3]-v[5],b=v[2]-v[0];
  near(Math.atan2(a,b)*180/Math.PI,deg,1e-8,'arcus geometry angle');near(Math.hypot(a,b),230,1e-8,'fixed hypotenuse');
  const expected=f==='sin'?a/230:f==='cos'?b/230:a/b;const display=await p.locator('[data-arc-readout] mn').last().textContent();near(Number(display.replace(',','.')),expected,.00051,'forward ratio '+f);
  await p.locator('[data-arc-direction]').click();ok((await p.locator('[data-arc-readout]').textContent()).includes('arc'+f),'matching inverse');ok((await p.locator('[data-arc-readout]').textContent()).includes(deg+'°'),'inverse angle');await layout(p,'arcus '+deg+' '+f);
  const clipped=await p.locator('.slide.active [data-right-triangle] foreignObject').evaluateAll(es=>es.filter(e=>{const b=e.getBoundingClientRect(),m=e.querySelector('math').getBoundingClientRect();return m.left<b.left-1||m.right>b.right+1||m.top<b.top-1||m.bottom>b.bottom+1}).length);eq(clipped,0,'arcus labels fit their own boxes');
  if(f==='sin')await shot(p,mode+'-arcus-'+deg);await p.locator('[data-arc-direction]').click();
 }
 await p.locator('[data-arc-reset]').click();eq(await p.locator('#trig-arc-angle').inputValue(),'42','arcus reset angle');eq(await p.locator('#trig-arc-function').inputValue(),'sin','arcus reset function');
 await jump(p,8);const outlines=await p.locator('.slide.active .triangle-outline').evaluateAll(es=>es.map(e=>e.getAttribute('d')));
 for(const view of ['large','small','difference','whole']){await p.locator('[data-two-view="'+view+'"]').click();eq(await p.locator('.slide.active .triangle-outline').evaluateAll(es=>es.map(e=>e.getAttribute('d'))),outlines,'no vertex moves '+view);await shot(p,mode+'-two-'+view)}
 await p.locator('[data-reveal="answer-two"]').click();await allSteps(p,'answer-two',12,mode+'-BCD-full');
 const angleC=(Math.atan2(13,6)-Math.atan2(8,6))*180/Math.PI,angleB=Math.atan2(6,13)*180/Math.PI,angleD=180-angleB-angleC;
 near(angleC,12.094757,.000001,'independent BCD at C');near(angleB,24.775141,.000001,'independent BCD at B');near(angleD,143.130102,.000001,'independent BCD at D');
 await jump(p,9);await p.locator('#rat-work-summary > summary').click();await p.locator('#rat-exit > summary').click();eq(await p.locator('#rat-exit-answer').getAttribute('open'),null,'exit answers stay closed');await p.locator('#rat-exit-answer > summary').click();await layout(p,'exit open');await shot(p,mode+'-exit');
 // All reviewed pupil questions, incremental search, keyboard recovery and same-slide concept help.
 await jump(p,3);await p.locator('#jafla-launch').click();const frame=p.frameLocator('#jafla-drawer iframe'),input=frame.locator('#jafla-free-question');await input.waitFor();
 await input.fill('k');await frame.getByRole('option').first().waitFor();ok(await frame.getByRole('option').count()<=5,'first-letter suggestions bounded');
 await input.fill('');eq(await frame.getByRole('option').count(),0,'clear removes stale suggestions');
 const data=JSON.parse((await fs.readFile(root+'jafla-panel.html','utf8')).match(/const data=(.*);\nconst poses=/)[1]);
 for(const c of data.flatMap(t=>t.concepts||[])){
  await input.fill(c.term);await frame.getByRole('option').first().waitFor();await input.press('ArrowDown');await input.press('Enter');
  const response=frame.locator('.jafla-query-results');await response.locator('strong').filter({hasText:c.term}).waitFor();eq(await p.locator('#jump').inputValue(),'3','concept help does not navigate');
  ok((await response.textContent()).includes(c.question),'own check question '+c.term);ok(await response.locator('svg').count()>0,'concept figure '+c.term);await shot(p,mode+'-jafla-'+c.slide+'-'+c.term.replace(/[^a-zA-Z]/g,''));
 }
 for(const c of data.flatMap(t=>t.concepts||[]))for(const alias of c.aliases.filter(a=>/^(vad |varför |hur )/i.test(a))){
  await input.fill(alias+'?');await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();
  const response=frame.locator('.jafla-query-results');await response.locator('strong').filter({hasText:c.term}).waitFor();ok((await response.textContent()).includes(c.question),'whole question '+alias);
 }
 await input.fill('xyzutanträff');await frame.getByRole('button',{name:'Hitta förklaring',exact:true}).click();ok((await frame.locator('.jafla-query-results').textContent()).includes('ingen tillräckligt säker'),'unknown question reports limitation');
 await frame.getByRole('button',{name:'Jag fattar inte',exact:true}).click();await frame.locator('#jafla-source-figures img').first().waitFor();ok((await frame.locator('#explain').textContent()).includes('9,0'),'support uses current task values');
 await frame.getByRole('button',{name:'Förklara varför',exact:true}).click();ok(await frame.locator('#explain math').count()>=3,'separate algebra explanation');
 await p.locator('.jafla-close').click();await jump(p,9);await p.locator('#jafla-launch').click();await frame.locator('#context').filter({hasText:'Bild 10'}).waitFor();eq(await frame.locator('#actions button').count(),2,'protected exit only summary/prerequisites');await p.locator('.jafla-close').click();
 eq(errors,[],'no JavaScript errors');eq(failed,[],'no broken resources');eq(outside,[],'no external requests');
 await ctx.close();
 }
 const intact=await fs.readFile(root+'index.html','utf8'),visual=await fs.readFile(root+'visualisering.js','utf8');
 for(const source of ['index.html','visualisering.js']){
  const ctx=await browser.newContext({viewport:{width,height}}),p=await ctx.newPage();
  await p.route('**/'+root+source,r=>r.fulfill({contentType:source.endsWith('.html')?'text/html':'application/javascript',body:(source.endsWith('.html')?intact:visual)+'\n<!-- integrity-test -->'.replace('<!-- integrity-test -->',source.endsWith('.html')?'<!-- integrity-test -->':'/* integrity-test */')}));
  await p.goto('http://127.0.0.1:8123/'+root+'index.html');await p.waitForLoadState('networkidle');eq(await p.locator('#jafla-launch').count(),0,'source integrity denies changed '+source);await ctx.close();
 }
 }finally{await browser.close()}
 await fs.writeFile(dir+'/result.json',JSON.stringify({status:'PASS',engine,width,height,assertions,modes:['repetition','classroom']},null,2));
 console.log('VT27 PASS',JSON.stringify({engine,width,height,assertions}));
})().catch(e=>{console.error(e);process.exit(1)});
