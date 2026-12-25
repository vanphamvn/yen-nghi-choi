// Để con dạy lại: the child teaches a tiny lesson, the page plays the slow pupil. Then the three questions, full screen, for the lesson of today.
// Everything is in memory only; which questions to open is in the address of the page.
import { NAMES, KINDS, LESSONS, RIDDLES, NOTES, WORDS, big, fill, ask, kind, toSchool, repeat, toHash, fromHash } from "./rules.js";
import { PICTURES } from "./art.js";
import { YARD } from "/nha-co-con/ban/ve.js";
import { $, line, make, button, stage, pick, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  thu: "Con nói trật cũng khoan sửa, cứ hỏi câu kế. Chừng 6, 7 tuổi là thử được.",
  bi: "Ai dạy mà không có lúc bí. Ba mẹ đừng đoán giùm. Chừng 6, 7 tuổi là thử được.",
  de: "Đề nào con nghĩ ra cũng được. Ba mẹ làm thiệt tình, sai thì con có chỗ để chỉ. Chừng 8, 9 tuổi là thử được.",
  anh: "Ba mẹ không biết tiếng Anh càng hay, khỏi phải đóng vai. Bấm nghe, con đọc, ba mẹ đọc theo. Tuổi nào thích thì thử."
};
const saved = fromHash(location.hash);
let name = saved || NAMES[0]; // what the pupil calls the child
let lesson = LESSONS[0], word = WORDS[0], riddle = 0;
let way = false; // one way to teach it is shown

const { listen, silence } = voice("/nha-co-con/day-lai/tieng/");
const { now, speak, show, draw, then, open } = stage({ hints: HINTS, paint, silence, reset() { way = false; } });
const say = words => line(fill(words, name));
const plain = words => make("p", { className: "line", textContent: words });
const go = said => then(() => { now.said = said; way = false; });
// the sheet of paper on the table: what the child writes, and under it what the pupil makes of it
const write = (mine = "", theirs = []) => $("sheet").replaceChildren(...(mine ? [make("p", { textContent: mine })] : []), ...theirs.map(words => make("p", { className: "pupil", textContent: words })));
const page = point => make("div", { className: "lesson" }, ...lesson.rows.map((words, i) => make("p", {}, i === point ? make("mark", { textContent: words }) : words)));

const DRAW = {
  // said: false, then the number of the question, then "het"
  thu() {
    if (now.said === false) {
      speak(fill("Bữa nay học gì {cô}?", name));
      return show("Con coi bài một lần, rồi dạy", [page()], button("Con dạy được rồi", go(0)));
    }
    if (now.said === "het") {
      speak(fill("Dạ, em cảm ơn {cô}.", name));
      return show("Hết bài", [plain("Tùng tùng tùng. Tan học!")], button("Dạy lại từ đầu", go(false), true));
    }
    speak(ask(now.said, lesson.kind, name));
    const next = button(way ? "Câu kế" : "Con dạy rồi", go(now.said < 2 ? now.said + 1 : "het"));
    if (way) return show("Một cách dạy, con nói kiểu khác cũng được", [say(lesson.ways[now.said])], next);
    const point = lesson.points[now.said];
    show(point === null ? "Con kiếm một ví dụ trong nhà" : "Ba mẹ chỉ vô khúc này, con dạy", [page(point)], next, button("Con bí", then(() => { way = true; }), true));
  },
  bi() {
    const asked = RIDDLES[riddle];
    speak(now.said ? fill("Dạ, em đợi {cô}.", name) : fill(asked, name));
    write(now.said ? toSchool(asked) : "");
    if (!now.said) return show("Con nói tỉnh bơ", [say("{Cô} chưa biết. Mai {cô} hỏi, rồi dạy tiếp.")], button("Con nói rồi", go(true)));
    show("Giờ viết câu hỏi ra giấy", [plain("Mai đem tới lớp, hỏi cô.")], button("Câu khác", then(() => { riddle = (riddle + 1) % RIDDLES.length; now.said = false; }), true));
  },
  de() {
    speak(now.said ? fill("Vầy được chưa {cô}?", name) : fill("{Cô} ra bài cho em đi.", name));
    write(lesson.task, now.said ? lesson.tried : []);
    if (!now.said) return show("Con viết một đề ra giấy", [plain("Đề dễ thôi, học trò mới.")], button("Viết xong rồi", go("lam")));
    if (now.said === "lam") return show("Học trò làm vầy đó", [plain("Trật khúc nào ta?")], button("Coi một cách chỉ", go("chi")));
    show("Con nói", [say(lesson.fix)], button("Đề khác", then(() => { lesson = LESSONS[(LESSONS.indexOf(lesson) + 1) % LESSONS.length]; now.said = false; }), true));
  },
  anh() {
    speak(now.said ? `${big(word.en)}.` : "Yes, teacher.");
    const hear = button("Nghe", node => listen(now.said ? "lan-nua" : word.id, node), true);
    if (now.said) return show("Con nói", [line("One more time, please.", "en"), make("p", { className: "means", textContent: "Đọc lại lần nữa nha." })], button("Làm lại", go(false)), hear);
    show("Con nói", [line(repeat(word), "en"), make("p", { className: "means", textContent: fill(`Đọc theo {cô}: ${word.vi}.`, name) })], button("Con nói rồi", go(true)), hear);
  }
};

function paint(step) {
  $("lessons").hidden = step !== "thu";
  $("words").hidden = step !== "anh";
  $("sheet").hidden = !["bi", "de"].includes(step);
  [...$("lessons").children].forEach((node, i) => node.setAttribute("aria-pressed", LESSONS[i] === lesson));
  [...$("words").children].forEach((node, i) => node.setAttribute("aria-pressed", WORDS[i] === word));
  DRAW[step]();
}

$("scene").innerHTML = YARD;
$("lessons").append(...LESSONS.map(it => pick(PICTURES[it.id], it.vi, () => { lesson = it; now.said = way = false; draw(); })));
$("words").append(...WORDS.map(it => pick(PICTURES[it.id], big(it.vi), () => { word = it; now.said = false; draw(); })));

// The real thing: one question at a time on a blackboard that fills the screen
let at = 0, about = KINDS[0].id;
const numbers = [0, 1, 2].map(i => button(String(i + 1), () => board(i), true));
$("numbers").append(...numbers);
function board(to, focus = true) {
  const asking = typeof to === "number";
  if (asking) at = to;
  numbers.forEach((node, i) => { node.toggleAttribute("aria-current", asking && i === at); node.setAttribute("aria-label", `Câu ${i + 1}`); });
  const chips = asking && at === 2 ? KINDS.map(it => { const node = button(it.vi, () => { about = it.id; board(2, false); $("extra").querySelector("[aria-pressed=true]").focus(); }, true); node.setAttribute("aria-pressed", it.id === about); return node; }) : [];
  const [words, small, extra, buttons] = asking
    ? [ask(at, about, name), ["Chỉ vô một khúc trong tập, rồi hỏi.", "Hỏi xong thì ngồi im, đếm thầm tới mười.", "Chỉ vô bài, rồi hỏi."][at], chips, [button(at < 2 ? "Câu kế" : "Hết bài", () => board(at < 2 ? at + 1 : "het")), button("Con bí", () => board("bi"), true)]]
    : to === "bi"
      ? ["Mai hỏi cô, rồi dạy tiếp.", "Con viết câu này ra giấy, mai đem tới lớp:", [make("p", { className: "note", textContent: NOTES[at] })], [button("Viết rồi", () => board("het")), button("Quay lại", () => board(at), true)]]
      : ["Tùng tùng tùng.\nTan học!", "Nói “dạ, em cảm ơn” là đủ. Mai mở lớp lại.", [], [button("Đóng", () => $("board").close())]];
  $("board").dataset.at = asking ? "hoi" : to;
  $("asked").textContent = words;
  $("small").textContent = small;
  $("extra").replaceChildren(...extra);
  $("next").replaceChildren(...buttons);
  if (focus) $("asked").focus({ preventScroll: true });
  $("board").scrollTop = 0;
}
// the child talks for minutes and nobody taps: keep the screen on, where the phone can
let awake = null;
const stayOn = async () => { try { const lock = await navigator.wakeLock?.request("screen"); if ($("board").open) awake = lock; else lock?.release(); } catch { /* the phone goes dark as usual */ } };
function openBoard() {
  if ($("board").open) return;
  silence();
  history.replaceState(history.state, "", location.pathname + location.search + toHash(name));
  board(0, false);
  $("board").showModal();
  $("asked").focus();
  stayOn();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && $("board").open) stayOn(); });
$("board").addEventListener("close", () => { awake?.release(); awake = null; });
$("shut").addEventListener("click", () => $("board").close());
for (const id of ["ask-now", "ask"]) { $(id).hidden = false; $(id).addEventListener("click", openBoard); }

const names = [...$("names").querySelectorAll("button")];
function call(next) {
  name = next;
  names.forEach((node, i) => node.setAttribute("aria-pressed", NAMES[i] === name));
  $("first").textContent = ask(0, "so", name);
  if (fromHash(location.hash)) history.replaceState(history.state, "", location.pathname + location.search + toHash(name));
}
names.forEach((node, i) => node.addEventListener("click", () => { call(NAMES[i]); draw(); }));
call(name);
open();
if (saved) openBoard();
addEventListener("hashchange", () => { const next = fromHash(location.hash); if (next) { call(next); draw(); openBoard(); } });

shareButton({ title: "Để con dạy lại", text: "Tối nay để con làm cô giáo, ba mẹ làm học trò nha. Ba câu hỏi có sẵn nè:", url: "https://yencafeday.com/nha-co-con/day-lai/" });
