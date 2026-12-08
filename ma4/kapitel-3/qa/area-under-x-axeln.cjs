'use strict';

const assert = require('node:assert/strict');
const { verifyLesson, semanticText } = require('../../kapitel-2/qa/verify-lesson.cjs');

const modelCases = [
  { b: 1, integral: '1,5', positive: '1,5', negative: '0', total: '1,5' },
  { b: 2, integral: '2', positive: '2', negative: '0', total: '2' },
  { b: 3, integral: '1,5', positive: '2', negative: '0,5', total: '2,5' },
  { b: 4, integral: '0', positive: '2', negative: '2', total: '4' },
  { b: 5, integral: '−2,5', positive: '2', negative: '4,5', total: '6,5' }
];

async function inspectModel(slide) {
  const page = slide.page();
  const control = slide.locator('#ovre-grans');
  assert.equal(await control.inputValue(), '1');
  assert.equal(await slide.locator('label[for=ovre-grans]').textContent(), 'b – övre integrationsgräns');
  const model = slide.locator('.math-givens');
  assert.equal((await model.textContent()).replace(/\s/g, ''), 'f(x)=2−xI(b)=∫0b(2−x)dx=2b−b22');
  assert.ok(await model.evaluate(node => Boolean(
    node.compareDocumentPosition(document.getElementById('ovre-grans')) & Node.DOCUMENT_POSITION_FOLLOWING
  )));

  await control.focus();
  await control.press('Shift+Tab');
  await page.keyboard.press('Tab');
  assert.equal(await control.evaluate(node => document.activeElement === node), true);
  for (const { b, integral, positive, negative, total } of modelCases) {
    await control.selectOption(String(b));
    assert.equal(await slide.locator('#aktuellt-b').textContent(), String(b));
    assert.equal(await slide.locator('#integralvarde').textContent(), integral);
    assert.equal(await semanticText(slide.locator('#delareor')), `Över: ${positive} · Under: ${negative} · Total area: ${total}`);
    assert.equal(await slide.locator('#negativ-del').isVisible(), b > 2);

    const graph = await slide.locator('svg').evaluate(svg => {
      const get = selector => svg.querySelector(selector);
      const center = get('#granspunkt');
      const boundary = get('#ovre-linje');
      const coords = element => element.textContent.trim();
      const xTicks = [...svg.querySelectorAll('text[text-anchor="middle"]')];
      const yTicks = [...svg.querySelectorAll('text[text-anchor="end"]')];
      const value = (label, type) => Number((type === 'x' ? xTicks : yTicks)
        .find(el => coords(el) === String(label).replace('-', '−')).getAttribute(type));
      return {
        x: Number(center.getAttribute('cx')), y: Number(center.getAttribute('cy')),
        cutX: Number(boundary.getAttribute('x1')), cutY: Number(boundary.getAttribute('y1')),
        expectedX: value(document.getElementById('ovre-grans').value, 'x'),
        zeroY: Number(yTicks[0].getAttribute('y')) - 17,
        oneY: value(1, 'y') - 4,
        lowPolygon: (get('#negativ-del').getAttribute('points') || '').split(' ').filter(Boolean)
          .map(pair => pair.split(',').map(Number))
      };
    });
    const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < .04, `${actual} ≠ ${expected}`);
    close(graph.x, graph.expectedX);
    close(graph.x, graph.cutX);
    close(graph.zeroY, graph.cutY);
    close(graph.y, graph.zeroY - (2 - b) * (graph.zeroY - graph.oneY));
    if (b > 2) {
      assert.equal(graph.lowPolygon.length, 3);
      close(graph.lowPolygon[1][0], graph.x);
      close(graph.lowPolygon[1][1], graph.y);
      close(graph.lowPolygon[2][1], graph.zeroY);
    }
    if (b === 4 || b === 5) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const width = page.viewportSize().width;
      await page.screenshot({ path: `/tmp/ma4-area-under-x-axeln-qa/${width}-b-${b}.png`, fullPage: width < 1280 });
    }
  }

  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('flytta-gransen');
  assert.equal(await control.inputValue(), '1');
  assert.equal(await slide.locator('#negativ-del').isVisible(), false);
}

verifyLesson({
  slug: 'area-under-x-axeln',
  chapter: 'kapitel-3',
  route: ['start', 'helt-under', 'symmetri', 'flytta-gransen', 'balans', 'cosinus', 'medelvarde', 'din-tur', 'bokarbete', 'mal'],
  choices: {
    start: ['1', '2', /skillnaden mellan delareorna/, /motsatt tecken/],
    'helt-under': ['1', '3', /grafens läge/, /negativ på hela intervallet/],
    symmetri: ['1', '2', /områdenas storlek/, /samma storlek och motsatt tecken/],
    balans: ['1', '2', /samma bas och höjd/, /basen två och höjden två/],
    cosinus: ['2', '1', /skärningen med x-axeln/, /positiva till negativa/],
    medelvarde: ['1', '3', /delen under axeln är större/, /integralens värde negativt/]
  },
  answers: {
    'helt-under': [/∫13\(−2x\)dx=\[−x2\]13/, /\(−9\)−\(−1\)=−8/, /A=−\(−8\)=8/],
    symmetri: [/\(−1\)4/, /\(−14\)−\(−14\)=0/, /A=14\+14=12/],
    'flytta-gransen': [/b=2.*positivabidrag.*negativabidrag/],
    balans: [/b−2=2/, /b=4/, /∫04\(2−x\)dx=\[2x−x22\]04/, /\(8−8\)−0=0/],
    cosinus: [/I=2\+\(3−2\)=3/, /A=2−\(3−2\)=4−3/],
    medelvarde: [/m=−525=−12/],
    'din-tur': [/x=2/, /I=−163\+73=−3/, /A=163\+73=233/]
  },
  book: ['153–156', '3137–3141', '3142–3144', '3145–3146', 'samtliga uppgifter och deluppgifter'],
  async inspect(slide, id) {
    if (id === 'flytta-gransen') await inspectModel(slide);
    if (id === 'start') {
      const rules = (await slide.locator('.math-givens').textContent()).replace(/\s/g, '');
      assert.equal(rules, '∫abf(x)dx=Aöver−AunderA=Aöver+Aunder');
    }
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
