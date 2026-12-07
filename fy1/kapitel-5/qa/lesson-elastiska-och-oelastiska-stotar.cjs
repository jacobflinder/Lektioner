const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'elastiska-och-oelastiska-stotar',date:'2026-08-31',pages:10,
  exercises:'543–558',bookPages:'s. 193–194',courseLink:true,labels:[/548 och 551–554/,/550–551/,/555–556 och 558/],
  async check({page,slide,go,shot}) {
    await go(4);
    const model = slide.locator('#cart-collision'), outcome = model.locator('#cart-outcome');
    const show = model.getByRole('button',{name:'Visa farten och energin efter stöten'});
    assert(await outcome.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['−1,67ms','−1,67ms','−5kg·ms','37,5J','4,17J']);
    const inelasticBar = Number(await outcome.locator('#collision-ek-after').getAttribute('width'));
    await model.locator('#collision-kind').selectOption('bounce');
    assert(await outcome.isVisible());
    assert.equal(await model.locator('output').innerText(),'');
    assert(Math.abs(Number(await outcome.locator('#collision-ek-after').getAttribute('width'))-229)<1e-8,'elastic collision preserves kinetic energy');
    await show.click();
    assert.deepEqual((await model.locator('output math').allTextContents()).slice(-2),['37,5J','37,5J']);
    assert(Number(await outcome.locator('#collision-ek-after').getAttribute('width')) > inelasticBar);
    if(page.viewportSize().width===1280){
      await page.evaluate(()=>window.scrollTo(0,0));
      for(const selector of ['svg','#collision-case','#collision-kind','button','output']){
        const box=await model.locator(selector).boundingBox();
        assert(box && box.width>0 && box.height>0 && box.y>=0 && box.y+box.height<=800, 'Stötmodell utanför projektorvy: '+selector+' '+JSON.stringify(box));
      }
    }
    await shot('elastisk-stot');
    await model.locator('#collision-case').selectOption('equal');
    await show.click();
    assert.deepEqual((await model.locator('output math').allTextContents()).slice(0,2),['0ms','2ms']);
    await page.locator('#reset').click();
    assert(await outcome.isHidden());
    await go(8);
    assert.match(await slide.innerText(),/504\..*SOC-35682301/s);assert((await slide.locator('math').allTextContents()).includes('pföre=pefter'));
  }
});
