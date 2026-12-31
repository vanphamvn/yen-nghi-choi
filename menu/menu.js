// Tap a glass on /menu/ to see it up close with its line. The names, pictures and lines are already in the page (tools/menu.mjs).
// Nothing is stored or sent, and nothing can be ordered here.
(() => {
  'use strict';
  const box = document.querySelector('.xem'), all = [...document.querySelectorAll('.mon')];
  if (!box.showModal) { document.querySelectorAll('.cau').forEach((p) => { p.hidden = false; }); return; } // an old browser: the lines stand under the glasses
  let at = 0;
  const show = (n) => {
    at = (n + all.length) % all.length;
    const glass = all[at].querySelector('svg').cloneNode(true);
    glass.querySelector('defs').remove(); // the colours come from the glass on the shelf, so no id is there twice
    box.querySelector('.hinh').replaceChildren(glass);
    box.querySelector('h2').textContent = all[at].textContent;
    box.querySelector('.chu p').textContent = all[at].nextElementSibling.textContent;
  };
  all.forEach((button, n) => { button.setAttribute('aria-haspopup', 'dialog'); button.addEventListener('click', () => { show(n); box.showModal(); }); });
  box.querySelectorAll('[data-di]').forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.di))));
  box.querySelector('.dong').addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => { const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (step) { e.preventDefault(); show(at + step); } });
  // a tap beside the card closes it; the card itself is larger than any of its parts, so look at the place, not the target
  box.addEventListener('click', (e) => { const r = box.getBoundingClientRect(); if (e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) box.close(); });
  box.addEventListener('close', () => all[at].focus()); // back to the glass that was open last
  document.querySelector('.moi').hidden = false;
})();
