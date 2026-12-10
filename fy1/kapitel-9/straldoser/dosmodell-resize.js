/* Avoid hiding dose-model feedback inside a second, independently scrolling pane. */
(() => {
  'use strict';
  const model=document.querySelector('iframe.dose-animation');
  model?.closest('.slide')?.addEventListener('lesson:reset',()=>model.contentWindow?.postMessage({type:'fy1-reset-dose'},location.origin));
  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin || event.data?.type !== 'fy1-dose-model-height') return;
    const frame = document.querySelector('iframe.dose-animation');
    if (!frame || event.source !== frame.contentWindow) return;
    const height = Number(event.data.height);
    if (Number.isFinite(height) && height >= 300 && height <= 5000) {
      const next = `${Math.ceil(height) + 8}px`;
      if(frame.style.height !== next) frame.style.height = next;
    }
  });
})();
