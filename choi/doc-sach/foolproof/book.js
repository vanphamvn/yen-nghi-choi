// Foolproof: make a dull story explode with three tricks, then recognise the same tricks in other posts.
import { element, hold, leaves, show, shuffle } from "/choi/doc-sach/sach.js";
import { SHEETS } from "/choi/tin-hay-xao/art.js";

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
  chips.forEach((chip, at) => chip.setAttribute("aria-pressed", String(used.has(at))));
  const waiting = element("publish").hidden;
  element("publish").hidden = used.size < NEED;
  if (waiting && used.size >= NEED) element("publish").scrollIntoView({ block: "nearest" }); // below the fold on a small phone
}

function pose() {
  const item = queue[turn];
  element("by").textContent = item.by;
  element("post").textContent = item.post;
  element("count").textContent = `Tin ${turn + 1}/${queue.length}`;
  element("leaves").innerHTML = leaves(queue.length, turn);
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
  element("reply").textContent = `${right ? "Trúng" : "Trật"}. ${item.name}. ${item.truth}`;
  element("leaves").innerHTML = leaves(queue.length, turn + 1);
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
element("news-art").innerHTML = `<svg viewBox="0 0 320 130" aria-hidden="true"><path d="M0 112h320v18H0z" fill="#cbbd98"/><path d="M118 14l5-13 15 11h44l15-11 5 13q12 60-42 64-54-4-42-64z" fill="#b3682d"/><path d="M134 38q8 7 16 0M170 38q8 7 16 0" stroke="#171a1c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M155 52h10l-5 6z" fill="#6a2028"/><path d="M153 60h14v18q-7 9-14 0z" fill="#e07f7f"/><path d="M104 74h112l-13 38h-86z" fill="#2f5f8f"/><ellipse cx="160" cy="75" rx="56" ry="9" fill="#a9c4e2"/><text x="160" y="102" font-size="17" font-weight="700" text-anchor="middle" fill="#fffdf6">Nước</text></svg>`;
element("hero").innerHTML = SHEETS.CT1[0].replace("0 0 320 150", "0 0 320 150\" preserveAspectRatio=\"xMinYMid slice");
