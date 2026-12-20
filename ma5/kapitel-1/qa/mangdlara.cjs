'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const chapters = [
  { slug: 'mangder-grundbegrepp', count: 10, book: '1201–1213', nok: '3388', levels: [1, 3, 3, 1] },
  { slug: 'mangdoperatorer', count: 9, book: '1214–1222', nok: '3389' },
  { slug: 'venndiagram', count: 9, book: '1223–1230', nok: '3390' },
];
const sizes = [[390, 844], [768, 900], [1280, 800], [1920, 1080]];
const screenshots = process.env.MA5_SCREENSHOTS || path.join(os.tmpdir(), 'ma5-mangdlara-qa');

async function choose(page, id) {
  await page.locator('#jump').selectOption(id);
  assert.equal(await page.locator('.slide:visible').getAttribute('id'), id);
}

async function assertLayout(page, caption) {
  const clipped = await page.locator('.slide:visible').evaluate(slide => {
    const content = [...slide.querySelectorAll('math, .venn, .region, .circle-name, figure, button')];
    const visible = content.filter(item => item.getClientRects().length);
    return visible.find(item => {
      const itemRect = item.getBoundingClientRect();
      if (itemRect.left < -1 || itemRect.right > window.innerWidth + 1) return true;
      if (item.matches('math') && itemRect.width > slide.clientWidth + 1) return true;
      const figure = item.closest('.venn');
      if (!figure) return false;
      const frame = figure.getBoundingClientRect();
      return itemRect.left < frame.left - 1 || itemRect.right > frame.right + 1 ||
        itemRect.top < frame.top - 1 || itemRect.bottom > frame.bottom + 1;
    })?.outerHTML.slice(0, 220);
  });
  assert.equal(clipped, undefined, caption);
}

async function inspectSlide(page, prefix, id, width, height, classroom) {
  await choose(page, id);
  const slide = page.locator('.slide:visible');
  for (const solution of await slide.locator('details').all()) {
    assert.equal(await solution.evaluate(element => element.open), false);
    assert.equal(await solution.locator('.answer-body').isVisible(), false);
  }
  assert.equal(await slide.locator('[data-reveal]:visible').count(), 0);
  await assertLayout(page, `${prefix} ${id} före facit`);
  await page.screenshot({ path: `${prefix}-${id}-start.png`, fullPage: true });

  for (const summary of await slide.locator('details > summary').all()) await summary.click();
  const advance = slide.locator('[data-advance]');
  if (await advance.count()) {
    while (await advance.isEnabled()) await advance.click();
    assert.equal(await slide.locator('[data-reveal]:visible').count(), await slide.locator('[data-reveal]').count());
  }
  await assertLayout(page, `${prefix} ${id} efter facit`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${prefix}-${id}-solution.png`, fullPage: true });
  if (classroom && width >= 1280) {
    for (const figure of await slide.locator('figure:visible').all()) {
      const position = await figure.boundingBox();
      assert(position.y + position.height <= height + 1, `${prefix} ${id}: figur nedanför skärmen (${position.y + position.height}px)`);
    }
  }
}

async function verifyModel(page, chapter) {
  if (chapter.levels) {
    await choose(page, 'exempel-4');
    const slide = page.locator('.slide:visible');
    await slide.locator('summary').click();
    for (const [size, count] of chapter.levels.entries()) {
      await slide.locator(`[data-subset="${size}"]`).click();
      const result = await slide.locator('[data-subset-result]:visible').innerText();
      assert.equal(size === 0 ? Number(result.includes('∅')) : [...result.matchAll(/\{/g)].length, count);
    }
    await slide.locator('[data-reset-subsets]').click();
    assert.equal(await slide.locator('[data-subset-result]:visible').count(), 0);
    return;
  }

  const two = chapter.slug === 'mangdoperatorer';
  await choose(page, two ? 'exempel-1' : 'exempel-2a');
  const slide = page.locator('.slide:visible');
  const expected = two ? ['DIF', 'Kaffe', 'Chips'] :
    ['Vänner', 'The Crown', 'Russian Doll', 'Dogs', 'Smurfarna', 'La Casa de Papel', 'Breaking Bad'];
  const membership = two ? [[0], [0, 1], [1]] :
    [[0, 1, 2], [0, 1], [1, 2], [0, 2], [0], [1], [2]];
  const steps = two ? 1 : expected.length;

  await slide.locator('summary').press('Enter');
  assert.equal(await slide.locator('[data-reveal]:visible').count(), 0);
  for (let step = 1; step <= steps; step++) {
    await slide.locator('[data-advance]').press('Enter');
    assert.equal(await slide.locator('[data-reveal]:visible').count(), two ? 3 : step);
  }
  const regions = await slide.locator('[data-reveal]').evaluateAll(labels => labels.map(label => {
    const item = label.getBoundingClientRect();
    const x = item.left + item.width / 2;
    const y = item.top + item.height / 2;
    const circles = [...label.parentElement.querySelectorAll('.circle')];
    return circles.flatMap((circle, index) => {
      const bounds = circle.getBoundingClientRect();
      const distance = Math.hypot(x - bounds.left - bounds.width / 2, y - bounds.top - bounds.height / 2);
      return distance < bounds.width / 2 ? [index] : [];
    });
  }));
  assert.deepEqual(await slide.locator('[data-reveal]').allTextContents(), expected);
  assert.deepEqual(regions, membership);
  await slide.locator('[data-reset]').click();
  assert.equal(await slide.locator('[data-reveal]:visible').count(), 0);
  await slide.locator('[data-advance]').click();
  await page.locator('#next').click();
  await page.locator('#previous').click();
  assert.equal(await slide.locator('[data-reveal]:visible').count(), 0);
}

async function verifyOverview(browser) {
  const overview = path.resolve(__dirname, '../..');
  const times = [
    ['2027-02-05', '10.40–11.50'],
    ['2027-02-15', '08.10–09.20'],
    ['2027-02-25', '10.10–11.20'],
    ['2027-03-19', '10.40–11.50'],
    ['2027-04-08', '10.10–11.20'],
    ['2027-04-20', '08.30–09.40'],
    ['2027-05-04', '08.30–09.40'],
  ];
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(pathToFileURL(path.join(overview, 'index.html')).href);
      assert.equal(await page.locator('.check-list li').count(), times.length);
      for (const [day, hours] of times) {
        const row = page.locator('.check-list li').filter({ has: page.locator(`time[datetime="${day}"]`) });
        assert((await row.innerText()).includes(hours));
      }
      assert((await page.locator('.check-list li').last().innerText()).includes('vid behov'));
      await page.screenshot({ path: path.join(screenshots, `kursoversikt-${width}.png`), fullPage: true });

      await page.goto(pathToFileURL(path.join(overview, 'planering/index.html')).href);
      for (const [day, hours] of times) {
        const row = page.locator(`.assessment-entry[data-date="${day}"]`);
        assert.equal(await row.locator('.assessment-hours').innerText(), hours);
      }
      for (const [index, chapter] of chapters.entries()) {
        const row = page.locator(`#pass-2027-6-${index + 1}`);
        assert.equal(await row.locator('a').getAttribute('href'), `../kapitel-1/${chapter.slug}/`);
        assert((await row.textContent()).includes(chapter.book));
      }
      await page.screenshot({ path: path.join(screenshots, `planering-${width}.png`) });
    } finally {
      await page.close();
    }
  }
  console.log('Kursöversikt och planering: sju veckokoll och tre lektionslänkar verifierade');
}

async function run() {
  await fs.mkdir(screenshots, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  try {
    await verifyOverview(browser);
    for (const chapter of chapters) {
      for (const [width, height] of sizes) {
        const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 800 });
        const errors = [];
        const pageErrorStacks = [];
        page.on('pageerror', error => { errors.push(error.message); if (pageErrorStacks.length < 3) pageErrorStacks.push(error.stack || error.message); });
        page.on('requestfailed', req => errors.push(req.url() + ': ' + req.failure()?.errorText));
        const lesson = pathToFileURL(path.resolve(__dirname, '..', chapter.slug, 'index.html'));
        await page.goto(lesson.href);
        const ids = await page.locator('#jump option').evaluateAll(options => options.map(option => option.value));
        assert.equal(ids.length, chapter.count);
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.locator('#jump').inputValue(), ids[1]);
        await page.keyboard.press('ArrowLeft');
        assert.equal(await page.locator('#jump').inputValue(), ids[0]);

        await choose(page, 'eget-arbete');
        const work = page.locator('#eget-arbete');
        assert.equal(await work.locator('.book-range').innerText(), `${chapter.book} i NOKflex`);
        assert.equal(await work.locator('.task').innerText(), 'Gör alla angivna uppgifter på minst 3 av 5 nivåer.');
        assert.equal(await work.locator('a').first().getAttribute('href'), `https://nokflex.nok.se/3340/genomgang/${chapter.nok}`);
        if (width === 390) await work.locator('.jump-link').first().tap();
        else await work.locator('.jump-link').first().click();
        assert.equal(await page.locator('#jump').inputValue(), 'exempel-1');

        await verifyModel(page, chapter);
        for (const classroom of [false, true]) {
          if (classroom) await page.locator('#mode').click();
          assert.equal(await page.locator('#mode').getAttribute('aria-pressed'), String(classroom));
          const prefix = path.join(screenshots, `${chapter.slug}-${width}-${classroom ? 'classroom' : 'standard'}`);
          for (const id of ids) await inspectSlide(page, prefix, id, width, height, classroom);
        }
        if (pageErrorStacks.length) console.error('Ma5 page error stacks:', pageErrorStacks.join('\n---\n'));
        assert.deepEqual(errors, []);
        await page.close();
        console.log(`${chapter.slug}: ${width} × ${height} godkänd`);
      }
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
