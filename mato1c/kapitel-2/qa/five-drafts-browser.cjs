const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');
const lessons = [
  ['mer-om-polynom', 10],
  ['potensfunktioner', 12],
  ['tangenter-och-derivata', 13],
  ['exponentialfunktioner-och-logaritmer', 13],
  ['tillampningar', 10],
];
(async () => {
  const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
  const browser = await chromium.launch();
  try {
    for (const [slug, count] of lessons) {
      const dir = 'mato1c-qa-screenshots/kapitel-2/' + slug;
      await mkdir(dir, { recursive: true });
      for (const viewport of [
        { width: 390, height: 844 },
        { width: 768, height: 1024 },
        { width: 1280, height: 800 },
        { width: 1920, height: 1080 },
      ]) {
        const page = await browser.newPage({ viewport });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const response = await page.goto(base + '/mato1c/kapitel-2/' + slug + '/');
        assert.equal(response.status(), 200);
        assert.equal(await page.locator('#jump option').count(), count, slug);
        const first = await page.locator('.slide').first().innerText();
        assert.match(first, /Efter lektionen ska du kunna/);
        for (let i = 0; i < count; i++) {
          await page.locator('#jump').selectOption(String(i));
          const slide = page.locator('.slide:not([hidden])');
          assert.equal(await slide.count(), 1);
          assert.equal(await page.locator('#progress').textContent(), (i+1) + ' / ' + count);
          for (const detail of await slide.locator('details').all()) {
            assert.equal(await detail.getAttribute('open'), null);
            await detail.locator('summary').click();
            assert.notEqual(await detail.getAttribute('open'), null);
          }
          const content = await slide.innerText();
          if (slug === 'potensfunktioner' && i === 1) assert.match(content, /h ≠ 0/);
          if (slug === 'tangenter-och-derivata' && i === 6) {
            assert.match(content, /6x² = 6/);
            assert.match(content, /f\(−1\) = 2\(−1\)³/);
          }
          if (slug === 'exponentialfunktioner-och-logaritmer' && i === 7) {
            assert.match(content, /500e/);
            assert.match(content, /ln\(1,02\)/);
          }
          if (slug === 'tillampningar' && i === 5) assert.match(content, /34 m²\/år/);
          if (slug === 'exponentialfunktioner-och-logaritmer' && i === 11) assert.match(content, /2363–2370 \/ 2371–2379 \/ 2380–2381/);
          if (slug === 'tillampningar' && i === 8) {
            assert.match(content, /2384–2389/);
            assert.match(content, /2390–2395/);
            assert.match(content, /2396–2398/);
          }
          if (slug === 'tillampningar' && i === 5) assert(await slide.locator('.tangent').isVisible());
          if (slug === 'potensfunktioner' && i === 7) assert(await slide.locator('.tangenter').isVisible());
          if (slug === 'potensfunktioner' && i === 10) assert.deepEqual(await slide.locator('dd').allTextContents(), ['2234–2239','2240–2243','2244–2246']);
          const geometry = await page.evaluate(() => {
            const slide = document.querySelector('.slide:not([hidden])');
            const left = slide.getBoundingClientRect().left;
            const right = slide.getBoundingClientRect().right;
            const elements = [...slide.querySelectorAll('.eq, .frac, dl')];
            return {
              doc: document.documentElement.scrollWidth,
              fits: elements.every(el => {
                const b = el.getBoundingClientRect();
                return b.left >= left - 1 && b.right <= right + 1;
              }),
            };
          });
          assert(geometry.doc <= viewport.width + 1, slug + ' slide ' + (i+1) + ' overflow at ' + viewport.width);
          assert(geometry.fits, slug + ' slide ' + (i+1) + ' equation clipping at ' + viewport.width);
          await page.screenshot({path: dir + '/' + viewport.width + '-' + (i+1) + '.png', fullPage:true});
        }
        await page.locator('#jump').selectOption('0');
        assert.equal(await page.locator('details[open]').count(), 0);
        assert.equal(await page.locator('#prev').isDisabled(), true);
        await page.locator('#next').click();
        assert.equal(await page.locator('#progress').textContent(), '2 / ' + count);
        assert.deepEqual(errors, [], slug);
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
