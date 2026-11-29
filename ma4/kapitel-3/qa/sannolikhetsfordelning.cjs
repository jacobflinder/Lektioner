'use strict';

const assert = require('node:assert/strict');
const { verifyLesson } = require('../../kapitel-2/qa/verify-lesson.cjs');

function probability(z) {
  const dx = z / 8192;
  let integral = 0;
  for (let index = 0; index < 8192; index++) {
    const x = (index + .5) * dx;
    integral += Math.exp(-.5 * x * x) / Math.sqrt(2 * Math.PI) * dx;
  }
  return integral.toFixed(4).replace('.', ',');
}

async function inspectNormal(slide) {
  const page = slide.page();
  const select = slide.getByLabel('b – övre gräns för massan (g)');
  assert.ok(await slide.locator('.modellvarde').evaluate(node =>
    Boolean(node.compareDocumentPosition(document.getElementById('ovre-sannolik')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  assert.equal(await select.inputValue(), '55');
  let previous = 0;
  for (const b of [55, 60, 65]) {
    await select.selectOption(String(b));
    assert.equal(await slide.locator('#ovre-gransvarde').textContent(), String(b));
    assert.equal(await slide.locator('#ovre-integralvarde').textContent(), String(b));
    assert.equal(await slide.locator('#sannolikhet').textContent(), probability((b - 50) / 5));
    assert.equal(await slide.locator('[data-b]:visible').count(), 1);
    const svg = slide.locator(`[data-b="${b}"] svg`);
    const points = (await svg.locator('polygon').getAttribute('points')).split(' ').map(pair => pair.split(',').map(Number));
    const [left, baseline] = points[0];
    const right = points.at(-1)[0];
    assert.equal(left, 220);
    assert.ok(Math.abs(right - (left + (b - 50) * 8.8)) < .015);
    assert.equal(points.at(-1)[1], baseline);
    assert.ok(right > previous);
    previous = right;
    if (b === 65) {
      const width = page.viewportSize().width;
      await page.screenshot({path:`/tmp/ma4-sannolikhetsfordelning-qa/${width}-normal-65.png`,fullPage:width<1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('normal');
  assert.equal(await select.inputValue(), '55');
}

verifyLesson({
  slug:'sannolikhetsfordelning', chapter:'kapitel-3',
  route:['start','tathet','normal','symmetri','intervall','svans','exponentiell','din-tur','bokarbete','mal'],
  choices:{
    start:['1','2',/hela intervallet/,/skuggade arean/],
    tathet:['1','2',/bas är 4/,/delat med två ger 1/],
    symmetri:['1','2',/lika stor area/,/dubbla 0,3413/i],
    intervall:['1','2',/gränserna för det intervall/,/börjar vid 37 g/],
    svans:['2','1',/börja med den högra halvan/i,/delen till höger|området till höger/],
    exponentiell:['1','2',/derivera/i,/gör derivatan positiv/]
  },
  answers:{
    tathet:[/\[x2−x216\]13/,/=12/,/50%/],
    normal:[/täthetenlägre/],
    symmetri:[/∫4555f\(x\)dx≈0,6827/],
    intervall:[/∫3747f\(x\)dx≈0,6450/,/64,5%/],
    svans:[/∫60∞f\(x\)dx/,/0,5−0,47725=0,02275/],
    exponentiell:[/≈0,2325/,/≈0,1353/],
    'din-tur':[/6·h=1/,/F\(2\)=∫02/,/23|16/,/50%/]
  },
  book:['168–173','3220–3224','3225–3228','3229','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) { if (id === 'normal') await inspectNormal(slide); }
}).catch(error => { console.error(error); process.exitCode = 1; });
