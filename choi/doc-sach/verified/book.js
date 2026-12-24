// Verified: inspecting a page from the inside only shows what it says about itself. Leaving it is the way through.
// The second page is ugly and honest, so "pretty means fake" is not the lesson.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { MARKS, hero, small } from "./art.js";

const PAGES = [
  {
    look: "shiny", address: "vien-dep.xom", ask: "Trang này tin được không? Soi thử đi.", name: "Viện Nghiên Cứu Dép", claim: "Ban đêm dép tự đi lạc. Mua dây cột dép của Viện!",
    spots: [["Giải thưởng", "Giải Viện Xuất Sắc. Viện trao cho Viện."], ["Chuyên gia", "Mười hai chuyên gia. Ai cũng đeo kính."], ["Số liệu", "97,3% dép đồng ý."], ["Liên hệ", "Có địa chỉ, có luôn giờ ăn trưa."]],
    outside: [["Bảng tin xóm", "Viện Dép mới mở. Chủ là tiệm bán dây cột dép."], ["Rùa ở thư viện", "Tìm hết kệ, không thấy ai ghi dép biết đi."], ["Chó nhà bên", "Dép hả? Tôi tha đó."]],
    real: false, right: "Phải rồi. Viện bán dây, chó tha dép.", wrong: "Khoan. Chó vừa nhận là nó tha dép mà."
  },
  {
    look: "plain", address: "oc-sen-di-bo.xom", ask: "Còn trang này? Xấu dữ.", name: "CAU LAC BO OC SEN", claim: "Chu nhat nay di bo quanh ho. 7 gio sang. Khoi dong tien.",
    spots: [["Hình", "Hình bị lộn ngược."], ["Chữ", "Quên bỏ dấu hết trơn."]],
    outside: [["Rùa ở thư viện", "Có dán lịch đó: chủ nhật, 7 giờ."], ["Gà", "Tuần rồi tôi đi. Về trễ, tại đi với ốc sên."], ["Bảng tin xóm", "Chủ nhật, 7 giờ: ốc sên đi bộ quanh hồ."]],
    real: true, right: "Đúng vậy. Trang xấu, mà chuyện thiệt.", wrong: "Oan cho ốc sên. Ba chỗ đều nói giống nhau mà."
  }
];
let at = 0;
let seen = new Set();
let looked = 0;
let hits = 0;

function status() {
  const { spots } = PAGES[at];
  return seen.size === spots.length ? `Soi hết ${seen.size} chỗ rồi. Vẫn chỉ có trang này nói về trang này.` : "Chạm vào chỗ nào muốn soi.";
}

function open() {
  const page = PAGES[at];
  seen = new Set();
  element("site-title").textContent = page.ask;
  element("address").textContent = page.address;
  element("browser").className = "browser " + page.look;
  element("web").innerHTML = `<span class="mark" aria-hidden="true">${MARKS[page.look]}</span><h2>${page.name}</h2><p>${page.claim}</p><div class="spots">${page.spots.map(([name]) => `<button type="button">${name}</button>`).join("")}</div>`;
  [...element("web").querySelectorAll("button")].forEach((button, spot) => button.addEventListener("click", () => {
    if (!seen.has(spot)) looked++;
    seen.add(spot);
    button.classList.add("seen");
    element("found").textContent = page.spots[spot][1] + (seen.size === page.spots.length ? " " + status() : "");
  }));
  element("found").textContent = status();
  show("site", "site-title");
}

function leave() {
  const { look, address, name } = PAGES[at];
  element("mini").innerHTML = `<div class="browser ${look}"><b class="address">${address}</b><div class="web"><span class="mark">${MARKS[look]}</span><h2>${name}</h2></div></div>`.replace(/(<\/?)h2/g, "$1strong");
  element("voices").innerHTML = PAGES[at].outside.map(([name, says]) => `<div class="voice"><p><b>${name}</b>${says}</p></div>`).join("");
  element("trust").hidden = false;
  element("reply").hidden = element("next").hidden = true;
  show("outside", "outside-title");
}

function answer(trust) {
  const page = PAGES[at];
  if (trust === page.real) hits++;
  element("trust").hidden = true;
  element("reply").textContent = trust === page.real ? page.right : page.wrong;
  element("next").textContent = at + 1 < PAGES.length ? "Trang kế" : "Rồi sao nữa?";
  element("reply").hidden = element("next").hidden = false;
  hold();
  element("next").focus({ preventScroll: true });
}

function start() {
  at = looked = hits = 0;
  open();
}

element("next").addEventListener("click", () => {
  at++;
  if (at < PAGES.length) return open();
  element("end-title").textContent = "Ra ngoài mới thấy rõ.";
  element("result").textContent = (looked ? `Soi trong trang ${looked} chỗ, toàn nghe nó tự kể. ` : "Khỏi soi trong trang luôn. Lẹ ghê. ") + `Ra ngoài hỏi thì đoán đúng ${hits} trên 2 trang.`;
  show("end", "end-title");
});
element("leave").addEventListener("click", leave);
element("yes").addEventListener("click", () => answer(true));
element("no").addEventListener("click", () => answer(false));
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = hero;
element("small").innerHTML = small;
