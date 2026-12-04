const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'lutande-plan', date:'2026-04-28', pages:8,
  exercises:'466–475', bookPages:'s. 135', courseLink:true, labels:[/468–469/, /474–475/, /470–473/],
  async check({page, slide, go, shot}) {
    await go(2);
    const model = slide.locator('#incline-model'), select = model.getByRole('combobox');
    const along = model.locator('#slope-diagram-along'), across = model.locator('#slope-diagram-across');
    const show = model.getByRole('button',{name:'Visa tyngdkraftens komposanter'});
    assert(await along.isHidden());
    await select.selectOption('30');
    await show.click();
    assert(await along.isVisible());
    assert.match(await model.locator('output').innerText(),/5 N längs planet.*8,66 N/);
    const cartLine = await model.locator('#incline-edge').getAttribute('d');
    await select.selectOption('45');
    assert(await along.isHidden());
    await show.click();
    assert.notEqual(await model.locator('#incline-edge').getAttribute('d'),cartLine);
    assert.match(await model.locator('output').innerText(),/7,07 N längs planet.*7,07 N/);
    const vector = async arrow => {
      const line=arrow.locator('line');
      return line.evaluate(el=>['x','y'].map(axis=>Number(el.getAttribute(axis+'2'))-Number(el.getAttribute(axis+'1'))));
    };
    const [dx,dy]=await vector(along), [cx,cy]=await vector(across);
    assert(Math.abs(dx+cx)<1e-10);
    assert(Math.abs(dy+cy-61)<1e-10);
    await shot('tyngdens-komposanter');
    await page.locator('#reset').click();
    assert.equal(await select.inputValue(),'15');
    assert(await across.isHidden());
    await go(4);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/0,25.*0,49 N/s);
    await go(5);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/20,5°.*tan α.*0,37/s);
    await go(6);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(),/590 N/);
  }
});
