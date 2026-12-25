// Yên's yard at noon, seen from straight above: round tables, green chairs, and things on the table.
// One sun for every picture: a shadow falls down and to the right, and has a hard edge. Guide: docs/nha-co-con/BUILD-GUIDE.md
// Pictures are decoration only. The words on the page say the same thing.
export const circle = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
export const ring = (r, stroke, width) => `<circle r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
export const shape = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
export const stroke = (d, colour, width, more = "") => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const put = (x, y, turn, size, drawing) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${drawing}</g>`;

// The shadow is the same drawing in one dark colour, moved a little. No CSS filter: Safari ignores those inside a drawing.
const dark = drawing => drawing.replace(/<text.*?<\/text>/g, "").replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#0c1622"');
export const lift = (drawing, x = 5, y = 7, strength = .3) => `<g transform="translate(${x} ${y})" opacity="${strength}">${dark(drawing)}</g>${drawing}`;

// a green chair with a woven seat and a bent back, 100 wide; size 1 is the parent's, about .6 the child's
export function chair(x, y, turn, size) {
  const seat = stroke("M-40 26C-44 -30 -30 -44 0 -44C30 -44 44 -30 40 26", "#15352b", 9) + '<rect x="-36" y="-34" width="72" height="66" rx="12" fill="#1f5a48"/>' + [0, 1, 2, 3, 4, 5, 6].map(i => stroke(`M-31 ${i * 8.5 - 26}H31`, "#2d7560", 3.4)).join("");
  return `<g opacity=".34">${put(x + 7 * size, y + 10 * size, turn, size, dark(seat))}</g>${put(x, y, turn, size, seat)}`;
}
// a round table of wooden boards
export function table(x, y, r) {
  const inner = r - 3, half = h => +Math.sqrt(inner ** 2 - h ** 2).toFixed(1);
  const boards = Array.from({ length: 9 }, (_, i) => { const top = -inner + i * inner * 4 / 17, low = Math.min(inner, top + inner * 2 / 17), arc = `A${inner} ${inner} 0 0`; return shape(`M${x - half(top)} ${(y + top).toFixed(1)}${arc} 0 ${x - half(low)} ${(y + low).toFixed(1)}H${x + half(low)}${arc} 0 ${x + half(top)} ${(y + top).toFixed(1)}Z`, "#a86f49", 'opacity=".32"'); }).join("");
  return `<circle cx="${x + r * .09}" cy="${y + r * .13}" r="${r}" fill="#0c1622" opacity=".38"/>${circle(x, y, r, "#b98058")}${boards}<circle cx="${x}" cy="${y}" r="${r - 2}" fill="none" stroke="#8a5837" stroke-width="4"/>`;
}
// The place where a tool is played: the parent's chair above, the child's below.
export const YARD = `<svg viewBox="0 -34 400 448">${chair(200, 40, 0, 1.45)}${chair(200, 362, 180, .9)}${table(200, 200, 166)}</svg>`;

// The same yard, but close by: the table runs out of the picture. For things that need more room than a round table has.
export const NEAR = `<svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice">${chair(200, -14, 0, 1.45)}${chair(200, 452, 180, .9)}${table(200, 220, 236)}</svg>`;
// one thing with its shadow, as a small picture of its own; the thing is about 100 wide around 0 0
export const thing = (drawing, x, y) => `<svg viewBox="-54 -54 118 118" aria-hidden="true">${lift(drawing, x, y)}</svg>`;

export const plate = (r, fill = "#f4f6f5", edge = "#2f5f96") => circle(0, 0, r, fill) + ring(r - 1.5, edge, 3) + ring(r * .68, "#cdd6da", 2.5);
// Money is a round token with the amount, never a banknote: the rules on images of Vietnamese money also cover its layout (DESIGN.md).
export const coin = (words, r = 34) => `${circle(0, 0, r, "#e2b33f")}${ring(r * .84, "#8a6212", 2)}<text y="${r * .17}" font-size="${r * .46}" font-weight="700" text-anchor="middle" fill="#3a2806">${words}</text>`;

// drinks from above; the rim of a glass is 40 from the middle
const straw = stroke("M4 -2L40 -34", "#c23a48", 7) + stroke("M8 -6L38 -32", "#ef8a90", 1.8);
const ice = (x, y, turn) => `<rect x="-9" y="-9" width="18" height="18" rx="4" fill="#fff" opacity=".62" transform="translate(${x} ${y}) rotate(${turn})"/>`;
const shine = stroke("M-33 -14A36 36 0 0 1 -12 -34", "#fff", 4);
export const DRINKS = {
  cam: circle(0, 0, 40, "#e9f1f3") + circle(0, 0, 35, "#f0901c") + circle(-6, -6, 25, "#f8a93c") + ice(-14, 9, 20) + ice(12, 14, 50) + straw + shine,
  dua: circle(0, 0, 47, "#5f9a43") + shape("M-47 0C-40 -20 -30 -34 -12 -45L-6 -30C-20 -24 -28 -14 -31 2Z", "#7db95b") + circle(0, 0, 31, "#fbf7ea") + circle(0, 0, 23, "#dbe6cb") + stroke("M-15 -8A17 17 0 0 1 2 -17", "#fff", 4) + straw,
  sua: shape("M34 -12h18q10 0 10 12t-10 12H34v-8h16q4 0 4-4t-4-4H34z", "#f4f6f5") + circle(0, 0, 40, "#f4f6f5") + ring(38.5, "#2f5f96", 3) + circle(0, 0, 31, "#fffaf0") + shape("M-31 0A31 31 0 0 1 31 0A36 36 0 0 0 -31 0Z", "#e4ddcd"),
  loc: circle(0, 0, 40, "#e9f1f3") + circle(0, 0, 35, "#8fcbe2") + circle(-6, -6, 25, "#b5e0ef") + ice(-13, 4, 12) + ice(12, -4, 40) + ice(2, 18, 65) + shine
};
