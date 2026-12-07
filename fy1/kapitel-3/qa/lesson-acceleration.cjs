const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'acceleration', date: '2026-02-10', pages: 9,
  exercises: '329–341', bookPages: 's. 62', labels: [/329–333/, /329–333/, /334–335/],
  async check({ page, slide, go, shot }) {
    await go(1);
    assert(await slide.locator('#fall-start svg').isVisible());
    await shot('slapp-fran-samma-hojd');
    await go(2);
    assert.equal(await slide.getByRole('link',{name:'Fritt fall'}).getAttribute('href'),'https://youtu.be/gaC3aHpOi-I');
    await go(4);
    assert(await slide.locator('#accel-speed-change svg').isVisible());
    await shot('hastighetsokning');
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /12.*3.*m/s);
    await go(5);
    assert(await slide.locator('#accel-braking svg').isVisible());
    await shot('bromsning');
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /−8.*−4/s);
    await go(6);
    const model=slide.locator('#fall-model'), point=model.locator('#fall-graph-point');
    const object=model.locator('#fall-object'), trail=model.locator('#fall-trail');
    assert(await object.isHidden());
    const slider=model.getByRole('slider');
    assert(await point.isHidden());
    await slider.fill('3');
    assert.equal(await model.locator('output').innerText(),'');
    await model.getByRole('button',{name:'Pröva i modellen'}).click();
    assert(await point.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['3s','29,46ms','44,19m']);
    const down = Number(await point.getAttribute('cy'));
    assert(await object.isVisible());
    assert(Math.abs(Number(await object.getAttribute('cy'))-(26+4.3*44.19))<1e-8);
    const trailY=await trail.locator('circle').evaluateAll(nodes=>nodes.map(el=>Number(el.getAttribute('cy'))));
    assert.equal(trailY.length,4);
    assert(trailY[3]-trailY[2]>trailY[2]-trailY[1]&&trailY[2]-trailY[1]>trailY[1]-trailY[0]);
    await slider.fill('2');
    assert(Number(await point.getAttribute('cy')) > down);
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['2s','19,64ms','19,64m']);
    await shot('fall');
    await page.locator('#reset').click();
    assert(await point.isHidden());
    assert.equal(await slider.inputValue(),'1');
    assert(await object.isHidden());
    assert(await trail.isHidden());
    await go(7);
    assert.match(await slide.innerText(), /203\. Acceleration och v-t-graf.*SOC-38479479.*LRJ/s);
  }
});
