const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'hookes-lag-och-gravitationslagen', date:'2026-04-21', pages:9,
  exercises:'448–459', bookPages:'s. 126', courseLink:true,
  labels:[/448–452/, /455–457/, /451–452/],
  async check({page, slide, go, shot}) {
    await go(3);
    const hooke = slide.locator('#hooke-model'), point = hooke.locator('#spring-point');
    const show = hooke.getByRole('button',{name:'Visa förlängningen'});
    assert(await point.isHidden());
    await show.click();
    assert.deepEqual(await hooke.locator('output math').allTextContents(),['Δl=Fk=4cm','50Nm']);
    assert.equal(await hooke.locator('[data-graph-math="x-axis"] math').textContent(),'Δl(cm)');
    assert.equal(await hooke.locator('[data-graph-math="y-axis"] math').textContent(),'F(N)');
    assert.equal(await hooke.locator('#hooke-force-label math').textContent(),'2N');
    const first = Number(await point.getAttribute('cx'));
    await hooke.getByRole('combobox').selectOption('100');
    assert(await point.isHidden());
    await show.click();
    assert(Number(await point.getAttribute('cx')) < first);
    assert.deepEqual(await hooke.locator('output math').allTextContents(),['Δl=Fk=2cm','100Nm']);
    await shot('fjadermodell');
    await go(5);
    const model = slide.locator('#gravity-model'), arrow = model.locator('#grav-bodies-left-force');
    const showForces = model.getByRole('button',{name:'Visa kraftparet'});
    assert(await arrow.isHidden());
    await showForces.click();
    const line = arrow.locator('line');
    const width = async () => Number(await line.getAttribute('x2')) - Number(await line.getAttribute('x1'));
    const atOne = await width();
    await model.getByRole('combobox').selectOption('2');
    assert(await arrow.isHidden());
    await showForces.click();
    assert.equal(await width(),atOne/4);
    assert.deepEqual(await model.locator('output mfrac mn').allTextContents(),['1','4']);
    assert.equal(await model.locator('#grav-distance-label math').textContent(),'2m');
    await shot('gravitation-dubbelt-avstand');
    await page.locator('#reset').click();
    assert(await arrow.isHidden());
    await go(7);
    assert.match(await slide.innerText(),/403a\. Grav\.lagen och Hookes lag.*SOC-40056378/s);
  }
});
