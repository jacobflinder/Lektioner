const assert = require('node:assert/strict');
const semanticText = require('./semantic-text.cjs');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');
const lessons = [['mer-om-polynom', 10]];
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
        assert.equal(await page.locator('a[href="mer-om-polynom/"]').count(), 1);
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
          if (i === 5) assert.equal(await slide.locator('.tangent').isVisible(), false);
          await page.screenshot({path: dir + '/' + viewport.width + '-' + (i+1) + '-fraga.png', fullPage:true});
          for (const detail of await slide.locator('details').all()) {
            assert.equal(await detail.getAttribute('open'), null);
            await detail.locator('summary').click();
            assert.notEqual(await detail.getAttribute('open'), null);
          }
          const content = await slide.innerText();
          const semantic = await semanticText(slide);
          if (i === 8) assert.deepEqual(await slide.locator('dd').allTextContents(), ['2219–2223','2224–2228','2229–2231']);
          if (i === 5) {
            assert.match(semantic, /P=\(2,20\)/);
            assert(await slide.locator('.tangent').isVisible());
            const points = await slide.locator('#parabel').evaluate(p => [0,.25,.5,.75,1].map(t=>{
              const x=25+270*t, y=178*(1-t)*(1-t)-76*t*(1-t)+178*t*t;
              const mathX=(x-70)/45;
              return Math.abs(y-(190-6*(12+8*mathX-2*mathX*mathX)));
            }));
            assert(points.every(e=>e<1e-6));
          }
          const geometry = await page.evaluate(() => {
            const slide = document.querySelector('.slide:not([hidden])');
            const left = slide.getBoundingClientRect().left;
            const right = slide.getBoundingClientRect().right;
            const elements = [...slide.querySelectorAll('.eq, .frac, dl, math')];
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
