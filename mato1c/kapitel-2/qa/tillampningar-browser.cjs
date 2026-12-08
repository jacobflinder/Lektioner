const assert = require('node:assert/strict');
const semanticText = require('./semantic-text.cjs');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');
const lessons = [['tillampningar', 10]];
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
        assert.equal(await page.locator('a[href="tillampningar/"]').count(), 1);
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
          if (i === 2 || i === 5) {
            assert(await slide.locator('svg .area-curve').evaluate(p=>{
              const points=p.getAttribute('d').match(/[ML][\d.]+ [\d.]+/g).map(s=>s.slice(1).split(' ').map(Number));
              return points.length===141 && points.every(([px,py])=>Math.abs(py-(238-.42*160*Math.exp(Math.log(1.5)/5*(px-50)/22)))<.02);
            }));
          }
          if (i === 3) assert.match(content, /0,081093/);
          if (i === 4) assert.match(semantic, /423m²/);
          if (i === 5) {
            assert(await slide.locator('.tangent').isVisible());
            assert.match(semantic, /34m²\/år/);
            const tangent = await slide.locator('#area-tangent').evaluate(p=>{
              const n=p.getAttribute('d').match(/[\d.]+/g).map(Number);
              return {slope:-(n[3]-n[1])/(n[2]-n[0])*22/.42,y:n[1]+(n[3]-n[1])*(314-n[0])/(n[2]-n[0])};
            });
            const expected=160*Math.exp(12*Math.log(1.5)/5);
            assert(Math.abs(tangent.slope-expected*Math.log(1.5)/5)<.001);
            assert(Math.abs(tangent.y-(238-.42*expected))<.001);
          }
          if (i === 7) {assert.match(semantic, /172,8m²/);assert.match(semantic, /15,8m²\/år/);}
          if (i === 8) assert.deepEqual(await slide.locator('dd').allTextContents(), ['2384–2389','2390–2395','2396–2398']);
          if (i === 9) {assert.match(semantic, /180m²/);assert.match(semantic, /14,6m²\/år/);}
          const geometry = await page.evaluate(() => {
            const slide = document.querySelector('.slide:not([hidden])');
            const left = slide.getBoundingClientRect().left;
            const right = slide.getBoundingClientRect().right;
            const elements = [...slide.querySelectorAll('.eq, .frac, dl, svg, math')];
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
