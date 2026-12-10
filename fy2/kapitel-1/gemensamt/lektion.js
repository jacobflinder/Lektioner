(() => {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return;
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const picker = document.querySelector('#slide-picker');
  const stopOrbit = new WeakMap();
  let current = 0;

  function show(index, moveFocus = false) {
    const position = Math.max(0, Math.min(slides.length - 1, index));
    if (position !== current) {
      slides[current].querySelector('[data-video-toggle][aria-expanded="true"]')?.click();
      slides[current].querySelectorAll('[data-orbit]').forEach(figure => stopOrbit.get(figure)?.());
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
    const orbit = panel.querySelector('[data-orbit]');
    const showLabel = button.textContent;
    button.addEventListener('click', () => {
      const opening = panel.hidden;
      panel.hidden = !opening;
      if (before) before.hidden = opening;
      if (after) after.toggleAttribute('hidden', !opening);
      if (video) {
        if (opening) video.src = video.dataset.videoSrc;
        else video.removeAttribute('src');
      }
      if (!opening && orbit) stopOrbit.get(orbit)?.();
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
    const play = figure.querySelector('[data-play-orbit]');
    const vectorButton = figure.querySelector('[data-show-vectors]');
    const before = figure.querySelector('[data-before-release]');
    const velocity = figure.querySelector('[data-velocity]');
    const acceleration = figure.querySelector('[data-acceleration]');
    const caption = document.getElementById(vectorButton?.getAttribute('aria-controls')?.split(' ').at(-1) || '');
    const movingRelease = figure.hasAttribute('data-release-while-moving');
    const degreesPerMillisecond = 0.06;
    const orbitRadius = 57;
    const playLabel = play?.textContent;
    let activeFrame = 0;
    let startedAt;
    let startAngle;

    function stop() {
      if (activeFrame) cancelAnimationFrame(activeFrame);
      activeFrame = 0;
      if (play) {
        play.setAttribute('aria-pressed', 'false');
        play.textContent = playLabel;
      }
      if (movingRelease) release.disabled = tangent.hasAttribute('hidden');
    }

    function drawLine(line, x, y, endX, endY) {
      line.setAttribute('x1', x);
      line.setAttribute('y1', y);
      line.setAttribute('x2', endX);
      line.setAttribute('y2', endY);
    }

    function update() {
      const degrees = Number(angle.value);
      const theta = degrees * Math.PI / 180;
      const x = 183 + orbitRadius * Math.cos(theta);
      const y = 91 - orbitRadius * Math.sin(theta);
      const pointOnTangent = length => [x - length * Math.sin(theta), y - length * Math.cos(theta)];
      const [x2, y2] = pointOnTangent(67);
      const [arrowX, arrowY] = pointOnTangent(31);
      point.setAttribute('cx', x);
      point.setAttribute('cy', y);
      radius.setAttribute('x2', x);
      radius.setAttribute('y2', y);
      drawLine(tangent, x, y, x2, y2);
      drawLine(vector, x, y, arrowX, arrowY);
      if (before) {
        drawLine(velocity, x, y, arrowX, arrowY);
        drawLine(acceleration, x, y, x + (183 - x) * 0.72, y + (91 - y) * 0.72);
      }
      value.textContent = degrees;
      angle.setAttribute('aria-valuetext', `${degrees} grader`);
    }

    function setReleased(released) {
      const object = release.dataset.object || 'kulan';
      tangent.toggleAttribute('hidden', !released);
      vector.toggleAttribute('hidden', !released);
      status.hidden = !released;
      release.setAttribute('aria-expanded', released);
      release.textContent = released ? 'Återställ ' + object : 'Släpp ' + object;
      if (play) play.disabled = released;
      if (movingRelease) {
        angle.disabled = released;
        release.disabled = !released;
      }
      if (vectorButton) {
        vectorButton.disabled = released;
        const showVectors = !released && vectorButton.getAttribute('aria-expanded') === 'true';
        before.toggleAttribute('hidden', !showVectors);
        caption.hidden = !showVectors;
      }
    }

    function step(now) {
      startedAt ??= now;
      const degrees = Math.round(startAngle + (now - startedAt) * degreesPerMillisecond) % 360;
      if (degrees !== Number(angle.value)) {
        angle.value = degrees;
        update();
        if (movingRelease) release.disabled = false;
      }
      activeFrame = requestAnimationFrame(step);
    }

    function animateReleasedPoint() {
      const x = Number(tangent.getAttribute('x1'));
      const y = Number(tangent.getAttribute('y1'));
      const theta = Number(angle.value) * Math.PI / 180;
      const speed = orbitRadius * degreesPerMillisecond * Math.PI / 180;
      let start;
      function followTangent(now) {
        start ??= now;
        const distance = Math.min(59, speed * (now - start));
        point.setAttribute('cx', x - Math.sin(theta) * distance);
        point.setAttribute('cy', y - Math.cos(theta) * distance);
        activeFrame = distance < 59 ? requestAnimationFrame(followTangent) : 0;
      }
      activeFrame = requestAnimationFrame(followTangent);
    }

    stopOrbit.set(figure, stop);
    play?.addEventListener('click', () => {
      if (activeFrame) {
        stop();
        return;
      }
      startedAt = undefined;
      startAngle = Number(angle.value);
      play.setAttribute('aria-pressed', 'true');
      play.textContent = movingRelease ? 'Pausa kulan' : 'Pausa rotationen';
      activeFrame = requestAnimationFrame(step);
    });
    vectorButton?.addEventListener('click', () => {
      const showing = vectorButton.getAttribute('aria-expanded') !== 'true';
      vectorButton.setAttribute('aria-expanded', showing);
      before.toggleAttribute('hidden', !showing);
      caption.hidden = !showing;
      vectorButton.textContent = showing ? 'Dölj pilarna' : 'Visa pilarna före släppet';
    });
    release.addEventListener('click', () => {
      const releasing = tangent.hasAttribute('hidden');
      stop();
      setReleased(releasing);
      if (movingRelease && releasing) animateReleasedPoint();
      if (movingRelease && !releasing) update();
    });
    angle.addEventListener('input', () => {
      stop();
      update();
    });
    update();
  });
  show(0);
})();
