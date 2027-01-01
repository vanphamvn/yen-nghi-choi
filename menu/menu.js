// Tap a drink name on /menu/ to read its description (tools/menu.mjs).
// Nothing is stored or sent, and nothing can be ordered here.
(() => {
  'use strict';
  const box = document.querySelector('.xem'), all = [...document.querySelectorAll('.mon')];
  if (!box || !all.length) return;
  if (!box.showModal) { document.querySelectorAll('.cau').forEach((p) => { p.hidden = false; }); return; } // an old browser: the descriptions stand under the names
  let at = 0;
  const show = (n) => {
    at = (n + all.length) % all.length;
    box.querySelector('h2').textContent = all[at].textContent;
    box.querySelector('.chu p').textContent = all[at].nextElementSibling.textContent;
  };
  all.forEach((button, n) => { button.setAttribute('aria-haspopup', 'dialog'); button.addEventListener('click', () => { show(n); box.showModal(); }); });
  box.querySelectorAll('[data-di]').forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.di))));
  box.querySelector('.dong').addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => { const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (step) { e.preventDefault(); show(at + step); } });
  // a tap beside the card closes it; the card itself is larger than any of its parts, so look at the place, not the target
  box.addEventListener('click', (e) => { const r = box.getBoundingClientRect(); if (e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) box.close(); });
  box.addEventListener('close', () => all[at].focus()); // back to the drink that was open last
  document.querySelector('.moi').hidden = false;
})();
