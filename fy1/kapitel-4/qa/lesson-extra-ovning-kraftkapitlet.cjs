const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'extra-ovning-kraftkapitlet', date:'2026-05-08', pages:8,
  exercises:'401–487', bookPages:'i kapitel 4', bookRequirement:'uppgifterna', courseLink:true,
  labels:[/460–465/, /423–425/, /479–483/],
  async check({page, slide, go, shot}) {
    await go(4);
    const model = slide.locator('#two-sleds'), select = model.getByRole('combobox');
    const rope = model.locator('#sled-pair-rope-behind');
    assert(await rope.isHidden());
    await select.selectOption('20');
    const show = model.getByRole('button',{name:'Visa accelerationen och snörkraften'});
    await show.click();
    assert(await rope.isVisible());
    assert.deepEqual(await model.locator('output math').allTextContents(),['2ms2','12N']);
    assert.equal(await model.locator('output math mfrac').count(),1);
    await select.selectOption('24');
    assert(await rope.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['2,8ms2','14,4N']);
    await shot('system-och-snorkraft');
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(),'16');
    assert(await rope.isHidden());
  }
});
