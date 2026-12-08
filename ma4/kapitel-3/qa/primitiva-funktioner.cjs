'use strict';

const assert = require('node:assert/strict');
const { verifyLesson, semanticText } = require('../../kapitel-2/qa/verify-lesson.cjs');

function near(x, y, tolerance = .025) {
  assert.ok(Math.abs(x - y) <= tolerance, `${x} ≠ ${y}`);
}

for (const x of [-.5, 0, .75]) {
  const F = t => 1.5 * Math.exp(2 * t) + t ** 2 + 2.5;
  const G = t => .5 * Math.sin(4 * t) + t ** 3 - 2;
  const delta = 1e-5;
  near((F(x + delta) - F(x - delta)) / (2 * delta), 3 * Math.exp(2 * x) + 2 * x, 1e-7);
  near((G(x + delta) - G(x - delta)) / (2 * delta), 2 * Math.cos(4 * x) + 3 * x ** 2, 1e-7);
}

async function verifyFamily(slide) {
  const select = slide.locator('#familj-c');
  const status = slide.locator('#familj-status');
  const page = slide.page();
  const width = page.viewportSize().width;
  assert.equal(await slide.locator('label[for="familj-c"]').innerText(), 'C – konstant som flyttar grafen i y-led');
  assert.ok(await slide.locator('.aktuell').evaluate(element =>
    Boolean(element.compareDocumentPosition(document.getElementById('familj-c')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  assert.equal(await select.inputValue(), '0');
  for (const [c, shownC, shownHeight] of [[-2,'−2',0],[0,'0',2],[2,'2',4]]) {
    await select.selectOption(String(c));
    assert.equal(await slide.locator('#konstant-insatt').textContent(), shownC);
    assert.equal(await slide.locator('#punkt-varde').textContent(), String(shownHeight));
    const substitution = await slide.locator('.aktuell math').first().textContent();
    assert.equal(substitution.replace(/\s/g, ''), `F(1)=2·12+(${shownC})=${shownHeight}`);
    assert.match(await semanticText(status), new RegExp(`\\(1; ${shownHeight}\\).*lutning är 4`));
    const svg = slide.locator('.modell-lage svg:visible');
    assert.equal(await svg.count(), 1);
    const yScale = 196 / 11;
    const xScale = 352 / 3.3;
    const translateY = y => 210 - (y + 3.1) * yScale;
    const mark = svg.locator('circle');
    near(Number(await mark.getAttribute('cx')), 220 + xScale);
    near(Number(await mark.getAttribute('cy')), translateY(shownHeight));
    const tangent = await svg.locator('.tangent').evaluate(path => {
      const points = path.getAttribute('d').slice(1).split('L').map(point => point.split(' ').map(Number));
      return [points[0], points.at(-1)];
    });
    near(-(tangent[1][1] - tangent[0][1]) / (tangent[1][0] - tangent[0][0]) * xScale / yScale, 4);
    near(tangent[0][1], translateY(4 * -1.65 - 2 + c));
    if (c) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({path: `/tmp/ma4-primitiva-funktioner-qa/${width}-konstant-${c}.png`,fullPage:width<1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('konstanten');
  assert.equal(await select.inputValue(), '0');
  assert.match(await semanticText(status), /P = \(1; 2\)/);
}

verifyLesson({
  slug: 'primitiva-funktioner',
  chapter: 'kapitel-3',
  route: ['start','konstanten','potenser','trigonometri','exponential-och-logaritm','dubbla-vinkeln','villkor','din-tur','bokarbete','mal'],
  choices: {
    start: ['1','2', /förslaget F/, /F′ ska bli/],
    potenser: ['1','2', /nya exponenten är 3/, /termen i F blir 2x³/],
    trigonometri: ['1','2', /derivatan av cosinus/i, /två minustecknen/],
    'exponential-och-logaritm': ['1','2', /behåll faktorn/, /2 ln x är 2\/x/],
    'dubbla-vinkeln': ['2','3', /är 2u/, /Dubbla 2x till 4x/],
    villkor: ['1','2', /e⁰ = 1/, /bidrar med 3\/2/]
  },
  answers: {
    konstanten: [/F′\(x\)=4x\+0/, /F′\(x\)=f\(x\)/],
    potenser: [/F\(x\)=2x3−2x2\+3x\+C/, /F′\(x\)=6x2−4x\+3=f\(x\)/],
    trigonometri: [/F\(x\)=−3cos\(2x\)2\+C/, /F′\(x\)=3sin\(2x\)=f\(x\)/],
    'exponential-och-logaritm': [/F\(x\)=4e3x3\+2ln\(x\)\+C/, /F′\(x\)=4e3x\+2x=f\(x\)/],
    'dubbla-vinkeln': [/=3−3cos\(4x\)/, /F\(x\)=3x−3sin\(4x\)4\+C/],
    villkor: [/F\(x\)=3e2x2\+x2\+C/, /32\+C=4⇔C=52/, /F\(x\)=3e2x2\+x2\+52/],
    'din-tur': [/C=−2/, /G\(x\)=sin\(4x\)2\+x3−2/, /G′\(x\)=2cos\(4x\)\+3x2/, /G\(0\)=−2/]
  },
  book: ['144–147','3104–3110','3111–3113','3114–3115','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) {
    if (id === 'konstanten') await verifyFamily(slide);
    if (id === 'start') {
      assert.equal((await slide.locator('.math-givens math').textContent()).replace(/\s/g,''),'F′(x)=f(x)');
      const course = await slide.page().request.get(new URL('../../',slide.page().url()).href);
      assert.ok(course.ok());
      assert.match(await course.text(), /href=['"]kapitel-3\//);
    }
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
