const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');
const lessons = [['exponentialfunktioner-och-logaritmer', 13]];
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
        await page.goto(base + '/mato1c/kapitel-2/');
        assert.equal(await page.locator('a[href="exponentialfunktioner-och-logaritmer/"]').count(), 1);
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
          if (i === 1 || i === 3) assert.equal(await slide.locator('.reveal-graph').isVisible(), false);
          await page.screenshot({path: dir + '/' + viewport.width + '-' + (i+1) + '-fraga.png', fullPage:true});
          for (const detail of await slide.locator('details').all()) {
            assert.equal(await detail.getAttribute('open'), null);
            await detail.locator('summary').click();
            assert.notEqual(await detail.getAttribute('open'), null);
          }
          const content = await slide.innerText();
          assert.equal(await slide.locator('.eq:not(:has(> math))').count(), 0, 'Each formula must have native MathML');
          assert.equal(await slide.locator('sup, sub, .frac').count(), 0, 'No imitation math');
          if (i === 2) {
            assert.equal(await slide.locator('math[aria-label="f(x)=C·e^kx"]').count(), 1);
            assert.equal(await slide.locator('math[aria-label="f′(x)=C·k·e^kx"]').count(), 1);
            assert.equal(await slide.locator('math[aria-label="f′(x)=C·k·e^kx"] msup').count(), 2);
            assert.equal(await slide.locator('math[aria-label="g′(x)=(−2)·(−1)·e^−x"]').count(), 1);
          }
          if (i === 4 || i === 5 || i === 9) assert(await slide.locator('math mfrac').count() > 0);
          if (i === 1 || i === 3) assert(await slide.locator('.reveal-graph').isVisible());
          if (i === 4) assert.match(content, /0,347/);
          if (i === 7) assert(await slide.locator('math').evaluateAll(nodes => nodes.some(el => el.getAttribute('aria-label').includes('2·ln 3·3^2x'))));
          if (i === 8) assert.match(content, /0,9608/);
          if (i === 10) assert.match(content, /317\. Ma3c \.\.\. Derivata 10 \.\.\. Talet e mm \.\.\. SOC-36060013/);
          if (i === 11) assert.deepEqual(await slide.locator('dd').allTextContents(), ['2317–2326','2327–2335','2336–2338','2343–2352','2353–2357','2358–2360','2363–2370','2371–2379','2380–2381']);
          const geometry = await page.evaluate(() => {
            const slide = document.querySelector('.slide:not([hidden])');
            const left = slide.getBoundingClientRect().left;
            const right = slide.getBoundingClientRect().right;
            const elements = [...slide.querySelectorAll('.eq, math, dl')].filter(el => el.getClientRects().length);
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
