'use strict';
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const engine = process.env.QA_BROWSER || 'chromium';
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:8123';
const lessons = ['sinussatsen', 'sinussatsens-tva-fall', 'cosinussatsen', 'tillampningar-och-problemlosning'];

(async () => {
  const browser = await (engine === 'webkit' ? webkit : chromium).launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    for (const lesson of lessons) {
      await page.goto(origin + '/mato1c/kapitel-4/' + lesson + '/');
      assert.equal(await page.locator('html').getAttribute('data-pf-enabled'), null);
      await page.locator('#pf-handle').click();
      await page.locator('#pf-toggle').click();
      assert.equal(await page.locator('html').getAttribute('data-pf-enabled'), 'true');
      assert.equal(await page.locator('#pf-value').textContent(), '20 %');
      await page.locator('#pf-range').fill('40');
      assert.equal(await page.locator('#pf-value').textContent(), '40 %');
      await page.locator('#pf-default').click();
      assert.equal(await page.locator('#pf-value').textContent(), '20 %');
      await page.locator('#pf-close').click();
      await page.locator('#jump').selectOption('2');
      const steps = page.locator('.slide.active .v45-tools button');
      if (await steps.count()) {
        await steps.first().click();
        if (await steps.nth(2).isEnabled()) await steps.nth(2).click();
        await steps.first().click();
      }
      await page.locator('body').click({ position: { x: 10, y: 100 } });
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#jump').inputValue(), '3');
      await page.locator('#j15-open').click();
      const panel = page.frameLocator('#j15-dialog iframe');
      await panel.locator('#context').waitFor();
      await panel.locator('[data-mode=explain]').click();
      await panel.locator('body').press('Escape');
      await page.locator('#j15-dialog').waitFor({ state: 'hidden' });
      await page.locator('#pf-handle').click();
      await page.locator('#pf-toggle').click();
      assert.equal(await page.locator('html').getAttribute('data-pf-enabled'), null);
      console.log(lesson, engine, 'PASS fokus, steg, tangentbord och Jafla');
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
