const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'vagn-och-vikt', date:'2026-03-17', pages:8,
  exercises:'Försök A–C', bookPages:'Försök A–C', bookRequirement:null,
  workTitle:'Redovisa försöket', courseLink:true, labels:[/Försök A/, /Försök B/, /Försök C/],
  async check({page, slide, go, shot}) {
    await go(3);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('0,491N')&&m.querySelector('mfrac'))&&nodes.some(m=>m.textContent.includes('1,6ms2')&&m.querySelector('msup'))));
    await go(4);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('0,40N'))));
    await go(6);
    const model = slide.locator('#cart-run'), select = model.getByRole('combobox');
    const line = model.locator('#cart-run-secant');
    assert(await line.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert(await line.isVisible());
    assert.deepEqual(await model.locator('output math').allTextContents(),['Δv=0,32ms','Δt=0,20s','≈1,60ms2']);
    assert.equal(await model.locator('output math mfrac').count(),2);
    await shot('valj-lutning');
    await select.selectOption('late');
    assert(await line.isHidden());
    await model.getByRole('button',{name:'Visa lutningen'}).click();
    assert.equal(await model.locator('output math').last().textContent(),'≈1,37ms2');
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(),'early');
    assert(await line.isHidden());
  }
});
