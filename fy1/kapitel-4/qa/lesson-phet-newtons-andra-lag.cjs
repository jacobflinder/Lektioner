const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'phet-newtons-andra-lag', date:'2026-04-14', pages:8,
  exercises:'Labbuppgift 1–5', bookPages:'labbuppgift 1–5', bookRequirement:null,
  workTitle:'Lämna in laboration 13', courseLink:true, labels:[/Labbuppgift 1–2/, /Labbuppgift 3/, /Labbuppgift 4 a–c/],
  async check({page, slide, go, shot}) {
    await go(2);
    assert.match(await slide.innerText(),/Ta bort startlådan/);const givens=(await slide.locator('math:visible').allTextContents()).map(s=>s.replace(/\s/g,''));assert(givens.includes('40kg')&&givens.includes('150N'));
    assert.match(await slide.getByRole('link',{name:/PhET/}).getAttribute('href'),/phet\.colorado\.edu/);
    await go(3);
    assert.deepEqual(await slide.locator('tbody th math mn').allTextContents(),['5','10','15','20','25','30','35','40']);
    await go(5);
    const model = slide.locator('#lab-friction'), select = model.getByRole('combobox');
    const curve = model.locator('#lab-friction-line');
    const show = model.getByRole('button',{name:'Visa jämförelsegrafen'});
    assert(await curve.isHidden());
    await show.click();
    const baseline = (await curve.getAttribute('points')).split(' ');
    assert.deepEqual(await model.locator('output math').allTextContents(),['75N','75N']);
    const y = index => Number(index[1].split(',')[1]);
    await select.selectOption('lower');
    assert(await curve.isHidden());
    await show.click();
    assert(y((await curve.getAttribute('points')).split(' ')) < y(baseline));
    assert.deepEqual(await model.locator('output math').allTextContents(),['25N']);
    await select.selectOption('higher');
    await show.click();
    assert(y((await curve.getAttribute('points')).split(' ')) > y(baseline));
    assert.deepEqual(await model.locator('output math').allTextContents(),['125N']);
    await select.selectOption('rising');
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['25N','150N']);
    const points = (await curve.getAttribute('points')).split(' ');
    assert.equal(points.at(-1).split(',')[1],points.at(-2).split(',')[1]);
    await shot('graf-med-andrad-friktion');
    await page.locator('#reset').click();
    assert(await curve.isHidden());
  }
});
