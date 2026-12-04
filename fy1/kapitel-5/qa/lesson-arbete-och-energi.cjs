const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5', slug:'arbete-och-energi', date:'2026-05-19', pages:10,
  exercises:'501–514', bookPages:'s. 167', courseLink:true, labels:[/502–504/, /507–512/, /513–514/],
  async check({page, slide, go, shot}) {
    await go(4);
    const model=slide.locator('#work-model'), area=model.locator('#work-area');
    const show=model.getByRole('button',{name:'Visa arean och arbetet'});
    assert((await model.locator('svg').textContent()).includes('s (m)'));
    assert(!(await model.locator('svg').textContent()).includes('t (s)'));
    assert(await area.isHidden());
    await show.click();
    const triangle=await area.getAttribute('points');
    assert.match(await model.locator('output').innerText(),/Triangel.*1,125 J/);
    await shot('fjadermedkraft-och-area');
    await model.getByRole('combobox').selectOption('constant');
    assert(await area.isHidden());
    await show.click();
    assert.notEqual(await area.getAttribute('points'),triangle);
    assert.match(await model.locator('output').innerText(),/Rektangel.*2,25 J/);
    await page.locator('#reset').click();
    assert(await area.isHidden());
    await go(8);
    await slide.getByRole('button',{name:'Båda kräver samma arbete'}).click();
    await slide.getByRole('button',{name:'Visa återkoppling'}).click();
    assert.match(await slide.locator('.feedback').innerText(),/Rätt.*Höjdskillnaden är densamma/);
  }
});
