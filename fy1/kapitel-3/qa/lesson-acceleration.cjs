const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'acceleration', date: '2026-02-10', pages: 9,
  exercises: '329–341', bookPages: 's. 62', labels: [/329–333/, /329–333/, /334–335/],
  async check({ page, slide, go, shot }) {
    await go(2);
    assert.equal(await slide.getByRole('link',{name:'Fritt fall'}).getAttribute('href'),'https://youtu.be/gaC3aHpOi-I');
    await go(4);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /12.*3.*m/s);
    await go(5);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /−8.*−4/s);
    await go(6);
    const model=slide.locator('#fall-model'), point=model.locator('circle');
    const slider=model.getByRole('slider');
    assert(await point.isHidden());
    await slider.fill('3');
    assert.equal(await model.locator('output').innerText(),'');
    await model.getByRole('button',{name:'Pröva i modellen'}).click();
    assert(await point.isVisible());
    assert.match(await model.locator('output').innerText(), /29,46 m\/s.*44,19 m/);
    const down = Number(await point.getAttribute('cy'));
    await slider.fill('2');
    assert(Number(await point.getAttribute('cy')) > down);
    assert.match(await model.locator('output').innerText(), /19,64 m\/s.*19,64 m/);
    await shot('fall');
    await page.locator('#reset').click();
    assert(await point.isHidden());
    assert.equal(await slider.inputValue(),'1');
    await go(7);
    assert.match(await slide.innerText(), /203\. Acceleration och v-t-graf.*SOC-38479479.*LRJ/s);
  }
});
