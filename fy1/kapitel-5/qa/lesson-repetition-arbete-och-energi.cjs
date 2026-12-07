const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'repetition-arbete-och-energi',date:'2026-08-19',pages:8,
  exercises:'559, 560, 562–566, 569, 571–573; 574–575, 577, 579–583, 585; 590–591, 593–594, 596',
  bookPages:'s. 196–199',courseLink:true,labels:[/502, 506 och 510/,/518, 520 och 524/,/516 och 522/],
  async check({page,slide,go,shot}) {
    await go(3);
    const area = slide.locator('#repetition-work-area');
    assert(await area.isHidden());
    await slide.getByRole('button',{name:'Markera arean'}).click();
    assert(await area.isVisible());
    await go(5);
    const model = slide.locator('#rep-bounce'), comparison = model.locator('#rep-rebound-energy');
    const slider = model.getByRole('slider'), reveal = model.getByRole('button',{name:'Jämför energin i vändlägena'});
    await slider.fill('0.5');
    assert.equal(await model.locator('#rep-rebound-ball').getAttribute('cy'),'146');
    assert(await comparison.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    assert.equal(await comparison.locator('#rep-rebound-bar').getAttribute('width'),'18.25');
    await reveal.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['25%']);
    await slider.fill('1.5');
    await reveal.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['75%']);
    assert.equal(await comparison.locator('#rep-rebound-bar').getAttribute('width'),'54.75');
    await shot('studshojd-och-energi');
    await page.locator('#reset').click();
    assert.equal(await slider.inputValue(),'1');
  }
});
