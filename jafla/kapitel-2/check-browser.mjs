import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, '../..');
const lessons = [
  { slug: 'hookes-lag', first: 'Hookes lag', book: 'Arbeta vidare i boken', practice: 6 },
  { slug: 'harmoniska-svangningar-introduktion', first: 'Harmoniska svängningar – introduktion', book: 'Arbeta vidare i boken', practice: 7 },
  { slug: 'harmoniska-svangningar-fortsattning', first: 'Harmoniska svängningar fortsätter', book: 'Arbeta vidare i boken', practice: 8 },
  { slug: 'pendlar-och-resonans', first: 'Pendlar och resonans', book: 'Arbeta vidare i boken', practice: 8 },
  { slug: 'vagrorelser-och-staende-vag-i-strang', first: 'Vågrörelser och stående våg i sträng', book: 'Arbeta vidare i boken', practice: 6 },
  { slug: 'ljudvagor-och-staende-vag-i-pipa', first: 'Ljudvågor och stående våg i pipa', book: 'Arbeta vidare i boken', practice: 6 },
  { slug: 'brytningslagen-och-huygens-princip', first: 'Ljud, brytningslagen och Huygens princip', book: 'Arbeta vidare i boken', practice: 6 },
  { slug: 'vagor-och-interferens', first: 'Vågor och interferens', book: 'Arbeta vidare i boken', practice: 5 },
  { slug: 'vagor-aterkoppling-veckokoll', first: 'Vågor och återkoppling på veckokollen', book: 'Arbeta vidare i boken', practice: 5 }
];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const relative = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  const file = path.resolve(root, '.' + relative);
  if (!file.startsWith(root + path.sep)) return response.writeHead(403).end();
  try {
    response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    response.end(await fs.readFile(file));
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch();
let checks = 0;
try {
  for (const width of [390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const lesson of lessons) {
      await page.goto(base + '/fy2/kapitel-2/' + lesson.slug + '/');
      await page.locator('#j15-open').waitFor();
      await page.waitForFunction(() => document.getElementById('j15-open') && !document.getElementById('j15-open').disabled, null, { timeout: 8000 });
      assert.equal(await page.locator('#j15-source-status').count(), 0, lesson.slug + ' source hash passed');
      await page.locator('#j15-open').click();
      const panel = page.frameLocator('#j15-dialog iframe');
      await panel.locator('#context').waitFor();
      assert.equal((await panel.locator('#context').textContent()).trim(), 'Bild 1 · ' + lesson.first);
      await panel.locator('[data-mode="summary"]').click();
      assert.ok((await panel.locator('#message').textContent()).trim().length > 40);
      await panel.locator('[data-mode="explain"]').click();
      assert.equal(await panel.locator('#message h2').textContent(), 'Förklaring till bilden');
      await panel.locator('[data-mode="practice"]').click();
      const exercise = panel.frameLocator('#practice-host iframe');
      await exercise.locator('#answer-form').waitFor();
      const options = exercise.locator('#options input[type="radio"]');
      if (await options.count()) {
        const correct = await exercise.locator('#answer-form').evaluate(() => q.correct);
        await options.nth(correct).check();
      } else {
        const expected = await exercise.locator('#answer').evaluate(() => q.expected);
        await exercise.locator('#answer').fill(expected);
      }
      await exercise.locator('#check').click();
      assert.match(await exercise.locator('#feedback').textContent(), /Rätt|stämmer/);
      checks += 1;

      await page.locator('#j15-open').click();
      await page.locator('#slide-picker').selectOption(String(lesson.practice));
      await page.locator('#j15-open').click();
      assert.equal((await panel.locator('#context').textContent()).trim(), 'Bild ' + (lesson.practice + 1) + ' · ' + lesson.book);
      await panel.locator('[data-mode="practice"]').waitFor();
      assert.equal(await panel.locator('[data-mode="practice"]').isDisabled(), true, lesson.slug + ' book work protected');
      assert.equal(await panel.locator('[data-mode="test"]').isDisabled(), true, lesson.slug + ' book work protected');
      assert.equal(await panel.locator('[data-mode="summary"]').isDisabled(), false);
      await panel.locator('[data-mode="summary"]').click();
      checks += 1;

      if (lesson.slug === 'ljudvagor-och-staende-vag-i-pipa') {
        await page.locator('#j15-open').click();
        await page.locator('#slide-picker').selectOption('2');
        await page.locator('#j15-open').click();
        assert.match((await panel.locator('#context').textContent()).trim(), /Pipans ändar/);
        await panel.locator('[data-mode="explain"]').click();
        assert.match(await panel.locator('#message').textContent(), /buk.*mynningen.*inne/i);
        checks += 1;
      }
      await page.locator('#j15-open').click();
    }
    assert.deepEqual(errors, [], 'Browser errors at ' + width + ' px');
    await page.close();
  }
  console.log('Jafla kapitel 2: ' + checks + ' integration checks passed at mobile, tablet and desktop widths.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
