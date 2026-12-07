const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-4', slug: 'newtons-andra-lag', date: '2026-03-10', pages: 10,
  exercises: '412–425', bookPages: 's. 103–104', courseLink: true, labels: [/413–414/, /416–419/, /414–417/],
  async check({ page, slide, go, shot }) {
    await go(4);
    const model = slide.locator('#crate-model');
    const select = model.getByRole('combobox');
    const show = model.getByRole('button', { name: 'Visa resultant och acceleration' });
    await show.click();
    assert(await model.locator('#crate-result').isHidden());
    assert.equal(await model.locator('output math').first().textContent(),'Fres=50−50=0N');
    assert.equal(await model.locator('output math msub').count(),1);
    for (const [value, net, acceleration] of [['sliding50', 50, '1'], ['sliding100', 100, '2'], ['sliding150', 150, '3'], ['loaded', 106, '0,82']]) {
      await select.selectOption(value);
      assert(await model.locator('#crate-result').isHidden());
      await show.click();
      assert(await model.locator('#crate-result').isVisible());
      assert((await model.locator('output math').first().textContent()).endsWith('='+net+'N'));
      const answer=model.locator('output math').last();
      assert((await answer.textContent()).endsWith(acceleration+'ms2'));
      assert.equal(await answer.locator('mfrac').count(),2);
      assert.equal(await answer.locator('msup').count(),1);
    }
    await shot('lastad-lada');
    await go(6);
    const diagonal = slide.locator('.force-answer');
    assert(await diagonal.isHidden());
    await slide.getByRole('button', { name: 'Visa resultanten i figuren' }).click();
    assert(await diagonal.isVisible());
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /100/);
    await shot('parallellogram-c');
    await page.locator('#reset').click();
    assert(await diagonal.isHidden());
    await go(7);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /85/);
  }
});
