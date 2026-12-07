const assert = require('node:assert/strict');
const lesson = require('./mathml-audit.cjs');
const tokens=async locator=>(await locator.locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));

lesson({
  chapter:'kapitel-7',slug:'uppgifter-och-labbrapport',date:'2026-10-14',pages:8,
  exercises:'uppgifter och labbrapport',bookPages:'s. 236 och s. 245–246',bookRequirement:null,courseLink:true,
  workTitle:'Arbeta vidare med uppgifterna och rapporten',labels:[/gruppens egna värden/,/tabellvärde/,/701–705/],
  async check({page,slide,go,shot}) {
    await go(2);
    const model=slide.locator('#report-model');
    await model.locator('[data-graph-point="1"]').click();
    await model.getByRole('button',{name:'90 s',exact:true}).click();
    assert.deepEqual(await tokens(model.locator('[data-point="3"]')),['90s']);
    assert.equal(await model.locator('#report-markers circle').count(),2);
    assert.notEqual(await model.locator('#report-triangle').getAttribute('points'),'');
    assert.deepEqual(await tokens(model.locator('output')),['30','90s','2,4K','60s']);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/0,040/);
    if (page.viewportSize().width >= 1180) {
      await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
      const viewport = page.viewportSize();
      for (const selector of ['#report-model', '.step.open']) {
        const box = await slide.locator(selector).boundingBox();
        assert(box && box.width > 0 && box.height > 0 && box.x >= -1 && box.x + box.width <= viewport.width + 1 && box.y >= -1 && box.y + box.height <= viewport.height + 1,
          'Modell eller lösning utanför projektorvy: ' + selector + ' ' + JSON.stringify(box));
      }
    }
    await shot('lutning-med-två-punkter');
    await model.getByRole('button',{name:'120 s'}).click();
    assert.deepEqual(await tokens(model.locator('output')),['90','120s','1,2K','30s']);
    await page.locator('#reset').click();
    assert.equal(await model.locator('#report-markers circle').count(),0);
    await go(3);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/4.200.*egna värden/s);
    await go(4);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/A hör till resultatet. B hör till diskussionen/);
    await go(7);
    assert.equal(await slide.locator('a[href="../laboration-specifik-varmekapacitet/#bild-4"]').count(),1);
  }
});
