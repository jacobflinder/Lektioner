const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-6',slug:'tryck',date:'2026-09-09',pages:10,exercises:'601–610',bookPages:'s. 203 och 212–213',courseLink:true,
  labels:[/601–610/,/611–614/,/623–624/],
  async check({page,slide,go,shot}) {
    await go(2);
    const area=slide.locator('#contact-model'), select=area.getByRole('combobox');
    const reveal=area.getByRole('button',{name:'Visa trycket'});
    await reveal.click();
    assert.match(await area.locator('output').innerText(),/20 cm² ger 40 kPa/);
    const w=Number(await area.locator('#contact-plate').getAttribute('width'));
    await select.selectOption('40');
    assert(Number(await area.locator('#contact-plate').getAttribute('width')) > w);
    assert.equal(await area.locator('output').innerText(),'');
    await reveal.click();
    assert.match(await area.locator('output').innerText(),/40 cm² ger 20 kPa/);
    await shot('samma-kraft-dubbel-area');
    await go(4);
    const water=slide.locator('#water-pressure');
    assert(await water.locator('#pressure-bars').isHidden());
    await water.getByRole('combobox').selectOption('3');
    assert(await water.locator('#pressure-bars').isVisible());
    assert.equal(await water.locator('output').innerText(),'');
    const width=async id=>Number(await water.locator('#pressure-'+id).getAttribute('width'));
    assert(Math.abs(await width('liquid-a')-300*29.46/170)<1e-8);
    assert.equal(await width('liquid-a'),await width('liquid-b'));
    assert.equal(await width('surface-a'),await width('surface-b'));
    assert(Math.abs(await width('surface-a')-300*101.3/170)<1e-8);
    for (const id of ['pressure-a','pressure-b']) assert.equal(await water.locator('#'+id).getAttribute('cy'),'112');
    await water.getByRole('button',{name:'Kontrollera tryckvärdena'}).click();
    assert.match(await water.locator('output').innerText(),/29,46 kPa.*130,76 kPa/);
    await shot('samma-djup-samma-tryck');
    await water.getByRole('combobox').selectOption('6');
    assert.equal(await water.locator('output').innerText(),'');
    assert(Math.abs(await width('liquid-a')-300*58.92/170)<1e-8);
    assert(await water.locator('#pressure-bars').isVisible());
    await page.locator('#reset').click();
    assert.equal(await water.getByRole('combobox').inputValue(),'1');
    assert(await water.locator('#pressure-bars').isHidden());
    await go(8);
    assert.match(await slide.innerText(),/601\. Tryck, lufttryck, vätsketryck.*SOC-41558807/s);
    await go(9);
    assert.match(await slide.innerText(),/601–610 och 611–624/);
    const coursePlan=new URL('../../planering/#v2026-37',page.url()).href;
    await page.goto(coursePlan);
    assert.match(await page.locator('article[data-date="2026-09-09"]').textContent(),/611–624/);
  }
});
