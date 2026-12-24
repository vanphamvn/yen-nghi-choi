// "Xạo!": the rules only, no drawing. Everything here can be done by hand with cardboard:
// 1 board (start, 19 squares, the cake), 24 cards numbered 0 to 3, one piece per player.
(function (goc) {
  const DICH = 20, BO = { 0: 5, 1: 7, 2: 7, 3: 5 };
  // Special squares, only when you walk onto them. cuoi: keep a straight face. doi: swap places with anyone.
  const O = { 4: 'cuoi', 7: 'doi', 11: 'cuoi', 14: 'doi', 17: 'cuoi' }, PHAT_CUOI = 3;
  const xao = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bo = r => xao(Object.entries(BO).flatMap(([k, n]) => Array(n).fill(+k)), r);
  const moi = (n, r = Math.random) => ({ n, luot: 0, vt: Array(n).fill(0), bai: bo(r), la: null, thang: null, so: Array.from({ length: n }, () => ({ xao: 0, lot: 0, bat: 0, hut: 0 })), r });
  const nguoi = v => v.luot % v.n;
  function rut(v) { if (!v.bai.length) v.bai = bo(v.r); return (v.la = v.bai.pop()); }
  const lui = (v, a, k) => { v.vt[a] = Math.max(0, v.vt[a] - k); };
  // Walk forward. Reaching the cake wins; otherwise the square may do something.
  const di = (v, a, k, kq) => { if (!k) return; v.vt[a] = Math.min(DICH, v.vt[a] + k); kq.ai = a; if (v.vt[a] === DICH) v.thang = a; else kq.o = O[v.vt[a]] || null; };
  // The current player says `noi`; `bat` is the player who shouted "Xạo!", or null.
  // Caught lying: stay put, and the shouter takes the steps. Shouted at the truth: the shouter goes back that many.
  function xu(v, noi, bat) {
    const a = nguoi(v), doi = noi !== v.la, kq = { a, noi, la: v.la, bat, doi, ai: null, o: null };
    if (doi) v.so[a].xao++;
    if (bat != null && doi) { v.so[bat].bat++; di(v, bat, noi, kq); return kq; }
    if (bat != null) { v.so[bat].hut++; lui(v, bat, noi); } else if (doi && noi) v.so[a].lot++; // a false 0 fools nobody: it cannot be doubted
    di(v, a, noi, kq); return kq;
  }
  const cuoi = (v, a) => lui(v, a, PHAT_CUOI);
  const doiCho = (v, a, b) => { [v.vt[a], v.vt[b]] = [v.vt[b], v.vt[a]]; };
  const xong = v => { v.luot++; v.la = null; };
  const L = { DICH, BO, O, PHAT_CUOI, moi, nguoi, rut, xu, cuoi, doiCho, xong };
  if (typeof module !== 'undefined' && module.exports) module.exports = L; else goc.LUAT = L;
})(typeof window !== 'undefined' ? window : globalThis);
