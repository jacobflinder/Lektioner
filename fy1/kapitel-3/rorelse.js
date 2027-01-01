(() => {
  'use strict';

  const content = window.Fy1Chapter2;
  const { n, u, f, p } = content;
  const m = u('m'), s = u('s');
  const speed = m + content.o('/') + s, acceleration = m + content.o('/') + p(s, n(2));
  const format = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 2 });
  const decimal = value => format.format(value);
  const inline = content => `<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline"><mrow>${content}</mrow></math>`;
  const number = value => Number(value)<0 ? '<mo>−</mo>'+n(decimal(Math.abs(value))) : n(decimal(value));
  const graphLabels = {
    'P (W)': content.v('P')+content.o('(')+u('W')+content.o(')'),
    't (h)': content.v('t')+content.o('(')+u('h')+content.o(')'),
    'F (N)': content.v('F')+content.o('(')+u('N')+content.o(')'),
    'Δl (cm)': content.v('Δ')+content.v('l')+content.o('(')+u('cm')+content.o(')'),
    'Fₛ (N)': content.sub(content.v('F'),'s')+content.o('(')+u('N')+content.o(')'),
    't (s)': content.v('t')+content.o('(')+s+content.o(')'),
    's (m)': content.v('s')+content.o('(')+m+content.o(')'),
    'v (m/s)': content.v('v')+content.o('(')+speed+content.o(')'),
    'a (m/s²)': content.v('a')+content.o('(')+acceleration+content.o(')')
  };
  function graphMath(x,y,width,height,expression,align='left',size=15,role='tick') {
    return `<foreignObject data-graph-math="${role}" x="${x}" y="${y}" width="${width}" height="${height}" stroke="none"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#173b48;font:${size}px system-ui;text-align:${align};line-height:1.15">${inline(expression)}</div></foreignObject>`;
  }

  function graph({ id, title, xMax, yMin = 0, yMax, xTicks, yTicks, yLabel, xLabel = 't (s)', path = [], overlay = '' }) {
    const x = t => 55 + t / xMax * 335;
    const y = value => 194 - (value - yMin) / (yMax - yMin) * 167;
    const zero = y(0);
    const poly = points => points.map(([t, value]) => `${x(t)},${y(value)}`).join(' ');
    const grid = xTicks.map(t => `<path d="M${x(t)} 27V194"/>${graphMath(x(t)-20,198,40,22,number(t),'center',15,'x-tick')}`).join('') +
      yTicks.map(value => `<path d="M55 ${y(value)}H390"/>${graphMath(0,y(value)-12,46,24,number(value),'right',15,'y-tick')}`).join('');
    const svg = `<svg viewBox="0 0 408 241" role="img" aria-labelledby="${id}-title">
      <title id="${id}-title">${title}</title>
      <g fill="#173b48" font-family="system-ui" font-size="15">
        <g stroke="#c9dce2" stroke-width="1">${grid}</g>
        <path d="M55 27V194 M55 ${zero}H390" stroke="#173b48" stroke-width="2"/>
        ${graphMath(55,0,180,28,graphLabels[yLabel]||content.v(yLabel),'left',14,'y-axis')}${graphMath(290,220,100,21,graphLabels[xLabel]||content.v(xLabel),'right',15,'x-axis')}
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
  window.Fy1Motion = { ...content, graph, socrative, publish, decimal, inline, speed, acceleration, seconds: s, meters: m };
})();
