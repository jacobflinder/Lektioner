import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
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
  { slug: 'vagor-och-interferens', first: 'Vågor och interferens', book: 'Arbeta vidare i boken', practice: 12 },
  { slug: 'vagor-aterblick', first: 'Vågor och återkoppling på veckokollen', book: 'Arbeta vidare i boken', practice: 5 }
];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const relative = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  const file = path.resolve(root, '.' + relative);
  if (!file.startsWith(root + path.sep)) return response.writeHead(403).end();
  try {
    const body = await fs.readFile(file);
    response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch();
let checks = 0;
try {
  for (const { width, localFile } of [
    { width: 390, localFile: false }, { width: 768, localFile: false },
    { width: 1280, localFile: false }, { width: 1280, localFile: true }
  ]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const lesson of lessons) {
      const lessonPath = '/fy2/kapitel-2/' + lesson.slug + '/';
      await page.goto(localFile ? pathToFileURL(path.join(root, lessonPath, 'index.html')).href : base + lessonPath);
      await page.locator('#j15-open').waitFor();
      await page.waitForFunction(() => document.getElementById('j15-open') && !document.getElementById('j15-open').disabled, null, { timeout: 8000 });
      if (localFile) {
        assert.match(await page.locator('#j15-source-status').textContent(), /lokal filvisning/);
      } else {
        assert.equal(await page.locator('#j15-source-status').count(), 0, lesson.slug + ' source hash passed');
      }
      await page.locator('#j15-open').click();
      const panel = page.frameLocator('#j15-dialog iframe');
      await panel.locator('#context').filter({ hasText: 'Bild 1 · ' + lesson.first }).waitFor();
      assert.equal((await panel.locator('#context').textContent()).trim(), 'Bild 1 · ' + lesson.first);
      await panel.locator('[data-mode="summary"]').click();
      assert.ok((await panel.locator('#message').textContent()).trim().length > 40);
      await panel.locator('[data-mode="explain"]').click();
      assert.equal(await panel.locator('#message h2').textContent(), 'Förklaring till bilden');
      await panel.locator('[data-mode="practice"]').click();
      const exercise = panel.frameLocator('#practice-host iframe');
      await exercise.locator('#answer-form').waitFor();
      await exercise.locator('#options input[type="radio"]:visible, #answer:visible').first().waitFor({ state: 'visible' });
      const options = exercise.locator('#options input[type="radio"]');
      if (await options.count()) {
        await options.first().check();
      } else {
        const stepButton = exercise.locator('#step');
        while (!(await stepButton.isDisabled())) await stepButton.click();
        let finalStep;
        try {
          finalStep = await exercise.locator('#steps > section:last-child .math-lines').textContent();
        } catch (error) {
          const prompt = await exercise.locator('#prompt').textContent().catch(() => '?');
          const shown = await exercise.locator('#steps').textContent().catch(() => '?');
          throw new Error(lesson.slug + ' at ' + width + 'px, localFile=' + localFile +
            ': final worked step has no visible mathematical line; prompt=' + prompt +
            '; shown steps=' + shown, { cause: error });
        }
        const expected = finalStep?.match(/(?:≈|=)\s*(-?\d+(?:[.,]\d+)?)/)?.[1];
        assert.ok(expected, lesson.slug + ' final worked step exposes a numeric answer');
        await exercise.locator('#answer').fill(expected);
      }
      await exercise.locator('#check').click();
      assert.match(await exercise.locator('#feedback').textContent(), /Rätt|stämmer/);
      checks += 1;

      await page.locator('#j15-open').click();
      await page.locator('#slide-picker').selectOption(String(lesson.practice));
      await page.locator('#j15-open').click();
      const bookContext = 'Bild ' + (lesson.practice + 1) + ' · ' + lesson.book;
      await panel.locator('#context').filter({ hasText: bookContext }).waitFor();
      assert.equal((await panel.locator('#context').textContent()).trim(), bookContext);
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
      if (lesson.slug === 'vagor-och-interferens') {
        await page.locator('#j15-open').click();
        await page.locator('#slide-picker').selectOption('3');
        await page.locator('#j15-open').click();
        await panel.locator('#context').filter({ hasText: 'Bild 4 · Punkt A' }).waitFor();
        await panel.locator('[data-mode="explain"]').click();
        const captured = panel.locator('#source-figure img').first();
        await captured.waitFor();
        assert.ok(await captured.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
        await panel.locator('#jafla-free-question').fill('Punkt B två vägar till samma punkt');
        await panel.getByRole('button', { name: 'Hitta förklaring' }).click();
        const candidate = panel.getByRole('button', { name: /Bild 5 · Punkt B/ });
        if (await candidate.count()) await candidate.click();
        await panel.locator('#context').filter({ hasText: 'Bild 5 · Punkt B' }).waitFor();
        assert.equal(await page.locator('#slide-picker').inputValue(), '4');
        await panel.locator('#close').click();
        await page.locator('#j15-dialog').waitFor({ state: 'hidden' });
        await page.locator('#j15-open').click();
      }
      await page.locator('#j15-open').click();
    }
    assert.deepEqual(errors, [], 'Browser errors at ' + width + ' px');
    await page.close();
  }
  console.log('Jafla kapitel 2: ' + checks + ' integration checks passed over HTTP and local file URLs.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
