import { BAGS, THINGS, STEPS, RESULT, CHEAT, HONEST, IDEA } from "./story.js";
import { pack, tap, tickets, receipt, time, kind, off, compare } from "./rules.js";
import { draw, cover, packed, pen, strip, guessed, COLOURS } from "./art.js";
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
element("room").append(...["sach", "tap", "meo", "binh", "ao", "goi", "non", "dep", "mau", "cap"].map(thing => buttons[thing]));

const line = words => Object.assign(document.createElement("li"), { innerHTML: words });

function ask(id, last) {
  const all = tickets(last);
  element(id).replaceChildren(...all.map(seconds => {
    const button = Object.assign(document.createElement("button"), { type: "button", className: "ticket", textContent: time(seconds) });
    button.style.setProperty("--n", seconds / Math.max(...all));
    button.addEventListener("click", () => begin(seconds));
    return button;
  }));
}

function first() {
  runs = [];
  element("things").replaceChildren(...BAGS[0].map(item => line(`<span aria-hidden="true">${item === "but" ? pen : draw[item](pack(0))}</span><b>${THINGS[item]}</b>`)));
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

// A panel is as wide as the time it took, on the same scale as the guess above it.
const bars = run => {
  const most = Math.max(run.guess, run.total);
  const bar = (name, seconds, panels) => `<p class="bar"><span>${name}</span><b>${time(seconds)}</b></p><div class="strip" style="--n:${seconds / most}" aria-hidden="true">${panels}</div>`;
  return bar("Bạn đoán", run.guess, guessed) + bar("Thiệt ra", run.total, strip(run.rows));
};
const rows = list => list.map(({ step, seconds }) => line(`<span style="--c:${COLOURS[step]}">${STEPS[step]}</span><b>${seconds == null ? "chưa biết" : seconds ? time(seconds) : "dưới 1 giây"}</b>`));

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
  const steps = known.map(([step, seconds]) => ({ step, seconds }));
  element("last").innerHTML = strip(steps);
  element("steps").replaceChildren(...rows(steps));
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
element("shut").innerHTML = packed;
element("idea").textContent = IDEA;
element("begin").addEventListener("click", first);
element("tomorrow").addEventListener("click", second);
element("again").addEventListener("click", first);
