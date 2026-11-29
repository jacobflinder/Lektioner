'use strict';

const assert = require('node:assert/strict');
const { verifyLesson } = require('../../kapitel-2/qa/verify-lesson.cjs');

function nearly(actual, expected, tolerance = .025) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≠ ${expected}`);
}

const h = 2 / 4096;
let numericIntegral = 0;
for (let j = 0; j < 4096; j += 1) numericIntegral += h * Math.exp(-(((j + .5) * h) ** 2));
nearly(numericIntegral, .882081, .00001);

async function inspectRectangles(slide) {
  const select = slide.locator('#rektangelantal');
  const page = slide.page();
  const width = page.viewportSize().width;
  assert.equal(await slide.locator('label[for="rektangelantal"]').textContent(), 'n – antal rektanglar');
  assert.ok(await slide.locator('.modellvarde').evaluate(node =>
    Boolean(node.compareDocumentPosition(document.getElementById('rektangelantal')) & Node.DOCUMENT_POSITION_FOLLOWING)));
  assert.equal(await select.inputValue(), '2');
  const swedish = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 7 });
  for (const count of [2,4,8,16]) {
    await select.selectOption(String(count));
    assert.equal(await slide.locator('#namnare').textContent(), String(count));
    assert.equal(await slide.locator('#delbredd').textContent(), swedish.format(2 / count));
    assert.equal(await slide.locator('#rektangelsumma').textContent(), swedish.format(14 / 3 - 2 / (3 * count ** 2)));
    const rectangles = await slide.locator('g[data-rektanglar]:not([hidden]) rect').evaluateAll(nodes =>
      nodes.map(node => ['x','y','width','height'].map(key => Number(node.getAttribute(key)))));
    assert.equal(rectangles.length, count);
    for (const [i, [x,y,w,height]] of rectangles.entries()) {
      const dx = 2 / count;
      const midpoint = (i + .5) * dx;
      nearly(x, 44 + 352 / 2.6 * (.25 + i * dx));
      nearly(w, 352 / 2.6 * dx);
      nearly(height, 196 / 6.55 * (1 + midpoint ** 2));
      nearly(y + height, 210 - 196 / 6.55 * .55);
    }
    if ([4,16].includes(count)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({path: `/tmp/ma4-integralberakningar-qa/${width}-rektanglar-${count}.png`,fullPage:width<1280});
    }
  }
  await page.locator('#jump').selectOption('start');
  await page.locator('#jump').selectOption('rektanglar');
  assert.equal(await select.inputValue(),'2');
  assert.equal(await slide.locator('#rektangelsumma').textContent(),'4,5');
}

verifyLesson({
  slug:'integralberakningar',
  chapter:'kapitel-3',
  route:['start','rektanglar','huvudsatsen','avlasning','grafisk-metod','logaritm','digital-kontroll','din-tur','bokarbete','mal'],
  choices:{
    start:['1','2',/ovanför integraltecknet/,/värdet vid intervallets högra gräns/],
    huvudsatsen:['1','2',/kontrollera konstanttermen/,/Derivering ger 2x \+ 1/],
    avlasning:['1','2',/y-värdena vid gränserna/,/grafhöjden vid x = 3 minus/],
    'grafisk-metod':['2','1',/Jämför medelvärdet/,/mittenhöjden är 2/],
    logaritm:['1','2',/Vad blir ln 1/,/ln 1 = 0/]
  },
  answers:{
    rektanglar:[/∫02\(1\+x2\)dx=143≈4,667|∫021\+x2dx=143≈4,667/],
    huvudsatsen:[/\[x2\+x\]13/,/F\(3\)−F\(1\)=\(32\+3\)−\(12\+1\)/,/12−2=10/],
    avlasning:[/∫13f\(x\)dx=F\(3\)−F\(1\)/,/F\(3\)−F\(1\)=12−2=10/],
    'grafisk-metod':[/T=2·1\+52=6/,/R=2·2=4/,/143≈4,667|14\/3≈4,667/],
    logaritm:[/\[4ln\(x\)\]14/,/F\(4\)−F\(1\)=\(4ln\(4\)\)−\(4ln\(1\)\)/],
    'digital-kontroll':[/≈0,882/],
    'din-tur':[/2x2=2x−2/,/\[−2x\]13/,/F\(3\)−F\(1\)=\(−23\)−\(−21\)/,/−23\+2=43/]
  },
  book:['148–152','3118–3125','3126–3130','3131–3134','samtliga uppgifter och deluppgifter'],
  async inspect(slide,id) {
    if (id === 'rektanglar') await inspectRectangles(slide);
    if (id === 'huvudsatsen') {
      const theorem = (await slide.locator('.math-givens').first().textContent()).replace(/\s/g,'');
      assert.match(theorem,/∫abf\(x\)dx=\[F\(x\)\]ab=F\(b\)−F\(a\)/);
    }
    if (id === 'digital-kontroll') {
      assert.equal(await slide.locator('a[href*="desmos.com/calculator"]').count(),1);
      assert.equal(await slide.locator('a[href*="geogebra.org/graphing"]').count(),1);
    }
  }
}).catch(error => { console.error(error); process.exitCode = 1; });
