'use strict';
const {sourceText}=require('../../../qa/semantic-model-text.cjs');

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const sizes = [[390, 844], [768, 900], [1280, 800], [1920, 1080]];
const lessons = [
  { route: 'direkta', slideCount: 8, tasks: '2301–2311' },
  { route: 'indirekta', slideCount: 9, tasks: '2312–2324' },
  { route: 'induktion', slideCount: 9, tasks: '2401–2413' },
  { route: 'induktion/exempel', slideCount: 6 }
];

async function layout(page, slide, label) {
  const clipped = await slide.evaluate(element => {
    const near = 2;
    const slideBounds = element.getBoundingClientRect();
    const viewport = document.documentElement.clientWidth;
    const shapes = [...element.querySelectorAll('math, .proof-model, details[open] > .answer-body')];
    return shapes.filter(node => node.getClientRects().length &&
        (node.getBoundingClientRect().right > Math.min(slideBounds.right, viewport) + near ||
         node.scrollWidth > node.clientWidth + near))
      .map(node => node.textContent.trim().slice(0, 115));
  });
  assert.deepEqual(clipped, [], label);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2), label);
}

async function checkInduction(page) {
  await page.locator('#jump').selectOption('princip');
  const slide = page.locator('#princip');
  const model = slide.locator('[data-induction]');
  const reveal = slide.locator('.answer > summary');
  const next = model.locator('[data-prove-next]');
  const reset = model.locator('[data-reset-proof]');
  const cases = model.locator('[data-case]');
  const output = model.locator('output');
  assert.equal(await model.isVisible(), false);
  await reveal.click();
  const messages = ['Basfallet P(0) är visat.', 'P(0) är visat och induktionssteget ger P(1).',
    'P(1) är visat och induktionssteget ger P(2).', 'P(2) är visat och induktionssteget ger P(3). Regeln gäller vidare.'];
  assert.equal(await model.locator('[data-case]:visible').count(), 4);
  for (const [index, message] of messages.entries()) {
    await next.click();
    assert.equal(await model.locator('[data-proved]').count(), index + 1);
    assert.equal(await sourceText(cases.nth(index)), `P(${index}) ✓`);
    assert.equal(await sourceText(output), message);
  }
  assert(await next.isDisabled());
  await reset.click();
  assert.equal(await model.locator('[data-proved]').count(), 0);
  assert(await next.isEnabled());
  await next.click();
  await reveal.click();
  await reveal.click();
  assert.equal(await model.locator('[data-proved]').count(), 0);

  await page.locator('#jump').selectOption('summa');
  assert.equal(await page.locator('#summa .task').isVisible(), true);
  assert.equal(await page.locator('#summa .answer-body').isVisible(), false);
  await page.locator('#summa .answer > summary').click();
  assert.match(await page.locator('#summa .answer-body').innerText(), /gamla summan/);
  assert.equal(await page.locator('#summa .answer-body math munderover').count(), 3);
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
    assert.equal(ids.length, lesson.slideCount);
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
        const answer = slide.locator('.answer > summary');
        if (await answer.count()) {
          await answer.click();
          const steps = slide.locator('.proof-steps > details > summary');
          for (const step of await steps.all()) await step.click();
          await layout(page, slide, label);
        }
        if (classroom && width >= 1280 && await slide.locator('[data-induction]').count()) {
          const figure = await slide.locator('[data-induction]').boundingBox();
          assert(figure.y + figure.height <= height, label);
        }
        if (output && classroom && ['princip', 'summa', 'roten', 'produkten', 'delbarhet'].includes(id)) {
          const label = lesson.route.replace('/', '-') + '-' + width + '-' + id;
          await page.screenshot({path: path.join(output, label + '.png'), fullPage: true});
        }
      }
      assert(await page.locator('#next').isDisabled());
    }

    if (lesson.tasks) {
      await jump.selectOption('arbete');
      const work = page.locator('#arbete');
      assert.match(await work.innerText(), new RegExp(lesson.tasks));
      assert.match(await work.innerText(), /minst 3 av 5 nivåer/);
      const summary = work.getByText('Visa sammanfattningen');
      await summary.click();
      assert(await work.locator('details').evaluate(element => element.open));
      await summary.click();
      assert.equal(await work.locator('details').evaluate(element => element.open), false);
    } else {
      assert.equal(await jump.locator('option').filter({ hasText: /Exempel [1-5]/ }).count(), 5);
      await jump.selectOption('rekursion-2');
      const example = page.locator('#rekursion-2');
      await example.locator('.answer > summary').click();
      assert.equal(await example.locator('.proof-steps > details[open]').count(), 0);
      await example.getByText('3. Induktionssteg').click();
      assert.equal(await example.locator('.proof-steps > details[open]').count(), 1);
    }
    if (lesson.route === 'induktion') await checkInduction(page);
    assert.deepEqual(errors, [], lesson.route);
  } finally {
    await page.close();
  }
}

(async () => {
  const output = process.env.BEVIS_SCREENSHOTS;
  if (output) await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    const links = await page.locator('main ol a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
    assert.deepEqual(links, ['direkta/', 'indirekta/', 'induktion/']);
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
