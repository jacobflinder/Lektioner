const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'extra-vinschens-effekt',date:'2026-06-12',pages:8,
  exercises:'525–532',bookPages:'s. 179',courseLink:true,labels:[/528–531/,/530–532/,/531–532/],bookRequirement:'tidigare tilldelade',
  async check({page,slide,go,shot}) {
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
    assert.match(await model.locator('output').innerText(),/6,55 s.*392,8 J.*785,6 J/);
    await eta.fill('75');
    assert(await bars.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    assert(Math.abs(Number(await model.locator('#winch-other').getAttribute('width'))-30)<1e-8);
    assert(Number(await model.locator('#winch-load').getAttribute('y')) < lowY);
    await show.click();
    assert.match(await model.locator('output').innerText(),/4,36 s.*392,8 J.*523,73 J/);
    await shot('samma-lyft-hogre-verkningsgrad');
    await page.locator('#reset').click();
    assert.equal(await eta.inputValue(),'50');
    assert(await bars.isHidden());
  }
});
