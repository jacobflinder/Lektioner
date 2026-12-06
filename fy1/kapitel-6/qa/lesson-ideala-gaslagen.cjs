const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'ideala-gaslagen',date:'2026-09-16',pages:10,exercises:'640–648',bookPages:'s. 223',courseLink:true,
  labels:[/647 och 648 b–c/,/641–643/,/644 a–d/],
  async check({page,slide,go,shot}) {
    await go(2);
    const model=slide.locator('#boyle-model'), slider=model.getByRole('slider'), reveal=model.getByRole('button',{name:'Läs av trycket'});
    const width=Number(await model.locator('#syringe-gas').getAttribute('width'));
    await reveal.click();
    assert.match(await model.locator('output').innerText(),/30 ml ger 120 kPa.*3,60 J/);
    await slider.fill('15');
    assert.equal(Number(await model.locator('#syringe-gas').getAttribute('width')),width/2);
    assert.equal(await model.locator('.gas-dot').count(),8);
    await reveal.click();
    assert.match(await model.locator('output').innerText(),/15 ml ger 240 kPa.*3,60 J/);
    if (page.viewportSize().width >= 1180) {
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      const viewport = page.viewportSize();
      for (const selector of ['#boyle-model']) {
        const box = await slide.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.x + box.width <= viewport.width + 1 && box.y >= -1 && box.y + box.height <= viewport.height + 1,
          'Modell eller lösning utanför projektorvy: ' + selector + ' ' + JSON.stringify(box));
      }
    }
    await shot('halv-volym-dubbelt-tryck');
    await go(6);
    const tank=slide.locator('#gas-depth-model'), shape=tank.locator('#bag-air-shape');
    const start=Number(await shape.getAttribute('rx'));
    await tank.getByRole('combobox').selectOption('10.3');
    assert(Number(await shape.getAttribute('rx')) < start);
    await tank.getByRole('button',{name:'Visa tryck och volym'}).click();
    assert.match(await tank.locator('output').innerText(),/202,45 kPa.*50,04 %/);
    await shot('luftpasen-pa-djupet');
    await page.locator('#reset').click();
    assert.equal(await tank.getByRole('combobox').inputValue(),'0');
    await go(8);
    assert.match(await slide.innerText(),/605\. Gaslagen.*SOC-35909848/s);
  }
});
