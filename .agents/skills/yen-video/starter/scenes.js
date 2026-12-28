// STARTER: replace this story with yours. First line of your own: the story in one sentence, and which rules are special for it.
// Times in seconds. tieng.py reads them from here, so write plain numbers. T.het must be the same as the length in out/timeline.json.
const T = { chao: .4, tay: 3.0, hoi: 3.5, im: 6.0, cuoi: 6.8, het: 9.0 };
// Who is who: [bubble, skin, sleeve]. Give your guest colours that no other video uses. The owner's hand and sleeve stay as they are.
const KHACH = ["#ffec8a", "#c98d63", "#3f6fa3"], CHU = ["#d4efff", "#dc9c74", "#a3202b"];
const X = (t, a, d = .3) => bounce(t, a, d), nhan2 = s => s ? `<g class="v">${s}</g>${s}` : ""; // nhan2: white sticker edge
// The camera: photo point (cx, cy) in the middle, w photo pixels across. .p(x, y): photo pixels -> stage. It never shows more than the photo has.
const may = (ten, cx, cy, w) => { const [W, H] = CO[ten], s = Math.max(540 / w, 540 / W, 960 / H), x0 = Math.max(0, Math.min(W - 540 / s, cx - 270 / s)), y0 = Math.max(0, Math.min(H - 960 / s, cy - 480 / s));
  return { s, p: (x, y) => [(x - x0) * s, (y - y0) * s], svg: `<use href="#a-${ten}" transform="translate(${-x0 * s} ${-y0 * s}) scale(${s})"/>` }; };
// A bubble with a straight tail. tip: where the tail ends, outside the picture on the side of the speaker. "|" starts a new line. nghi: a thought, with small circles.
const chu = (x, y, txt, { tip, size = 50, s = 1, r = 0, fill = "#fff", nghi = 0 } = {}) => { if (s <= 0) return ""; const L = txt.split("|"), a = Math.max(...L.map(w => rong(w, size))) / 2 * 1.16 + 26, b = L.length * size * .58 + 27, tx = tip[0] - x, ty = tip[1] - y, len = Math.hypot(tx, ty), ux = tx / len, uy = ty / len, k = .8 / Math.hypot(ux / a, uy / b), bx = ux * k, by = uy * k, g = Math.min(17, b * .36);
  const d = `M${bx - uy * g} ${by + ux * g}L${tx} ${ty} ${bx + uy * g} ${by - ux * g}Z`, e = 1 / Math.hypot(ux / a, uy / b), duoi = nghi ? [[26, 13], [54, 9], [76, 6]].map(([m, q]) => oval(ux * (e + m), uy * (e + m), q, q, "#fff", 5)).join("") : net(d, fill, 6);
  return at(x, y, duoi + oval(0, 0, a, b, fill, 6) + (nghi ? "" : `<path d="${d}" fill="${fill}"/>`) + L.map((w, i) => words(0, (i - (L.length - 1) / 2) * size * 1.14 + size * .34, size, M, w)).join(""), { s, r }); };
// An open hand, back towards us. Wrist at (0, 0), the arm goes straight down. xoe: how far the fingers spread, 0 to 1.
const ngon = ([x, y], [u, v], w, c) => { const q = w / 2 + 2; return `<rect x="${-q}" y="${-q}" width="${2 * q}" height="${Math.hypot(u - x, v - y) + 2 * q}" rx="${q}" fill="${c}" stroke="${M}" stroke-width="6" transform="translate(${x} ${y}) rotate(${Math.atan2(v - y, u - x) * 180 / Math.PI - 90})"/>`; };
const tay = ([, da, ao], xoe = .8) => { const F = [[[-34, -88], [-50, -158], 23], [[-12, -96], [-18, -186], 25], [[12, -96], [14, -190], 25], [[35, -86], [46, -168], 24], [[36, -30], [84, -80], 25]].map(([a, b, w]) => [a, [a[0] + (b[0] - a[0]) * xoe, b[1]], w]);
  return net("M-46 40L-78 900H78L46 40Z", ao, 6) + line("M-50 78Q0 90 50 78", M, 4) + `<path d="M-38 40C-42 10-52-70-48-94Q-30-108 0-108T50-94C52-74 48-10 38 40Z" fill="${da}" stroke="${M}" stroke-width="6"/>` + F.map(([a, b, w]) => ngon(a, b, w, da)).join("") + `<path d="M-35 34C-39 10-48-70-45-92Q-30-104 0-104T47-92C49-74 45-10 35 34Z" fill="${da}"/>` + F.slice(0, 4).map(([, b]) => `<path d="M${b[0] - 7} ${b[1] + 6}v-8q0-9 7-9t7 9v8Z" fill="#f8d9c4" stroke="${M}" stroke-width="3"/>`).join(""); };
// A glass that stands at (0, 0). muc: how full, 0 to 1.
const ly = (mau, muc = .7) => net("M-44-128H44L34 0H-34Z", "#eef8ff", 6) + (muc > 0 ? `<path d="M${-34 - 8 * muc} ${-6 - 104 * muc}H${34 + 8 * muc}L32-4H-32Z" fill="${mau}"/>` : "") + line("M8-20L26-172", M, 13) + line("M8-20L26-172", "#e2574c", 6);

const CANH = t => {
  const z = seg(t, 0, T.het), C = may("yard", 945, 800, mix(1200, 1040, z)), [x, y] = C.p(945, 818); // the camera moves in slowly the whole time. (945, 818) is a spot on the table in photo 6784: measure yours
  const v = X(t, T.tay, .4), nhip = t > T.cuoi ? 10 * Math.abs(Math.sin(t * 7)) : 0;
  return C.svg + at(x, y, nhan2(ly("#f0a13a", mix(.75, .1, seg(t, T.im, T.cuoi)))), { s: 1.4 * C.s }) +
    (v > 0 ? at(430, 1130 - 260 * v - nhip, nhan2(tay(CHU)), { s: .84, r: -14 }) : "") +
    on(t, T.chao, () => t < T.tay ? chu(270, 160, "Ghi chuyện|của bạn ở đây.", { fill: KHACH[0], tip: [-40, 470], size: 44, s: X(t, T.chao), r: bob(t, .7, 4) }) : "") +
    on(t, T.hoi, () => t < T.im ? chu(270, 160, "Rồi có gì|bất ngờ hông?", { fill: CHU[0], tip: [600, 420], size: 44, s: X(t, T.hoi) }) : "") +
    on(t, T.cuoi, () => chu(270, 160, "Có chớ!", { fill: KHACH[0], tip: [-40, 470], size: 72, s: X(t, T.cuoi), r: bob(t, .8, 5) }));
};
