// Range: learn to rock a hammock, then meet three stuck things that nobody explains. The same rocking frees them all.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { setScene } from "/choi/truyen-tranh/truyen-tranh.js";
import { PLACE, picture, hero, frames } from "./art.js";

const ENOUGH = 6; // moves to the other side
const PLACES = [
  { id: "hammock", where: "Nhà Vịt", words: "Vịt con chưa chịu ngủ.", tip: "Đưa võng qua trái, rồi qua phải.", same: "Qua rồi thì phải lại chớ.", going: ["Vịt con mở mắt thao láo.", "Vịt con ngáp một cái.", "Hai mắt sụp xuống rồi…"], done: "Vịt con ngủ rồi. Bạn biết đưa võng rồi đó!", next: "Qua vườn Thỏ" },
  { id: "radish", where: "Vườn của Thỏ", words: "Thỏ nhổ hoài không lên.", tip: "Ở đây không ai chỉ. Bạn làm sao?", same: "Nghiêng một bên hoài, nó vẫn nằm đó.", going: ["Ủa, đất nứt ra kìa.", "Củ cải lung lay rồi!", "Sắp lên, sắp lên…"], pull: "Kéo thẳng: củ cải kéo ngược lại.", done: "Lên rồi! Rùa đang ngủ ở dưới cũng lên theo.", next: "Ra đường coi" },
  { id: "cart", where: "Ngoài đường", words: "Xe của Chó lún sình.", tip: "Cũng không ai chỉ. Bạn làm sao?", same: "Đẩy một phía hoài, bánh xe cứ quay.", going: ["Xe nhúc nhích được chút.", "Bánh xe leo lên một nửa rồi!", "Thêm chút nữa thôi…"], pull: "Kéo mạnh: xe lún sâu thêm.", done: "Xe vọt lên, chạy luôn. Chó rượt theo: “Ê, chờ!”", next: "Về quán" },
  { id: "drawer", where: "Quán Yên", words: "Mèo kéo hộc tủ không ra.", tip: "Vẫn không ai chỉ.", same: "Lệch một bên, hộc tủ còn kẹt hơn.", going: ["Nghe cái cụp.", "Hở ra được một khe!", "Có gì sáng sáng ở trong…"], pull: "Kéo mạnh: cả cái tủ đi theo.", done: "Mở rồi! Ra là hai mươi cái muỗng quán tìm cả tháng.", next: "Xong hết rồi" }
];
let at = 0;
let side = 0; // -1 left, 1 right
let moves = 0;
let pulls = 0;
let pulled = 0; // pulls in all places
let hinted = false;
let done = false;

function arrive() {
  const place = PLACES[at];
  side = moves = pulls = 0;
  done = false;
  element("where").textContent = place.where;
  element("count").textContent = `Chỗ ${at + 1}/${PLACES.length}`;
  element("art").innerHTML = picture(place.id, false);
  element("swing").className = "swing " + place.id;
  setScene(element("swing"), PLACE[place.id].place, PLACE[place.id]);
  element("words").textContent = place.words;
  element("tip").textContent = place.tip;
  element("moves").hidden = false;
  element("pull").hidden = !place.pull;
  element("next").hidden = true;
  pose();
  show("place", "words");
}

function pose(strain = false) {
  const style = element("swing").style;
  style.setProperty("--side", side);
  style.setProperty("--moves", moves);
  element("swing").classList.remove("strain");
  if (strain) { void element("swing").offsetWidth; element("swing").classList.add("strain"); }
}

function rock(way) {
  if (done) return;
  const place = PLACES[at];
  if (way === side) { element("tip").textContent = place.same; return; }
  side = way;
  moves++;
  if (moves === ENOUGH) return finish();
  pose();
  if (moves > 1) element("tip").textContent = place.going[Math.floor((moves - 2) / 2)] ?? place.going[2];
}

function pull() {
  if (done || !PLACES[at].pull) return;
  pulls++;
  pulled++;
  if (pulls >= 3) hinted = true;
  element("tip").textContent = pulls >= 3 ? "Kéo thẳng hoài không ăn thua. Nhớ cái võng hông?" : PLACES[at].pull;
  pose(true);
}

function finish() {
  const place = PLACES[at];
  done = true;
  drag = null;
  element("art").innerHTML = picture(place.id, true);
  element("swing").classList.add("still");
  if (PLACE[place.id].over) setScene(element("swing"), PLACE[place.id].place, { ...PLACE[place.id], tint: PLACE[place.id].over });
  side = 0;
  pose();
  element("words").textContent = place.done;
  element("tip").textContent = "";
  element("moves").hidden = true;
  const next = element("next");
  next.hidden = false;
  next.textContent = place.next;
  hold();
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: "nearest" });
}

// Rocking with a finger: every clear turn to the other side counts once. Up is a straight pull.
let drag = null;
const art = element("art");
art.addEventListener("pointerdown", event => {
  if (done || event.button || !event.isPrimary || element("left").getAttribute("aria-disabled")) return;
  art.setPointerCapture(event.pointerId);
  drag = { x: event.clientX, y: event.clientY, way: 0, pulled: false };
});
art.addEventListener("pointermove", event => {
  if (!drag || !event.isPrimary) return;
  const far = event.clientX - drag.x;
  if (Math.sign(far) === drag.way) drag.x = event.clientX; // still going the same way: measure the turn from here
  else if (Math.abs(far) > 24) { drag.way = Math.sign(far); drag.x = event.clientX; rock(drag.way); }
  if (drag && !drag.way && !drag.pulled && drag.y - event.clientY > 44) { drag.pulled = true; pull(); }
});
for (const name of ["pointerup", "pointercancel"]) art.addEventListener(name, () => { drag = null; });
element("left").addEventListener("click", () => rock(-1));
element("right").addEventListener("click", () => rock(1));
element("pull").addEventListener("click", pull);

element("next").addEventListener("click", () => {
  if (++at < PLACES.length) return arrive();
  element("result").textContent = hinted ? "Củ cải, chiếc xe, hộc tủ: có lúc phải nhắc cái võng thì bạn mới nhớ ra."
    : pulled ? "Củ cải, chiếc xe, hộc tủ: đâu ai chỉ. Bạn kéo thử, không được thì đổi qua lắc như đưa võng."
      : "Củ cải, chiếc xe, hộc tủ: đâu ai chỉ. Bạn mang chiêu đưa võng qua xài luôn.";
  element("end").querySelector("details").open = false;
  show("end", "end-title");
});
function start() { at = pulled = 0; hinted = false; arrive(); }
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = hero;
element("frames").innerHTML = frames;
