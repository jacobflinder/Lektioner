const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'extra-vagnens-energi',date:'2026-06-09',pages:8,
  exercises:'501–524',bookPages:'s. 167 och 174',courseLink:true,labels:[/510 och 523/,/521 och 523/,/522 och 524/],bookRequirement:'tidigare tilldelade',
  async check({slide,go,shot}) {
    await go(2);
    const graph = slide.locator('#cart-work'), shade = graph.locator('#cart-work-area');
    const show = graph.getByRole('button',{name:'Kontrollera arbetet'});
    assert(await shade.isHidden());
    await show.click();
    assert.deepEqual(await graph.locator('output math').allTextContents(),['8J']);
    const small = await shade.getAttribute('points');
    await graph.getByRole('combobox').selectOption('8');
    assert(await shade.isVisible());
    assert.notEqual(await shade.getAttribute('points'),small);
    assert.equal(await graph.locator('output').innerText(),'');
    await show.click();
    assert.deepEqual(await graph.locator('output math').allTextContents(),['16J']);
    assert.notEqual(await shade.getAttribute('points'),small);
    await shot('kraft-och-arbete');
    await go(5);
    const hill = slide.locator('#cart-turn'), check = hill.getByRole('button',{name:'Kontrollera vändhöjd och fart'});
    await check.click();
    assert.deepEqual(await hill.locator('output math').allTextContents(),['2,83ms','0,41m']);
    await hill.getByRole('combobox').selectOption('8');
    assert(await hill.locator('#cart-turn-point').isVisible());
    assert.equal(await hill.locator('output').innerText(),'');
    await check.click();
    assert.deepEqual(await hill.locator('output math').allTextContents(),['4ms','0,81m']);
    await shot('vandpunkten');
  }
});
