const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'kraftmoment-och-tyngdpunkt', date:'2026-05-05', pages:8,
  exercises:'476–487', bookPages:'s. 146–147', courseLink:true, labels:[/476–478/, /479–480/, /481 och 485/],
  async check({page, slide, go, shot}) {
    await go(2);
    const model = slide.locator('#moment-arm'), arm = model.locator('#perpendicular-arm');
    const show = model.getByRole('button',{name:'Visa momentarmen'});
    assert(await arm.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['0,3m','3Nm']);
    assert.match(await model.locator('output').innerText(),/medurs/);
    await model.locator('#moment-distance').selectOption('0.6');
    assert(await arm.isHidden());
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['0,6m','6Nm']);
    assert.match(await model.locator('output').innerText(),/medurs/);
    await model.locator('#moment-angle').selectOption('30');
    await show.click();
    assert.deepEqual(await model.locator('output math').allTextContents(),['0,3m','3Nm']);
    assert.match(await model.locator('output').innerText(),/medurs/);
    const dot = await arm.evaluate(el=>{
      const points=el.getAttribute('d').match(/[-\d.]+/g).map(Number);
      const force=el.closest('svg').querySelector('#moment-demo-main line');
      return (points[2]-points[0])*(Number(force.getAttribute('x2'))-Number(force.getAttribute('x1'))) +
        (points[3]-points[1])*(Number(force.getAttribute('y2'))-Number(force.getAttribute('y1')));
    });
    assert(Math.abs(dot)<1e-8);
    await shot('vinkelrat-momentarm');
    await model.locator('#moment-angle').selectOption('0');
    await show.click();
    assert(await arm.isHidden());
    assert.deepEqual(await model.locator('output math').allTextContents(),['0m','0Nm']);
    await go(4);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('0,48kg'))&&nodes.some(m=>m.querySelector('mfrac'))));
    await go(5);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('240N'))&&nodes.some(m=>m.querySelector('mfrac'))));

    const lessonUrl=page.url(), plan=new URL('../../planering/#v2026-20',lessonUrl).href;
    await page.goto(plan);
    const entry=page.locator('article[data-date="2026-05-12"]'), topics=entry.locator('.koll-point');
    assert.deepEqual(await topics.locator('summary strong').allTextContents(),['Kraftmoment','Momentjämvikt','Tyngdpunkt och stödyta']);
    await topics.first().locator('summary').click();
    await topics.last().locator('summary').click();
    assert.equal(await topics.locator('p:visible').count(),2);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
    for (const [index,destination] of [2,4,6].entries()) {
      await page.goto(plan);
      await topics.nth(index).locator('summary').click();
      await topics.nth(index).getByRole('link').click();
      await page.waitForURL(new URL('#bild-'+destination,lessonUrl).href);
      assert.equal(await slide.getAttribute('id'),'bild-'+destination);
    }
  }
});
