const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'extra-ovning-newtons-lagar', date:'2026-03-20', pages:8,
  exercises:'401–425', bookPages:'s. 98–99 och 103–104', bookRequirement:'uppgifterna', courseLink:true,
  labels:[/404–409/, /410–414/, /416–417/],
  async check({page, slide, go, shot}) {
    await go(3);
    const model = slide.locator('#motion-practice'), select = model.getByRole('combobox');
    const shaded = model.locator('#practice-change');
    await model.getByRole('button',{name:'Visa förflyttningen'}).click();
    assert(await shaded.isHidden());
    assert.match(await model.locator('output').innerText(), /4 m\/s.*32 m/);
    await select.selectOption('3');
    assert(await shaded.isHidden());
    await model.getByRole('button',{name:'Visa förflyttningen'}).click();
    assert(await shaded.isVisible());
    assert.match(await model.locator('output').innerText(), /28 m\/s.*128 m/);
    await shot('hastighet-och-area');
    await page.locator('#reset').click();
    assert(await shaded.isHidden());

    await page.goto(new URL('../../planering/#v2026-13',page.url()).href);
    const check = page.locator('article[data-date="2026-03-24"]');
    const topics = check.locator('.koll-point');
    assert.equal(await topics.count(),2);
    assert.deepEqual(await topics.locator('summary strong').allTextContents(),['Tröghetslagen','Kraftlagen']);
    assert.equal(await check.locator('details[open]').count(),0);
    await topics.first().locator('summary').click();
    assert.equal(await check.locator('details[open]').count(),1);
    assert.match(await topics.first().innerText(), /förblir föremålet i vila/);
    await topics.last().locator('summary').click();
    assert.equal(await check.locator('details[open]').count(),1);
    assert(await topics.last().locator('p').first().isVisible());
    assert(await topics.first().locator('p').first().isHidden());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await shot('veckokoll-kraftlagen');
    await topics.last().getByRole('link').click();
    await page.locator('#bild-3.active').waitFor();
    assert.equal(await slide.locator('h1').innerText(),'Kraftlagen');
    await page.goBack();
    await check.evaluate(row => { row.closest('details').open = true; });
    if (!(await topics.first().locator('p').first().isVisible())) await topics.first().locator('summary').click();
    await topics.first().getByRole('link').click();
    await page.locator('#bild-4.active').waitFor();
    assert.match(await slide.locator('h1').innerText(), /tröghetslagen/i);
  }
});
