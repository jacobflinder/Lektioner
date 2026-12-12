/* Ma3c course-planning browser regression: local site from repository root. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const engine = process.env.QA_BROWSER || 'chromium';

const data = require('../planering-data.json');
const individualExams = data.weeks.flatMap(week => week.items
  .filter(item => item.kind === 'assessment' && /^(Prov|Andra chansen) – /.test(item.title))
  .map(item => item.date)).sort();
const baseURL = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
const screenshotDir = path.resolve(process.env.QA_SCREENSHOT_DIR || 'mato1c-qa-screenshots/planering',engine);
const semantic = locator => locator.evaluate(e => {const copy=e.cloneNode(true);for(const m of copy.querySelectorAll('math'))m.replaceWith(document.createTextNode(m.getAttribute('aria-label')||m.textContent));return copy.textContent;});

(async () => {
  fs.mkdirSync(screenshotDir, { recursive: true });
  const browser = await (engine === 'webkit' ? webkit : chromium).launch(engine === 'webkit' ? {headless:true} : {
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
        if(item.tasks) assert.equal(await semantic(row.locator('.tasks')), 'Uppgifter: '+item.tasks);
        if(item.topics?.length) assert.deepEqual(await Promise.all((await row.locator('.subject-list li').all()).map(semantic)), item.topics);
        assert.equal(await row.locator('h3').textContent(), item.title);
        assert.deepEqual(await row.locator('.links a').evaluateAll(es=>es.map(e=>[e.textContent,e.getAttribute('href')])),(item.links||[]).map(([label,href])=>[label,'../'+href]));
        if(item.note)assert.equal(await row.locator('.source-note').textContent(),item.note);
        assert.equal(await row.getAttribute('data-date'),item.date||null);
      }
      assert.match(await page.locator('#v2027-2 .lesson').first().textContent(), /218–220[\s\S]*4101–4106[\s\S]*4107–4109[\s\S]*4110–4111/);
      assert.equal(await page.locator('.week.is-current').count(), 1);
      assert.equal(await page.locator('#v2026-49').getAttribute('open'), '');
      assert.match(await page.locator('#now-title').innerText(), /Vecka 49/);
      assert.equal(await page.locator('#next-title').innerText(), 'Prov och andra chansen');
      assert.deepEqual(await page.locator('.assessment-entry').evaluateAll(rows => rows.map(row => row.dataset.date)), individualExams);
      assert.equal(await page.locator('.assessment-entry').count(), 7);
      assert.equal(await page.locator('.assessment-entry.is-past').count(), 2);
      assert.equal(await page.locator('.assessment-entry.is-next').count(), 1);
      assert.equal(await page.locator('.assessment-entry.is-next .next-tag:visible').count(), 1);
      assert.match(await page.locator('.assessment-entry.is-next').innerText(), /Prov – integraler/);
      assert.match(await page.locator('#next-text').innerText(), /Nästa i ordningen: Prov – integraler/);
      assert.equal(await page.locator('.assessment-entry.is-next a').getAttribute('aria-current'), 'step');
      assert.equal(await page.locator('.assessment-list').getByText('Gruppkoll').count(), 0);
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
      assert.equal(await page.locator('#v2026-38 .assessment h3').textContent(), 'Gruppkoll');

      await page.screenshot({path:path.join(screenshotDir, `planering-oversikt-${width}.png`)});
      await page.locator('.assessment-entry.is-next a').click();
      assert.equal(await page.locator('#v2026-51').getAttribute('open'), '', 'Exam link must reveal its week');
      assert.equal(new URL(page.url()).hash,'#pass-2026-51-2');
      assert.equal(await page.locator('#pass-2026-51-2').isVisible(),true);
      await page.locator('#toggle-all').click();
      assert.equal(await page.locator('.week[open]').count(), data.weeks.length);
      assert.equal(await page.locator('.schedule math:not(.revision-topics math)').count(),4);
      assert.deepEqual(await page.locator('.schedule math:not(.revision-topics math)').evaluateAll(es=>es.map(e=>[e.namespaceURI,e.firstElementChild.localName,[...e.firstElementChild.children].map(c=>c.textContent),e.getAttribute('aria-label'),e.getBoundingClientRect().width>0])),[['http://www.w3.org/1998/Math/MathML','msup',['e','x'],'eˣ',true],['http://www.w3.org/1998/Math/MathML','msup',['a','x'],'aˣ',true],['http://www.w3.org/1998/Math/MathML','msup',['e','x'],'eˣ',true],['http://www.w3.org/1998/Math/MathML','msup',['a','x'],'aˣ',true]]);
      const revision=page.locator('#pass-2026-51-1 .revision-topic');
      assert.equal(await revision.count(),6,'Six integral revision topics in the actual revision pass');
      assert.equal(await revision.locator('math').count()>4,true,'Revision contains semantic maths');
      assert.equal(await revision.filter({has:page.locator('summary')}).count(),6);
      const raw=await page.locator('.schedule').evaluate(e=>{const c=e.cloneNode(true);c.querySelectorAll('math').forEach(m=>m.remove());return c.textContent;});
      assert.ok(!/[ea]ˣ/.test(raw),'No raw Unicode exponent outside math');
      await page.locator('#v2026-42').screenshot({path:path.join(screenshotDir,`planering-42-${width}.png`)});
      await page.locator('#v2026-42 > summary').click();
      await page.waitForFunction(()=>document.querySelector('#toggle-all').getAttribute('aria-pressed')==='false');
      await page.locator('#v2026-42 > summary').click();
      await page.waitForFunction(()=>document.querySelector('#toggle-all').getAttribute('aria-pressed')==='true');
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
      const states=await page.locator('.week').evaluateAll(es=>es.map(e=>e.open));
      await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
      assert.equal(await page.locator('.week[open]').count(),25);
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      assert.deepEqual(await page.locator('.week').evaluateAll(es=>es.map(e=>e.open)),states);
      await page.goto(`${baseURL}/mato1c/planering/#pass-2026-51-2`);
      assert.equal(await page.locator('#pass-2026-51-2').isVisible(),true,'Direct assessment URL opens correct week');
      await page.evaluate(()=>location.hash='v2027-8');
      await page.waitForFunction(()=>document.querySelector('#v2027-8').open);
      await page.goto(`${baseURL}/mato1c/planering/#%ZZ`);
      assert.equal(await page.locator('.week').count(),25,'Malformed fragment must not abort initialization');
      assert.deepEqual(errors, [], `Browser errors at ${width}px`);
      await page.close();
    }
    for (const [date, title, pastCount] of [
      ['2026-10-23T12:00:00+02:00', 'Prov – derivata', 0],
      ['2026-12-17T12:00:00+01:00', 'Prov – integraler', 2],
      ['2027-02-12T12:00:00+01:00', 'Andra chansen – trigonometri', 4]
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
    assert.equal(await finished.locator('.assessment-entry.is-past').count(), 7);
    assert.match(await finished.locator('#next-text').innerText(), /Alla planerade prov.*har passerat/);
    await finished.close();
    const request = await browser.newPage();
    const realLesson = await request.goto(`${baseURL}/mato1c/kapitel-3/primitiva-funktioner/`);
    assert.equal(realLesson.status(), 200, 'Linked lesson should be published at its target path');
    for(const href of [...new Set(data.weeks.flatMap(w=>w.items.flatMap(i=>(i.links||[]).map(l=>l[1]))))]) {
      const result = await request.goto(`${baseURL}/mato1c/${href}?qa-link=1`);
      assert.equal(result.status(), 200, `New planning link must load: ${href}`);
    }
    await request.close();
    console.log('Ma3c planning QA passed at 390, 768, 1280 and 1920 px.');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
