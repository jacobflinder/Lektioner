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
    assert.match(await model.locator('output').innerText(), /Aluminium: 10 cm³ ger 27 g. Lutning 2,7 g\/cm³/);
    const firstY = Number(await point.getAttribute('cy'));
    const size = model.getByRole('slider');
    await size.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    assert.match(await model.locator('output').innerText(), /Aluminium: 20 cm³ ger 54 g. Lutning 2,7 g/);
    assert(Number(await point.getAttribute('cy')) < firstY);
    const aluminumEnd = Number(await line.getAttribute('y2'));
    await shot('aluminium');
    await model.getByRole('combobox').selectOption('water');
    assert(await point.isHidden());
    await model.getByRole('button', { name: 'Pröva i modellen' }).click();
    assert.match(await model.locator('output').innerText(), /Vatten: 20 cm³ ger 20 g. Lutning 1 g/);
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
