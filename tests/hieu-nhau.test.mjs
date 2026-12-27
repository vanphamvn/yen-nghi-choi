// Hiểu nhau cỡ nào? (/choi/hieu-nhau/): the packs match the approved wording, the rules add up, nothing is stored or sent.
// Run without dependencies: node --test tests/hieu-nhau.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import friends from "../choi/hieu-nhau/packs/ban-be.js";
import school from "../choi/hieu-nhau/packs/di-hoc.js";
import phone from "../choi/hieu-nhau/packs/dien-thoai.js";
import parents from "../choi/hieu-nhau/packs/ba-me.js";
import tet from "../choi/hieu-nhau/packs/tet.js";
import venting from "../choi/hieu-nhau/packs/than-tho.js";
import othersChild from "../choi/hieu-nhau/packs/con-nha-nguoi-ta.js";
import longTime from "../choi/hieu-nhau/packs/lau-qua-khong-gap.js";
import skills from "../choi/hieu-nhau/packs/tai-le.js";
import secrets from "../choi/hieu-nhau/packs/dung-ke-ai-nha.js";
import growing from "../choi/hieu-nhau/packs/lon-roi-nha.js";
import siblings from "../choi/hieu-nhau/packs/anh-chi-em.js";
import quarrel from "../choi/hieu-nhau/packs/gian-nhau-roi.js";
import hobbies from "../choi/hieu-nhau/packs/me-du-lam.js";
import rules from "../choi/hieu-nhau/packs/ai-noi-vay.js";
import leaving from "../choi/hieu-nhau/packs/sap-di-xa.js";
import nine from "../choi/hieu-nhau/packs/cuoi-lop-9.js";
import lastYear from "../choi/hieu-nhau/packs/nam-cuoi.js";
import { GROUPS } from "../choi/hieu-nhau/packs/all.js";
import { PICTURES, branch } from "../choi/hieu-nhau/art.js";
import { tally, endingIndex, nextToGuess, onShow, souvenirText } from "../choi/hieu-nhau/rules.js";
import { insideAnotherApp } from "../choi/ky-niem.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/hieu-nhau/";
// in the order of the document
const ALL = [friends, school, phone, parents, tet, venting, othersChild, longTime, skills, secrets, growing, siblings, quarrel, hobbies, rules, leaving, nine, lastYear];
const FILES = ["index.html", "game.js", "rules.js", "art.js", "hieu-nhau.css", "packs/all.js", ...ALL.map(pack => "packs/" + pack.id + ".js")].map(name => dir + name).concat("choi/ky-niem.js");

test("every pack says exactly what the document says", () => {
  const sections = read("docs/teen-corner/hieu-nhau-packs.md").split(/^## Pack \d+: /m).slice(1);
  assert.equal(sections.length, ALL.length);
  ALL.forEach((pack, at) => {
    const text = sections[at].split(/^## /m)[0];
    const rows = [...text.matchAll(/^\| [A-Z]{2}\d \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map(row => row.slice(1));
    const endings = [...text.matchAll(/^\| (?:0–1|2–3|4–5|6) \| (.+?) \|$/gm)].map(row => row[1]);
    assert.ok(text.startsWith(pack.title + "\n"), pack.title);
    assert.equal(rows.length, 6, pack.title);
    assert.deepEqual(pack.questions, rows);
    assert.equal(endings.length, 4, pack.title);
    assert.deepEqual(pack.endings, endings);
    assert.ok(text.includes("> " + pack.idea + "\n"), pack.title + " idea");
    assert.ok(text.includes("*" + pack.book + "*, " + pack.author), pack.title + " book");
  });
});

test("six answered questions give the approved ending groups", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(matched => endingIndex({ asked: 6, matched })), [0, 0, 1, 1, 2, 2, 3]);
});

test("skipped questions leave the total, and too few give no ending", () => {
  assert.deepEqual(tally([0, 1, null, 1, 0, 0], [0, 0, null, 1, null, 0]), { asked: 4, matched: 3 });
  assert.equal(endingIndex({ asked: 3, matched: 3 }), 3);
  for (const asked of [0, 1, 2]) assert.equal(endingIndex({ asked, matched: asked }), null);
});

test("the guesser never sees a question the first person skipped", () => {
  assert.equal(nextToGuess([null, null, 1], 0), 2);
  assert.equal(nextToGuess([0, null, null], 1), -1);
  assert.equal(nextToGuess([null, null], 0), -1);
});

test("Góc chơi links to the game, the game links back, and no score is promised away", () => {
  const hub = read("choi/index.html");
  assert.equal(hub.includes('href="/choi/hieu-nhau/"'), !offline("/choi/hieu-nhau/"));
  assert.ok(existsSync(new URL(dir + "ban.svg", root)));
  assert.ok(read(dir + "index.html").includes('href="/choi/"'));
  assert.doesNotMatch(hub, /Không tính điểm/, "this game shows how many guesses matched");
});

test("nothing is stored, sent or typed in", () => {
  for (const path of FILES) assert.doesNotMatch(read(path), /localStorage|sessionStorage|document\.cookie|indexedDB|\bcaches\b|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form|<textarea|type="text"/, path);
});

test("every local file and every element the page looks up exists", () => {
  const html = read(dir + "index.html");
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) assert.ok(existsSync(new URL(link.slice(1) + (link.endsWith("/") ? "index.html" : ""), root)), link);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes('id="' + id + '"'), "missing #" + id);
});

test("every question has its own picture, and the branch shows matches and misses", () => {
  for (const pack of ALL) {
    assert.equal(PICTURES[pack.id].length, 6, pack.title);
    assert.equal(new Set(PICTURES[pack.id]).size, 6, pack.title);
  }
  const drawn = branch(["on", "off", "skip", "on", "on", "off"]);
  assert.equal(drawn.match(/class="stay"/g).length, 3);
  assert.equal(drawn.match(/class="fall"/g).length, 2);
});

test("the end screen opens the shelf page of the same book", () => {
  for (const topic of ALL) {
    const page = read("choi/doc-sach/" + topic.shelf + "/index.html");
    assert.ok(page.includes("<title>" + topic.book + " "), topic.book);
    assert.ok(read("choi/doc-sach/index.html").includes('href="/choi/doc-sach/' + topic.shelf + '/"'), topic.book + " on the shelf");
  }
});

test("the parents pack fits a parent too: no friend and no sore subjects", () => {
  assert.doesNotMatch(JSON.stringify(parents), /đứa|tiền|điểm|phạt|đánh|la mắng|người yêu/i);
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const line of [parents.ask + " Đừng cho người kia thấy.", parents.guess, parents.guessAlone, parents.guessedAlone + "…"]) assert.ok(doc.includes("| " + line + " |"), line);
  for (const [question, ...choices] of parents.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Tết pack fits anyone in the family, and leaves out what relatives should not ask", () => {
  assert.doesNotMatch(JSON.stringify(tet), /đứa bạn|bạn thân|lì xì|tiền|điểm|học giỏi|người yêu|cưới|mập|ốm|cân|kg/i);
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const line of [tet.guessAlone, tet.guessedAlone + "…"]) assert.ok(doc.includes("| " + line + " |"), line);
  for (const [question, ...choices] of tet.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Than thở pack keeps to small complaints, and every line fits its paper", () => {
  assert.doesNotMatch(JSON.stringify(venting), /điểm|kiểm tra|tiền|người yêu|thích thầm|cưới|mập|ốm|xấu|đẹp|đánh|la mắng|phạt|ba mẹ|gia đình|trầm cảm|tự tử/i);
  assert.equal(venting.until, undefined);
  for (const line of ["ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(venting[line], undefined, line + ": two friends play, so the usual lines stay");
  for (const [question, ...choices] of venting.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the \"Con nhà người ta\" pack is for two friends, keeps to the limits and leaves the sore subjects out", () => {
  assert.doesNotMatch(JSON.stringify(othersChild), /điểm|hạng|học giỏi|phạt|đánh|la mắng|người yêu|hẹn hò|mập|ốm|xinh|đẹp|cân|tiền|nghèo|giàu|nói dối|nói xạo|giấu/i);
  for (const key of ["ask", "guess", "guessAlone", "guessedAlone", "until"]) assert.equal(othersChild[key], undefined, key);
  for (const [question, ...choices] of othersChild.questions) {
    assert.equal(choices.length, 2, question);
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the pack about old friends keeps the writing limits, and stays with people they already know", () => {
  assert.doesNotMatch(JSON.stringify(longTime), /người lạ|trên mạng|kết bạn|làm quen|tiền|điểm|học giỏi|người yêu|crush|thích thầm|đẹp|xấu|mập|ốm|đánh|tẩy chay|cục yên/i);
  assert.ok(longTime.title.length <= 40);
  for (const [question, ...choices] of longTime.questions) {
    assert.ok(question.length <= 40, question);
    assert.equal(choices.length, 2, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Tài lẻ pack stays short, silly and off the sore subjects", () => {
  assert.doesNotMatch(JSON.stringify(skills), /tiền|điểm|học giỏi|thi đậu|người yêu|thích thầm|đẹp|xấu|mập|ốm|cân|kg|đánh|phạt/i);
  assert.doesNotMatch(JSON.stringify([skills.endings, skills.idea]), /(bạn|mình|đứa kia) (có tài|giỏi)/i, "nobody is told what they are good at");
  for (const [question, ...choices] of skills.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the secrets pack always ends by sending danger to an adult, and never hides that line", () => {
  // Do not shorten or move this sentence: without it the pack could teach a child to keep a harmful secret.
  const danger = "Riêng chuyện nguy hiểm thì kể người lớn liền, khỏi hỏi.";
  assert.ok(secrets.idea.endsWith(" " + danger), "the idea must end with the whole sentence about danger");
  const html = read(dir + "index.html");
  assert.match(html, /<section id="end"[\s\S]*<p id="idea-text"><\/p>[\s\S]*<\/section>/, "the idea is on the end screen");
  assert.ok(html.indexOf('id="idea"') > html.indexOf("</details>"), "and not inside the list that folds away");
  assert.match(read(dir + "game.js"), /element\("idea-text"\)\.textContent = pack\.idea;/, "the idea is written out whole");
  assert.doesNotMatch(read(dir + "hieu-nhau.css"), /line-clamp|text-overflow/, "and never cut off");
  assert.equal(secrets.ideaAlways, true, "it also shows after too many skips");
  assert.ok(read(dir + "game.js").includes('element("idea").hidden = tooFew && !pack.ideaAlways;'), "and the end screen reads that flag");
  for (const pack of ALL.filter(pack => pack !== secrets)) assert.equal(pack.ideaAlways, undefined, pack.title + " hides its idea after too many skips, as before");
});

test("the secrets pack keeps to silly secrets between friends, in short lines", () => {
  assert.doesNotMatch(JSON.stringify(secrets), /điểm|học giỏi|thi rớt|người yêu|crush|thích thầm|hẹn hò|mập|ốm|xấu|đẹp|cân nặng|tiền|nghèo|giàu|đánh|đập|ba mẹ|phụ huynh|thầy|cô giáo/i);
  for (const key of ["ask", "guess", "guessAlone", "guessedAlone", "until"]) assert.equal(secrets[key], undefined, key + ": two friends, all year, so the usual lines");
  for (const [question, ...choices] of secrets.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Lớn rồi nha pack leaves out bodies, danger, marks and secrets, and never laughs at asking for help", () => {
  const words = JSON.stringify([growing.title, growing.questions, growing.endings, growing.idea]);
  assert.doesNotMatch(words, /dậy thì|cơ thể|cao|lùn|mập|ốm|mụn|xấu|đẹp|người yêu|thích thầm|tiền|điểm|kiểm tra|đánh|la mắng|phạt/i);
  assert.doesNotMatch(words, /bếp|lửa|dao|bơi|sông|ra đường|người lạ|trốn|lén|giấu|nói dối|đừng kể/i, "danger, or hiding things from parents");
  assert.doesNotMatch(words, /nhát|mít ướt|trẻ con|con nít quá|lớn rồi mà|còn sợ|tuổi|lớp \d/i, "asking for help is never childish, and no age is shown");
  assert.equal(growing.until, undefined);
  for (const key of ["ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(growing[key], undefined, key + ": two friends play, so the usual lines stay");
  for (const [question, ...choices] of growing.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  for (const ending of growing.endings) assert.ok(ending.length <= 50, ending);
  assert.ok(growing.idea.length <= 110, growing.idea);
});

test("the Anh chị em pack never says who is older, keeps to the light side, and every line fits its paper", () => {
  const said = [siblings.title, siblings.guessAlone, siblings.guessedAlone, ...siblings.questions.flat(), ...siblings.endings, siblings.idea].join("\n");
  const word = words => new RegExp("(?<!\\p{L})(?:" + words + ")(?!\\p{L})", "iu"); // whole words: "ba" is not in "bánh"
  assert.match("Mình cắt, nó lựa", word("nó"), "the check itself finds a word");
  assert.doesNotMatch(said, word("nó|đứa kia|đứa bạn|bạn thân|anh hai|chị hai|anh trai|chị gái|em trai|em gái|em út|con một"), "nobody is made the older or younger one, or a friend");
  assert.doesNotMatch(said, word("đánh|đập|đấm|đá|tát|đòn|phạt|la mắng|cưng|thương hơn|thiên vị|điểm|học giỏi|giỏi hơn|con nhà người ta|tiền|nghèo|giàu|người yêu|mập|ốm|lùn|xấu|đẹp"), "hitting, favourites, marks, money, looks");
  assert.doesNotMatch(said, word("ba|mẹ|má|bố|ly dị|ly hôn"), "not everyone lives with both parents");
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const line of [siblings.guessAlone, siblings.guessedAlone + "…"]) assert.ok(doc.includes("| " + line + " |"), line);
  for (const [question, ...choices] of siblings.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  for (const ending of siblings.endings) assert.ok(ending.length <= 50, ending);
  assert.ok(siblings.idea.length <= 110, siblings.idea);
});

test("the quarrel pack cannot restart a quarrel or blame anyone, and every line fits its paper", () => {
  const words = JSON.stringify(quarrel);
  assert.doesNotMatch(words, /bắt nạt|tẩy chay|nghỉ chơi|hăm|dọa|đánh|chửi|ghét|người yêu|bồ|ghen|chia tay|điểm|tiền|mập|ốm|xấu|đẹp/i, "bullying, threats, couples and the usual sore subjects");
  assert.doesNotMatch(words, /tại (?:nó|mày|bạn|đứa)|lỗi (?:của|tại)|ai (?:sai|đúng)|có lỗi|tha thứ|bỏ qua|phải xin lỗi|vì sao|tại sao|không hợp|chưa hiểu nhau/i, "who was wrong, why it began, having to forgive");
  assert.match(quarrel.endings[0], /không tại ai hết/, "a low score is nobody's fault");
  assert.equal(quarrel.until, undefined);
  for (const line of ["ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(quarrel[line], undefined, line + ": two friends play, so the usual lines stay");
  for (const [question, ...choices] of quarrel.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  for (const ending of quarrel.endings) assert.ok(ending.length <= 50, ending);
  assert.ok(quarrel.idea.length <= 110, quarrel.idea);
});

test("the Mê dữ lắm pack loves hobbies, never people, and calls nobody addicted or silly", () => {
  const { questions, endings, idea } = hobbies;
  const words = [...questions.flat(), ...endings, idea].join("\n");
  assert.doesNotMatch(words, /nghiện|ghiền|cuồng|khùng|điên|dở hơi|nhảm|trẻ con|con nít|vô bổ|phí thời gian/i, "addicted or silly");
  assert.doesNotMatch(words, /yêu|crush|thích thầm|thần tượng|idol|(?:mê|thương|thích) (?:nó|đứa|bạn|ai|người|anh|chị|em|cậu)(?!\p{L})/iu, "a person");
  assert.doesNotMatch(words, /tiền|mua|giá|nạp|cá cược|cá độ|điểm|kiểm tra|học bài|giỏi|xấu|mập|đánh|chửi|ba mẹ|giấu/i, "sore subjects, or another pack's topic");
  // A capital in the middle of a sentence would be a name: no real artists, brands, games or teams.
  assert.doesNotMatch(words, /[\p{Ll}\d,] \p{Lu}/u, "a name");
  for (const line of ["until", "ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(hobbies[line], undefined, line + ": two friends play, all year, so the usual lines stay");
  for (const [question, ...choices] of questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  for (const ending of endings) assert.ok(ending.length <= 50, ending);
  assert.ok(idea.length <= 110, idea);
  assert.match(read(dir + "packs/me-du-lam.js").split("\n")[0], /Released by the owner/, "the first line says who released it");
});

test("the Ai nói vậy? pack laughs at the rule, never at a boy or a girl", () => {
  const doc = read("docs/teen-corner/hieu-nhau-packs.md").split("## Pack 15: Ai nói vậy?")[1].split("\n## ")[0];
  const spares = [...doc.matchAll(/^\| AV[78] \(spare\) \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map(row => row.slice(1));
  assert.equal(spares.length, 2);
  const all = [...rules.questions, ...spares];
  const about = who => list => list.filter(([question]) => question.startsWith('"Con ' + who + " ")).length;
  for (const who of ["trai", "gái"]) assert.deepEqual([rules.questions, spares].map(about(who)), [3, 1], "as many rules about boys as about girls");
  for (const [question, ...choices] of all) {
    assert.match(question, /^"Con (trai|gái) [^"]+\." [^"]+\.$/, "a quoted rule, then what happened: " + question);
    assert.doesNotMatch(question.split('." ')[1], /con trai|con gái/i, question);
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  // Nobody picks, or is told, something about being a boy or a girl.
  const said = [...all.flatMap(row => row.slice(1)), ...rules.endings, rules.idea];
  for (const line of said) assert.doesNotMatch(line, /con trai|con gái|đàn ông|đàn bà|phụ nữ|nam|nữ/i, line);
  // Whole words only: "gay" is also inside "ngay".
  const never = ["bóng", "gay", "les", "bê đê", "pê đê", "ẻo lả", "điệu", "nam tính", "nữ tính", "đàn ông", "đàn bà", "mạnh mẽ", "yếu đuối", "nhát", "hèn", "thiệt sự là", "crush", "người yêu", "thích thầm", "bồ", "cưới", "chồng", "vợ", "mập", "ốm", "lùn", "xấu", "đẹp", "da", "tóc", "ngực", "váy", "son", "ba mẹ", "ông bà", "ông", "bà", "cha", "má", "chùa", "nhà thờ", "điểm", "tiền", "đánh", "bạn là", "mình là", "đúng chất", "ra dáng"];
  const text = [rules.title, ...all.flat(), ...said].join(" | ");
  for (const word of never) assert.doesNotMatch(text, new RegExp("(?<!\\p{L})" + word + "(?!\\p{L})", "iu"), word);
  for (const line of ["ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(rules[line], undefined, line + ": two friends play, so the usual lines stay");
  assert.ok(rules.idea.length <= 110);
  for (const ending of rules.endings) assert.ok(ending.length <= 50, ending);
});

test("the leaving pack treats going and staying alike, assumes no university, and every line fits its paper", () => {
  assert.doesNotMatch(JSON.stringify(leaving), /đại học|cao đẳng|sinh viên|trường|điểm|kỳ thi|thi đậu|thi rớt|đi thi|học giỏi|học bổng|tiền|nhà trọ|phòng trọ|thuê|nợ|lương|nghèo|giàu|cô đơn|lẻ loi|một mình|bỏ lại|bỏ quê|thành công|tương lai|người yêu|cưới|ba mẹ|say|rượu|bia/i);
  assert.ok(leaving.questions.filter(([question]) => /ở lại|về/i.test(question)).length >= 2, "at least two questions about staying or coming back");
  assert.match(leaving.idea, /Đi hay ở/);
  for (const line of ["until", "ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(leaving[line], undefined, line + ": two friends play all year, so the usual lines stay");
  // The spares follow the same limits, because one of them may take a question's place.
  const section = read("docs/teen-corner/hieu-nhau-packs.md").split("## Pack 16: " + leaving.title + "\n")[1].split(/^## /m)[0];
  const spares = [...section.matchAll(/^\| SX\d \(spare\) \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map(row => row.slice(1));
  assert.equal(spares.length, 2);
  for (const [question, ...choices] of [...leaving.questions, ...spares]) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
  for (const ending of leaving.endings) assert.ok(ending.length <= 52, ending);
  assert.ok(leaving.idea.length <= 110);
});

test("the two exam-year packs give no marks, no school names and no advice, and every line fits its paper", () => {
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const [pack, number, code] of [[nine, 17, "CL"], [lastYear, 18, "NC"]]) {
    const section = doc.split("## Pack " + number + ": " + pack.title + "\n")[1].split(/^## /m)[0];
    const spares = [...section.matchAll(new RegExp("^\\| " + code + "\\d \\(spare\\) \\| (.+?) \\| (.+?) \\| (.+?) \\|$", "gm"))].map(row => row.slice(1));
    assert.equal(spares.length, 2, pack.title);
    const words = [...pack.questions.flat(), ...spares.flat(), ...pack.endings, pack.idea].join("\n");
    assert.doesNotMatch(words, /điểm|hạng|đậu|rớt|đại học|cao đẳng|trường chuyên|trường nghề|học giỏi|thất vọng|xấu hổ|so sánh|tương lai|phải học|nên học|cố lên|áp lực|căng thẳng|trầm cảm|tiền|nghèo|người yêu|đánh|la mắng|phạt/i, pack.title);
    for (const line of ["until", "ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(pack[line], undefined, pack.title + " " + line + ": two friends play all year, so the usual lines stay");
    for (const [question, ...choices] of [...pack.questions, ...spares]) {
      assert.ok(question.length <= 40, question);
      for (const choice of choices) assert.ok(choice.length <= 25, choice);
    }
    for (const ending of pack.endings) assert.ok(ending.length <= 50, ending);
    assert.ok(pack.idea.length <= 110, pack.idea);
  }
  const stops = nine.questions.find(([question]) => question.includes("không học tiếp"));
  assert.doesNotMatch(stops.slice(1).join(" "), /sao|đừng|uổng|suy nghĩ lại/i, "nobody argues with the friend who stops studying");
});

test("every pack lies in exactly one group, five or six to a group, and has its own colour next to the others", () => {
  const css = read(dir + "hieu-nhau.css");
  const tint = pack => css.match(new RegExp("\\[data-pack=" + pack.id + "\\]\\{--tint:(#[0-9a-f]{6})\\}"))?.[1];
  assert.deepEqual(GROUPS.flatMap(group => group.packs).map(pack => pack.id).sort(), ALL.map(pack => pack.id).sort());
  for (const { title, packs } of GROUPS) {
    assert.ok(packs.length === 5 || packs.length === 6, title + ": the menu fits five or six");
    assert.ok(packs.filter(pack => !pack.until).length >= 4, title + ": enough left when a seasonal pack leaves");
    for (const pack of packs) assert.ok(tint(pack), pack.id + " has a colour");
    assert.equal(new Set(packs.map(tint)).size, packs.length, title + ": no two cards in one colour");
  }
});

test("the Tết pack stays through Rằm tháng Giêng and then leaves by itself; the others always stay", () => {
  assert.equal(onShow(tet, new Date(2027, 0, 5)), true);
  assert.equal(onShow(tet, new Date(2027, 1, 20, 23, 59)), true);
  assert.equal(onShow(tet, new Date(2027, 1, 21, 0, 0)), false);
  for (const pack of ALL.filter(pack => pack !== tet)) assert.equal(onShow(pack, new Date(2040, 5, 1)), true, pack.title);
});

test("the souvenir picture carries the score, the pack, its approved line and the date, for every score", () => {
  for (const pack of ALL) for (let matched = 0; matched <= 6; matched++) {
    const text = souvenirText(pack, { asked: 6, matched }, new Date(2026, 0, 5));
    assert.deepEqual(text, {
      name: "yen-" + pack.id + "-2026-01-05",
      eyebrow: "Hiểu nhau cỡ nào? · " + pack.title,
      title: "Trúng " + matched + " trên 6",
      line: pack.endings[[0, 0, 1, 1, 2, 2, 3][matched]],
      date: "05/01/2026"
    });
  }
  assert.equal(souvenirText(friends, { asked: 5, matched: 3 }, new Date()).title, "Trúng 3 trên 5");
  assert.equal(souvenirText(friends, { asked: 2, matched: 2 }, new Date()), null, "too few questions: nothing to keep");
});

test("browsers inside other apps are told apart from real ones", () => {
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ";
  const android = "Mozilla/5.0 (Linux; Android 15; K) AppleWebKit/537.36 (KHTML, like Gecko) ";
  for (const agent of [iphone + "Mobile/15E148 Zalo iOS/600", iphone + "Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]", iphone + "Mobile/15E148", "Mozilla/5.0 (Linux; Android 15; SM-A155F; wv) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36"]) assert.ok(insideAnotherApp(agent), agent);
  for (const agent of [iphone + "Version/18.5 Mobile/15E148 Safari/604.1", iphone + "CriOS/140.0 Mobile/15E148 Safari/604.1", android + "Chrome/140.0.0.0 Mobile Safari/537.36", "Mozilla/5.0 (Android 15; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0"]) assert.ok(!insideAnotherApp(agent), agent);
});

test("the camera stays blocked for pages: the photo comes from the phone's own camera app", () => {
  assert.doesNotMatch(read("choi/ky-niem.js"), /getUserMedia|mediaDevices/);
  for (const host of ["vercel.json", "netlify.toml"]) assert.match(read(host), /camera=\(\)/, host);
});
