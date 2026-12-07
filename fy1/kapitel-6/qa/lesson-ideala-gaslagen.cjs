const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'ideala-gaslagen',date:'2026-09-16',pages:10,exercises:'640–648',bookPages:'s. 223',courseLink:true,
  labels:[/647 och 648 b–c/,/641–643/,/644 a–d/],
  async check({page,slide,go,shot}) {
    const tokens=async model=>(await model.locator('output math').allTextContents()).map(s=>s.replace(/\s/g,''));
    await go(2);
    const model=slide.locator('#boyle-model'), slider=model.getByRole('slider'), reveal=model.getByRole('button',{name:'Läs av trycket'});
    const width=Number(await model.locator('#syringe-gas').getAttribute('width'));
    await reveal.click();
    assert.deepEqual(await tokens(model),['30ml','120kPa','pV','3,60J']);
    assert.equal(await model.locator('#boyle-volume-label math').count(),1);
    assert.deepEqual(await model.locator('[data-graph-math$="axis"] math').allTextContents(),['p(kPa)','V(ml)']);
    await slider.fill('15');
    assert.equal(Number(await model.locator('#syringe-gas').getAttribute('width')),width/2);
    assert.equal(await model.locator('.gas-dot').count(),8);
    await reveal.click();
    assert.deepEqual(await tokens(model),['15ml','240kPa','pV','3,60J']);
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
    assert.deepEqual(await tokens(tank),['202,45kPa','50,04%']);
    assert.equal(await tank.locator('.pressure-selected math').count(),1);
    await shot('luftpasen-pa-djupet');
    await page.locator('#reset').click();
    assert.equal(await tank.getByRole('combobox').inputValue(),'0');
    await go(8);
    assert.match(await slide.innerText(),/605\. Gaslagen.*SOC-35909848/s);
  }
});
