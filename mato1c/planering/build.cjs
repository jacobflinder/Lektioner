/* Build a readable static schedule. Source data is edited in planering-data.json. */
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const data = JSON.parse(fs.readFileSync(path.join(root, 'planering-data.json'), 'utf8'));
const template = fs.readFileSync(path.join(root, 'template.html'), 'utf8');
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const renderText = value => escape(value).replace(/[ea]ˣ/g, term => `<math aria-label="${term}" display="inline"><msup><mi>${term[0]}</mi><mi>x</mi></msup></math>`);
const weekday = new Intl.DateTimeFormat('sv-SE', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' });
const isoWeek = dateStr => {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== dateStr) throw Error(`Invalid date: ${dateStr}`);
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const year = date.getUTCFullYear();
  return [year, Math.ceil((((date - new Date(Date.UTC(year, 0, 1))) / 86400000) + 1) / 7)];
};

let linkCount = 0;
let missingCount = 0;
let lessonCount = 0;
const seenWeeks = new Set();
const renderWeek = week => {
  const key = `${week.year}-${week.week}`;
  if (seenWeeks.has(key)) throw Error(`Duplicate week: ${key}`);
  seenWeeks.add(key);
  const label = week.label ?? data.chapters[week.chapter];
  if (!label || !week.items.length) throw Error(`Missing week information: ${key}`);
  const items = week.items.map((item, index) => {
    lessonCount++;
    const kind = item.kind ?? 'lesson';
    if (item.date) {
      const actual = isoWeek(item.date);
      if (actual[0] !== week.year || actual[1] !== week.week) throw Error(`Date ${item.date} is not in week ${key}: ${item.title}`);
    }
    const links = item.links ?? [];
    for (const [label, href] of links) {
      if (!/^(kapitel-[1-4]\/)[a-z0-9-]+\/$/.test(href)) throw Error(`Unexpected lesson path: ${href}`);
      const target = path.join(root, '..', href, 'index.html');
      if (!fs.existsSync(target)) throw Error(`Linked lesson file missing: ${target}`);
      if (!label) throw Error(`Missing link label: ${href}`);
      linkCount++;
    }
    const isBuilding = kind === 'lesson' && links.length === 0;
    if (isBuilding) missingCount++;
    const cls = ['lesson', kind].join(' ');
    const date = item.date ? `<time datetime="${item.date}">${escape(weekday.format(new Date(`${item.date}T12:00:00Z`)))}</time>` : 'Datum ej bekräftat';
    const revision = item.date === '2026-12-15' && kind === 'review' ? fs.readFileSync(path.join(root, 'integral-revision.html'), 'utf8').trim() : '';
    const tags = [revision, item.pages && `<p class="pages"><strong>Boksidor:</strong> ${escape(item.pages)}</p>`,
      item.topics?.length && `<ul class="subject-list">${item.topics.map(topic => `<li>${renderText(topic)}</li>`).join('')}</ul>`,
      item.tasks && `<p class="tasks"><strong>Uppgifter:</strong> ${renderText(item.tasks)}</p>`,
      item.note && `<p class="source-note">${escape(item.note)}</p>`,
      links.length && `<div class="links" aria-label="Webblektioner">${links.map(([name, href]) => `<a href="../${escape(href)}">${escape(name)}</a>`).join('')}</div>`,
      isBuilding && '<span class="building">Under uppbyggnad</span>'].filter(Boolean).join('');
    return `        <article class="${cls}" ${item.date ? `data-date="${item.date}"` : ''} id="pass-${week.year}-${week.week}-${index + 1}">
          <div class="date">${date}</div>
          <div><h3>${escape(item.title)}</h3>${tags}</div>
        </article>`;
  }).join('\n');
  return `      <details class="week" id="v${week.year}-${week.week}" data-year="${week.year}" data-week="${week.week}" ${seenWeeks.size === 1 ? 'open' : ''}>
        <summary><span class="week-number">Vecka ${week.week} <span class="week-year">${week.year}</span></span><span class="week-theme">${escape(label)}</span><span class="current-pill" hidden>Aktuell vecka</span></summary>
        <div class="items">
${items}
        </div>
      </details>`;
};

const schedule = data.weeks.map(renderWeek).join('\n');
if (data.weeks.length !== 25) throw Error(`Expected 25 source weeks, got ${data.weeks.length}`);
const assessments = data.weeks.flatMap(week => week.items
  .map((item, index) => ({ ...item, year: week.year, week: week.week, target: `pass-${week.year}-${week.week}-${index + 1}` }))
  .filter(item => item.kind === 'assessment' && /^(Prov|Andra chansen) – /.test(item.title)));
if (assessments.some(item => !item.date)) throw Error('Exam without a confirmed date');
assessments.sort((a, b) => a.date.localeCompare(b.date));
if (new Set(assessments.map(item => item.date)).size !== assessments.length) throw Error('Duplicate exam date');
const shortDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'UTC', day: 'numeric', month: 'short' });
const assessmentList = assessments.map(item => `          <li class="assessment-entry" data-date="${escape(item.date)}">
            <a href="#${item.target}"><time datetime="${escape(item.date)}">${escape(shortDate.format(new Date(`${item.date}T12:00:00Z`)))} <span>${item.year}</span></time><span class="assessment-name">${escape(item.title)}</span><span class="next-tag" hidden>Nästa</span></a>
          </li>`).join('\n');
if (!template.includes('<!-- SCHEDULE -->') || !template.includes('<!-- ASSESSMENTS -->')) throw Error('Missing schedule or assessment placeholder');
const html = template.replace('<!-- SCHEDULE -->', schedule).replace('<!-- ASSESSMENTS -->', assessmentList);
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`Built Ma3c schedule: ${data.weeks.length} weeks, ${lessonCount} entries, ${assessments.length} individual exams/retries, ${linkCount} verified links, ${missingCount} web lessons under construction.`);
