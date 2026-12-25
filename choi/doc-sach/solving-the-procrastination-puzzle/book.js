// Solving the Procrastination Puzzle: homework under a blanket. Every "Để mai" grows one more scary part,
// every pull shows what the part really was. The sheet of paper underneath never changes.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { INSTEAD, scene } from "./art.js";

const NIGHTS = [
  { day: "Tối thứ Hai", words: "Bài tập nằm dưới mền. Hình như nó có mắt." },
  { day: "Tối thứ Ba", words: "Bạn đi ăn kem. Kem ngon, mà cứ thấy ai ngó mình. Nó mọc sừng rồi." },
  { day: "Tối thứ Tư", words: "Bạn coi hoạt hình, cười có nửa miệng. Nó mọc thêm đuôi." },
  { day: "Tối thứ Năm", words: "Bạn dọn phòng. Tự nhiên siêng ghê. Giờ nó có răng luôn. Mai nộp rồi." }
];
const PARTS = [
  { name: "mắt", really: "Mắt là hai cái nút áo." },
  { name: "sừng", really: "Sừng là hai cây bút chì." },
  { name: "đuôi", really: "Đuôi là dây sạc." },
  { name: "răng", really: "Răng là cái lược." }
];
const SHEET = "Hết mền rồi. Dưới này có một tờ giấy. Một tờ thôi.";
const NAMED = "Có tên rồi. Vậy là bắt đầu rồi đó.";

let night = 0;  // how often it was put off
let pulled = 0; // how many parts have been explained
let named = false;

function pose(words) {
  const left = night + 1 - pulled;
  element("day").textContent = NIGHTS[night].day;
  element("phong").dataset.shown = left; // the frame gives way to it
  element("instead").innerHTML = pulled ? "" : INSTEAD[night];
  element("art").innerHTML = scene(night, pulled, named);
  element("words").textContent = words;
  element("later").hidden = pulled > 0 || night === 3;
  element("pull").textContent = named ? "Bữa nay vậy thôi" : !left ? "Viết tên lên đó" : pulled ? "Kéo tiếp" : "Kéo mền";
  hold();
}

function later() {
  night++;
  pose(NIGHTS[night].words);
  if (element("later").hidden) element("pull").focus({ preventScroll: true });
}

function pull() {
  if (named) return finish();
  if (pulled > night) {
    named = true;
    return pose(NAMED);
  }
  const part = PARTS[night - pulled++];
  pose(part.really + (pulled > night ? " " + SHEET : ""));
}

function finish() {
  const grown = PARTS.slice(1, night + 1).map(part => part.name);
  element("end-title").textContent = night ? `Bạn nuôi nó thêm ${night} bữa.` : "Nó chưa kịp mọc sừng.";
  element("result").textContent = night ? `Nó mọc thêm ${grown.join(", ")}. Còn tờ giấy thì y như bữa thứ Hai.` : "Bạn kéo mền ngay tối thứ Hai. Thử để tới thứ Năm coi nó ra sao.";
  element("before").innerHTML = scene(night, 0, false);
  element("after").innerHTML = scene(night, night + 1, true);
  document.querySelector("#end details").open = false;
  show("end", "end-title");
}

function start() {
  night = pulled = 0;
  named = false;
  pose(NIGHTS[0].words);
  show("room", "day");
}

element("hero").innerHTML = scene(1, 0, false);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("later").addEventListener("click", later);
element("pull").addEventListener("click", pull);
