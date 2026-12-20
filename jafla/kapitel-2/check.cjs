const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = __dirname;
const root = path.resolve(dir, '../..');
const lessonIds = [
  'hookes-law', 'harmonic-intro', 'harmonic-continued', 'pendulum-resonance',
  'string-standing-wave', 'pipe-standing-wave', 'refraction-huygens', 'wave-interference', 'wave-review'
];
const slugs = {
  'hookes-law': 'hookes-lag',
  'harmonic-intro': 'harmoniska-svangningar-introduktion',
  'harmonic-continued': 'harmoniska-svangningar-fortsattning',
  'pendulum-resonance': 'pendlar-och-resonans',
  'string-standing-wave': 'vagrorelser-och-staende-vag-i-strang',
  'pipe-standing-wave': 'ljudvagor-och-staende-vag-i-pipa',
  'refraction-huygens': 'brytningslagen-och-huygens-princip',
  'wave-interference': 'vagor-och-interferens',
  'wave-review': 'vagor-aterkoppling-veckokoll'
};
const context = vm.createContext({ TextEncoder });
for (const file of ['../vecka3/math.js', '../vecka4/arithmetic.js', 'data.js', 'support.js']) {
  vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), context, { filename: file });
}
vm.runInContext('globalThis.bank=V4;globalThis.generate=task;globalThis.mapping=J15Slides;globalThis.models=J15Models;globalThis.engine=createWeek4Engine()', context);
const { bank, mapping, models, engine, generate } = context;
assert.deepEqual(Array.from(bank, item => item.id), lessonIds, 'practice lessons must follow all of chapter 2');
assert.deepEqual(Object.keys(mapping).sort(), [...lessonIds].sort(), 'every lesson has a slide map');

const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json'), 'utf8'));
assert.match(manifest.base, /^[0-9a-f]{40}$/);
const supportMap = JSON.parse(fs.readFileSync(path.join(dir, 'support-map.json'), 'utf8'));
const scriptTag = '<script defer src="../../../jafla/kapitel-2/launcher.js" data-jafla-kapitel-2></script>';
const launcher = fs.readFileSync(path.join(dir, 'launcher.js'), 'utf8');
let numericTasks = 0;
let conceptTasks = 0;
let slideCount = 0;

for (const lesson of bank) {
  const slug = slugs[lesson.id];
  const rows = mapping[lesson.id];
  const lessonDir = path.join(root, 'fy2/kapitel-2', slug);
  const html = fs.readFileSync(path.join(lessonDir, 'index.html'), 'utf8');
  const slides = [...html.matchAll(/<section\b[^>]*class="[^"]*\bslide\b[^\"]*"[^>]*>(.*?)<\/section>/gs)];
  const titles = slides.map(match => match[1].match(/<h[1-3]\b[^>]*>(.*?)<\/h[1-3]>/s)?.[1].replace(/<.*?>/g, '').trim());
  assert(html.includes(scriptTag), lesson.id + ' is integrated with chapter 2 Jafla');
  assert.deepEqual(Array.from(rows, row => row.title), titles, lesson.id + ' exact slide title mapping');
  assert.equal(rows.at(-1).title, 'Vad tar du med dig?');
  assert.equal(rows.at(-1).protected, true);
  assert.equal(rows.at(-2).title, 'Arbeta vidare i boken');
  assert.equal(rows.at(-2).protected, true);
  assert.equal(supportMap[lesson.id].slides.length, rows.length);
  slideCount += rows.length;

  for (const [index, row] of rows.entries()) {
    assert(models[row.model], lesson.id + '/' + index + ' has a support model');
    assert(row.focus && row.focus.length > 30, lesson.id + '/' + index + ' has image-specific help');
    assert.equal(supportMap[lesson.id].slides[index].title, row.title);
    assert.equal(supportMap[lesson.id].slides[index].model, row.model);
    assert.equal(supportMap[lesson.id].slides[index].protected, row.protected);
    if (row.protected) assert(['Arbeta vidare i boken', 'Vad tar du med dig?'].includes(row.title));
    if (row.practiceTopic === null) continue;
    assert(Number.isInteger(row.practiceTopic) && row.practiceTopic >= 0 && row.practiceTopic < lesson.topics.length);
  }

  for (let topic = 0; topic < lesson.topics.length; topic += 1) {
    const prompts = new Set();
    for (let serial = 0; serial < 12; serial += 1) {
      const q = generate(lesson.id, topic, serial);
      assert(q.prompt && q.steps.length && q.hint, lesson.id + '/' + topic + '/' + serial);
      assert(!q.prompt.includes('undefined'));
      assert(q.steps.every(step => step.title && step.text));
      if (q.options) {
        assert(q.correct >= 0 && q.correct < q.options.length);
        conceptTasks += 1;
      } else {
        prompts.add(q.prompt);
        assert(q.unit && q.expected);
        assert.equal(engine.assess(q, q.expected).status, 'correct', lesson.id + '/' + topic + '/' + serial);
        assert.equal(engine.assess(q, 'window.alert(1)').status, 'unsupported');
        assert.notEqual(engine.assess(q, '99999').status, 'correct');
        numericTasks += 1;
      }
    }
    assert(prompts.size > 1 || conceptTasks > 0, lesson.id + '/' + topic + ' questions should vary');
  }

  const sources = manifest.versions[lesson.id];
  assert(sources?.some(row => row.path === `fy2/kapitel-2/${slug}/index.html`));
  for (const source of sources) {
    const file = path.join(root, source.path);
    const actualText = source.path.endsWith('.html') ? fs.readFileSync(file, 'utf8').replace(scriptTag, '') : null;
    const bytes = actualText === null ? fs.readFileSync(file) : Buffer.from(actualText);
    const hash = crypto.createHash('sha256').update(bytes).digest('hex');
    assert.equal(source.sha256, hash, lesson.id + ' current source hash for ' + source.path);
    assert(launcher.includes('"path":"' + source.path + '"'));
    assert(launcher.includes('"sha256":"' + hash + '"'));
  }
}

const pipe = mapping['pipe-standing-wave'];
assert.match(pipe[2].focus, /buk.*mynningen.*inne/i, 'open-pipe displacement belly must sit inside the mouth');
assert.match(models.pipeCompare.explain, /öppen ände.*förskjutningsbuk/i);
assert.match(models.pipeCompare.focus, /inte ritas utanför pipan/i);
console.log(`Jafla kapitel 2: ${numericTasks} räkneuppgifter, ${conceptTasks} begreppsfrågor och ${slideCount} bildkopplingar verifierade.`);
