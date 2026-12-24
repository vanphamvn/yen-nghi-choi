// The screen for "Xạo!". One phone goes around the table. Nothing is saved or sent anywhere; closing the page ends the game.
const $ = i => document.getElementById(i);
const BUOC = ['Đứng yên', 'Một bước!', 'Hai bước!', 'Ba bước!'], mau = a => `--m:${NG[a][1]};--c:${NG[a][2]}`, ten = a => NG[a][0];
let V, dem;


function quan() {
  V.vt.forEach((k, a) => {
    const cung = V.vt.flatMap((x, j) => x === k ? [j] : []), i = cung.indexOf(a), n = cung.length, [x, y] = cho(k), e = $('q' + a), g = n > 1 ? i / (n - 1) - (x < 10 ? .15 : x > 90 ? .85 : .5) : 0;
    e.style.left = `calc(${x}% + var(--k)*${(g * Math.min(.9, .42 * n)).toFixed(3)})`; e.style.top = `calc(${y}% + var(--k)*${(n > 1 ? (i % 2 ? .2 : -.24) : -.12)})`; e.classList.toggle('toi', a === LUAT.nguoi(V) && V.thang == null);
  });
  $('ban').setAttribute('aria-label', 'Bàn cờ. ' + V.vt.map((k, a) => `${ten(a)} ở ô ${k}`).join(', ')); $('ban').setAttribute('role', 'img');
}
// A new screen ignores taps for a moment: the second half of a double tap must not press what has just appeared there.
let veLuc = -1e4;
const vuaVe = () => performance.now() - veLuc < 400;
for (const i of ['sk', 'dau']) $(i).addEventListener('click', e => { if (e.detail && vuaVe()) { e.stopPropagation(); e.preventDefault(); } }, true);
// Every step of a turn redraws the stage and moves focus to its heading.
function sk(html, nen = '#fff') { clearInterval(dem); veLuc = performance.now(); $('sk').style.setProperty('--nen', nen); $('sk').innerHTML = html; quan(); const h = $('sk').querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
const nut = (id, f) => { $(id).onclick = f; };
const nhieu = n => `class="hang nhieu" style="--cot:${n < 3 ? n : n === 4 ? 2 : 3};--cot2:${n < 2 ? 1 : 2}"`;

// 1. Look at the card in secret, then say a number.
function luot(tin = '') {
  const a = LUAT.nguoi(V), k = LUAT.rut(V); $('m').style.cssText = mau(a); $('luot').textContent = 'Tới ' + ten(a);
  sk(`${tin ? `<p class="cap">${tin}</p>` : ''}<h2>${ten(a)} cầm máy. Đừng cho ai coi.</h2><div class="giua"><button class="la up" id="lat">Nhấn giữ<br>để coi lén</button></div><p id="bao" role="status">Coi xong thì nói lớn một số. Thiệt hay xạo cũng được.</p><div class="hang">${[0, 1, 2, 3].map(n => `<button data-noi="${n}" class="${n ? 'so' : ''}" disabled>${n || 'Đứng yên'}</button>`).join('')}</div>`);
  const e = $('lat'), an = () => { if (!e.isConnected) return; e.classList.remove('ho'); e.innerHTML = 'Nhấn giữ<br>để coi lại'; }, mo = () => { e.classList.add('ho'); e.textContent = k; $('sk').querySelectorAll('[data-noi]').forEach(b => { b.disabled = false; }); };
  e.onpointerdown = ev => { ev.preventDefault(); e.setPointerCapture(ev.pointerId); e.focus({ preventScroll: true }); mo(); }; e.onpointerup = e.onpointercancel = e.onlostpointercapture = e.onblur = an; e.oncontextmenu = ev => ev.preventDefault();
  e.onkeydown = ev => { if ((ev.key === ' ' || ev.key === 'Enter') && !ev.repeat) { ev.preventDefault(); mo(); } }; e.onkeyup = an;
  // Voice control and some screen readers only click: show the card for two seconds.
  e.onclick = ev => { if (!ev.detail) { mo(); setTimeout(an, 2000); } };
  $('sk').querySelectorAll('[data-noi]').forEach(b => { b.onclick = () => +b.dataset.noi ? nghi(+b.dataset.noi) : (LUAT.xu(V, 0, null), sau(`${ten(a)} đứng yên.`)); });
}
// 2. Everyone else has a moment to shout.
function nghi(n) {
  const a = LUAT.nguoi(V), kia = NG.slice(0, V.n).flatMap((_, j) => j === a ? [] : [j]);
  sk(`<h2>Để máy giữa bàn. ${ten(a)} nói:</h2><div class="giua"><p class="bb">${BUOC[n]}</p></div><div ${nhieu(kia.length)}>${kia.map(j => `<button class="bat" data-bat="${j}" style="${mau(j)}"><i>${hinh(NG[j][3])}</i><b>Xạo!<span>${ten(j)}</span></b></button>`).join('')}</div><button class="to" id="tin" disabled>Đợi 3</button>`, '#fff3b8');
  let s = 3; dem = setInterval(() => { s--; $('tin').textContent = s ? 'Đợi ' + s : 'Không ai bắt'; if (!s) { $('tin').disabled = false; clearInterval(dem); } }, 1000);
  $('sk').querySelectorAll('[data-bat]').forEach(b => { // The first finger down wins. Two fingers at once never make a click, and that is exactly when two people shout.
    const la = () => { if (b.isConnected) lat(n, +b.dataset.bat); }; b.onclick = la; b.onpointerdown = () => { if (!vuaVe()) la(); }; });
  nut('tin', () => { const q = LUAT.xu(V, n, null); o(q, `${ten(a)} đi ${n} ô. Thiệt hay xạo? Ai biết.`); });
}
// Nobody goes back past the start.
const lui = (truoc, k) => truoc ? truoc < k ? 'lùi về ô Đi' : `lùi ${k} ô` : 'đang ở ô Đi nên khỏi lùi';
// 3. Somebody shouted: turn the card over.
function lat(n, b) {
  const a = LUAT.nguoi(V), truoc = V.vt[b], q = LUAT.xu(V, n, b);
  sk(`<h2>${ten(b)} la: “Xạo!”</h2><div class="giua"><div class="la">${q.la}<small>lá của ${ten(a)}</small></div><p class="no ${q.doi ? '' : 'thiet'}">${q.doi ? 'Xạo!' : 'Thiệt!'}</p></div><p class="cap">${q.doi ? `${ten(b)} bắt trúng, được đi ${n} ô. ${ten(a)} đứng yên.` : `${ten(b)} bắt hụt, ${lui(truoc, n)}. ${ten(a)} đi ${n} ô.`}</p><button class="to" id="tiep">Tiếp</button>`, q.doi ? '#ffc4cc' : '#c8f2cf');
  nut('tiep', () => o(q, ''));
}
// 4. The square somebody just walked onto.
function o(q, tin) {
  if (V.thang != null) return het();
  if (q.o === 'cuoi') {
    sk(`${tin ? `<p class="cap">${tin}</p>` : ''}<h2>${ten(q.ai)} vô ô Cấm cười!</h2><div class="giua"><span class="bieu">${hinh('cuoi')}</span><p style="text-align:left">Cả bàn chọc cho cười, vừa đếm tới mười. Không đụng, không chê. ${ten(q.ai)} mà cười là lùi ${LUAT.PHAT_CUOI} ô.</p></div><div class="hang"><button id="co">Cười rồi!</button><button id="khong">Tỉnh bơ</button></div>`, '#ffe9a0');
    nut('co', () => { const truoc = V.vt[q.ai]; LUAT.cuoi(V, q.ai); sau(`${ten(q.ai)} cười rồi, ${lui(truoc, LUAT.PHAT_CUOI)}.`); }); nut('khong', () => sau(`${ten(q.ai)} tỉnh bơ.`)); return;
  }
  if (q.o === 'doi') {
    const kia = NG.slice(0, V.n).flatMap((_, j) => j === q.ai ? [] : [j]);
    sk(`${tin ? `<p class="cap">${tin}</p>` : ''}<h2>${ten(q.ai)} được đổi chỗ. Với ai?</h2><div class="giua"><span class="bieu">${hinh('doi')}</span></div><div ${nhieu(kia.length)}>${kia.map(j => `<button class="bat" data-doi="${j}" style="${mau(j)}"><i>${hinh(NG[j][3])}</i><b>${ten(j)}<span>ô ${V.vt[j]}</span></b></button>`).join('')}</div><button class="to" id="khoi">Khỏi đổi</button>`, '#d9f3ff');
    $('sk').querySelectorAll('[data-doi]').forEach(b => { b.onclick = () => { const j = +b.dataset.doi; LUAT.doiCho(V, q.ai, j); sau(`${ten(q.ai)} đổi chỗ với ${ten(j)}.`); }; }); nut('khoi', () => sau(`${ten(q.ai)} khỏi đổi.`)); return;
  }
  sau(tin);
}
const sau = tin => { LUAT.xong(V); luot(tin); };
function het() {
  const t = V.thang, lot = Math.max(...V.so.map(x => x.lot)), vua = V.so.flatMap((x, a) => lot && x.lot === lot ? [ten(a)] : []);
  $('m').dataset.luc = 'ket'; $('m').style.cssText = ''; $('luot').textContent = 'Hết bánh!';
  sk(`<h2>${ten(t)}: “Bánh này của tui!”</h2><p class="cap">${vua.length ? `Xạo trót lọt nhiều nhất: ${vua.join(', ')} (${lot} lần).` : 'Ván này không ai xạo lọt hết.'}</p><ol id="kq" tabindex="0" aria-label="Ai xạo bao nhiêu">${V.so.map((x, a) => [x, a]).sort((p, q) => V.vt[q[1]] - V.vt[p[1]]).map(([x, a]) => `<li style="${mau(a)}"><i>${hinh(NG[a][3])}</i><span><b>${ten(a)}</b> xạo ${x.xao}, lọt ${x.lot}, bắt trúng ${x.bat}</span></li>`).join('')}</ol><div class="hang"><button id="van" style="background:var(--muc);color:var(--vang)">Ván nữa</button><button id="nghi">Nghỉ</button></div>`, '#ffec8a');
  nut('van', () => moi(V.n)); nut('nghi', veDau);
}
function moi(n) { V = LUAT.moi(n); if (!trongVan()) history.pushState({ xao: 1 }, ''); $('m').dataset.luc = 'choi'; $('dau').hidden = true; $('ban').hidden = $('sk').hidden = false; $('ban').innerHTML = banHtml(NG.slice(0, n).map((x, a) => `<div class="q" id="q${a}" style="${mau(a)}" aria-hidden="true">${hinh(x[3])}</div>`).join('')); luot(); }
function dau() { veLuc = performance.now(); V = null; clearInterval(dem); $('m').dataset.luc = 'dau'; $('m').style.cssText = ''; $('luot').textContent = ''; $('dau').hidden = false; $('ban').hidden = $('sk').hidden = true; }

$('sl').insertAdjacentHTML('beforeend', [2, 3, 4, 5, 6].map(n => `<button data-n="${n}" aria-label="${n} người">${n}</button>`).join(''));
$('sl').onclick = e => { const b = e.target.closest('[data-n]'); if (b) moi(+b.dataset.n); };
$('hd').innerHTML = `<h2 id="hl" tabindex="-1" autofocus>Chơi sao?</h2><ol><li>Coi lén lá bài. Trên đó là số bước: 0, 1, 2 hay 3.</li><li>Nói lớn một số. Đúng số trên lá hay xạo, tùy bạn. Nói 0 là đứng yên, khỏi ai bắt.</li><li>Ai nghi thì la “Xạo!” rồi lật bài. Bắt trúng: người bắt đi số bước đó, người xạo đứng yên. Bắt hụt: người bắt lùi số bước đó, người nói cứ đi.</li><li>Không ai la thì cứ đi. Khỏi lật.</li><li>Tới cái bánh trước là thắng.</li></ol><ul><li>${hinh('cuoi')}<span><b>Cấm cười.</b> Cả bàn chọc cho cười, vừa đếm tới mười. Không đụng, không chê. Cười là lùi 3 ô.</span></li><li>${hinh('doi')}<span><b>Đổi chỗ.</b> Đổi với ai cũng được.</span></li></ul>`;
// A double tap must not press what was under a box either. Counted from the tap: the box's own close event can come much later.
const dong = id => { veLuc = performance.now(); $(id).close(); };
$('luat').onclick = () => $('hop').showModal(); $('dong').onclick = () => dong('hop');

// Back during a game. An iPhone never shows the browser's own "leave this page?", so a game is one step of history on top of
// the first screen: Back takes that step off, and the page asks. The box is our own because some in-app browsers block confirm().
const trongVan = () => !!(history.state && history.state.xao), dangChoi = () => V && V.thang == null;
const veDau = () => trongVan() ? history.back() : dau();
addEventListener('popstate', () => {
  if (trongVan()) return;
  if (!dangChoi()) { dau(); return; }
  history.go(1); // onto the step made by a tap again: browsers may skip a new one made without a tap
  if (!$('bo').open) { if ($('hop').open) $('hop').close(); $('bo').showModal(); }
});
$('choitiep').onclick = () => dong('bo');
$('bovan').onclick = () => { $('bo').close(); V = null; veDau(); };
// Reloading or closing the page: only the browser can ask.
addEventListener('beforeunload', e => { if (dangChoi()) e.preventDefault(); });
