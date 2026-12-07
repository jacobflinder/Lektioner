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
    assert.deepEqual(await plot.locator('output math').allTextContents(),['0,362ms']);
    const y = Number(await marker.getAttribute('cy'));
    await point.fill('4');
    assert.deepEqual(await plot.locator('output math').allTextContents(),['0,255ms']);
    assert(Number(await marker.getAttribute('cy')) > y);
    await shot('matpunkter');
    await go(4);
    await page.locator('#step').click(); await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().textContent(),/0,114/);
    await go(6);
    const model = slide.locator('#lab-collision'), type = model.getByRole('combobox');
    const check = model.getByRole('button',{name:'Kontrollera sluthastigheterna'});
    for (const [id,path] of [['lab-before-a-arrow','M123 57h35'],['lab-before-b-arrow','M285 57h-49']]) {
      const arrow=model.locator('#'+id); assert.equal(await arrow.getAttribute('d'),path);
      assert.equal(await arrow.getAttribute('marker-end'),'url(#lab-collision-arrow)');
      assert.notEqual(await arrow.evaluate(el=>getComputedStyle(el).markerEnd),'none');
    }
    assert(await model.locator('#lab-collision-after').isHidden());
    await check.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['−2,2ms','−2,2ms']);
    await type.selectOption('elastic');
    assert(await model.locator('#lab-collision-after').isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    await check.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['−9,4ms','2,6ms']);
    await shot('datorlab-elastisk-stot');
  }
});
