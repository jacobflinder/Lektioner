const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'hastighet', date: '2026-02-03', pages: 11,
  exercises: '301–318', bookPages: 's. 50–51', bookRequirement: 'några uppgifter bland',
  labels: [/307, 310 och 311/, /301–306/, /307–312/],
  async check({ page, slide, go }) {
    await go(2);
    assert(await slide.locator('svg').isVisible());
    assert.equal(await slide.locator('.step.open').count(), 0);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /7 m.*5 m/s);
    await go(3);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    assert.equal(await slide.getByRole('link',{name:'PhET Vector Addition'}).getAttribute('href'),
      'https://phet.colorado.edu/en/simulations/vector-addition');
    await go(6);
    assert.equal(await slide.getByRole('link',{name:'Phyphox instruktion för ljudhastighet'}).getAttribute('href'),
      'https://phyphox.org/experiment/speed-of-sound/');
    await go(7);
    assert.match(await slide.innerText(), /10,0 m.*103,4 km\/h/s);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /28,72.*0,35/s);
    await go(8);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /58,89.*0,28/s);
    await go(9);
    assert.match(await slide.innerText(), /201c\. Hastighet.*SOC-38340531.*LRJ/s);
  }
});
