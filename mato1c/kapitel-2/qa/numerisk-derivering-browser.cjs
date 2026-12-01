const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');

(async () => {
  const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
  const output = 'mato1c-qa-screenshots/kapitel-2/numerisk-derivering';
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]) {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/mato1c/kapitel-2/`);
      assert.equal(await page.locator('a[href="numerisk-derivering/"]').count(), 1);
      await page.goto(`${base}/mato1c/kapitel-2/numerisk-derivering/`);
      assert.equal(await page.locator('#jump option').count(), 8);
      assert.match(await page.locator('.slide').first().innerText(), /Efter lektionen ska du kunna/);
      for (let index = 0; index < 8; index++) {
        await page.locator('#jump').selectOption(String(index));
        const slide = page.locator('.slide:not([hidden])');
        assert.equal(await slide.count(), 1);
        assert.equal(await page.locator('#progress').textContent(), `${index + 1} / 8`);
        await page.screenshot({ path: `${output}/${viewport.width}-${index + 1}-fraga.png`, fullPage: true });
        for (const detail of await slide.locator('details').all()) {
          assert.equal(await detail.getAttribute('open'), null);
          await detail.locator('summary').click();
          assert.notEqual(await detail.getAttribute('open'), null);
        }
        const geometry = await page.evaluate(() => {
          const slide = document.querySelector('.slide:not([hidden])');
          const right = slide.getBoundingClientRect().right;
          return {
            documentWidth: document.documentElement.scrollWidth,
            mathFits: [...slide.querySelectorAll('math')].every(element => element.getBoundingClientRect().right <= right + 1),
            figureFits: [...slide.querySelectorAll('svg, table')].every(element => element.getBoundingClientRect().right <= right + 1),
          };
        });
        assert(geometry.documentWidth <= viewport.width + 1, `Horizontal overflow on slide ${index + 1} at ${viewport.width}px`);
        assert(geometry.mathFits, `Math outside slide ${index + 1} at ${viewport.width}px`);
        assert(geometry.figureFits, `Figure/table outside slide ${index + 1} at ${viewport.width}px`);
        await page.screenshot({ path: `${output}/${viewport.width}-${index + 1}-aterkoppling.png`, fullPage: true });
      }
      await page.locator('#jump').selectOption('0');
      assert.equal(await page.locator('details[open]').count(), 0);
      assert.equal(await page.locator('#prev').isDisabled(), true);
      await page.locator('#next').click();
      assert.equal(await page.locator('#progress').textContent(), '2 / 8');
      assert.equal(await page.locator('a[href="https://www.geogebra.org/m/ynfezmhf"]').count(), 1);
      await page.locator('#jump').selectOption('6');
      assert.match(await page.locator('.slide:not([hidden])').innerText(), /minst två hela nivåer/);
      assert.deepEqual(await page.locator('.slide:not([hidden]) dd').allTextContents(), ['2137–2142', '2143–2146', '2147']);
      await page.locator('#jump').selectOption('7');
      assert.match(await page.locator('.slide:not([hidden])').innerText(), /Utcheckning/);
      await page.locator('#jump').selectOption('2');
      await page.locator('.slide:not([hidden]) summary').click();
      assert(await page.locator('.slide:not([hidden]) dd math').first().evaluate(element => parseFloat(getComputedStyle(element).fontSize) >= 25));
      await page.locator('#jump').selectOption('3');
      assert(await page.locator('.slide:not([hidden]) th').first().evaluate(element => parseFloat(getComputedStyle(element).paddingRight) >= 8));
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
