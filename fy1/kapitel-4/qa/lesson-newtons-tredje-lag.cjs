const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'newtons-tredje-lag', date:'2026-03-27', pages:9,
  exercises:'426–432', bookPages:'s. 108', courseLink:true, labels:[/426–429/, /426, 428 och 430/, /429–432/],
  async check({page, slide, go, shot}) {
    await go(2);
    const model = slide.locator('#pair-model'), range = model.getByRole('slider');
    const kim = model.locator('#pair-on-kim'), robin = model.locator('#pair-on-robin');
    assert(await kim.isHidden());
    assert(await robin.isHidden());
    await range.fill('120');
    await model.getByRole('button',{name:'Visa de två krafterna'}).click();
    assert(await kim.isVisible());
    assert(await robin.isVisible());
    assert.deepEqual(await model.locator('output math').allTextContents(),['60N','1ms2','0,5ms2']);
    assert.equal(await model.locator('output math mfrac').count(),2);
    assert.equal(await model.locator('output math msup').count(),2);
    assert.equal(await model.locator('#pair-mass-label math').textContent(),'120kg');
    const dx = async arrow => {
      const line = arrow.locator('line');
      return Number(await line.getAttribute('x2')) - Number(await line.getAttribute('x1'));
    };
    assert.equal(await dx(kim), -(await dx(robin)));
    await shot('kraftpar-och-massa');
    await page.locator('#reset').click();
    assert(await kim.isHidden());
    assert.equal(await range.inputValue(),'60');
    await go(6);
    assert.match(await slide.innerText(), /402\.5 Mer newtons tredje lag.*SOC-33682457/s);
    await go(7);
    await slide.getByRole('button',{name:'markens kraft framåt på skon'}).click();
    await slide.getByRole('button',{name:'Visa återkoppling'}).click();
    assert.match(await slide.locator('.feedback').innerText(), /Rätt/);
    await go(8);
    assert.match(await slide.innerText(), /403\. Krafter i vardagen.*SOC-39702713/s);
  }
});
