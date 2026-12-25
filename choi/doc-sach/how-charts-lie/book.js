// How Charts Lie: bend two charts without changing a number, then see them opened up again.
import { element, show } from "/choi/doc-sach/sach.js";
import { createPanel } from "/choi/truyen-tranh/truyen-tranh.js";
import { MARKS, cups, hero, wholeCups, wholeMarks } from "./art.js";

let hidden = new Set();
const panels = [createPanel(element("whole-cups")), createPanel(element("whole-marks"))];

const ratio = base => (100 - base) / (98 - base);

function pull() {
  const base = Number(element("base").value);
  const looks = ratio(base);
  element("cups-chart").innerHTML = cups(base);
  element("base-out").textContent = base;
  element("toad-says").textContent = looks < 1.08 ? "Chán. Nhìn y chang nhau." : looks < 2 ? "Được à nha. Kéo thêm chút!" : looks === 2 ? "Đó! Nhìn gấp đôi rồi!" : "Gấp ba luôn! Càng tốt!";
  element("post-cups").hidden = looks < 2;
}

function fold() {
  const left = MARKS.filter((_, at) => !hidden.has(at)).map(([, mark]) => mark);
  const rising = left.every((mark, at) => at === 0 || mark > left[at - 1]);
  [...element("months").children].forEach((button, at) => {
    button.setAttribute("aria-pressed", String(hidden.has(at)));
    button.setAttribute("aria-label", `${MARKS[at][0]}: ${MARKS[at][1]} điểm${hidden.has(at) ? ", đã gấp" : ""}`);
  });
  element("duck-says").textContent = left.length < 3 ? "Gấp dữ vậy? Chừa ba tháng đi." : rising ? "Đẹp! Nhìn toàn thấy lên." : hidden.size ? "Còn khúc rớt kìa. Gấp nữa đi." : "Chạm vào tháng nào muốn giấu.";
  element("post-marks").hidden = !rising || left.length < 3;
}

function start() {
  element("base").value = 0;
  hidden = new Set();
  pull();
  fold();
  show("cups", "cups-title");
}

element("months").innerHTML = MARKS.map(([month, mark]) => `<button type="button"><i style="--k:${mark / 10}"><b>${mark}</b></i><span>${month}</span></button>`).join("");
[...element("months").children].forEach((button, at) => button.addEventListener("click", () => {
  if (!hidden.delete(at)) hidden.add(at);
  fold();
}));
element("base").addEventListener("input", pull);
element("post-cups").addEventListener("click", () => show("marks", "marks-title"));
element("post-marks").addEventListener("click", () => {
  element("end-title").textContent = "Không số nào sai hết.";
  element("result").textContent = `Bạn đâu có sửa số nào. Chỉ cho cột bắt đầu từ ${element("base").value}, rồi giấu ${hidden.size} tháng. Mở hết ra thì vầy nè.`;
  show("end", "end-title");
  // first what was posted, then the whole of it
  panels[0].show(wholeCups(Number(element("base").value)));
  panels[1].show(wholeMarks(new Set(hidden)));
  setTimeout(() => panels.forEach(panel => panel.open(1100)), 500);
});
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = hero;
