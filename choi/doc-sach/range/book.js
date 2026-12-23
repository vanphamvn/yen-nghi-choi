// Range: learn to rock a hammock, then meet three stuck things that nobody explains. The same rocking frees them all.
import { element, hold, leaves, show } from "/choi/doc-sach/sach.js";
import { face } from "/choi/tin-hay-xao/art.js";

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

const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 4) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const head = (name, x, y, size) => `<g class="cut">${face(name).replace("<svg ", `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" `)}</g>`;
const guest = (name, x, y, shirt, size = 72) => shape(`M${x - 28} 182V${y + 50}q0-22 28-22t28 22v132z`, shirt) + head(name, x, y, size);
const moving = inner => `<g class="move" id="move">${inner}</g>`;
const zed = (x, y) => `<text x="${x}" y="${y}" font-size="24" font-weight="700" fill="#fffdf6">z</text><text x="${x + 18}" y="${y - 16}" font-size="17" font-weight="700" fill="#fffdf6">z</text>`;
const lids = [153, 167].map(x => `<circle cx="${x}" cy="92" r="6" fill="#f0c14b"/>${line(`M${x - 4} 92q4 4 8 0`, "#171a1c", 2)}`).join("");
const wheel = x => `<circle cx="${x}" cy="132" r="19" fill="#171a1c"/><circle cx="${x}" cy="132" r="11" fill="#e3d8bd"/><path d="M${x - 11} 132h22M${x} 121v22" stroke="#171a1c" stroke-width="3"/>`;
const spoon = (x, turn) => `<g transform="translate(${x} 104) rotate(${turn})"><path d="M0 0v-34" stroke="#c4ced2" stroke-width="5"/><ellipse cy="-38" rx="8" ry="11" fill="#dbe6ea"/></g>`;
const SCENES = {
  hammock: over => box(0, 0, 320, 180, over ? "#47525a" : "#c2d5e3") + box(0, 158, 320, 22, "#7d8f3a") + box(30, 0, 20, 164, "#644629") + box(270, 0, 20, 164, "#644629")
    + moving(line("M42 34 92 82M278 34 228 82", "#efe3c8", 4) + shape("M84 74q76 100 152 0z", "#a3202b") + head("duck", 160, 88, 66) + (over ? lids : "") + shape("M96 92q64 24 128 0-22 38-64 38t-64-38z", "#f0c14b")) + (over ? zed(206, 48) : ""),
  radish: over => box(0, 0, 320, 180, "#c2d5e3") + guest("rabbit", 62, over ? 48 : 66, "#a3202b") + moving(over ? "" : line("M176 78q-20-32-40-30M178 78V34M180 78q20-32 42-30", "#40561f", 9) + shape("M142 88q36-24 72 0 4 50-36 88-40-38-36-88z", "#fffdf6") + shape("M142 88q36-24 72 0l-2 14q-34-14-68 0z", "#cf6a7c"))
    + shape("M0 118q80-10 160 0t160 0v62H0z", "#8d5a34") + (over ? shape("M140 118q38 16 76 0l-8 14h-60z", "#5d3a20") + `<g transform="translate(34 14) rotate(12 190 60) scale(.84)">${line("M190 26q-16-18-32-14M192 26V4M194 26q16-18 32-14", "#40561f", 8)}${shape("M160 34q32-20 64 0 2 36-32 66-34-30-32-66z", "#fffdf6")}${shape("M160 34q32-20 64 0l-2 12q-30-12-60 0z", "#cf6a7c")}</g>` + head("turtle", 180, 108, 62) + `<text x="222" y="98" font-size="22" font-weight="700" fill="#6a2028">z</text>` : `<g class="crack">${line("M136 122l-22 12M218 122l24 12M178 124v20", "#5d3a20", 4)}</g>`),
  cart: over => box(0, 0, 320, 180, "#cfd6ac") + box(0, 140, 320, 40, "#b9a37e") + (over ? line("M20 92h44M10 112h36M30 130h40", "#fffdf6", 5) + `<g transform="translate(92 -8)">${cart}</g>` + guest("dog", 54, 80, "#3f6f9a", 60) : guest("dog", 44, 76, "#3f6f9a") + moving(`<g transform="translate(0 8)">${cart}</g>`)) + shape(over ? "M40 160q40-10 80 0t-10 14H50z" : "M86 146q90-16 184 0 16 26-92 26T86 146z", "#6b4a2e"),
  drawer: over => box(0, 0, 320, 180, "#eac3b4") + guest("cat", 58, 72, "#40561f") + `<g id="chest">${box(118, 30, 176, 150, "#8d4d24", 4)}${box(110, 22, 192, 14, "#b3682d", 3)}${box(132, 126, 148, 46, "#b3682d", 3)}<circle cx="206" cy="149" r="6" fill="#f0c14b"/>${box(132, 48, 148, 62, "#3b2114", 3)}`
    + (over ? [[150, -14], [170, 8], [190, -6], [210, 12], [230, -10], [250, 6], [264, 16]].map(([x, turn]) => spoon(x, turn)).join("") : "") + moving(box(over ? 122 : 134, over ? 84 : 50, over ? 168 : 144, over ? 52 : 58, "#c57a45", 3) + `<circle cx="206" cy="${over ? 110 : 79}" r="8" fill="#f0c14b"/>`) + `</g>`
};
const cart = box(96, 74, 134, 44, "#b3682d", 5) + box(96, 74, 134, 9, "#d08a52", 4) + line("M230 86 268 66", "#644629", 8) + [[112, 62], [140, 58], [168, 62], [196, 58], [214, 64], [126, 46], [154, 44], [182, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#7d8f3a"/><path d="M${x - 8} ${y}q8-9 16 0" stroke="#40561f" stroke-width="3" fill="none"/>`).join("") + wheel(126) + wheel(202);
const picture = over => `<svg viewBox="0 0 320 180" class="${PLACES[at].id}">${SCENES[PLACES[at].id](over)}</svg>`;

function arrive() {
  const place = PLACES[at];
  side = moves = pulls = 0;
  done = false;
  element("where").textContent = place.where;
  element("count").textContent = `Chỗ ${at + 1}/${PLACES.length}`;
  element("leaves").innerHTML = leaves(PLACES.length, at);
  element("art").innerHTML = picture(false);
  element("art").classList.remove("still");
  element("words").textContent = place.words;
  element("tip").textContent = place.tip;
  element("moves").hidden = false;
  element("pull").hidden = !place.pull;
  element("next").hidden = true;
  pose();
  show("place", "words");
}

function pose(strain = false) {
  const style = element("art").style;
  style.setProperty("--side", side);
  style.setProperty("--moves", moves);
  element("art").classList.toggle("strain", strain);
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
  element("art").innerHTML = picture(true);
  element("art").classList.add("still");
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
element("hero").innerHTML = picture(false).replace(' id="move"', "");
