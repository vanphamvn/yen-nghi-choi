// Co-Intelligence: draw one straight line where you think the machine gives up, then watch it build a jagged wall.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { ICONS, hero, machine, seven } from "./art.js";
import { JOBS, SURE, matches } from "./jobs.js";

const BASE = 15, STEP = 16; // the jobs stand on a staircase: the middle of each one, in % of the board
const middle = at => BASE + at * STEP;
const reach = at => JOBS[at].ok ? middle(at) + 13 : 5; // a failed job leaves only a stump, however easy it looked
const lineAt = level => middle(level) - STEP / 2;
let level = 0;
let turn = -1; // -1: still drawing the line

const names = list => list.map(job => job.name).join(", ") || "không việc nào";

// done: how many jobs have been tried, so how many pieces of wall stand
const board = done => JOBS.map((job, at) => `<span class="tower ${job.ok ? "up" : "low"}" style="--x:${at};height:${at < done ? reach(at) : 0}%"></span><span class="job${at < done ? job.ok ? " can" : " cannot" : ""}" style="--x:${at};bottom:${middle(at)}%">${ICONS[job.id]}<i>${at < done ? job.ok ? "✓" : "×" : ""}</i></span>`).join("");

function draw(next) {
  level = Math.max(0, Math.min(JOBS.length, next));
  const handle = element("line");
  handle.style.bottom = lineAt(level) + "%";
  handle.setAttribute("aria-valuenow", level);
  handle.setAttribute("aria-valuetext", `Máy làm nổi: ${names(JOBS.slice(0, level))}`);
  element("under").style.height = lineAt(level) + "%";
  element("split").innerHTML = `<span><b>Máy làm nổi:</b> ${names(JOBS.slice(0, level))}.</span><span><b>Máy chịu thua:</b> ${names(JOBS.slice(level))}.</span>`;
}

function start() {
  turn = -1;
  element("page").classList.remove("trying");
  element("jobs").innerHTML = board(0);
  element("title").textContent = "Máy làm nổi tới đâu?";
  element("steps").hidden = element("tried").hidden = true;
  element("split").hidden = false;
  element("line").tabIndex = 0;
  element("line").removeAttribute("aria-disabled");
  element("go").textContent = "Cho máy làm thử";
  draw(2);
  show("guess", "title");
}

// Built once and then changed in place, so that each piece of wall can grow.
function build() {
  const job = JOBS[turn];
  const tower = element("jobs").children[turn * 2], stand = element("jobs").children[turn * 2 + 1];
  tower.style.height = reach(turn) + "%";
  stand.classList.add(job.ok ? "can" : "cannot");
  stand.querySelector("i").textContent = job.ok ? "✓" : "×";
}

function next() {
  turn++;
  if (turn === JOBS.length) return finish();
  const job = JOBS[turn];
  element("page").classList.add("trying");
  element("split").hidden = true;
  element("steps").hidden = element("tried").hidden = false;
  element("line").tabIndex = -1;
  element("line").setAttribute("aria-disabled", "true");
  element("count").textContent = `Việc ${turn + 1}/${JOBS.length}`;
  element("title").textContent = job.ask;
  element("says").innerHTML = (job.id === "dem" ? seven : "") + `<b>${job.says}</b> ${SURE}`;
  element("check").textContent = (job.ok ? "✓ " : "× ") + job.check;
  element("check").className = job.ok ? "yes" : "no";
  element("go").textContent = turn + 1 < JOBS.length ? "Việc kế" : "Coi bức tường";
  build();
  hold();
  scrollTo(0, 0);
  element("title").focus({ preventScroll: true });
}

function finish() {
  element("final").innerHTML = `<div class="under" style="height:${lineAt(level)}%"></div>${board(JOBS.length)}<div class="line" style="bottom:${lineAt(level)}%"></div>`;
  element("result").textContent = `Đường của bạn khớp ${matches(level)} trên ${JOBS.length} việc. Kéo chỗ nào cũng lệch hết. Đường thì thẳng, tường thì răng cưa mà.`;
  show("end", "end-title");
}

const area = element("board");
let held = false;
function follow(event) {
  const rect = area.getBoundingClientRect();
  const height = (rect.bottom - event.clientY) / rect.height * 100;
  draw(Math.round((height - lineAt(0)) / STEP));
}
area.addEventListener("pointerdown", event => {
  if (turn >= 0 || !event.isPrimary || event.button) return;
  held = true;
  area.setPointerCapture(event.pointerId);
  follow(event);
});
area.addEventListener("pointermove", event => { if (held && event.isPrimary) follow(event); });
for (const end of ["pointerup", "pointercancel"]) area.addEventListener(end, () => { held = false; });
element("line").addEventListener("keydown", event => {
  const to = { ArrowUp: level + 1, ArrowRight: level + 1, ArrowDown: level - 1, ArrowLeft: level - 1, Home: 0, End: JOBS.length }[event.key];
  if (to === undefined || turn >= 0) return;
  event.preventDefault();
  draw(to);
});

element("hero").innerHTML = hero;
element("who").innerHTML = machine;
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("go").addEventListener("click", next);
