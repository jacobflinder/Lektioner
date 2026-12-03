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
    await go(3);
    assert.equal(await slide.getByRole('link', { name: 'Phyphox' }).getAttribute('href'), 'https://phyphox.org/');
    assert.match(await slide.innerText(), /Längd.*Tid.*Massa.*Temperatur/s);
    assert.match(await slide.innerText(), /Upprepa en mätning/);
    await go(4);
    assert.match(await slide.innerText(), /8,5 cm.*600 s.*200 g.*7 °C/s);
    await go(5);
    assert.match(await slide.innerText(), /Planera.*Genomför.*Analysera.*Presentera/s);
  }
});
