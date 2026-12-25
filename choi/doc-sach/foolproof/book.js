// Foolproof: make a dull story explode with three tricks, then recognise the same tricks in other posts.
import { element, hold, show, shuffle } from "/choi/doc-sach/sach.js";
import { POSTS, bowl, calm, hero } from "./art.js";

const TRICKS = [
  { name: "Giật gân", before: "SỐC!!!", by: "Gà", post: "KHÔNG THỂ TIN NỔI! Gà vừa làm chuyện động trời!!!", truth: "Gà đẻ trứng." },
  { name: "Mượn chuyên gia", before: "Chuyên gia xác nhận:", by: "Tiệm cà rốt", post: "Giáo sư Thỏ nói: cà rốt tiệm này ngon nhất xóm.", truth: "Tiệm này của Thỏ." },
  { name: "Đổ thừa", after: "Hết nước là tại nó!", by: "Vịt", post: "Mưa hoài vậy? Tại ếch kêu chứ ai!", truth: "Tới mùa thì mưa thôi." },
  { name: "Bắt chọn phe", after: "Không chia sẻ là không thương mèo!", by: "Tiệm nón", post: "Ai không đội nón là không yêu xóm mình!", truth: "Đầu trần vẫn yêu xóm được." },
  { name: "Hối cho gấp", after: "Coi liền kẻo xóa!", by: "Tiệm bánh", post: "Chỉ còn 5 phút! Mua liền, khỏi nghĩ!", truth: "Mai bánh vẫn bán." }
];
const PLAIN = { name: "Không có chiêu", by: "Bảng tin xóm", post: "Mai xe rác tới sớm, 6 giờ sáng.", truth: "Tin nhạt, mà đủ xài." };
const NEED = 3;
let used = new Set();
let queue = [];
let turn = 0;
let hits = 0;

const names = [...TRICKS, PLAIN].map(trick => trick.name);
element("chips").innerHTML = TRICKS.map(trick => `<button type="button" aria-pressed="false">${trick.name}</button>`).join("");
element("answers").innerHTML = names.map(name => `<button type="button">${name}</button>`).join("");
const chips = [...element("chips").children];
const answers = [...element("answers").children];

function write() {
  const picked = TRICKS.filter((_, at) => used.has(at));
  const story = picked.some(trick => trick.name === "Giật gân") ? "MÈO UỐNG NƯỚC!" : "Mèo uống nước.";
  element("headline").textContent = [...picked.map(trick => trick.before), story, ...picked.map(trick => trick.after)].filter(Boolean).join(" ");
  element("crowd").textContent = ["Chưa ai thèm coi.", "Vịt ghé coi thử.", "Nửa xóm đang bu lại.", "Cả xóm bu vô coi mèo uống nước!"][Math.min(used.size, NEED)];
  element("news").dataset.loud = used.size; // the panel gets as loud as the headline
  element("news").style.setProperty("--loud", Math.min(used.size, NEED));
  chips.forEach((chip, at) => chip.setAttribute("aria-pressed", String(used.has(at))));
  element("publish").hidden = used.size < NEED;
  if (used.size >= NEED) element("publish").scrollIntoView({ block: "nearest" }); // below the fold on a small phone
}

function pose() {
  const item = queue[turn];
  element("by").textContent = item.by;
  element("post").textContent = item.post;
  element("post-art").innerHTML = POSTS[names.indexOf(item.name)];
  element("met").dataset.loud = 3; // every post shouts at first, the plain one too: loudness is no hint
  element("count").textContent = `Tin ${turn + 1}/${queue.length}`;
  answers.forEach(button => { button.disabled = false; button.className = ""; });
  element("answers").hidden = false;
  element("reply").hidden = element("next").hidden = true;
  show("spot", "post");
}

function start() {
  used = new Set();
  write();
  show("write", "write-title");
}

chips.forEach((chip, at) => chip.addEventListener("click", () => {
  if (!used.delete(at)) used.add(at);
  write();
}));
element("publish").addEventListener("click", () => {
  // Three of the reader's own tricks, and one plain post that uses none.
  queue = shuffle([...shuffle([...used]).slice(0, NEED).map(at => TRICKS[at]), PLAIN]);
  turn = hits = 0;
  pose();
});
answers.forEach((button, at) => button.addEventListener("click", () => {
  const item = queue[turn];
  const right = names[at] === item.name;
  if (right) hits++;
  element("answers").hidden = true;
  element("met").dataset.loud = 0;
  element("reply").textContent = `${right ? "Trúng" : "Trật"}. ${item.name}. ${item.truth}`;
  element("next").textContent = turn + 1 < queue.length ? "Tin kế" : "Rồi sao nữa?";
  element("reply").hidden = element("next").hidden = false;
  hold();
  element("next").focus({ preventScroll: true });
}));
element("next").addEventListener("click", () => {
  turn++;
  if (turn < queue.length) return pose();
  element("end-title").textContent = `Nhận ra ${hits} trên ${queue.length} tin.`;
  element("result").textContent = "Ba chiêu trong đó, chính bạn mới xài cho con mèo uống nước.";
  show("end", "end-title");
});
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("news-art").innerHTML = bowl;
element("hero").innerHTML = hero;
element("calm").innerHTML = calm;
