// What the four "Xin sao cho được?" tools share: the six requests, who is asked, and carrying both from tool to tool.
// The choice lives only in the address (?xin=sinh-nhat&ai=me). Nothing is stored or sent. Rules and tests may import this file:
// nothing here touches the page by itself.
import { ART, MOMENTS } from "./hinh.js";

// ask: goes after "con xin". The names are what the cards say.
export const REQUESTS = [
  { id: "sinh-nhat", name: "Đi sinh nhật bạn", ask: "đi sinh nhật bạn" },
  { id: "ve-tre", name: "Về trễ một tiếng", ask: "về trễ một tiếng" },
  { id: "nuoi-meo", name: "Nuôi một con mèo", ask: "nuôi một con mèo" },
  { id: "hoc-dan", name: "Học đàn, vẽ hay võ", ask: "đi học một môn con thích" },
  { id: "bot-hoc", name: "Bớt một buổi học thêm", ask: "bớt một buổi học thêm" },
  { id: "go-cua", name: "Vô phòng thì gõ cửa", ask: "mỗi lần vô phòng con thì gõ cửa giùm con" }
];
export const PEOPLE = [{ id: "me", word: "mẹ" }, { id: "ba", word: "ba" }, { id: "ba-ngoai", word: "bà" }];
export const TOOLS = [
  { id: "noi-thu", name: "Nói thử" },
  { id: "soan-cau", name: "Soạn câu xin" },
  { id: "nghe-khong", name: "Nghe chữ “không”" },
  { id: "giu-keo", name: "Giữ kèo" }
];

export const big = words => words[0].toUpperCase() + words.slice(1);
// Write every sentence with {ai} (mẹ) and {Ai} (Mẹ), never with "mẹ" itself, so it also fits ba and bà.
export const say = (words, person) => words.replaceAll("{ai}", person.word).replaceAll("{Ai}", big(person.word));

const find = (list, id) => list.find(item => item.id === id);
// an unknown or missing value is simply the first one: an old link must never break the page
export function chosen(search) {
  const asked = new URLSearchParams(search);
  return { request: find(REQUESTS, asked.get("xin")) || REQUESTS[0], person: find(PEOPLE, asked.get("ai")) || PEOPLE[0] };
}
export const address = (tool, { request, person }) => `/choi/xin/${tool ? tool + "/" : ""}?xin=${request.id}&ai=${person.id}`;

export const $ = id => document.getElementById(id);
export const make = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };
export function button(words, act, quiet) {
  const node = make("button", { type: "button", className: quiet ? "back" : "go", textContent: words });
  node.addEventListener("click", () => act(node));
  return node;
}

// One <section> at a time. The focus goes to the heading of the new one, and a double tap cannot press the button that took its place.
const HOLD_MS = 350;
let heldUntil = 0;
export const held = () => performance.now() < heldUntil;
export function open(id) {
  for (const section of document.querySelectorAll("main > section")) section.hidden = section.id !== id;
  heldUntil = performance.now() + HOLD_MS;
  scrollTo(0, 0);
  $(id).querySelector("h1,h2")?.focus({ preventScroll: true });
}
if (typeof document !== "undefined") document.addEventListener("click", event => { if (held() && event.target.closest("button")) { event.stopPropagation(); event.preventDefault(); } }, true);

function choice(name, legend, className, list, now, face, change) {
  const box = make("fieldset", { className }, make("legend", { textContent: legend }));
  for (const item of list) {
    const input = make("input", { type: "radio", name, value: item.id, checked: item === now });
    input.addEventListener("change", () => change(item));
    box.append(make("label", {}, input, face(item)));
  }
  return box;
}
// Draws "Xin ai?" and "Xin gì?" into host. now is the object from chosen(); it is kept up to date, and changed(now) runs after each choice.
// { only: [ids] } leaves out requests a tool really cannot use; { requests: false } asks only for the person; { who } is that question.
export function picker(host, now, changed = () => {}, { only, requests = true, who = "Xin ai?" } = {}) {
  const list = only ? REQUESTS.filter(item => only.includes(item.id)) : REQUESTS;
  if (!list.includes(now.request)) now.request = list[0];
  const update = () => { history.replaceState(null, "", address(location.pathname.split("/")[3], now)); links(now); changed(now); };
  const parts = [choice("ai", who, "people", PEOPLE, now.person, item => make("span", { textContent: big(item.word) }), item => { now.person = item; update(); })];
  if (requests) parts.push(choice("xin", "Xin gì?", "requests", list, now.request, item => make("span", { className: "paper" }, make("span", { className: "art " + item.id, innerHTML: ART[item.id] }), make("span", { className: "name", textContent: item.name })), item => { now.request = item; update(); }));
  host.replaceChildren(...parts);
  links(now);
}
// Every <a data-tool="soan-cau"> takes the same request and person along.
export function links(now) {
  for (const link of document.querySelectorAll("a[data-tool]")) link.href = address(link.dataset.tool, now);
  // the painted place and the pictures follow the request: data-ve="xin" is the request itself, any other name is one of the four moments
  $("page").dataset.xin = now.request.id;
  for (const place of document.querySelectorAll("[data-ve]")) place.innerHTML = MOMENTS[place.dataset.ve] || ART[now.request.id];
}
