const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'repetition-infor-veckokoll-tryck',date:'2026-09-28',pages:8,exercises:'601–648',bookPages:'s. 203, 212–213, 218–219 och 223',courseLink:true,
  labels:[/601–610 och 611–624/,/625–632/,/640–648/],bookRequirement:'tidigare tilldelade',
  async check({page,slide,go,shot}) {
    const tokens=async model=>(await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,''));
    const fits=async()=>slide.locator('.pressure-math-label:visible').evaluateAll(nodes=>nodes.every(e=>{const s=e.ownerSVGElement.getBoundingClientRect(),r=e.getBoundingClientRect(),m=e.querySelector('math').getBoundingClientRect();return r.left>=s.left-1&&r.right<=s.right+1&&r.top>=s.top-1&&r.bottom<=s.bottom+1&&m.width>0&&m.right<=r.right+1&&e.firstElementChild.scrollWidth<=e.firstElementChild.clientWidth+1;}));
    await go(4);
    const model=slide.locator('#review-float'), reveal=model.getByRole('button',{name:'Visa undanträngd volym'});
    await reveal.click();
    assert.deepEqual(await tokens(model),['0,4dm3','3,93N']);
    assert(await fits());
    assert.equal(await model.locator('.pressure-selected math').count(),1);
    await model.getByRole('combobox').selectOption('0.8');
    assert.equal(await model.locator('#review-float-box').getAttribute('transform'),'translate(0 54)');
    await reveal.click();
    assert.deepEqual(await tokens(model),['0,8dm3','7,86N']);
    await shot('flytande-kloss-med-last');
    const plan=new URL('../../planering/#v2026-40',page.url()).href;
    await page.goto(plan);
    const entries=page.locator('article[data-date="2026-09-28"] .koll-point');
    assert.equal(await entries.count(),5);
    await entries.nth(1).locator('summary').click();
    await entries.nth(2).locator('summary').click();
    assert.equal(await entries.locator('p:visible').count(),2);
    for (const [i,slug,num] of [[0,'tryck',2],[1,'tryck',4],[2,'tryck',5],[3,'arkimedes-princip',3],[4,'ideala-gaslagen',3]]) {
      await page.goto(plan);
      await entries.nth(i).locator('summary').click();
      await entries.nth(i).getByRole('link').click();
      await page.waitForURL(new URL(`../kapitel-6/${slug}/#bild-${num}`,plan).href);
      assert.equal(await page.locator('.slide.active').getAttribute('id'),`bild-${num}`);
    }
  }
});
