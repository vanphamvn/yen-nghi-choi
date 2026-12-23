// Shared by the three playable books: one screen at a time, and no accidental double taps.
import { leafShadows, smallLeaf } from "/choi/hieu-nhau/art.js";

export const element = id => document.getElementById(id);
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export const leaves = (total, done) => Array.from({ length: total }, (_, at) => `<span class="${at < done ? "done" : at === done ? "now" : ""}">${smallLeaf}</span>`).join("");

const HOLD_MS = 350;
let timer = 0;

// A double tap must not also press the button that took the first one's place. Keyboard presses are never blocked.
export function hold() {
  clearTimeout(timer);
  const buttons = [...document.querySelectorAll("section button, section a")];
  buttons.forEach(button => button.setAttribute("aria-disabled", "true"));
  timer = setTimeout(() => buttons.forEach(button => button.removeAttribute("aria-disabled")), HOLD_MS);
}

export function show(id, focus) {
  document.querySelectorAll("main > section").forEach(section => { section.hidden = section.id !== id; });
  hold();
  scrollTo(0, 0);
  element(focus).focus({ preventScroll: true });
}

export function shuffle(list) {
  const copy = [...list];
  for (let at = copy.length - 1; at > 0; at--) {
    const other = Math.floor(Math.random() * (at + 1));
    [copy[at], copy[other]] = [copy[other], copy[at]];
  }
  return copy;
}

element("shade").innerHTML = leafShadows();
element("page").addEventListener("click", event => {
  if (event.detail > 0 && event.target.closest("[aria-disabled=true]")) { event.stopPropagation(); event.preventDefault(); }
}, true);
element("begin").disabled = false;
