// Dollars and Sense: pay for four things note by note, four more with one tap each, then guess both totals.
// Amounts are in thousands of đồng.
import { element, leaves, show, shuffle } from "/choi/doc-sach/sach.js";
import { PICTURES, wallet } from "/choi/mot-tuan/art.js";
import { money } from "/choi/mot-tuan/rules.js";

const THINGS = [
  ["Trà sữa cho Cóc", 35, "nuoc"], ["Hai xiên cá viên", 15, "ca"], ["Bánh tráng trộn", 20, "tron"], ["Con gấu một mắt", 30, "gau"], ["Đôi dép chíp chíp", 40, "dep"],
  ["Cái hộp bí mật", 25, "qua"], ["Áo mưa trời nắng", 10, "mua"], ["Sáu lượt ném vòng", 30, "vong"], ["Cây viết kêu cạp", 15, "viet"], ["Hộp cá cho mèo", 20, "meo"]
];
const NOTES = [5, 10, 20];
const EACH = 4;
const ROUNDS = [{ way: "Lượt đầu: trả bằng tiền mặt.", name: "Tiền mặt", guess: "paper" }, { way: "Lượt sau: trả bằng điện thoại.", name: "“Tít”", guess: "phone" }];
let cart = [];
let turn = 0;
let given = [];

const sum = list => list.reduce((total, amount) => total + amount, 0);
const note = value => `<i class="bank n${value}">${value}</i>`;

function count(message = "") {
  const [, cost] = cart[turn];
  element("given").innerHTML = given.length ? `<span class="handed" aria-hidden="true">${given.map(note).join("")}</span><span>${message || (sum(given) === cost ? "Đủ rồi." : `Mới có ${money(sum(given))}.`)}</span>` : "Chạm vô tiền để trả.";
  element("hand").hidden = sum(given) !== cost;
}

function pose() {
  const [name, cost, picture] = cart[turn];
  const phone = turn >= EACH;
  given = [];
  element("way").textContent = ROUNDS[Number(phone)].way;
  element("count").textContent = `Món ${turn % EACH + 1}/${EACH}`;
  element("leaves").innerHTML = leaves(EACH, turn % EACH);
  element("art").innerHTML = PICTURES[picture];
  element("thing").textContent = name;
  element("cost").textContent = money(cost);
  element("cash").hidden = phone;
  element("beep").hidden = !phone;
  count();
  if (phone) element("hand").hidden = true;
  show("pay", "thing");
}

function next() {
  turn++;
  if (turn < cart.length) return pose();
  for (const { guess } of ROUNDS) element(guess).value = 75;
  dial();
  show("guess", "guess-title");
}

function dial() {
  for (const { guess } of ROUNDS) element(guess + "-out").textContent = money(Number(element(guess).value));
}

function verdict(paper, phone) {
  if (paper === 0 && phone === 0) return "Trúng cả hai lượt. Trong đầu có máy tính hả?";
  if (paper === phone) return "Hai lượt lệch bằng nhau. Huề.";
  return phone > paper ? "Lần này lượt “tít” khó nhớ hơn." : "Lần này bạn nhớ lượt “tít” rõ hơn. Ngược với sách, mà vui.";
}

function finish() {
  const rounds = ROUNDS.map((round, at) => {
    const items = cart.slice(at * EACH, (at + 1) * EACH);
    const real = sum(items.map(([, cost]) => cost));
    const guess = Number(element(round.guess).value);
    return { ...round, items, real, guess, off: Math.abs(guess - real) };
  });
  element("receipts").innerHTML = rounds.map(({ name, items, real, guess, off }) => `<div class="receipt"><h3>${name}</h3><ul>${items.map(([thing, cost]) => `<li><span>${thing}</span><b>${cost}</b></li>`).join("")}</ul><p class="total">${money(real)}</p><p>Bạn đoán ${money(guess)}. ${off ? `Lệch ${money(off)}.` : "Trúng phóc."}</p></div>`).join("");
  element("end-title").textContent = `Xài hết ${money(rounds[0].real + rounds[1].real)}.`;
  element("result").textContent = verdict(rounds[0].off, rounds[1].off);
  show("end", "end-title");
}

function start() {
  cart = shuffle(THINGS).slice(0, EACH * 2);
  turn = 0;
  pose();
}

element("piles").innerHTML = NOTES.map(value => `<button class="bank n${value}" type="button" aria-label="${money(value)}">${value}</button>`).join("");
[...element("piles").children].forEach((pile, at) => pile.addEventListener("click", () => {
  const [, cost] = cart[turn];
  const room = cost - sum(given);
  if (!room) return;
  if (NOTES[at] > room) return count("Dư rồi. Lấy ít hơn.");
  given.push(NOTES[at]);
  count();
  if (!element("hand").hidden) element("hand").scrollIntoView({ block: "nearest" });
}));
element("hand").addEventListener("click", next);
element("beep").addEventListener("click", next);
for (const { guess } of ROUNDS) element(guess).addEventListener("input", dial);
element("count-up").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true"><path transform="translate(80 42)" d="M24 0A6.9 6.9 0 0 1 20.8 12A6.9 6.9 0 0 1 12 20.8A6.9 6.9 0 0 1 0 24A6.9 6.9 0 0 1 -12 20.8A6.9 6.9 0 0 1 -20.8 12A6.9 6.9 0 0 1 -24 0A6.9 6.9 0 0 1 -20.8 -12A6.9 6.9 0 0 1 -12 -20.8A6.9 6.9 0 0 1 -0 -24A6.9 6.9 0 0 1 12 -20.8A6.9 6.9 0 0 1 20.8 -12A6.9 6.9 0 0 1 24 0Z" fill="#40561f" stroke="#fffdf6" stroke-width="4"/><path transform="translate(128 44)" d="M24 0A6.9 6.9 0 0 1 20.8 12A6.9 6.9 0 0 1 12 20.8A6.9 6.9 0 0 1 0 24A6.9 6.9 0 0 1 -12 20.8A6.9 6.9 0 0 1 -20.8 12A6.9 6.9 0 0 1 -24 0A6.9 6.9 0 0 1 -20.8 -12A6.9 6.9 0 0 1 -12 -20.8A6.9 6.9 0 0 1 -0 -24A6.9 6.9 0 0 1 12 -20.8A6.9 6.9 0 0 1 20.8 -12A6.9 6.9 0 0 1 24 0Z" fill="#a3202b" stroke="#fffdf6" stroke-width="4"/>${wallet.replace("<svg ", '<svg x="20" y="46" width="170" height="112" style="width:170px;height:112px" ')}<g transform="rotate(10 244 92)"><rect x="210" y="34" width="68" height="118" rx="10" fill="#171a1c"/><rect x="216" y="44" width="56" height="96" rx="3" fill="#a9c4e2"/><text x="244" y="100" font-size="24" font-weight="700" text-anchor="middle" fill="#6a2028">Tít!</text></g><path d="M284 34q14 8 16 26M294 18q22 12 24 40" stroke="#6a2028" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
