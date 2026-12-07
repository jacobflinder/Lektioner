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
    assert.deepEqual(await model.locator('output math').allTextContents(),['32Wh','80Wh']);
    const initialArea = await bar.getAttribute('points');
    await model.getByRole('slider').fill('8');
    assert.notEqual(await bar.getAttribute('points'),initialArea);
    assert.deepEqual(await model.locator('output math').allTextContents(),['64Wh','160Wh']);
    await model.getByRole('button',{name:'Markera B'}).click();
    assert(await bar.isHidden());
    assert(await model.locator('#lamp-b-area').isVisible());
    if (page.viewportSize().width >= 1180) {
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      const viewport = page.viewportSize();
      for (const selector of ['#rep-lamp-meter']) {
        const box = await slide.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.x + box.width <= viewport.width + 1 && box.y >= -1 && box.y + box.height <= viewport.height + 1,
          'Modell eller lösning utanför projektorvy: ' + selector + ' ' + JSON.stringify(box));
      }
    }
    await shot('effektgraf-och-energi');
    await page.locator('#reset').click();
    assert(await bar.isHidden());
    await go(3);
    await slide.getByRole('button',{name:'Visa ljus och värme'}).click();
    assert.deepEqual(await slide.locator('#rep-lamp-parts output math').allTextContents(),['4W','4W','4W','16W']);
    await shot('samma-ljuseffekt');
  }
});
