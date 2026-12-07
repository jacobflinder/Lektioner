const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'friktion', date:'2026-04-24', pages:9,
  exercises:'460–465', bookPages:'s. 130', courseLink:true,
  labels:[/460 c/, /460–464/, /460, 462 och 464/],
  async check({page, slide, go, shot}) {
    await go(3);
    assert.match(await slide.innerText(),/404a\. Friktion och lutande plan.*SOC-40123554/s);
    await go(6);
    const model = slide.locator('#sled-angle'), y = model.locator('#sled-triangle-y');
    const show = model.getByRole('button',{name:'Visa komposanterna'});
    assert(await y.isHidden());
    await show.click();
    assert(await y.isVisible());
    assert.deepEqual(await model.locator('output math').allTextContents(),['1,53N','1,29N','13,44N']);
    assert.equal(await model.locator('#sled-pull-label math').textContent(),'40°');
    await shot('snett-drag-med-komposanter');
    await model.getByRole('slider').fill('0');
    await show.click();
    assert(await y.isHidden());
    assert.deepEqual(await model.locator('output math').allTextContents(),['2N','0N','14,73N']);
    assert.equal(await model.locator('#sled-pull-label math').textContent(),'0°');
    await page.locator('#reset').click();
    assert.equal(await model.getByRole('slider').inputValue(),'40');
    for(let i=0;i<3;i++) await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(),/0,11/);
  }
});
