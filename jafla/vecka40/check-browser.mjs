import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, '../..');
const lessons = [
  { slug: 'harmoniska-svangningar-fortsattning', first: 'Harmoniska svängningar fortsätter', practice: '1' },
  { slug: 'pendlar-och-resonans', first: 'Stationslaboration: pendlar och resonans', practice: '1' }
];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.json': 'application/json' };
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
      const embedded = panel.frameLocator('#practice-host iframe');
      await embedded.locator('#answer-form').waitFor();
      const options = embedded.locator('#options input[type="radio"]');
      if (await options.count()) {
        const correct = await embedded.locator('#answer-form').evaluate(() => q.correct);
        await options.nth(correct).check();
      } else {
        const expected = await embedded.locator('#answer').evaluate(() => q.expected);
        await embedded.locator('#answer').fill(expected);
      }
      await embedded.locator('#check').click();
      assert.match(await embedded.locator('#feedback').textContent(), /Rätt|stämmer/);
      checks += 1;

      await page.locator('#j15-open').click();
      const picker = page.locator('#slide-picker');
      await picker.selectOption(lesson.practice);
      await page.locator('#j15-open').click();
      assert.equal((await panel.locator('#context').textContent()).trim(), 'Bild ' + (Number(lesson.practice) + 1) + ' · ' + (lesson.slug.startsWith('harmoniska') ? 'Fjäderoscillatorn: period och fart' : 'Så arbetar ni vid stationerna'));
      await panel.locator('[data-mode="prior"]').click();
      assert.equal(await panel.locator('#message h2').textContent(), 'Det här behöver du kunna');

      const protectedIndex = lesson.slug.startsWith('harmoniska') ? '8' : '9';
      await page.locator('#j15-open').click();
      await picker.selectOption(protectedIndex);
      await page.locator('#j15-open').click();
      assert.equal(await panel.locator('[data-mode="practice"]').isDisabled(), true);
      assert.equal(await panel.locator('[data-mode="test"]').isDisabled(), true);
      assert.equal(await panel.locator('[data-mode="summary"]').isDisabled(), false);
      await panel.locator('[data-mode="summary"]').click();
      assert.equal((await panel.locator('#context').textContent()).trim().startsWith('Bild ' + (Number(protectedIndex) + 1) + ' · '), true);
      checks += 1;
      await page.locator('#j15-open').click();
    }
    assert.deepEqual(errors, [], lesson.slug + ' browser errors at ' + width + ' px');
    await page.close();
  }
  console.log('Jafla vecka 40: ' + checks + ' integration checks passed at mobile, tablet and desktop widths.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
