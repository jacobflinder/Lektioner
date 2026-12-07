const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'rorelsemangd-och-impuls',date:'2026-08-26',pages:10,
  exercises:'533–542',bookPages:'s. 185',courseLink:true,labels:[/533 a, 535 a/,/536 a och 538–542/,/538 c och 539–541/],
  async check({page,slide,go,shot}) {
    await go(3);
    const model = slide.locator('#pulse-model'), select = model.getByRole('combobox');
    const area = model.locator('#pulse-area'), show = model.getByRole('button',{name:'Visa impulsen'});
    assert(await area.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['12N·0,1s=1,2Ns']);
    const short = await area.getAttribute('points');
    await select.selectOption('0.4');
    assert(await area.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['3N·0,4s=1,2Ns']);
    assert.notEqual(await area.getAttribute('points'),short);
    await shot('samma-impuls');
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(),'0.1');
    await go(8);
    await page.locator('#step').click(); await page.locator('#step').click();
    assert.match(await slide.locator('.step').last().textContent(),/1,8/);
  }
});
