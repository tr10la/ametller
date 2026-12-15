/* =====================================================
   L'Ametller · Universal Lightbox
   Works on all pages — injects overlay if missing
   ===================================================== */
(function () {
  'use strict';

  /* ── Inject overlay HTML if not already on page ── */
  if (!document.getElementById('lb')) {
    const html = `
      <div class="lb-overlay" id="lb" role="dialog" aria-modal="true" aria-label="Visualitzador de foto">
        <button class="lb-close" id="lb-close" aria-label="Tancar">&#x2715;</button>
        <button class="lb-prev"  id="lb-prev"  aria-label="Anterior">&#x2039;</button>
        <img id="lb-img" src="" alt="" />
        <button class="lb-next"  id="lb-next"  aria-label="Següent">&#x203a;</button>
        <span class="lb-counter" id="lb-counter"></span>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  const overlay = document.getElementById('lb');
  const lbImg   = document.getElementById('lb-img');
  const counter = document.getElementById('lb-counter');

  /* ── Selectors to treat as lightbox-able ── */
  const SELECTORS = [
    '.photo img',
    '.gallery__item img',
    '.la-casa__photos img',
    '.lentorn__card .photo img',
    '.full-photo img',
    '.ent-hero img',
    '.area .grid img',
  ].join(', ');

  const EXCLUDE = ['logo-branca', 'brand__logo'];

  function isExcluded(img) {
    return EXCLUDE.some(e => img.src.includes(e) || img.classList.contains(e));
  }

  let imgs = [];
  let cur  = 0;

  function collectImgs() {
    return [...document.querySelectorAll(SELECTORS)].filter(img => !isExcluded(img));
  }

  function open(index) {
    imgs = collectImgs();
    cur  = Math.max(0, Math.min(index, imgs.length - 1));
    render();
    overlay.classList.add('lb-open');
    document.body.style.overflow = 'hidden';
    document.getElementById('lb-close').focus();
  }

  function close() {
    overlay.classList.remove('lb-open');
    document.body.style.overflow = '';
  }

  function prev() { cur = (cur - 1 + imgs.length) % imgs.length; render(); }
  function next() { cur = (cur + 1) % imgs.length; render(); }

  function render() {
    lbImg.src = imgs[cur].src;
    lbImg.alt = imgs[cur].alt || '';
    counter.textContent = (cur + 1) + ' / ' + imgs.length;
  }

  /* ── Wire controls ── */
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', prev);
  document.getElementById('lb-next').addEventListener('click', next);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('lb-open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });

  /* ── Make all content images clickable ── */
  function attachHandlers() {
    const all = collectImgs();
    all.forEach((img, i) => {
      /* find the closest clickable container */
      const container = img.closest('.photo, .gallery__item, .la-casa__photos') || img;
      if (container.__lbAttached) return;
      container.__lbAttached = true;
      container.style.cursor = 'zoom-in';
      container.addEventListener('click', () => {
        const fresh = collectImgs();
        open(fresh.indexOf(img));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachHandlers);
  } else {
    attachHandlers();
  }

})();
