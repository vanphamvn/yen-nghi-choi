// The comic kit for Góc chơi: ink drawings, painted scenes and a picture that can pull back.
// How to use it, with examples: docs/teen-corner/TRUYEN-TRANH.md. The look of the page itself is in truyen-tranh.css.
// Nothing runs on import, so tests can load this file (and a game's drawings) without a browser.
export const INK = "#1a0e2c", YELLOW = "#ffd21a", PLAQUE = "#7a1520", CHAIR = "#1f6b45", CAPTION = "#ffec8a", SHOUT = "#d8102b", WOOD = "#d98a45";
const PICTURES = "/choi/truyen-tranh/tranh/";

/** From a to b: t is 0..1. */
export const mix = (a, b, t) => a + (b - a) * t;

// ── ink shapes: each gives back a piece of SVG as text
const edge = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
export const box = (x, y, w, h, fill, round = 0) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${round}" fill="${fill}" ${edge}/>`;
export const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${fill}" ${edge}/>`;
export const oval = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${Math.max(0, rx)}" ry="${Math.max(0, ry)}" fill="${fill}" ${edge}/>`;
export const shape = (d, fill) => `<path d="${d}" fill="${fill}" ${edge}/>`;
/** A coloured line with an ink edge: a straw, a rope, a string of lights. */
export const cord = (d, colour, width = 6) => [[INK, width + 7], [colour, width]].map(([stroke, w]) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
/** A plain ink line: a fold, a wave, a crack. */
export const stroke = (d, width = 4, colour = INK) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Moves, turns or scales a drawing. */
export const put = (x, y, inner, scale = 1, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${inner}</g>`;

/** Words painted on a thing in the picture, such as a sign. They grow and shrink with it. */
export const sign = (words, x, y, size, fill = INK) => `<text class="sign" x="${x}" y="${y}" font-size="${size}" fill="${fill}">${words}</text>`;
/** Words about the picture. createPanel() puts them in a caption box and keeps them inside the panel. */
export const label = (words, x, y, loud = false) => `<text class="label${loud ? " loud" : ""}" x="${x}" y="${y}">${words}</text>`;
/** A part of the picture that may only be there at the end of the move. Before that it is not in the page at all, so nothing gives it away. */
export const later = (t, inner) => t > .7 ? `<g opacity="${Math.min(1, (t - .7) / .3)}">${inner}</g>` : "";

// ── things that more than one game needs
/** A glass of iced tea. Its rim is exactly at `top` and its foot at `foot`, so it can stand for a number. */
export function glass(x, top, width, foot, drink, slice) {
  const c = x + width / 2, b = width * .39, h = foot - top;
  const ice = [[-.27, 20, -12], [.1, 26, 9], [-.08, 54, 20]].map(([dx, dy, turn]) => `<rect x="${c + dx * width - width * .12}" y="${top + dy - width * .1}" width="${width * .25}" height="${width * .22}" rx="4" fill="#fff" opacity=".6" stroke="${INK}" stroke-width="2.5" transform="rotate(${turn} ${c + dx * width} ${top + dy})"/>`).join("");
  return cord(`M${c + width * .12} ${top + 6}L${c + width * .3} ${top - 40}`, "#2f9e5f")
    + shape(`M${x} ${top}H${x + width}L${c + b} ${foot}H${c - b}z`, drink) + (h > 90 ? ice : "")
    + stroke(`M${x + width * .13} ${top + 14}L${c - b + width * .1} ${Math.max(top + 14, foot - 14)}`, 5, "#ffffffcc")
    + dot(x + 4, top + 3, width * .2, slice) + `<circle cx="${x + 4}" cy="${top + 3}" r="${width * .12}" fill="${drink}" stroke="#fff" stroke-width="2.5"/>`;
}
/** A round wooden table top seen from the side. (x, y) is the middle of its surface. */
export const tableTop = (x, y, rx) => oval(x, y + 6, rx, 17, "#8a4a1f") + oval(x, y, rx, 15, WOOD);
/** A lit bulb with a number or a word in it. */
export const lamp = (x, y, words = "") => `<circle cx="${x}" cy="${y}" r="38" fill="${YELLOW}" opacity=".22"/><circle cx="${x}" cy="${y}" r="30" fill="${YELLOW}" opacity=".35"/><rect x="${x - 9}" y="${y - 31}" width="18" height="15" rx="3" fill="${INK}"/>${dot(x, y, 20, "#ffe56b")}${sign(words, x, y + 7, 21)}`;
/** Someone outside the picture says something. `inner` is drawn around 0,0. */
export const speech = (x, y, r, fill, inner = "") => put(x, y, shape(`M${-r * .1} ${r * .7}L${-r * .75} ${r * 1.45}L${r * .5} ${r * .6}`, fill) + oval(0, 0, r, r * .8, fill) + `<ellipse rx="${Math.max(0, r - 3)}" ry="${Math.max(0, r * .8 - 3)}" fill="${fill}"/>` + inner);
/** A shout: a star with sharp points. */
export const burst = (x, y, r, fill, points = 13) => shape("M" + Array.from({ length: points * 2 }, (_, at) => { const a = at / points * Math.PI, far = r * (at % 2 ? .68 : at % 4 ? 1 : .88); return `${(x + Math.sin(a) * far * 1.12).toFixed(1)} ${(y - Math.cos(a) * far).toFixed(1)}`; }).join("L") + "Z", fill);
/** Money: a round token with the amount, never a banknote. */
export const coin = (x, y, r, words, fill = YELLOW) => dot(x, y, r, fill) + `<circle cx="${x}" cy="${y}" r="${r * .8}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="3 5"/>` + sign(words, x, y + r * .22, r * .62);

// ── painted scenes
const address = name => PICTURES + name + ".webp";
/** Loads a picture before it is needed, for example the one of the next question. */
export const preload = name => { new Image().src = address(name); };
/** Puts a painted picture of Yên behind something. `at` is the point that stays in view, `tint` a colour over it. */
export function setScene(node, name, { at = "50% 50%", tint = "transparent" } = {}) {
  node.style.setProperty("--nen", `url(${address(name)})`);
  node.style.setProperty("--nen-at", at);
  node.style.setProperty("--nen-phu", tint);
}

// ── a picture that pulls back (or moves in)
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The window a drawing is seen through, as {X, Y, k, t, W, H, place}. See createPanel(). */
export function windowAt({ near, far = near, fit = false, up = false }, t, W, H) {
  const [x0, x1, y0, y1] = near.map((edge, at) => mix(edge, far[at], t));
  if (!fit) return { t, W, H, k: 1, X: x => (x - x0) / (x1 - x0) * W, Y: y => up ? (y1 - y) / (y1 - y0) * H : (y - y0) / (y1 - y0) * H };
  const k = Math.min(W / (x1 - x0), H / (y1 - y0)), left = (W - (x1 - x0) * k) / 2 - x0 * k, top = H - y1 * k; // stands on the floor of the panel
  return { t, W, H, k, X: x => left + x * k, Y: y => top + y * k, place: inner => `<g transform="translate(${left.toFixed(2)} ${top.toFixed(2)}) scale(${k.toFixed(4)})">${inner}</g>` };
}

/** Draws one picture as SVG text. Without a browser too, for tests and small covers. */
export function drawPicture(picture, t, W, H) {
  const view = windowAt(picture, t, W, H);
  let svg = picture.draw(view);
  if (picture.cut && t > .15) { // the dashed box marks the piece that was shown at first
    const [x0, x1, y0, y1] = picture.cut, left = view.X(x0), right = view.X(x1), top = Math.min(view.Y(y0), view.Y(y1)), bottom = Math.max(view.Y(y0), view.Y(y1));
    const frame = (colour, width, dash = "") => `<rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" fill="none" stroke="${colour}" stroke-width="${width}"${dash}/>`;
    svg += `<g opacity="${Math.min(1, (t - .15) * 3)}">${frame("#fff", 8)}${frame(SHOUT, 4, ' stroke-dasharray="10 7"')}</g>` + later(t, label(picture.cutWords || "Chỉ cho coi khúc này.", (left + right) / 2, top - 13, true));
  }
  return svg;
}

/**
 * One <svg class="tt-view">, redrawn at any size. A picture is:
 *   { near: [x0, x1, y0, y1],   what is seen at first
 *     far:  [x0, x1, y0, y1],   what is seen after open(); leave it out when only the drawing changes
 *     up:   true                when y counts upwards, as in a chart
 *     fit:  true                when nothing may be stretched; then draw() also gets place(svg), which scales a drawing
 *     cut:  [x0, x1, y0, y1],   a dashed box around the piece that was shown first
 *     spill: true               when the drawing may run on under the bubble; not if something beside the window is still a secret
 *     draw({ X, Y, k, t, W, H, place }) => svg }
 * `scene` is an optional .tt-scene behind it, which moves a little as well.
 */
export function createPanel(svg, scene) {
  let picture = null, t = 0, frame = 0;

  function paint() {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!picture || !W || !H) return;
    if (scene) scene.style.setProperty("--nen-to", mix(...(picture.zoom || [1.4, 1]), t));
    svg.style.overflow = picture.spill ? "visible" : "";
    svg.innerHTML = drawPicture(picture, t, W, H);
    for (const words of svg.querySelectorAll(".label")) {
      let size = words.getBBox();
      const push = Math.max(0, 12 - size.x) - Math.max(0, size.x + size.width - W + 12);
      const lift = Math.max(0, 6 - size.y) - Math.max(0, size.y + size.height - H + 6);
      if (push || lift) { words.setAttribute("x", Number(words.getAttribute("x")) + push); words.setAttribute("y", Number(words.getAttribute("y")) + lift); size = words.getBBox(); }
      const paper = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      for (const [name, value] of Object.entries({ x: size.x - 7, y: size.y - 1, width: size.width + 14, height: size.height + 2, class: words.classList.contains("loud") ? "paper loud" : "paper" })) paper.setAttribute(name, value);
      words.before(paper);
    }
  }
  new ResizeObserver(paint).observe(svg);
  document.fonts.addEventListener?.("loadingdone", paint);

  return {
    /** A new picture, as it is seen at first. */
    show(next) { cancelAnimationFrame(frame); picture = next; t = 0; paint(); },
    /** Moves to the whole picture. With reduced motion it is there at once. */
    open(ms = 900) {
      cancelAnimationFrame(frame);
      if (calm()) { t = 1; return paint(); }
      const start = performance.now();
      const step = now => {
        const part = Math.min(1, Math.max(0, now - start) / ms);
        t = part < .5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2;
        paint();
        if (part < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }
  };
}
