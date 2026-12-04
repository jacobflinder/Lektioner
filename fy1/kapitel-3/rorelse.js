(() => {
  'use strict';

  const content = window.Fy1Chapter2;
  const { n, u, f, p } = content;
  const m = u('m'), s = u('s');
  const speed = f(m, s), acceleration = f(m, p(s, n(2)));
  const format = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 2 });
  const decimal = value => format.format(value);

  function graph({ id, title, xMax, yMin = 0, yMax, xTicks, yTicks, yLabel, xLabel = 't (s)', path = [], overlay = '' }) {
    const x = t => 55 + t / xMax * 335;
    const y = value => 194 - (value - yMin) / (yMax - yMin) * 167;
    const zero = y(0);
    const poly = points => points.map(([t, value]) => `${x(t)},${y(value)}`).join(' ');
    const grid = xTicks.map(t => `<path d="M${x(t)} 27V194"/><text x="${x(t)}" y="215" text-anchor="middle">${decimal(t)}</text>`).join('') +
      yTicks.map(value => `<path d="M55 ${y(value)}H390"/><text x="46" y="${y(value) + 4}" text-anchor="end">${decimal(value)}</text>`).join('');
    const svg = `<svg viewBox="0 0 408 241" role="img" aria-labelledby="${id}-title">
      <title id="${id}-title">${title}</title>
      <g fill="#173b48" font-family="system-ui" font-size="15">
        <g stroke="#c9dce2" stroke-width="1">${grid.replaceAll('<text ', '<text stroke="none" ')}</g>
        <path d="M55 27V194 M55 ${zero}H390" stroke="#173b48" stroke-width="2"/>
        <text x="55" y="18">${yLabel}</text><text x="390" y="237" text-anchor="end">${xLabel}</text>
      </g>
      ${typeof overlay === 'function' ? overlay({ x, y, poly, zero }) : overlay}
      ${path.length ? `<polyline points="${poly(path)}" fill="none" stroke="#08788b" stroke-width="3.6" stroke-linejoin="round"/>` : ''}
    </svg>`;
    return { svg, x, y, poly, zero };
  }

  function socrative(name, code) {
    return {
      title: 'Pröva resonemanget i Socrative',
      label: 'Svara och jämför',
      body: `<p><strong>Fy1 · ${name}</strong></p><p>Aktivitetskod <strong>${code}</strong>. Öppna <a href="https://b.socrative.com/login/student/">Socrative för elever</a> när läraren har startat aktiviteten. Rummet är <strong>LRJ</strong>.</p>
      <p>Försök själv och skriv din motivering. Vid en fråga där svaren skiljer sig förklarar två elever hur de tänkte. Pröva sedan om du vill ändra ditt eget svar.</p>`
    };
  }

  function connectSummary() {
    const summary = document.querySelector('#work-summary');

    function openSlide() {
      const match = /^#bild-(\d+)$/.exec(window.location.hash);
      const slide = match && document.getElementById('bild-' + match[1]);
      if (!slide) return;
      window.Fy1Lesson.show(Number(match[1]) - 1);
      const heading = slide.querySelector('h1');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }

    summary.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#bild-"]');
      if (link?.hash === window.location.hash) {
        event.preventDefault();
        openSlide();
      }
    });
    window.addEventListener('hashchange', openSlide);
    openSlide();
  }

  function publish({ book, connect, ...lesson }) {
    content.publish({
      chapter: 'Kapitel 3 · Rörelse',
      ...lesson,
      book: {
        ...book,
        summary: book.summary.map(([number, text]) => `<a href="#bild-${number}">${text}</a>`)
      },
      connect() {
        connect?.();
        connectSummary();
      }
    });
  }
  window.Fy1Motion = { ...content, graph, socrative, publish, decimal, speed, acceleration, seconds: s, meters: m };
})();
