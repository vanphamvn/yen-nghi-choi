// The Wisest One in the Room: everybody rides at a fixed speed, and everybody calls it from their own saddle.
// First you name the others. Then you sit on their bikes and hear what they call you.
import { element, hold, leaves, show } from "/choi/doc-sach/sach.js";
import { FACES } from "/choi/tin-hay-xao/art.js";

const OTHERS = [
  { id: "turtle", name: "Rùa", speed: 6, shirt: "#40561f" },
  { id: "rabbit", name: "Thỏ", speed: 26, shirt: "#a3202b" },
  { id: "toad", name: "Cóc", speed: 12, shirt: "#e2a9a0" },
  { id: "hen", name: "Gà", speed: 18, shirt: "#3f6f9a" }
];
const SLOW = "Rề rề!", FAST = "Chạy ẩu!", SAME = "Vừa nè!";
const VISITS = 2; // saddles to try before the end is offered
let you = { id: "you", name: "Bạn", speed: 15, shirt: "#efe3c8" };
let turn = 0;
let named = {}; // what you called the others
let sat = new Set();

const call = (from, other) => other.speed < from.speed ? SLOW : other.speed > from.speed ? FAST : SAME;

const head = id => id === "you"
  ? '<circle r="19" fill="#e8b488"/><path d="M-21 -3Q-21 -25 0 -25T21 -3Z" fill="#f0c14b"/><path d="M-23 -4H25" stroke="#b3682d" stroke-width="4" stroke-linecap="round"/><circle cx="3" cy="4" r="2.4" fill="#171a1c"/><circle cx="14" cy="4" r="2.4" fill="#171a1c"/><path d="M3 11Q9 16 14 10" stroke="#8d4d24" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
  : FACES[id];
const wheel = x => `<g transform="translate(${x} -14)"><g class="spin"><circle r="13" fill="none" stroke="#171a1c" stroke-width="3.5"/><path d="M-12 0H12M0 -12V12" stroke="#c9c3b5" stroke-width="1.4"/></g></g>`;
// A rider stands on 0,0, looks right and is about 84 wide.
const rider = one => wheel(-22) + wheel(24)
  + '<path d="M-22 -14 -8 -34H14L24 -14M-8 -34 2 -14H-22M2 -14 14 -34M14 -34 12 -42H20" stroke="#f0c14b" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  + `<path d="M-8 -38 6 -26 2 -14" stroke="#47525a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16 -36Q-16 -60 -2 -62 8 -62 6 -36Z" fill="${one.shirt}"/><path d="M0 -54 18 -43" stroke="${one.shirt}" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -74) scale(.72)">${head(one.id)}</g>`;
const put = (x, y, inner, more = "") => `<g transform="translate(${x} ${y})"><g ${more}>${inner}</g></g>`;
// The café goes by: wall, windows, awning, trees; two lanes of road below.
const street = inner => `<svg viewBox="0 0 320 170" aria-hidden="true"><path d="M0 0h320v96H0z" fill="#cfdde6"/><path d="M70 14h180v82H70z" fill="#f2f1ea"/><path d="M62 14h196l-10-12H72z" fill="#a3202b"/><path d="M88 38h38v34H88zM194 38h38v34h-38z" fill="#8fb3d4"/><path d="M142 36h36v60h-36z" fill="#644629"/><circle cx="171" cy="68" r="2.500" fill="#f0c14b"/><path d="M82 34h50l-5 11H87zM188 34h50l-5 11h-40z" fill="#7d8f3a"/><path d="M30 96V56M290 96V52" stroke="#644629" stroke-width="6"/><circle cx="30" cy="44" r="23" fill="#7d8f3a"/><circle cx="290" cy="40" r="24" fill="#40561f"/><path d="M0 92h320v8H0z" fill="#d9cdb0"/><path d="M0 100h320v70H0z" fill="#59656b"/><path d="M0 132h320" stroke="#f6f3e8" stroke-width="3" stroke-dasharray="20 16"/>${inner}</svg>`;

function pace() {
  const speed = Number(element("speed").value);
  element("kmh").textContent = speed;
  element("speed").setAttribute("aria-valuetext", speed + " km/h");
}

function meet() {
  const other = OTHERS[turn];
  const faster = other.speed > you.speed, same = other.speed === you.speed;
  element("count").textContent = `Gặp ${turn + 1}/${OTHERS.length}`;
  element("leaves").innerHTML = leaves(OTHERS.length, turn);
  element("road").innerHTML = street(put(faster ? 246 : same ? 206 : 66, 127, rider(other), `class="other ${faster ? "faster" : same ? "" : "slower"}"`) + put(156, 164, rider(you)));
  element("passing").textContent = faster ? `${other.name} vượt bạn cái vèo.` : same ? `${other.name} chạy ngang bạn.` : `Bạn qua mặt ${other.name}.`;
  element("labels").replaceChildren(...[SLOW, SAME, FAST].map(words => {
    const button = Object.assign(document.createElement("button"), { type: "button", className: "option", textContent: words });
    button.addEventListener("click", () => { named[other.id] = words; turn++; if (turn < OTHERS.length) meet(); else seats(); });
    return button;
  }));
  show("meet", "passing");
}

const lineup = () => [...OTHERS, you].sort((a, b) => a.speed - b.speed);
function sit(seat) {
  element("seat-title").textContent = seat === you ? "Từ yên xe của bạn" : `Từ yên xe của ${seat.name}`;
  for (const lane of element("lanes").children) {
    const one = lineup().find(({ id }) => id === lane.dataset.rider);
    const words = one === seat ? "Vừa nè!" : seat === you ? named[one.id] : call(seat, one);
    lane.setAttribute("aria-pressed", String(one === seat));
    lane.setAttribute("aria-label", `${one.name}, ${one.speed} km/h: ${words}`);
    lane.querySelector(".tagged").textContent = words;
    lane.querySelector(".tagged").dataset.call = words;
  }
}

function seats() {
  sat = new Set();
  element("hint").textContent = "Nãy bạn nói vậy đó. Giờ chạm vô ai cũng được, ngồi thử xe của họ.";
  element("lanes").replaceChildren(...lineup().map(one => {
    const lane = Object.assign(document.createElement("button"), { type: "button", className: "lane" });
    lane.dataset.rider = one.id;
    lane.innerHTML = `<span class="rider" aria-hidden="true" style="--at:${(one.speed - 6) / 20}"><svg viewBox="-42 -98 84 100">${rider(one)}</svg></span><span class="who-rides"><b>${one.name}</b>${one.speed} km/h</span><span class="tagged"></span>`;
    lane.addEventListener("click", () => visit(one));
    return lane;
  }));
  element("heard").textContent = "Ngồi xe ai trước?";
  element("done").hidden = true;
  sit(you);
  show("seats", "seat-title");
}

function visit(one) {
  sit(one);
  element("hint").textContent = "Không ai đổi tốc độ hết. Chỉ đổi chỗ ngồi.";
  if (one === you) {
    element("heard").textContent = "Về lại xe mình. Ừ, mình chạy vừa mà!";
    return;
  }
  sat.add(one.id);
  const words = call(one, you);
  element("heard").textContent = words === SAME ? `${one.name} nói bạn: “Vừa nè!” Gặp được người giống mình.` : `${one.name} nói bạn: “${words}”`;
  if (sat.size >= VISITS && element("done").hidden) {
    element("done").hidden = false;
    hold();
    element("done").scrollIntoView({ block: "nearest" });
  }
}

function finish() {
  element("result").textContent = `Bạn vẫn chạy ${you.speed} km/h thôi. Rùa kêu bạn chạy ẩu, Thỏ chê bạn rề rề. Mà tụi nó cũng thấy mình chạy vừa.`;
  show("end", "end-title");
}

function start() {
  turn = 0;
  named = {};
  pace();
  show("pace", "pace-title");
}

element("hero").innerHTML = street(put(62, 164, rider(OTHERS[0])) + put(250, 127, rider(OTHERS[1])) + put(160, 164, rider(you)));
element("mine").innerHTML = street(put(156, 164, rider(you)));
element("speed").addEventListener("input", pace);
element("ride").addEventListener("click", () => { you = { ...you, speed: Number(element("speed").value) }; meet(); });
element("done").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
