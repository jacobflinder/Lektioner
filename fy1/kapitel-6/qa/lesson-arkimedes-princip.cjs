const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'arkimedes-princip',date:'2026-09-14',pages:10,exercises:'625–639',bookPages:'s. 218–219',courseLink:true,
  labels:[/625, 626 a–b/,/632, 634–635/,/626 c, 627–629/],
  async check({page,slide,go,shot}) {
    await go(4);
    const model=slide.locator('#immersion-model'), share=model.getByRole('slider');
    const lift=model.locator('#immersion-force');
    await share.fill('50');
    assert(await lift.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    const width=async id=>Number(await model.locator('#immersion-'+id+'-bar').getAttribute('width'));
    assert(await model.locator('#immersion-meter-bars').isVisible());
    assert(Math.abs(await width('scale')-132*4.91/15)<1e-8);
    assert(Math.abs(await width('sensor')-132*9.82/15)<1e-8);
    assert.equal(await lift.locator('path').getAttribute('d'),'M190 130V110.36');
    await model.getByRole('button',{name:'Kontrollera kraftvärdena'}).click();
    assert(await lift.isVisible());
    assert.match(await model.locator('output').innerText(),/4,91 N.*9,82 N.*4,91 N/);
    assert.equal(await model.locator('#immersion-block').getAttribute('y'),'104');
    await share.fill('100');
    assert(Math.abs(await width('scale')-132*9.82/15)<1e-8);
    assert(Math.abs(await width('sensor')-132*4.91/15)<1e-8);
    assert(await lift.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    await model.getByRole('button',{name:'Kontrollera kraftvärdena'}).click();
    assert.match(await model.locator('output').innerText(),/9,82 N.*4,91 N.*9,82 N/);
    assert.equal(await model.locator('#immersion-block').getAttribute('y'),'130');
    await shot('kula-och-vag');
    await page.locator('#reset').click();
    assert(await lift.isHidden());
    assert.equal(await share.inputValue(),'0');
    assert(await model.locator('#immersion-meter-bars').isHidden());
    await go(8);
    assert.match(await slide.innerText(),/604\. Arkimedes princip mm.*SOC-35909611/s);
  }
});
