const assert = require('node:assert/strict');
const lesson = require('./chapter-check.cjs');

lesson({
  slug: 'storheter-och-enheter',
  date: '2026-01-30',
  pages: 8,
  exercises: '238–246',
  bookPages: 's. 40',
  labels: [/238/, /239–241 och 246/, /242 och 245/],
  async check({ slide, go }) {
    await go(2);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    assert.match(await slide.innerText(), /SI-storhet att mäta/);
    assert.match(await slide.innerText(), /svårare att mäta i klassrummet/);
    assert.match(await slide.innerText(), /Välj verktyg för minst fyra mätningar/);
    assert.match(await slide.innerText(), /minst fyra/);
    await go(3);
    assert.equal(await slide.getByRole('link', { name: 'Phyphox' }).getAttribute('href'), 'https://phyphox.org/');
    assert.match(await slide.innerText(), /Mät minst fyra storheter som ingår i SI/);
    assert.match(await slide.innerText(), /passande instrument/);
    assert.match(await slide.innerText(), /Längd.*Tid.*Massa.*Temperatur/s);
    assert.match(await slide.innerText(), /Fyra exempel på mätuppställningar/);
    assert.equal(await slide.getByRole('img', { name: /Fyra exempel på mätuppställningar/ }).count(), 1);
    assert.match(await slide.innerText(), /Upprepa en mätning/);
    await go(4);
    assert.deepEqual((await slide.locator('table math').allTextContents()).map(x=>x.replace(/\s/g,'')),['s=8,5cm','t=600s','m=200g','T=7°C']);
    await go(5);
    assert.match(await slide.innerText(), /Planera.*Genomför.*Analysera.*Presentera/s);
  }
});
