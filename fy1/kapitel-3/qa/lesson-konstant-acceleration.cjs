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
    const cart=model.locator('#uniform-track-cart');
    assert(await cart.isHidden());
    await model.getByRole('button', { name: 'Visa area och sträcka' }).click();
    assert(await rectangle.isVisible());
    assert(await triangle.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['12m','9m','21m']);
    assert(await cart.isVisible());
    assert.equal(await cart.getAttribute('transform'),'translate(334.5 0)');
    await shot('rektangel-och-triangel');
    await model.getByRole('combobox').selectOption('0');
    assert(await rectangle.isHidden());
    assert(await triangle.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['0m','9m','9m']);
    assert.equal(await cart.getAttribute('transform'),'translate(160.5 0)');
    await shot('triangel-fran-vila');
    await page.locator('#reset').click();
    assert(await triangle.isHidden());
    assert(await cart.isHidden());
    await go(4);
    assert(await slide.locator('#constant-fall-cliff svg').isVisible());
    await shot('fritt-fall-tecken');
    await go(5);
    assert(await slide.locator('#constant-runway svg').isVisible());
    await shot('startbana');
    await go(7);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert((await slide.locator('.step.open').last().locator('math').allTextContents()).some(s=>s.replace(/\s/g,'')==='5s'),'Bilen når den angivna hastigheten efter exakt samma fem sekunder');
    await go(8);
    for (let i = 0; i < 3; i++) await page.locator('#step').click();
    for (const step of await slide.locator('.step.open').all()) assert.match(await step.innerText(), /87,5/);
  }
});
