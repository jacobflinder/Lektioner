const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'repetition-effekt-och-verkningsgrad',date:'2026-08-24',pages:8,
  exercises:'559, 560, 562–566, 569, 571–573; 574–575, 577, 579–583, 585; 590–591, 593–594, 596',
  bookPages:'s. 196–199',courseLink:true,labels:[/527 och 532/,/530–532/,/527 a–b/],
  async check({page,slide,go,shot}) {
    await go(2);
    const model = slide.locator('#rep-lamp-meter'), bar = model.locator('#lamp-a-area');
    assert(await bar.isHidden());
    await model.getByRole('button',{name:'Markera A'}).click();
    assert.match(await model.locator('output').innerText(),/32 Wh.*80 Wh/);
    const initialArea = await bar.getAttribute('points');
    await model.getByRole('slider').fill('8');
    assert.notEqual(await bar.getAttribute('points'),initialArea);
    assert.match(await model.locator('output').innerText(),/64 Wh.*160 Wh/);
    await model.getByRole('button',{name:'Markera B'}).click();
    assert(await bar.isHidden());
    assert(await model.locator('#lamp-b-area').isVisible());
    await shot('effektgraf-och-energi');
    await page.locator('#reset').click();
    assert(await bar.isHidden());
    await go(3);
    await slide.getByRole('button',{name:'Visa ljus och värme'}).click();
    assert.match(await slide.locator('#rep-lamp-parts output').innerText(),/A ger 4 W ljus och 4 W värme. B ger 4 W ljus och 16 W värme/);
    await shot('samma-ljuseffekt');
  }
});
