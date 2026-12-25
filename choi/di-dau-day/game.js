// The page of "Đi đâu đây?". One phone: it goes around once for the secrets, then lies in the middle of the table.
// Nothing is saved or sent; closing the page ends the game.
import * as R from "./rules.js";
import { PLAYER, PLACE, SAID, WAY, T, fill } from "./words.js";
import { place, helmet, HELMET, cloud, LAND, GATE, line } from "./art.js";

const $ = id => document.getElementById(id), page = $("page"), SCREENS = ["dau", "nhin", "ve", "ket"];
const name = who => PLAYER[who], where = id => PLACE[id][0], colours = who => `--m:${HELMET[who][0]};--c:${HELMET[who][1]};--m2:${HELMET[who][2]}`;
const go = (id, words) => `<button class="go" id="${id}" type="button">${words}</button>`, plain = (id, words) => `<button class="trang" id="${id}" type="button">${words}</button>`;
let game = null, over = false, guesses = null, asked = null, spoken = -1;

// A new screen ignores taps for a moment: the second half of a double tap must not press what has just appeared there.
let shownAt = -1e4;
const justShown = () => performance.now() - shownAt < 400;
for (const id of SCREENS) $(id).addEventListener("click", event => { if (event.detail && justShown()) { event.stopPropagation(); event.preventDefault(); } }, true);

function show(id, state = id) {
  shownAt = performance.now(); page.dataset.luc = state;
  for (const other of SCREENS) $(other).hidden = other !== id;
}
/** Where the reader goes on: the heading, or after a key press the first dot. */
function focus(node) { if (!node) return; if (!node.matches("button,a")) node.tabIndex = -1; node.focus({ preventScroll: true }); }

// ── 1. everybody looks in secret what they want. The place is on the page only while the cloud is held.
function secret(who, after) {
  const again = after !== undefined;
  $("nhin").style.cssText = colours(who); $("bao").textContent = "";
  $("nhin").innerHTML = `<div class="tt-panel tt-rays" id="kin"><h2 class="tt-bubble">${fill(again ? T.again : T.pass, { ai: name(who) })}</h2><button id="bung" type="button">${cloud}<span></span></button><i class="hat">${helmet(who)}</i><p class="tt-caption">${T.away}</p></div><button class="go" id="nho" type="button" disabled>${T.kept}</button>`;
  show("nhin"); focus($("nhin").querySelector("h2"));
  const button = $("bung"), words = button.querySelector("span"); let timer;
  const hide = () => { clearTimeout(timer); button.classList.remove("mo"); words.textContent = $("nho").disabled ? T.hold : T.holdAgain; };
  const look = () => { button.classList.add("mo"); words.innerHTML = place(game.wants[who]) + `<b>${fill(T.want, { muon: PLACE[game.wants[who]][1] })}</b>`; $("nho").disabled = false; };
  hide();
  button.onpointerdown = event => { event.preventDefault(); if (justShown()) return; button.setPointerCapture(event.pointerId); button.focus({ preventScroll: true }); look(); };
  button.onpointerup = button.onpointercancel = button.onlostpointercapture = button.onblur = hide;
  button.oncontextmenu = event => event.preventDefault();
  button.onkeydown = event => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); if (!event.repeat) look(); } };
  button.onkeyup = hide;
  button.onclick = event => { if (!event.detail) { look(); clearTimeout(timer); timer = setTimeout(hide, 2000); } }; // voice control and some screen readers only click
  hideSecret = hide;
  $("nho").onclick = () => { hide(); hideSecret = null; $("nhin").innerHTML = ""; after ? after() : nextSecret(who); };
}
let hideSecret = null;
for (const event of ["blur", "pagehide"]) addEventListener(event, () => hideSecret?.());
document.addEventListener("visibilitychange", () => { if (document.hidden) hideSecret?.(); });
function nextSecret(who) { const next = (who + 1) % game.players; next === game.first ? turn() : secret(next); }

// ── 2. the map: 6 by 6 dots, and a strip of sea at the right
const EDGE = .15, WIDE = R.SIZE + EDGE + .3;
const at = dot => { const [x, y] = R.spot(dot), w = $("map").clientWidth, h = $("map").clientHeight; const point = [(x + .5 + EDGE) / WIDE * w, (y + .5) / R.SIZE * h]; return point; };
const pin = dot => { const [x, y] = R.spot(dot); return `left:${((x + .5 + EDGE) / WIDE * 100).toFixed(2)}%;top:${((y + .5) / R.SIZE * 100).toFixed(2)}%`; };
function road(fresh = false) {
  const map = $("map"); if (!game || !map.clientWidth) return;
  at.cell = Math.min(map.clientWidth / WIDE, map.clientHeight / R.SIZE);
  $("duong").setAttribute("viewBox", `0 0 ${map.clientWidth} ${map.clientHeight}`);
  $("duong").innerHTML = line(game.path, step => R.drawer(game, step), at, { only: guesses ? asked : null, fresh });
}
new ResizeObserver(() => road()).observe($("map"));

/** Everything on the map that nobody can press: dots, places, helmets. */
function things(end, free = []) {
  const here = R.last(game), pins = guesses ? guesses.flatMap((id, who) => id ? [[id, who]] : []) : [];
  $("cho").innerHTML = Array.from({ length: R.SIZE ** 2 }, (_, dot) => {
    const id = game.places[dot], been = game.path.includes(dot);
    if (dot === R.START) return `<div class="noi-do yen" style="${pin(dot)}"><span class="logo"></span></div>`;
    if (!id) return been || free.includes(dot) ? "" : `<i class="cho-trong" style="${pin(dot)}"></i>`;
    const who = pins.find(([guess]) => guess === id);
    return `<div class="noi-do${dot % R.SIZE ? "" : " mep"}${dot < R.SIZE ? " tren" : dot >= R.SIZE * (R.SIZE - 1) ? " duoi" : ""}${been ? " qua" : ""}${id === here ? " day" : ""}" style="${pin(dot)}">${place(id)}<b>${where(id)}</b>${who ? `<i class="nguoi">${helmet(who[1])}</i>` : ""}</div>`;
  }).join("") + (end === undefined ? "" : `<i class="dau-duong" style="${pin(game.path.at(-1))};${colours(end)}">${helmet(end)}</i>`);
}
const wayTo = dot => { const [a, b] = R.spot(game.path.at(-1)), [x, y] = R.spot(dot); return WAY[`${x - a},${y - b}`]; };
const stage = (html, who) => { $("loi").style.cssText = who === undefined ? "" : colours(who); $("loi").innerHTML = html; };

// ── 3. one turn: choose one of the yellow dots
function turn(fresh = false, byKey = false) {
  if (R.stuck(game)) return stuck(fresh);
  const who = R.drawer(game), here = R.last(game), may = R.moves(game), shut = R.closed(game), dead = may.filter(dot => R.isEnd(game, dot)), start = !R.turn(game);
  let line = Math.floor(Math.random() * SAID.length); if (line === spoken) line = (line + 1) % SAID.length; spoken = line;
  stage(`<div class="ai"><i class="hat">${helmet(who)}</i><div><h2>${fill(T.turn, { ai: name(who) })}</h2><p class="tt-bubble">${SAID[line]}</p></div></div>
    <p class="chi">${start ? T.first : T.next}${dead.length ? ` <b>${T.dead}</b>` : shut.length ? ` ${T.gate}` : ""}</p>
    <p class="tt-caption kia">${here ? `${T.now} <b class="ten">${place(here)}${where(here)}</b>` : T.nowhere}</p>
    <div class="nho-xiu">${start ? "" : plain("lo", T.undo)}${plain("quen", T.forgot)}</div>`, who);
  show("ve", "choi"); things(who, [...may, ...shut]); road(fresh);
  const [x, y] = R.spot(game.path.at(-1)), now = game.places[game.path.at(-1)];
  $("map").setAttribute("aria-label", fill(T.map, { cho: now ? where(now) : game.path.at(-1) === R.START ? "Yên" : T.between }));
  $("cham").innerHTML = shut.map(dot => `<i class="rao" style="${pin(dot)}">${GATE}</i>`).join("") + may.map(dot => {
    const id = game.places[dot], end = dead.includes(dot), [a, b] = R.spot(dot);
    return `<button type="button" class="di${id ? " toi" : ""}${end ? " cut" : ""}" data-dot="${dot}" data-x="${a - x}" data-y="${b - y}" style="${pin(dot)}" aria-label="${[wayTo(dot), id && where(id), end && T.deadShort].filter(Boolean).join(", ")}"><i></i></button>`; }).join("");
  $("bao").textContent = `${fill(T.turn, { ai: name(who) })}. ${here ? `${T.now} ${where(here)}.` : T.nowhere}`;
  if ($("lo")) $("lo").onclick = () => { R.undo(game); turn(); };
  $("quen").onclick = () => secret(who, () => turn());
  focus(byKey ? $("cham").querySelector("button") : $("loi").querySelector("h2"));
}
$("cham").addEventListener("click", event => {
  const button = event.target.closest("button"); if (!button) return;
  if (button.dataset.dot) { if (R.draw(game, Number(button.dataset.dot))) turn(true, !event.detail); }
  else guess(button.dataset.cho, !event.detail);
});
// Arrow keys go to the dot that lies that way. Tab works too.
$("cham").addEventListener("keydown", event => {
  const way = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key], from = event.target.closest("button"); if (!way || !from) return;
  event.preventDefault();
  const spotOf = node => [parseFloat(node.style.left), parseFloat(node.style.top)], [x, y] = spotOf(from); let best = null, least = Infinity;
  for (const node of $("cham").querySelectorAll("button")) { const [a, b] = spotOf(node), ahead = (a - x) * way[0] + (b - y) * way[1], aside = Math.abs((a - x) * way[1]) + Math.abs((b - y) * way[0]); if (ahead > 1 && ahead + aside * 2 < least) { least = ahead + aside * 2; best = node; } }
  best?.focus({ preventScroll: true });
});

// ── 4. no way on
function stuck(fresh) {
  const { place: id } = R.ending(game);
  stage(`<h2 class="tt-shout">${T.stuck}</h2><p class="tt-caption">${id ? T.arrive : T.stay}</p>${id ? `<p class="toi-noi">${place(id)}<b>${where(id)}</b></p>` : ""}${go("hoi", T.toGuess)}`);
  show("ve", "het"); things(); road(fresh); $("cham").innerHTML = "";
  $("bao").textContent = `${T.stuck} ${id ? `${T.arrive} ${where(id)}.` : T.stay}`;
  $("hoi").onclick = () => { guesses = Array(game.players).fill(null); ask(); };
  focus($("loi").querySelector("h2"));
}

// ── 5. before the truth: the table points at a place for every player
function ask(byKey = false) {
  asked = guesses.indexOf(null); if (asked < 0) asked = null;
  const drew = asked !== null && game.path.some((_, step) => step < R.turn(game) && R.drawer(game, step) === asked);
  stage(asked === null ? `<h2>${T.guessed}</h2>${go("thiet", T.truth)}`
    : `<div class="ai"><i class="hat">${helmet(asked)}</i><h2>${fill(T.guess, { ai: name(asked) })}</h2></div><p class="chi">${fill(T.guessHow, { ai: name(asked) })}${drew ? ` ${fill(T.guessLine, { ai: name(asked) })}` : ""}</p>${plain("thiet", T.skip)}`, asked ?? undefined);
  show("ve", "doan"); things(); road();
  $("cham").innerHTML = Object.entries(game.places).map(([dot, id]) => { const who = guesses.indexOf(id); return `<button type="button" class="doan" data-cho="${id}" style="${pin(Number(dot))}" aria-label="${where(id)}${who < 0 ? "" : `, ${name(who)}`}"></button>`; }).join("");
  $("map").setAttribute("aria-label", asked === null ? T.guessed : fill(T.guess, { ai: name(asked) }));
  $("bao").textContent = asked === null ? T.guessed : fill(T.guess, { ai: name(asked) });
  $("thiet").onclick = truth;
  focus(byKey ? (asked === null ? $("thiet") : $("cham").querySelector("button")) : $("loi").querySelector("h2"));
}
// A place that already has a helmet gives it back, and that player is asked again.
function guess(id, byKey) {
  const before = guesses.indexOf(id);
  if (before >= 0) guesses[before] = null; else if (asked === null) return;
  if (before < 0 || asked !== null) guesses[asked] = id;
  ask(byKey);
}

// ── 6. what everybody had in mind
function truth() {
  const { place: id, winner } = R.ending(game), tried = guesses.some(Boolean), hits = guesses.filter((guess, who) => guess === game.wants[who]).length;
  const punch = !id ? T.yen : winner === null ? T.nobody : fill(T.won, { ai: name(winner) });
  $("ket").innerHTML = `<div class="tt-panel tt-rays${id ? "" : " o-lai"}" id="noi"><h2 class="ten-lon">${(id ? where(id) : "Yên").replace(" ", " <br>")}</h2>${id ? `<i class="to">${place(id)}</i>` : ""}<p class="tt-caption">${id ? PLACE[id][2] : T.yenJoke}</p></div>
    <p class="chot${winner === null ? "" : " trung"}" id="chot">${winner === null ? "" : `<i class="hat">${helmet(winner)}</i>`}<span>${punch}</span></p>
    <div id="bungai"><p class="fine">${T.said}</p><ol>${game.wants.map((want, who) => `<li class="${who === winner ? "thang" : ""}"><i class="hat">${helmet(who)}</i><span class="nghi"><b>${name(who)}</b> ${PLACE[want][1]}</span>${tried ? `<small class="${guesses[who] === want ? "dung" : ""}">${guesses[who] === want ? T.right : guesses[who] ? fill(T.wrong, { cho: where(guesses[who]) }) : "–"}</small>` : ""}</li>`).join("")}</ol><p class="fine">${tried ? fill(T.score, { n: hits, m: game.players }) + " " : ""}${T.idea}</p></div>
    <div class="hai">${go("van", T.more)}${plain("nghi", T.stop)}</div>`;
  over = true; show("ket"); scrollTo(0, 0); $("bao").textContent = `${id ? where(id) : "Yên"}. ${punch}`;
  $("van").onclick = () => begin(game.players, (game.first + 1) % game.players); $("nghi").onclick = leave;
  focus($("ket").querySelector("h2"));
}

function begin(players, first = 0) {
  game = R.deal(players, first); over = false; guesses = asked = null;
  if (!inGame()) history.pushState({ diDau: 1 }, "");
  secret(first);
}
function home() { game = guesses = asked = hideSecret = null; $("nhin").innerHTML = $("ket").innerHTML = $("loi").innerHTML = $("cham").innerHTML = $("cho").innerHTML = $("duong").innerHTML = $("bao").textContent = ""; show("dau"); }

$("dat").innerHTML = LAND;
$("so").innerHTML = R.PLAYERS.map(n => `<button type="button" data-n="${n}" aria-label="${fill(T.count, { n })}"><b>${n}</b><span>${Array.from({ length: n }, (_, who) => helmet(who)).join("")}</span></button>`).join("");
$("so").onclick = event => { const button = event.target.closest("[data-n]"); if (button) begin(Number(button.dataset.n)); };
// A double tap must not press what was under a box either. Counted from the tap: the box's own close event can come much later.
const shut = id => { shownAt = performance.now(); $(id).close(); };
$("luat").onclick = () => { hideSecret?.(); $("hop").showModal(); };
$("dong").onclick = () => shut("hop");

// Back during a game, the same way as in "Xạo!": an iPhone never shows the browser's own "leave this page?", so a game is one
// step of history on top of the first screen. Back takes that step off, and the page asks.
const inGame = () => !!history.state?.diDau, playing = () => game && !over;
const leave = () => inGame() ? history.back() : home();
addEventListener("popstate", () => {
  if (inGame()) return;
  if (!playing()) return home();
  history.go(1); // onto the step made by a tap again: browsers may skip a new one made without a tap
  hideSecret?.();
  if (!$("bo").open) { if ($("hop").open) $("hop").close(); $("bo").showModal(); }
});
$("ditiep").onclick = () => shut("bo");
$("bochuyen").onclick = () => { $("bo").close(); game = null; leave(); };
// Reloading or closing the page: only the browser can ask.
addEventListener("beforeunload", event => { if (playing()) event.preventDefault(); });
