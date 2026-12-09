'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),{chromium,webkit}=require('playwright');
const width=Number(process.env.QA_WIDTH||390),engine=process.env.QA_BROWSER||'chromium',height={390:844,768:1024,1280:800,1920:1080}[width],out='ma4-planering-qa/del22b/'+engine+'-'+width;
const pause=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const snap=loc=>loc.evaluate(el=>{
  const sem=n=>{if(n.nodeType===3)return n.nodeValue;if(n.nodeType!==1)return '';if(n.hasAttribute('data-del22b-svg-label'))return '';if(n.hasAttribute('data-del22b-inline')||n.hasAttribute('data-del22b-token'))return n.getAttribute('aria-label');return [...n.childNodes].map(sem).join('')};
  const normalize=s=>s.replace(/\s+/g,' ').trim();
  const geometry=[...el.querySelectorAll('svg path,svg line,svg rect,svg circle,svg polygon,svg polyline,svg text')].map(e=>[e.localName,e.localName==='text'?e.textContent:'',...['d','x','y','x1','x2','y1','y2','cx','cy','r','points','width','height','fill','stroke'].map(k=>e.getAttribute(k))]);
  return {text:normalize(sem(el)),links:[...el.querySelectorAll('a[href]')].map(e=>[e.getAttribute('href'),normalize(sem(e))]),geometry,details:[...el.querySelectorAll('details')].map(e=>[e.getAttribute('name'),e.open]),tables:[...el.querySelectorAll('table')].map(t=>[...t.rows].map(r=>[...r.cells].map(c=>[c.colSpan,c.rowSpan,normalize(sem(c))])))};
});
const validate=loc=>loc.evaluate(el=>{
  const up={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','x':'ˣ','y':'ʸ','n':'ⁿ','′':'′','″':'″'},sub={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  const read=n=>{if(n.nodeType===3)return n.nodeValue;let c=[...n.children];switch(n.localName){case 'mfrac':return read(c[0])+'/'+read(c[1]);case 'msup':return read(c[0])+[...read(c[1])].map(x=>up[x]||x).join('');case 'msub':return read(c[0])+[...read(c[1])].map(x=>sub[x]||x).join('');case 'mover':return read(c[0])+'\u0304';case 'mspace':return ' ';case 'mi':case 'mn':case 'mo':case 'mtext':return n.textContent;default:return c.map(read).join('')}};
  const norm=s=>s.replace(/\s+/g,'');
  const vis=e=>e.getClientRects().length&&e.getBoundingClientRect().width>0&&!e.closest('[hidden]')&&[...e.closest('details')?[e.closest('details')]:[]].every(d=>d.open||d.querySelector(':scope > summary')?.contains(e));
  const math=[...el.querySelectorAll('math')],newMath=math.filter(m=>m.hasAttribute('data-del22b-inline'));
  const errors=[];
  for(const t of el.querySelectorAll('svg text')){if(!t.getBoundingClientRect().width)continue;const raw=t.textContent.trim();if(["vägg","Område","Tvärsnitt","Skiva (samma radie)","skalad","Samma höjd"].includes(raw))continue;const f=t.nextElementSibling;if(!t.hasAttribute('data-del22b-svg-original')||f?.getAttribute('data-del22b-svg-label')!==raw||!f.querySelector('math')?.getBoundingClientRect().width)errors.push({type:'SVG label not rendered',raw});else{const b=f.querySelector('math').getBoundingClientRect(),v=t.ownerSVGElement.getBoundingClientRect();if(b.left<v.left-2||b.right>v.right+2||b.top<v.top-2||b.bottom>v.bottom+2)errors.push({type:'SVG label overflow',raw,box:[b.left,b.top,b.right,b.bottom],view:[v.left,v.top,v.right,v.bottom]});}}
  for(const m of newMath){if(vis(m)&&getComputedStyle(m).display!=='inline-block')errors.push({type:'inline display',src:m.getAttribute('aria-label'),display:getComputedStyle(m).display});}
  for(const p of el.querySelectorAll('p')){if(!p.textContent.startsWith('Vid rotation kring '))continue;const m=p.querySelector('math[data-del22b-inline]');if(!m||!vis(m))continue;const r=document.createRange();r.setStart(p.firstChild,0);r.setEnd(p.firstChild,p.firstChild.length);const b=r.getBoundingClientRect(),a=m.getBoundingClientRect();if(a.top>=b.bottom||a.bottom<=b.top)errors.push({type:'inline formula moved to its own line',src:m.getAttribute('aria-label')});}
  for(const m of newMath){const src=m.getAttribute('aria-label');try{if(norm(read(m))!==norm(src))errors.push({type:'semantics',src,actual:read(m)});}catch(e){errors.push({type:'semantics error',src,err:String(e)})}}
  for(const m of math){if(m.namespaceURI!=='http://www.w3.org/1998/Math/MathML')errors.push({type:'namespace',text:m.textContent});for(const n of m.querySelectorAll('mfrac,msup,msub,mover,mroot,msubsup,munderover'))if(n.children.length!==(['msubsup','munderover'].includes(n.localName)?3:2))errors.push({type:'arity',text:n.outerHTML});if(!vis(m))continue;const panel=m.closest('.repetition-math,summary,.combo-preview,.combo-area')||el;const b=m.getBoundingClientRect(),p=panel.getBoundingClientRect();if(b.left<Math.max(p.left,-1)-2||b.right>Math.min(p.right,innerWidth)+2)errors.push({type:'overflow',text:m.getAttribute('aria-label')||m.textContent,b:[b.left,b.right],p:[p.left,p.right]});}
  const raw=[...el.querySelectorAll('p,summary,th,td,figcaption,svg text')].flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue.trim()).filter(t=>/[\u00b2\u00b3\u2070-\u209fˣʸⁿ√π∆Δθφαβγ°½¼¾∫≤≥≠∞′″]|[a-z]\s*=\s*[\da-z(]/i.test(t)));
  return {errors,newMath:newMath.length,math:math.length,raw,scroll:document.documentElement.scrollWidth};
});
(async()=>{await fs.mkdir(out,{recursive:true});const browser=await ({chromium,webkit}[engine]).launch();const ctx=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});const p=await ctx.newPage(),a=await ctx.newPage();p.setDefaultTimeout(10000);a.setDefaultTimeout(10000);const pageErrors=[];p.on('pageerror',e=>pageErrors.push(e.message));const reports=[];
try{
 for(const [page,port] of [[p,8123],[a,8124]]){const r=await page.goto('http://127.0.0.1:'+port+'/ma4/planering/');assert.equal(r.status(),200);await pause(page);}
 assert.equal(await p.locator('[data-del22b-inline]').count(),334);
 assert.deepEqual(await snap(p.locator('main')),await snap(a.locator('main')),'whole schedule exact semantic content');
 const groups=await p.locator('[data-repetition]').evaluateAll(es=>es.map(e=>({key:e.dataset.repetition,topics:[...e.querySelectorAll(':scope > .repetition-topic')].map(t=>t.dataset.topic)})));
 assert.equal(groups.reduce((n,g)=>n+g.topics.length,0),77);
 for(const g of groups)for(const id of g.topics){
  const key='source-'+g.key+'-'+id,sel='[data-repetition="'+g.key+'"] > .repetition-topic[data-topic="'+id+'"]';
  const after=p.locator(sel),before=a.locator(sel);
  for(const t of [after,before]){assert.equal(await t.getAttribute('open'),null,key+' default closed');await t.locator(':scope > summary').click();}
  await pause(p);await pause(a);
  const x=await validate(after);assert.deepEqual(await snap(after),await snap(before),key+' before/after');
  reports.push({key,...x});if(x.errors.length||x.scroll>width+2)console.error('FAIL',key,JSON.stringify(x.errors));
  await after.screenshot({path:out+'/'+key+'.png',animations:'disabled'});
  for(const t of [after,before])await t.locator(':scope > summary').click();
 }
 for(const page of [p,a])await page.locator('[data-np-view="combined"]').click();
 const combos=await p.locator('.combo-area').evaluateAll(es=>es.map(e=>e.id));assert.equal(combos.length,8);
 for(const id of combos){
  const after=p.locator('#'+id),before=a.locator('#'+id);
  for(const t of [after,before])await t.locator(':scope > summary').click();
  await pause(p);await pause(a);const x=await validate(after);assert.deepEqual(await snap(after),await snap(before),id+' combined before/after');reports.push({key:id,...x});
  await after.screenshot({path:out+'/'+id+'.png',animations:'disabled'});
  for(const t of [after,before])await t.locator(':scope > summary').click();
 }
 for(const page of [p,a])await page.locator('[data-np-view="overview"]').click();
 for(const g of groups){
  const sel='.np-area[data-np-source="'+g.key+'"]',after=p.locator(sel),before=a.locator(sel);
  for(const t of [after,before])await t.locator(':scope > summary').click();
  await p.waitForFunction(({sel,n})=>document.querySelector(sel+' .np-topics').children.length===n,{sel,n:g.topics.length});
  await a.waitForFunction(({sel,n})=>document.querySelector(sel+' .np-topics').children.length===n,{sel,n:g.topics.length});
  for(const id of g.topics){
   const q='.np-topics > .repetition-topic[data-topic="'+id+'"]',nt=after.locator(q),ot=before.locator(q);
   for(const t of [nt,ot])await t.locator(':scope > summary').click();
   await pause(p);await pause(a);const x=await validate(nt);assert.deepEqual(await snap(nt),await snap(ot),'NP copy '+g.key+' '+id);reports.push({key:'np-'+g.key+'-'+id,...x});
   for(const t of [nt,ot])await t.locator(':scope > summary').click();
  }
  for(const t of [after,before])await t.locator(':scope > summary').click();
 }
 assert.deepEqual(pageErrors,[]);
 assert.equal(reports.length,162);
 assert.ok(reports.every(r=>!r.errors.length&&r.scroll<=width+2),'rendered notation and layout gate; inspect results.json');
 console.log('PASS',reports.length,'source/combined/NP states');
}finally{await fs.writeFile(out+'/results.json',JSON.stringify({width,engine,reports,pageErrors},null,2));await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
