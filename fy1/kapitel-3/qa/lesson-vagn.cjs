const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'hastigheten-for-en-vagn', date: '2026-02-17', pages: 8,
  exercises: 'Film 1–5 och Capstone 1–4', bookPages: 's. 63–76',
  bookRequirement: null, workTitle: 'Redovisa laborationen', courseLink: true,
  labels: [/Filmfråga 1\./, /Filmfråga 2–5/, /Capstonefråga 1–4/],
  async check({ page, slide, go, shot }) {
    await go(7);
    assert.match(await slide.innerText(), /Film 1–5.*Capstone 1–4/s);
    await go(4);
    const model = slide.locator('#cart-interval');
    const before = model.locator('#cart-before'), after = model.locator('#cart-after');
    assert(await before.isHidden());
    assert(await after.isHidden());
    await model.getByRole('button', { name: 'Visa mätpunkterna' }).click();
    assert(await before.isVisible());
    assert(await after.isVisible());
    assert.match(await model.locator('output').innerText(), /Δs ≈ 0,66 m.*Δt = 1,6 s.*0,41 m\/s/);
    const beforeX = Number(await before.getAttribute('cx'));
    const afterX = Number(await after.getAttribute('cx'));
    await model.getByRole('combobox').selectOption('0.2');
    assert(Number(await before.getAttribute('cx')) > beforeX);
    assert(Number(await after.getAttribute('cx')) < afterX);
    assert.match(await model.locator('output').innerText(), /Δs ≈ 0,16 m.*Δt = 0,4 s.*0,4 m\/s/);
    await shot('matintervall-med-sekant');
    await page.locator('#reset').click();
    assert(await model.locator('line').isHidden());
    assert.equal(await model.getByRole('combobox').inputValue(), '0.8');
  }
});
