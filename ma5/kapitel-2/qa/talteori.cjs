'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const lessons = [
  { slug: 'delbarhet-och-primtal', rows: 9, date: '2027-02-16', range: '2101–2114' },
  { slug: 'gemensamma-och-icke-gemensamma-faktorer', rows: 9, date: '2027-02-18', range: '2115–2127' },
  { slug: 'kongruens-och-modulorakning', rows: 12, date: '2027-02-19', range: '2128–2150' },
  { slug: 'talsystem-med-olika-baser', rows: 9, date: '2027-02-22', range: '2153–2166' },
];
const screens = [[390, 844], [768, 900], [1280, 800], [1920, 1080]];
const output = process.env.MA5_TALTEORI_SCREENSHOTS || path.join(os.tmpdir(), 'ma5-tal-qa');

async function choose(page, id) {
  await page.locator('#jump').selectOption(id);
  const slide = page.locator('.slide:visible');
  assert.equal(await slide.getAttribute('id'), id);
  return slide;
}

async function verifyState(slide, revealed, width, height, classroom, label) {
  const layouts = await slide.evaluate(element => {
    const withinScreen = document.documentElement.scrollWidth <= window.innerWidth + 1;
    const isShown = item => !item.closest('details:not([open])') && item.getClientRects().length;
    const rects = [...element.querySelectorAll('math, table, figure, button')].filter(isShown);
    const bad = rects.find(item => {
      const area = item.closest('.answer-body, .work, .slide').getBoundingClientRect();
      const bounds = item.getBoundingClientRect();
      return bounds.right > area.right + 1 || bounds.left < area.left - 1;
    });
    const outside = [...element.querySelectorAll('figure')].filter(isShown)
      .find(item => item.getBoundingClientRect().bottom > window.innerHeight + 1);
    return { withinScreen, overflow: bad?.textContent.slice(0, 80), outside: outside?.textContent.trim().slice(0, 80) };
  });
  assert(layouts.withinScreen, `${label}: horisontell sidrullning`);
  assert.equal(layouts.overflow, undefined, `${label}: innehållet går utanför sin kolumn`);
  if (classroom && width >= 1280) {
    assert.equal(layouts.outside, undefined, `${label}: figur nedanför ${height}px`);
  }
  for (const section of await slide.locator('details > .answer-body').all()) {
    assert.equal(await section.isVisible(), revealed);
  }
}

async function testChoices(slide, size) {
  assert.equal(await slide.locator('[data-feedback]:visible').count(), 0);
  const choices = await slide.locator('[data-option]').all();
  assert.equal(choices.length, size);
  for (const choice of choices) {
    const value = await choice.getAttribute('data-option');
    await choice.click();
    assert.equal(await slide.locator('[data-feedback]:visible').getAttribute('data-feedback'), value);
    assert.equal(await slide.locator('button[aria-pressed="true"]').count(), 1);
  }
  await slide.locator('[data-clear]').click();
  assert.equal(await slide.locator('[data-feedback]:visible').count(), 0);
}

async function testModels(page, lesson) {
  if (lesson.slug === lessons[0].slug) {
    const slide = await choose(page, 'exempel-2');
    await slide.locator('summary').press('Enter');
    await testChoices(slide, 4);
    assert.match(await slide.locator('.answer-body').innerText(), /107 ett primtal/);
    return;
  }
  if (lesson.slug === lessons[1].slug) {
    const slide = await choose(page, 'prova-varvtider');
    await slide.locator('summary').press('Enter');
    const slider = slide.locator('input');
    const model = slide.locator('[data-horses]');
    assert.equal(await slider.inputValue(), '0');
    for (const [t, labels] of [
      [0, ['Vid 2031', 'Vid 2031', 'Vid 2031']],
      [40, ['På väg dit', 'Vänder', 'På väg tillbaka']],
      [60, ['På väg tillbaka', 'På väg tillbaka', 'Vid 2031']],
      [720, ['Vid 2031', 'Vid 2031', 'Vid 2031']],
      [1440, ['Vid 2031', 'Vid 2031', 'Vid 2031']],
    ]) {
      await slider.fill(String(t));
      assert.deepEqual(await model.locator('.horse-row output').allTextContents(), labels);
      if (t === 720 || t === 1440) assert.match(await model.locator('[data-meeting]').innerText(), /Alla tre/);
    }
    await model.locator('[data-clear]').click();
    assert.equal(await slider.inputValue(), '0');
    await model.locator('[data-shift="1"]').click();
    assert.equal(await slider.inputValue(), '1');
    await model.locator('[data-shift="-1"]').click();
    assert.equal(await slider.inputValue(), '0');
    return;
  }
  if (lesson.slug === lessons[2].slug) {
    const slide = await choose(page, 'exempel-7');
    await slide.locator('summary').press('Enter');
    const model = slide.locator('[data-clock]');
    for (let t = 0; t <= 12; t++) {
      if (t > 0) await model.locator('[data-clock-next]').press('Enter');
      assert.equal(await model.locator('[aria-current]').textContent(), String((t + 1) % 12 || 12));
    }
    await model.locator('[data-clear]').click();
    assert.equal(await model.locator('[aria-current]').textContent(), '1');
    return;
  }
  for (const [id,size] of [['exempel-4a',4], ['exempel-4b',3]]) {
    const slide = await choose(page, id);
    await slide.locator('summary').press('Enter');
    await testChoices(slide, size);
  }
}

async function verifyCourse(page) {
  const base = path.resolve(__dirname, '../..');
  await page.goto(pathToFileURL(path.join(base, 'planering/index.html')).href);
  for (const { slug, date, range } of lessons) {
    const row = page.locator(`[data-date="${date}"]`).filter({ has: page.locator('a[href^="../kapitel-2/"]') });
    assert.equal(await row.locator('a').getAttribute('href'), `../kapitel-2/${slug}/`);
    assert((await row.locator('.tasks').textContent()).includes(range));
  }
  await page.goto(pathToFileURL(path.join(base, 'kapitel-2/index.html')).href);
  assert.deepEqual(await page.locator('main li a').evaluateAll(anchors => anchors.map(a => a.getAttribute('href'))),
    lessons.map(lesson => lesson.slug + '/'));
}

async function run() {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  try {
    const navigationPage = await browser.newPage();
    await verifyCourse(navigationPage);
    await navigationPage.close();

    for (const lesson of lessons) {
      for (const [width, height] of screens) {
        const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 800 });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('requestfailed', request => errors.push(request.url()));
        await page.goto(pathToFileURL(path.resolve(__dirname, '..', lesson.slug, 'index.html')).href);
        const ids = await page.locator('#jump option').evaluateAll(options => options.map(option => option.value));
        assert.equal(ids.length, lesson.rows);
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.locator('#jump').inputValue(), ids[1]);
        await page.keyboard.press('ArrowLeft');

        const work = await choose(page, 'eget-arbete');
        assert.equal(await work.locator('.book-range').innerText(), `${lesson.range} i NOKflex`);
        assert.equal(await work.locator('.task').innerText(), 'Gör alla angivna uppgifter på minst 3 av 5 nivåer.');
        assert.equal(await work.getByRole('link', {name:'Öppna kursen i NOKflex'}).getAttribute('href'), 'https://nokflex.nok.se/3340');
        const jump = work.locator('button[data-slide]').first();
        const target = await jump.getAttribute('data-slide');
        if (width === 390) await jump.tap();
        else await jump.click();
        assert.equal(await page.locator('#jump').inputValue(), target);

        for (const classroom of [false, true]) {
          if (classroom) await page.locator('#mode').click();
          assert.equal(await page.locator('#mode').getAttribute('aria-pressed'), String(classroom));
          for (const id of ids) {
            const slide = await choose(page, id);
            const label = `${lesson.slug}-${width}-${classroom ? 'classroom' : 'regular'}-${id}`;
            await verifyState(slide, false, width, height, classroom, label + ' före facit');
            if (id.startsWith('exempel-')) {
              await page.screenshot({path: path.join(output, label + '-start.png'), fullPage:true});
            }
            for (const toggle of await slide.locator('details > summary').all()) await toggle.click();
            await page.evaluate(() => window.scrollTo(0,0));
            await page.screenshot({ path: path.join(output, label + '-solution.png'), fullPage:true });
            await verifyState(slide, true, width, height, classroom, label + ' efter facit');
          }
        }
        await testModels(page, lesson);
        assert.deepEqual(errors, []);
        await page.close();
        console.log(`${lesson.slug}: ${width} × ${height} godkänd`);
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
