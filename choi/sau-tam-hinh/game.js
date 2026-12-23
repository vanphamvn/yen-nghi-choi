import { MINE, THEIRS, NAMES, IDEA, BOOK, AUTHOR } from "./scenes.js";
import { WIDE, HIGH, FRAME, clamp, inside, found, comments } from "./rules.js";
import { scene as draw, photo, face } from "./art.js";
import { element, leaves, hold, show } from "/choi/doc-sach/sach.js";

// Everything lives here, in memory only. No camera is ever opened: the photos are pieces of drawings.
let turn = 0;
let spots = [];

// A square frame that follows a finger, a mouse or the arrow keys; a tap anywhere brings it there.
function frame(area, box, moved) {
  let spot = [0, 0];
  let grip = null;
  let locked = false;
  const place = next => {
    spot = clamp(next);
    box.style.left = spot[0] / WIDE * 100 + "%";
    box.style.top = spot[1] / HIGH * 100 + "%";
    moved(spot);
  };
  const point = event => {
    const rect = area.getBoundingClientRect();
    return [(event.clientX - rect.left) / rect.width * WIDE, (event.clientY - rect.top) / rect.height * HIGH];
  };
  area.addEventListener("pointerdown", event => {
    if (locked || !event.isPrimary || event.button) return;
    const at = point(event);
    const on = at.every((value, axis) => value >= spot[axis] && value <= spot[axis] + FRAME);
    grip = on ? at.map((value, axis) => value - spot[axis]) : [FRAME / 2, FRAME / 2];
    area.setPointerCapture(event.pointerId);
    if (!on) place(at.map((value, axis) => value - grip[axis]));
  });
  area.addEventListener("pointermove", event => {
    if (grip && event.isPrimary) place(point(event).map((value, axis) => value - grip[axis]));
  });
  for (const end of ["pointerup", "pointercancel"]) area.addEventListener(end, () => { grip = null; });
  box.addEventListener("keydown", event => {
    const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[event.key];
    if (!step || locked) return;
    event.preventDefault();
    place(spot.map((value, axis) => value + step[axis]));
  });
  return {
    place, spot: () => spot,
    lock: on => { locked = on; if (on) grip = null; }
  };
}

const say = (id, words) => { if (element(id).textContent !== words) element(id).textContent = words; };

const camera = frame(element("scene"), element("frame"), spot => {
  const { nice, mess } = inside(MINE[turn], spot);
  const things = [...nice, ...mess].map(thing => thing.name);
  say("inframe", things.length ? "Trong khung: " + things.join(", ") + "." : "Trong khung: không có gì.");
});

function pose() {
  element("count").textContent = `Tấm ${turn + 1}/${MINE.length}`;
  element("leaves").innerHTML = leaves(MINE.length, turn);
  element("ask").textContent = MINE[turn].ask;
  element("view").innerHTML = draw(MINE[turn].id);
  camera.place(MINE[turn].start);
  show("shoot", "ask");
}

function post() {
  const scene = MINE[turn];
  const spot = spots[turn] = camera.spot();
  const said = comments(scene, spot);
  element("mine").innerHTML = photo(scene.id, spot, FRAME);
  element("says").innerHTML = said.map(([who, words]) => `<p><span class="face" aria-hidden="true">${face(who)}</span><span><b>${NAMES[who]}</b>${words}</span></p>`).join("") || `<p>${scene.wall}</p>`;
  element("next").textContent = turn + 1 < MINE.length ? "Tấm kế" : "Coi hình hàng xóm";
  show("posted", "posted-title");
}

const torch = frame(element("dark"), element("torch"), spot => {
  if (!element("on").hidden) return;
  if (found(THEIRS[turn], spot)) reveal();
});

function visit() {
  const scene = THEIRS[turn];
  element("seen-count").textContent = `Hình hàng xóm ${turn + 1}/${THEIRS.length}`;
  element("seen-leaves").innerHTML = leaves(THEIRS.length, turn);
  element("by-face").innerHTML = face(scene.who);
  element("post").textContent = `${scene.name}: “${scene.post}”`;
  element("dark-view").innerHTML = draw(scene.id);
  element("dark").classList.remove("open");
  element("on").hidden = true;
  element("all").hidden = false;
  element("truth").textContent = "Kéo khung đi tìm. Ngoài khung có gì?";
  torch.lock(false);
  torch.place(scene.start);
  show("look", "post");
}

function reveal() {
  torch.lock(true);
  element("dark").classList.add("open");
  element("truth").textContent = THEIRS[turn].truth;
  element("seen-leaves").innerHTML = leaves(THEIRS.length, turn + 1);
  element("on").textContent = turn + 1 < THEIRS.length ? "Nhà kế" : "Còn hình của mình?";
  element("on").hidden = false;
  element("all").hidden = true;
  hold();
  element("on").focus({ preventScroll: true });
}

const album = shots => shots.map(([id, spot]) => `<span>${photo(id, spot, FRAME)}</span>`).join("");

function finish() {
  const views = MINE.map((scene, at) => inside(scene, spots[at]));
  const left = MINE.flatMap((scene, at) => scene.mess.filter(thing => !views[at].mess.includes(thing)));
  const neat = views.some(view => view.nice.length && !view.mess.length);
  element("score").textContent = `Bạn để ngoài khung ${left.length} thứ`;
  element("album").innerHTML = album(MINE.map((scene, at) => [scene.id, spots[at]]));
  element("line").textContent = neat ? "Giờ Cóc đang coi hình của bạn. Cóc nghĩ: “Sao ai cũng hơn mình?”" : "Cóc coi hình của bạn, cười quá trời. Nhà Cóc cũng y vậy.";
  element("list").replaceChildren(...left.map(thing => Object.assign(document.createElement("li"), { textContent: thing.name[0].toUpperCase() + thing.name.slice(1) })));
  document.querySelector("#end details").open = false;
  show("end", "score");
}

function start() {
  turn = 0;
  spots = [];
  pose();
}

element("cover").innerHTML = album([["meo", [14, 56]], ["tho", [194, 6]], ["coc", [18, 66]]]);
element("idea").textContent = IDEA;
element("book").textContent = BOOK;
element("author").textContent = AUTHOR;
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("snap").addEventListener("click", post);
element("redo").addEventListener("click", pose);
element("next").addEventListener("click", () => {
  turn++;
  if (turn < MINE.length) return pose();
  turn = 0;
  visit();
});
element("all").addEventListener("click", reveal);
element("on").addEventListener("click", () => {
  turn++;
  if (turn < THEIRS.length) visit();
  else finish();
});
