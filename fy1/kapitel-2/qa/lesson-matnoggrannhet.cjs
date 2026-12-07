const assert = require('node:assert/strict');
const lesson = require('./chapter-check.cjs');

lesson({
  slug: 'matnoggrannhet',
  date: '2026-01-27',
  pages: 9,
  exercises: '224–237',
  bookPages: 's. 34–35',
  labels: [/224/, /225–229/, /230.*232–237/s],
  async check({ page, slide, go, shot }) {
    await go(3);
    const model = slide.locator('#rounding-model');
    const interval = model.locator('#rounding-interval');
    const slider = model.getByRole('slider');
    assert(await interval.isHidden());
    assert.equal(await model.locator('output').innerText(), '');
    await model.getByRole('button', { name: 'Kontrollera avrundningen' }).click();
    assert(await interval.isVisible());
    assert.deepEqual((await model.locator('output math').allTextContents()).map(x=>x.replace(/\s/g,'')),['15,49kg','15kg']);
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    assert.deepEqual((await model.locator('output math').allTextContents()).map(x=>x.replace(/\s/g,'')),['15,50kg','16kg']);
    await shot('inkluderad-grans');
    await slider.fill('1649');
    assert.deepEqual((await model.locator('output math').allTextContents()).map(x=>x.replace(/\s/g,'')),['16,49kg','16kg']);
    await slider.fill('1650');
    assert.deepEqual((await model.locator('output math').allTextContents()).map(x=>x.replace(/\s/g,'')),['16,50kg','17kg']);
    assert.equal(await interval.locator('circle').nth(1).getAttribute('stroke'), '#197551');
    await shot('oppen-grans');
    await page.locator('#reset').click();
    assert(await interval.isHidden());
    assert.equal(await slider.inputValue(), '1549');
    assert.equal((await model.locator('#rounding-value math').textContent()).replace(/\s/g,''),'15,49kg');
    await go(1);
    const ruler=slide.locator('#precision-ruler');
    await ruler.locator('button').click();
    assert.equal((await ruler.locator('output math').textContent()).replace(/\s/g,''),'6cm');
    await ruler.locator('select').selectOption('fine');
    await ruler.locator('button').click();
    assert.equal((await ruler.locator('output math').textContent()).replace(/\s/g,''),'6,4cm');

    await go(6);
    assert.equal(await slide.locator('.step.open').count(), 0);
    await page.locator('#step').click();
    assert.match(await slide.innerText(), /5 427,76/);
    assert.match(await slide.innerText(), /5 668,96/);
    await page.locator('#step').click();
    assert.match(await slide.innerText(), /0,078\s*±\s*0,004/s);
    assert.equal(await slide.locator('math mn > *').count(),0,'MathML-tal får inte innehålla andra matematiknoder');
    await go(7);
    await page.locator('#step').click();
    const grouped=slide.locator('.step.open .chapter-math math').last();
    assert.equal((await grouped.textContent()).replace(/\s/g,''),'m=(13,9±1,4)kg');
    const line=await grouped.evaluate(el=>[...el.querySelectorAll('mn,mo')].filter(n=>['13,9','±','1,4'].includes(n.textContent)).map(n=>n.getBoundingClientRect().top));
    assert.equal(line.length,3);assert(Math.max(...line)-Math.min(...line)<8,'Felmarginialens tal ska ligga på samma rad');
    await shot('felmarginal-sammanhallande');
    await go(9);
    for (let index = 0; index < 3; index++) await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').last().innerText(), /0,062\s*±\s*0,004/s);
    assert.equal(await slide.locator('math mn > *').count(),0);
  }
});
