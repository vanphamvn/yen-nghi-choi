// Verified: inspecting a page from the inside only shows what it says about itself. Leaving it is the way through.
// The second page is ugly and honest, so "pretty means fake" is not the lesson.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { face } from "/choi/tin-hay-xao/art.js";

const PAGES = [
  {
    look: "shiny", address: "vien-dep.xom", ask: "Trang này tin được không? Soi thử đi.", name: "Viện Nghiên Cứu Dép", claim: "Ban đêm dép tự đi lạc. Mua dây cột dép của Viện!",
    spots: [["Giải thưởng", "Giải Viện Xuất Sắc. Viện trao cho Viện."], ["Chuyên gia", "Mười hai chuyên gia. Ai cũng đeo kính."], ["Số liệu", "97,3% dép đồng ý."], ["Liên hệ", "Có địa chỉ, có luôn giờ ăn trưa."]],
    outside: [["board", "Bảng tin xóm", "Viện Dép mới mở. Chủ là tiệm bán dây cột dép."], ["turtle", "Rùa ở thư viện", "Tìm hết kệ, không thấy ai ghi dép biết đi."], ["dog", "Chó nhà bên", "Dép hả? Tôi tha đó."]],
    real: false, right: "Phải rồi. Viện bán dây, chó tha dép.", wrong: "Khoan. Chó vừa nhận là nó tha dép mà."
  },
  {
    look: "plain", address: "oc-sen-di-bo.xom", ask: "Còn trang này? Xấu dữ.", name: "CAU LAC BO OC SEN", claim: "Chu nhat nay di bo quanh ho. 7 gio sang. Khoi dong tien.",
    spots: [["Hình", "Hình bị lộn ngược."], ["Chữ", "Quên bỏ dấu hết trơn."]],
    outside: [["turtle", "Rùa ở thư viện", "Có dán lịch đó: chủ nhật, 7 giờ."], ["hen", "Gà", "Tuần rồi tôi đi. Về trễ, tại đi với ốc sên."], ["board", "Bảng tin xóm", "Chủ nhật, 7 giờ: ốc sên đi bộ quanh hồ."]],
    real: true, right: "Đúng vậy. Trang xấu, mà chuyện thiệt.", wrong: "Oan cho ốc sên. Ba chỗ đều nói giống nhau mà."
  }
];
const BOARD = '<svg viewBox="0 0 68 68"><path d="M20 30v34M48 30v34" stroke="#7a4a26" stroke-width="5"/><rect x="8" y="12" width="52" height="34" rx="3" fill="#b3682d"/><path d="M15 18h17v21H15zM37 18h16v13H37z" fill="#fffdf6"/></svg>';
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
  element("web").innerHTML = `<span class="mark" aria-hidden="true"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="${page.look === "shiny" ? "#f0c14b" : "#c9c3b2"}"/><path d="M22 46q-6-16 0-30 8-6 13 0 5 14 0 30-7 5-13 0z" fill="#6a2028"/></svg></span><h2>${page.name}</h2><p>${page.claim}</p><div class="spots">${page.spots.map(([name]) => `<button type="button">${name}</button>`).join("")}</div>`;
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
  element("voices").innerHTML = PAGES[at].outside.map(([who, name, says]) => `<div class="voice"><span class="face" aria-hidden="true">${who === "board" ? BOARD : face(who)}</span><p><b>${name}</b>${says}</p></div>`).join("");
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
element("hero").innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true"><rect x="40" y="18" width="190" height="150" rx="8" fill="#fffdf6"/><path d="M40 26q0-8 8-8h174q8 0 8 8v18H40z" fill="#6a2028"/><circle cx="54" cy="31" r="4" fill="#f0c14b"/><circle cx="68" cy="31" r="4" fill="#fffdf6"/><circle cx="96" cy="88" r="28" fill="#f0c14b"/><path d="M88 106q-7-18 0-36 8-7 15 0 6 18 0 36-8 6-15 0z" fill="#6a2028"/><path d="M138 74h74M138 90h74M138 106h48M60 134h152M60 150h104" stroke="#c9c3b2" stroke-width="7" stroke-linecap="round"/><path d="M196 122h74m-24-24 26 24-26 24" stroke="#40561f" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
