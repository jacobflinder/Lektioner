/* Opt-in visual guidance. Each slide supplies [relative selector, prompt, explanation]. */
(() => {
  'use strict';
  const data = JSON.parse(document.querySelector('script[data-jafla-guide]').textContent);
  const frame = document.querySelector('[data-jafla-source-frame]');
  const launcher = document.querySelector('button[data-jafla-source-help]');
  if (!frame || !launcher) return;
  const base = new URL('.',document.currentScript.src);
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('visa.css',base);
  document.head.append(style);
  if (location.protocol === 'file:') return;
  const root = document.documentElement;
  const active = () => document.querySelector('.slide:not([hidden])');
  const bar = document.createElement('aside');
  const ring = document.createElement('div');
  bar.id = 'jv-bar';
  bar.dataset.focusExclude = '';
  bar.setAttribute('aria-label','Jafla visar på bilden');
  ring.id = 'jv-ring';
  ring.setAttribute('aria-hidden','true');
  bar.hidden = ring.hidden = true;
  bar.innerHTML = `
    <svg aria-hidden="true" viewBox="0 0 84 76">
      <path d="M3 76Q3 49 24 48H43Q59 48 62 76" fill="#22222b"/>
      <path d="M19 50L30 76M46 50L36 76" stroke="#f8ce54" stroke-width="4"/>
      <path d="M19 50L30 76M46 50L36 76" stroke="#2658a0" stroke-width="2"/>
      <g class="jv-head">
        <path d="M13 25C10 -2 52 -6 52 24Q59 24 52 34Q50 53 34 53Q17 53 14 35Q6 24 13 25" stroke="#743f30" stroke-width="1.5" fill="#f3b07f"/>
        <path d="M15 31Q20 41 24 36Q35 31 44 36Q48 39 51 31Q50 53 34 53Q16 53 15 31" fill="#624035"/>
        <path d="M18 19Q23 15 29 18M37 18Q44 14 49 17" stroke="#633728" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M15 22H31Q32 33 23 32Q15 32 15 22M36 22H52Q52 32 44 32Q36 32 36 22" fill="#fff5e3" stroke="#201e23" stroke-width="2.5"/>
        <path d="M31 24Q34 22 36 24M34 27L36 31L32 32" stroke="#422b22" fill="none" stroke-width="1.8"/>
        <g class="jv-eyes" fill="#33221f"><circle cx="24" cy="27" r="3"/><circle cx="44" cy="27" r="3"/></g>
        <path class="jv-smile" fill="white" stroke="#f3b07f" stroke-width="1.6"/>
      </g>
      <g class="jv-arm" stroke="#803e25" stroke-width="1.4" fill="#f3b07f">
        <path d="M49 60Q59 76 72 61L78 25L67 24L61 49L56 51Z"/>
        <path d="M67 28Q63 23 63 17Q64 14 68 18V5Q70 0 73 5V15Q81 14 81 20L78 28Z"/>
        <path d="M46 51L54 46Q61 45 64 54L55 66Q46 65 46 51" fill="#24232a" stroke="#24232a"/>
      </g>
    </svg>
    <div class="jv-note" aria-live="polite" aria-atomic="true"><div class="jv-text"><strong></strong><span></span></div></div>
    <div class="jv-controls">
      <button data-do="back">Tillbaka</button><button data-do="go"></button>
      <button data-do="again">Visa igen</button><button data-do="stop">Hoppa över</button>
    </div>`;
  document.body.append(bar,ring);
  const find = selector => bar.querySelector(selector);
  const avatar = find('svg'), note = find('.jv-note'), go = find('[data-do=go]');
  let slide, steps, index, showing, single, target, ticket, lit;
  const scrolling = document.body;
  const bounds = node => node.getBoundingClientRect();
  const observer = new ResizeObserver(() => schedule(true));

  function clearMark() {
    lit?.removeAttribute('data-jv-lit');
    ring.hidden = true;
    observer.disconnect();
    target = null;
  }
  function stop(restore = true) {
    if (bar.hidden) return;
    clearMark();
    const y = scrolling.scrollTop;
    bar.hidden = true;
    root.classList.remove('jv-on');
    root.style.removeProperty('--jv-size');
    scrolling.scrollTop = 0;
    window.scrollTo(0, restore ? Math.max(0,y) : 0);
    if (restore) launcher.focus({preventScroll:true});
  }
  function position(center) {
    if (bar.hidden || !target) return;
    if (active() !== slide || !target.isConnected) return stop(false);
    const r = bounds(target);
    if (!r.width && !r.height) return stop();
    // Mirror teacher and hand together. The raised fingertip is at x=70.
    const x = r.left + r.width / 2;
    const right = x < 70 || (x >= innerWidth / 2 && x < innerWidth - 70);
    const left = Math.max(0, Math.min(innerWidth - 84, x - (right ? 14 : 70)));
    avatar.style.left = left + 'px';
    avatar.style.transform = right ? 'scaleX(-1)' : '';
    const noteRight = left + 42 < innerWidth / 2;
    note.style.paddingLeft = noteRight ? (left + 86)+'px' : '5px';
    note.style.paddingRight = noteRight ? '5px' : (innerWidth-left+2)+'px';
    const h = bar.offsetHeight;
    root.style.setProperty('--jv-size',h+'px');
    const bottom = bounds(bar).top;
    if (center) {
      // Keep the entire diagram, equation or table in view when it fits.
      const group = target.closest('svg,figure,table,.venn,math,p,li') || target;
      const area = bounds(group);
      const end = area.height < bottom - 30 ? area.bottom : bounds(target).bottom;
      scrolling.scrollTop += end - bottom + 14;
    }
    const b = bounds(target);
    const visible = b.bottom >= 0 && b.top < bottom;
    ring.hidden = !visible;
    Object.assign(ring.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px'});
    find('.jv-arm').style.transform = visible ? 'rotate(0deg)' : 'rotate(85deg)';
    find('.jv-eyes').setAttribute('transform',visible ? 'translate(1.6 -1.2)' : 'translate(0 0)');
  }
  let recenter = false;
  function schedule(center) {
    if (bar.hidden) return;
    recenter ||= center;
    if (!ticket) ticket = requestAnimationFrame(() => {
      ticket = 0;
      position(recenter);
      recenter = false;
    });
  }
  function render() {
    clearMark();
    const [selector,question,answer] = steps[index];
    target = slide.querySelector(selector);
    if (!target || target.closest('[data-jafla-protected],[data-assessment]')) return stop();
    // A pointer is never consent to reveal a solution. Only the explanation opens it.
    for (let p = target.parentElement; p && p !== slide; p = p.parentElement) {
      if (!p.matches('details:not([open])')) continue;
      const summary = p.querySelector(':scope > summary');
      if (summary?.contains(target)) continue;
      if (showing) p.open = true;
      else target = summary;
    }
    lit = target.closest('[data-pf-block]') || target;
    lit.dataset.jvLit = '';
    const last = index === steps.length-1;
    const prefix = !showing && target.matches('summary') ? 'Prova först själv. Visa varför öppnar steget.' : showing ? (last ? 'Fint jobbat! Pröva nu själv.' : 'Bra, vi följer sambandet.') :
      ['Ta god tid på dig.','Du kan ta ett steg i taget.','Vad lägger du märke till?'][index%3];
    find('strong').textContent = (single ? 'Jafla' : (index+1)+' / '+steps.length)+' · '+prefix;
    find('span').textContent = showing ? answer : question;
    find('.jv-head').style.transform = showing ? 'rotate(4deg)' : 'rotate(-5deg)';
    find('.jv-smile').setAttribute('d',showing ? 'M25 38Q34 42 44 37Q35 53 25 38' : 'M26 38Q33 44 43 37Q34 47 26 38');
    find('[data-do=back]').hidden = index === 0;
    go.textContent = single ? 'Steg för steg' : !showing ? 'Visa varför' : last ? 'Klar' : 'Nästa steg';
    bar.scrollTop = 0;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      find('.jv-arm').animate([{transform:'rotate(24deg)'},{transform:'rotate(0deg)'}],{duration:280,easing:'ease-out'});
      if (showing) find('.jv-head').animate([{transform:'rotate(0deg)'},{transform:'translateY(3px) rotate(6deg)'},{transform:'rotate(4deg)'}],350);
    }
    position(true);
    if (target) {
      observer.observe(target);
      observer.observe(bar);
      observer.observe(slide);
    }
    go.focus({preventScroll:true});
  }
  bar.addEventListener('click',e => {
    switch (e.target.dataset.do) {
      case 'stop': return stop();
      case 'again': index = 0; showing = false; break;
      case 'back': index--; showing = false; break;
      case 'go':
        if (single) single = false;
        else if (!showing) showing = true;
        else if (++index === steps.length) return stop();
        else showing = false;
        break;
      default: return;
    }
    render();
  });
  document.addEventListener('keydown',e => { if (e.key === 'Escape') stop(); });
  document.addEventListener('scroll',() => schedule(false),true);
  window.addEventListener('resize',() => schedule(true));
  launcher.addEventListener('click',() => stop(false),true);
  const slideObserver = new MutationObserver(() => { if (active() !== slide) stop(false); });
  document.querySelectorAll('.slide').forEach(el => slideObserver.observe(el,{attributes:true,attributeFilter:['hidden']}));
  function mount() {
    const doc = frame.contentDocument;
    const nav = doc?.querySelector('nav[aria-label="Välj hjälp"]');
    if (!nav || nav.querySelector('[data-jv]')) return;
    const face = doc.querySelector('header img');
    const pose = n => {face.src = new URL('avatar/pose-'+n+'.jpg',base).href};
    let tries = 0;
    launcher.addEventListener('click',() => {tries = 0; pose(4)});
    doc.addEventListener('click',e => {
      const mode = e.target.closest('button')?.dataset.mode;
      if (mode === 'difficult') pose(++tries%2 ? 5 : 3);
      else if (mode === 'challenge') pose(6);
      else if (mode === 'summary') pose(3);
      else if (mode === 'explain') pose(5);
    });
    doc.addEventListener('input',e => { if (e.target.matches('input,textarea')) pose(1); });
    const guard = doc.getElementById('guard');
    for (const [kind,label] of [['point','👉 Visa var jag ska titta'],['demo','✏️ Visa mig steg för steg med en figur']]) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.dataset.jv = kind;
      button.textContent = label;
      nav.append(button);
      function update() {
        button.hidden = !guard.hidden || !data[active()?.id]?.length;
      }
      new MutationObserver(update).observe(doc.getElementById('context'),{childList:true});
      new MutationObserver(update).observe(guard,{attributes:true,attributeFilter:['hidden']});
      update();
      button.onclick = () => {
        if (launcher.disabled || !guard.hidden) return;
        slide = active();
        steps = data[slide.id];
        if (!steps?.length) return;
        launcher.click();
        index = 0;
        showing = false;
        single = kind === 'point';
        bar.hidden = false;
        root.classList.add('jv-on');
        render();
      };
    }
  }
  frame.addEventListener('load',mount);
  mount();
})();
