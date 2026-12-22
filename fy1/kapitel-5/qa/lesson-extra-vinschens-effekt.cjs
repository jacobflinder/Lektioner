const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'extra-vinschens-effekt',date:'2026-06-12',pages:8,
  exercises:'525–532',bookPages:'s. 179',courseLink:true,labels:[/528–531/,/530–532/,/531–532/],bookRequirement:'tidigare tilldelade',
  async check({page,slide,go,shot}) {
    await go(2);
    await page.locator('#step').click();
    const liftText = (await slide.locator('.step.open').first().textContent()).replace(/\s/g,'');
    assert.match(liftText,/2,0m/);
    assert.match(liftText,/392,8J/);
    await shot('samma-last-samma-hojd');

    await go(4);
    const model = slide.locator('#winch-model'), bars = model.locator('#winch-energy-bars');
    const eta = model.locator('#winch-eta'), time = model.locator('#winch-time');
    const show = model.getByRole('button',{name:'Visa tiden och energin'});
    assert(await bars.isHidden());
    await time.fill('4.5');
    assert(await bars.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    const lowY = Number(await model.locator('#winch-load').getAttribute('y'));
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['6,55s','392,8J','785,6J']);
    await eta.fill('75');
    assert(await bars.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    assert(Math.abs(Number(await model.locator('#winch-other').getAttribute('width'))-30)<1e-8);
    assert(Number(await model.locator('#winch-load').getAttribute('y')) < lowY);
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['4,36s','392,8J','523,73J']);
    await shot('samma-lyft-hogre-verkningsgrad');
    await page.locator('#reset').click();
    assert.equal(await eta.inputValue(),'50');
    assert(await bars.isHidden());
  }
});
