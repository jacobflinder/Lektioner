// Starta en lokal webbserver i reporoten. Ange adressen med MA5_ORIGIN.
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');

async function check(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.setDefaultTimeout(5000);
    const open = path => page.goto(new URL('/ma5/kapitel-1/' + path, process.env.MA5_ORIGIN).href);
    await open('introduktion/#start');
    await page.click('#start summary');
    for (const n of [2, 4, 6]) await page.check('#start input[value="' + n + '"]');
    assert.match(await page.innerText('#dice'), /Alla jämna/);
    await page.click('#clearDice');
    assert.equal(await page.locator('#start input:checked').count(), 0);

    await open('introduktion/#diskret');
    const marker = page.locator('#diskret svg circle').last();
    assert.equal(await marker.isVisible(), false);
    await page.click('#diskret summary');
    await marker.waitFor({state:'visible'});
    await open('introduktion/#platser');
    await page.focus('#swap');
    await page.keyboard.press('Enter');
    assert.match(await page.innerText('#placement'), /B, A/);
    await page.keyboard.press('Enter');
    assert.match(await page.innerText('#placement'), /A, B/);

    await open('ladprincipen/#princip');
    for (const sequence of ['000', '001']) {
      for (const box of sequence) await page.click('[data-add="' + box + '"]');
      assert.equal(await page.locator('#tokens-a span').count(), sequence.lastIndexOf('0') + 1);
      await page.click('#box-reset');
      assert.equal(await page.locator('#box-model span').count(), 0);
    }
    await open('ladprincipen/#generell');
    for (const [value, feedback] of [['1', /3 \+ 3 \+ 3/], ['2', /tionde/], ['3', /Tolv ger garantin/]]) {
      await page.selectOption('#generell select', value);
      await page.click('#generell button[type=submit]');
      assert.match(await page.innerText('#generell [role=status]'), feedback);
    }

    await open('multiplikations-och-additionsprincipen/#addition');
    for (const [filter, count] of [['shirt',16], ['spray',12], ['both',8], ['either',20], ['',0]]) {
      await page.selectOption('#condition', filter);
      assert.equal(await page.locator('#clothes .match').count(), count);
      assert.ok((await page.innerText('#result')).includes(count ? count + '/24' : ''));
    }
    await open('multiplikations-och-additionsprincipen/#stod');
    for (const item of await page.locator('#stod summary').all()) await item.click();
    assert.equal(await page.locator('#stod math:visible').count(), 3);
    console.log('PASS Ma5 vecka 3', engine.name());
  } finally {
    await browser.close();
  }
}
(async () => {
  for (const engine of [chromium, webkit]) await check(engine);
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
