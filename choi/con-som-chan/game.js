import { BAGS, THINGS, STEPS, RESULT, CHEAT, HONEST, IDEA } from "./story.js";
import { pack, tap, tickets, receipt, time, kind, off, compare } from "./rules.js";
import { draw, floor, cover, pen } from "./art.js";
import { element, show } from "/choi/doc-sach/sach.js";

// Everything lives here, in memory only. Time is measured quietly: there is no ticking clock and no limit.
const NAMES = { meo: "Con mèo", sach: "Sách", tap: "Tập", binh: "Bình nước", ao: "Áo mưa", mau: "Hộp màu", goi: "Cái gối", non: "Cái nón", dep: "Đôi dép", cap: "Cái cặp" };
let runs = [];
let state;
let spent;
let mark = 0;
let away = 0;

const buttons = Object.fromEntries(Object.entries(NAMES).map(([thing, name]) => {
  const button = Object.assign(document.createElement("button"), { type: "button", className: "thing " + thing });
  button.setAttribute("aria-label", name);
  button.addEventListener("click", event => touch(thing, event.detail === 0));
  return [thing, button];
}));
element("room").innerHTML = floor;
element("room").append(...["sach", "tap", "meo", "binh", "ao", "goi", "non", "dep", "mau", "cap"].map(thing => buttons[thing]));

const line = words => Object.assign(document.createElement("li"), { innerHTML: words });

function ask(id, last) {
  element(id).replaceChildren(...tickets(last).map(seconds => {
    const button = Object.assign(document.createElement("button"), { type: "button", className: "ticket", textContent: time(seconds) });
    button.addEventListener("click", () => begin(seconds));
    return button;
  }));
}

function first() {
  runs = [];
  element("things").replaceChildren(...BAGS[0].map(item => line(`<span aria-hidden="true">${item === "but" ? pen : draw[item](pack(0))}</span>${THINGS[item]}`)));
  ask("tickets-1", 0);
  show("guess", "guess-title");
}

function begin(guess) {
  runs.push({ guess });
  state = pack(runs.length - 1);
  spent = {};
  paint();
  show("play", "play-title");
  mark = performance.now();
}

// A phone that goes dark, or another tab, does not count.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) away = performance.now();
  else if (away) { mark += performance.now() - away; away = 0; }
});

function paint() {
  for (const [thing, button] of Object.entries(buttons)) {
    const packed = thing in THINGS && !state.left.has(thing);
    button.hidden = packed || thing === "meo" && state.cat !== "tap";
    const picture = draw[thing](state);
    if (button.innerHTML !== picture) button.innerHTML = picture;
    button.classList.toggle("moved", state.looked.has(thing));
  }
  buttons.cap.setAttribute("aria-label", state.cat === "cap" ? "Cái cặp, có mèo trong đó" : state.left.size ? "Cái cặp" : "Kéo khóa cặp");
  buttons.cap.classList.toggle("ready", !state.left.size);
  element("words").textContent = state.words;
  element("need").replaceChildren(...BAGS[state.round].map(item => {
    const entry = line(THINGS[item] + (state.left.has(item) ? "" : '<span class="spoken"> đã vô cặp</span>'));
    entry.classList.toggle("in", !state.left.has(item));
    return entry;
  }));
}

function touch(thing, keys) {
  if (state.done) return;
  const step = tap(state, thing);
  const now = performance.now();
  spent[step] = (spent[step] || 0) + now - mark;
  mark = now;
  paint();
  if (state.done) return result();
  // The thing under the keyboard may just have gone into the bag.
  if (keys && buttons[thing].hidden) (thing === "meo" || !state.left.size ? buttons.cap : Object.values(buttons).find(button => !button.hidden)).focus({ preventScroll: true });
}

const bars = run => {
  const most = Math.max(run.guess, run.total);
  return `<p class="bar guess" style="--n:${run.guess / most}"><span>Bạn đoán</span><b>${time(run.guess)}</b></p><p class="bar real" style="--n:${run.total / most}"><span>Thiệt ra</span><b>${time(run.total)}</b></p>`;
};
const rows = list => list.map(({ step, seconds }) => line(`<span>${STEPS[step]}</span><b>${seconds == null ? "chưa biết" : seconds ? time(seconds) : "dưới 1 giây"}</b>`));

function result() {
  const run = Object.assign(runs.at(-1), receipt(spent));
  if (runs.length === 2) return finish();
  element("result-title").textContent = `Mất ${time(run.total)}.`;
  element("bars").innerHTML = bars(run);
  element("joke").textContent = RESULT[kind(run)];
  element("cheat").textContent = CHEAT;
  show("result", "result-title");
}

function second() {
  const [run] = runs;
  const known = run.rows.map(row => [row.step, row.seconds]);
  known.splice(-1, 0, ["mau", null]);
  element("steps").replaceChildren(...rows(known.map(([step, seconds]) => ({ step, seconds }))));
  [...element("steps").children].forEach((entry, at) => entry.style.setProperty("--i", at));
  ask("tickets-2", run.total);
  show("again-guess", "steps-title");
}

function finish() {
  const [one, two] = runs;
  element("score").textContent = compare(one, two);
  element("both").innerHTML = runs.map((run, at) => `<div><h3>Lần ${at + 1}: ${off(run) ? "lệch " + time(off(run)) : "trúng phóc"}</h3>${bars(run)}</div>`).join("");
  element("honest").textContent = off(two) < off(one) || !off(two) ? HONEST.closer : HONEST.other;
  element("receipt").replaceChildren(...rows(two.rows), line(`<span>Tổng cộng</span><b>${time(two.total)}</b>`));
  document.querySelector("#end details").open = false;
  show("end", "score");
}

element("cover").innerHTML = cover;
element("idea").textContent = IDEA;
element("begin").addEventListener("click", first);
element("tomorrow").addEventListener("click", second);
element("again").addEventListener("click", first);
