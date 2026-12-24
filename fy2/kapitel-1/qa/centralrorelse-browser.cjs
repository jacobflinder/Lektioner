const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = path.resolve(__dirname, '../../..');
const chapter = '/fy2/kapitel-1/';
const gravityLesson = 'gravitation-och-keplers-lagar';
const gravityReview = 'gravitation-och-keplers-lagar-fortsatter';
const throwsLesson = 'vertikalt-och-horisontellt-kast';
const lessons = ['cirkular-centralrorelse', 'fortsatt-cirkular-centralrorelse', gravityLesson, gravityReview, throwsLesson, 'snett-kast', 'traffa-hinken'];
const sizes = [[390, 844], [768, 1024], [920, 1041], [1280, 800], [1920, 1080]];
const screenshotDir = process.env.FY2_SCREENSHOTS;
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css' };
const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const relative = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  const file = path.resolve(root, '.' + relative);
  if (!file.startsWith(root + path.sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const body = await fs.readFile(file);
    response.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});

async function checkGeometry(page, context) {
  const faults = await page.evaluate(() => {
    const slide = document.querySelector('.slide.active');
    const errors = [];
    if (document.documentElement.scrollWidth > innerWidth + 1) {
      const overflowing = [...document.querySelectorAll('body *')].filter(el => {
        const bounds = el.getBoundingClientRect();
        return bounds.width && bounds.right + scrollX > innerWidth + 1;
      }).slice(0, 7).map(el => el.tagName + ' ' + el.textContent.trim().slice(0, 65));
      errors.push('sidledes scroll ' + document.documentElement.scrollWidth + '/' + innerWidth + ': ' + overflowing.join(' | '));
    }
    for (const formula of slide.querySelectorAll('.formula > math, .slide h2 > math')) {
      if (!formula.getClientRects().length) continue;
      const bounds = formula.parentElement.getBoundingClientRect();
      const math = formula.firstElementChild.getBoundingClientRect();
      if (math.right > bounds.right + 2 || math.left < bounds.left - 2) errors.push(formula.textContent);
    }
    for (const stack of slide.querySelectorAll('.equations')) {
      const items = [...stack.children].filter(element => element.getClientRects().length);
      for (let i = 1; i < items.length; i++) {
        const gap = items[i].getBoundingClientRect().top - items[i - 1].getBoundingClientRect().bottom;
        if (gap < 15.9) errors.push('avstånd mellan matematikblock: ' + gap);
      }
    }
    for (const given of slide.querySelectorAll('[data-figure-given], #vertical-vectors foreignObject')) {
      if (!given.getClientRects().length || given.closest('[hidden]')) continue;
      const box = given.getBoundingClientRect();
      const math = given.querySelector('math').getBoundingClientRect();
      if (math.width <= 0 || math.right > box.right + 2 || math.bottom > box.bottom + 2) {
        errors.push('figuretikett utanför sin yta: ' + given.textContent.trim());
      }
    }
    for (const diagram of slide.querySelectorAll('svg.diagram:has([data-label-obstacle])')) {
      const obstacles = [...diagram.querySelectorAll('[data-label-obstacle]')]
        .filter(mark => !mark.closest('[hidden]') && mark.getScreenCTM());
      for (const label of diagram.querySelectorAll('foreignObject math')) {
        const box = label.getBoundingClientRect();
        if (!box.width || label.closest('[hidden]')) continue;
        for (const mark of obstacles) {
          const style = getComputedStyle(mark);
          const toMark = mark.getScreenCTM().inverse();
          let covered = 0;
          for (let x = box.left + 2; x < box.right - 1; x += 2) {
            for (let y = box.top + 2; y < box.bottom - 1; y += 2) {
              const point = new DOMPoint(x, y).matrixTransform(toMark);
              if ((style.fill !== 'none' && mark.isPointInFill(point)) ||
                  (style.stroke !== 'none' && mark.isPointInStroke(point))) covered++;
            }
          }
          if (covered >= 2) {
            errors.push('figuretikett korsas av ' + (mark.getAttribute('class') || mark.tagName) + ': ' + label.textContent);
          }
        }
      }
    }
    for (const layout of slide.querySelectorAll('[data-figure-work]')) {
      const figure = [...layout.querySelectorAll('figure svg')].find(el => !!el.getClientRects().length);
      const formula = [...layout.querySelectorAll('.formula > math')].find(el => !!el.getClientRects().length);
      if (!figure || !formula) continue;
      const image = figure.getBoundingClientRect();
      const calculation = formula.firstElementChild.getBoundingClientRect();
      if (innerWidth > 820) {
        if (calculation.left - image.right > 45 || calculation.top - image.bottom > 65) {
          errors.push('beräkningen ligger långt från figuren: ' + formula.textContent);
        }
      } else if (calculation.top < image.bottom || calculation.top - image.bottom > 250) {
        errors.push('beräkningen ligger ' + Math.round(calculation.top - image.bottom) + ' px under figuren: ' + formula.textContent);
      }
    }
    return errors;
  });
  assert.deepEqual(faults, [], context);
}

async function checkCarousel(page, panel) {
  const play = panel.locator('[data-play-orbit]');
  const angle = panel.locator('#orbit-angle');
  const showVectors = panel.locator('[data-show-vectors]');
  const vectors = panel.locator('[data-before-release]');
  const release = panel.locator('[data-release]');
  const initialAngle = await angle.inputValue();
  await play.click();
  await page.waitForFunction(value => document.querySelector('#orbit-angle').value !== value, initialAngle);
  await play.click();
  assert.equal(await play.getAttribute('aria-pressed'), 'false');
  await angle.fill('0');
  assert.equal(await vectors.getAttribute('hidden'), '');
  await showVectors.click();
  assert.equal(await vectors.getAttribute('hidden'), null);
  const directions = await vectors.evaluate(group => {
    const [velocity, acceleration] = group.querySelectorAll('line');
    return {
      tangent: Number(velocity.getAttribute('x2')) === Number(velocity.getAttribute('x1')),
      inward: Number(acceleration.getAttribute('x2')) < Number(acceleration.getAttribute('x1')) &&
        Number(acceleration.getAttribute('y2')) === Number(acceleration.getAttribute('y1')),
    };
  });
  assert.deepEqual(directions, { tangent: true, inward: true });
  await release.click();
  assert.equal(await vectors.getAttribute('hidden'), '');
  assert.equal(await panel.locator('[data-tangent]').getAttribute('hidden'), null);
  assert.equal(await panel.locator('[data-orbit-status]').isVisible(), true);
  await release.click();
  assert.equal(await panel.locator('[data-tangent]').getAttribute('hidden'), '');
  await showVectors.click();
}

async function runLesson(page, base, slug, name) {
  const errors = [];
  const handleError = error => errors.push(error.message);
  page.on('pageerror', handleError);
  await page.addInitScript(() => {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
    Object.defineProperty(HTMLIFrameElement.prototype, 'src', {
      configurable: true,
      get() { return descriptor.get.call(this); },
      set(value) {
        const safeSource = this.hasAttribute('data-video-src') &&
          /^https:\/\/www\.youtube-nocookie.com\/embed\//.test(value)
          ? 'about:blank'
          : value;
        descriptor.set.call(this, safeSource);
      }
    });
  });
  await page.goto(base + chapter + slug + '/');
  assert.equal(await page.locator('#pf-handle').count(), 1);
  assert.ok(await page.locator('math').count() >= (slug === gravityReview ? 21 : 26));
  assert.equal(await page.getByText(/hävarm|kraftmoment/i).count(), 0);
  const openingSlide = page.locator('.slide.active');
  const start = openingSlide.locator('[data-start-question]');
  if (slug === lessons[0]) assert.equal(await openingSlide.getAttribute('data-course-opening'), '');
  assert.equal(await start.count(), 1);
  assert.match(await start.locator('p').first().textContent(), /\?/);
  const recall = start.locator('[data-start-recall]');
  assert.equal(await recall.isVisible(), false);
  assert.equal(await start.locator('button').first().getAttribute('aria-controls'), await recall.getAttribute('id'));
  const count = await page.locator('.slide').count();
  for (let i = 0; i < count; i++) {
    await page.locator('#slide-picker').selectOption(String(i));
    const slide = page.locator('.slide.active');
    assert.equal(await slide.count(), 1);
    assert.equal(await slide.locator('.answer:visible').count(), 0);
    const key = name + '-' + slug + '-' + String(i + 1).padStart(2, '0');
    await checkGeometry(page, key);
    if (await slide.locator('[data-nisse-velocity]').count()) {
      const direction = await slide.locator('[data-nisse-velocity]').evaluate(arrow => {
        const orbit = arrow.ownerSVGElement.querySelector('[data-nisse-orbit]');
        const number = (element, name) => Number(element.getAttribute(name));
        return number(arrow, 'x1') === number(orbit, 'cx') &&
          number(arrow, 'y1') === number(orbit, 'cy') + number(orbit, 'r') &&
          number(arrow, 'y2') === number(arrow, 'y1') && number(arrow, 'x2') > number(arrow, 'x1');
      });
      assert.equal(direction, true, 'Nisses hastighet visas längs tangenten i hans läge');
    }
    if (screenshotDir) await page.screenshot({ path: path.join(screenshotDir, key + '.png'), fullPage: true });
    const orthogonalVelocity = page.locator('.slide.active [data-orthogonal-velocity]');
    if (await orthogonalVelocity.count()) {
      assert.ok(await orthogonalVelocity.evaluate(velocity => {
        const diagram = velocity.ownerSVGElement;
        const acceleration = diagram.querySelector('[data-orthogonal-acceleration]');
        const coordinates = line => ['x1', 'y1', 'x2', 'y2'].map(key => Number(line.getAttribute(key)));
        const [x, y, vx, vy] = coordinates(velocity);
        const [ax, ay, endX, endY] = coordinates(acceleration);
        return x === ax && y === ay && diagram.querySelector('[data-right-angle]') &&
          (vx - x) * (endX - x) + (vy - y) * (endY - y) === 0;
      }));
    }
    const buttons = slide.locator('[data-disclose]');
    for (const button of await buttons.all()) {
      if (!await button.isVisible()) continue;
      const panel = page.locator('#' + await button.getAttribute('aria-controls'));
      const video = panel.locator('[data-video-src]');
      const embedsVideo = await video.count() === 1;
      if (embedsVideo) assert.equal(await video.getAttribute('src'), null);
      const videoURL = embedsVideo ? await video.getAttribute('data-video-src') : null;
      if (videoURL) {
        assert.match(videoURL, /^https:\/\/www\.youtube-nocookie.com\/embed\//);
      }
      const videoRequest = null;
      await button.click();
      if (videoRequest) await videoRequest;
      assert.equal(await panel.isVisible(), true);
      assert.equal(await button.getAttribute('aria-expanded'), 'true');
      if (embedsVideo) assert.equal(await video.getAttribute('src'), 'about:blank');
      if (await panel.getAttribute('id') === 'vertical-answer') {
        const diagram = slide.locator('svg.diagram');
        const vectors = diagram.locator('#vertical-vectors');
        assert.equal(await vectors.isVisible(), true);
        const snapshots = await diagram.locator('[data-vertical-moment]').evaluateAll(balls => balls.map(ball => {
          const vector = ball.ownerSVGElement.querySelector('[data-vertical-vector="' + ball.dataset.verticalMoment + '"]');
          const n = (element, attribute) => Number(element.getAttribute(attribute));
          const x = n(ball, 'cx');
          const y = n(ball, 'cy');
          return {
            x,
            y,
            vertical: n(vector, 'x1') === x && n(vector, 'x2') === x,
            startsAtBall: n(vector, 'y1') === y,
            change: n(vector, 'y2') - y,
            acceleration: vector.classList.contains('result'),
          };
        }));
        assert.deepEqual(snapshots, [
          {x: 162, y: 102, vertical: true, startsAtBall: true, change: -40, acceleration: false},
          {x: 183, y: 31, vertical: true, startsAtBall: true, change: 45, acceleration: true},
          {x: 204, y: 102, vertical: true, startsAtBall: true, change: 40, acceleration: false},
        ]);
        const path = diagram.locator('[data-vertical-path]');
        assert.equal(await path.count(), 1);
        assert.equal(await path.getAttribute('x1'), '183');
        assert.equal(await path.getAttribute('x2'), '183');
        assert.match(await vectors.textContent(), /vy=0/);
      }
      if (await panel.getAttribute('id') === 'flight-directions') {
        const vectors = slide.locator('#flight-vectors');
        assert.equal(await vectors.isVisible(), true);
        const acceleration = await vectors.locator('line.result').evaluateAll(lines => lines.map(line => [
          Number(line.getAttribute('x2')) - Number(line.getAttribute('x1')),
          Number(line.getAttribute('y2')) - Number(line.getAttribute('y1'))
        ]));
        assert.deepEqual(acceleration, [[0, 43], [0, 43], [0, 43]]);
      }
      if (await panel.locator('[data-play-orbit]').count()) await checkCarousel(page, panel);
      if (await panel.getAttribute('id') === 'orbit-ratios') {
        assert.deepEqual(await panel.locator('.formula > math').allTextContents(), [
          'T22r23=T12r13=4π2GM',
          'T22T12=(r2r1)3',
          'T2T1=23',
          'v2v1=r1r2=12'
        ]);
        assert.match(await panel.locator(':scope > p').first().textContent(), /båda satelliterna kretsar kring jorden/);
      }
      const curveResult = panel.locator('[data-curve-result]');
      if (await curveResult.count()) {
        assert.ok(await curveResult.evaluate(arrow => {
          const center = arrow.ownerSVGElement.querySelector('[data-curve-centre]');
          const number = (element, name) => Number(element.getAttribute(name));
          return number(arrow, 'x1') < number(arrow, 'x2') &&
            number(arrow, 'x2') < number(center, 'cx') &&
            number(arrow, 'y1') === number(arrow, 'y2') &&
            number(arrow, 'y2') === number(center, 'cy');
        }));
      }
      if (await panel.locator('[data-carousel-reason="delta"]').count()) {
        const [first, second, difference] = await panel.locator('[data-carousel-reason]').evaluateAll(lines =>
          lines.map(line => ['x1', 'y1', 'x2', 'y2'].map(name => Number(line.getAttribute(name)))));
        assert.deepEqual(first.slice(0, 2), second.slice(0, 2));
        assert.equal(Math.hypot(first[2] - first[0], first[3] - first[1]),
          Math.hypot(second[2] - second[0], second[3] - second[1]));
        const tangents = await panel.locator('[data-carousel-tangent]').evaluateAll(lines =>
          lines.map(line => ['x1', 'y1', 'x2', 'y2'].map(name => Number(line.getAttribute(name)))));
        for (const [index, [x, y, tipX, tipY]] of tangents.entries()) {
          const vector = [first, second][index];
          assert.equal((x - 92) * (tipX - x) + (y - 85) * (tipY - y), 0);
          assert.deepEqual([tipX - x, tipY - y], [vector[2] - vector[0], vector[3] - vector[1]]);
        }
        assert.equal(tangents.length, 2);
        assert.deepEqual(difference, [...first.slice(2), ...second.slice(2)]);
        assert.ok(difference[2] < difference[0] && difference[3] === difference[1]);
        assert.match(await panel.textContent(), i === 0 ? /Newtons andra lag/ : /likbenta trianglarna[^.]+likformiga/);
      }
      await checkGeometry(page, key + ' ' + await button.textContent());
      const before = await button.getAttribute('data-figure-before');
      if (before) {
        const after = await button.getAttribute('data-figure-after');
        assert.equal(await page.locator('#' + before).isVisible(), false);
        assert.equal(await page.locator('#' + after).isVisible(), true);
        if (before === 'pilot-before' && page.viewportSize().width >= 1280) {
          // Check the visible viewport after scrolling, including on WebKit.
          await panel.evaluate(el => el.scrollIntoView({block: 'end', behavior: 'instant'}));
          await page.waitForFunction(el => el.getBoundingClientRect().bottom <= innerHeight + 1,
            await panel.elementHandle());
        }
      }
      const nested = panel.locator('[data-disclose]');
      for (const child of await nested.all()) {
        await child.click();
        await checkGeometry(page, key + ' ' + await child.textContent());
        await child.click();
      }
      if (screenshotDir) {
        const id = await panel.getAttribute('id');
        await page.screenshot({ path: path.join(screenshotDir, key + '-' + id + '.png'), fullPage: true });
      }
      await button.click();
      assert.equal(await panel.isVisible(), false);
      if (embedsVideo) assert.equal(await video.getAttribute('src'), null);
      if (before) assert.equal(await page.locator('#' + before).isVisible(), true);
    }
  }
  assert.deepEqual(errors, [], slug);
  page.off('pageerror', handleError);
}

async function runFocus(page, base, touch) {
  await page.goto(base + chapter + lessons[1] + '/');
  const focus = page.locator('#pf-handle');
  await focus.click();
  await page.locator('#pf-toggle').click();
  assert.equal(await page.locator('#pf-value').textContent(), '20 %');
  await page.locator('#pf-close').click();
  const firstItem = page.locator('.slide.active li').first();
  const firstBlock = firstItem.locator('xpath=ancestor-or-self::*[@data-pf-block][1]');
  assert.equal(await firstBlock.getAttribute('data-pf-active'), 'false');
  const mutedText = await firstItem.evaluate(el => getComputedStyle(el).webkitTextFillColor);
  if (touch) await firstItem.tap(); else await firstItem.click();
  assert.equal(await firstBlock.getAttribute('data-pf-active'), 'true');
  assert.notEqual(await firstItem.evaluate(el => getComputedStyle(el).webkitTextFillColor), mutedText);
  const recall = page.locator('#recall-circular-motion');
  const recallButton = page.locator('[aria-controls="recall-circular-motion"]');
  assert.equal(await recall.isVisible(), false);
  await recallButton.click();
  await page.waitForFunction(() => document.querySelector('#recall-circular-motion math').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  await recallButton.click();
  await page.locator('.slide.active h1').focus();
  await page.keyboard.press('ArrowRight');
  assert.match(await page.locator('.slide.active h2').textContent(), /^Demo/);
  await page.waitForFunction(() => {
    const diagram = document.querySelector('.slide.active [data-orbit] svg');
    return diagram?.hasAttribute('data-pf-graphic');
  });
  assert.equal(await page.locator('.slide.active [data-pf-active="true"]').count(), 0);
  const graphic = page.locator('[data-orbit] svg');
  assert.equal(await graphic.evaluate(el => Number(getComputedStyle(el).opacity)), 0.2);

  const angle = page.locator('#orbit-angle');
  await angle.fill('90');
  assert.equal(await angle.getAttribute('aria-valuetext'), '90 grader');
  const tangent = page.locator('[data-tangent]');
  assert.equal(await tangent.evaluate(el => getComputedStyle(el).display), 'none');
  const release = page.locator('[data-release]');
  assert.equal(await release.isDisabled(), true);
  await page.locator('[data-play-orbit]').click();
  await page.waitForFunction(() => document.getElementById('orbit-angle').value !== '90');
  assert.equal(await release.isEnabled(), true);
  assert.equal(await graphic.evaluate(el => Number(getComputedStyle(el).opacity)), 1);
  await release.click();
  assert.equal(await graphic.evaluate(el => Number(getComputedStyle(el).opacity)), 1);
  assert.notEqual(await tangent.evaluate(el => getComputedStyle(el).display), 'none');
  const geometry = await tangent.evaluate(element => ({
    x: Number(element.getAttribute('x1')), y: Number(element.getAttribute('y1')),
    dx: Number(element.getAttribute('x2')) - Number(element.getAttribute('x1')),
    dy: Number(element.getAttribute('y2')) - Number(element.getAttribute('y1')),
  }));
  assert.ok(Math.abs((geometry.x - 183) * geometry.dx + (geometry.y - 91) * geometry.dy) < 0.001);
  await page.waitForFunction(({ x, y }) => {
    const point = document.querySelector('.slide.active [data-point]');
    return Math.hypot(Number(point.getAttribute('cx')) - x, Number(point.getAttribute('cy')) - y) > 10;
  }, geometry);
  const position = await graphic.locator('[data-point]').evaluate(point => [
    Number(point.getAttribute('cx')), Number(point.getAttribute('cy')),
  ]);
  assert.ok(Math.abs((position[0] - geometry.x) * geometry.dy - (position[1] - geometry.y) * geometry.dx) < 0.001);
  assert.ok((position[0] - geometry.x) * geometry.dx + (position[1] - geometry.y) * geometry.dy > 0);
  await page.waitForFunction(() => document.getElementById('orbit-result').dataset.pfActive === 'true');
  if (screenshotDir) {
    const userAgent = await page.evaluate(() => navigator.userAgent.includes('Chrome') ? 'chromium' : 'webkit');
    await page.screenshot({ path: path.join(screenshotDir, userAgent + '-' + page.viewportSize().width + '-fokus.png'), fullPage: true });
  }
  await page.locator('[data-release]').click();
  assert.equal(await tangent.evaluate(el => getComputedStyle(el).display), 'none');

  await page.locator('#slide-picker').selectOption('2');
  const button = page.locator('.slide.active [data-disclose]').first();
  const answer = page.locator('#' + await button.getAttribute('aria-controls'));
  assert.equal(await answer.isVisible(), false);
  assert.equal(await page.locator('.slide.active [data-figure-given]:visible').count(), 3);
  assert.equal(await page.locator('#pendulum-forces').isVisible(), false);
  await button.click();
  await page.waitForFunction(id => {
    const panel = document.getElementById(id);
    return panel.dataset.pfActive === 'true' || panel.querySelector('[data-pf-active="true"]');
  }, await answer.getAttribute('id'));
  assert.match(await answer.textContent(), /1,15/);
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#pendulum-forces').ownerSVGElement).opacity) === 1);
  assert.equal(await page.locator('.slide.active [data-figure-given]:visible').count(), 3);
  assert.equal(await page.locator('#pendulum-forces').isVisible(), true);
  assert.equal(await page.locator('#pendulum-forces .arrow').count(), 3);
  await button.click();
  assert.equal(await page.locator('#pendulum-forces').isVisible(), false);
  await page.locator('#slide-picker').selectOption('3');
  const nisseButton = page.locator('.slide.active [data-disclose]').first();
  const nisseAnswer = page.locator('#' + await nisseButton.getAttribute('aria-controls'));
  assert.equal(await nisseAnswer.isVisible(), false);
  assert.equal(await page.locator('.slide.active [data-figure-given]:visible').count(), 2);
  await nisseButton.click();
  await page.waitForFunction(id => {
    const firstLine = document.getElementById(id).querySelector('math');
    return firstLine.closest('[data-pf-block]')?.dataset.pfActive === 'true';
  }, await nisseAnswer.getAttribute('id'));
  await nisseButton.click();
  await page.locator('#slide-picker').selectOption('6');
  const derivation = page.locator('#disc-derivation');
  assert.equal(await derivation.isVisible(), false);
  assert.match(await page.locator('.slide.active > .formula').textContent(), /Ffr=Fc=4/);
  await page.locator('[aria-controls="disc-derivation"]').click();
  await page.waitForFunction(() => document.querySelector('#disc-derivation math').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  await page.locator('[aria-controls="disc-derivation"]').click();
  await page.locator('#slide-picker').selectOption('7');
  assert.equal(await page.locator('#bridge-forces').isVisible(), false);
  await page.locator('[aria-controls="reveal-57"]').click();
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#bridge-forces').ownerSVGElement).opacity) === 1);
  assert.equal(await page.locator('#bridge-forces').isVisible(), true);
  assert.equal(await page.locator('#bridge-forces .arrow').count(), 3);
  await page.locator('[aria-controls="reveal-57"]').click();
  await page.locator('#slide-picker').selectOption('3');
  await focus.click();
  const picker = page.locator('#pf-block-picker');
  assert.ok(await picker.locator('option').count() > 0);
  await page.locator('#pf-block-toggle').click();
  assert.ok(await page.locator('.slide.active [data-pf-active="true"]:visible').count() > 0);
  await page.locator('#pf-range').fill('40');
  assert.match(await page.locator('#pf-value').textContent(), /^40 /);
  await page.goto(base + chapter + lessons[0] + '/');
  await focus.click();
  assert.equal(await page.locator('#pf-toggle').getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#pf-value').textContent(), /^40 /);
  await page.locator('#pf-default').click();
  assert.match(await page.locator('#pf-value').textContent(), /^20 /);
}

async function checkGravityFocus(page, base) {
  await page.goto(base + chapter + gravityLesson + '/');
  await page.locator('#pf-handle').click();
  const toggle = page.locator('#pf-toggle');
  if (await toggle.getAttribute('aria-pressed') !== 'true') await toggle.click();
  await page.locator('#pf-close').click();
  const picker = page.locator('#slide-picker');
  await picker.selectOption('2');
  await page.locator('[aria-controls="equal-areas"]').click();
  const model = page.locator('#equal-areas');
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#orbit-geometry').ownerSVGElement).opacity) === 1);
  const geometry = page.locator('#orbit-geometry');
  const areas = await geometry.locator('[data-area]').evaluateAll(paths => paths.map(area => {
    const length = area.getTotalLength();
    const points = Array.from({ length: 720 }, (_, index) => area.getPointAtLength(length * index / 720));
    const sum = points.reduce((total, point, index) => {
      const next = points[(index + 1) % points.length];
      return total + point.x * next.y - next.x * point.y;
    }, 0);
    return Math.abs(sum / 2);
  }));
  assert.ok(areas[0] > 0 && Math.abs(areas[0] / areas[1] - 1) < 0.01);
  const slider = model.locator('#planet-time');
  const position = async value => {
    await slider.fill(String(value));
    assert.equal(await slider.getAttribute('aria-valuetext'), value + ' procent av omloppstiden');
    return geometry.locator('[data-planet]').evaluate(point => [
      Number(point.getAttribute('cx')), Number(point.getAttribute('cy')),
    ]);
  };
  const near = await position(0);
  const nearAfter = await position(1);
  const far = await position(50);
  const farAfter = await position(51);
  const end = await position(100);
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  assert.ok(distance(near, nearAfter) > distance(far, farAfter));
  assert.ok(distance(near, end) < 0.001);
  assert.equal(await page.locator('[data-time-value]').textContent(), '100');

  await picker.selectOption('5');
  const uranus = page.locator('#uranus-solution');
  assert.equal(await uranus.isVisible(), false);
  await page.locator('[aria-controls="uranus-solution"]').click();
  await page.waitForFunction(() => document.querySelector('#uranus-solution math').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  assert.match(await uranus.textContent(), /82,8 jordår/);

  await picker.selectOption('6');
  const force = page.locator('#satellite-force-layer');
  assert.equal(await force.isVisible(), false);
  await page.locator('[aria-controls="sat-example"]').click();
  assert.equal(await force.isVisible(), true);
  assert.ok(await force.locator('line').evaluate(arrow => {
    const x = name => Number(arrow.getAttribute(name));
    return x('x1') === 190 && x('x2') < x('x1') && x('y1') === x('y2') &&
      Number(getComputedStyle(arrow.ownerSVGElement).opacity) === 1;
  }));
  await page.locator('[aria-controls="sat-example"]').click();
  assert.equal(await force.isVisible(), false);
}

async function checkNewLessonFocus(page, base, touch) {
  await page.goto(base + chapter + gravityReview + '/');
  assert.equal(await page.locator('html').getAttribute('data-pf-enabled'), 'true');
  await page.locator('#slide-picker').selectOption('2');
  await page.locator('[aria-controls="jupiter-solution"]').click();
  await page.waitForFunction(() => document.querySelector('#jupiter-solution math').closest('[data-pf-block]')?.dataset.pfActive === 'true');
  assert.match(await page.locator('#jupiter-solution').textContent(), /1,9/);

  await page.goto(base + chapter + throwsLesson + '/');
  await page.locator('#slide-picker').selectOption('2');
  const modelButton = page.locator('[aria-controls="fall-model"]');
  if (touch) await modelButton.tap(); else await modelButton.click();
  const slider = page.locator('#flight-time');
  for (const [percent, expectedY, expectedX] of [[0, 42, 103], [50, 68, 213], [100, 146, 323]]) {
    await slider.fill(String(percent));
    assert.equal(await slider.getAttribute('aria-valuetext'), percent + ' procent av falltiden');
    assert.equal(await page.locator('[data-drop]').getAttribute('cy'), String(expectedY));
    assert.equal(await page.locator('[data-projectile]').getAttribute('cy'), String(expectedY));
    assert.equal(await page.locator('[data-projectile]').getAttribute('cx'), String(expectedX));
    assert.equal(await page.locator('[data-same-height]').getAttribute('y1'), String(expectedY));
  }
  await page.locator('#slide-picker').selectOption('5');
  const path = page.locator('#table-path');
  assert.equal(await path.isVisible(), false);
  await page.locator('[aria-controls="table-solution"]').click();
  assert.equal(await path.isVisible(), true);
  assert.match(await page.locator('#table-solution').textContent(), /0,45/);
  assert.match(await page.locator('#table-solution').textContent(), /0,90/);
  await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#table-path').ownerSVGElement).opacity) === 1);
}

module.exports = { checkGeometry };

if (require.main === module) (async () => {
  if (screenshotDir) await fs.mkdir(screenshotDir, { recursive: true });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      for (const [width, height] of sizes) {
        const touch = width === 390;
        const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch });
        await page.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<title>YouTube test stub</title>' }));
        await page.goto(base + '/fy2/');
        await page.locator('a[href="kapitel-1/index.html"]').click();
        assert.equal(await page.locator('.chapter-list a').count(), lessons.length);
        for (const slug of lessons) await runLesson(page, base, slug, engine.name() + '-' + width);
        await runFocus(page, base, touch);
        await checkGravityFocus(page, base);
        await checkNewLessonFocus(page, base, touch);
        await page.close();
        console.log(engine.name(), width, '– Kapitel 1 godkänt');
      }
    } finally {
      await browser.close();
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
