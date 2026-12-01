/* Ma3c course-planning browser regression: local site from repository root. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const data = require('../planering-data.json');
const assessmentDates = data.weeks.flatMap(week => week.items
  .filter(item => item.kind === 'assessment')
  .map(item => item.date)).sort();
const baseURL = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
const screenshotDir = path.resolve(process.env.QA_SCREENSHOT_DIR || 'mato1c-qa-screenshots/planering');

(async () => {
  fs.mkdirSync(screenshotDir, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox']
  });
  try {
    for (const [width, height] of [[390,844],[768,1024],[1280,800],[1920,1080]]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      await page.clock.install({ time: new Date('2026-12-01T10:00:00+01:00') });
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));
      const res = await page.goto(`${baseURL}/mato1c/planering/`, { waitUntil: 'networkidle' });
      assert.equal(res.status(), 200, 'Planning page must load');
      assert.equal(await page.locator('.week').count(), data.weeks.length);
      assert.equal(await page.locator('.lesson').count(), data.weeks.reduce((sum,w)=>sum+w.items.length,0));
      assert.equal(await page.locator('.overview > .instruction').count(), 1, 'Bookwork stays visible beside the exam overview');
      assert.equal(await page.locator('.lesson .building').count(), 0);
      assert.equal(await page.locator('.links a').count(), 50);
      assert.equal(await page.getByText('Uppgiftsnummer meddelas', {exact:false}).count(), 0);
      assert.equal(await page.locator('.links a').count(), data.weeks.flatMap(w=>w.items).reduce((sum,i)=>sum+(i.links?.length||0),0));
      for(const w of data.weeks) for(const [idx,item] of w.items.entries()){
        const row=page.locator(`#pass-${w.year}-${w.week}-${idx+1}`);
        if(item.pages) assert.equal(await row.locator('.pages').textContent(), 'Boksidor: '+item.pages);
        if(item.tasks) assert.equal(await row.locator('.tasks').textContent(), 'Uppgifter: '+item.tasks);
      }
      assert.match(await page.locator('#v2027-2 .lesson').first().textContent(), /218–220[\s\S]*4101–4106[\s\S]*4107–4109[\s\S]*4110–4111/);
      assert.equal(await page.locator('.week.is-current').count(), 1);
      assert.equal(await page.locator('#v2026-49').getAttribute('open'), '');
      assert.match(await page.locator('#now-title').innerText(), /Vecka 49/);
      assert.equal(await page.locator('#next-title').innerText(), 'Veckokoll och Andra chansen');
      assert.deepEqual(await page.locator('.assessment-entry').evaluateAll(rows => rows.map(row => row.dataset.date)), assessmentDates);
      assert.equal(await page.locator('.assessment-entry').count(), 8);
      assert.equal(await page.locator('.assessment-entry.is-past').count(), 3);
      assert.equal(await page.locator('.assessment-entry.is-next').count(), 1);
      assert.equal(await page.locator('.assessment-entry.is-next .next-tag:visible').count(), 1);
      assert.match(await page.locator('.assessment-entry.is-next').innerText(), /Veckokoll – integraler/);
      assert.match(await page.locator('#next-text').innerText(), /Nästa i ordningen: Veckokoll – integraler/);
      assert.equal(await page.locator('.assessment-entry.is-next a').getAttribute('aria-current'), 'step');
      assert.equal(await page.locator('.assessment-list').getByText('Veckokoll – gruppkoll', {exact:true}).count(), 1);
      assert.equal(await page.locator('.assessment-list').getByText('Veckokoll – derivata (delvis parvis)', {exact:true}).count(), 1);
      assert.equal(await page.locator('#v2026-41 .lesson').count(), 3);
      const independent = page.locator('#v2026-41 .lesson').filter({ hasText: 'Tangenter och derivata' });
      assert.equal(await independent.count(), 1);
      assert.match(await independent.textContent(), /fre 9 okt/i);
      assert.match(await independent.textContent(), /107–109/);
      assert.match(await independent.textContent(), /2249–2256[\s\S]*2257–2259[\s\S]*2260–2262/);
      assert.equal(await independent.locator('.links a').getAttribute('href'), '../kapitel-2/tangenter-och-derivata/');
      assert.equal(await page.locator('#v2026-42 .lesson').count(), 2, '13 October is one lesson with three subtopics');
      assert.equal(await page.locator('#v2026-37 .lesson').count(), 3, '8 September is one combined lesson');
      assert.equal(await page.locator('#v2026-37 .lesson').first().locator('.links a').count(), 2);
      assert.equal(await page.locator('#v2026-38 .assessment h3').textContent(), 'Veckokoll – gruppkoll');

      await page.screenshot({path:path.join(screenshotDir, `planering-oversikt-${width}.png`)});
      await page.locator('.assessment-entry.is-next a').click();
      assert.equal(await page.locator('#v2026-51').getAttribute('open'), '', 'Exam link must reveal its week');
      await page.locator('#toggle-all').click();
      assert.equal(await page.locator('.week[open]').count(), data.weeks.length);
      const overflow = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: window.innerWidth
      }));
      assert(overflow.content <= overflow.viewport + 2, `Horizontal overflow at ${width}px: ${JSON.stringify(overflow)}`);
      await page.screenshot({path:path.join(screenshotDir, `planering-${width}.png`),fullPage:true});

      await page.locator('#toggle-all').click();
      assert.equal(await page.locator('.week[open]').count(), 0);
      await page.locator('#now-link').click();
      assert.equal(await page.locator('#v2026-49').getAttribute('open'), '', 'Current-week hero must open its week');
      await page.locator('a[href="#v2027-2"]').click();
      assert.equal(await page.locator('#v2027-2').getAttribute('open'), '');
      assert.deepEqual(errors, [], `Browser errors at ${width}px`);
      await page.close();
    }
    for (const [date, title, pastCount] of [
      ['2026-09-18T12:00:00+02:00', 'Veckokoll – gruppkoll', 0],
      ['2026-10-23T12:00:00+02:00', 'Veckokoll – derivata', 1],
      ['2026-12-17T12:00:00+01:00', 'Veckokoll – integraler', 3],
      ['2027-02-12T12:00:00+01:00', 'Andra chansen – trigonometri', 5]
    ]) {
      const page = await browser.newPage();
      await page.clock.install({ time: new Date(date) });
      await page.goto(`${baseURL}/mato1c/planering/`);
      assert.equal(await page.locator('.assessment-entry.is-past').count(), pastCount, 'Past assessments on ' + date);
      assert.equal(await page.locator('.assessment-entry.is-next').count(), 1, 'Single next event on ' + date);
      assert.match(await page.locator('.assessment-entry.is-next .assessment-name').innerText(), new RegExp(title));
      await page.close();
    }
    const finished = await browser.newPage();
    await finished.clock.install({ time: new Date('2027-02-27T12:00:00+01:00') });
    await finished.goto(`${baseURL}/mato1c/planering/`);
    assert.equal(await finished.locator('.assessment-entry.is-next').count(), 0);
    assert.equal(await finished.locator('.assessment-entry.is-past').count(), 8);
    assert.match(await finished.locator('#next-text').innerText(), /Alla planerade veckokoll.*har passerat/);
    await finished.close();
    const request = await browser.newPage();
    const realLesson = await request.goto(`${baseURL}/mato1c/kapitel-3/primitiva-funktioner/`);
    assert.equal(realLesson.status(), 200, 'Linked lesson should be published at its target path');
    for(const href of ["kapitel-2/derivatans-definition/","kapitel-2/deriveringsregler/","kapitel-2/mer-om-polynom/","kapitel-2/potensfunktioner/","kapitel-2/tangenter-och-derivata/","kapitel-2/exponentialfunktioner-och-logaritmer/","kapitel-2/tillampningar/"]) {
      const result = await request.goto(`${baseURL}/mato1c/${href}`);
      assert.equal(result.status(), 200, `New planning link must load: ${href}`);
    }
    await request.close();
    console.log('Ma3c planning QA passed at 390, 768, 1280 and 1920 px.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
