// Làm thử một ca: pick two jobs by name, try them, keep one, swap one, then pick again.
// No clock, no score, and no advice on what suits anyone.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { JOBS } from "/choi/lam-thu/jobs.js";
import { ICONS, PICTURES, cover } from "/choi/lam-thu/art.js";
import { ending } from "/choi/lam-thu/rules.js";

const TURNS = 4;
let plan = []; // the jobs of this shift, in order: two picked by name, the one that stays, the new one
let told = []; // what happened in each turn, in words and as a picture
let at = 0;
let now = null;
let pouring = 0;
let held = false; // a finger or mouse already pressed "do", so its click must not count again

function draw() { element("art").innerHTML = PICTURES[plan[at]](now); }

// The shift as a comic strip: every turn that is done leaves its last picture in the next frame.
const strip = now => Array.from({ length: TURNS }, (_, turn) => `<li class="${turn === now ? "now" : ""}" data-job="${told[turn] ? plan[turn] : ""}">${told[turn]?.picture || ""}</li>`).join("");

function work() {
  const job = JOBS[plan[at]];
  now = job.turn(plan.indexOf(plan[at]) < at);
  held = false;
  element("job-name").textContent = job.name;
  element("count").textContent = `Lượt ${at + 1}/${TURNS}`;
  element("shift").innerHTML = strip(at);
  element("work").dataset.job = plan[at];
  element("work").classList.remove("told");
  element("words").textContent = now.words;
  element("next").hidden = true;
  element("art").className = now.draws ? "art draws" : now.slides ? "art still" : "art";
  element("dial").hidden = !now.slides;
  element("other").className = now.do ? "back" : "go"; // the only button is the main one
  element("lift").value = now.lift ?? 0;
  refresh();
  show("job", "words");
}

function refresh() {
  draw();
  element("note").textContent = now.done ? "" : now.hint;
  element("do").hidden = now.done || !now.do;
  element("do").textContent = now.do;
  element("other").textContent = now.other;
  element("other").hidden = now.done || !now.ready();
}

function press(button) {
  if (now.done) return;
  now.press(button, performance.now());
  refresh();
  if (now.done) finish();
}

function finish() {
  letGo();
  element("art").className = "art still";
  element("dial").hidden = true;
  element("work").classList.add("told");
  element("words").textContent = now.result();
  told.push({ words: now.result(), picture: PICTURES[plan[at]](now) });
  element("shift").innerHTML = strip(at);
  const next = element("next");
  next.hidden = false;
  next.textContent = at === 0 || at === 2 ? "Việc kế tiếp" : at === 1 ? "Đổi việc" : "Hết ca";
  hold();
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: "nearest" });
}

// Press once for a splash, keep pressing to pour. The keyboard and screen readers send only a click.
function push(event) {
  if (event.button || now.done || !now.do || element("do").getAttribute("aria-disabled")) return;
  held = true;
  if (now.hold) now.pouring = true;
  press("do");
  if (now.hold && !now.done) pouring = setTimeout(function more() { press("do"); if (!now.done) pouring = setTimeout(more, 130); }, 320);
}
function letGo() {
  clearTimeout(pouring);
  if (now?.pouring) { now.pouring = false; draw(); }
}
element("do").addEventListener("pointerdown", push);
element("art").addEventListener("pointerdown", event => { if (!now.draws) push(event); held = false; });
for (const name of ["pointerup", "pointercancel", "blur"]) addEventListener(name, letGo);
element("do").addEventListener("contextmenu", event => event.preventDefault());
element("do").addEventListener("click", () => { if (!held) press("do"); held = false; });
element("other").addEventListener("click", () => press("other"));

// Drawing: straight onto the board, in the picture's own units.
let stroke = null;
function spot(event) {
  const frame = element("art").firstElementChild.getBoundingClientRect();
  const scale = Math.min(frame.width / 320, frame.height / 180);
  return [Math.round((event.clientX - frame.left - (frame.width - 320 * scale) / 2) / scale), Math.round((event.clientY - frame.top - (frame.height - 180 * scale) / 2) / scale)].map((value, axis) => Math.max(axis ? 20 : 22, Math.min(axis ? 160 : 298, value)));
}
element("art").addEventListener("pointerdown", event => {
  if (!now.draws || now.done || event.button || !event.isPrimary) return;
  element("art").setPointerCapture(event.pointerId);
  stroke = [spot(event)];
  now.strokes.push(stroke);
  refresh();
});
element("art").addEventListener("pointermove", event => { if (stroke && event.isPrimary) { stroke.push(spot(event)); draw(); } });
for (const name of ["pointerup", "pointercancel"]) element("art").addEventListener(name, () => { stroke = null; });

element("lift").addEventListener("input", event => { now.lift = Number(event.target.value); draw(); });

// Choosing. First two jobs, only from their names; then one to keep and one to swap in; at the end, one for next time.
let chosen = [];
let step = "";
const ASK = {
  first: ["Chọn hai việc.", "Mới nghe tên thôi, cứ đoán đại."],
  keep: ["Giữ lại việc nào?", "Lát nữa làm thêm lần nữa."],
  swap: ["Đổi qua việc nào?", "Hai việc này bạn chưa thử."],
  last: ["Ca sau, bạn làm gì?", "Chọn một việc thôi."]
};
function ask(next) {
  step = next;
  chosen = [];
  const all = Object.keys(JOBS);
  const offered = { first: all, keep: plan.slice(0, 2), swap: all.filter(id => !plan.includes(id)), last: [...new Set(plan), ""] }[step];
  element("ask").textContent = ASK[step][0];
  element("ask-more").textContent = ASK[step][1];
  element("jobs").innerHTML = offered.map(id => id ? `<button class="job" type="button" data-id="${id}" data-job="${id}"${step === "first" ? ' aria-pressed="false"' : ""}><span class="art" aria-hidden="true">${ICONS[id]}</span>${JOBS[id].name}</button>` : '<button class="job none" type="button" data-id="">Chưa biết nữa</button>').join("");
  element("picked").hidden = step !== "first";
  element("picked").disabled = true;
  show("pick", "ask");
}
element("jobs").addEventListener("click", event => {
  const id = event.target.closest("button")?.dataset.id;
  if (id === undefined) return;
  if (step === "first") {
    chosen = chosen.includes(id) ? chosen.filter(other => other !== id) : [...chosen, id].slice(-2);
    for (const button of element("jobs").children) button.setAttribute("aria-pressed", chosen.includes(button.dataset.id));
    element("picked").disabled = chosen.length < 2;
  } else if (step === "last") end(id);
  else {
    plan.push(id);
    if (step === "keep") ask("swap"); else { at = 2; work(); }
  }
});
element("picked").addEventListener("click", () => { plan = [...chosen]; told = []; at = 0; work(); });

function end(last) {
  const first = plan.slice(0, 2);
  const names = ids => ids.map(id => JOBS[id].name).join(", ");
  const how = ending(first, last);
  element("end-title").textContent = { same: "Vẫn việc đó.", changed: "Đổi ý rồi.", unsure: "Chưa biết cũng được." }[how];
  element("line").textContent = {
    same: `Hồi nãy chọn ${JOBS[last]?.name} là đoán. Giờ thì làm rồi mới chọn.`,
    changed: `Hồi mới nghe tên, bạn đâu có chọn ${JOBS[last]?.name}.`,
    unsure: "Mới thử có ba việc à."
  }[how];
  element("choices").innerHTML = `<dt>Nghe tên</dt><dd>${names(first)}</dd><dt>Làm rồi</dt><dd>${last ? JOBS[last].name : "Chưa biết nữa"}</dd><dt>Chưa thử</dt><dd>${names(Object.keys(JOBS).filter(id => !plan.includes(id)))}</dd>`;
  element("list").innerHTML = plan.map((id, turn) => `<li><b>${JOBS[id].name}</b><span>${told[turn].words}</span></li>`).join("");
  element("whole").innerHTML = strip(-1);
  element("end").querySelector("details").open = false;
  show("end", "end-title");
}

element("cover").innerHTML = cover;
element("begin").addEventListener("click", () => ask("first"));
element("again").addEventListener("click", () => ask("first"));
element("next").addEventListener("click", () => {
  if (at === 1) ask("keep"); else if (at === TURNS - 1) ask("last"); else { at++; work(); }
});
