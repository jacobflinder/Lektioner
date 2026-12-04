const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'konstant-acceleration', date: '2026-02-20', pages: 10,
  exercises: '356–367', bookPages: 's. 81–82', courseLink: true, labels: [/356–362/, /356–363/, /364–365/],
  async check({ page, slide, go, shot }) {
    await go(2);
    assert((await slide.locator('.chapter-math math').allTextContents()).includes('v=v0+at'));
    await go(3);
    const model = slide.locator('#uniform-area');
    const rectangle = model.locator('#start-rectangle'), triangle = model.locator('#change-triangle');
    assert(await rectangle.isHidden());
    assert(await triangle.isHidden());
    await model.getByRole('button', { name: 'Visa area och sträcka' }).click();
    assert(await rectangle.isVisible());
    assert(await triangle.isVisible());
    assert.match(await model.locator('output').innerText(), /Rektangel 12 m.*Triangel 9 m.*Sträcka 21 m/);
    await shot('rektangel-och-triangel');
    await model.getByRole('combobox').selectOption('0');
    assert(await rectangle.isHidden());
    assert(await triangle.isVisible());
    assert.match(await model.locator('output').innerText(), /Sträcka 9 m/);
    await page.locator('#reset').click();
    assert(await triangle.isHidden());
    await go(7);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(), /5 s/);
    await go(8);
    for (let i = 0; i < 3; i++) await page.locator('#step').click();
    for (const step of await slide.locator('.step.open').all()) assert.match(await step.innerText(), /87,5/);
  }
});
