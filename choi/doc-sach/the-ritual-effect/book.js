// The Ritual Effect: tea with Mèo is grey until the two of you invent a silly way to drink it.
// The next morning you do it again, and then Vịt comes and simply drinks.
import { element, hold, leaves, show } from "/choi/doc-sach/sach.js";
import { FACES } from "/choi/tin-hay-xao/art.js";

const MORNINGS = 4;
const MOVES = [
  { id: "go", name: "Gõ ly ba cái", short: "gõ ly", first: "Cốc, cốc, cốc. Mèo gõ theo, lệch một nhịp." },
  { id: "xoay", name: "Xoay ly một vòng", short: "xoay ly", first: "Mèo xoay lẹ quá, trà văng lên mũi." },
  { id: "chao", name: "Cúi chào ly trà", short: "cúi chào", first: "Mèo cúi sâu quá, râu chấm vô trà." },
  { id: "nap", name: "Đội nắp lên đầu", short: "đội nắp", first: "Mèo đội cái nắp, ngồi im re cho khỏi rớt." }
];
let morning = 0;
let mine = []; // the two moves you chose, in your order
let done = 0; // how many of them you did this morning
let taught = false;

const at = (x, y, scale, inner) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
const cup = (x, fill) => at(x, 122, 1, `<g class="cup"><path d="M17 -27q17-2 15 9t-19 8" fill="none" stroke="${fill}" stroke-width="5"/><path d="M-20 -32h40l-5 32h-30z" fill="${fill}"/><path d="M-19 -26h38l-1 6h-36z" fill="#ffffff55"/></g>`);
// A lid lies on its cup; for "nap" it flies to the head named by --x and --y.
const lid = (x, headX, headY) => at(x, 90, 1, `<g class="lid" style="--x:${headX - x}px;--y:${headY - 90}px"><path d="M-23 0q23-15 46 0z" fill="#40561f"/><circle cy="-9" r="4" fill="#40561f"/></g>`);
const friend = (name, x, shirt) => at(x, 0, 1, `<path d="M-32 126q0-38 32-38t32 38z" fill="${shirt}"/>`) + at(x, 66, 1.35, `<g class="head">${FACES[name]}</g>`);

function scene(move = "", duck = false) {
  return `<svg viewBox="0 0 320 150" data-move="${move}" aria-hidden="true"><path d="M-400-300h1120v900H-400z" fill="#f3d68c"/><path d="M118 10h66v58h-66z" fill="#fffdf6"/><path d="M123 15h56v48h-56z" fill="#a9c4e2"/><circle cx="151" cy="44" r="14" fill="#e58b4a"/><path d="M123 52q28-12 56 0v11h-56z" fill="#7d8f3a"/><path d="M151 15v48" stroke="#fffdf6" stroke-width="4"/>`
    + friend("cat", 252, "#a3202b") + (duck ? friend("duck", 48, "#3f6f9a") : "")
    + `<path d="M-400 116h1120v300H-400z" fill="#b3682d"/><path d="M-400 116h1120v5H-400z" fill="#d08a4c"/>`
    + (duck ? cup(48, "#8fb3d4") : "") + cup(118, "#6a2028") + cup(190, "#fffdf6")
    + (duck ? lid(48, 48, 44) : "") + lid(118, 118, -40) + lid(190, 252, 42)
    + `<g class="knock" font-size="17" font-weight="700" fill="#6a2028" text-anchor="middle"><text x="96" y="76">cốc</text><text x="152" y="84">cốc</text><text x="206" y="74">cốc</text></g></svg>`;
}
const draw = move => { element("art").innerHTML = scene(move, morning === 3); };
const move = id => MOVES.find(item => item.id === id);
const colour = level => { element("page").dataset.colour = level; };

// On a small phone the new button can be below the fold.
function offer(words) {
  element("moves").hidden = true;
  element("next").textContent = words;
  element("next").hidden = false;
  hold();
  element("next").focus({ preventScroll: true });
  element("next").scrollIntoView({ block: "nearest" });
}

function buttons(list, pick) {
  element("moves").innerHTML = list.map(words => `<button class="option" type="button">${words}</button>`).join("");
  [...element("moves").children].forEach((button, index) => button.addEventListener("click", () => pick(index, button)));
  element("moves").hidden = false;
}

function wake() {
  done = 0;
  element("count").textContent = `Sáng ${morning + 1}/${MORNINGS}`;
  element("leaves").innerHTML = leaves(MORNINGS, morning);
  element("note").textContent = ["", "", "", "Mèo nhìn bạn. Thấy thiếu thiếu sao á."][morning];
  element("words").textContent = [
    "Trà nè. Rót, uống, xong.",
    "Bữa nay bày trò đi. Trước khi uống thì làm gì?",
    "Mèo chờ sẵn rồi. Làm y như hôm qua ha?",
    "Vịt ghé chơi, cầm ly uống cái ực."
  ][morning];
  element("next").hidden = true;
  element("moves").hidden = true;
  draw("");
  if (morning === 0) { element("next").textContent = "Uống cho xong"; element("next").hidden = false; }
  if (morning === 1 || morning === 2) buttons(MOVES.map(({ name }) => name), doMove);
  if (morning === 3) buttons(["Khoan! Chỉ Vịt đã", "Kệ, uống luôn"], guest);
  show("tea", "words");
}

function doMove(index, button) {
  const now = MOVES[index];
  if (button.getAttribute("aria-pressed") === "true") return;
  if (morning === 2 && mine[done] !== now.id) {
    element("note").textContent = done ? `Mèo: “Khoan, còn ${move(mine[done]).short} mà!”` : `Mèo: “Ủa, ${move(mine[done]).short} trước chứ!”`;
    return;
  }
  if (morning === 1) mine.push(now.id);
  done++;
  draw(now.id);
  button.setAttribute("aria-pressed", "true");
  element("note").textContent = morning === 1 ? now.first : done === 1 ? "Mèo làm theo liền, khỏi nhắc." : "Trúng bài. Lần này đều hơn hôm qua.";
  if (done === 2) return offer("Giờ mới uống");
  hold();
  if (morning === 1) element("words").textContent = "Rồi gì nữa? Thêm một trò.";
}

function drink() {
  draw("uong");
  element("words").textContent = ["Ực. Xong.", "Ực. Mèo cười muốn sặc.", "Ực. Hai đứa đặt ly xuống một lượt."][morning];
  element("note").textContent = ["Lát ai hỏi sáng nay làm gì, chắc quên luôn.", "Cũng ly trà đó thôi mà.", "Mèo nói mai uống nữa."][morning];
  colour(morning);
  done = 3;
  offer("Sáng hôm sau");
}

function guest(index) {
  taught = index === 0;
  element("words").textContent = taught ? "Ba đứa làm chung, rồi mới uống." : "Ực. Trà vẫn ngon như thường.";
  element("note").textContent = taught ? "Vịt làm trật tùm lum. Mà đòi mai qua nữa." : "Mèo lén làm một mình dưới gầm bàn.";
  draw(taught ? mine[0] : "uong");
  colour(taught ? 3 : 2);
  done = 3;
  offer("Hết trà rồi");
}

function finish() {
  element("end-title").textContent = taught ? "Ly trà có màu rồi." : "Uống trà thôi mà.";
  element("result").textContent = `Trò của bạn với Mèo: ${move(mine[0]).short}, ${move(mine[1]).short}, rồi mới uống. ` + (taught ? "Giờ Vịt cũng biết." : "Bữa nào làm, bữa nào thôi, cũng được.");
  colour(3);
  show("end", "end-title");
}

function start() {
  morning = 0;
  mine = [];
  colour(0);
  wake();
}

element("next").addEventListener("click", () => {
  if (done < 3) return drink();
  morning++;
  if (morning < MORNINGS) wake(); else finish();
});
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = scene() + scene("nap");
