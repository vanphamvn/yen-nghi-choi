// Để con soạn cặp: practise with things on the table, then make tomorrow's list and carry it to the real bag.
// Everything is in memory only; the subjects of the week are in the address of the page.
import { TABLE, MORE, REAL, SUBJECTS, SCHOOL_DAYS, DAYS, TRY, MADE_UP, EMPTY, thing, subject, dayOf, names, needed, why, carry, tapSubject, tapThing, toHash, fromHash, tomorrow, nextSchoolDay, big } from "./rules.js";
import { PICTURES } from "./art.js";
import { YARD } from "/nha-co-con/ban/ve.js";
import { $, make, line, button, stage, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  tim: "Ba mẹ đọc tên môn, con tìm món. Chừng 5 tuổi là thử được.",
  soan: "Con bỏ từng món vô cặp. Bấm lần nữa là lấy ra. Chừng 6 tuổi là thử được.",
  thieu: "Để con dò từng môn một. Ba mẹ khoan chỉ. Chừng 6, 7 tuổi là thử được.",
  hoi: "Ba mẹ thấy thiếu cũng khoan nói. Hỏi đúng một câu thôi. Chừng 7, 8 tuổi là thử được.",
  giay: "Viết đủ mấy ngày là thành thời khóa biểu của con. Chừng 7, 8 tuổi là thử được.",
  anh: "Ba mẹ không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử."
};
let at = 0, find = 0;
let bag = [], tapped = null; // what the child has put in, and the last thing touched
let spoken = tomorrow(new Date()); // the day of the English step: the real tomorrow first

const { listen, silence } = voice("/nha-co-con/soan-cap/tieng/");
const { now, speak, show, draw, then, open } = stage({ hints: HINTS, paint, silence, reset: fresh });
const made = () => MADE_UP[at], needs = () => needed(made().subjects);
const lost = () => needs().at(-1 - at % 2); // step 3: the one thing that is not in the bag
function fresh() { tapped = null; bag = now.step === "thieu" ? needs().filter(id => id !== lost()) : []; }
const again = change => then(() => { change(); now.said = false; fresh(); });
const other = (words, loud) => button(words, again(() => { at = (at + 1) % MADE_UP.length; }), !loud);
const is = id => big(thing(id).vi);

// a page from the child's notebook
const slip = (day, subjects, things) => make("div", { className: "slip" }, make("b", { textContent: day }), make("p", {}, subjects), things ? make("p", {}, things) : "");
const madeSlip = things => slip(big(dayOf(made().day).vi), big(names(made().subjects)), things);

const DRAW = {
  tim() {
    const one = subject(TRY[find]), found = tapped === one.needs[0];
    const ask = `Mai có ${one.vi}. Mang gì ta?`;
    speak(found ? "Ừ, bỏ vô cặp đi con." : tapped ? `Cái đó là ${thing(tapped).vi}. Mai có ${one.vi} mà.` : ask);
    show(found ? "Con nói" : "Ba mẹ đọc, con tìm trên bàn", [line(found ? `${is(tapped)} đây!` : ask)], button("Môn khác", again(() => { find = (find + 1) % TRY.length; }), !found));
  },
  soan() {
    const left = needs().filter(id => !bag.includes(id)), odd = tapped && bag.includes(tapped) && !needs().includes(tapped);
    speak(odd ? `Mai đâu cần ${thing(tapped).vi}.` : left.length ? "Mai có môn gì nè?" : "Đủ rồi đó con.");
    const rows = make("ul", { className: "ticks" }, ...needs().map(id => make("li", { className: bag.includes(id) ? "in" : "" }, make("b", { textContent: is(id) }), make("span", { textContent: bag.includes(id) ? "Trong cặp rồi" : why(id, made().subjects) }))));
    show(left.length ? `Mai ${dayOf(made().day).vi}: ${names(made().subjects)}` : "Con nói", [left.length ? "" : line("Con soạn xong rồi!"), rows], other("Ngày khác", !left.length));
  },
  thieu() {
    const found = bag.includes(lost());
    speak(found ? "Ừ, thiếu món đó." : !tapped ? "Cặp này thiếu một món." : bag.includes(tapped) ? `${is(tapped)} có trong cặp rồi.` : `Mai đâu cần ${thing(tapped).vi}.`);
    show(found ? "Con nói" : "Con dò từng môn, rồi bấm món thiếu", [found ? line(`Thiếu ${thing(lost()).vi}!`) : "", madeSlip()], other("Cặp khác", found));
  },
  hoi() {
    const left = needs().filter(id => !bag.includes(id));
    if (!now.said) { speak("Con soạn đi."); return show("Con coi môn, rồi bỏ đồ vô cặp", [madeSlip()], button("Con soạn xong", then(() => { now.said = "ask"; }))); }
    if (now.said === "ask") { speak("Còn thiếu gì không con?"); return show("Con dò lại một lần", [madeSlip()], button("Dạ, đủ rồi", then(() => { now.said = "look"; }))); }
    if (!left.length) { speak("Ừ, đủ hết."); return show("Con nói", [line("Mai con xách cặp đi thôi.")], other("Ngày khác", true)); }
    speak(left.length > 1 ? `Còn thiếu ${left.length} món.` : `Thiếu ${thing(left[0]).vi}.`);
    show("Bữa thiệt mà lỡ quên, vô lớp con nói", [line(`Thưa cô, con quên đem ${thing(left.at(-1)).vi}.`)], button("Bỏ vô thêm", then(() => { now.said = false; })), other("Ngày khác"));
  },
  giay() {
    speak(now.said ? "Dán chỗ để cặp nha." : "Con viết đi.");
    if (!now.said) return show("Mai thứ mấy, có môn gì, mang gì? Con viết ra giấy", [slip("Thứ …", "Môn: …", "Mang: …")], button("Coi mẫu", then(() => { now.said = true; })));
    show("Viết vầy nè", [madeSlip("Mang: " + needs().map(id => thing(id).vi).join(", "))], other("Ngày khác"));
  },
  anh() {
    const day = dayOf(spoken), it = thing(tapped || "giay");
    speak(now.said ? "Is your bag ready?" : "What day is tomorrow?");
    const hear = button("Nghe", node => listen(now.said ? it.id : day.id, node), true);
    if (now.said) return show("Con nói. Bấm món khác cũng được", [line(`I have ${it.en}.`, "en"), make("p", { className: "means" }, `Con có ${it.vi} rồi.`)], button("Làm lại", again(() => {})), hear);
    show("Con nói", [line(`Tomorrow is ${day.en}.`, "en"), make("p", { className: "means" }, `Mai là ${day.vi}.`)], button("Con nói rồi", then(() => { now.said = true; })), hear, button("Ngày khác", then(() => { spoken = DAYS[(DAYS.indexOf(day) + 1) % 7].id; }), true));
  }
};

function paint(step) {
  DRAW[step]();
  const inBag = step === "giay" ? now.said ? needs() : [] : step === "anh" ? now.said ? [tapped || "giay"] : [] : bag;
  for (const node of $("table").children) { node.setAttribute("aria-pressed", inBag.includes(node.dataset.id)); node.disabled = step === "giay"; }
}

// a thing on the table or on the list; once pressed it lies in the open bag
const tile = (it, act) => {
  const node = make("button", { type: "button", className: "pick thing" }, make("span", { className: "pic", innerHTML: PICTURES[it.id] }), make("span", { className: "name", textContent: big(it.vi) }));
  node.dataset.id = it.id;
  node.addEventListener("click", act);
  return node;
};
$("scene").innerHTML = YARD;
$("table").append(...TABLE.map(({ id, vi }) => tile({ id, vi }, () => {
  tapped = id;
  if (now.step === "tim" || now.step === "anh") bag = [id];
  else if (now.step !== "thieu") bag = bag.includes(id) ? bag.filter(one => one !== id) : [...bag, id];
  else if (id === lost()) bag = [...bag, id];
  if (now.step === "anh") now.said = true;
  if (now.said === "look") now.said = "ask";
  draw();
})));
fresh();
open();

// "Tối nay làm thiệt": the subjects of a real day, and the list to carry
let week, day;
const plan = () => week[day] || EMPTY;
const change = next => { week = { ...week, [day]: next }; history.replaceState(history.state, "", location.pathname + location.search + toHash(week)); drawList(); };
const chip = (id, words, small, act) => { const node = make("button", { type: "button", className: "chip" }, words, small ? make("small", { textContent: small }) : ""); node.dataset.id = id; node.addEventListener("click", act); return node; };
const subjectChip = it => chip(it.id, big(it.vi), it.needs.map(id => thing(id).vi).join(", "), () => change(tapSubject(plan(), it.id)));
$("days").append(...SCHOOL_DAYS.map(it => chip(it.id, big(it.vi), "", () => { day = it.id; drawList(); })));
$("subjects").append(...SUBJECTS.filter(it => !it.older).map(subjectChip));
$("older").append(...SUBJECTS.filter(it => it.older).map(subjectChip));
$("things").append(...REAL.map(it => tile(it, () => change(tapThing(plan(), it.id)))));

function drawList() {
  const press = (box, on) => { for (const node of $(box).children) node.setAttribute("aria-pressed", on.includes(node.dataset.id)); };
  press("days", [day]);
  press("subjects", plan().subjects);
  press("older", plan().subjects);
  press("things", carry(plan()));
  $("which-subjects").textContent = `${big(dayOf(day).vi)} có môn gì?`;
  $("open").disabled = !carry(plan()).length;
  $("keep").hidden = !toHash(week);
}
function openList() {
  const today = day === tomorrow(new Date()) ? "Mai " + dayOf(day).vi : big(dayOf(day).vi), rows = [];
  const row = (id, words, done) => {
    const state = make("span", { className: "done" }), node = make("button", { type: "button" }, make("span", { className: "pic", innerHTML: PICTURES[id] }), make("b", { textContent: words }), state);
    const mark = on => { node.setAttribute("aria-pressed", on); state.textContent = on ? done : ""; };
    node.addEventListener("click", () => {
      mark(node.getAttribute("aria-pressed") !== "true");
      const ready = rows.every(other => other.getAttribute("aria-pressed") === "true");
      $("ask").replaceChildren(...(ready ? ["Tới ba mẹ. Hỏi đúng một câu:", line("Còn thiếu gì không con?")] : ["Vô cặp món nào, con bấm món đó."]));
      if (ready) $("close").scrollIntoView({ block: "nearest" });
    });
    mark(false);
    rows.push(node);
    return make("li", {}, node);
  };
  $("sheet-title").textContent = today;
  $("sheet-subjects").textContent = big(names(plan().subjects) || "danh sách của con");
  $("carry").replaceChildren(...carry(plan()).map(id => row(id, is(id), "Trong cặp rồi")), row("dan", "Coi lại lời cô dặn", "Coi rồi"));
  $("ask").textContent = "Vô cặp món nào, con bấm món đó.";
  if (!$("sheet").open) $("sheet").showModal();
}
// opened from a saved link: tomorrow's list right away, or the place to fill it in
function arrive() {
  week = fromHash(location.hash);
  day = nextSchoolDay(new Date(), week);
  drawList();
  if (week[day] && carry(plan()).length) openList(); else if (toHash(week)) {
    history.scrollRestoration = "manual"; // or a reload may jump back to where the page was before
    $("make-list").scrollIntoView();
  }
}
$("make-list").hidden = $("jump").hidden = false;
$("open").addEventListener("click", openList);
$("close").addEventListener("click", () => $("sheet").close());
$("to-list").addEventListener("click", () => { $("make-list").scrollIntoView(); $("days").querySelector("[aria-pressed=true]").focus({ preventScroll: true }); });
$("keep-link").addEventListener("click", async () => {
  try {
    if (navigator.share) return await navigator.share({ title: "Để con soạn cặp", url: location.href });
    await navigator.clipboard.writeText(location.href);
    $("kept").textContent = "Chép link rồi đó. Dán vô Zalo, gửi cho chính mình.";
  } catch (error) {
    if (error.name !== "AbortError") $("kept").textContent = "Máy này chưa gửi được. Ba mẹ lưu trang này lại giùm con nha.";
  }
});
addEventListener("hashchange", arrive);
arrive();

shareButton({ title: "Để con soạn cặp", text: "Mai đi học, để con tự soạn cặp nha. Chơi thử trước nè:", url: "https://yencafeday.com/nha-co-con/soan-cap/" });
