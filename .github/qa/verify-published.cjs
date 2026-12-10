/* Verify deployed GitHub Pages, not a localhost copy.
 * Match bytes against a pinned commit, then load each actual pupil page.
 * This complements, not replaces, the detailed course browser tests. */
'use strict';
const { chromium, webkit } = require('playwright');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const SHA = process.env.EXPECTED_SHA;
assert.match(SHA || '', /^[0-9a-f]{40}$/);
const PREFLIGHT=process.env.QA_PREFLIGHT==='1';
if(PREFLIGHT)assert.equal(process.env.GITHUB_REF,'refs/heads/qa/del22i-slutkontroll','Local preflight must not replace the production gate');
const BASE = new URL(PREFLIGHT?'http://127.0.0.1:8123/':'https://jacobflinder.github.io/Lektioner/');
const OUT = 'published-site-evidence';
fs.mkdirSync(OUT, {recursive:true});
const git = (...args) => execFileSync('git', args, {maxBuffer:64*1024*1024});
const digest = b => createHash('sha256').update(b).digest('hex');
const expected = new Map();
const COURSES=['fy1','fy2','ma4','mato1c','ma5'];
const FINAL=process.env.QA_FINAL==='1';
assert.ok(!(FINAL&&PREFLIGHT),'Local preflight cannot claim final live verification');
const STRICT=FINAL||PREFLIGHT;
const PHASE=process.env.QA_PHASE||'both';
const ENGINE=process.env.QA_BROWSER||'chromium';
const WIDTH=process.env.QA_WIDTH?Number(process.env.QA_WIDTH):0;
const HEIGHTS={390:844,768:1024,1280:800,1920:1080};
assert.ok(['both','static','browser'].includes(PHASE),'Invalid QA_PHASE');
assert.ok(['chromium','webkit'].includes(ENGINE),'Invalid QA_BROWSER');
assert.ok(WIDTH===0||Object.hasOwn(HEIGHTS,WIDTH),'Invalid QA_WIDTH');
const files = git('ls-tree','-r','--name-only','-z',SHA).toString().split('\0').filter(Boolean);
for (const file of files) {
  if (file !== 'index.html' && (!/^(fy1|fy2|ma4|mato1c|ma5|gemensamt)\//.test(file) || !/\.(html|css|js|svg|json|png|jpe?g|webp|gif)$/i.test(file) || file.split('/').includes('qa'))) continue;
  expected.set(file,digest(git('show',SHA+':'+file)));
}
// Chapter descendants may be nested more deeply than one lesson directory.
const navigationHubs=new Set(['ma5/kapitel-2/bevis/index.html','ma5/kapitel-2/talfoljder/index.html']);
const nestedMa5=[
 'ma5/kapitel-2/bevis/direkta/index.html',
 'ma5/kapitel-2/bevis/indirekta/index.html',
 'ma5/kapitel-2/bevis/induktion/index.html',
 'ma5/kapitel-2/bevis/induktion/exempel/index.html',
 ...['aritmetiska','geometriska','inledning','rekursionsformler','tillampningar'].map(p=>'ma5/kapitel-2/talfoljder/'+p+'/index.html')
];
const lessons=[...expected.keys()].filter(p=>(/^(fy1|fy2|ma4|mato1c|ma5)\/kapitel-[0-9]+\/.+\/index\.html$/.test(p)||p==='ma4/kombinera-metoder/index.html')&&!navigationHubs.has(p));
for(const p of nestedMa5)assert.ok(lessons.includes(p),'Missing previously approved nested lesson '+p);
for(const p of navigationHubs)assert.ok(expected.has(p)&&!lessons.includes(p),'Misclassified navigation hub '+p);
const navigationPages=[...expected.keys()].filter(p=>p==='index.html'||(/^(fy1|fy2|ma4|mato1c|ma5)\//.test(p)&&p.endsWith('/index.html')&&!lessons.includes(p)));
assert.ok(lessons.length>0,'No lesson pages discovered');
for(const course of COURSES) assert.ok(lessons.some(p=>p.startsWith(course+'/')),'Missing course '+course);
for(const required of ['gemensamt/fokuslage.js','gemensamt/fokuslage.css','ma4/kombinera-metoder/index.html','fy2/kapitel-2/grundton-overtoner-klang/index.html','fy2/kapitel-5/grupparbete/index.html',...COURSES.flatMap(c=>[c+'/index.html',c+'/planering/index.html'])])assert.ok(expected.has(required),'Missing required file '+required);
const inventory=Object.fromEntries(COURSES.map(c=>[c,lessons.filter(p=>p.startsWith(c+'/'))]));
const lessonSet=new Set(lessons);
const pilots={
 fy1:'fy1/kapitel-2/densitet/index.html',
 fy2:'fy2/kapitel-4/diffraktion/index.html',
 ma4:'ma4/kapitel-1/additions-och-subtraktionsformler/index.html',
 mato1c:'mato1c/kapitel-1/absolutbelopp/index.html',
 ma5:'ma5/kapitel-1/binomialsatsen/index.html'
};
if(PREFLIGHT)for(const path of Object.values(pilots))assert.ok(lessonSet.has(path),'Missing preflight lesson '+path);
const pages=PREFLIGHT?[...COURSES.map(c=>pilots[c]),...nestedMa5,...navigationHubs]:FINAL?[...lessons,...navigationPages]:lessons;
assert.equal(new Set(pages).size,pages.length,'Duplicate browser inventory');
if(FINAL)for(const p of [...lessons,...navigationPages])assert.ok(pages.includes(p),'Missing browser inventory '+p);
fs.writeFileSync(path.join(OUT,'inventory.json'),JSON.stringify({commit:SHA,files:[...expected.keys()],courses:inventory,lessons,navigationPages,pages},null,2));
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const urlFor = (file,tag,canonical=false) => {
  const name=canonical ? file.replace(/index\.html$/,'') : file;
  const url=new URL(name.split('/').map(encodeURIComponent).join('/'),BASE);
  if(tag)url.searchParams.set('published-qa',tag);
  return url.toString();
};
function localPath(url){
  const u=new URL(url);
  if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return null;
  let p=decodeURIComponent(u.pathname.slice(BASE.pathname.length));
  if(!p||p.endsWith('/'))p+='index.html';
  return p;
}
async function pool(items,limit,fn){
  let i=0; await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{while(i<items.length){const item=items[i++];await fn(item);}}));
}
async function verifyStatic(){
  let pending=[...expected.keys()];
  const deadline=Date.now()+10*60*1000;
  let attempt=0, failures=[], wholeInventoryMatched=false;
  do{
    const checkingWholeInventory=pending.length===expected.size;
    attempt++; failures=[];
    await pool(pending,8,async file=>{
      try{
        const r=await fetch(urlFor(file,SHA+'-'+attempt),{cache:'no-store',redirect:'follow',signal:AbortSignal.timeout(20000)});
        if(!r.ok)throw Error('HTTP '+r.status);
        if(localPath(r.url)!==file)throw Error('Unexpected final URL '+r.url);
        const actual=digest(Buffer.from(await r.arrayBuffer()));
        if(actual!==expected.get(file))throw Error('SHA256 differs: expected '+expected.get(file)+' got '+actual);
      }catch(e){failures.push({file,error:String(e.message||e)});}
    });
    console.log('Published byte check attempt '+attempt+': '+(expected.size-failures.length)+'/'+expected.size+' matched');
    pending=failures.map(f=>f.file);
    if(!pending.length){
      if(checkingWholeInventory){wholeInventoryMatched=true;break;}
      // A file that matched in an earlier attempt may have changed during deployment.
      // Require one complete clean sweep, not a union of different revisions over time.
      pending=[...expected.keys()];
      console.log('Retry subset matched; confirming the entire pinned inventory again');
      continue;
    }
    console.log('Still mismatching: '+JSON.stringify(failures.slice(0,12)));
    if(Date.now()<deadline)await sleep(20000);
  }while(Date.now()<deadline||(!failures.length&&!wholeInventoryMatched));
  fs.writeFileSync(path.join(OUT,'static.json'),JSON.stringify({commit:SHA,files:expected.size,lessons:lessons.length,attempt,wholeInventoryMatched,failures},null,2));
  assert.equal(failures.length,0,'Published bytes do not match pinned revision');
  assert.ok(wholeInventoryMatched,'No complete clean inventory sweep for the pinned revision');
}
async function focusSmoke(page){
  const root=page.locator('html'),handle=page.locator('#pf-handle');
  await handle.waitFor({state:'visible',timeout:8000});
  assert.equal(await handle.getAttribute('data-on'),'false','Fresh lesson must start with focus disabled');
  await handle.click();
  const toggle=page.locator('#pf-toggle'),range=page.locator('#pf-range');
  assert.equal(await toggle.getAttribute('aria-pressed'),'false','Fresh focus toggle off');
  assert.equal(await range.inputValue(),'20','Default focus visibility 20%');
  await toggle.click();
  assert.equal(await root.getAttribute('data-pf-enabled'),'true','Focus enabled');
  const factor=()=>root.evaluate(e=>Number(getComputedStyle(e).getPropertyValue('--pf-factor')));
  assert.equal(await factor(),.2,'Actual CSS factor');
  const visibleState=()=>page.evaluate(()=>Array.from(document.querySelectorAll('[data-pf-block]')).filter(e=>{
    if(!e.getClientRects().length||e.closest('[hidden]')||getComputedStyle(e).visibility==='hidden')return false;
    for(let a=e.parentElement;a;a=a.parentElement)if(a.matches('details:not([open])')&&!a.querySelector(':scope > summary')?.contains(e))return false;
    return true;
  }).map(e=>e.getAttribute('data-pf-active')));
  const closed=await page.evaluateHandle(()=>[...document.querySelectorAll('details:not([open])')].filter(e=>!e.closest('#pf-ui')));
  try{
    await page.locator('#pf-none').click();
    let states=await visibleState();
    assert.ok(states.length>0,'No visible focus blocks on the starting view');
    assert.ok(states.every(s=>s==='false'),'Tone down all visible blocks');
    const picker=page.locator('#pf-block-picker'),blockToggle=page.locator('#pf-block-toggle');
    const choices=await picker.locator('option').evaluateAll(es=>es.map(e=>e.value));
    assert.equal(choices.length,states.length,'Picker covers visible blocks without hidden content');
    await picker.selectOption(choices[0]);await blockToggle.click();
    const first=await visibleState();
    assert.equal(first.filter(v=>v==='true').length,1,'One selected block becomes active');
    if(choices.length>1){
      await picker.selectOption(choices[1]);await blockToggle.click();
      const two=await visibleState();
      assert.equal(two.filter(v=>v==='true').length,2,'Second block is independently active');
      assert.ok(first.every((v,i)=>v!=='true'||two[i]==='true'),'First block stays active');
      await picker.selectOption(choices[0]);await blockToggle.click();
      const last=await visibleState();
      assert.equal(last.filter(v=>v==='true').length,1,'First block dims without clearing second');
      assert.ok(last.every((v,i)=>v==='true'?(two[i]==='true'&&first[i]==='false'):true),'Correct second block remains');
    }
    await page.locator('#pf-all').click();
    states=await visibleState();
    assert.ok(states.length>0&&states.every(s=>s==='true'),'Show all visible blocks');
    assert.ok(await page.evaluate(nodes=>nodes.every(e=>e.isConnected&&!e.open),closed),'Show all opened/removed a closed solution');
    for(const n of [5,100]){await range.evaluate((e,value)=>{e.value=String(value);e.dispatchEvent(new Event('input',{bubbles:true}))},n);assert.equal(await factor(),n/100,'Actual adjustable visibility');}
    await page.locator('#pf-default').click();
    assert.equal(await range.inputValue(),'20');assert.equal(await factor(),.2);
    await toggle.click();
    assert.equal(await root.getAttribute('data-pf-enabled'),null,'Focus disabled again');
    await page.locator('#pf-close').click();
  }finally{await closed.dispose();}
}
async function crossCourse(browser,viewport){
  const context=await browser.newContext({viewport,serviceWorkers:'block'}),page=await context.newPage();
  const visits=[];
  try{
    for(const [i,course] of COURSES.entries()){
      const file=PREFLIGHT?pilots[course]:inventory[course][0],r=await page.goto(urlFor(file,SHA,true),{waitUntil:'load',timeout:45000});
      assert.ok(r&&r.ok(),'Cross-course navigation '+course);
      const handle=page.locator('#pf-handle'),range=page.locator('#pf-range');
      await handle.waitFor({state:'visible',timeout:8000});
      await handle.click();
      if(i===0){
        assert.equal(await page.locator('#pf-toggle').getAttribute('aria-pressed'),'false');
        await page.locator('#pf-toggle').click();
        await range.evaluate(e=>{e.value='55';e.dispatchEvent(new Event('input',{bubbles:true}))});
      }
      assert.equal(await page.locator('#pf-toggle').getAttribute('aria-pressed'),'true',course+' preserves enabled focus');
      assert.equal(await range.inputValue(),'55',course+' preserves adjustable visibility');
      assert.equal(await page.locator('html').evaluate(e=>Number(getComputedStyle(e).getPropertyValue('--pf-factor'))),.55);
      visits.push({course,file,enabled:true,visibility:55});
      await page.locator('#pf-close').click();
    }
    await page.locator('#pf-handle').click();await page.locator('#pf-default').click();await page.locator('#pf-toggle').click();await page.locator('#pf-close').click();
    const first=PREFLIGHT?pilots[COURSES[0]]:inventory[COURSES[0]][0],r=await page.goto(urlFor(first,SHA,true),{waitUntil:'load',timeout:45000});
    assert.ok(r&&r.ok());
    await page.locator('#pf-handle').waitFor({state:'visible',timeout:8000});
    assert.equal(await page.locator('#pf-handle').getAttribute('data-on'),'false','Disabled state persists across courses');
    await page.locator('#pf-handle').click();assert.equal(await page.locator('#pf-range').inputValue(),'20','Reset visibility persists across courses');
    fs.writeFileSync(path.join(OUT,'cross-course-'+viewport.width+'.json'),JSON.stringify({commit:SHA,engine:ENGINE,viewport,visits,resetVerified:true},null,2));
  }finally{await context.close();}
}
async function browserCheck(browser,file,viewport){
  const key=file.replace(/\/index\.html$/,'').replaceAll('/','-')+'-'+ENGINE+'-'+viewport.width;
  const context=await browser.newContext({viewport,serviceWorkers:'block'});
  const page=await context.newPage();
  const issues=[],checks=[],resources=new Set();
  page.on('pageerror',e=>issues.push('JS: '+e.message));
  page.on('requestfailed',r=>{if(localPath(r.url())!==null && r.failure()?.errorText!=='net::ERR_ABORTED')issues.push('Request failed: '+r.url()+' '+r.failure()?.errorText)});
  page.on('response',r=>{
    const p=localPath(r.url());if(p===null)return;
    if(r.status()>=400){issues.push('HTTP '+r.status()+' '+p);return;}
    if(!expected.has(p)||r.status()>=300)return;
    resources.add(p);
    checks.push(r.body().then(b=>{if(digest(b)!==expected.get(p))issues.push('Browser received wrong revision: '+p)}).catch(e=>issues.push('Cannot read browser response '+p+': '+e.message)));
  });
  let result={file,viewport,resources:[],issues};
  try{
    const r=await page.goto(urlFor(file,SHA,true),{waitUntil:'load',timeout:45000});
    assert.ok(r && r.ok(),'Page navigation HTTP '+r?.status());
    assert.equal(localPath(page.url()),file,'Unexpected navigation destination');
    await page.locator('body').waitFor({state:'visible'});
    assert.ok((await page.locator('body').innerText()).trim().length>20,'Empty pupil page');
    await page.screenshot({path:path.join(OUT,key+'-start.png'),animations:'disabled',timeout:10000});
    if(STRICT&&lessonSet.has(file)){await focusSmoke(page);result.focus='start off, 20%, independent picker blocks, all/none, 5/100%, reset, hidden details preserved';}
    const layoutStates=[];
    async function layoutState(state){const widths=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth}));layoutStates.push({state,...widths});if(STRICT)assert.ok(widths.scrollWidth<=widths.viewport+4,state+' horizontal document overflow '+JSON.stringify(widths));}
    await layoutState('start');
    const jump=page.locator('select#jump');
    if(lessonSet.has(file)&&await jump.count() && await jump.isVisible()){
      const options=await jump.locator('option').count();
      assert.ok(options>=2,'Lesson navigation not populated');
      const target=await jump.locator('option').last().getAttribute('value');
      await jump.selectOption({index:options-1});
      if(target!==null)assert.equal(await jump.inputValue(),target);
      await layoutState('last');
      await page.screenshot({path:path.join(OUT,key+'-last.png'),animations:'disabled',timeout:10000});
      await jump.selectOption({index:0});
      result.navigation='jump: '+options+' options; last and first opened';
    }else{
      const tabs=page.locator('[role="tab"]:visible');
      if(lessonSet.has(file)&&await tabs.count()>=2){
        await tabs.nth(1).click();
        assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true','Workshop tab selection failed');
        await layoutState('second tab');result.navigation='workshop tab selected';
      }else result.navigation=lessonSet.has(file)?'no standard jump menu or tab set':'course or planning page';
    }
    result.documentWidth=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
    // Course-specific layout assertions remain in the separate detailed QA.
    if(result.documentWidth.scrollWidth>result.documentWidth.viewport+4)result.layoutWarning='Horizontal document overflow: inspect evidence';
    await Promise.all(checks);
    result.layoutStates=layoutStates;
    if(STRICT)assert.ok(!result.layoutWarning,result.layoutWarning);
    assert.ok(resources.has(file),'No verified browser response for pupil page');
    result.resources=[...resources].sort();
  }catch(e){issues.push(String(e.stack||e));}
  finally{await context.close();}
  return result;
}
(async()=>{
  console.log('Verifying public HTTPS site at '+BASE+' against commit '+SHA);
  // Exercise the same static verification during local preflight, without claiming public HTTPS success.
  if(PHASE!=='browser'||PREFLIGHT)await verifyStatic();
  if(PHASE==='static')return;
  const browser=await (ENGINE==='webkit'?webkit:chromium).launch({headless:true});
  const results=[];
  try{
    const viewports=WIDTH?[{width:WIDTH,height:HEIGHTS[WIDTH]}]:[{width:1280,height:800},{width:390,height:844}];
    const cases=pages.flatMap(file=>viewports.map(viewport=>({file,viewport})));
    await pool(cases,4,async({file,viewport})=>{
      const result=await browserCheck(browser,file,viewport);results.push(result);
      console.log((result.issues.length?'FAIL':'PASS')+' '+file+' @ '+viewport.width+' '+(result.navigation||'')+(result.issues.length?' '+JSON.stringify(result.issues):''));
    });
    if(STRICT)for(const viewport of viewports)await crossCourse(browser,viewport);
  }finally{await browser.close();}
  const failed=results.filter(r=>r.issues.length);
  fs.writeFileSync(path.join(OUT,'browser.json'),JSON.stringify({commit:SHA,engine:ENGINE,final:FINAL,preflight:PREFLIGHT,lessons:lessons.length,pages:pages.length,checks:results.length,failed:failed.length,results},null,2));
  assert.equal(failed.length,0,'Published browser verification failures');
  console.log((PREFLIGHT?'LOCAL_PREFLIGHT_PASS ':'PUBLISHED_SITE_PASS ')+JSON.stringify({commit:SHA,files:expected.size,lessons:lessons.length,browserChecks:results.length,layoutWarnings:results.filter(r=>r.layoutWarning).length}));
})().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
