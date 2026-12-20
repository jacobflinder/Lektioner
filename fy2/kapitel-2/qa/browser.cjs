const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { checkGeometry } = require('../../kapitel-1/qa/centralrorelse-browser.cjs');

const root = path.resolve(__dirname, '../../..');
const chapter = '/fy2/kapitel-2/';
const lessonSlugs = ['hookes-lag', 'harmoniska-svangningar-introduktion', 'harmoniska-svangningar-fortsattning', 'pendlar-och-resonans', 'vagrorelser-och-staende-vag-i-strang', 'ljudvagor-och-staende-vag-i-pipa', 'brytningslagen-och-huygens-princip', 'vagor-och-interferens', 'vagor-aterblick'];
const screenshots = process.env.FY2_SCREENSHOTS;
const mediaType = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css' };
const server = http.createServer(async (request, response) => {
  const requestPath = new URL(request.url, 'http://localhost').pathname;
  const pathname = requestPath.endsWith('/') ? requestPath + 'index.html' : requestPath;
  const file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const contents = await fs.readFile(file);
    response.writeHead(200, { 'Content-Type': mediaType[path.extname(file)] || 'application/octet-stream' }).end(contents);
  } catch {
    response.writeHead(404).end();
  }
});

async function checkLesson(page, base, slug, label, failures) {
  assert.equal((await page.goto(base + chapter + slug + '/')).status(), 200);
  assert.equal(await page.locator('#pf-handle').count(), 1);
  assert.equal(await page.locator('[data-start-question]').count(), 1);
  assert.equal(await page.locator('[data-start-recall]').isVisible(), false);
  assert.equal(await page.locator('math').evaluateAll(nodes =>
    nodes.every(node => node.namespaceURI === 'http://www.w3.org/1998/Math/MathML' &&
      [...node.querySelectorAll('mfrac,msup,msub')].every(part => part.children.length === 2))), true);
  assert.equal(await page.locator('#goals-and-exercises + ul > li').count(), 3);
  if (slug === 'pendlar-och-resonans') {
    const lessonText = await page.locator('main').textContent();
    assert.equal(await page.locator('h1').textContent(), 'Pendlar och resonans');
    assert.match(lessonText, /Kunskapsmatrisen, quizkod 57GYEP/);
    assert.doesNotMatch(lessonText, /57GYEP.*Socrative|Socrative.*57GYEP/i);
    assert.doesNotMatch(lessonText, /station/i, 'the teacher source does not describe station rotation');
  }
  if (slug === 'harmoniska-svangningar-fortsattning') {
    const lessonText = await page.locator('main').textContent();
    assert.match(lessonText, /Kunskapsmatrisen, quizkod 57GYEP/);
    assert.doesNotMatch(lessonText, /57GYEP.*Socrative|Socrative.*57GYEP/i);
  }

  const picker = page.locator('#slide-picker');
  const count = await picker.locator('option').count();
  assert.equal(count, await page.locator('.slide').count(), slug + ' navigation must match the number of lesson slides');
  const measure = async (id) => {
    try {
      await checkGeometry(page, id);
    } catch (error) {
      failures.push({ variant: id, faults: error.actual || error.message });
    }
    if (screenshots) await page.screenshot({path: path.join(screenshots, id + '.png'), fullPage: true});
  };

  for (let index = 0; index < count; index++) {
    await picker.selectOption(String(index));
    const slide = page.locator('.slide.active');
    const key = label + '-' + slug + '-' + String(index + 1).padStart(2, '0');
    await measure(key);
    assert.equal(await slide.locator('.answer:visible').count(), 0);
    for (const button of await slide.locator('[data-disclose]:visible').all()) {
      const id = await button.getAttribute('aria-controls');
      const panel = slide.locator('#' + id);
      const iframe = panel.locator('[data-video-src]');
      const src = await iframe.count() ? await iframe.getAttribute('data-video-src') : null;
      if (src) assert.equal(await iframe.getAttribute('src'), null);
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), 'true');
      assert.equal(await panel.isVisible(), true);
      if (src) assert.equal(await iframe.getAttribute('src'), src);
      if (id === 'hook-forces-answer') assert.equal(await slide.locator('#hook-forces').isVisible(), true);
      if (id === 'pendel-components') assert.equal(await slide.locator('#pendel-force').isVisible(), true);
      await measure(key + '-' + id);
      await button.click();
      assert.equal(await button.getAttribute('aria-expanded'), 'false');
      assert.equal(await panel.isVisible(), false);
    }
  }
}

async function setRange(page, selector, value) {
  await page.locator(selector).evaluate((input, nextValue) => {
    if (!(input instanceof HTMLInputElement) || input.type !== 'range') throw new Error('Expected range input: ' + input.id);
    input.value = String(nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

async function checkFocusAndModel(page, base, label) {
  await page.goto(base + chapter + 'hookes-lag/');
  await page.locator('#slide-picker').selectOption('3');
  await page.locator('#pf-handle').click();
  await page.locator('#pf-toggle').click();
  await page.locator('#pf-close').click();
  await page.locator('[aria-controls="hook-forces-answer"]').click();
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.slide.active svg.diagram')).opacity) === 1);
  await page.waitForFunction(() => document.querySelector('#hook-forces-answer math').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  if (screenshots) await page.screenshot({path: path.join(screenshots, label + '-focus-hook.png'), fullPage: true});

  await page.goto(base + chapter + 'harmoniska-svangningar-introduktion/');
  await page.locator('#slide-picker').selectOption('3');
  await page.locator('[aria-controls="osc-model"]').click();
  await page.waitForFunction(() => document.querySelector('#osc-model figure').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  const slider = page.locator('#osc-phase');
  for (const [phase, x, y, springEnd] of [[0, 153, 91, 83], [25, 200.25, 48, 50], [50, 247.5, 91, 83], [75, 294.75, 134, 116], [100, 342, 91, 83]]) {
    await setRange(page, '#osc-phase', phase);
    assert.equal(await slider.getAttribute('aria-valuetext'), phase + ' procent av perioden');
    assert.equal(await page.locator('[data-osc-percent]').textContent(), String(phase));
    const dot = page.locator('[data-osc-dot]');
    assert.equal(Number(await dot.getAttribute('cx')), x);
    assert.equal(Number(await dot.getAttribute('cy')), y);
    const weight = page.locator('[data-osc-weight]');
    assert.equal(Number(await weight.getAttribute('y')), springEnd);
  }
  await setRange(page, '#osc-phase', 25);
  if (screenshots) await page.screenshot({path: path.join(screenshots, label + '-focus-model.png'), fullPage: true});

  await page.goto(base + chapter + 'harmoniska-svangningar-fortsattning/');
  await page.locator('#slide-picker').selectOption('6');
  await setRange(page, '#pendulum-length', '1.2');
  assert.equal(await page.locator('[data-model-length-output]').textContent(), '1,20 m');
  assert.equal(await page.locator('[data-model-period]').textContent(), '2,20');
  const pendulumBob = page.locator('[data-model-bob]');
  const initialX = await pendulumBob.getAttribute('cx');
  await page.locator('[data-model-play]').click();
  await page.waitForFunction(value => document.querySelector('[data-model-bob]').getAttribute('cx') !== value, initialX);
  assert.equal(await page.locator('[data-model-play]').getAttribute('aria-pressed'), 'true');
  await page.locator('[data-model-play]').click();
  assert.equal(await page.locator('[data-model-play]').getAttribute('aria-pressed'), 'false');
  if (screenshots) await page.screenshot({path: path.join(screenshots, label + '-pendulum-model.png'), fullPage: true});

  await page.goto(base + chapter + 'pendlar-och-resonans/');
  await page.locator('#slide-picker').selectOption('4');
  await setRange(page, '#drive-ratio', '1.00');
  assert.match(await page.locator('[data-response-note]').textContent(), /nära egenfrekvensen|sammanfaller/);
  const lowDampingPeak = Number(await page.locator('[data-response-dot]').getAttribute('cy'));
  await setRange(page, '#damping', 2);
  const highDampingPeak = Number(await page.locator('[data-response-dot]').getAttribute('cy'));
  assert.ok(highDampingPeak > lowDampingPeak, 'damping lowers the qualitative resonance peak');
  assert.equal(await page.locator('[data-damping-output]').textContent(), 'Stor');
  if (screenshots) await page.screenshot({path: path.join(screenshots, label + '-resonance-model.png'), fullPage: true});
}

async function checkInterference(page, base, label) {
  await page.goto(base + chapter + 'vagor-och-interferens/');
  const picker = page.locator('#slide-picker');
  await picker.selectOption('1');
  await page.locator('[aria-controls="sum-answer"]').click();
  await page.locator('#sum-mode').selectOption('opposite');
  for (const phase of [0, 25, 50, 75, 100]) {
    await setRange(page, '#sum-time-range', phase);
    assert.ok(Math.abs(Number(await page.locator('#sum-dot3').getAttribute('cy')) - 193) < 1e-8);
  }
  await page.locator('#sum-mode').selectOption('unequal');
  await setRange(page, '#sum-time-range', 0);
  assert.notEqual(Number(await page.locator('#sum-dot3').getAttribute('cy')), 193);
  await picker.selectOption('3');
  assert.equal(await page.locator('#compare-a').isVisible(), false);
  await page.locator('[aria-controls="path-a"]').click();
  assert.equal(await page.locator('#compare-a').isVisible(), true);
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.slide.active svg.diagram')).opacity) === 1);
  await checkGeometry(page, label + '-path-comparison');
  await page.locator('[aria-controls="path-a"]').click();
  assert.equal(await page.locator('#compare-a').isVisible(), false);
  await picker.selectOption('5');
  await page.locator('[aria-controls="tank-answer"]').click();
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.slide.active svg.diagram')).opacity) === 1);
  const before = await page.locator('#tank-lines path').count();
  await setRange(page, '#tank-lambda', 42);
  assert.ok(await page.locator('#tank-lines path').count() > before);
  const pattern = await page.locator('#tank-lines').innerHTML();
  const fronts = await page.locator('#tank-fronts').innerHTML();
  await setRange(page, '#tank-time', 60);
  assert.equal(await page.locator('#tank-lines').innerHTML(), pattern);
  assert.notEqual(await page.locator('#tank-fronts').innerHTML(), fronts);
  await checkGeometry(page, label + '-interference-pattern');
  if (screenshots) await page.screenshot({path: path.join(screenshots, label + '-focus-interference.png'), fullPage: true});
}

(async () => {
  if (screenshots) await fs.mkdir(screenshots, {recursive: true});
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const failures = [];
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      for (const [width, height] of [[390,844],[768,1024],[920,1041],[1280,800],[1920,1080]]) {
        const label = engine.name() + '-' + width;
        const page = await browser.newPage({viewport: {width, height}, hasTouch: width === 390});
        const errors = [];
        page.on('pageerror', error => errors.push(error.stack || error.message));
        await page.route('https://www.youtube-nocookie.com/embed/**', route => route.abort('blockedbyclient'));
        assert.equal((await page.goto(base + '/fy2/')).status(), 200);
        await page.locator('a[href="kapitel-2/"]').click();
        assert.equal(await page.locator('.chapter-list a').count(), lessonSlugs.length);
        for (const slug of lessonSlugs) await checkLesson(page, base, slug, label, failures);
        await checkFocusAndModel(page, base, label);
        await checkInterference(page, base, label);
        assert.deepEqual(errors, [], label + ' page errors:\n' + errors.join('\n\n'));
        await page.close();
      }
    } finally {
      await browser.close();
    }
  }
  assert.deepEqual(failures, []);
  console.log('Kapitel 2: figurer, formler och fokus i Chromium och WebKit');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => server.close());

