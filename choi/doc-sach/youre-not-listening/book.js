// You're Not Listening: Cóc tells a story in four parts, and your own story keeps covering his.
// Say it and that part is gone. Swallow it and you hear on. In the end Cóc asks for yours.
import { element, hold, leaves, show, shuffle } from "/choi/doc-sach/sach.js";
import { FACES, face } from "/choi/tin-hay-xao/art.js";

const STORY = [
  { scene: "one", start: "Sáng nay mình ra hiên…", words: "Sáng nay mình ra hiên, mất tiêu một chiếc dép!", mine: "Mình cũng mất dép hoài nè!", stolen: "Cả bàn quay qua nghe chuyện dép của bạn. Cóc quên khúc này luôn.", ask: "Rồi ai lấy?" },
  { scene: "prints", start: "Mình thấy dưới đất có…", words: "Mình thấy dưới đất có dấu chân, nhỏ xíu, đi ra bờ ao.", mine: "Hôm qua mình cũng ra ao nè!", stolen: "Ai cũng hỏi hôm qua bạn ra ao làm gì. Cóc ngồi khuấy trà.", ask: "Ra tới ao thấy gì?" },
  { scene: "nest", start: "Ra tới nơi, trong dép…", words: "Ra tới nơi, trong dép có ba con chim non đang ngủ.", mine: "Nhà mình cũng có chim nè!", stolen: "Bạn tả con chim nhà bạn. Tả luôn cái lồng. Cóc gật gật.", ask: "Sao lại ngủ trong dép?" },
  { scene: "rain", start: "Thì ra tối qua mưa…", words: "Thì ra tối qua mưa lớn, cái tổ bị cuốn mất rồi.", mine: "Tối qua mình cũng ướt nhẹp!", stolen: "Bạn kể vụ mắc mưa, có diễn lại. Cóc nói: “Ờ, mưa lớn ha.”", ask: "Vậy giờ dép tính sao?" }
];
const ANSWERS = [
  { say: "Ra đòi lại dép!", back: "Đòi hả? Trong dép có ba con chim non mà!" },
  { say: "Mua ổ khóa, khóa dép.", back: "Khóa rồi tụi chim non ngủ ở đâu?" },
  { say: "Để đó, kiếm thêm rơm.", back: "Đúng ý mình luôn! Đi kiếm rơm với mình không?" }
];
let turn = 0;
let heard = []; // true: swallowed your own story and heard this part

const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const at = (x, y, scale, inner) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
const picture = inner => `<svg viewBox="0 0 320 150" aria-hidden="true">${inner}</svg>`;
const sandal = '<path d="M-46 0q0-15 20-15 16 0 30 3 38-6 38 12 0 18-38 12-14 3-30 3-20 0-20-15z" fill="#6a2028" transform="translate(0 5)"/><path d="M-46 0q0-15 20-15 16 0 30 3 38-6 38 12 0 18-38 12-14 3-30 3-20 0-20-15z" fill="#3f6f9a"/><path d="M30 0Q14 -3 -4 -13M30 0Q14 3 -4 13" stroke="#f0c14b" stroke-width="6" fill="none" stroke-linecap="round"/>';
const chick = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#f0c14b"/><path d="M${x - 8} ${y - 2}q3 4 6 0M${x + 2} ${y - 2}q3 4 6 0" stroke="#171a1c" stroke-width="2" fill="none"/><path d="M${x - 3} ${y + 4}h6l-3 4z" fill="#b3682d"/>`;
const foot = (x, y) => `<path d="M${x} ${y}l-9-5M${x} ${y}l-11 2M${x} ${y}l-8 8M${x} ${y}l7 1" stroke="#6a2028" stroke-width="3.5" stroke-linecap="round"/>`;
const SCENES = {
  one: picture(box(0, 0, 320, 150, "#eed6b2") + box(0, 0, 320, 24, "#b3682d") + box(238, 24, 60, 90, "#644629") + box(0, 114, 320, 36, "#c57a45") + box(52, 92, 190, 44, "#a3202b", 4) + at(104, 114, .9, sandal) + `<g fill="none" stroke="#fffdf6" stroke-width="3" stroke-dasharray="7 6"><ellipse cx="190" cy="114" rx="40" ry="15"/></g><text x="190" y="122" font-size="24" font-weight="700" text-anchor="middle" fill="#fffdf6">?</text>`),
  prints: picture(box(0, 0, 320, 150, "#e0c79a") + `<path d="M218 0q-34 40-8 80t-6 70h116V0z" fill="#8fb3d4"/><path d="M250 44q12-6 24 0t24 0M244 98q12-6 24 0t24 0" stroke="#fffdf6" stroke-width="4" fill="none"/>` + [[26, 128], [52, 104], [84, 112], [110, 84], [142, 88], [166, 58], [196, 60]].map(([x, y]) => foot(x, y)).join("")),
  nest: picture(box(0, 0, 320, 150, "#cfd6ac") + `<path d="M0 116q80-16 160-4t160-8v46H0z" fill="#7d8f3a"/>` + at(160, 100, 2, sandal) + chick(92, 86) + chick(116, 78) + chick(138, 90) + `<text x="222" y="42" font-size="24" font-weight="700" fill="#47525a">z</text><text x="240" y="26" font-size="17" font-weight="700" fill="#47525a">z</text>`),
  rain: picture(box(0, 0, 320, 150, "#47525a") + box(24, 0, 26, 150, "#644629") + `<path d="M40 52q52-22 104-8" stroke="#644629" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M0 116q40-12 80 0t80 0 80 0 80 0v34H0z" fill="#3f6f9a"/>` + at(218, 108, 1, '<path d="M-36 -6h72q-6 26-36 26t-36-26z" fill="#b3682d"/><path d="M-32 0 28 8M-24 12 32 -2M-38 -6h76" stroke="#e3b27c" stroke-width="4" stroke-linecap="round"/>') + `<path d="${[70, 104, 138, 172, 206, 240, 274, 302].map((x, i) => `M${x} ${12 + i % 3 * 16}l-9 24`).join("")}" stroke="#a9c4e2" stroke-width="4" stroke-linecap="round"/>`)
};
// A round belly that fills up with everything you did not say.
const belly = full => `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M12 6h56q4 20 6 36 0 32-34 32T6 42Q8 26 12 6z" fill="#40561f"/><ellipse cx="40" cy="46" rx="29" ry="25" fill="#e8b488"/>${[[28, 38], [51, 37], [30, 57], [52, 56]].slice(0, full).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#f0c14b"/><path d="M${x - 4} ${y}h8" stroke="#6a2028" stroke-width="2.5" stroke-linecap="round"/>`).join("")}<path d="M38 47q2 3 4 0" stroke="#8d4d24" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
const voice = (name, says) => `<div class="voice"><span class="face" aria-hidden="true">${face("toad")}</span><p><b>${name}</b>${says}</p></div>`;
const swallowed = () => STORY.filter((_, index) => heard[index]);

// On a small phone the new button can be below the fold.
function reveal(id) {
  element(id).focus({ preventScroll: true });
  element(id).scrollIntoView({ block: "nearest" });
}

function pose() {
  const now = STORY[turn];
  element("count").textContent = `Khúc ${turn + 1}/${STORY.length}`;
  element("leaves").innerHTML = leaves(STORY.length, turn);
  element("art").innerHTML = SCENES[now.scene];
  element("thought").className = "thought";
  element("mine").textContent = now.mine;
  element("words").textContent = now.start;
  element("belly").innerHTML = belly(swallowed().length);
  element("choices").hidden = false;
  element("note").textContent = "";
  element("next").hidden = true;
  show("talk", "words");
}

function choose(quiet) {
  const now = STORY[turn];
  heard.push(quiet);
  element("choices").hidden = true;
  element("thought").classList.add(quiet ? "gone" : "loud");
  element("words").textContent = quiet ? now.words : "À… ừ.";
  element("note").textContent = quiet ? ["Ực. Một câu.", "Ực. Hai câu.", "Ực. Ba câu.", "Ực. Bốn câu, căng bụng."][swallowed().length - 1] : now.stolen;
  element("belly").innerHTML = belly(swallowed().length);
  element("next").textContent = quiet ? now.ask : "Xin lỗi, Cóc kể tiếp đi";
  element("next").hidden = false;
  hold();
  reveal("next");
}

function options(list, pick) {
  element("answers").innerHTML = list.map(words => `<button class="option" type="button">${words}</button>`).join("");
  [...element("answers").children].forEach((button, index) => button.addEventListener("click", () => pick(index)));
}

function question() {
  const list = shuffle(ANSWERS);
  element("voices").innerHTML = voice("Cóc", "Giờ mình còn có một chiếc dép. Theo bạn, mình làm sao đây?");
  options(list.map(({ say }) => say), index => yours(list[index].back));
  element("done").hidden = true;
  show("ask", "ask-title");
}

function yours(back) {
  const kept = swallowed();
  element("voices").innerHTML = voice("Cóc", back) + voice("Cóc", kept.length ? "Mà nãy giờ bạn nhịn cái gì đó? Kể đi, tới mình nghe." : "Nãy giờ nghe chuyện bạn vui ghê. Mà mình kể tới đâu rồi ta?");
  hold();
  if (!kept.length) return finishLine();
  options(kept.map(({ mine }) => mine), () => {
    element("voices").innerHTML = voice("Cóc", "Thiệt hả? Rồi sao nữa?");
    hold();
    finishLine();
  });
  element("answers").firstElementChild.focus({ preventScroll: true });
  element("answers").scrollIntoView({ block: "nearest" });
}

function finishLine() {
  element("answers").replaceChildren();
  element("done").hidden = false;
  reveal("done");
}

function finish() {
  const lost = STORY.filter((_, index) => !heard[index]);
  const total = STORY.length - lost.length;
  element("end-title").textContent = !lost.length ? "Nghe trọn câu chuyện." : !total ? "Cả bàn nghe chuyện của bạn." : `Nghe được ${total} trên ${STORY.length} khúc.`;
  element("result").textContent = lost.length ? "Khúc bạn lỡ mất:" : "Nuốt bốn câu “mình cũng vậy”. Bụng hơi căng, mà đáng.";
  element("missed").innerHTML = lost.map(({ words }) => `<li>${words}</li>`).join("");
  show("end", "end-title");
}

function start() {
  turn = 0;
  heard = [];
  pose();
}

element("say").addEventListener("click", () => choose(false));
element("swallow").addEventListener("click", () => choose(true));
element("next").addEventListener("click", () => { turn++; if (turn < STORY.length) pose(); else question(); });
element("done").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("toad").innerHTML = face("toad");
element("hero").innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M36 180q0-60 66-60t66 60z" fill="#a3202b"/>${at(102, 88, 2, FACES.toad)}<path d="M176 74q-10-34 24-34 10-26 44-14 34-14 48 16 26 6 14 36 2 32-30 28-18 18-42 6-26 10-36-8-26-4-22-30z" fill="#f0c14b"/><circle cx="286" cy="138" r="10" fill="#f0c14b"/><circle cx="304" cy="160" r="6" fill="#f0c14b"/><text x="242" y="62" font-size="19" font-weight="700" text-anchor="middle" fill="#6a2028">Mình cũng</text><text x="242" y="86" font-size="19" font-weight="700" text-anchor="middle" fill="#6a2028">vậy nè!</text></svg>`;
