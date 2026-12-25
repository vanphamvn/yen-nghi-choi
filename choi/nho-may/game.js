import { ITEMS, DAY, NIGHT, NAMES, THANKS, WAYS, IDEA, BOOK, AUTHOR } from "./drinks.js";
import { drinkOf, wrong, ready, hintFor, verdict } from "./rules.js";
import { THINGS, glass, water, machine, candle } from "./art.js";
import { element, leaves, hold, show, reduced } from "/choi/doc-sach/sach.js";

// Everything lives here, in memory only. The machine is a drawing with written answers: no real AI is asked.
let dark = false;
let turn = 0;
let cup = [];
let slips = 0;
let day = {};
let night = {};
let way = "tu";
let timer = 0;

const guests = () => dark ? NIGHT : DAY;
const guest = () => guests()[turn][0];
const drink = () => drinkOf(guests()[turn][1]);
const upper = words => words[0].toUpperCase() + words.slice(1);

function note(words, who = "") {
  element("note").innerHTML = (who ? `<b>${who}:</b> ` : "") + words;
  element("note").dataset.from = who === "Máy" ? "machine" : who ? "guest" : ""; // whose bubble it is
}

function fill(done = "") {
  element("glass").innerHTML = glass(cup, done);
  element("inside").textContent = cup.length ? "Trong ly: " + cup.map(item => ITEMS[item]).join(", ") + "." : "Ly đang trống.";
  for (const button of element("tray").children) button.classList.toggle("used", cup.includes(button.dataset.item));
}

function order() {
  cup = [];
  slips = 0;
  way = "tu";
  element("count").textContent = `Khách ${turn + 1}/${guests().length}`;
  element("leaves").innerHTML = leaves(guests().length, turn);
  element("order").textContent = `${NAMES[guest()]}: Cho mình ly ${drink().name}.`;
  element("robot").innerHTML = machine(!dark);
  element("helps").hidden = dark;
  element("off").hidden = !dark;
  element("tray").hidden = false;
  element("stand").classList.remove("served-now");
  element("next").hidden = element("water").hidden = true;
  fill();
  note(dark ? "Mò tay vô khay. Bỏ gì trước?" : "Kéo đồ vô ly, hoặc chạm cũng được.");
  show("play", "order");
}

function serve(kind) {
  if (dark) night[drink().id] = kind === "nuoc" ? null : slips;
  else day[drink().id] = way;
  element("tray").hidden = element("helps").hidden = element("water").hidden = true;
  // The last guest of the day gets no warning: the power cut comes as a surprise.
  element("next").textContent = dark && turn + 1 === guests().length ? "Hết khách rồi" : "Khách kế";
  element("next").hidden = false;
  element("stand").classList.add("served-now");
  if (kind === "nuoc") { element("glass").innerHTML = water(); element("inside").textContent = "Ly nước lọc."; }
  else fill(drink().id);
  note(THANKS[kind][guest()], NAMES[guest()]);
  hold();
  element("next").focus({ preventScroll: true });
}

function add(item) {
  if (timer || cup.includes(item)) return;
  const reason = wrong(drink(), cup, item);
  if (reason) {
    slips++;
    note(reason);
    element("water").hidden = !dark;
    if (!reduced.matches) element("glass").animate([{ transform: "none" }, { transform: "translateX(-6px) rotate(-3deg)" }, { transform: "translateX(6px) rotate(3deg)" }, { transform: "none" }], 260);
    return;
  }
  cup.push(item);
  if (ready(drink(), cup)) return serve(dark ? slips ? "mo" : "dung" : way);
  fill();
  note(`${ITEMS[item]} vô ly rồi. Tới gì nữa?`);
}

// The machine really makes the drink, at any moment, in under a second.
function make() {
  if (timer) return;
  way = "may";
  note("Rẹt rẹt rẹt…", "Máy");
  element("play").classList.add("busy");
  timer = setTimeout(() => {
    timer = 0;
    element("play").classList.remove("busy");
    cup = [...drink().steps];
    serve("may");
  }, reduced.matches ? 0 : 800);
}

function hint() {
  if (timer) return;
  way = "goiy";
  note(hintFor(drink(), cup), "Máy");
}

function lights(on) {
  dark = !on;
  element("page").classList.toggle("dark", dark);
}

function finish() {
  const [right, words] = verdict(day, night);
  lights(true);
  element("score").textContent = `Trong tối, bạn pha trúng ngay ${right} trên ${NIGHT.length} ly`;
  element("list").innerHTML = DAY.map(([, id]) => {
    const how = night[id] === null ? "mời nước lọc" : night[id] ? `lộn ${night[id]} lần` : "trúng ngay";
    return `<li><span class="cup" aria-hidden="true">${night[id] === null ? water() : glass(drinkOf(id).steps, id)}</span><div><b>${upper(drinkOf(id).name)}</b><p class="lit">Có điện: ${WAYS[day[id]]}</p><p class="unlit">Cúp điện: ${how}</p></div></li>`;
  }).join("");
  element("line").textContent = words;
  document.querySelector("#end details").open = false;
  show("end", "score");
}

function start() {
  lights(true);
  turn = 0;
  day = {};
  night = {};
  order();
}

// Drag a thing to the glass, or just press it. A drag that ends elsewhere puts the thing back.
function draggable(button) {
  let from = null;
  let dragged = false;
  const back = () => { from = null; button.style.transform = ""; button.classList.remove("held"); element("glass").classList.remove("over"); };
  const over = event => {
    const box = element("glass").getBoundingClientRect();
    return event.clientX > box.left - 16 && event.clientX < box.right + 16 && event.clientY > box.top - 16 && event.clientY < box.bottom + 16;
  };
  button.addEventListener("pointerdown", event => {
    dragged = false;
    if (!event.isPrimary || event.button || button.classList.contains("used")) return;
    from = [event.clientX, event.clientY];
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener("pointermove", event => {
    if (!from || !event.isPrimary) return;
    const [x, y] = [event.clientX - from[0], event.clientY - from[1]];
    if (!dragged && Math.hypot(x, y) < 8) return;
    dragged = true;
    button.classList.add("held");
    button.style.transform = `translate(${x}px,${y}px)`;
    element("glass").classList.toggle("over", over(event));
  });
  button.addEventListener("pointerup", event => {
    const drop = from && dragged && over(event);
    back();
    if (drop) add(button.dataset.item);
  });
  button.addEventListener("pointercancel", back);
  // The browser also sends a click after a drag. Keyboard clicks have no pointer before them.
  button.addEventListener("click", event => {
    if (dragged && event.detail) { dragged = false; return; }
    add(button.dataset.item);
  });
}

element("tray").innerHTML = Object.entries(ITEMS).map(([item, name]) => `<button type="button" data-item="${item}">${THINGS[item]}<span>${name}</span></button>`).join("");
[...element("tray").children].forEach(draggable);
element("cover").innerHTML = machine(true) + glass(["sua", "phin", "nuoc", "da"], "suada");
element("candle").innerHTML = element("flame").innerHTML = candle;
element("washer").innerHTML = machine(true);
element("idea").textContent = IDEA;
element("book").textContent = BOOK;
element("author").textContent = AUTHOR;
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hint").addEventListener("click", hint);
element("make").addEventListener("click", make);
element("water").addEventListener("click", () => serve("nuoc"));
element("next").addEventListener("click", () => {
  turn++;
  if (turn < guests().length) return order();
  if (dark) return finish();
  lights(false);
  show("cut", "cut-title");
});
element("light").addEventListener("click", () => { turn = 0; order(); });
