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
    const beforeTrack=model.locator('#cart-interval-before'), afterTrack=model.locator('#cart-interval-after');
    assert(await beforeTrack.isHidden());
    assert(await afterTrack.isHidden());
    await model.getByRole('button', { name: 'Visa mätpunkterna' }).click();
    assert(await before.isVisible());
    assert(await after.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['Δs≈0,66m','Δt=1,6s','≈0,41ms']);
    assert(await beforeTrack.isVisible());
    assert(await afterTrack.isVisible());
    const trackX=async locator=>Number((await locator.getAttribute('transform')).match(/translate\(([^ ]+)/)[1]);
    const left=await trackX(beforeTrack), right=await trackX(afterTrack);
    assert(left<204&&right>204);
    assert(Math.abs(left-(30+348*(0.6-0.4*0.8-0.06*0.8**2-0.016*0.8**3)/1.2))<1e-8);
    const beforeX = Number(await before.getAttribute('cx'));
    const afterX = Number(await after.getAttribute('cx'));
    await model.getByRole('combobox').selectOption('0.2');
    assert(Number(await before.getAttribute('cx')) > beforeX);
    assert(Number(await after.getAttribute('cx')) < afterX);
    assert.deepEqual((await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,'')),['Δs≈0,16m','Δt=0,4s','≈0,4ms']);
    assert(await trackX(beforeTrack)>left);
    assert(await trackX(afterTrack)<right);
    await shot('matintervall-med-sekant');
    await page.locator('#reset').click();
    assert(await model.locator('#cart-secant').isHidden());
    assert(await beforeTrack.isHidden());
    assert(await afterTrack.isHidden());
    assert.equal(await model.getByRole('combobox').inputValue(), '0.8');
  }
});
