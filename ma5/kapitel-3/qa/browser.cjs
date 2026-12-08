'use strict';
const {sourceText}=require('../../qa/semantic-model-text.cjs');

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const sizes = [[390, 844], [768, 900], [1280, 800], [1920, 1080]];
const lessons = [
  { route: 'repetition', count: 9, work: /NOKflex 3101–3129/ },
  { route: 'implicit-derivering', count: 11, work: /Teams.*5011.*5012, 5013, 5014 och 5017/ },
  { route: 'partiell-integration', count: 11, work: /Teams.*Partiell integration/ },
  { route: 'substitution', count: 9, work: /Teams.*5074–5079/ }
];

async function layout(page, slide, label) {
  const clipped = await slide.evaluate(element => {
    const near = 2;
    const slideBounds = element.getBoundingClientRect();
    const viewport = document.documentElement.clientWidth;
    const shapes = [...element.querySelectorAll('math, .analys-figure, details[open] > .answer-body')];
    return shapes.filter(node => node.getClientRects().length &&
        (node.getBoundingClientRect().right > Math.min(slideBounds.right, viewport) + near ||
         node.scrollWidth > node.clientWidth + near))
      .map(node => node.textContent.trim().slice(0, 115));
  });
  assert.deepEqual(clipped, [], label);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2), label);
}

async function checkSecant(page) {
  await page.locator('#jump').selectOption('sekant');
  const model = page.locator('[data-secant]');
  const reveal = page.locator('#sekant .answer > summary');
  assert.equal(await model.isVisible(), false);
  await reveal.click();
  const range = model.locator('input');
  const point = model.locator('[data-point]');
  const line = model.locator('[data-line]');
  const output = model.locator('output');
  for (const [h, expected, x, y] of [
    [-10, '1', 40, 164], [-3, '1,7', 110, 147.34], [4, '2,4', 180, 97.36], [10, '3', 240, 28]
  ]) {
    await range.fill(String(h));
    assert.match(await sourceText(output), new RegExp(`lutning är ${expected}\\.`));
    assert(Math.abs(Number(await point.getAttribute('cx')) - x) < .02);
    assert(Math.abs(Number(await point.getAttribute('cy')) - y) < .02);
    const [x1, x2, y1, y2] = await Promise.all(['x1','x2','y1','y2'].map(key => line.getAttribute(key)));
    assert(Number(x1) <= x && x <= Number(x2));
    const graphSlope = (Number(y1) - Number(y2)) / 34 / ((Number(x2) - Number(x1)) / 100);
    assert(Math.abs(graphSlope - Number(expected.replace(',', '.'))) < .0001);
  }
  await range.fill('0');
  assert.match(await sourceText(output), /Tangentens lutning från gränsvärdet är 2/);
  assert.equal(await point.isVisible(), false);
  await model.getByRole('button', {name:'Återställ'}).click();
  assert.equal(await range.inputValue(), '6');
  await range.fill('-4');
  await reveal.click();
  await reveal.click();
  assert.equal(await range.inputValue(), '6');
}

async function checkLesson(browser, lesson, width, height, output) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 800 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  try {
    await page.goto(pathToFileURL(path.join(root, lesson.route, 'index.html')).href);
    const jump = page.locator('#jump');
    const ids = await jump.locator('option').evaluateAll(options => options.map(option => option.value));
    assert.equal(ids.length, lesson.count);
    assert(await page.locator('#previous').isDisabled());
    await page.locator('#next').focus();
    await page.keyboard.press('Enter');
    assert.equal(await jump.inputValue(), ids[1]);
    await page.getByRole('button', { name: 'Föregående' }).click();
    assert.equal(await jump.inputValue(), ids[0]);

    for (const classroom of [false, true]) {
      if (classroom) await page.locator('#mode').click();
      assert.equal(await page.locator('#mode').getAttribute('aria-pressed'), String(classroom));
      for (const id of ids) {
        const label = `${lesson.route} ${width} ${classroom ? 'classroom' : 'standard'} ${id}`;
        await jump.selectOption(id);
        const slide = page.locator('#' + id);
        assert.equal(await page.locator('.slide:visible').count(), 1);
        assert.equal(await slide.locator('details[open]').count(), 0, label);
        await layout(page, slide, label);
        for (const answer of await slide.locator('.answer > summary').all()) {
          await answer.click();
          await layout(page, slide, label);
        }
        if (classroom && width >= 1280) {
          for (const figure of await slide.locator('figure:visible').all()) {
            const bounds = await figure.boundingBox();
            assert(bounds.y + bounds.height <= height, label);
          }
        }
        if (output && classroom && ['sekant','regler','kombinera','kran','ellips','sinus','bestamd'].includes(id)) {
          const label = lesson.route.replace('/', '-') + '-' + width + '-' + id;
          await page.screenshot({path: path.join(output, label + '.png'), fullPage: true});
        }
      }
      assert(await page.locator('#next').isDisabled());
    }

    await jump.selectOption('arbete');
    const work = page.locator('#arbete');
    assert.match(await work.innerText(), lesson.work);
    const summary = work.getByText('Visa sammanfattningen');
    await summary.click();
    assert(await work.locator('details').evaluate(element => element.open));
    await summary.click();
    assert.equal(await work.locator('details').evaluate(element => element.open), false);
    if (lesson.route === 'repetition') {
      assert.match(await work.innerText(), /minst 3 av 5 nivåer/);
      await checkSecant(page);
    } else {
      assert.equal(await work.locator('a[href*="nokflex"]').count(), 0);
      assert.equal(await work.getByRole('link',{name:'Öppna Teams'}).count(), 1);
    }
    if (lesson.route === 'implicit-derivering') {
      await work.getByRole('button', { name: 'ledtråd till 5013' }).click();
      const ellipse = page.locator('#ellips');
      assert.equal(await ellipse.locator('.analys-tangent').isVisible(), false);
      await ellipse.locator('summary').click();
      assert.equal(await ellipse.locator('.analys-tangent').isVisible(), true);
      await ellipse.getByRole('button', { name: 'Tillbaka till eget arbete' }).click();
      assert.equal(await jump.inputValue(), 'arbete');
    }
    assert.deepEqual(errors, [], lesson.route);
  } finally {
    await page.close();
  }
}

(async () => {
  const output = process.env.ANALYS_SCREENSHOTS;
  if (output) await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    const links = await page.locator('main ol a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
    assert.deepEqual(links, ['repetition/', 'implicit-derivering/', 'partiell-integration/', 'substitution/']);
    await page.close();
    for (const lesson of lessons) {
      for (const [width, height] of sizes) {
        await checkLesson(browser, lesson, width, height, output);
        console.log(`OK ${lesson.route} ${width}×${height}`);
      }
    }
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
