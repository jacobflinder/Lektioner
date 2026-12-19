(() => {
  const model = document.querySelector('[data-resonance-model]');
  if (!model) return;
  const ratio = model.querySelector('[data-drive-ratio]');
  const damping = model.querySelector('[data-damping]');
  const curve = model.querySelector('[data-response-curve]');
  const marker = model.querySelector('[data-response-marker]');
  const dot = model.querySelector('[data-response-dot]');
  const ratioOutput = model.querySelector('[data-drive-output]');
  const dampingOutput = model.querySelector('[data-damping-output]');
  const note = model.querySelector('[data-response-note]');

  function response(x, level) {
    const width = 0.13 + level * 0.075;
    const height = 132 / (1 + level * 0.55);
    return 157 - height * Math.exp(-0.5 * ((x - 1) / width) ** 2);
  }

  function update() {
    const r = Number(ratio.value);
    const d = Number(damping.value);
    const x = 50 + (r - 0.5) * 278;
    const y = response(r, d);
    const points = [];
    for (let i = 0; i <= 80; i += 1) {
      const value = 0.5 + i / 80;
      const px = 50 + (value - 0.5) * 278;
      points.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)} ${response(value, d).toFixed(1)}`);
    }
    curve.setAttribute('d', points.join(' '));
    marker.setAttribute('x1', x.toFixed(1));
    marker.setAttribute('x2', x.toFixed(1));
    dot.setAttribute('cx', x.toFixed(1));
    dot.setAttribute('cy', y.toFixed(1));
    ratioOutput.textContent = r.toFixed(2).replace('.', ',');
    dampingOutput.textContent = ['Liten', 'Måttlig', 'Stor'][d];
    ratio.setAttribute('aria-valuetext', r.toFixed(2).replace('.', ',') + ' gånger egenfrekvensen');
    damping.setAttribute('aria-valuetext', ['liten', 'måttlig', 'stor'][d] + ' dämpning');
    if (Math.abs(r - 1) <= 0.05) {
      note.textContent = d === 0
        ? 'Drivfrekvensen ligger nära egenfrekvensen; svängningen förstärks effektivt.'
        : 'Frekvenserna ligger nära varandra. Den större dämpningen ger en lägre och bredare topp.';
    } else {
      note.textContent = 'Frekvenserna skiljer sig. Systemet tar upp energi mindre effektivt än nära resonans.';
    }
  }

  ratio.addEventListener('input', update);
  damping.addEventListener('input', update);
  update();
})();
