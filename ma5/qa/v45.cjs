const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const origin = process.env.MA5_ORIGIN || 'http://127.0.0.1:8175';
const chapter = origin+'/ma5/kapitel-1/';
const probability = 'kombinatorik-och-sannolikhetslara';
const assertCount = async (p,selector,count) => assert.equal(await p.locator(selector).count(),count,selector);

async function test(engine) {
  const b = await engine.launch();
  try {
    const page = await b.newPage();
    const errors = [];
    page.on('pageerror',err=>errors.push(err.message));
    page.setDefaultTimeout(5000);
    const open = async (name,id) => {
      await page.goto(chapter+name+'/#'+id);
      await page.locator('#'+id).waitFor({state:'visible'});
    };
    const choose = async (id,indices) => {
      const row = page.locator('#'+id+' [data-val]').first();
      for (const index of indices) await row.locator('[data-valj]').nth(index).click();
      return row.locator('output').innerText();
    };
    for (const [width,height] of [[390,844],[1366,768]]) {
      await page.setViewportSize({width,height});
      for (const [name,id] of [['permutationer','abc'],['kombinationer','falltabell'],[probability,'trad'],['binomialsatsen','tvasatt']]) {
        await open(name,id);
        await page.locator('button[id^="j15-open"]').first().click();
        const panel = page.frameLocator('[id^=j15-dialog] > iframe').first();
        await panel.locator('#context').waitFor();
        console.log(engine.name(),width,name,await panel.locator('#context').textContent());
        await page.reload();
        await page.click('#mode');
        await page.locator('#'+id+' details').first().evaluate(el=>el.open=true);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name);
        await page.click('#mode');
      }
      await open('permutationer','start');
      assert.match(await choose('start',[0,1,2,3]),/4 val.*3 val.*2 val.*1 val/);
      await page.click('#start [data-om]');
      await assertCount(page,'#start [data-valj][aria-pressed=true]',0);
      await open('kombinationer','falltabell');
      await page.locator('#pf-handle').click();
      if(await page.locator('#pf-toggle').getAttribute('aria-pressed')!=='true')await page.locator('#pf-toggle').click();
      await page.locator('#pf-close').click();
      const reason=page.locator('#falltabell details').first();
      await reason.locator(':scope > summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await reason.evaluate(el=>el.open),true);
      await page.keyboard.press('Enter');
      assert.equal(await reason.evaluate(el=>el.open),false);
      await page.locator('#pf-handle').click();
      await page.locator('#pf-toggle').click();
      await page.locator('#pf-close').click();
      assert.match(await page.innerText('#falltabell'),/minst fyra rätt/);
      const condition=await page.locator('#falltabell > p').first().innerText();
      for(const phrase of ['åtta frågor','sexton','exakt tio rätt totalt','minst fyra rätt på del A']) assert.ok(condition.includes(phrase),phrase);
      const chooseN=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
      assert.equal([4,5,6,7,8].reduce((sum,a)=>sum+chooseN(8,a)*chooseN(16,10-a),0),860728);

      await assertCount(page,'#falltabell tbody tr:visible',0);
      await page.locator('#falltabell summary').nth(1).click();
      await assertCount(page,'#falltabell tbody tr:visible',5);
      await open('kombinationer','taco');
      for (const i of [0,2,4]) await page.locator('[data-taco]').nth(i).click();
      await page.locator('#taco summary').first().click();
      await page.check('#andra-sidan');
      await assertCount(page,'[data-taco].valt',4);
      await page.click('#taco-om');
      await assertCount(page,'[data-taco].valt',0);
      await open(probability,'trad');
      assert.match(await choose('trad',[0]),/två kronor/);
      assert.match(await choose('trad',[0,1,2]),/KV.*VK/);
      await assertCount(page,'#trad svg .vag',2);
      await page.click('#trad [data-om]');
      await assertCount(page,'#trad svg .vag',0);
      await open(probability,'strumpor');
      for (const i of [0,1,6,7]) await page.locator('[data-sock]').nth(i).click();
      assert.match(await page.innerText('#sock-status'),/Exakt två/);
      await page.click('#sock-reset');
      await assertCount(page,'[data-sock][aria-pressed=true]',0);
      await open(probability,'fyrfalt');
      for (const a of [0,1]) for (const c of [2,3]) {
        await page.click('#fyrfalt [data-om]');
        await choose('fyrfalt',[a,c]);
        await assertCount(page,'#fyrfalt td.valt',1);
      }
      await open('binomialsatsen','pascal');
      for(let i=0;i<5;i++)await page.click('#pascal-next');
      await assertCount(page,'#triangle .mal',1);
      await page.click('#pascal-reset');
      await assertCount(page,'#triangle .co',1);
      await open('binomialsatsen','tvasatt');
      assert.match(await choose('tvasatt',[0,4]),/k = 2/);
      await page.goto(origin+'/ma5/planering/#pass-2027-5-3');
      for(const [id,hash] of [['pass-2027-4-3','#begrepp'],['pass-2027-4-4','#strumpor']]){
        const href=await page.locator('#'+id+' .links a').first().getAttribute('href');
        assert.equal(href,'../kapitel-1/'+probability+'/'+hash);
      }
      const review=page.locator('#pass-2027-5-3');
      await review.evaluate(el=>el.closest('details').open=true);
      await assertCount(page,'#pass-2027-5-3 .revision-topic',6);
      await assertCount(page,'#pass-2027-5-3 .revision-topic .revision-topic',0);

      for(const row of await review.locator('.revision-topic').all()){
        await row.locator('summary').first().click();
        await row.locator('details summary').first().click();
        await row.locator('details summary').nth(1).click();
        const link=new URL(await row.locator('a').first().getAttribute('href'),page.url());
        const child=await b.newPage();
        await child.goto(link.href);
        await child.locator(link.hash).waitFor({state:'visible',timeout:3000});
        await child.close();
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',engine.name());
  } finally {await b.close();}
}
(async()=>{for(const engine of (process.env.BROWSER==='chromium'?[chromium]:process.env.BROWSER==='webkit'?[webkit]:[chromium,webkit])) await test(engine);})().catch(err=>{console.error(err);process.exitCode=1;});
