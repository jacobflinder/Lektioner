const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const base = process.env.FY1_BASE_URL || 'http://127.0.0.1:8123';
const output = process.env.FY1_SCREENSHOTS || 'fy1-qa-screenshots/si-systemet';
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 }
];

async function screenshot(page, width, name) {
  await page.screenshot({ path: path.join(output, width + '-' + name + '.png'), fullPage: true });
}

async function assertFits(page, number) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Sidan ska rymmas vågrätt på bild ' + number);
  const clipped = await page.locator('.slide.active math, .slide.active table, .slide.active svg').evaluateAll(elements =>
    elements.filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.width && (rect.left < -1 || rect.right > innerWidth + 1 || element.scrollWidth > element.clientWidth + 2);
    }).map(element => element.tagName));
  assert.deepEqual(clipped, [], 'Matematik, tabeller och figurer ska rymmas på bild ' + number);
}

async function checkLesson(browser, viewport) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce', hasTouch: viewport.width < 800 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
  const url = new URL('fy1/kapitel-2/si-systemet/', base.replace(/\/?$/, '/'));
  try {
    assert((await page.goto(url.href)).ok());
    assert.equal(await page.locator('#classmode').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#jump option').count(), 11);
    assert.equal(await page.locator('.slide.active h1').innerText(), 'Mått som går att jämföra');
    const active = page.locator('.slide.active');
    const openingGoals = await active.locator('ol > li').allTextContents();
    assert.equal(openingGoals.length, 3);
    const go = number => page.locator('#jump').selectOption(String(number - 1));

    for (let number = 1; number <= 11; number++) {
      await go(number);
      assert.equal(await page.locator('#counter').innerText(), number + ' / 11');
      assert.equal(await active.locator('.step.open').count(), 0);
      await assertFits(page, number);
      await screenshot(page, viewport.width, 'bild-' + number + '-start');
      const steps = await active.locator('.step').count();
      for (let step = 0; step < steps; step++) {
        await page.locator('#step').click();
        assert.equal(await active.locator('.step.open').count(), step + 1);
      }
      if (steps) {
        await assertFits(page, number);
        await screenshot(page, viewport.width, 'bild-' + number + '-losning');
        await page.locator('#reset').click();
        assert.equal(await active.locator('.step.open').count(), 0);
      }
    }

    await go(2);
    assert.equal(await active.locator('tbody tr').count(), 7);
    await go(3);
    await active.locator('details summary').click();
    assert.equal(await active.locator('tbody tr:visible').count(), 16);
    await assertFits(page, 3);
    await screenshot(page, viewport.width, 'prefixreferens');
    await go(4);
    assert.equal(await active.getByText('Ljuset hinner 30 km.').isVisible(), false);
    await page.locator('#step').click();
    assert.equal(await active.locator('.step.open math').count(), 2);
    await page.locator('#step').click();
    assert.equal(await active.locator('.step.open math[display="block"]').count(), 8);
    assert.match(await active.locator('.step.open').last().innerText(), /30 000.*30\s*km/s);

    await go(8);
    const example = active.locator('#dimension-model');
    assert.equal(await example.locator('output').innerText(), '');
    for (const [mode, expected, minHeight, maxHeight] of [
      ['length', '1dm=10cm', 19, 21],
      ['area', '1dm2=10cm·10cm=100cm2', 107, 109],
      ['volume', '1dm3=10cm·10cm·10cm=1000cm3', 113, 115]
    ]) {
      const button = example.locator('[data-shape="' + mode + '"]');
      if (viewport.width < 800) await button.tap();
      else await button.click();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      const geometry = await example.locator('svg path').evaluate(shape => ({
        length: shape.getTotalLength(), height: shape.getBBox().height,
        stroke: getComputedStyle(shape).stroke
      }));
      assert(geometry.length > 200 && geometry.height >= minHeight && geometry.height <= maxHeight);
      assert.equal(geometry.stroke, 'rgb(20, 107, 123)');
      assert.equal(await example.locator('output').innerText(), '');
      const show = example.getByRole('button', { name: 'Visa omvandlingen' });
      await show.focus();
      await page.keyboard.press('Enter');
      assert.equal(await example.locator('output math').count(),1);
      assert.equal((await example.locator('output math').textContent()).replace(/\s/g,''),expected);
      assert.equal(await example.locator('svg foreignObject math').count(),1);
      assert.equal(await example.locator('[data-given] math').count(),1);
      await assertFits(page, 8);
      await screenshot(page, viewport.width, 'modell-' + mode);
    }
    await page.locator('#reset').click();
    assert.equal(await example.locator('output').innerText(), '');
    assert.equal(await example.locator('[data-shape="length"]').getAttribute('aria-pressed'), 'true');

    await go(9);
    assert.match(await active.innerText(), /201\. Stora och små tal samt SI-enheter/);
    assert.match(await active.innerText(), /SOC-32254388/);
    assert.match(await active.innerText(), /LRJ/);
    await go(10);
    assert.match(await active.innerText(), /alla uppgifter 201–207.*s\. 23/s);
    assert.equal(await active.locator('details').evaluate(details => details.open), false);
    await active.locator('summary').click();
    assert.equal(await active.locator('details').evaluate(details => details.open), true);
    await page.locator('#reset').click();
    assert.equal(await active.locator('details').evaluate(details => details.open), false);
    await page.locator('#repeatmode').click();
    assert.equal(await page.locator('#repeatmode').getAttribute('aria-pressed'), 'true');
    await page.locator('h1:visible').click();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#counter').innerText(), '11 / 11');
    const review = active.locator('.goal-review > li');
    assert.deepEqual(await review.locator('.goal-text').allTextContents(), openingGoals);
    assert.match(await review.nth(0).innerText(), /206.*204–205/);
    assert.match(await review.nth(1).innerText(), /201–205 och 207.*Värdesiffrorna/s);
    assert.match(await review.nth(2).innerText(), /201a, 202b och 202g.*beräknar sträckan/s);
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

async function checkSchedule(browser) {
  const page = await browser.newPage();
  try {
    const url = new URL('fy1/planering/', base.replace(/\/?$/, '/'));
    assert((await page.goto(url.href)).ok());
    const si = page.locator('[data-date="2026-01-20"]');
    assert.match(await si.textContent(), /201–207/);
    assert.equal(await si.locator('a').first().getAttribute('href'), '../kapitel-2/si-systemet/');
    assert.equal(await si.locator('.building').count(), 0);
    const pressure = page.locator('[data-date="2026-09-09"]');
    assert.match(await pressure.textContent(), /601–610 \(s\. 203\), 611–624 \(s\. 212–213\)/);
    assert(!/601–619/.test(await pressure.textContent()));
  } finally {
    await page.close();
  }
}

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE || undefined });
  try {
    for (const viewport of viewports) {
      await checkLesson(browser, viewport);
      console.log('SI-systemet: ' + viewport.width + ' × ' + viewport.height + ' OK');
    }
    await checkSchedule(browser);
    console.log('Webbplaneringen: lektionslänk och korrigerat uppgiftsintervall OK');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
