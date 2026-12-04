const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'tyngdkraft-och-normalkraft', date:'2026-03-31', pages:9,
  exercises:'433–440 och 441–447', bookPages:'s. 113 och 117–118', courseLink:true,
  labels:[/433–440/, /441–446/, /442–447/],
  async check({page, slide, go, shot}) {
    await go(3);
    const model = slide.locator('#support-case');
    const cup = model.locator('#support-forces-cup-up'), table = model.locator('#support-forces-table-weight');
    const show = model.getByRole('button',{name:'Visa krafterna'});
    assert(await cup.isHidden());
    await show.click();
    assert(await cup.isVisible());
    assert(await table.isHidden());
    await model.getByRole('combobox').selectOption('table');
    assert(await cup.isHidden());
    await show.click();
    assert(await table.isVisible());
    assert(await model.locator('#support-forces-left').isVisible());
    assert.match(await model.locator('output').innerText(),/Golvets två stödkrafter/);
    await shot('bordets-krafter');
    await page.locator('#reset').click();
    assert(await table.isHidden());
    await go(4);
    assert.match(await slide.innerText(),/403\. Krafter i vardagen.*SOC-39702713/s);
    await go(5);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/2,0 N/);
    await go(6);
    await page.locator('#step').click();
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(),/0,98 N/);

    const lessonUrl = page.url();
    const plan = new URL('../../planering/#v2026-16',lessonUrl).href;
    const cases = [
      ['Tröghetslagen','newtons-forsta-lag',4],
      ['Kraftlagen','newtons-andra-lag',3],
      ['Newtons tredje lag','newtons-tredje-lag',2],
      ['Tyngdkraft','tyngdkraft-och-normalkraft',2],
      ['Normalkraft','tyngdkraft-och-normalkraft',3]
    ];
    await page.goto(plan);
    const check = page.locator('article[data-date="2026-04-17"]');
    const topics = check.locator('.koll-point');
    assert.deepEqual(await topics.locator('summary strong').allTextContents(),cases.map(([title])=>title));
    await topics.first().locator('summary').click();
    await topics.last().locator('summary').click();
    assert.equal(await topics.locator('p:visible').count(),2);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth + 1));
    for (const [title,slug,destination] of cases) {
      await page.goto(plan);
      const topic = topics.filter({has:page.getByText(title,{exact:true})});
      await topic.locator('summary').click();
      await topic.getByRole('link').click();
      await page.waitForURL(new URL('../' + slug + '/#bild-' + destination,lessonUrl).href);
      assert.equal(await slide.getAttribute('id'),'bild-' + destination);
    }
  }
});
