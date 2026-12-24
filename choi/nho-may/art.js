// The counter in ink: things for the glass, the glass itself, Yên's coffee machine and a candle.
// Decoration only: the words say the same thing.
import { INK, YELLOW, PLAQUE, CHAIR, SHOUT, WOOD, box, dot, oval, shape, stroke, cord, put } from "../truyen-tranh/truyen-tranh.js";

const STEEL = "#b9c9d6", MILK = "#fff3cf", COFFEE = "#4a2414", LIME = "#ff9d1f", BLUE = "#2f78c4", NAVY = "#34407c";
const plain = (x, y, w, h, fill, round = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}" fill="${fill}"/>`;
const small = inner => `<svg viewBox="-2 -3 64 54" aria-hidden="true">${inner}</svg>`;
const cube = (x, y, turn) => put(x, y, box(-9, -9, 18, 18, "#d6f1ff", 4) + stroke("M-4 -4H1", 3, "#fff"), 1, turn);
const slice = (x, y, r) => dot(x, y, r, LIME) + `<circle cx="${x}" cy="${y}" r="${r * .68}" fill="#ffe08a" stroke="#fff" stroke-width="1.5"/>` + stroke(`M${x - r * .5} ${y}H${x + r * .5}M${x} ${y - r * .5}V${y + r * .5}`, 1.8, LIME);

export const THINGS = {
  sua: small(box(14, 9, 32, 36, "#fff", 3) + plain(16, 19, 28, 17, BLUE) + dot(30, 27, 6, "#fff") + oval(30, 9, 16, 5, STEEL) + shape("M24 8Q27 19 31 8Z", MILK)),
  phin: small(box(21, 2, 18, 7, STEEL, 2) + shape("M14 9H46L42 32H18Z", STEEL) + stroke("M23 14 25 26", 4, "#fff") + box(7, 32, 46, 7, STEEL, 2) + shape("M30 40Q24 48 30 49 36 48 30 40Z", COFFEE)),
  nuoc: small(cord("M19 19Q29 -3 39 19", STEEL, 4) + shape("M43 27 55 15 58 21 45 38Z", SHOUT) + shape("M15 19H43L47 46H11Z", SHOUT) + stroke("M20 25 18 38", 4, "#ffffffb0") + dot(29, 15, 3, YELLOW)),
  da: small(cube(19, 34, -12) + cube(41, 35, 14) + cube(30, 13, 6)),
  tra: small(stroke("M30 14Q34 0 47 6", 3) + box(43, 3, 13, 12, CHAIR) + shape("M18 21 30 12 42 21V46H18Z", "#fff") + box(24, 27, 12, 13, "#e08a2c")),
  duong: small(shape("M13 27Q20 7 30 11 41 7 47 27Z", "#fff") + stroke("M23 21H24M31 17H32M38 22H39", 3) + shape("M8 27H52Q50 46 30 46 10 46 8 27Z", "#8fdcff")),
  tac: small(shape("M20 14Q26 0 37 6 30 16 20 14Z", CHAIR) + dot(20, 28, 14, LIME) + stroke("M11 26Q13 19 19 18", 3.5, "#ffffffb0") + slice(43, 34, 12)),
  cacao: small(cord("M38 15 52 2", STEEL, 4) + shape("M10 17H50L45 46H15Z", PLAQUE) + oval(30, 17, 20, 7, "#5b341d") + stroke("M22 16Q30 12 38 16", 3, "#9a6238"))
};

// The glass as it is right now: every layer comes from what has been put in.
const LIQUID = { phin: "#5a2b17", tra: "#f0a02e", cacao: "#8a4a26" };
const READY = { suada: "#c98243", tratac: "#ffb52e", cacao: "#a5653a" };
const CUP = "M29 30H91L83 121H37Z";
let clip = 0; // the end screen shows several glasses at once, and each needs its own clip path
const filled = (layers, over = "", id = "ly" + clip++) => `<svg viewBox="0 -10 120 140" aria-hidden="true"><defs><clipPath id="${id}"><path d="${CUP}"/></clipPath></defs><ellipse cx="60" cy="122" rx="42" ry="6" fill="${INK}" opacity=".3"/><path d="${CUP}" fill="#f2fbff" opacity=".93"/><g clip-path="url(#${id})">${layers}</g><path d="${CUP}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${stroke("M39 42 44 98", 4, "#ffffffd9")}${over}</svg>`;
const drink = (top, fill) => plain(20, top, 80, 110, fill) + stroke(`M20 ${top}H100`, 3.5);

export function glass(cup, done = "") {
  const has = item => cup.includes(item);
  const wet = has("nuoc");
  const base = ["phin", "tra", "cacao"].find(has);
  const layers = [
    wet ? drink(has("da") || done ? 44 : 62, done ? READY[done] : LIQUID[base] || "#bfe6f7") : "",
    has("cacao") && !wet ? oval(60, 118, 21, 15, "#5b341d") : "",
    has("duong") && !wet ? oval(63, 119, 15, 10, "#fff") : "",
    has("sua") && !done ? plain(20, 102, 80, 24, MILK) + stroke("M20 102H100", 3.5) : "",
    has("da") ? cube(49, 58, -10) + cube(70, 62, 16) + cube(57, 82, 30) : ""
  ].join("");
  const phin = has("phin") && !done ? (wet ? stroke("M60 36V61", 4, COFFEE) : "") + box(47, -7, 26, 9, STEEL, 2) + shape("M37 2H83L78 26H42Z", STEEL) + stroke("M46 8 48 19", 4, "#fff") + box(23, 26, 74, 8, STEEL, 2) : "";
  const bag = has("tra") && !done ? stroke("M61 82Q62 30 93 24", 2.5) + box(89, 14, 16, 14, CHAIR) + shape("M50 88 61 80 72 88V108H50Z", "#fff") + plain(56, 91, 10, 10, "#e08a2c") : "";
  const steam = wet && !has("da") && !done && !phin ? stroke("M48 20Q42 12 48 4T48 -8M69 20Q63 12 69 4T69 -8", 4, "#fff") + stroke("M48 20Q42 12 48 4T48 -8M69 20Q63 12 69 4T69 -8", 1.8) : "";
  return filled(layers, (done ? cord("M69 60 80 0", SHOUT, 5) : "") + bag + (has("tac") ? slice(89, 32, 13) + slice(52, 48, 9) : "") + phin + steam);
}
export const water = () => filled(drink(50, "#bfe6f7"));

// Yên's own machine: a wide dark body, the beans on its left, a green screen. It has no face: it is a thing that talks.
// Off: the screen and the lamp are black, and so is the rest.
export const machine = on => {
  const body = on ? NAVY : "#2a2338", metal = on ? STEEL : "#6b6480";
  return `<svg viewBox="-3 -3 146 112" aria-hidden="true">
    ${shape("M4 16H38L36 52 28 62V78H14V62L6 52Z", on ? "#f2fbff" : "#4a4260")}${shape("M7 36H35L34 51 27 60H15L8 51Z", on ? "#6a3518" : "#211a2e")}${box(1, 9, 40, 9, metal, 2)}
    ${box(52, 6, 18, 12, on ? "#fff" : metal, 2)}${box(72, 6, 18, 12, on ? "#fff" : metal, 2)}${box(92, 6, 18, 12, on ? "#fff" : metal, 2)}
    ${box(42, 18, 96, 34, body, 4)}${box(42, 50, 15, 44, body)}${box(123, 50, 15, 44, body)}${box(57, 50, 66, 44, on ? "#7fd3e8" : "#15102a")}
    ${box(80, 46, 20, 12, metal, 2)}${stroke("M85 60V66M95 60V66", 4)}${box(64, 84, 52, 9, metal, 2)}
    ${box(104, 25, 25, 19, on ? "#6ee36b" : "#0d0818", 2)}${on ? stroke("M109 31H124M109 37H118", 3) : ""}${dot(56, 35, 7, on ? YELLOW : "#0d0818")}${on ? stroke("M70 28H94", 4, "#ffffff55") : ""}
    ${box(-1, 92, 142, 13, on ? WOOD : "#4a3448", 2)}</svg>`;
};

export const candle = `<svg viewBox="0 0 90 120" aria-hidden="true">${shape("M45 4Q66 30 57 45 45 56 33 45 24 30 45 4Z", YELLOW)}<path d="M45 24Q55 36 50 43 45 48 40 43 35 36 45 24Z" fill="${SHOUT}"/>${stroke("M45 46V60", 5)}${box(30, 58, 30, 44, "#fff", 3)}<path d="M34 60Q38 78 43 60Z" fill="${INK}" opacity=".25"/>${oval(45, 104, 32, 9, WOOD)}</svg>`;
