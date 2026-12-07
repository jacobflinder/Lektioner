const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 }
];
const base = (process.env.FY1_BASE_URL || 'http://127.0.0.1:8123').replace(/\/?$/, '/');

async function assertFits(slide) {
  const clipped = await slide.evaluate(active => {
    const bad = Array.from(active.querySelectorAll('math, table, svg')).filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.width && (rect.left < -1 || rect.right > innerWidth + 1 || element.scrollWidth > element.clientWidth + 2);
    }).map(element => element.tagName + ' ' + element.textContent.trim().slice(0, 100));
    if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('slide');
    return bad;
  });
  assert.deepEqual(clipped, [], 'Horisontell klippning i ' + await slide.locator('h1').innerText());
}

function lesson({
  chapter = 'kapitel-2', slug, date, pages, exercises, bookPages, labels, check,
  bookRequirement = 'alla uppgifter', workTitle = 'Arbeta i boken', courseLink = false
}) {
  return (async () => {
    const output = path.join(process.env.FY1_SCREENSHOTS || 'fy1-qa-screenshots', slug);
    await fs.mkdir(output, { recursive: true });
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE || undefined });
    try {
      for (const viewport of viewports) {
        const page = await browser.newPage({ viewport, hasTouch: viewport.width < 800, reducedMotion: 'reduce' });
        try {
          const errors = [];
          page.on('pageerror', error => errors.push(error.message));
          page.on('response', response => {
            if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
          });
          const url = new URL('fy1/' + chapter + '/' + slug + '/', base).href;
          assert((await page.goto(url)).ok(), url);
          assert.equal(await page.locator('#classmode').getAttribute('aria-pressed'), 'true');
          assert.equal(await page.locator('#jump option').count(), pages);

          const slide = page.locator('.slide.active');
          if(chapter==='kapitel-5'){
            assert(await page.locator('.slide math').count()>0,slug+' MathML saknas');
            assert.equal(await page.locator('.slide math mn > *, .slide math mi > *, .slide math mo > *, .slide math mtext > *').count(),0,slug+' ogiltigt nästlade token-element');
            assert.equal(await page.locator('.slide sub, .slide sup').count(),0,slug+' gammal HTML-indexnotation');
          }
          const startGoals = await slide.locator('.opening-goals li').allTextContents();
          assert.equal(startGoals.length, 3);
          if (chapter !== 'kapitel-2') {
            const activities = await page.locator('.slide').evaluateAll(slides => slides.map(current =>
              Boolean(current.querySelector('.question, .goal-review')) ||
              /Enskilt|Försök själv|Öppna uppgift|uppgifter bland|alla uppgifter|Lämna både mätvärden/i.test(current.textContent)
            ));
            assert(activities.every((active, index) => active || index === 0 || activities[index - 1]),
              'Två bilder i följd saknar en elevaktivitet');
          }

          const go = number => page.locator('#jump').selectOption(String(number - 1));
          const shot = name => page.screenshot({ path: path.join(output, viewport.width + '-' + name + '.png'), fullPage: true });

          for (let number = 1; number <= pages; number++) {
            await go(number);
            assert.equal(await page.locator('#counter').innerText(), number + ' / ' + pages);
            assert.equal(await slide.locator('.step.open').count(), 0);
            await assertFits(slide);
            await shot('bild-' + number + '-start');
            const steps = await slide.locator('.step').count();
            for (let index = 0; index < steps; index++) {
              await page.locator('#step').click();
              assert.equal(await slide.locator('.step.open').count(), index + 1);
            }
            if (steps) {
              await assertFits(slide);
              await shot('bild-' + number + '-svar');
              await page.locator('#reset').click();
              assert.equal(await slide.locator('.step.open').count(), 0);
            }
          }

          await go(pages - 1);
          assert.equal(await slide.locator('h1').innerText(), workTitle);
          const workText = await slide.textContent();
          if (bookRequirement) assert(workText.includes(bookRequirement + ' ' + exercises));
          assert(workText.includes(bookPages));
          const summary = slide.locator('details');
          assert.equal(await summary.evaluate(element => element.open), false);
          await summary.locator('summary').click();
          assert.equal(await summary.evaluate(element => element.open), true);
          if (chapter !== 'kapitel-2') {
            const links = summary.locator('a');
            const destinations = await links.evaluateAll(items => items.map(link => link.getAttribute('href')));
            assert(destinations.length >= 3);
            assert(destinations.every(target => /^#bild-\d+$/.test(target) && Number(target.slice(6)) < pages - 1));
            const first = destinations[0];
            await links.first().click();
            await page.waitForURL(new URL(first, page.url()).href);
            await page.locator(first + '.active').waitFor({ state: 'visible' });
            assert.equal(await slide.getAttribute('id'), first.slice(1));
            await page.reload();
            assert.equal(await slide.getAttribute('id'), first.slice(1));
            await go(pages - 1);
            await summary.locator('summary').click();
            await links.first().click();
            assert.equal(await slide.getAttribute('id'), first.slice(1));
            await go(pages - 1);
          }
          await page.locator('#reset').click();
          assert.equal(await summary.evaluate(element => element.open), false);

          await page.locator('h1:visible').click();
          await page.keyboard.press('ArrowRight');
          assert.equal(await slide.locator('h1').innerText(), 'Stäm av lektionsmålen');
          assert.deepEqual(await slide.locator('.goal-text').allTextContents(), startGoals);
          const reviews = slide.locator('.goal-review > li');
          assert.equal(await reviews.count(), 3);
          for (const [index, label] of labels.entries()) {
            assert.match(await reviews.nth(index).innerText(), label);
          }

          await check({ page, slide, go, shot });
          assert.deepEqual(errors, []);
        } finally {
          await page.close();
        }
        console.log(slug + ': ' + viewport.width + ' × ' + viewport.height + ' OK');
      }

      const schedule = await browser.newPage();
      try {
        assert((await schedule.goto(new URL('fy1/planering/', base).href)).ok());
        const entry = schedule.locator('article.lesson[data-date="' + date + '"]');
        assert.match(await entry.textContent(), new RegExp(exercises));
        assert.equal(await entry.locator('.building').count(), 0);
        const link = entry.locator('a[href="../' + chapter + '/' + slug + '/"]');
        assert.equal(await link.count(), 1);
        await entry.evaluate(row => { row.closest('details').open = true; });
        await link.click();
        await schedule.waitForURL(new URL('fy1/' + chapter + '/' + slug + '/', base).href);
        assert.equal(await schedule.locator('#jump option').count(), pages);
        if (courseLink) {
          assert((await schedule.goto(new URL('fy1/', base).href)).ok());
          await schedule.locator('a[href="' + chapter + '/' + slug + '/"]').click();
          await schedule.waitForURL(new URL('fy1/' + chapter + '/' + slug + '/', base).href);
          assert.equal(await schedule.locator('#jump option').count(), pages);
        }
      } finally {
        await schedule.close();
      }
    } finally {
      await browser.close();
    }
  })().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = lesson;
