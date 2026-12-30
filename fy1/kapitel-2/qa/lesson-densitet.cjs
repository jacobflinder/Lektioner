const assert = require('node:assert/strict');
const lesson = require('./chapter-check.cjs');

lesson({
  slug: 'densitet',
  date: '2026-01-23',
  pages: 11,
  exercises: '214–223',
  bookPages: 's. 28',
  labels: [/214 och 217/, /215–216/, /219/],
  async check({ page, slide, go, shot }) {
    await go(8);
    assert.match(await slide.innerText(), /Enskilt.*Par.*Alla/s);
    const model = slide.locator('#density-model');
    const line = model.locator('#density-line');
    const point = model.locator('#density-point');
    assert(await line.isHidden());
    assert(await point.isHidden());
    assert.equal(await model.locator('output').innerText(), '');
    await model.getByRole('button', { name: 'Pröva i modellen' }).click();
    assert(await line.isVisible());
    assert(await point.isVisible());
    const values=async()=>model.locator('output math').allTextContents().then(a=>a.map(x=>x.replace(/\s/g,'')));
    assert.deepEqual(await values(), ['10cm3','27g','2,7g/cm3']);
    assert.equal(await model.locator('output mfrac').count(),0);
    assert.equal(await model.locator('#density-volume-value math msup').count(),1);
    assert.equal(await model.locator('svg foreignObject math').count(),14);
    assert.deepEqual(await model.locator('[data-density-tick="x"] math').allTextContents(),['0','10','20','30','40','50']);
    assert.deepEqual(await model.locator('[data-density-tick="y"] math').allTextContents(),['0','30','60','90','120','150']);
    const firstY = Number(await point.getAttribute('cy'));
    const size = model.getByRole('slider');
    await size.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await values(), ['20cm3','54g','2,7g/cm3']);
    assert(Number(await point.getAttribute('cy')) < firstY);
    const aluminumEnd = Number(await line.getAttribute('y2'));
    await shot('aluminium');
    await model.getByRole('combobox').selectOption('water');
    assert(await point.isHidden());
    await model.getByRole('button', { name: 'Pröva i modellen' }).click();
    assert.deepEqual(await values(), ['20cm3','20g','1g/cm3']);
    assert(Number(await line.getAttribute('y2')) > aluminumEnd);
    await size.fill('0');
    assert.equal(Number(await point.getAttribute('cy')), Number(await line.getAttribute('y1')));
    assert.equal(Number(await point.getAttribute('cx')), Number(await line.getAttribute('x1')));
    await shot('vatten');
    await page.locator('#reset').click();
    assert(await line.isHidden());
    assert.equal(await size.inputValue(), '10');

    await go(9);
    assert.match(await slide.innerText(), /metallvikter, linjal och våg/);
    assert.equal(await slide.getByRole('link', { name: 'Bestäm densitet med regression med Desmos' }).getAttribute('href'),
      'https://youtu.be/_KYfeXgzp3c');
  }
});
