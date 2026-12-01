const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright');

(async () => {
  const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8123';
  const screenshotDir = 'mato1c-qa-screenshots/kapitel-1';
  await mkdir(screenshotDir, { recursive: true });
  const browser = await chromium.launch();
  try {
    const viewports = [
      { width: 390, height: 844 },
      { width: 768, height: 900 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ];
    for (const viewport of viewports) {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const chapter = base + '/mato1c/kapitel-1/';
      await page.goto(chapter);
      assert.equal(await page.locator('main li a').count(), 15);
      for (const [slug, count] of [
        ['introduktion', 10],
        ['polynom-och-rakneregler', 8],
        ['ekvationer', 10],
        ['ekvationer-och-faktorisering', 10],
        ['absolutbelopp', 12],
        ['funktioner', 11],
        ['polynomfunktioner', 10],
        ['rationella-uttryck', 10],
        ['forkorta-rationella-uttryck', 10],
        ['ekvationer-och-rationella-uttryck', 11],
        ['multiplicera-och-dividera-rationella-uttryck', 11],
        ['tangent-och-sekant', 10],
        ['gransvarde', 9],
        ['kontinuerliga-funktioner', 9],
        ['repetition-infor-provet', 10],
      ]) {
        await page.goto(chapter + slug + '/');
        const jump = page.locator('#jump');
        assert.equal(await jump.locator('option').count(), count);
        for (let index = 0; index < count; index++) {
          await jump.selectOption(String(index));
          const slide = page.locator('.slide:not([hidden])');
          assert.equal(await slide.count(), 1);
          assert.equal(await page.locator('#progress').textContent(), (index + 1) + ' / ' + count);
          assert.equal(await slide.locator('details[open]').count(), 0);
          if (slug === 'polynom-och-rakneregler' && index === 6) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1145–1151', '1152–1156', '1157–1159']);
          }
          if (slug === 'introduktion') {
            assert.equal(await slide.locator('sup, sub').count(), 0);
            assert.equal(await slide.locator('math mtext').count(), 0);
            assert(await slide.evaluate(el=>[...el.querySelectorAll('math mi, math mn, math mo')].every(e=>e.children.length===0)));
            if ([3,5,6,7,9].includes(index)) assert(await slide.locator('math').count() > 0);
            if (index === 5) {
              assert(await slide.locator('mfrac').count() >= 2);
              assert(await slide.locator('msup').count() >= 4);
            }
            if (index === 4) assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1104–1114','1115–1120','1121']);
            if (index === 8) assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1125–1135','1136–1139','1140–1141']);
            await page.screenshot({path:screenshotDir+'/introduktion-'+viewport.width+'-'+(index+1)+'-fraga.png',fullPage:true});
          }
          if (slug === 'introduktion' && index === 6) {
            assert.equal(await slide.locator('svg .skalstreck').count(), 4);
          }
          if ((slug === 'ekvationer' || slug === 'ekvationer-och-faktorisering') && index === 7) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1165–1173', '1174–1178', '1179–1182']);
            assert.match(await slide.textContent(), slug === 'ekvationer' ? /minst två hela nivåer/ : /alla tre nivåerna/);
          }
          if (slug === 'absolutbelopp' && index === 7) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1186–1191', '1192–1196', '1197']);
            assert.match(await slide.textContent(), /minst två hela nivåer/);
          }
          if (slug === 'funktioner' && index === 8) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1203–1211', '1212–1215', '1216']);
            assert.match(await slide.textContent(), /minst två hela nivåer/);
          }
          if (slug === 'funktioner' && index === 4) {
            assert.equal(await slide.locator('svg .graf-f, svg .graf-g').count(), 2);
          }
          if (slug === 'polynomfunktioner' && index === 7) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1219–1228', '1229–1238', '1239–1242']);
            assert.match(await slide.textContent(), /minst två hela nivåer/);
          }
          if (index === 0) {
            assert.doesNotMatch(await slide.innerText(), /Lektion\s+\d+/i);
          }
          if (slug === 'rationella-uttryck' && index === 7) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1304–1308', '1309–1314', '1315']);
            assert.match(await slide.innerText(), /minst två hela nivåer/);
          }
          if (slug === 'rationella-uttryck' && index === 5) {
            assert.equal(await slide.locator('svg .graf').count(), 2);
            assert.equal(await slide.locator('svg .hjalplinje').evaluate(line => getComputedStyle(line).fill), 'none');
          }
          if (slug === 'forkorta-rationella-uttryck' && index === 8) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1320–1328', '1329–1337', '1338–1343']);
            assert.match(await slide.innerText(), /minst två hela nivåer/);
          }
          if (slug === 'ekvationer-och-rationella-uttryck' && index === 8) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1348–1354', '1355–1362', '1363–1365']);
            assert.match(await slide.innerText(), /minst två hela nivåer/);
          }
          if (slug === 'forkorta-rationella-uttryck' && index === 3) {
            const steps = slide.locator('.berakningsrad');
            assert.equal(await steps.count(), 3);
            assert.equal(await steps.locator('msqrt').count(), 2);
            assert.equal(await steps.locator('msup').count(), 1);
            assert.equal(await steps.locator('mfrac').count(), 6);
          }
          if (['forkorta-rationella-uttryck', 'ekvationer-och-rationella-uttryck', 'multiplicera-och-dividera-rationella-uttryck', 'tangent-och-sekant', 'gransvarde'].includes(slug)) {
            assert.equal(await slide.locator('math mtext').count(), 0);
          }
          if (slug === 'multiplicera-och-dividera-rationella-uttryck' && index === 8) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1368–1374', '1375–1383', '1384–1389']);
            assert.match(await slide.innerText(), /minst två hela nivåer/);
          }
          if (slug === 'multiplicera-och-dividera-rationella-uttryck' && index === 5) {
            assert.equal(await slide.locator('p.fraga math mfrac mfrac').count(), 2);
          }
          if (slug === 'tangent-och-sekant' && index === 6) {
            const h = slide.locator('#h-steg');
            assert.equal(await slide.locator('#tangentlinje').isVisible(), false);
            assert.equal(await h.locator('option[value="0"]').count(), 0);
            for (const [step, k, x] of [['2', '3', '310'], ['-1', '1,5', '112'], ['0.25', '2,125', '194.5']]) {
              await h.selectOption(step);
              assert.equal(await slide.locator('#sekant-k').textContent(), k);
              assert.equal(await slide.locator('#punkt-q').getAttribute('cx'), x);
            }
          }
          if (slug === 'tangent-och-sekant' && index === 7) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1404–1410', '1411–1414', '1415–1418']);
            assert.match(await slide.innerText(), /minst två hela nivåer/);
          }
          if (slug === 'gransvarde' && index === 6) {
            assert.deepEqual(await slide.locator('.nivaer dd').allTextContents(), ['1421–1425', '1426–1431', '1432']);
          }
          if (slug === 'gransvarde' && index === 7) {
            assert.match(await slide.innerText(), /1430/);
            assert.match(await slide.innerText(), /1423, 1425, 1428/);
          }
          if (slug === 'kontinuerliga-funktioner' && index === 7) {
            assert.match(await slide.innerText(), /1434–1435/);
            assert.match(await slide.innerText(), /1440–1443/);
          }
          if (slug === 'repetition-infor-provet' && index === 8) {
            assert.match(await slide.innerText(), /1145–1159/);
            assert.match(await slide.innerText(), /1434–1443/);
          }
          for (const control of await slide.locator('summary').all()) {
            await control.click();
            assert.equal(await slide.locator(['kontinuerliga-funktioner', 'repetition-infor-provet'].includes(slug) ? 'details[open]:visible' : 'details[open] .kedja:visible').count(), 1);
          }
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          if (['forkorta-rationella-uttryck', 'ekvationer-och-rationella-uttryck', 'multiplicera-och-dividera-rationella-uttryck', 'tangent-och-sekant', 'gransvarde'].includes(slug)) {
            assert(await slide.evaluate(element => {
              const right = element.getBoundingClientRect().right;
              return [...element.querySelectorAll('math')].every(math => math.getBoundingClientRect().right <= right + 1);
            }));
          }
          if (slug === 'introduktion') {
            assert(await slide.evaluate(el=>[...el.querySelectorAll('math')].every(m=>{
              const a=el.getBoundingClientRect(),b=m.getBoundingClientRect();
              const figure=m.closest('figure'); const c=figure?.getBoundingClientRect(); return b.left>=a.left-1 && b.right<=a.right+1 && (!c || (b.left>=c.left-1 && b.right<=c.right+1)) && m.namespaceURI==='http://www.w3.org/1998/Math/MathML';
            })));
            await page.screenshot({path:screenshotDir+'/introduktion-'+viewport.width+'-'+(index+1)+'-aterkoppling.png',fullPage:true});
          }
          const evidenceSlides = { introduktion: 6, 'polynom-och-rakneregler': 6, ekvationer: 4, 'ekvationer-och-faktorisering': 6, absolutbelopp: 4, funktioner: 4, polynomfunktioner: 3, 'rationella-uttryck': 5, 'forkorta-rationella-uttryck': 4, 'ekvationer-och-rationella-uttryck': 6, 'multiplicera-och-dividera-rationella-uttryck': 5, 'tangent-och-sekant': 6, gransvarde: 3 };
          if (index === evidenceSlides[slug] && [390, 1920].includes(viewport.width)) {
            await page.screenshot({ path: screenshotDir + '/' + slug + '-' + viewport.width + '.png', fullPage: true });
          }
        }
        await jump.selectOption('0');
        assert.equal(await page.locator('details[open]').count(), 0);
        assert.equal(await page.locator('#prev').isDisabled(), true);
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
