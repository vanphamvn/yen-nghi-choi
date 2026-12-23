// Paper-cut pictures of the counter, in the café's colours. Decoration only: the words say the same thing.
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", S = "#47525a", C = "#efe3c8", P = "#fffdf6", Y = "#f0c14b", U = "#8fb3d4", D = "#3f6f9a";
const box = (x, y, w, h, fill, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cut = inner => `<g class="cut">${inner}</g>`;
const small = inner => `<svg viewBox="0 0 60 48" aria-hidden="true">${cut(inner)}</svg>`;
const cube = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})">${box(-9, -9, 18, 18, "#d9ebf5", 4)}${box(-5, -5, 7, 4, "#fff", 2)}</g>`;
const slice = (x, y, r) => dot(x, y, r, "#e08a2c") + dot(x, y, r * .8, "#f7d58a") + line(`M${x - r * .6} ${y}H${x + r * .6}M${x} ${y - r * .6}V${y + r * .6}`, "#e08a2c", 1.6);

export const THINGS = {
  sua: small(box(14, 8, 32, 36, P, 4) + box(14, 16, 32, 20, D, 0) + dot(30, 26, 7, P) + oval(30, 9, 16, 4, "#c9c3b2") + shape("M22 9Q24 20 27 9Z", C)),
  phin: small(box(20, 4, 20, 5, S, 2) + shape("M15 11H45L42 34H18Z", "#aab4b8") + box(9, 34, 42, 5, S, 2) + line("M23 16 25 29", "#e4eaec", 3) + shape("M30 40Q26 46 30 47 34 46 30 40Z", W)),
  nuoc: small(shape("M16 18H42L46 44H12Z", R) + line("M20 18Q29 2 38 18", K, 4) + shape("M43 24 56 16 57 21 45 34Z", R) + dot(29, 16, 3, K) + line("M52 12Q49 8 52 4", "#8a949a", 2.5)),
  da: small(cube(20, 30, -12) + cube(40, 32, 14) + cube(31, 14, 6)),
  tra: small(line("M30 18Q34 4 48 8", S, 2) + box(44, 4, 12, 11, G, 1) + shape("M20 20 30 13 40 20V44H20Z", C) + box(24, 27, 12, 13, O, 1)),
  duong: small(shape("M10 26H50Q48 44 30 44 12 44 10 26Z", U) + shape("M13 26Q22 8 30 12 40 8 47 26Z", P) + line("M22 21H23M31 17H32M38 22H39", "#c9c3b2", 2.5)),
  tac: small(dot(21, 27, 14, "#e08a2c") + shape("M21 14Q26 4 36 8 30 16 21 14Z", G) + slice(43, 33, 11)),
  cacao: small(shape("M12 16H48L44 44H16Z", B) + oval(30, 16, 18, 6, "#5b341d") + oval(30, 14, 12, 4, "#7a4a2b") + line("M40 14 52 4", "#aab4b8", 4))
};

// The glass as it is right now: every layer comes from what has been put in.
const LIQUID = { phin: "#3b2114", tra: "#c9812f", cacao: "#6b3d22" };
const READY = { suada: "#a56a3c", tratac: "#d9932f", cacao: "#8a5432" };
const INNER = "M34 34H86L79 116H41Z";
let clip = 0; // the end screen shows several glasses at once, and each needs its own clip path
export function glass(cup, done = "") {
  const has = item => cup.includes(item);
  const wet = has("nuoc");
  const base = ["phin", "tra", "cacao"].find(has);
  const top = has("da") || done ? 44 : 62;
  const id = "ly" + clip++;
  const layers = [
    wet ? box(30, top, 60, 80, done ? READY[done] : LIQUID[base] || "#cfe0e8", 0) : "",
    has("cacao") && !wet ? oval(60, 116, 22, 13, "#5b341d") : "",
    has("duong") && !wet ? oval(62, 116, 17, 9, P) : "",
    has("sua") && !done ? box(30, 101, 60, 20, "#f3e2b8", 0) : "",
    has("da") ? cube(50, 56, -10) + cube(70, 60, 16) + cube(58, 78, 30) : ""
  ].join("");
  const phin = has("phin") && !done ? box(26, 27, 68, 5, S, 2) + shape("M38 4H82L78 27H42Z", "#aab4b8") + box(46, -2, 28, 6, S, 2) + line("M47 9 49 21", "#e4eaec", 3) + (wet ? line("M60 34V60", LIQUID.phin, 3) : "") : "";
  const bag = has("tra") && !done ? line("M62 60Q66 30 92 24", S, 2) + box(88, 16, 14, 12, G, 1) + box(52, 84, 18, 22, C, 1) + box(55, 88, 12, 13, O, 1) : "";
  return `<svg viewBox="0 -8 120 138" aria-hidden="true"><defs><clipPath id="${id}"><path d="${INNER}"/></clipPath></defs>${oval(60, 122, 40, 6, "rgba(40,18,6,.3)")}${shape("M30 30H90L82 121H38Z", "#ffffffb0")}<g clip-path="url(#${id})">${layers}</g>${bag}${has("tac") ? slice(86, 34, 12) + slice(52, 50, 9) : ""}${line("M30 30H90L82 121H38Z", "#8fa3ad", 3)}${line("M40 44 45 100", "#ffffffcc", 4)}${phin}${done ? line("M68 60 78 4", R, 5) : ""}${wet && !has("da") && !done && !phin ? line("M48 24Q43 16 48 8M66 24Q61 16 66 8", "#8a949a", 3) : ""}</svg>`;
}
export const water = `<svg viewBox="0 -8 120 138" aria-hidden="true">${oval(60, 122, 40, 6, "rgba(40,18,6,.3)")}${shape("M30 30H90L82 121H38Z", "#ffffffb0")}${shape("M33 50H87L81 118H39Z", "#bcd9e8")}${line("M30 30H90L82 121H38Z", "#8fa3ad", 3)}</svg>`;

// The machine: a big coffee machine with two lamps. Off: the lamps are dark.
export const machine = on => `<svg viewBox="0 0 120 120" aria-hidden="true">${cut(box(12, 12, 96, 28, B, 6) + box(18, 40, 18, 62, "#561820", 0) + box(84, 40, 18, 62, "#561820", 0) + box(36, 40, 48, 62, "#2b2020", 0) + box(8, 102, 104, 12, K, 3))}${dot(40, 26, 8, on ? Y : S)}${dot(80, 26, 8, on ? Y : S)}${on ? dot(42, 26, 3, K) + dot(78, 26, 3, K) + line("M54 31Q60 35 66 31", C, 3) : line("M35 26H45M75 26H85", "#75828a", 3)}${box(52, 40, 16, 9, "#aab4b8", 2)}${box(44, 92, 32, 5, "#75828a", 1)}${box(24, 4, 20, 9, P, 2)}${box(50, 4, 20, 9, P, 2)}</svg>`;

export const candle = `<svg viewBox="0 0 160 100" aria-hidden="true">${dot(80, 34, 34, "#f0c14b22")}${dot(80, 34, 22, "#f0c14b44")}${shape("M80 8Q96 28 88 40 80 48 72 40 66 28 80 8Z", Y)}${shape("M80 24Q87 34 83 40 80 43 77 40 74 34 80 24Z", R)}${line("M80 42V50", K, 3)}${box(68, 49, 24, 38, P, 3)}${shape("M68 52Q72 66 76 52Z", "#d9cfb6")}${oval(80, 88, 30, 6, O)}</svg>`;
