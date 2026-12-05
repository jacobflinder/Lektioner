const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'extra-tryck-och-gaser',date:'2026-09-23',pages:8,exercises:'601–648',bookPages:'s. 203, 212–213, 218–219 och 223',courseLink:true,
  labels:[/611–613/,/618 och 631 a/,/644 och 648 b/],bookRequirement:'tidigare tilldelade',
  async check({page,slide,go,shot}) {
    await go(3);
    const model=slide.locator('#extra-pressure-model'), sample=model.locator('#extra-pressure-point'), line=model.locator('#extra-pressure-line');
    const reveal=model.getByRole('button',{name:'Visa linje och lutning'});
    assert(await line.isHidden());
    await reveal.click();
    assert.match(await model.locator('output').innerText(),/1,96 kPa.*9,82 kPa\/m/);
    const initial=Number(await sample.getAttribute('cy'));
    await model.getByRole('combobox').selectOption('oil');
    assert(await line.isHidden());
    assert(Number(await sample.getAttribute('cy')) > initial);
    await reveal.click();
    assert.match(await model.locator('output').innerText(),/1,57 kPa.*7,86 kPa\/m/);
    await model.getByRole('slider').fill('4');
    assert.match(await model.locator('output').innerText(),/3,14 kPa.*7,86 kPa\/m/);
    await shot('lutning-och-densitet');
    await page.locator('#reset').click();
    assert(await line.isHidden());
  }
});
