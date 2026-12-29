// The six cups that stand for the people. Each has its own shape and its own name, so nobody needs to tell colours apart.
import { box, shape, oval, stroke, cord } from "../truyen-tranh/truyen-tranh.js";

export const COLOURS = [["#d8102b", "#fff"], ["#ffd21a", "#1a0e2c"], ["#1f6fe0", "#fff"], ["#ff8ab5", "#1a0e2c"], ["#1f7343", "#fff"], ["#8a3fd1", "#fff"]];
const shine = d => stroke(d, 5, "#ffffffb0");
const SHAPES = [
  // a mug with a handle
  c => `<path d="M60 48h10q14 0 14 15t-14 15H58" fill="none" stroke="#1a0e2c" stroke-width="15"/><path d="M60 48h10q14 0 14 15t-14 15H58" fill="none" stroke="${c}" stroke-width="7"/>` + box(16, 34, 48, 58, c, 7) + shine("M27 46V74"),
  // a tall glass with a straw
  c => cord("M54 30 64 5", "#fff", 5) + shape("M20 26H72L65 94H27Z", c) + shine("M32 38 36 78"),
  // a cup to take away, with a round lid
  c => shape("M22 36Q46 2 70 36Z", "#fff") + shape("M20 40H72L64 94H28Z", c) + box(15, 33, 62, 10, "#fff", 4) + shine("M33 54 36 80"),
  // a wide cup on a saucer
  c => oval(46, 88, 40, 8, "#fff") + `<path d="M68 52q18-2 16 12t-24 10" fill="none" stroke="#1a0e2c" stroke-width="13"/><path d="M68 52q18-2 16 12t-24 10" fill="none" stroke="${c}" stroke-width="5"/>` + shape("M12 44H72Q70 84 42 84T12 44Z", c) + shine("M25 54Q27 66 34 72"),
  // a short glass with ice
  c => shape("M16 44H76L69 94H23Z", c) + box(24, 32, 18, 18, "#fff", 4) + box(48, 28, 18, 18, "#fff", 4) + shine("M29 58 32 80"),
  // a tall cup with a paper band
  c => shape("M18 16H74L66 94H26Z", c) + shape("M21.5 44H70.5L67.5 70H24.5Z", "#fff") + box(13, 9, 66, 10, c, 4)
];
/** One cup as an SVG text. It is only a picture: its name always stands beside it. */
export const cup = who => `<svg class="cup" viewBox="0 0 92 100" aria-hidden="true">${SHAPES[who](COLOURS[who][0])}</svg>`;
