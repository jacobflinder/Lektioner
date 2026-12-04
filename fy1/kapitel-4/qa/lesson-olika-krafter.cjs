const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-4', slug:'olika-krafter', date:'2026-03-13', pages:9,
  exercises:'Station 1–10', bookPages:'station 1–10', bookRequirement:null,
  workTitle:'Redovisa station 1–10', courseLink:true, labels:[/Station 1–4/, /Station 2–4 och 7–8/, /Station 5–10/],
  async check({page, slide, go, shot}) {
    await go(3);
    const model = slide.locator('#spring-lab'), slider = model.getByRole('slider');
    const normal = model.locator('#spring-block-normal'), spring = model.locator('#spring-block-spring');
    assert(await normal.isHidden());
    await model.getByRole('button', {name:'Visa kraftpilarna'}).click();
    assert(await normal.isVisible());
    assert.match(await model.locator('output').innerText(), /Fjäderkraft 20 N.*Normalkraft 10 N/);
    await shot('klossens-krafter');
    await slider.fill('30');
    assert(await normal.isHidden());
    assert(await spring.isVisible());
    assert.match(await model.locator('output').innerText(), /Normalkraft 0 N/);
    await slider.fill('0');
    assert(await spring.isHidden());
    assert(await normal.isVisible());
    await page.locator('#reset').click();
    assert.equal(await slider.inputValue(),'20');
    assert(await normal.isHidden());
    await go(8);
    assert(await slide.getByRole('link',{name:/extra övning/i}).isVisible());
  }
});
