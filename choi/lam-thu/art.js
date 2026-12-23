// Paper-cut pictures of the four jobs, in the café's colours. Decoration only: the words say the same thing.
import { face } from "/choi/tin-hay-xao/art.js";
import { FULL, LEVEL, tilt } from "/choi/lam-thu/rules.js";
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", P = "#fffdf6", Y = "#f0c14b", D = "#3f6f9a", TEA = "#c98b32", GLASS = "#dbe6ea";
const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cut = inner => `<g class="cut">${inner}</g>`;
const at = (x, y, inner, turn = 0, scale = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${inner}</g>`;
const head = (name, x, y, size) => face(name).replace("<svg ", `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" `);
const guest = (name, x, y, shirt, size = 84) => cut(shape(`M${x - 34} 190V${y + 58}q0-26 34-26t34 26V190z`, shirt) + head(name, x, y, size));
const picture = (wall, ...parts) => `<svg viewBox="0 0 320 180">${box(0, 0, 320, 180, wall)}${parts.join("")}</svg>`;
const counter = box(0, 150, 320, 30, O) + box(0, 150, 320, 5, "#d08a52");
const drops = list => list.map(([x, y]) => shape(`M${x} ${y}q-7 10 0 13 7-3 0-13z`, TEA)).join("");

// a tall iced-tea glass; splashes sets the level
function tea(splashes, inside = "", id = "glass") {
  const top = 144 - Math.min(splashes, FULL) * 7.4;
  return `<clipPath id="${id}"><path d="M164 64h92l-10 84h-72z"/></clipPath>` + shape("M160 60h100l-11 90h-78z", GLASS)
    + inside + `<g clip-path="url(#${id})">${splashes ? box(158, top, 104, 100, TEA) + box(158, top, 104, 4, "#e3b27c") : ""}</g>` + line("M160 60 171 150H249L260 60", P, 5);
}
const pot = pouring => at(262, pouring ? 34 : 30, shape("M-34-16h52q12 0 12 14v14q0 14-14 14h-46q-14 0-14-14V-4q0-12 10-12z", B) + shape("M-44-4-64-18-58-24-40-14z", B) + line("M30-10q18 0 14 16t-16 12", B, 6) + box(-18, -24, 26, 9, "#97303b", 4), pouring ? -16 : 0);
const stream = splashes => box(200, 28, 6, 116 - Math.min(splashes, FULL) * 7.4, TEA, 3);

export const PICTURES = {
  tea({ splashes, pouring, done, second }) {
    const who = second ? "toad" : "duck";
    if (done && !second) {
      const over = splashes > FULL;
      const y = 116 - Math.min(splashes, FULL) * 7.4;
      const swims = over ? cut(head("duck", 70, 126, 56) + head("duck", 124, 134, 40) + head("duck", 286, 130, 48)) + shape("M0 146q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v34H0z", TEA) : "";
      return picture("#e9cda6", counter, tea(splashes, cut(head("duck", 210, Math.max(y, 50), 88))), swims, over ? "" : drops([[146, 60], [272, 74], [138, 96]]));
    }
    return picture("#e9cda6", counter, guest(who, 78, 78, second ? R : D), tea(splashes), pouring ? stream(splashes) : "", pot(pouring), done && splashes > FULL ? shape("M130 150q80-14 160 0v8H130z", TEA) : "");
  },

  board({ strokes, done, second }) {
    const drawn = lines(strokes, P, 5);
    if (!done) return picture("#cfd6ac", box(8, 6, 304, 168, W, 6), box(17, 15, 286, 150, "#26302c", 2), strokes.length ? "" : `<g opacity=".5">${line("M126 128q34-34 68 0", P, 3).replace("/>", ' stroke-dasharray="2 9"/>')}</g>`, drawn, box(238, 160, 26, 7, P, 2), box(268, 160, 18, 7, Y, 2));
    if (second) return picture("#cfd6ac", guest("cat", 70, 84, G, 92), cut(box(140, 14, 166, 106, Y, 3) + box(149, 23, 148, 88, "#26302c")), at(151, 26, drawn, 0, .47), counter);
    const xs = strokes.flat().map(([x]) => x), ys = strokes.flat().map(([, y]) => y);
    // the kitchen makes exactly what was on the board
    return picture("#cfd6ac", counter, guest("rabbit", 64, 88, R, 92), cut(`<ellipse cx="216" cy="146" rx="92" ry="12" fill="${P}"/><ellipse cx="216" cy="144" rx="72" ry="7" fill="#e4d9bf"/>`), at(216 - (Math.min(...xs) + Math.max(...xs)) * .28, 143 - Math.max(...ys) * .6, lines(strokes, W, 13) + lines(strokes, TEA, 8), 0, .56), line("M292 118q-8-9 0-17t0-13M306 124q-8-9 0-17t0-13", P, 4));
  },

  table({ lift, done, second }) {
    const level = second ? LEVEL.second : LEVEL.first;
    const turn = tilt(lift, level);
    const ok = Math.abs(lift - level) <= 1;
    // the glass slides to the low side
    const slide = Math.max(-92, Math.min(92, turn * 11));
    const legs = line(`M112 86 98 160M208 86 222 ${160 - turn * 1.4}`, W, 9);
    const glass = at(slide * .7, 0, shape("M-13-34h26l-4 34H-9z", GLASS) + shape("M-11-22h22l-3 22H-8z", TEA));
    const top = at(160, 84, box(-86, -4, 172, 10, "#b96c39", 3) + box(-86, -4, 172, 3, "#d99a5e") + (done && !ok && !second ? "" : at(0, -4, glass)), turn);
    const floor = box(0, 160, 320, 20, "#6b777d") + box(0, 160, 320, 3, "#4d585d");
    const shake = second && !done ? line("M58 66q-8 8 0 16M46 62q-10 12 0 24M262 66q8 8 0 16M274 62q10 12 0 24", R, 4) : "";
    const wedge = shape(`M206 ${160 - turn * 1.4}h34v${Math.max(2, turn * 1.4 + 1)}h-34z`, Y);
    if (done && second) return picture("#c2d5e3", floor, cut(head("rabbit", 160, 40, 78)), cut(line("M150 98 128 130 134 156M170 98 196 128 188 150", "#cdbfae", 13) + shape("M118 152h26v9h-26zM180 146h27v9h-27z", R)), line("M212 134q9 7 0 14M221 130q12 11 0 22M112 138q-9 7 0 14", R, 4), line("M112 86 98 160M208 86 222 160", W, 9), at(160, 84, box(-86, -4, 172, 10, "#b96c39", 3) + box(-86, -4, 172, 3, "#d99a5e") + at(46, -4, glass)));
    if (done && ok) return picture("#c2d5e3", floor, legs, top, cut(shape("M196 162q0-26 28-26t28 26z", G) + line("M208 152q16-14 32 0", L, 4) + head("turtle", 262, 146, 38)), `<text x="284" y="124" font-size="18" font-weight="700" fill="${W}">z</text>`);
    const drinker = done ? cut(head("turtle", 288, 112, 58)) + at(256, 124, shape("M-13-34h26l-4 34H-9z", GLASS), -70) : guest("turtle", 34, 92, G, 62);
    return picture("#c2d5e3", floor, second ? guest("rabbit", 288, 84, R, 66) : drinker, legs, wedge, top, shake);
  },

  calm({ anger, done, second, bitten, fast }) {
    if (second) {
      const cat = head("cat", 150, 74, 104);
      const sofa = box(44, 104, 214, 52, B, 14) + box(30, 92, 34, 66, "#7c2932", 12) + box(238, 92, 34, 66, "#7c2932", 12);
      const tail = fast ? line("M214 128q46 4 36-54", O, 13) : line("M206 128q50 10 60-6", O, 13);
      const hand = bitten ? at(196, 92, palm, -30) : done ? "" : at(162, 34, palm, 10);
      return picture("#eac3b4", counter, cut(sofa + `<ellipse cx="156" cy="122" rx="66" ry="28" fill="${O}"/>` + tail + cat), hand,
        bitten ? shape("M226 40l8 18 20-6-12 16 16 12-20 2-2 20-12-16-18 8 8-18-16-12 20-2z", Y) : anger < 3 && !done ? hearts(3 - anger) : done ? `<text x="222" y="56" font-size="28" font-weight="700" fill="${B}">z</text><text x="248" y="36" font-size="20" font-weight="700" fill="${B}">z</text>` : "");
    }
    const size = 78 + anger * 9;
    const puffs = Array.from({ length: anger }, (_, i) => `<circle cx="${94 + i % 2 * 132 + i * 3}" cy="${72 - i * 11}" r="${8 + i}" fill="${P}"/>`).join("");
    return picture(anger > 3 ? "#e0a08e" : anger > 0 ? "#eac3b4" : "#cfd6ac", box(110, 84, 100, 76, W, 6), puffs, cut(shape(`M${160 - size * .5} 152q-6-${size * .5} ${size * .5}-${size * .5}t${size * .5} ${size * .5}z`, anger > 3 ? R : O) + head("hen", 160, 112 - size * .32, size * .95)), counter,
      done ? cut(`<ellipse cx="238" cy="136" rx="14" ry="18" fill="${P}"/>`) : at(268, 104, fan, fast ? -24 : 8));
  }
};
const lines = (strokes, colour, width) => strokes.map(points => line("M" + points.map(([x, y]) => `${x} ${y}`).join("L") + (points.length < 2 ? "h.1" : ""), colour, width)).join("");
const fan = cut(line("M0 14V52", W, 8) + shape("M-32 6a32 32 0 1 1 64 0q-32 26-64 0z", L) + line("M0 14V-20M0 14-20-10M0 14 20-10", G, 3));
const palm = cut(shape("M-20 10q-8-16 0-24 6-5 10 2l4-10q7-7 11 1l5-4q8-2 7 8l5 0q6 4 1 12-4 18-20 20-16 2-23-5z", "#e0ac7c") + box(-14, -46, 26, 30, D, 4));
const hearts = count => [[70, 60], [238, 50], [272, 26]].slice(0, count).map(([x, y]) => shape(`M${x} ${y + 14}q-22-14-11-23 7-4 11 4 4-8 11-4 11 9-11 23z`, R)).join("");
const small = inner => `<svg viewBox="0 0 160 100">${inner}</svg>`;

// small pictures for choosing a job
export const ICONS = {
  tea: small(at(-66, -12, tea(7, "", "small-glass"), 0, .7)),
  board: small(cut(box(34, 10, 92, 76, W, 5) + box(41, 17, 78, 62, "#26302c")) + line("M66 38 71 66H89L94 38zM68 50h24M80 38 90 24", P, 3.5)),
  table: small(at(80, 42, box(-52, -4, 104, 9, "#8d4d24", 3) + at(26, -4, shape("M-9-24H9L6 0H-6z", GLASS)), 9) + line("M52 42 46 86M108 50 112 80", W, 7) + box(102, 80, 22, 8, Y)),
  calm: small(cut(head("hen", 66, 54, 78)) + at(124, 44, fan, 12, .8))
};
export const cover = `<svg viewBox="0 0 320 180">${box(0, 0, 320, 180, "#e9cda6")}${cut(line("M126 8q34 42 68 0", B, 6) + shape("M122 34h76l8 38q22 4 22 22v78H92V94q0-18 22-22z", B) + line("M92 98 58 118M228 98 262 118", B, 6))}${shape("M124 108h72v34q0 12-12 12h-48q-12 0-12-12z", "#97303b")}${at(150, 104, box(-4, -34, 7, 40, Y, 2) + shape("M-4-34h7l-3.500-9z", K))}${at(174, 106, line("M0 0V-34", P, 5) + `<ellipse cy="-36" rx="8" ry="11" fill="${P}"/>`, 10)}${cut(head("duck", 48, 66, 58) + head("hen", 272, 66, 58))}</svg>`;
