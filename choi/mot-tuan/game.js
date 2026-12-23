import { DAYS, START, IDEA, BOOK, AUTHOR } from "./week.js";
import { plan, left, verdict, leak, pieces, money } from "./rules.js";
import { PICTURES, wallet } from "./art.js";
import { element, leaves, hold, show, shuffle } from "/choi/doc-sach/sach.js";

// Everything lives here, in memory only.
let week = [];
let turn = 0;
let spent = []; // [name, cost, day]

const notes = values => values.map((value, at) => `<i class="n${value}" style="--i:${at}">${value}</i>`).join("");

function pose() {
  const scene = week[turn];
  element("day").textContent = DAYS[scene.day];
  element("count").textContent = `Chuyện ${turn + 1}/${week.length}`;
  element("leaves").innerHTML = leaves(week.length, turn);
  element("art").innerHTML = PICTURES[scene.id];
  element("ask").textContent = scene.ask;
  element("options").replaceChildren(...shuffle(scene.options).map(([name, cost, after]) => {
    const button = document.createElement("button");
    const price = document.createElement("span");
    button.type = "button";
    button.className = "option";
    price.className = "price";
    price.textContent = money(cost);
    button.append(name + " ", price);
    button.addEventListener("click", () => choose(name, cost, after));
    return button;
  }));
  element("options").hidden = false;
  element("paid").replaceChildren();
  element("after").hidden = true;
  show("play", "ask");
}

function choose(name, cost, after) {
  const had = left(spent);
  if (cost > had) return finish(null, `Ví còn ${money(had)}, mà “${name}” tới ${money(cost)}.`);
  spent.push([name, cost, week[turn].day]);
  const price = document.createElement("b");
  const words = document.createElement("p");
  price.textContent = cost ? "−" + money(cost) : "Khỏi tốn đồng nào";
  price.className = cost ? "gone" : "gone free";
  words.textContent = after;
  element("paid").append(price, words);
  element("options").hidden = true;
  element("after").hidden = false;
  element("leaves").innerHTML = leaves(week.length, turn + 1);
  const next = week[turn + 1];
  element("next").textContent = !next ? "Hết tuần" : next.day === week[turn].day ? "Còn nữa" : "Qua " + DAYS[next.day].replace(/^T/, "t");
  hold();
  element("next").focus({ preventScroll: true });
}

function dial() {
  element("amount-out").textContent = money(Number(element("amount").value));
  element("amount").setAttribute("aria-valuetext", element("amount-out").textContent);
}

// guess is null when the money ran out before Sunday.
function finish(guess, stuck = "") {
  const real = left(spent);
  const small = leak(spent);
  element("score").textContent = stuck ? `Kẹt tiền ${DAYS[week[turn].day].replace(/^T/, "t")}` : real ? `Còn ${money(real)}` : "Còn cái ví";
  element("line").textContent = stuck || verdict(guess, real);
  element("leak").textContent = small;
  element("leak").hidden = !small;
  element("notes").innerHTML = `<span class="wallet">${wallet}</span>` + (real ? notes(pieces(real)) : "<b>trống trơn</b>");
  element("list").replaceChildren(...spent.map(([name, cost, day]) => {
    const item = document.createElement("li");
    const words = document.createElement("span");
    const price = document.createElement("b");
    words.textContent = `${DAYS[day]}: ${name}`;
    price.textContent = money(cost);
    item.append(words, price);
    return item;
  }));
  document.querySelector("#end details").open = false;
  show("end", "score");
}

function start() {
  week = plan(shuffle);
  turn = 0;
  spent = [];
  pose();
}

document.querySelectorAll(".wallet").forEach(node => { node.innerHTML = wallet; });
element("purse").innerHTML = notes([100, 50, 20, 20, 10]);
element("idea").textContent = IDEA;
element("book").textContent = BOOK;
element("author").textContent = AUTHOR;
element("amount").max = START;
element("amount").addEventListener("input", dial);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("open").addEventListener("click", () => finish(Number(element("amount").value)));
element("next").addEventListener("click", () => {
  turn++;
  if (turn < week.length) return pose();
  element("amount").value = START / 2;
  dial();
  show("guess", "guess-title");
});
