(() => {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return;
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const picker = document.querySelector('#slide-picker');
  let current = 0;

  function show(index, moveFocus = false) {
    const position = Math.max(0, Math.min(slides.length - 1, index));
    if (position !== current) {
      slides[current].querySelector('[data-video-toggle][aria-expanded="true"]')?.click();
    }
    current = position;
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
      slide.classList.toggle('active', position === current);
    });
    picker.value = current;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    document.querySelector('#slide-position').textContent = `${current + 1} av ${slides.length}`;
    if (moveFocus) {
      slides[current].querySelector('h1,h2').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  previous.addEventListener('click', () => show(current - 1, true));
  next.addEventListener('click', () => show(current + 1, true));
  picker.addEventListener('change', () => show(Number(picker.value), true));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.target.closest('button,input,select,textarea,a,[contenteditable],#pf-ui')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1), true);
  });

  document.querySelectorAll('[data-disclose]').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const before = document.getElementById(button.dataset.figureBefore || '');
    const after = document.getElementById(button.dataset.figureAfter || '');
    const video = panel.querySelector('iframe[data-video-src]');
    const showLabel = button.textContent;
    button.addEventListener('click', () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      if (before && after) {
        before.hidden = opening;
        after.hidden = !opening;
      }
      if (video) {
        if (opening) video.src = video.dataset.videoSrc;
        else video.removeAttribute('src');
      }
      button.setAttribute('aria-expanded', opening);
      button.textContent = opening ? button.dataset.hideLabel : showLabel;
    });
  });

  document.querySelectorAll('[data-orbit]').forEach(figure => {
    const angle = figure.querySelector('input');
    const point = figure.querySelector('[data-point]');
    const value = figure.querySelector('[data-angle]');
    const release = figure.querySelector('[data-release]');
    const status = document.getElementById(release.getAttribute('aria-controls'));
    const tangent = figure.querySelector('[data-tangent]');
    const vector = figure.querySelector('[data-vector]');
    const radius = figure.querySelector('[data-radius]');
    function update() {
      const degrees = Number(angle.value);
      const theta = degrees * Math.PI / 180;
      const x = 183 + 57 * Math.cos(theta);
      const y = 91 - 57 * Math.sin(theta);
      const pointOnTangent = length => [x - length * Math.sin(theta), y - length * Math.cos(theta)];
      const [x2, y2] = pointOnTangent(67);
      const [arrowX, arrowY] = pointOnTangent(31);
      point.setAttribute('cx', x);
      point.setAttribute('cy', y);
      radius.setAttribute('x2', x);
      radius.setAttribute('y2', y);
      for (const [line, endX, endY] of [[tangent, x2, y2], [vector, arrowX, arrowY]]) {
        line.setAttribute('x1', x);
        line.setAttribute('y1', y);
        line.setAttribute('x2', endX);
        line.setAttribute('y2', endY);
      }
      value.textContent = degrees;
      angle.setAttribute('aria-valuetext', `${degrees} grader`);
    }
    release.addEventListener('click', () => {
      const opening = tangent.hasAttribute('hidden');
      tangent.toggleAttribute('hidden', !opening);
      vector.toggleAttribute('hidden', !opening);
      status.hidden = !opening;
      release.setAttribute('aria-expanded', opening);
      release.textContent = opening ? 'Återställ kulan' : 'Släpp kulan';
    });
    angle.addEventListener('input', update);
    update();
  });
  show(0);
})();
