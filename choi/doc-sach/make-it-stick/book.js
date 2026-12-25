// Make It Stick: look at six forgotten things, bet on your memory, then answer without looking.
// Asking again never shows the tables first: recalling is the technique the book recommends.
import { element, hold, show, shuffle } from "/choi/doc-sach/sach.js";
import { THINGS, hero, lid } from "./art.js";

let tables = []; // tables[at] is the thing on table at + 1
let order = [];
let picks = new Map();
let bet = 0;
let looks = 1;

const spot = (tag, at, inner, more = "") => `<${tag} class="spot" ${more}><b aria-hidden="true">${at + 1}</b>${inner}</${tag}>`;

function deal() {
  tables = shuffle(THINGS);
  looks = 1;
  element("look-tables").innerHTML = tables.map((thing, at) => spot("div", at, thing.art, `role="listitem" aria-label="Bàn ${at + 1}: ${thing.name}"`)).join("");
  show("look", "look-title");
}

function ask() {
  const thing = order[picks.size];
  element("thing").textContent = thing.name;
  element("thing-art").innerHTML = thing.art;
  element("count").textContent = `Món ${picks.size + 1}/${order.length}`;
}

function recall() {
  order = shuffle(tables);
  picks = new Map();
  ask();
  show("recall", "thing");
}

function finish() {
  const right = tables.filter((thing, at) => picks.get(thing) === at).length;
  element("end-title").textContent = `Nhớ đúng ${right} trên ${tables.length} món.`;
  const again = looks > 1 ? ` Có nhìn lại ${looks - 1} lần.` : "";
  element("result").textContent = (right < bet ? `Lúc nãy bạn đoán ${bet}. Đang nhìn thì món nào cũng thấy dễ.`
    : right > bet ? `Lúc nãy bạn đoán ${bet}. Nhớ hơn mình tưởng. Không hỏi thì đâu biết.`
      : `Lúc nãy bạn cũng đoán ${bet}. Đoán chuẩn ghê.`) + again;
  element("answers").innerHTML = tables.map((thing, at) => {
    const hit = picks.get(thing) === at;
    return spot("div", at, `${thing.art}<span class="mark" aria-hidden="true">${hit ? "✓" : "×"}</span>`, `role="listitem" aria-label="Bàn ${at + 1}: ${thing.name}, ${hit ? "nhớ đúng" : "nhớ nhầm"}"`).replace('class="spot"', `class="spot${hit ? "" : " miss"}"`);
  }).join("");
  show("end", "end-title");
}

element("bets").innerHTML = Array.from({ length: THINGS.length + 1 }, (_, count) => `<button type="button" aria-label="${count} món">${count}</button>`).join("");
[...element("bets").children].forEach((button, count) => button.addEventListener("click", () => { bet = count; recall(); }));
element("recall-tables").innerHTML = THINGS.map((_, at) => spot("button", at, lid, `type="button" aria-label="Bàn ${at + 1}"`)).join("");
[...element("recall-tables").children].forEach((button, at) => button.addEventListener("click", () => {
  picks.set(order[picks.size], at);
  if (picks.size === order.length) return finish();
  ask();
  hold();
  element("thing").focus({ preventScroll: true });
}));
element("begin").addEventListener("click", deal);
element("fresh").addEventListener("click", deal);
element("sure").addEventListener("click", () => show("bet", "bet-title"));
element("back").addEventListener("click", () => { looks++; show("look", "look-title"); });
element("again").addEventListener("click", recall);
element("hero").innerHTML = hero;
element("bet-tables").innerHTML = THINGS.map((_, at) => spot("span", at, lid)).join("");
