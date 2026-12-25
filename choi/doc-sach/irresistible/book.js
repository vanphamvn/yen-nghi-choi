// Irresistible: a feed with no last item, then the same feed with a stop you place yourself.
import { element, show } from "/choi/doc-sach/sach.js";
import { THINGS, hero, running, resting } from "./art.js";

const WHO = ["Con mèo hàng xóm", "Cái quạt trần", "Một con ốc sên", "Chậu xương rồng", "Cái nón bảo hiểm", "Con gà lầu ba", "Cây dù để quên", "Nồi cơm nhà bên", "Đôi dép số 38", "Con thạch sùng"];
const DID = ["vừa thắng giải ngủ nhanh nhất hẻm.", "đứng im 40 phút, không nói lý do.", "xếp hàng mua trà đá hai lần.", "đòi đổi tên thành Thứ Bảy.", "học bơi trong tô canh.", "bị bắt gặp đang đọc thực đơn.", "tuyên bố nghỉ hè sớm.", "kể chuyện ma cho cây bàng.", "chụp hình thẻ, ảnh nào cũng cười.", "tính mở tiệm cắt tóc.", "đi lạc trong cái tủ lạnh."];
const MORE = ["Phần 2 ở ngay dưới.", "Đoạn cuối mới hay.", "Xem tới cuối nha.", "Còn nữa.", "Chưa hết đâu.", "Kéo xuống coi tiếp.", "Bất ngờ ở món sau."];
const STEP = 208; // card height plus gap, as in book.css
const POOL = 8; // cards that exist at once, however far you go
const STOP_AT = 7;

const feed = element("feed");
const posts = element("posts");
posts.innerHTML = '<article class="post"></article>'.repeat(POOL);
const cards = [...posts.children];
let end = Infinity; // how many items before the stop
let stopWords = "";
let deepest = 0;
let drawn = [];

function draw() {
  const top = Math.max(0, Math.floor(feed.scrollTop / STEP) - 1);
  deepest = Math.max(deepest, Math.min(end, Math.floor((feed.scrollTop + feed.clientHeight * .7) / STEP) + 1));
  const length = end === Infinity ? deepest + 60 : end + 1;
  posts.style.height = length * STEP + 8 + "px";
  for (let at = top; at < top + POOL; at++) {
    const slot = at % POOL;
    if (drawn[slot] === at) continue;
    drawn[slot] = at;
    const card = cards[slot];
    card.hidden = at >= length;
    card.classList.toggle("stop", at === end);
    card.style.transform = `translateY(${at * STEP + 8}px)`;
    card.innerHTML = at === end ? `<p>${stopWords}.<br>Dừng ở đây.</p>`
      : `<span class="pic">${THINGS[at % THINGS.length]}</span><p>${WHO[at % WHO.length]} ${DID[at % DID.length]}<small>${MORE[at % MORE.length]}</small></p>`;
  }
}

function scroll(title, button) {
  deepest = 0;
  drawn = [];
  element("scroll-title").textContent = title;
  element("phone").classList.toggle("bounded", end !== Infinity);
  element("stop").textContent = button;
  show("scroll", "scroll-title");
  feed.scrollTop = 0;
  draw();
}

function endless() {
  end = Infinity;
  scroll("Lướt tới món cuối cùng nha.", "Thôi, dừng");
}

feed.addEventListener("scroll", draw, { passive: true });
// Space and the arrow keys already scroll a focused region in most browsers. Safari needs help.
feed.addEventListener("keydown", event => {
  const by = { ArrowDown: STEP, ArrowUp: -STEP, PageDown: STEP * 2, PageUp: -STEP * 2, " ": STEP * 2 }[event.key];
  if (!by) return;
  event.preventDefault();
  feed.scrollTop += by;
});
element("stop").addEventListener("click", () => {
  if (end === Infinity) {
    element("choose-title").textContent = deepest > 3 ? `Đã qua ${deepest} món. Phía dưới vẫn còn.` : "Mới vài món. Phía dưới còn hoài.";
    return show("choose", "choose-title");
  }
  element("end-title").textContent = "Lần này có chỗ dừng.";
  element("result").textContent = `“${stopWords}”: bạn vừa tự đặt cái đó. Bảng tin thì không tự có.`;
  show("end", "end-title");
});
[...element("stops").children].forEach(button => button.addEventListener("click", () => {
  stopWords = button.textContent;
  end = STOP_AT;
  scroll("Lướt lại đi. Lần này có đáy.", "Úp máy xuống");
}));
element("begin").addEventListener("click", endless);
element("again").addEventListener("click", endless);
element("hero").innerHTML = hero;
element("running").innerHTML = running;
element("resting").innerHTML = resting;
