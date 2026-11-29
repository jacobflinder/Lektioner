'use strict';

const assert = require('node:assert/strict');
const { verifyLesson } = require('../../kapitel-2/qa/verify-lesson.cjs');

const area = points => Math.abs(points.reduce((s, [x,y], i) => {
  const [a,b] = points[(i + 1) % points.length];
  return s + x*b - y*a;
}, 0)) / 2;

async function inspectShift(slide) {
  const page = slide.page();
  const select = slide.locator('#skift');
  assert.equal(await slide.locator('label[for=skift]').textContent(), 'C – gemensam höjdförskjutning');
  assert.ok(await slide.locator('.modellvarde').evaluate(node => Boolean(
    node.compareDocumentPosition(document.getElementById('skift')) & Node.DOCUMENT_POSITION_FOLLOWING
  )));
  let previous;
  for (const c of [0,-2,-4]) {
    await select.selectOption(String(c));
    assert.equal(await slide.locator('#ovre-c').textContent(), String(c).replace('-', '−'));
    assert.equal(await slide.locator('#undre-c').textContent(), String(c).replace('-', '−'));
    assert.equal(await slide.locator('[data-skift]:visible').count(), 1);
    const graph = slide.locator(`[data-skift="${c}"] svg`);
    assert.ok(await graph.isVisible());
    const points = (await graph.locator('polygon').getAttribute('points')).split(' ').map(pair => pair.split(',').map(Number));
    const [x0,y0] = points[0];
    const yScale = 196 / 8.75;
    assert.ok(Math.abs(y0 - (210 - (3 + c + 4.7) * yScale)) < .02);
    assert.ok(Math.abs(points.at(-1)[1] - y0 - 3 * yScale) < .02);
    assert.ok(Math.abs(points.at(-1)[0] - x0) < .02);
    if (previous) assert.ok(Math.abs(area(points) - previous) < 3, 'En gemensam förskjutning ändrade figurens area');
    previous = area(points);
    if (c === -4) {
      const width = page.viewportSize().width;
      await page.screenshot({path: `/tmp/ma4-arean-mellan-tva-kurvor-qa/${width}-c-negativ.png`, fullPage: width < 1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('forskjutning');
  assert.equal(await select.inputValue(), '0');
}

async function inspectDemo(slide) {
  const page = slide.page();
  const frame = slide.locator('#desmos-ram');
  const demo = slide.locator('#desmos-demo');
  assert.equal(await frame.getAttribute('src'), null);
  const external = process.env.MA4_QA_LIVE_DESMOS === 'true';
  if (!external) await page.route('https://www.desmos.com/calculator/tnhc7nhdlt?**', route =>
    route.fulfill({ contentType: 'text/html', body: '<p>Desmos-demo</p>' }));
  await demo.locator('summary').press('Enter');
  await frame.waitFor();
  await page.waitForFunction(() => document.getElementById('desmos-ram').src.includes('/tnhc7nhdlt'));
  if (external) {
    const embedded = frame.contentFrame();
    await embedded.locator('.dcg-graph-paper-focusable').waitFor({state:'visible', timeout:25000});
  }
  assert.match(await slide.getByRole('link').getAttribute('href'), /calculator\/tnhc7nhdlt\?lang=sv-SE/);
  await demo.locator('summary').press('Enter');
  assert.equal(await frame.isVisible(), false);
}

verifyLesson({
  slug: 'arean-mellan-tva-kurvor', chapter:'kapitel-3',
  route: ['start','skillnaden','forskjutning','demo','byte','tre','par','din-tur','bokarbete','mal'],
  choices: {
    start: ['1','2',/övre kurvans y-värde/,/avståndet mellan dem/],
    skillnaden: ['1','2',/undre funktionens hela uttryck/,/subtrahera −x ger \+x/],
    byte: ['1','2',/x = 1 och x = 3/,/linjen är överst/i],
    tre: ['2','1',/områdets undersida/,/längst ned i båda delarna/]
  },
  answers: {
    skillnaden: [/\[x33\+x22\+x\]02/, /=203/],
    forskjutning: [/\(3\+C\)−\(x\+C\)/, /\(6−2\)−0=4/],
    byte: [/x·\(x−2\)=0/, /A=43\+203=8/],
    tre: [/x=43/, /x=83/, /A=43\+43=83/],
    par: [/A=∫01x2dx=\[x33\]01=13/, /=56/],
    'din-tur': [/x=±2/, /=643/]
  },
  book: ['157–161','3149–3155','3156–3160','3161–3164','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) {
    if (id === 'forskjutning') await inspectShift(slide);
    if (id === 'demo') await inspectDemo(slide);
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
