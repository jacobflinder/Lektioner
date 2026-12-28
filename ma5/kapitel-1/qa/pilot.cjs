'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const lessons = ["introduktion","ladprincipen","multiplikations-och-additionsprincipen","permutationer","kombinationer","kombinatorik-och-sannolikhetslara","binomialsatsen"];
const ranges = ['Q7ZET1','1101–1113','1114–1128','1129–1143','1144–1155','1156–1165','1183–1194'];
const sizes = [[390,844],[768,1024],[1280,800],[1920,1080]];
const root = 'http://127.0.0.1:8123/ma5/kapitel-1/';
const out = '/tmp/ma5-pilot-qa';
async function jump(page,id) { await page.locator('#jump').selectOption(id); assert.equal(await page.locator('.slide:visible').getAttribute('id'),id); }
async function checkControls(page,lesson) {
  if(lesson==='introduktion') {
    await jump(page,'start'); await page.locator('#start select').selectOption('2'); await page.locator('#start form button').click();
    assert.match(await page.locator('#start .practice-status').textContent(),/stämmer|Tre av sex/i);
  } else if(lesson==='ladprincipen') {
    await jump(page,'princip'); await page.locator('[data-add="0"]').click(); await page.locator('[data-add="1"]').click(); await page.locator('[data-add="0"]').click();
    assert.equal(await page.locator('#tokens-a .ma5-token').count(),2); assert.equal(await page.locator('#tokens-b .ma5-token').count(),1);
    assert(await page.locator('[data-add="0"]').isDisabled()); await page.locator('#box-reset').click(); assert.equal(await page.locator('.ma5-token').count(),0);
  } else if(lesson==='multiplikations-och-additionsprincipen') {
    await jump(page,'addition'); for(const [condition,expected] of [['shirt',16],['spray',12],['both',8],['either',20]]) {
      await page.locator('#condition').selectOption(condition); assert.equal(await page.locator('#clothes .match').count(),expected);
    }
  } else if(lesson==='permutationer') {
    await jump(page,'abc'); await page.locator('#swap').click(); assert.equal(await page.locator('#marked').textContent(),'A B₂ B₁');
  } else if(lesson==='kombinationer') {
    await jump(page,'start'); const before=await page.locator('#cards div').allTextContents(); await page.locator('#rotate').click(); assert.deepEqual(await page.locator('#cards div').allTextContents(),before.slice(1).concat(before[0]));
    await jump(page,'taco'); for(let i=0;i<4;i++)await page.locator('[data-taco]').nth(i).click(); assert.equal(await page.locator('[data-taco][aria-pressed=true]').count(),3);
  } else if(lesson==='kombinatorik-och-sannolikhetslara') {
    await jump(page,'start'); await page.locator('#start summary').click();
    const poker=page.locator('#start .math-steps math');
    assert.equal(await poker.count(),1);
    assert.deepEqual(await poker.locator('mfrac:not([linethickness="0"]) > mrow').allTextContents(),['52!','5!·47!']);
    for(const id of ['trad','strumpor','berakning','stolar','avslut']) {
      await jump(page,id);
      for(let j=0;j<await page.locator('.slide:visible details').count();j++) {
        const summary=page.locator('.slide:visible details:not([open]):visible > summary:visible').first();
        if(!await summary.count())break;
        await summary.click();
      }
      const fractions=page.locator('.slide:visible details math mfrac:not([linethickness="0"])');
      if(id!=='strumpor') assert(await fractions.count()>0,id+' missing proper fractions');
      assert.equal(await page.locator('.slide:visible p.eq').count(),0);
      assert.equal(await page.locator('.slide:visible details math mo').evaluateAll(nodes=>nodes.some(n=>n.textContent==='/')),false);
      const overflow=await page.locator('.slide:visible math:visible').evaluateAll(nodes=>nodes.filter(n=>n.scrollWidth>n.clientWidth+2&&n.clientWidth>0).map(n=>n.textContent));
      assert.deepEqual(overflow,[],id+' math clipped');
    }
    await jump(page,'strumpor'); for(const i of [0,1,6,7]) await page.locator('[data-sock]').nth(i).click();
    assert.match(await page.locator('#sock-status').textContent(),/Exakt två sköna/); await page.locator('#sock-reset').click(); assert.equal(await page.locator('[data-sock][aria-pressed=true]').count(),0);
  } else if(lesson==='binomialsatsen') {
    await jump(page,'pascal'); for(let i=0;i<5;i++) await page.locator('#pascal-next').click();
    assert.deepEqual(await page.locator('#triangle .r').last().locator('.co').allTextContents(),['1','5','10','10','5','1']);
    await page.locator('#pascal-notation').click(); assert.equal(await page.locator('#pascal-notation').getAttribute('aria-pressed'),'true'); assert.deepEqual(await page.locator('#triangle .r').last().locator('.co math').evaluateAll(nodes=>nodes.map(m=>[...m.querySelectorAll('mn')].map(n=>n.textContent))),[['5','0'],['5','1'],['5','2'],['5','3'],['5','4'],['5','5']]);
    await page.locator('#pascal-notation').click(); assert.deepEqual(await page.locator('#triangle .r').last().locator('.co').allTextContents(),['1','5','10','10','5','1']);
    await page.locator('#pascal-reset').click(); assert.equal(await page.locator('#triangle .r').count(),1);
  }
}
(async()=>{ await fs.mkdir(out,{recursive:true}); const browser=await chromium.launch();
try { for(const [width,height] of sizes) {
 const page=await browser.newPage({viewport:{width,height}}); const errors=[];
 page.on('pageerror',err=>errors.push(String(err)));
 for(const [i,lesson] of lessons.entries()) {
  await page.goto(root+lesson+'/',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.slide:visible').count(),1);
  assert.equal(await page.locator('details[open]').count(),0);
  const ids=await page.locator('.slide').evaluateAll(nodes=>nodes.map(x=>x.id));
  assert.equal(new Set(ids).size,ids.length);
  assert(ids.includes('arbete')&&ids.includes('avslut'));
  await jump(page,'arbete');
  assert((await page.locator('#arbete').innerText()).includes(ranges[i]));
  if(i)assert.match(await page.locator('#arbete').innerText(),/minst 3 av 5 nivåer/);
  if(i===5)assert.match(await page.locator('#arbete').textContent(),/1166–1174[\s\S]*Tema Poker/);
  for(const id of ids) {
    await jump(page,id);
    assert.equal(await page.locator('.slide:visible details[open]').count(),0);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
    assert(!overflow,lesson+'/'+id+' horizontal overflow at '+width);
    await page.screenshot({path:out+'/'+lesson+'-'+width+'-'+id+'.png',fullPage:true});
    const answers=page.locator('.slide:visible details');
    for(let j=0;j<await answers.count();j++) {
      // Some explanations appear only after a learner makes a selection.
      const next=page.locator('.slide:visible details:not([open]):visible > summary:visible').first();
      if(!await next.count())break;
      const current=await next.elementHandle(); await next.click(); assert(await current.evaluate(el=>el.parentElement.open)); await current.dispose();
    }
    if(await answers.count()) await page.screenshot({path:out+'/'+lesson+'-'+width+'-'+id+'-answers.png',fullPage:true});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,lesson+'/'+id+' answer overflow at '+width);
  }
  if(['multiplikations-och-additionsprincipen','permutationer','kombinationer','kombinatorik-och-sannolikhetslara','binomialsatsen'].includes(lesson)) {
    assert.equal(await page.locator('p.eq').count(),0,lesson+' plaintext calculation rows');
    assert.equal(await page.locator('math mo').evaluateAll(nodes=>nodes.some(n=>n.textContent==='/')),false,lesson+' slash inside math');
  }
  await checkControls(page,lesson);
  if(width>=1280) {
    await page.reload({waitUntil:'networkidle'});
    await page.locator('#mode').click();
    assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),'true');
    for(const id of ids) {
      await jump(page,id);
      assert.equal(await page.locator('.slide:visible details[open]').count(),0);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,lesson+'/'+id+' classroom overflow at '+width);
      const figures=await page.locator('.slide:visible svg:visible').evaluateAll(nodes=>nodes.map(node=>{const r=node.getBoundingClientRect();return {bottom:r.bottom,top:r.top};}));
      for(const f of figures)assert(f.bottom<=height+2&&f.top>=0,lesson+'/'+id+' classroom figure outside viewport at '+width+': '+JSON.stringify(f));
      await page.screenshot({path:out+'/'+lesson+'-'+width+'-'+id+'-classroom.png',fullPage:true});
      const answers=page.locator('.slide:visible details');
      for(let j=0;j<await answers.count();j++) {
        const next=page.locator('.slide:visible details:not([open]):visible > summary:visible').first();
        if(!await next.count())break;
        await next.click();
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,lesson+'/'+id+' classroom answer overflow at '+width);
      }
      if(await answers.count())await page.screenshot({path:out+'/'+lesson+'-'+width+'-'+id+'-classroom-answers.png',fullPage:true});
    }
    await page.locator('#mode').click();
    assert.equal(await page.locator('#mode').getAttribute('aria-pressed'),'false');
  }
 }
 assert.deepEqual(errors,[]);await page.close();
} } finally {await browser.close();}})().catch(err=>{console.error(err);process.exit(1);});
