(() => {
  const model = document.querySelector('[data-pendulum-model]');
  if (!model) return;
  const length = model.querySelector('[data-model-length-slider]');
  const angle = model.querySelector('[data-model-angle-slider]');
  const bob = model.querySelector('[data-model-bob]');
  const string = model.querySelector('[data-model-string]');
  const arc = model.querySelector('[data-model-arc]');
  const lengthLabel = model.querySelector('[data-model-length]');
  const periodLabel = model.querySelector('[data-model-period]');
  const lengthOutput = model.querySelector('[data-model-length-output]');
  const angleOutput = model.querySelector('[data-model-angle-output]');
  const note = model.querySelector('[data-model-note]');
  const play = model.querySelector('[data-model-play]');
  const slide = model.closest('.slide');
  let frame = 0;
  let startedAt = 0;
  let running = false;
  const pivot = { x: 175, y: 28 };

  function values() {
    const ell = Number(length.value);
    const theta0 = Number(angle.value);
    const period = 2 * Math.PI * Math.sqrt(ell / 9.82);
    lengthLabel.textContent = ell.toFixed(2).replace('.', ',');
    periodLabel.textContent = period.toFixed(2).replace('.', ',');
    lengthOutput.textContent = ell.toFixed(2).replace('.', ',') + ' m';
    angleOutput.textContent = theta0 + '°';
    length.setAttribute('aria-valuetext', ell.toFixed(2).replace('.', ',') + ' meter');
    angle.setAttribute('aria-valuetext', theta0 + ' grader');
    note.textContent = theta0 <= 10
      ? 'Vid liten vinkel visar modellen att perioden nästan inte ändras med amplituden.'
      : 'Vid större startvinkel är småvinkelmodellen mindre exakt; den verkliga perioden blir något längre.';
    return { ell, theta0, period };
  }

  function draw(theta, ell) {
    const radians = theta * Math.PI / 180;
    const drawingLength = 65 + ((ell - 0.30) / 1.50) * 80;
    const x = pivot.x + drawingLength * Math.sin(radians);
    const y = pivot.y + drawingLength * Math.cos(radians);
    const edgeX = drawingLength * Math.sin(Math.PI / 9);
    const edgeY = drawingLength * Math.cos(Math.PI / 9);
    string.setAttribute('d', `M${pivot.x} ${pivot.y}L${x.toFixed(2)} ${y.toFixed(2)}`);
    arc.setAttribute('d', `M${(pivot.x - edgeX).toFixed(2)} ${(pivot.y + edgeY).toFixed(2)}A${drawingLength.toFixed(2)} ${drawingLength.toFixed(2)} 0 0 0 ${(pivot.x + edgeX).toFixed(2)} ${(pivot.y + edgeY).toFixed(2)}`);
    bob.setAttribute('cx', x.toFixed(2));
    bob.setAttribute('cy', y.toFixed(2));
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    running = false;
    play.textContent = 'Starta pendeln';
    play.setAttribute('aria-pressed', 'false');
  }

  function animate(now) {
    if (!running || slide.hidden) return stop();
    const { theta0, period } = values();
    const elapsed = (now - startedAt) / 1000;
    draw(theta0 * Math.cos(2 * Math.PI * elapsed / period), ell);
    frame = requestAnimationFrame(animate);
  }

  length.addEventListener('input', () => { const { theta0, ell } = values(); if (!running) draw(theta0, ell); });
  angle.addEventListener('input', () => { const { theta0, ell } = values(); if (!running) draw(theta0, ell); });
  play.addEventListener('click', () => {
    if (running) return stop();
    running = true;
    startedAt = performance.now();
    play.textContent = 'Pausa pendeln';
    play.setAttribute('aria-pressed', 'true');
    frame = requestAnimationFrame(animate);
  });
  new MutationObserver(() => { if (slide.hidden) stop(); }).observe(slide, { attributes: true, attributeFilter: ['hidden'] });
  const { theta0, ell } = values();
  draw(theta0, ell);
})();
