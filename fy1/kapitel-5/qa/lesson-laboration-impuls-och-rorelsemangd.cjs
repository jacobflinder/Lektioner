const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'laboration-impuls-och-rorelsemangd',date:'2026-09-02',pages:9,
  exercises:'Försök A och B',bookPages:'s. 185 och 193–194',workTitle:'Redovisa laborationen',bookRequirement:'Redovisa',courseLink:true,
  labels:[/Försök A.*542/,/543 och 554/,/Försök B.*555–556/],
  async check({page,slide,go,shot}) {
    await go(3);
    const plot = slide.locator('#lab-speed-sampling'), point = plot.getByRole('slider');
    const marker = plot.locator('#lab-graph-dot');
    await point.fill('2');
    assert.match(await plot.locator('output').innerText(),/0,362 m\/s/);
    const y = Number(await marker.getAttribute('cy'));
    await point.fill('4');
    assert.match(await plot.locator('output').innerText(),/0,255 m\/s/);
    assert(Number(await marker.getAttribute('cy')) > y);
    await shot('matpunkter');
    await go(4);
    await page.locator('#step').click(); await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().textContent(),/0,114/);
    await go(6);
    const model = slide.locator('#lab-collision'), type = model.getByRole('combobox');
    const check = model.getByRole('button',{name:'Kontrollera sluthastigheterna'});
    assert(await model.locator('#lab-collision-after').isHidden());
    await check.click();
    assert.match(await model.locator('output').innerText(),/A [-−]2,2 m\/s. B [-−]2,2 m\/s/);
    await type.selectOption('elastic');
    assert(await model.locator('#lab-collision-after').isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    await check.click();
    assert.match(await model.locator('output').innerText(),/A [-−]9,4 m\/s. B 2,6 m\/s/);
    await shot('datorlab-elastisk-stot');
  }
});
