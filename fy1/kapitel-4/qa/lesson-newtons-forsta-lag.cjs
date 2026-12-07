const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-4', slug: 'newtons-forsta-lag', date: '2026-03-06', pages: 10,
  exercises: '401–411', bookPages: 's. 98–99', courseLink: true, labels: [/401–405/, /408–411/, /404–409/],
  async check({ page, slide, go, shot }) {
    await go(3);
    const model = slide.locator('#block-model');
    const pull = model.locator('#block-forces-pull'), friction = model.locator('#block-forces-drag');
    const select = model.getByRole('combobox');
    const show = model.getByRole('button', { name: 'Visa horisontella krafter' });
    await show.click();
    assert(await pull.isHidden());
    assert(await friction.isHidden());
    await select.selectOption('steady');
    await show.click();
    assert(await pull.isVisible());
    assert(await friction.isVisible());
    assert.match(await model.locator('output').innerText(), /kraftresultanten är noll/i);
    await shot('kloss-krafter');
    await select.selectOption('released');
    assert(await friction.isHidden());
    await show.click();
    assert(await pull.isHidden());
    assert(await friction.isVisible());
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(), 'rest');
    assert(await friction.isHidden());
    await go(7);
    await page.locator('#step').click();
    assert((await slide.locator('.step.open math').allTextContents()).some(s=>s.replace(/\s/g,'')==='85N'));
    await go(8);
    assert.match(await slide.innerText(), /Fy1 · 401\. Kraft.*SOC-33325325/s);
  }
});
