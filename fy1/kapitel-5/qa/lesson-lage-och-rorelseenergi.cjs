const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter:'kapitel-5',slug:'lage-och-rorelseenergi',date:'2026-05-26',pages:10,
  exercises:'515–524',bookPages:'s. 174',courseLink:true,labels:[/515 a och 523/,/517, 519 och 521/,/518, 520, 522 och 524/],
  async check({page,slide,go,shot}) {
    await go(5);
    const cars = slide.locator('#speed-energy'), values = cars.locator('#comparison-bars');
    assert(await values.isHidden());
    await cars.getByRole('slider').fill('180');
    assert(await values.isHidden());
    await cars.getByRole('button',{name:'Visa energistaplarna'}).click();
    assert(await values.isVisible());
    assert.equal(await values.locator('#comparison-energy-bar').getAttribute('width'),'256');
    assert.match(await cars.locator('output').innerText(),/4 gånger/);
    await shot('dubbel-fart');
    await page.locator('#reset').click();
    assert(await values.isHidden());
    assert.equal(await cars.getByRole('slider').inputValue(),'90');

    await go(6);
    const fall = slide.locator('#fall-energy'), bars = fall.locator('#fall-bars');
    assert(await bars.isHidden());
    await fall.locator('#fall-track').click();
    assert.equal(await fall.getByRole('slider').inputValue(),'50');
    assert.equal(await fall.locator('#fall-position').getAttribute('cy'),'109.5');
    await fall.getByRole('button',{name:'Visa energin i figuren'}).click();
    assert.equal(await bars.locator('#fall-potential').getAttribute('height'),'45');
    assert.equal(await bars.locator('#fall-kinetic').getAttribute('height'),'45');
    await shot('energi-halvvags');
    await fall.getByRole('slider').fill('100');
    assert.match(await fall.locator('output').innerText(),/Lägesenergi 0 %. Rörelseenergi 100 %/);

    await go(7);
    for (let i=0;i<3;i++) await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(),/45 m\/s/);
    await go(8);
    assert.match(await slide.innerText(),/502\. Energiprincipen.*SOC-34458172/s);
  }
});
