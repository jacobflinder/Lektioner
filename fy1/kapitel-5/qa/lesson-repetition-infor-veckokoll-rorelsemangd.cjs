const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'repetition-infor-veckokoll-rorelsemangd',date:'2026-09-07',pages:8,
  exercises:'533–558',bookPages:'s. 185 och 193–194',bookRequirement:'tidigare tilldelade',courseLink:true,
  labels:[/533–535/,/551–554/,/555–556/],
  async check({page,slide,go,shot}) {
    await go(3);
    const model = slide.locator('#review-impulse'), select = model.getByRole('combobox');
    const end = model.locator('#review-impulse-end'), show = model.getByRole('button',{name:'Visa rörelsemängden efter'});
    assert(await end.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['4−2=2kg·ms']);assert.match(await model.locator('output').innerText(),/höger/);
    await select.selectOption('6');
    assert(await end.isVisible());
    assert.equal(await end.getAttribute('cx'),'129');
    assert.equal(await model.locator('output').innerText(),'');
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['4−6=−2kg·ms']);assert.match(await model.locator('output').innerText(),/vänster/);
    assert.equal(await end.getAttribute('cx'),'129');
    await shot('impuls-som-vander-rorelsen');

    const plan = new URL('../../planering/#v2026-37',page.url()).href;
    await page.goto(plan);
    const nodes = page.locator('article[data-date="2026-09-07"] .koll-point');
    assert.equal(await nodes.count(),4);
    await nodes.nth(1).locator('summary').click();
    await nodes.nth(3).locator('summary').click();
    assert.equal(await nodes.locator('p:visible').count(),2);
    for (const [i,slug,num] of [[0,'rorelsemangd-och-impuls',2],[1,'rorelsemangd-och-impuls',3],[2,'rorelsemangd-och-impuls',7],[3,'elastiska-och-oelastiska-stotar',3]]) {
      await page.goto(plan);
      const point = nodes.nth(i);
      if (!await point.evaluate(item=>item.open)) await point.locator('summary').click();
      await point.getByRole('link').click();
      await page.waitForURL(new URL(`../kapitel-5/${slug}/#bild-${num}`,plan).href);
      assert.equal(await page.locator('.slide.active').getAttribute('id'),`bild-${num}`);
    }
  }
});
