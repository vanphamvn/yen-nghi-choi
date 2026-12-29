// The screens of "Ai làm gì?". Nothing is stored or sent: closing the page ends it. The rules are in chia.js.
import { CUPS, JOBS, TICKED, MIN_JOBS, MAX_JOBS, tidy, same, deal, turn, take, plan as planOf, swaps, helpers, swap, join, shared, list, rule } from "./chia.js";
import { cup, COLOURS } from "./cups.js";

const $ = id => document.getElementById(id);
const make = (tag, set = {}, ...inside) => { const node = Object.assign(document.createElement(tag), set); node.append(...inside); return node; };
const button = (words, press, quiet = false) => make("button", { type: "button", className: quiet ? "back" : "go", textContent: words, onclick: press });
const paint = (node, who) => { node.style.setProperty("--cup", COLOURS[who][0]); node.style.setProperty("--on", COLOURS[who][1]); return node; };
const drawing = who => { const box = make("span", { className: "drawing" }); box.innerHTML = cup(who); return box; };

let people = 4, offered = [...JOBS], ticked = new Set(JOBS.slice(0, TICKED)), jobs = [], draw, plan, before = [];

// What has just appeared ignores taps for a moment: the second half of a double tap must not press it, or agree to anything.
let fresh = -1e4;
const settle = () => { fresh = performance.now(); };
for (const place of [$("page"), $("ask")]) place.addEventListener("click", event => { if (event.detail && performance.now() - fresh < 400) { event.stopPropagation(); event.preventDefault(); } }, true);

function open(id) {
  settle();
  for (const section of document.querySelectorAll("#page > section")) section.hidden = section.id !== id;
  scrollTo(0, 0);
  $(id).querySelector("h1,h2").focus({ preventScroll: true });
}

// 1. how many
$("row").append(...[0, 1, 2, 3].map(drawing));
$("numbers").append(...[3, 4, 5, 6].map(n => make("button", { type: "button", className: "number", textContent: n, onclick() { people = n; showJobs(); } })));

// 2. which jobs
function showJobs() { ticks(); $("note").textContent = ""; open("jobs"); }
function ticks() {
  $("ticks").replaceChildren(...offered.map(job => {
    const tick = make("button", { type: "button", className: "tick", textContent: job, onclick() { if (choose(job, !ticked.has(job))) tick.setAttribute("aria-pressed", ticked.has(job)); } });
    tick.setAttribute("aria-pressed", ticked.has(job));
    return tick;
  }));
}
function choose(job, on) {
  $("note").textContent = "";
  if (on && !ticked.has(job) && ticked.size >= MAX_JOBS) { $("note").textContent = `${MAX_JOBS} việc là nhiều lắm rồi. Gộp bớt lại nha.`; return false; }
  if (on) ticked.add(job); else ticked.delete(job);
  return true;
}
function add() {
  const words = tidy($("own").value), known = same(offered, words), job = known || words;
  if (!words) { $("own").value = ""; $("own").focus(); return; }
  if (!choose(job, true)) return;
  if (!known) offered.push(job);
  $("own").value = "";
  ticks();
  $("note").textContent = `Có thêm: ${job}.`;
}
$("add").onclick = add;
$("own").onkeydown = event => { if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); add(); } }; // Telex keyboards use Enter to finish a word
$("to-start").onclick = () => open("start");
$("to-cups").onclick = () => {
  if (tidy($("own").value)) { add(); if ($("own").value) return; } // typed but not added: it counts
  if (ticked.size < MIN_JOBS) { $("note").textContent = "Chọn ít nhất hai việc đã."; return; }
  jobs = offered.filter(job => ticked.has(job));
  $("cup-list").replaceChildren(...CUPS.slice(0, people).map((name, who) => paint(make("li", {}, drawing(who), make("b", { textContent: name })), who)));
  $("rule").textContent = rule(jobs.length, people);
  open("cups");
};
$("to-jobs").onclick = showJobs;

const LATER = "Không ưng thì lát đổi với nhau.";

// 3. everybody picks a slip; all are shuffled before the first pick
$("to-draw").onclick = () => {
  draw = deal(jobs, people);
  $("slips").dataset.many = draw.slips.length > 6;
  $("slips").replaceChildren(...draw.slips.map((slip, at) => {
    const paper = make("button", { type: "button", className: "paper", onclick: () => pick(at) }, make("i", { textContent: "?" }));
    paper.setAttribute("aria-label", `Lá thăm ${at + 1}, chưa mở`);
    return paper;
  }));
  $("got").textContent = `Máy chọn ${CUPS[draw.first]} bốc trước. Thăm đã xáo sẵn.`;
  $("draw-steps").replaceChildren(button("Mở hết luôn", () => { settle(); for (let at = 0; at < draw.slips.length; at++) pick(at); $("got").textContent = LATER; }, true));
  next();
  open("draw");
};
function next() {
  const who = turn(draw);
  $("turn").replaceChildren(...(who === null ? ["Hết thăm rồi!"] : [drawing(who), make("span", { textContent: `${CUPS[who]} bốc đi!` })]));
}
function pick(at) {
  const who = take(draw, at);
  if (who === null) return;
  const { job } = draw.slips[at], paper = paint($("slips").children[at], who);
  paper.classList.add("open");
  paper.replaceChildren(make("b", { textContent: CUPS[who] }), make("span", { textContent: job }));
  paper.setAttribute("aria-label", `${CUPS[who]}: ${job}`);
  paper.setAttribute("aria-disabled", "true");
  $("got").textContent = `${CUPS[who]}: ${job}.`;
  next();
  if (turn(draw) !== null) return;
  settle();
  $("got").textContent += " " + LATER;
  plan = planOf(draw, jobs);
  before = [];
  $("draw-steps").replaceChildren(button("Coi ai làm gì", showPlan));
}

// 4. the plan, and swapping
function showPlan() { $("changed").textContent = ""; rows(); open("plan"); }
function rows() {
  $("rows").replaceChildren(...plan.map((mine, who) => paint(make("li", {}, make("b", { className: "who" }, drawing(who), CUPS[who]), make("div", { className: "mine" }, ...mine.map(job => {
    const note = shared(plan, job, who).trim();
    return make("button", { type: "button", className: "job", onclick: () => ask(who, job) }, make("span", { textContent: job }), ...(note ? [make("small", { textContent: note })] : []));
  }))), who)));
  $("undo").hidden = !before.length;
}
function change(to, words) { before.push(plan); plan = to; rows(); $("changed").textContent = words; }
$("undo").onclick = () => { plan = before.pop(); rows(); $("changed").textContent = "Trở lại như trước."; if (!before.length) $("to-end").focus({ preventScroll: true }); };

function step(title, ...inside) { settle(); $("ask-title").textContent = title; $("ask-body").replaceChildren(...inside); if (!$("ask").open) $("ask").showModal(); $("ask").scrollTop = 0; $("ask-title").focus({ preventScroll: true }); }
const shut = () => $("ask").close();
$("ask").addEventListener("close", settle);

function ask(who, job) {
  const choice = (at, words, press) => paint(make("button", { type: "button", className: "choice", onclick: press }, drawing(at), make("span", { textContent: words })), at);
  const trades = swaps(plan, who, job), free = helpers(plan, job), parts = [make("p", { textContent: `${CUPS[who]} đang giữ.` })];
  if (free.length) parts.push(make("h3", { textContent: "Rủ làm chung" }), make("div", { className: "choices pairs" },
    ...free.map(at => choice(at, CUPS[at], () => agree([`${CUPS[at]} làm chung: ${job}.`], [at], () => change(join(plan, job, [at]), "Có người làm chung rồi.")))),
    ...(free.length > 1 ? [make("button", { type: "button", className: "choice all", textContent: "Cả nhóm, mỗi người một khúc", onclick: () => agree([`Cả nhóm cùng làm: ${job}. Mỗi người một khúc.`], free, () => change(join(plan, job, free), "Cả nhóm cùng làm.")) })] : [])));
  if (trades.length) parts.push(make("h3", { textContent: "Đổi lấy việc khác" }), make("div", { className: "choices" }, ...trades.map(({ other, give }) => choice(other, `${give} của ${CUPS[other]}`, () =>
    agree([`${CUPS[who]} nhận: ${give}.`, `${CUPS[other]} nhận: ${job}.`], [who, other], () => change(swap(plan, who, job, other, give), "Đổi xong."))))));
  step(job, ...parts, button("Thôi, để vậy", shut, true));
}
// Nothing changes until everybody it concerns has pressed their own cup. Nobody has to say why not.
function agree(lines, who, done) {
  const waiting = new Set(who);
  const cups = who.map(at => { const own = paint(make("button", { type: "button", className: "choice", onclick() {
    if (waiting.has(at)) waiting.delete(at); else waiting.add(at);
    own.setAttribute("aria-pressed", !waiting.has(at)); own.lastChild.textContent = waiting.has(at) ? `${CUPS[at]} chịu` : `${CUPS[at]} chịu rồi`;
    if (!waiting.size) { shut(); done(); $("plan").querySelector("h2").focus({ preventScroll: true }); }
  } }, drawing(at), make("span", { textContent: `${CUPS[at]} chịu` })), at); own.setAttribute("aria-pressed", "false"); return own; });
  step("Chịu không?", ...lines.map(line => make("p", { textContent: line })), make("p", { textContent: who.length > 1 ? "Ai chịu thì tự bấm ly của mình." : "Chịu thì tự bấm ly của mình." }), make("div", { className: "choices" }, ...cups), button("Thôi, để như cũ", shut, true));
}

// 5. the list for their own group chat
$("to-end").onclick = () => {
  const words = list(plan);
  $("words").replaceChildren(...words.split("\n").map(line => make("p", { textContent: line })));
  $("sent").textContent = "";
  const copying = button("Chép", () => copy(words));
  // The phone's own share sheet: the person picks the chat. The page itself sends nothing.
  $("send").replaceChildren(...(navigator.share ? [button("Gửi", () => share(words))] : []), copying);
  open("end");
};
async function share(words) {
  try { await navigator.share({ text: words }); } catch (problem) { if (problem.name !== "AbortError") copy(words); }
}
// Not every browser may copy (an old one, or one inside a chat app): then the words are selected, ready for the phone's own copy menu.
async function copy(words) {
  try { await navigator.clipboard.writeText(words); $("sent").textContent = "Chép rồi. Dán vô nhóm chat đi."; }
  catch { getSelection().selectAllChildren($("words")); $("sent").textContent = "Máy này không cho chép tự động. Danh sách đã được chọn sẵn, nhấn giữ rồi bấm Sao chép."; }
}
$("to-plan").onclick = showPlan;
$("again").onclick = () => open("start");
