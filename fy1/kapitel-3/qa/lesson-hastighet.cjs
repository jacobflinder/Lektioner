const assert = require('node:assert/strict');
const lesson = require('../../kapitel-2/qa/chapter-check.cjs');

lesson({
  chapter: 'kapitel-3', slug: 'hastighet', date: '2026-02-03', pages: 11,
  exercises: '301–318', bookPages: 's. 50–51', bookRequirement: 'några uppgifter bland',
  labels: [/307, 310 och 311/, /301–306/, /307–312/],
  async check({ page, slide, go, shot }) {
    await go(2);
    assert(await slide.locator('svg').isVisible());
    assert.equal(await slide.locator('.step.open').count(), 0);
    await page.locator('#step').click();
    const mathText=(await slide.locator('.step.open math').allTextContents()).map(s=>s.replace(/\s/g,''));assert(mathText.includes('3+4=7m')&&mathText.includes('5m'));
    await go(3);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    assert.equal(await slide.getByRole('link',{name:'PhET Vector Addition'}).getAttribute('href'),
      'https://phet.colorado.edu/en/simulations/vector-addition');
    assert(await slide.locator('#speed-vector-setup svg').isVisible());
    await shot('vektorer');
    await go(4);
    const train=slide.locator('#relative-train'), ground=train.locator('#train-ground');
    const direction=train.locator('select'), result=train.locator('output');
    assert(await ground.isHidden());
    assert.equal(await result.innerText(),'');
    await train.getByRole('button',{name:'Visa mot marken'}).click();
    assert.equal((await result.locator('math').textContent()).replace(/\s/g,''),'15+5=20ms');assert.equal(await result.locator('mfrac').count(),1);
    const forward=await train.locator('#train-ground-arrow').getAttribute('d');
    assert.match(forward,/^M138 155H258/);
    await shot('tag-framat');
    await direction.selectOption('-1');
    assert(await ground.isHidden());
    assert(await train.locator('#train-relative-backward').isVisible());
    await train.getByRole('button',{name:'Visa mot marken'}).click();
    assert.equal((await result.locator('math').textContent()).replace(/\s/g,''),'15−5=10ms');assert.equal((await train.locator('#train-ground-label math').textContent()).replace(/\s/g,''),'10ms');
    assert.match(await train.locator('#train-ground-arrow').getAttribute('d'),/^M138 155H198/);
    await shot('tag-bakat');
    await page.locator('#reset').click();
    assert(await ground.isHidden());
    assert.equal(await direction.inputValue(),'1');
    await go(6);
    assert(await slide.locator('#speed-sound-setup svg').isVisible());
    await shot('ljuduppstallning');
    assert.equal(await slide.getByRole('link',{name:'Phyphox instruktion för ljudhastighet'}).getAttribute('href'),
      'https://phyphox.org/experiment/speed-of-sound/');
    await go(7);
    const given=(await slide.locator('.body-copy math').allTextContents()).map(s=>s.replace(/\s/g,''));assert(given.includes('10,0m')&&given.includes('103,4kmh'));
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /28,72.*0,35/s);
    await go(8);
    await page.locator('#step').click();
    assert.match(await slide.locator('.step.open').innerText(), /58,89.*0,28/s);
    await go(9);
    assert.match(await slide.innerText(), /201c\. Hastighet.*SOC-38340531.*LRJ/s);
  }
});
