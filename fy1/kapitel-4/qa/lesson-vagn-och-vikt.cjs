const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'vagn-och-vikt', date:'2026-03-17', pages:8,
  exercises:'Försök A–C', bookPages:'Försök A–C', bookRequirement:null,
  workTitle:'Redovisa försöket', courseLink:true, labels:[/Försök A/, /Försök B/, /Försök C/],
  async check({page, slide, go, shot}) {
    await go(3);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /0,491 N.*1,6 m\/s²/);
    await go(4);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /0,40 N/);
    await go(6);
    const model = slide.locator('#cart-run'), select = model.getByRole('combobox');
    const line = model.locator('#cart-run-secant');
    assert(await line.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert(await line.isVisible());
    assert.match(await model.locator('output').innerText(), /Δv = 0,32 m\/s.*Δt = 0,20 s.*1,60 m\/s²/);
    await shot('valj-lutning');
    await select.selectOption('late');
    assert(await line.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert.match(await model.locator('output').innerText(), /1,37 m\/s²/);
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(),'early');
    assert(await line.isHidden());
  }
});
