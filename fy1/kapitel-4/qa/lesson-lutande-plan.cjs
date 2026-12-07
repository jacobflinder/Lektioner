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
    assert.deepEqual(await model.locator('output math').allTextContents(),['10N','5N','8,66N','Fn=8,66N']);
    const cartLine = await model.locator('#incline-edge').getAttribute('d');
    await select.selectOption('45');
    assert(await along.isHidden());
    await show.click();
    assert.notEqual(await model.locator('#incline-edge').getAttribute('d'),cartLine);
    assert.deepEqual(await model.locator('output math').allTextContents(),['10N','7,07N','7,07N','Fn=7,07N']);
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
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('0,25')&&m.querySelector('mfrac'))&&nodes.some(m=>m.textContent.includes('0,49N'))));
    await go(5);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('20,5°'))&&nodes.some(m=>m.textContent.includes('tanα≈0,37'))));
    await go(6);
    await page.locator('#step').click();
    assert(await slide.locator('.step.open math').evaluateAll(nodes=>nodes.some(m=>m.textContent.includes('590N'))));
  }
});
