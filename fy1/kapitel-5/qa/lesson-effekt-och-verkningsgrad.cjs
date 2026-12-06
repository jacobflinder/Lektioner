const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'effekt-och-verkningsgrad',date:'2026-05-29',pages:10,
  exercises:'525–532',bookPages:'s. 179',courseLink:true,labels:[/525 a, 526/,/527 och 532/,/530–532/],
  async check({page,slide,go,shot}) {
    await go(2);
    const lifts = slide.locator('#power-lifts'), time = lifts.getByRole('slider');
    const y = id => lifts.locator('#power-'+id).getAttribute('y');
    await time.fill('6');
    assert.equal(await y('fast'),'26');
    assert.equal(await y('slow'),'81.5');
    await lifts.getByRole('button',{name:'Jämför effekterna'}).click();
    assert.match(await lifts.locator('output').innerText(),/dubbelt så stor medeleffekt/);
    await shot('samma-hojd-olika-tid');
    await time.fill('12');
    assert.equal(await y('fast'),await y('slow'));
    await page.locator('#reset').click();
    assert.equal(await time.inputValue(),'0');

    await go(6);
    const flow = slide.locator('#power-split'), split = flow.locator('#power-parts');
    const light = flow.getByRole('slider');
    assert(await split.isHidden());
    await flow.getByRole('button',{name:'Visa hur effekten fördelas'}).click();
    assert.match(await flow.locator('output').innerText(),/Ljus 4 W. Värme 6 W. Verkningsgrad 40 %/);
    await light.fill('7');
    assert(await split.isVisible());
    assert.equal(await flow.locator('output').innerText(),'');
    assert.deepEqual(await split.locator('rect').evaluateAll(rects=>rects.map(rect=>rect.width.baseVal.value)),[224,96]);
    await flow.getByRole('button',{name:'Visa hur effekten fördelas'}).click();
    assert.match(await flow.locator('output').innerText(),/Ljus 7 W. Värme 3 W. Verkningsgrad 70 %/);
    const widths = await split.locator('rect').evaluateAll(rects=>rects.map(rect=>rect.width.baseVal.value));
    assert.deepEqual(widths,[224,96]);
    await shot('ljus-och-varme');

    await go(7);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(),/94 %/);
    await shot('hissens-verkningsgrad');
  }
});
