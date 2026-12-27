'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{chromium,webkit}=require('playwright');
const engine=process.env.QA_BROWSER||'chromium',width=Number(process.env.QA_WIDTH||390),height={390:844,768:1024,1280:800,1920:1080}[width],out='fy2-planering-qa/del22e/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const snap=(page,released=false)=>page.locator('.lesson').evaluateAll((es,released)=>{
function restoreChapterOneBaseline(entry,released){
 if(!released)return;
 if(entry.id==='pass-2026-38-2'){
  const note=entry.querySelector('.source-note');
  if(note?.textContent!=='Börja med hinkförsöket. Använd gruppens beräkning från föregående pass. Därefter veckokoll om kast.'){
   throw new Error('Missing reminder to carry out the lab before the weekly check');
  }
  note.remove();
  return;
 }
 if(entry.id==='pass-2026-40-1'||entry.id==='pass-2026-40-2'){
  const second=entry.id==='pass-2026-40-2';
  const title=second?'Pendlar och resonans':'Harmoniska svängningar fortsätter';
  const originalTitle=second?'Stationslaboration: pendlar och resonans':title;
  const href=second?'../kapitel-2/pendlar-och-resonans/':'../kapitel-2/harmoniska-svangningar-fortsattning/';
  const tasks=second?'164–169':'154–163';
  const pages=second?'s. 52–57':'s. 50–57';
  const heading=entry.querySelector('h3'),task=entry.querySelector('.tasks'),anchor=entry.querySelector('.links a'),page=entry.querySelector('.pages');
  if(heading?.textContent!==title||task?.textContent!=='Uppgifter: '+tasks||anchor?.getAttribute('href')!==href||entry.querySelector('.building')||page?.textContent!=='Boksidor: '+pages){
   throw new Error('Unexpected published chapter 2 entry: '+entry.id);
  }
  page.remove();
  const notice=document.createElement('span');notice.className='building';notice.textContent='Webblektion under produktion · lektionsmaterial finns tills vidare i Teams';
  heading.textContent=originalTitle;task.remove();entry.querySelector('.links').replaceWith(notice);
  if(second){
   const pages=document.createElement('p');pages.className='pages';pages.innerHTML='<strong>Boksidor:</strong> 70–74';
   const oldTasks=document.createElement('p');oldTasks.className='tasks';oldTasks.innerHTML='<strong>Uppgifter:</strong> Läxa 218–229';
   heading.after(pages,oldTasks);
  }
  return;
 }
 if(entry.id==='pass-2026-41-1'||entry.id==='pass-2026-41-2'){
  const second=entry.id==='pass-2026-41-2';
  const title=second?'Ljudvågor och stående våg i pipa':'Vågrörelser och stående våg i sträng';
  const href=second?'../kapitel-2/ljudvagor-och-staende-vag-i-pipa/':'../kapitel-2/vagrorelser-och-staende-vag-i-strang/';
  const tasks=second?'215–216 och 219–223':'207–214';
  const pages=second?'s. 78–83':'s. 74–77';
  const originalTasks=second?'Läxa 241–248':'Läxa 230–238; inte 239–240';
  const heading=entry.querySelector('h3'),task=entry.querySelector('.tasks'),anchor=entry.querySelector('.links a'),page=entry.querySelector('.pages');
  if(heading?.textContent!==title||task?.textContent!=='Uppgifter: '+tasks||anchor?.getAttribute('href')!==href||entry.querySelector('.building')||page?.textContent!=='Boksidor: '+pages){
   throw new Error('Unexpected published chapter 2 entry: '+entry.id);
  }
  page.remove();task.lastChild.textContent=' '+originalTasks;
  const notice=document.createElement('span');notice.className='building';notice.textContent='Webblektion under produktion · lektionsmaterial finns tills vidare i Teams';
  entry.querySelector('.links').replaceWith(notice);
  return;
 }
 const checked={
  'pass-2026-35-1':['Cirkulär centralrörelse','Räkning av läxan och cirkulär centralrörelse','../kapitel-1/cirkular-centralrorelse/','101, 103, 106, 108–112 och 114','s. 14–16'],
  'pass-2026-35-2':['Cirkulär centralrörelse fortsätter – Nisse-blad','Cirkulär centralrörelse fortsätter – Nisse-blad','../kapitel-1/fortsatt-cirkular-centralrorelse/','102, 104–105, 107, 109, 113 och 115–117','s. 14–16'],
  'pass-2026-36-1':['Gravitation och Keplers lagar','Gravitation och Keplers lagar','../kapitel-1/gravitation-och-keplers-lagar/','118–125','s. 22'],
  'pass-2026-36-2':['Gravitation och Keplers lagar fortsätter','Gravitation och Keplers lagar fortsätter','../kapitel-1/gravitation-och-keplers-lagar-fortsatter/','121–125','s. 22'],
  'pass-2026-37-1':['Vertikalt och horisontellt kast','Vertikalt och horisontellt kast','../kapitel-1/vertikalt-och-horisontellt-kast/','126, 128, 132, 135 och 137','s. 35–36'],
  'pass-2026-37-2':['Snett kast','Snett kast','../kapitel-1/snett-kast/','127, 129–131, 133–134 och 136','s. 35–36'],
  'pass-2026-38-1':['Gemensam laboration','Gemensam laboration','../kapitel-1/traffa-hinken/','Repetition 126, 127, 129 och 134 a','s. 35–36'],
  'pass-2026-39-1':['Hookes lag','Hookes lag','../kapitel-2/hookes-lag/','138–145','s. 40–41'],
  'pass-2026-39-2':['Harmoniska svängningar – introduktion','Harmoniska svängningar – introduktion','../kapitel-2/harmoniska-svangningar-introduktion/','146–153','s. 50–51'],
 }[entry.id];
 if(!checked)return;
 const [title,originalTitle,href,tasks,pages]=checked;
 const heading=entry.querySelector('h3');
 const links=entry.querySelectorAll('.links');
 if(heading.textContent!==title||links.length!==1||entry.querySelector('.building')||entry.querySelectorAll('a').length!==1){
  throw new Error('Unexpected published chapter 1 entry: '+entry.id);
 }
 const anchor=links[0].firstElementChild;
 if(links[0].childElementCount!==1||anchor?.tagName!=='A'||anchor.getAttribute('href')!==href||anchor.textContent!=='Öppna lektionen'){
  throw new Error('Unexpected published chapter 1 link: '+entry.id);
 }
 const task=entry.querySelector('.tasks'),page=entry.querySelector('.pages');
 if(entry.querySelectorAll('.tasks').length!==1||task.textContent!=='Uppgifter: '+tasks||page?.textContent!=='Boksidor: '+pages){
  throw new Error('Unexpected published chapter 1 assignments: '+entry.id);
 }
 page.remove();
 if(entry.id==='pass-2026-35-1'){
  task.lastChild.textContent=' Läxa 112–122';
 }else if(entry.id==='pass-2026-36-1'){
  task.lastChild.textContent=' Läxa 123–129';
 }else if(entry.id==='pass-2026-39-1'){
  task.lastChild.textContent=' Läxa 201–208';
 }else if(entry.id==='pass-2026-39-2'){
  task.lastChild.textContent=' Läxa 209–217';
 }else if(['pass-2026-36-2','pass-2026-37-2','pass-2026-38-1'].includes(entry.id)){
  task.remove();
 }else if(entry.id==='pass-2026-37-1'){
  task.lastChild.textContent=' Läxa 130–138';
 }else{
  const originalNote=document.createElement('p');
  originalNote.className='source-note';
  originalNote.textContent='Fortsättning med fler uppgifter.';
  task.replaceWith(originalNote);
 }
 const originalNotice=document.createElement('span');
 originalNotice.className='building';
 originalNotice.textContent='Webblektion under produktion · lektionsmaterial finns tills vidare i Teams';
 heading.textContent=originalTitle;
 links[0].replaceWith(originalNotice);
}

return es.map(e=>{const c=e.cloneNode(true);for(const d of c.querySelectorAll('details[open]'))d.removeAttribute('open');for(const n of c.querySelectorAll('[data-del22e-svg-label]'))n.remove();for(const n of c.querySelectorAll('[data-del22e-svg-original]')){const prior=n.getAttribute('data-del22e-prior-aria');if(prior===null)n.removeAttribute('aria-hidden');else n.setAttribute('aria-hidden',prior);n.removeAttribute('data-del22e-svg-original');n.removeAttribute('data-del22e-prior-aria');}for(const m of c.querySelectorAll('math[data-del22e-inline]'))m.replaceWith(document.createTextNode(m.getAttribute('aria-label')));for(const m of c.querySelectorAll('mi[mathvariant=normal]'))if(['sin','cos','tan','arcsin','arctan'].includes(m.textContent))m.removeAttribute('mathvariant');restoreChapterOneBaseline(c,released);return c.outerHTML});
},released);
const check=loc=>loc.evaluate(el=>{
 const errors=[],vis=e=>e.getBoundingClientRect().width>0&&e.getClientRects().length>0;
 const prose=["Platt spole","Lång solenoid","Sett från sidan","Sett uppifrån","ökar","konstant","minskar","centralriktning","mot maximum","Gitter","Skärm","Två punkter i motsvarande","lägen i spaltens halvor.","Hårstrå","Första min","Vägg","CD","Första maximum","Infallande ljus / central reflex","normal","gränsyta","elektron","metall","metall 1","Metall 2","Infallande våg","Vågfronter","Medium 1","Medium 2","Djupare","Grundare","Summa","Samma position och tid"];
 for(const t of el.querySelectorAll('svg text')){const raw=t.textContent.trim();if(prose.includes(raw)||!vis(t))continue;const f=t.nextElementSibling,m=f?.querySelector('math');if(!t.hasAttribute('data-del22e-svg-original')||f?.getAttribute('data-del22e-svg-label')!==raw||!m||!vis(m)){errors.push({type:'SVG label missing',raw});continue;}const r=m.getBoundingClientRect(),v=t.ownerSVGElement.getBoundingClientRect();if(r.left<v.left-2||r.right>v.right+2||r.top<v.top-2||r.bottom>v.bottom+2)errors.push({type:'SVG label overflow',raw,box:[r.left,r.top,r.right,r.bottom],view:[v.left,v.top,v.right,v.bottom]});}
 for(const m of el.querySelectorAll('math')){if(m.namespaceURI!=='http://www.w3.org/1998/Math/MathML')errors.push({type:'namespace',raw:m.textContent});for(const n of m.querySelectorAll('mfrac,msup,msub,mover,mroot,msubsup,munderover'))if(n.children.length!==(['msubsup','munderover'].includes(n.localName)?3:2))errors.push({type:'arity',raw:n.outerHTML});if(!vis(m))continue;const r=m.getBoundingClientRect(),host=m.closest('svg,.assessment-explanation,summary')||el,b=host.getBoundingClientRect();if(r.left<Math.max(b.left,-1)-2||r.right>Math.min(b.right,innerWidth)+2||m.scrollWidth>m.clientWidth+2)errors.push({type:'overflow',raw:m.getAttribute('aria-label')||m.textContent});if(m.hasAttribute('data-del22e-inline')&&getComputedStyle(m).display!=='inline-block')errors.push({type:'inline display',raw:m.getAttribute('aria-label')});}
 return {errors,math:el.querySelectorAll('math').length,scroll:document.documentElement.scrollWidth};
});
(async()=>{await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});const p=await ctx.newPage(),a=await ctx.newPage(),errors=[],reports=[];p.on('pageerror',e=>errors.push(e.message));try{
for(const [page,port] of [[p,8123],[a,8124]]){await page.clock.install({time:new Date('2026-12-02T10:00:00+01:00')});assert.equal((await page.goto('http://127.0.0.1:'+port+'/fy2/planering/')).status(),200);await pause(page);}
const currentIds=await p.locator('.lesson').evaluateAll(es=>es.map(e=>e.id));
const baselineIds=await a.locator('.lesson').evaluateAll(es=>es.map(e=>e.id));
assert.deepEqual(currentIds,baselineIds,'All original 72 entries preserved');
const initialEntries=await snap(p);
assert.equal(await p.locator('.week').count(),40);assert.equal(await p.locator('.lesson').count(),72);assert.equal(await p.locator('.assessment-entry').count(),11);assert.equal(await p.locator('.lesson .building').count(),2);assert.equal(await p.locator('.links a').count(),43);
// Induction revision removes the duplicated ε/U notation sentence (two inline labels); U is used consistently.
assert.equal(await p.locator('math[data-del22e-inline]').count(),228);assert.equal(await p.locator('.review-math math').count(),179);assert.equal(await p.locator('svg').count(),33);
assert.equal(await p.locator('.week.is-current').getAttribute('id'),'v2026-49');assert.match(await p.locator('#next-text').textContent(),/vecka 50/);assert.equal(await p.locator('.assessment-topic[open]').count(),0);
await p.locator('.assessment-entry.is-next a').click();assert.equal(new URL(p.url()).hash,'#pass-2026-50-2');
await p.screenshot({path:out+'/overview.png'});
await p.locator('#toggle-all').click();assert.equal(await p.locator('.week[open]').count(),40);assert.equal(await p.locator('.assessment-topic[open]').count(),0);
await a.locator('#toggle-all').click();assert.equal(await a.locator('.week[open]').count(),40);
const groups=await p.locator('.assessment-topics').evaluateAll(es=>es.map(e=>({id:e.closest('article').id,count:e.querySelectorAll('.assessment-topic').length})));
assert.equal(groups.reduce((n,g)=>n+g.count,0),42);
for(const g of groups)for(let i=0;i<g.count;i++){
const after=p.locator('#'+g.id+' .assessment-topic').nth(i),before=a.locator('#'+g.id+' .assessment-topic').nth(i);
for(const t of [after,before]){assert.equal(await t.getAttribute('open'),null);await t.locator('summary').click();}
await pause(p);await pause(a);
assert.deepEqual(await snap(p),initialEntries,'Assessment details leave lesson entries unchanged '+g.id+' '+i);
assert.equal(await p.locator('#'+g.id+' .assessment-topic[open]').count(),1);
const result=await check(after);reports.push({id:g.id,i,...result});if(result.errors.length||result.scroll>width+2)console.error('FAIL',g.id,i,JSON.stringify(result.errors));
await after.screenshot({path:out+'/'+g.id+'-'+i+'.png',animations:'disabled'});
for(const t of [after,before])await t.locator('summary').click();
}
assert.equal(await p.locator('.assessment-topic[open]').count(),0);assert.equal(await p.locator('.week[open]').count(),40);
await p.locator('#v2027-17 > summary').click();await p.waitForFunction(()=>document.querySelector('#toggle-all').getAttribute('aria-pressed')==='false');
await p.locator('#toggle-all').click();assert.equal(await p.locator('.week[open]').count(),40);await p.locator('#toggle-all').click();assert.equal(await p.locator('.week[open]').count(),0);
await p.goto('http://127.0.0.1:8123/fy2/planering/#pass-2026-45-2');assert(await p.locator('#pass-2026-45-2').isVisible());
const prev=await p.locator('.week').evaluateAll(es=>es.map(e=>e.open));await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert.equal(await p.locator('.week[open]').count(),40);await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));assert.deepEqual(await p.locator('.week').evaluateAll(es=>es.map(e=>e.open)),prev);
await p.evaluate(()=>location.hash='v2027-16');await p.waitForFunction(()=>document.querySelector('#v2027-16').open);await p.goto('http://127.0.0.1:8123/fy2/planering/#%ZZ');
const urls=await p.locator('.links a').evaluateAll(es=>[...new Set(es.map(e=>e.href))]);for(const url of urls)assert.equal((await p.request.get(url)).status(),200,url);
assert.deepEqual(errors,[]);assert.equal(reports.length,42);assert.ok(reports.every(r=>!r.errors.length&&r.scroll<=width+2),'rendered notation and layout gate; inspect results.json');console.log('PASS',engine,width,42,'topics and',urls.length,'local links');
}finally{await fs.writeFile(out+'/results.json',JSON.stringify({engine,width,reports,errors},null,2));await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
