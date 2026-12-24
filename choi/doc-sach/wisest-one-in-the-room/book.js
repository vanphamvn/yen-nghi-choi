// The Wisest One in the Room: everybody rides at a fixed speed, and everybody calls it from their own saddle.
// First you name the others. Then you sit on their bikes and hear what they call you.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { bike, both, hero, passing, riding } from "./art.js";

const OTHERS = [
  { id: "turtle", name: "Rùa", speed: 6 },
  { id: "rabbit", name: "Thỏ", speed: 26 },
  { id: "toad", name: "Cóc", speed: 12 },
  { id: "hen", name: "Gà", speed: 18 }
];
const SLOW = "Rề rề!", FAST = "Chạy ẩu!", SAME = "Vừa nè!";
const VISITS = 2; // saddles to try before the end is offered
let you = { id: "you", name: "Bạn", speed: 15 };
let turn = 0;
let named = {}; // what you called the others
let sat = new Set();

const call = (from, other) => other.speed < from.speed ? SLOW : other.speed > from.speed ? FAST : SAME;

function pace() {
  const speed = Number(element("speed").value);
  element("kmh").textContent = speed;
  element("mine").style.setProperty("--spin", 14 / speed + "s");
  element("mine").style.setProperty("--wind", (speed - 8) / 16);
  element("speed").setAttribute("aria-valuetext", speed + " km/h");
}

function meet() {
  const other = OTHERS[turn];
  const faster = other.speed > you.speed, same = other.speed === you.speed;
  element("count").textContent = `Gặp ${turn + 1}/${OTHERS.length}`;
  element("road").innerHTML = passing(other.id, faster, same);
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
    // your own saddle is always the middle of the road: 0 is 20 km/h slower than you, 1 is 20 km/h faster
    lane.querySelector(".rider").style.setProperty("--at", .5 + (one.speed - seat.speed) / 40);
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
    lane.innerHTML = `<span class="rider" aria-hidden="true"><svg viewBox="-48 -104 96 106">${bike(one.id)}</svg></span><span class="who-rides"><b>${one.name}</b>${one.speed} km/h</span><span class="tagged"></span>`;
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

element("hero").innerHTML = hero;
element("mine").innerHTML = riding();
element("both").innerHTML = both;
element("speed").addEventListener("input", pace);
element("ride").addEventListener("click", () => { you = { ...you, speed: Number(element("speed").value) }; meet(); });
element("done").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
