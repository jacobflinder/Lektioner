(() => {
  'use strict';

  const n = value => `<mn>${value}</mn>`;
  const v = value => `<mi>${value}</mi>`;
  const o = value => `<mo>${value}</mo>`;
  const u = value => `<mi mathvariant="normal">${value}</mi>`;
  const row = value => `<mrow>${value}</mrow>`;
  const f = (a, b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const p = (base, exponent) => `<msup>${row(base)}${row(exponent)}</msup>`;
  const sub = (base, index) => `<msub>${base}<mtext>${index}</mtext></msub>`;
  const ten = exponent => p(n(10), exponent < 0 ? o('−') + n(-exponent) : n(exponent));
  const quantity = (value, units) => n(value) + '<mspace width=".24em"></mspace>' + units;
  const math = content => `<div class="chapter-math"><math display="block">${row(content)}</math></div>`;
  const eq = (...terms) => math(terms.join(o('=')));
  const mul = (...terms) => terms.join(o('·'));
  const question = text => `<div class="question">${text}</div>`;
  const picture = (graphic, caption) => `<figure class="panel chapter-figure">${graphic}<figcaption>${caption}</figcaption></figure>`;

  function table(headers, rows) {
    return `<table class="chapter-table"><thead><tr>${headers.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  function publish({ title, chapter = 'Kapitel 2 · Fysikens grunder', goals, start, activity, book, connect }) {
    const data = {
      title,
      subject: 'Fysik nivå 1b',
      chapter,
      source: '',
      pages: [
        {
          ...start,
          label: 'Start och mål',
          body: start.body + `<h2>Efter lektionen kan du</h2><ol class="opening-goals">${goals.map(goal => `<li>${goal.text}</li>`).join('')}</ol>`
        },
        ...activity,
        {
          title: book.title ?? 'Arbeta i boken',
          label: 'Elevarbete',
          body: book.body + `<details class="chapter-details" id="work-summary"><summary>Visa eller dölj sammanfattningen</summary><ul>${book.summary.map(item => `<li>${item}</li>`).join('')}</ul></details>`
        },
        {
          title: 'Stäm av lektionsmålen',
          label: 'Individuell avstämning',
          body: `<p>${book.exitIntro ?? `Svara enskilt på papper. Uppgifterna under målen finns på ${book.exercisePages}.`}</p>
            <ol class="goal-review">${goals.map(goal => `<li><strong class="goal-text">${goal.text}</strong>
              <p><b>${book.goalReferenceLabel ?? 'Bokuppgifter'}</b> · ${goal.exercises}</p><p>${goal.check}</p></li>`).join('')}</ol>`,
          steps: goals.map(goal => goal.answer)
        }
      ]
    };

    document.querySelector('#lesson-data').textContent = JSON.stringify(data);
    document.addEventListener('DOMContentLoaded', () => {
      const summary = document.querySelector('#work-summary');
      summary.closest('.slide').addEventListener('lesson:reset', () => { summary.open = false; });
      connect?.();
    });
  }

  window.Fy1Chapter2 = { n, v, o, u, f, p, sub, ten, quantity, math, eq, mul, question, picture, table, publish };
})();
