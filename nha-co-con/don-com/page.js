// Để con dọn cơm: wipe the table, one spoon each, how many bowls, one guest more. Everything is in memory only.
// The picture is drawn again after every tap; the buttons over it stay, so the focus stays too.
import { FEW, MANY, START, THINGS, CHANGES, SOUNDS, TABLE, big, say, count, laid, forGuest, verdict, question, sum, countEnglish, countAloud, seats } from "./rules.js";
import { BOWL, STACK, PICTURES, TOP, EMPTY, DIRT, CLOTH, seat, hat, tabletop, tray, middle } from "./art.js";
import { $, make, line, button, stage, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  lau: "Con bấm chỗ nào, chỗ đó sạch. Quẹt ngang cũng được. Chừng 2 tuổi là thử được.",
  muong: "Con bấm, người lớn đếm theo: một, hai, ba. Con chưa cần đếm trúng. Chừng 3 tuổi là thử được.",
  chen: "Con lấy lộn cũng khoan nói. Dọn lên bàn là con tự thấy. Chừng 4 tuổi là thử được.",
  ban: "Con nói mấy cái trước, rồi mới bấm coi. Chừng 5, 6 tuổi là thử được.",
  giay: "Chưa biết viết số thì gạch: mỗi cái chén một gạch. Biết rồi thì viết như ở lớp. Chừng 5, 6 tuổi là thử được.",
  anh: "Người lớn không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử."
};
const EACH = THINGS.filter(it => it.each).map(it => it.id);
let people = START, ask = 0;
let done = new Set(); // step 1: wiped places; step 2: people with a spoon; step 4: things on the table
let bowls = 0, last = ""; // step 3: bowls taken; what the last tap did

const { listen, silence } = voice("/nha-co-con/don-com/tieng/");
const reset = () => { done = new Set(); bowls = 0; last = ""; $("cloth").removeAttribute("style"); };
const { now, speak, show, draw, then: next, open } = stage({ hints: HINTS, paint, silence, reset });
// when no button is left under the words, the focus goes to what the child taps next
const NEXT = { lau: "#wipe", muong: "#places button", chen: "#stack", ban: "#things button" };
const then = change => { const act = next(change); return () => { act(); if (!$("actions").firstChild) document.querySelector(NEXT[now.step])?.focus({ preventScroll: true }); }; };
const again = () => then(() => { reset(); now.said = false; });
const all = n => Array.from({ length: n }, (_, i) => i);

// on: { chen: [places], … }; before: what was there already, so that only new things drop in
let before = new Set(), seen = "";
function lay({ guests = 0, on = {}, middles = [], dirt = [], wait = false, numbers = false }) {
  const many = people + guests, places = seats(many), { x, y } = TABLE, kinds = Object.keys(on), drawn = new Set(), same = seen === now.step + people;
  const wide = kinds.length > 1 ? 56 : kinds[0] === "muong" ? 24 : 36, most = kinds.length > 1 ? 1.3 : kinds[0] === "muong" ? 1.7 : 1.6;
  const size = Math.min(most, places[0].space / wide);
  const drop = (key, inner) => { drawn.add(key); return `<g${same && !before.has(key) ? ' class="new"' : ""}>${inner}</g>`; };
  const sit = places.map((it, i) => drop("nguoi" + i, seat(x + it.x * 148, y + it.y * 148, Math.atan2(it.x, -it.y) * 180 / Math.PI, i ? .46 : .36) + (i < people ? "" : `<g transform="translate(${x + it.x * 148} ${y + it.y * 148}) scale(.36)">${hat}</g>`)));
  const things = places.map((it, i) => `<g transform="translate(${x + it.x * 84} ${y + it.y * 84}) rotate(${it.turn}) scale(${size})">${wait && !on.muong.includes(i) ? EMPTY : ""}${kinds.filter(id => on[id].includes(i)).map(id => drop(id + i, id === "muong" && kinds.length > 1 ? `<g transform="translate(-23 0)">${TOP.muong}</g>` : TOP[id])).join("")}${numbers ? `<text transform="rotate(${-it.turn})" text-anchor="middle" y="6.500" font-size="18" font-weight="700" fill="#8c1f2c">${i + 1}</text>` : ""}</g>`);
  $("table").innerHTML = sit.join("") + tabletop + dirt.map(i => `<g transform="translate(${DIRT[i][0]} ${DIRT[i][1]}) scale(1.55)">${DIRT[i][2]}</g>`).join("") + (middles.length ? tray + middles.map(id => drop(id, middle[id])).join("") : "") + things.join("");
  before = drawn; seen = now.step + people;
}

const DRAW = {
  lau() {
    const left = all(DIRT.length).filter(i => !done.has(i));
    speak(!left.length ? "Sạch rồi!" : done.size ? "Còn chỗ nào dơ ta?" : "Bàn dơ quá. Lau giùm nha!");
    if (left.length) show("Con bấm lên bàn để lau", []);
    else show("Con nói", [line("Sạch rồi!")], button("Làm dơ lại", again(), true));
    lay({ dirt: left });
  },
  muong() {
    const full = done.size === people;
    speak(full ? "Ai cũng có muỗng!" : last === "roi" ? "Chỗ này có rồi. Ai chưa có ta?" : done.size ? "Ai chưa có muỗng ta?" : "Mỗi người một cái muỗng.");
    if (full) show("Con nói", [line("Ai cũng có muỗng rồi!")], button("Phát lại", again(), true));
    else show("Mỗi cái ghế là một người. Con bấm từng chỗ", []);
    lay({ on: { muong: [...done] }, wait: true });
  },
  chen() {
    const right = now.said && bowls === people;
    speak(now.said ? verdict(bowls, people) : bowls ? "Nhiêu đây đủ chưa ta?" : "Nhà mình mấy người? Lấy mấy cái chén?");
    if (right) show("Con nói", [line(`${big(say(people))} người, ${say(people)} cái chén.`)], button("Làm lại", again(), true));
    else if (now.said) show(bowls < people ? "Con lấy thêm" : "Con trả bớt", []);
    else show(bowls ? "Đủ rồi thì dọn lên" : "Con bấm chồng chén để lấy", [], ...(bowls ? [button("Dọn lên bàn", then(() => { now.said = true; }))] : []));
    lay({ on: { chen: now.said ? all(Math.min(bowls, people)) : [] } });
  },
  ban() {
    const guests = now.said ? 1 : 0, it = THINGS.find(other => other.id === last);
    const full = guests ? EACH.every(id => done.has(id)) : done.size === THINGS.length;
    if (full && guests) {
      speak(`${big(say(people + 1))} người, đủ hết!`);
      show("Con nói", [line("Con mời cả nhà ăn cơm."), make("p", { className: "means" }, "Tô canh nóng, người lớn bưng ra sau cùng.")], button("Dọn lại", again(), true));
    } else if (full) {
      speak(`${laid(it, people)} Ủa, có khách!`);
      show("Thêm một người ăn cơm", [], button("Mời khách vô", then(() => { now.said = true; done = new Set(); last = ""; })));
    } else {
      speak(it ? (guests ? forGuest(it) : laid(it, people)) : guests ? "Thêm một người. Thêm gì ta?" : "Dọn cả bàn nha. Mỗi thứ mấy cái?");
      show(guests ? "Khách cần gì, con bấm món đó" : "Con nói mấy cái, rồi bấm món đó", []);
    }
    const on = Object.fromEntries(EACH.map(id => [id, all(guests ? people + done.has(id) : done.has(id) ? people : 0)]));
    lay({ guests, on, middles: [...(guests || done.has("nuoc-mam") ? ["nuoc-mam"] : []), ...(full && guests ? ["canh"] : [])] });
  },
  giay() {
    const change = CHANGES[ask], end = people + change;
    speak(now.said ? `${count(end)}.` : "Con tính giùm nha.");
    if (now.said) show("Giờ viết ra giấy", [strokes(people, change), make("p", { className: "line equals" }, sum(people, change))], button("Câu khác", then(() => { ask = (ask + 1) % CHANGES.length; now.said = false; }), true));
    else show("Con tính", [make("p", { className: "line" }, question(people, change))], button("Coi đáp số", then(() => { now.said = true; })));
    lay({ guests: Math.max(0, change), on: { chen: now.said ? all(end) : [] } });
  },
  anh() {
    speak(now.said ? "Thank you!" : "How many bowls?");
    const hear = button("Nghe", node => listen(now.said ? "com-xong" : SOUNDS[people], node), true);
    show("Con nói", [line(now.said ? "Dinner is ready!" : countEnglish(people), "en"), make("p", { className: "means" }, now.said ? "Cơm xong rồi!" : countAloud(people))],
      now.said ? button("Làm lại", then(() => { now.said = false; })) : button("Con nói rồi", then(() => { now.said = true; })), hear);
    lay({ on: { chen: all(people) }, numbers: true });
  }
};

// one stroke for each bowl; whoever has eaten already is crossed out
function strokes(many, change) {
  const total = many + Math.max(0, change), at = i => 12 + i * 20 + (i >= many ? 16 : 0);
  const marks = all(total).map(i => `<path d="M${at(i)} 8q3 18-1 36" stroke="${i >= many ? "#8c1f2c" : "#1c3a5e"}"/>`).join("");
  const off = change < 0 ? `<path d="M${at(total - 1) - 11} 37 ${at(total - 1) + 11} 15" stroke="#8c1f2c"/>` : "";
  return make("div", { className: "strokes", innerHTML: `<svg viewBox="0 0 ${at(total - 1) + 14} 52" aria-hidden="true" fill="none" stroke-width="4.500" stroke-linecap="round">${marks}${off}</svg>` });
}

function paint(step) {
  DRAW[step]();
  $("house").hidden = step === "lau";
  $("many").textContent = people;
  $("less").setAttribute("aria-disabled", people === FEW); // "more" still answers at ten
  $("wipe").hidden = $("cloth").hidden = step !== "lau";
  $("places").hidden = step !== "muong";
  for (const [i, node] of [...$("places").children].entries()) node.setAttribute("aria-label", `Ghế ${i + 1}, ${done.has(i) ? "có muỗng rồi" : "chưa có muỗng"}`);
  $("take").hidden = step !== "chen";
  $("things").hidden = step !== "ban";
  for (const [i, node] of [...$("things").children].entries()) node.setAttribute("aria-pressed", done.has(THINGS[i].id));
  // before they are laid all bowls stand here, after that only the ones too many
  $("hand").replaceChildren(...all(now.said ? Math.max(0, bowls - people) : bowls).map(() => make("span", { innerHTML: BOWL })));
  $("back").setAttribute("aria-disabled", !bowls || now.said && bowls <= people);
}

// step 1: a tap wipes the nearest dirty place, however small the finger; rubbing sideways wipes what lies under the cloth
const spot = event => { const box = $("wipe").getBoundingClientRect(), part = $("scene").getBoundingClientRect(); return event.detail === 0 && event.type === "click" || !box.width ? null : [(event.clientX - part.left) / part.width * TABLE.width, (event.clientY - part.top) / part.height * TABLE.height]; };
const move = ([x, y]) => { $("cloth").style.left = x / TABLE.width * 100 + "%"; $("cloth").style.top = y / TABLE.height * 100 + "%"; };
const far = (i, [x, y]) => Math.hypot(DIRT[i][0] - x, DIRT[i][1] - y);
let from = null, rubbed = false;
$("wipe").addEventListener("click", event => {
  const left = all(DIRT.length).filter(i => !done.has(i)), where = spot(event);
  if (rubbed) { rubbed = false; return; }
  if (!left.length) return;
  const i = where ? left.sort((a, b) => far(a, where) - far(b, where))[0] : left[0]; // without a pointer: the next one
  done.add(i);
  move(DIRT[i]);
  draw();
});
$("wipe").addEventListener("pointerdown", event => { from = spot(event); rubbed = false; });
$("wipe").addEventListener("pointermove", event => {
  if (!from || !event.buttons) return;
  const where = spot(event);
  if (!rubbed && Math.hypot(where[0] - from[0], where[1] - from[1]) < 14) return;
  rubbed = true;
  move(where);
  const under = all(DIRT.length).filter(i => !done.has(i) && far(i, where) < 38);
  if (under.length) { for (const i of under) done.add(i); draw(); }
});
for (const name of ["pointercancel", "pointerup"]) $("wipe").addEventListener(name, () => { from = null; });

// step 2: one button for each person, over the chair and the place in front of it
function chairs() {
  const places = seats(people), size = Math.min(104, places[0].space * 1.3);
  $("places").replaceChildren(...places.map((it, i) => {
    const node = make("button", { type: "button" });
    node.style.cssText = `left:${(TABLE.x + it.x * 116) / TABLE.width * 100}%;top:${(TABLE.y + it.y * 116) / TABLE.height * 100}%;width:${size / TABLE.width * 100}%`;
    node.addEventListener("click", () => { last = done.has(i) ? "roi" : ""; done.add(i); draw(); });
    return node;
  }));
}
function crowd(by) {
  $("full").textContent = people + by > MANY ? "Đông hơn mười người thì dọn hai bàn." : "";
  if (people + by < FEW || people + by > MANY) return;
  people += by; now.said = false;
  reset(); chairs(); draw();
}
$("less").addEventListener("click", () => crowd(-1));
$("more").addEventListener("click", () => crowd(1));

// step 3: one bowl more, one bowl back
$("stack").addEventListener("click", () => { if (bowls < people + 3 && !(now.said && bowls >= people)) bowls++; draw(); });
$("back").addEventListener("click", () => { if (bowls && !(now.said && bowls <= people)) bowls--; draw(); });

$("cloth").innerHTML = CLOTH;
$("stack").querySelector(".pic").innerHTML = STACK;
// step 4: a tap puts this thing on the table for everybody, or for the guest
$("things").append(...THINGS.map(it => {
  const node = make("button", { type: "button", className: "pick thing" }, make("span", { className: "pic", innerHTML: PICTURES[it.id] }), make("span", { className: "name", textContent: big(it.vi) }));
  node.addEventListener("click", () => {
    if (now.said && EACH.every(id => done.has(id))) return; // the table is laid
    last = it.id;
    if (!now.said || it.each) done.add(it.id);
    draw();
  });
  return node;
}));
chairs();
open();

shareButton({ title: "Để con dọn cơm", text: "Tối nay để con dọn cơm nha. Chơi thử trước nè:", url: "https://yencafeday.com/nha-co-con/don-com/" });
