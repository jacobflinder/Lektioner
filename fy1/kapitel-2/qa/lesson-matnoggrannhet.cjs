const assert = require('node:assert/strict');
const lesson = require('./chapter-check.cjs');

lesson({
  slug: 'matnoggrannhet',
  date: '2026-01-27',
  pages: 9,
  exercises: '224–237',
  bookPages: 's. 34–35',
  labels: [/224/, /225–229/, /230.*232–237/s],
  async check({ page, slide, go, shot }) {
    await go(3);
    const model = slide.locator('#rounding-model');
    const interval = model.locator('#rounding-interval');
    const slider = model.getByRole('slider');
    assert(await interval.isHidden());
    assert.equal(await model.locator('output').innerText(), '');
    await model.getByRole('button', { name: 'Kontrollera avrundningen' }).click();
    assert(await interval.isVisible());
    assert.match(await model.locator('output').innerText(), /15,49 kg avrundas till 15 kg/);
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    assert.match(await model.locator('output').innerText(), /15,50 kg avrundas till 16 kg/);
    await shot('inkluderad-grans');
    await slider.fill('1649');
    assert.match(await model.locator('output').innerText(), /16,49 kg avrundas till 16 kg/);
    await slider.fill('1650');
    assert.match(await model.locator('output').innerText(), /16,50 kg avrundas till 17 kg/);
    assert.equal(await interval.locator('circle').nth(1).getAttribute('stroke'), '#197551');
    await shot('oppen-grans');
    await page.locator('#reset').click();
    assert(await interval.isHidden());
    assert.equal(await slider.inputValue(), '1549');

    await go(6);
    assert.equal(await slide.locator('.step.open').count(), 0);
    await page.locator('#step').click();
    assert.match(await slide.innerText(), /5 427,76/);
    assert.match(await slide.innerText(), /5 668,96/);
    await page.locator('#step').click();
    assert.match(await slide.innerText(), /0,078\s*±\s*0,004/s);
    await go(9);
    for (let index = 0; index < 3; index++) await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(), /0,062\s*±\s*0,004/s);
  }
});
