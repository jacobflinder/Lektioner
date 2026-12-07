const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 's-t-graf', date: '2026-02-06', pages: 10,
  exercises: '319–328', bookPages: 's. 56–57', labels: [/319, 321/, /319–321/, /322–323/],
  async check({ page, slide, go, shot }) {
    await go(2);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    const model = slide.locator('#walk-model');
    const line = model.locator('#walk-marker-line');
    const point = model.locator('#walk-marker-point');
    const actor=model.locator('#walk-person'), play=model.locator('#walk-play');
    assert(await actor.isHidden());
    assert(await play.isDisabled());
    assert.deepEqual(await model.locator('[data-graph-math=x-tick] math').allTextContents(),['0','1','3','5','7','9','10']);
    assert.deepEqual(await model.locator('[data-graph-math=y-tick] math').allTextContents(),['0','0,4','0,8','1,2','1,6']);
    assert.equal(await model.locator('[data-graph-math=y-axis] math').count(),1);
    assert(await point.isHidden());
    const slider = model.getByRole('slider');
    await slider.fill('2');
    assert.equal(await model.locator('output').innerText(), '');
    await model.getByRole('button',{name:'Visa läget'}).click();
    assert(await point.isVisible());
    assert.equal(await line.getAttribute('hidden'), null);
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['2s','0,9m']);
    const atTwo = Number(await line.getAttribute('x1'));
    assert(await actor.isVisible());
    const actorX=async()=>Number((await actor.getAttribute('transform')).match(/translate\(([^ ]+)/)[1]);
    assert(Math.abs(await actorX()-232)<1e-8);
    await slider.fill('7');
    assert(Number(await line.getAttribute('x1')) > atTwo);
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['7s','1m']);
    assert(Math.abs(await actorX()-252)<1e-8);
    await shot('ga-grafen');
    await slider.fill('0');
    await play.click();
    await page.waitForFunction(()=>Number(document.querySelector('#walk-time').value)>=0.5);
    await play.click();
    assert.equal(await play.getAttribute('aria-pressed'),'false');
    await page.locator('#reset').click();
    assert(await point.isHidden());
    assert.equal(await slider.inputValue(),'0');
    assert(await actor.isHidden());
    assert(await play.isDisabled());
    assert.deepEqual(await model.locator('[data-graph-math=x-tick] math').allTextContents(),['0','1','3','5','7','9','10']);
    assert.deepEqual(await model.locator('[data-graph-math=y-tick] math').allTextContents(),['0','0,4','0,8','1,2','1,6']);
    assert.equal(await model.locator('[data-graph-math=y-axis] math').count(),1);

    await go(3);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /0,5.*−0,2/s);
    await go(4);
    assert(await slide.locator('#speed-radar svg').isVisible());
    await shot('radar');
    await go(5);
    const tangent = slide.locator('#st-tangent');
    assert(await tangent.isHidden());
    await slide.getByRole('button',{name:'Visa tangenten'}).click();
    assert(await tangent.isVisible());
    assert.deepEqual((await slide.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['(2,5s;10,0m)','(7,0s;17,5m)']);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /7,5.*4,5.*1,7/s);
    await shot('tangent');
    await go(8);
    assert.match(await slide.innerText(), /202\. S-t-graf.*SOC-32582299.*LRJ/s);
  }
});
