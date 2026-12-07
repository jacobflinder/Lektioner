const assert = require('node:assert/strict');
const lesson = require('./mathml-audit.cjs');
const tokens=async locator=>(await locator.locator('math').allTextContents()).map(s=>s.replace(/\s/g,''));

lesson({
  chapter:'kapitel-7',slug:'repetition-tryck-och-varme',date:'2026-10-19',pages:8,
  exercises:'Repetition – tryck och värme',bookPages:'s. 236 och s. 245–246',bookRequirement:null,courseLink:true,
  workTitle:'Gör om en tryckuppgift och en värmeuppgift',labels:[/601–624/,/701–705/,/706–708/],
  async check({page,slide,go,shot}) {
    await go(3);
    const model=slide.locator('#review-depth');
    const range=model.getByRole('slider');
    const water=model.locator('#review-water-bar');
    assert(await water.isHidden());
    await range.press('ArrowRight');
    assert.equal(await model.locator('#review-sensor').getAttribute('cy'),'69');
    assert(await water.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    await model.getByRole('button',{name:'Kontrollera trycken'}).click();
    assert.deepEqual(await tokens(model.locator('output')),['≈98kPa','≈198kPa']);
    assert.deepEqual(await tokens(model.locator('#review-depth-readout')),['10m']);
    assert.deepEqual(await tokens(model.locator('#review-depth-label')),['10m']);
    assert(await water.isVisible());
    const surfaceWidth=Number(await model.locator('#review-surface-bar').getAttribute('width'));
    assert(Math.abs(Number(await water.getAttribute('width'))/surfaceWidth-0.982)<0.001);
    await shot('tryck-vid-tio-meter');
    await range.press('ArrowRight');
    assert(await water.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    await model.getByRole('button',{name:'Kontrollera trycken'}).click();
    assert.deepEqual(await tokens(model.locator('output')),['≈196kPa','≈296kPa']);
    await page.locator('#reset').click();
    assert.equal(await range.inputValue(),'0');
    await go(5);
    const heat=slide.locator('#review-heat');
    await heat.getByRole('button',{name:'På platån'}).click();
    assert.deepEqual(await tokens(heat.locator('output')),['30s','120°C']);
    assert.deepEqual(await heat.locator('[data-graph-math$="axis"] math').allTextContents(),['T(°C)','t(s)']);
    assert.notEqual(await heat.locator('#review-heat-segment').getAttribute('d'),'');
    assert.equal(await slide.locator('.step.open').count(),0);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').first().innerText(),/730/);
    assert.match(await slide.locator('.step.open').last().innerText(),/40.*kJ/s);
    await shot('platå-och-lösning');
    await page.locator('#reset').click();
    assert.equal(await heat.locator('output').innerText(),'');
    await go(7);
    assert.equal(await slide.locator('a[href="../../kapitel-6/repetition-infor-veckokoll-tryck/"]').count(),1);
  }
});
