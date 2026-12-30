'use strict';

const { chromium, webkit } = require('playwright');
const base = process.env.BASE || 'http://lektion.test';
const path = require('node:path');
const assert = require('node:assert/strict');

const cases = {
  'delbarhet-och-primtal': {kvadratrot: ['9<15<16', '3<15<5', '7·7=49']},
  'gemensamma-och-icke-gemensamma-faktorer': {
    'exempel-1': ['2', '2·2=4', '2·2·3=12'],
    'exempel-2': ['2', '2·2=4', '2·2·3=12', '12·2·2·5=240']
  },
  'kongruens-och-modulorakning': {
    'exempel-6': ['16·7=112', '112+1=113', '113+1=114'],
    'exempel-7': ['83·12=996', '1000−996=4', '1+4=5']
  },
  'talsystem-med-olika-baser': {
    'exempel-4a': ['769−1·512=257', '257−4·64=1', '1−0·8=1', '1−1·1=0'],
    'exempel-4b': ['769−3·256=1', '1−0·16=1', '1−1·1=0']
  }
};

async function check(browser, engine, slug, tests) {
  const page = await browser.newPage();
  const errors = [];
  if (!process.env.BASE) {
    // Serve project files from one origin, including the embedded Jafla panel.
    const root = path.resolve(__dirname, '../../..');
    await page.route('http://lektion.test/**', route => {
      const file = new URL(route.request().url()).pathname;
      const local = path.resolve(root, '.' + file + (file.endsWith('/') ? 'index.html' : ''));
      if (!local.startsWith(root + path.sep)) return route.abort();
      return route.fulfill({ path: local });
    });
  }
  page.setDefaultTimeout(4500);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + '/ma5/kapitel-2/' + slug + '/');
  const guide = JSON.parse(await page.locator('[data-jafla-guide]').textContent());
  assert.equal(Object.keys(guide).length, await page.locator('.slide').count() - (slug.startsWith('gem') ? 2 : 1));
  assert(!guide.avslutning);
  for (const [id, steps] of Object.entries(guide)) {
    await page.selectOption('#jump', id);
    assert(await page.locator('#' + id).locator(steps[0][0]).isVisible(), id + ' start');
    for (const [selector] of steps) {
      const target = page.locator('#' + id).locator(selector);
      await target.evaluate(e => {
        for (let a = e.parentElement; a; a = a.parentElement) if (a.matches('details')) a.open = true;
      }, undefined, {timeout: 2000});
      assert(await target.isVisible(), id + ' ' + selector);
    }
  }
  for (const [width, height] of [[390,844],[768,900],[1280,800],[1920,1080]]) {
    await page.setViewportSize({width,height});
    for (const mode of [false,true]) {
      if ((await page.getAttribute('#mode', 'aria-pressed')) !== String(mode)) await page.click('#mode');
      for (const [id, values] of Object.entries(tests)) {
        await page.selectOption('#jump', id);
        const model = page.locator('#' + id + ' [data-tal-walk]');
        const toggle = model.locator('[aria-expanded]');
        const visible = model.locator('[data-tal-line]:visible math');
        const digits = model.locator('[data-digit]');
        assert.equal(await visible.count(), 0);
        await toggle.press('Enter');
        for (let n=0; n<=values.length; n++) {
          if (n) await model.locator('[data-tal-next]').press('Enter');
          assert.deepEqual(await visible.allTextContents(), values.slice(0,n));
          if (id === 'kvadratrot' && n >= 2) assert.equal(await model.locator('msqrt:visible').count(),1);
          if (id === 'exempel-6') assert.equal(await page.locator('.tal-here span').textContent(), String(Math.max(0,n-1)));
          if (await digits.count()) {
            const expected = (769).toString(id.endsWith('a')?8:16);
            assert.equal((await digits.allTextContents()).join(''),expected.slice(0,n).padEnd(expected.length,'?'));
          }
          if (slug.startsWith('gem')) assert.equal(await model.locator('.tal-used').count(), n===4?9:2*n);
          assert(await model.evaluate(el => document.documentElement.scrollWidth <= innerWidth+1 &&
            [...el.querySelectorAll('math,table,button')].every(e=>e.getBoundingClientRect().right <= innerWidth+1)), [slug,id,n,width,mode].join(' '));
          if (process.env.MA5_STEG_BILDER && (n === 0 || n === 2 || n === values.length)) {
            await model.scrollIntoViewIfNeeded();
            await page.screenshot({path:path.join(process.env.MA5_STEG_BILDER, engine+'-'+width+'-'+Number(mode)+'-'+id+'-'+n+'.png')});
          }
        }
        await model.locator('[data-tal-reset]').press('Enter');
        assert.equal(await visible.count(), 0);
        await model.locator('[data-tal-next]').press('Enter');
        await page.selectOption('#jump', 'start');
        await page.selectOption('#jump', id);
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      }
    }
  }
  assert.deepEqual(errors,[]);
  console.log(engine,slug,'OK');
  await page.close();
}

(async () => {
  for (const engine of [chromium,webkit]) {
    const browser = await engine.launch();
    try {
      for (const [slug,tests] of Object.entries(cases)) await check(browser,engine.name(),slug,tests);
    } finally { await browser.close(); }
  }
})().catch(error => {console.error(error);process.exitCode=1;});
