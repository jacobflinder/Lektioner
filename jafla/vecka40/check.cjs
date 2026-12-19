const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = __dirname;
const root = path.resolve(dir, '../..');
const context = vm.createContext({ TextEncoder });
for (const file of ['../vecka3/math.js', '../vecka4/arithmetic.js', 'data.js', 'support.js']) {
  vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), context, { filename: file });
}
vm.runInContext('globalThis.bank=V4;globalThis.generate=task;globalThis.mapping=J15Slides;globalThis.models=J15Models;globalThis.engine=createWeek4Engine()', context);

const bank = context.bank;
const mapping = context.mapping;
const models = context.models;
assert.deepEqual(Array.from(bank, item => item.id), ['harmonic-continued', 'pendulum-resonance']);
assert.equal(Object.keys(mapping).length, bank.length);

let numericTasks = 0;
let choiceTasks = 0;
for (const lesson of bank) {
  const rows = mapping[lesson.id];
  assert(rows && rows.length > 0);
  assert.equal(rows.at(-1).protected, true, lesson.id + ' ending must be protected');
  const html = fs.readFileSync(path.join(root, lesson.path, 'index.html'), 'utf8');
  const titles = [...html.matchAll(/<h[12][^>]*>([^<]+)<\/h[12]>/g)].map(match => match[1]);
  assert.deepEqual(Array.from(rows, row => row.title), titles, lesson.id + ' title mapping');

  for (const [index, row] of rows.entries()) {
    assert(models[row.model], lesson.id + '/' + index + ' has model');
    assert(row.focus && row.focus.length > 30, lesson.id + '/' + index + ' has image-specific help');
    if (row.protected) assert(['Arbeta vidare i boken', 'Vad tar du med dig?'].includes(row.title), 'only book work and exit slides are protected');
    if (row.practiceTopic === null) continue;
    assert(Number.isInteger(row.practiceTopic) && row.practiceTopic >= 0 && row.practiceTopic < lesson.topics.length);
  }

  for (let topic = 0; topic < lesson.topics.length; topic += 1) {
    const prompts = new Set();
    for (let serial = 0; serial < 12; serial += 1) {
      const q = context.generate(lesson.id, topic, serial);
      assert(q.prompt && q.steps.length && q.hint, lesson.id + '/' + topic + '/' + serial);
      assert(!q.prompt.includes('undefined'));
      assert(q.steps.every(step => step.title && step.text));
      if (q.options) {
        assert(q.correct >= 0 && q.correct < q.options.length);
        choiceTasks += 1;
      } else {
        prompts.add(q.prompt);
        assert(q.unit && q.expected);
        assert.equal(context.engine.assess(q, q.expected).status, 'correct', lesson.id + '/' + topic + '/' + serial);
        assert.equal(context.engine.assess(q, 'window.alert(1)').status, 'unsupported');
        assert.notEqual(context.engine.assess(q, '99999').status, 'correct');
        numericTasks += 1;
      }
    }
    if (prompts.size) assert.equal(prompts.size, 12, lesson.id + '/' + topic + ' should vary all generated numeric practice prompts');
  }
}

const supportMap = JSON.parse(fs.readFileSync(path.join(dir, 'support-map.json'), 'utf8'));
for (const lesson of bank) {
  const mapped = supportMap[lesson.id];
  assert(mapped && mapped.length === mapping[lesson.id].length, lesson.id + ' support-map count');
  for (const [index, row] of mapping[lesson.id].entries()) {
    assert.equal(mapped[index].title, row.title);
    assert.equal(mapped[index].model, row.model);
    assert.equal(mapped[index].practiceTopic, row.practiceTopic);
    assert.equal(mapped[index].protected, row.protected);
  }
}

const launcher = fs.readFileSync(path.join(dir, 'launcher.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json'), 'utf8'));
assert.equal(manifest.base, '74d4d11ac4610d91165dbae7305802990b60196a');
const scriptTag = '<script defer src="../../../jafla/vecka40/launcher.js" data-jafla-vecka40></script>';
for (const lesson of bank) {
  const page = path.join(root, lesson.path, 'index.html');
  const source = fs.readFileSync(page, 'utf8');
  const actual = crypto.createHash('sha256').update(source.replace(scriptTag, ''), 'utf8').digest('hex');
  const pathRow = manifest.versions[lesson.id]?.find(item => item.path === lesson.path + 'index.html');
  assert.equal(pathRow?.sha256, actual, lesson.id + ' page hash');
  assert(launcher.includes('"path":"' + pathRow.path + '"'));
  assert(launcher.includes('"sha256":"' + actual + '"'));
}

const chapter = fs.readFileSync(path.join(root, 'fy2/kapitel-2/index.html'), 'utf8');
for (const lesson of bank) assert(chapter.includes(lesson.path.split('/').at(-2) + '/index.html'));
const plan = JSON.parse(fs.readFileSync(path.join(root, 'fy2/planering/planering-data.json'), 'utf8'));
const week40 = plan.weeks.find(week => week.year === 2026 && week.week === 40);
assert(week40);
for (const [index, lesson] of bank.entries()) {
  const item = week40.items[index];
  assert.equal(item.title, lesson.title);
  assert(item.tasks && item.links?.some(link => link[1] === lesson.path.replace(/^fy2\//, '')));
  assert.equal(item.pages, undefined, 'chapter 2 plan should use new book task numbers, not old page ranges');
}

console.log('Jafla vecka 40: ' + numericTasks + ' numeriska genereringar, ' + choiceTasks + ' begreppsfrågor, 21 bildkopplingar, skydd och källhashar godkända.');
