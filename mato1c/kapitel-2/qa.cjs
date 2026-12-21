const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
  const browser = await chromium.launch();
  try {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 768, height: 900 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]) {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + '/mato1c/kapitel-2/');
      assert.equal(await page.locator('main li a').count(), 10);
      await page.goto(base + '/mato1c/kapitel-2/andringskvoter/');
      const slides = page.locator('.slide');
      assert.equal(await slides.count(), 10);
      assert.equal(await page.locator('#jump option').count(), 10);
      for (let index = 0; index < 10; index++) {
        await page.locator('#jump').selectOption(String(index));
        const visible = page.locator('.slide:not([hidden])');
        assert.equal(await visible.count(), 1);
        assert.equal(await page.locator('#progress').textContent(), (index + 1) + ' / 10');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert(await visible.evaluate(element => [...element.querySelectorAll('math')].every(math => math.getBoundingClientRect().right <= element.getBoundingClientRect().right + 1)));
        for (const summary of await visible.locator('summary').all()) {
          await summary.click();
          assert.equal(await summary.evaluate(element => element.parentElement?.open), true);
        }
      }
      await page.locator('#jump').selectOption('2');
      assert.doesNotMatch(await page.locator('.slide:not([hidden]) svg').textContent(), /27 m|3 s/);
      await page.locator('#jump').selectOption('8');
      assert.match(await page.locator('.slide:not([hidden])').innerText(), /2104–2107/);
      assert.deepEqual(errors, []);
      await page.goto(base + '/mato1c/kapitel-2/begreppet-derivata/');
      assert.equal(await page.locator('.slide').count(), 9);
      assert.equal(await page.locator('#jump option').count(), 9);
      for (let index = 0; index < 9; index++) {
        await page.locator('#jump').selectOption(String(index));
        const visible = page.locator('.slide:not([hidden])');
        assert.equal(await visible.count(), 1);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert(await visible.evaluate(element => [...element.querySelectorAll('math')].every(math => math.getBoundingClientRect().right <= element.getBoundingClientRect().right + 1)));
        for (const summary of await visible.locator('summary').all()) {
          await summary.click();
          assert.equal(await summary.evaluate(element => element.parentElement?.open), true);
        }
      }
      await page.locator('#jump').selectOption('7');
      assert.match(await page.locator('.slide:not([hidden])').innerText(), /2123–2127/);
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
