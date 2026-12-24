// Photo -> colour comic panel: flat colour steps, ink lines, dots in the shadows.
// Runs inside a browser page that ve.mjs opens; nothing here is loaded by the website.
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const grey = (d, i) => d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11;

// Kuwahara filter: every pixel takes the colour of its calmest neighbourhood, which turns a photo into flat brush strokes.
function brush(d, w, h, R) {
  const out = new Uint8ClampedArray(d.length), N = 8, near = [];
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const r = Math.hypot(x, y);
    if (r > R) continue;
    near.push([x, y, r < .5 ? -1 : ((Math.atan2(y, x) / (2 * Math.PI) * N + N + .5) | 0) % N, Math.exp(-r * r / (R * R * .7))]);
  }
  const mean = new Float32Array(N * 3), square = new Float32Array(N), weight = new Float32Array(N);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    mean.fill(0); square.fill(0); weight.fill(0);
    for (const [dx, dy, part, g] of near) {
      const i = (Math.min(h - 1, Math.max(0, y + dy)) * w + Math.min(w - 1, Math.max(0, x + dx))) * 4, l = grey(d, i);
      for (let s = Math.max(0, part); s <= (part < 0 ? N - 1 : part); s++) {
        for (let c = 0; c < 3; c++) mean[s * 3 + c] += d[i + c] * g;
        square[s] += l * l * g;
        weight[s] += g;
      }
    }
    const sum = [0, 0, 0];
    let total = 0;
    for (let s = 0; s < N; s++) {
      const [r, g, b] = [0, 1, 2].map(c => mean[s * 3 + c] / weight[s]), l = r * .3 + g * .59 + b * .11;
      const q = 1 / (1 + Math.pow(Math.max(0, square[s] / weight[s] - l * l) / 14, 3.2));
      sum[0] += r * q; sum[1] += g * q; sum[2] += b * q; total += q;
    }
    const i = (y * w + x) * 4;
    for (let c = 0; c < 3; c++) out[i + c] = sum[c] / total;
    out[i + 3] = d[i + 3];
  }
  return out;
}

function blur(a, w, h, s) {
  const r = Math.ceil(s * 2.5), k = [];
  for (let i = -r; i <= r; i++) k.push(Math.exp(-i * i / (2 * s * s)));
  const total = k.reduce((x, y) => x + y), across = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let z = 0; for (let i = -r; i <= r; i++) z += a[y * w + Math.min(w - 1, Math.max(0, x + i))] * k[i + r]; across[y * w + x] = z / total; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let z = 0; for (let i = -r; i <= r; i++) z += across[Math.min(h - 1, Math.max(0, y + i)) * w + x] * k[i + r]; out[y * w + x] = z / total; }
  return out;
}

function toHsl(r, g, b) {
  const most = Math.max(r, g, b), least = Math.min(r, g, b), l = (most + least) / 2, d = most - least;
  if (d < 1e-4) return [0, 0, l];
  const h = most === r ? ((g - b) / d + 6) % 6 : most === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, Math.min(1, d / (1 - Math.abs(2 * l - 1) + 1e-4)), l];
}
function toRgb(h, s, l) {
  const f = n => { const k = (n + h * 12) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return [f(0), f(8), f(4)];
}

/* o: src        the photo, as a data address
      cut        [x, y, width, height] in the photo
      width      of the finished picture
      wall       [hue, saturation] for a pale wall, wallAt(x, y) where it is, wallWarm and wallDark to tune it
      recolour   (x, y, hue, saturation, lightness) => [hue, saturation] to change the colour of one thing, or 0
      sky        (x, y, grey, red, blue) => 0..1 where the sky is, skyColours [top, bottom], skyEnd the y where it ends
      ink        thickness of the ink lines (1.7); gamma < .62 is lighter, > .62 darker
   x and y are always pixels of the photo, not of the finished picture. */
async function paint(o) {
  const image = new Image();
  image.src = o.src;
  await image.decode();
  const w = o.width || 1000, [cx, cy, cw, ch] = o.cut, h = Math.round(w * ch / cw), k = w / cw;
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), pen = canvas.getContext("2d", { willReadFrequently: true });
  pen.imageSmoothingQuality = "high";
  pen.filter = k > 2 ? `blur(${k * .45}px)` : "none";
  pen.drawImage(image, cx, cy, cw, ch, 0, 0, w, h);
  const I = pen.getImageData(0, 0, w, h), photo = I.data.slice(), d = brush(I.data, w, h, 8);
  const L = new Float32Array(w * h), G = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { L[i] = grey(d, i * 4) / 255; G[i] = grey(photo, i * 4) / 255; }
  const line = o.ink || 1.7, thin = blur(G, w, h, line), thick = blur(G, w, h, line * 1.7), soft = blur(L, w, h, 2);
  const sorted = [];
  for (let i = 0; i < w * h; i += 97) sorted.push(soft[i]);
  sorted.sort((a, b) => a - b);
  const low = sorted[sorted.length * .03 | 0], high = sorted[sorted.length * .96 | 0];
  const steps = [.12, .3, .52, .76], values = [.09, .36, .56, .75, .95], dot = 12, ink = [26, 14, 44];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, j = i * 4, px = cx + x / k, py = cy + y / k;
    const l = Math.pow(Math.max(0, Math.min(1, (soft[i] - low) / (high - low))), o.gamma || .62);
    let v = values[0];
    for (let n = 0; n < 4; n++) v = mix(v, values[n + 1], smooth(steps[n] - .012, steps[n] + .012, l));
    let [H, s] = toHsl(d[j] / 255, d[j + 1] / 255, d[j + 2] / 255);
    s = s < .1 ? s * 1.6 + .05 : Math.min(.92, s * 1.9 + .14);
    if (H > .16 && H < .45) { H = mix(H, .31, .45); s = Math.min(.85, s * 1.15); }
    else if (H > .93 || H < .035) { if (H > .5) H = mix(H, .985, .6); s = Math.min(.95, s * 1.15); }
    if (v < .6 && s < .3) { H = .66; s = .32; } // grey shadows turn violet
    if (o.wall && v > .5 && s < .62 && d[j] > d[j + 2] + (o.wallWarm ?? 5) && (!o.wallAt || o.wallAt(px, py))) { [H, s] = o.wall; v = Math.max(v, .72) - (o.wallDark || 0); }
    const other = o.recolour?.(px, py, H, s, v);
    if (other) [H, s] = other;
    let t = toRgb(H, s, Math.min(.95, v * (s > .4 ? .96 : 1)));
    // dots darken the lower half of each colour step
    const gx = ((x + y) * .7071) % dot - dot / 2, gy = ((((x - y) * .7071) % dot) + dot) % dot - dot / 2;
    const shade = l < steps[2] && l > steps[0] ? smooth(steps[2], steps[1], l) * .5 + .12 : 0;
    const spot = shade ? smooth(.7, -.7, Math.hypot(gx, gy) - dot * .56 * Math.sqrt(shade)) : 0;
    t = t.map((u, n) => u * (1 - spot * .42) + (n === 2 ? .05 : 0) * spot);
    const sky = o.sky ? o.sky(px, py, G[i] * 255, photo[j], photo[j + 2]) : 0;
    if (sky > 0) {
      const [top, bottom] = o.skyColours, r = dot * .62 * Math.sqrt(Math.max(0, py / o.skyEnd - .1)), c = smooth(.8, -.8, Math.hypot(gx, gy) - r);
      t = t.map((u, n) => mix(u, mix(top[n], bottom[n], c), sky));
    }
    const edge = sky > 0 ? 0 : Math.max(smooth(.012, .03, thick[i] - thin[i]), l < steps[0] * .7 ? 1 : 0);
    for (let n = 0; n < 3; n++) I.data[j + n] = mix(Math.max(0, Math.min(1, t[n])) * 255, ink[n], edge);
  }
  pen.filter = "none";
  pen.putImageData(I, 0, 0);
  return canvas;
}
