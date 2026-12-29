// The café's seasonal look, shared by every visitor page. This file is the only place that knows the dates:
// Noel from 1 to 25 December, New Year from 26 December to 6 January, nothing the rest of the year.
// Load it in <head> without defer: <html data-season> is set before the first paint, so nothing jumps.
// data-page="home": the homepage draws its own, bigger version. data-page="soon": only until the envelope opens.
// data-switch="none": the page has the season without the button that turns it off.
// Nothing is stored or sent. /…?theme=noel and /…?theme=nam-moi show a theme on any day.
(() => {
  'use strict';
  const seasonOf = (d) => { const m = d.getMonth(), day = d.getDate(); return m === 11 ? (day < 26 ? 'noel' : 'nam-moi') : m === 0 && day <= 6 ? 'nam-moi' : ''; };
  const now = new Date(), asked = new URLSearchParams(location.search).get('theme');
  const theme = ['noel', 'nam-moi'].includes(asked) ? asked : seasonOf(now), page = document.currentScript.dataset.page || '', bare = document.currentScript.dataset.switch === 'none';
  window.YenSeason = { theme, year: now.getFullYear() + (now.getMonth() > 5 ? 1 : 0) };
  // music.js can show another page on top of this one; after a reload there, "back" must load the right page again
  const own = location.pathname;
  addEventListener('popstate', () => { if (!(window.YenMusic && window.YenMusic.moved && window.YenMusic.moved()) && location.pathname !== own) location.reload(); });
  if (page === 'soon') { try { if (window.parent !== window) window.parent.YenMusic.player.quiet(true); } catch { /* not opened from a page with music */ } }

  // the homepage has no buttons for the season or the music (owner, 29 December 2026), and the invitation has its own sound; everywhere else the music button joins the season button once that exists
  const music = () => { const s = document.createElement('script'); s.src = '/season/music.js'; document.head.append(s); };
  if (!theme || page === 'home') return;

  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noel = theme === 'noel', name = noel ? 'Noel' : 'Năm mới';
  const make = (tag, cls) => { const el = document.createElement(tag); el.className = cls; el.setAttribute('aria-hidden', 'true'); return el; };
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a} 12 13)" d="M12 8.5V3"/>`).join('');
  const icon = noel
    ? '<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M10.4 21h3.2v4h-3.2z" fill="#e0a566"/><path d="M12 3.5 6.6 10h2.2l-4.4 5.500h2.500L2.5 21.500h19l-4.4-6h2.500L15.2 10h2.200z" fill="#fff"/><circle cx="12" cy="3" r="2.2" fill="#ffd27a"/><circle cx="10" cy="13" r="1.3" fill="#8c1219"/><circle cx="14" cy="17.5" r="1.3" fill="#8c1219"/><circle cx="8" cy="18.8" r="1.3" fill="#40561f"/></svg>'
    : `<svg viewBox="0 0 24 26" aria-hidden="true"><g stroke="#8c1219" stroke-width="2.2" stroke-linecap="round">${rays}</g><circle cx="12" cy="13" r="2" fill="#8c1219"/></svg>`;
  // the red and white baubles that really hang on the sign by the gate
  const baubles = '<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M14 47 25 24c3-7-6-11-9-4" stroke="#fff"/><path d="M14 47 25 24c3-7-6-11-9-4" stroke="#d3232d" stroke-dasharray="4 8" stroke-linecap="butt"/><path d="M50 47 39 24c-3-7 6-11 9-4" stroke="#fff"/><path d="M50 47 39 24c-3-7 6-11 9-4" stroke="#d3232d" stroke-dasharray="4 8" stroke-linecap="butt"/></g><circle cx="32" cy="13" r="10" fill="#d3232d"/><circle cx="23" cy="26" r="9" fill="#fff" stroke="#d9c9b8"/><circle cx="41" cy="26" r="9" fill="#d3232d"/><path d="M15 24q8 5 16 0M15.5 29q7.5 5 15 0" stroke="#d3232d" stroke-width="1.8" fill="none"/>';

  const build = () => {
    const env = page === 'soon' && document.querySelector('#env'), host = env || document.querySelector('.page') || document.body, top = document.querySelector('.page > .top');
    const lights = make('div', 'season-lights'); lights.append(make('i', ''), make('i', ''));
    const fall = make('div', 'season-fall');
    if (!still) { const n = Math.round((innerWidth < 600 ? 18 : 34) * (noel ? 1 : .7)), paper = ['#e9b44c', '#c9242e', '#d9b98a', '#7fa8c9'];
      for (let k = 0; k < n; k++) { const f = noel && k % 4 === 0, el = document.createElement('i'); if (f) el.className = 'f';
        const w = !noel ? 6 + (k * 3) % 4 : f ? 14 + (k * 3) % 8 : 4 + (k * 7) % 5, set = (p, v) => el.style.setProperty(p, v);
        set('--x', ((k * 61.8) % 100).toFixed(1) + '%'); set('--w', w + 'px'); set('--c', paper[k % 4]); set('--d', 11 + (k * 5) % 9 + 's'); set('--dl', -((k * 4.3) % 20).toFixed(1) + 's'); fall.append(el); } }
    host.append(fall, lights);

    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'season-btn'; btn.innerHTML = icon + '<span></span>';
    const set = (on) => { if (on) root.dataset.season = theme; else delete root.dataset.season; btn.setAttribute('aria-pressed', on); btn.lastChild.textContent = (on ? 'Tắt ' : 'Bật ') + name; };
    btn.addEventListener('click', () => set(!root.dataset.season)); set(true);
    const home = top && top.querySelector('.home');
    if (home) { if (!bare) home.after(btn); if (noel) { const orn = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); orn.setAttribute('viewBox', '0 0 64 52'); orn.setAttribute('aria-hidden', 'true'); orn.setAttribute('class', 'season-orn'); orn.innerHTML = baubles; home.append(orn); } }
    else if (!bare) document.body.append(btn);

    if (page !== 'soon') music();
    // the invitation is its own little film: the season is only on the envelope, and leaves when it opens
    if (env) { const seen = new MutationObserver(() => { if (env.classList.contains('closed')) return; seen.disconnect(); [fall, lights, btn].forEach((el) => el.remove()); delete root.dataset.season; }); seen.observe(env, { attributes: true, attributeFilter: ['class'] }); }
  };
  root.dataset.season = theme;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
