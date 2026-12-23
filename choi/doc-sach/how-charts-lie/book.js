// How Charts Lie: bend two charts without changing a number, then see them opened up again.
import { element, show } from "/choi/doc-sach/sach.js";
import { face } from "/choi/tin-hay-xao/art.js";

const CUPS = [["Trà chanh", 98, "#f0c14b"], ["Trà đào", 100, "#e58b4a"]];
const MARKS = [["T9", 8], ["T10", 9], ["T11", 4], ["T12", 6], ["T1", 7]];
const words = (x, y, size, text) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-weight="700" fill="#171a1c">${text}</text>`;
let hidden = new Set();

const ratio = base => (100 - base) / (98 - base);

function cups(base, size = 15) {
  const tallest = 132;
  return `<path d="M44 10V152H306" fill="none" stroke="#47525a" stroke-width="3"/>${words(24, 157, size, base)}` + CUPS.map(([name, count, fill], at) => {
    const height = (count - base) / (100 - base) * tallest;
    return `<rect x="${84 + at * 112}" y="${152 - height}" width="74" height="${height}" fill="${fill}"/>${words(121 + at * 112, 157 + size, size, size > 15 ? name.replace("Trà ", "") : name)}${words(121 + at * 112, 145 - height, size, count)}`;
  }).join("");
}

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

element("months").innerHTML = MARKS.map(([month, mark]) => `<button type="button"><i style="height:${mark * 14}px"><b>${mark}</b></i><span>${month}</span></button>`).join("");
[...element("months").children].forEach((button, at) => button.addEventListener("click", () => {
  if (!hidden.delete(at)) hidden.add(at);
  fold();
}));
element("base").addEventListener("input", pull);
element("post-cups").addEventListener("click", () => show("marks", "marks-title"));
element("post-marks").addEventListener("click", () => {
  element("end-title").textContent = "Không số nào sai hết.";
  element("result").textContent = `Bạn đâu có sửa số nào. Chỉ cho cột bắt đầu từ ${element("base").value}, rồi giấu ${hidden.size} tháng. Mở hết ra thì vầy nè.`;
  element("truth").innerHTML = `<svg viewBox="0 -14 320 204" aria-hidden="true">${cups(0, 28)}</svg><svg viewBox="0 -14 320 204" aria-hidden="true"><path d="M20 10V152H306" fill="none" stroke="#47525a" stroke-width="3"/>${MARKS.map(([month, mark], at) => `<rect x="${32 + at * 55}" y="${152 - mark * 13}" width="42" height="${mark * 13}" fill="#7d8f3a"/>${words(53 + at * 55, 182, 25, month)}${words(53 + at * 55, 145 - mark * 13, 28, mark)}`).join("")}</svg>`;
  show("end", "end-title");
});
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("toad").innerHTML = face("toad");
element("duck").innerHTML = face("duck");
element("hero").innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M48 160V20M48 160H280" stroke="#47525a" stroke-width="5" fill="none"/><path d="M74 92h52v68H74zM146 28h52v132h-52z" fill="#a3202b"/><path d="M34 160q18-9 36 0t36 0 36 0 36 0 36 0 36 0 36 0" stroke="#fffdf6" stroke-width="9" fill="none"/><g transform="translate(250 112) scale(1.5)">${face("toad").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g></svg>`;
