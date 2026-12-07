const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'v-t-och-a-t-grafer', date: '2026-02-13', pages: 9,
  exercises: '342–351 och 352–355', bookPages: 's. 71–73', labels: [/342–348/, /342, 344–346/, /352–355/],
  async check({ page, slide, go, shot }) {
    await go(2);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    assert(await slide.locator('#vt-ramp-setup svg').isVisible());
    assert(await slide.locator('.step svg').isHidden());
    await shot('vagnens-bana');
    await page.locator('#step').click();
    assert(await slide.locator('.step.open svg').isVisible());
    await go(5);
    for(let i=0;i<3;i++) await page.locator('#step').click();
    assert.match(await slide.innerText(), /12.*24.*36/s);
    await go(6);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /10.*−6.*4/s);
    await go(7);
    const model=slide.locator('#linked-motion');
    const area=model.locator('#vt-area'), secondArea=model.locator('#at-area');
    assert(await area.isHidden());
    assert(await secondArea.isHidden());
    const cart=model.locator('#linked-track-cart');
    assert(await cart.isHidden());
    await model.getByRole('button',{name:'Visa de två areorna'}).click();
    assert(await area.isVisible());
    assert(await secondArea.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['0','2s','12m','6ms']);
    assert(await cart.isVisible());
    assert.equal(await cart.getAttribute('transform'),'translate(146 0)');
    const firstArea=await area.getAttribute('points');
    await model.getByRole('slider').fill('4');
    assert.notEqual(await area.getAttribute('points'),firstArea);
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['0','4s','36m','12ms']);
    assert.equal(await cart.getAttribute('transform'),'translate(378 0)');
    await shot('bada-areorna');
    await page.locator('#reset').click();
    assert(await area.isHidden());
    assert.equal(await model.getByRole('slider').inputValue(),'2');
    assert(await cart.isHidden());
  }
});
