'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function inspect(page, slug, id, classroom, width) {
  await page.goto(pathToFileURL(path.resolve(__dirname, '..', slug, 'index.html')).href);
  if ((await page.getAttribute('#mode', 'aria-pressed') === 'true') !== classroom) await page.click('#mode');
  const targets = await page.evaluate(() => {
    const data = JSON.parse(document.querySelector('[data-jafla-guide]').textContent);
    return Object.entries(data).flatMap(([name, steps]) =>
      steps.map(([selector]) => [name, selector, document.getElementById(name).querySelector(selector)?.textContent]));
  });
  for (const [name, selector, text] of targets) assert.notEqual(text, undefined, name + ' ' + selector);
  if (width === 390 && !classroom) console.log(targets.map(([name,, text]) => name + ': ' + text.slice(0, 20)).join(', '));
  await page.selectOption('#jump', id);
  const slide = page.locator('.slide:visible');
  const capture = async key => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    if (process.env.MA5_SCREENSHOTS) await page.screenshot({
      path: path.join(process.env.MA5_SCREENSHOTS, slug + '-' + width + '-' + classroom + '-' + key + '.png'),
      fullPage: true
    });
  };
  if (id === 'begrepp') {
    for (const op of ['both', 'either', 'first', 'outside']) {
      const button = slide.locator('button[data-area="' + op + '"]');
      await button.click();
      assert.equal(await slide.locator('.venn').getAttribute('data-area'), op);
      assert(await slide.locator('[data-area-description]').innerText());
      await capture(op);
      await button.press('Enter');
      assert.equal(await slide.locator('.venn').getAttribute('data-area'), null);
    }
    return;
  }
  await slide.locator('summary').click();
  if (id === 'exempel-4') {
    const pupils = slide.locator('[data-pupil]');
    for (let mask = 0; mask < 8; mask++) {
      for (let i = 0; i < 3; i++) {
        const button = pupils.nth(i);
        if ((await button.getAttribute('aria-pressed') === 'true') !== Boolean(mask & (1 << i))) await button.click();
      }
      const size = mask.toString(2).replaceAll('0', '').length;
      assert.equal(await slide.locator('.pascal-row span').nth(size).getAttribute('aria-current'), 'true');
      assert.equal(await slide.locator('[aria-current] strong').innerText(), String([1, 3, 3, 1][size]));
      if (mask === 5) await capture('AC');
    }
    await slide.locator('[data-reset-subsets]').click();
    assert.equal(await slide.locator('[data-pupil][aria-pressed=true]').count(), 0);
    return;
  }
  for (const key of ['middle', 'dogs']) {
    await slide.locator('[data-track="' + key + '"]').click();
    assert.equal(await slide.locator('.current-title').innerText(), key === 'middle' ? 'Vänner' : 'Dogs');
    for (let i = 1; i <= 3; i++) {
      await slide.locator('[data-count-next]').press('Enter');
      assert.equal(await slide.locator('[data-count-result] p').count(), i);
      const count = (key === 'middle' ? [3, 0, 1] : [2, 1, 1])[i-1];
      assert((await slide.locator('[data-count-result] strong').last().innerText())
        .endsWith(count + ' av totalt ' + [12, 6, 7][i-1]));
      assert(await slide.locator('details .math-steps > math').nth(i-1).evaluate(term => term.classList.contains('current-term')));
    }
    assert(await slide.locator('[data-count-next]').isDisabled());
    await capture(key);
    await slide.locator('[data-count-reset]').click();
    assert.equal(await slide.locator('.current-title').count(), 0);
    assert.equal(await slide.locator('[data-count-result]').innerText(), '');
  }
}

(async () => {
  const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined});
  try {
    for (const [width, height] of [[390,844],[768,900],[1280,800],[1920,1080]]) {
      const page = await browser.newPage({ viewport: {width, height} });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      for (const classroom of [false, true]) {
        await inspect(page, 'mangder-grundbegrepp', 'exempel-4', classroom, width);
        await inspect(page, 'mangdoperatorer', 'begrepp', classroom, width);
        await inspect(page, 'venndiagram', 'exempel-2b', classroom, width);
        assert.deepEqual(errors, []);
        console.log('OK', width, classroom ? 'klassrum' : 'elev');
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
