const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'bokarbete-arbete-och-energi',date:'2026-05-22',pages:8,
  exercises:'501–514',bookPages:'s. 167',courseLink:true,labels:[/502–504/,/510 a–b/,/507–509/],
  async check({page,slide,go,shot}) {
    await go(2);
    const model = slide.locator('#review-pull'), line = model.locator('#review-force');
    const input = model.getByRole('slider'), button = model.getByRole('button');
    assert.equal(await line.getAttribute('y2'),'121');
    await input.fill('60');
    assert(Number(await line.getAttribute('y2')) < 121);
    assert(await model.locator('#review-projection').isHidden());
    await button.click();
    assert.match(await model.locator('output').innerText(),/Fₛ = 10 N\. W = 30 J/);
    assert(await model.locator('#review-projection').isVisible());
    await shot('vrid-dragkraften');
    await input.fill('90');
    assert.equal(await line.getAttribute('x1'),await line.getAttribute('x2'));
    await button.click();
    assert.match(await model.locator('output').innerText(),/W = 0 J/);
    await page.locator('#reset').click();
    assert.equal(await input.inputValue(),'0');
    assert.equal(await button.getAttribute('aria-expanded'),'false');

    await go(3);
    const spring = slide.locator('#review-spring'), area = spring.locator('#review-spring-area');
    assert(await area.isHidden());
    await spring.getByRole('button',{name:'Markera arean'}).click();
    assert(await area.isVisible());
    assert.match(await spring.locator('output').innerText(),/1,6 J/);
    await shot('arbete-i-fjadergrafen');
    await go(7);
    assert.match(await slide.innerText(),/Fotografera hela din lösning på 510 a–b/);
  }
});
