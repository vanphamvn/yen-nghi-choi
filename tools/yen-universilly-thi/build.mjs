// Writes choi/yen-universilly/thi/index.html (final exam) and choi/yen-universilly/bang/index.html (joke certificate): node tools/yen-universilly-thi/build.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { QUESTIONS, IMPOSSIBLE, RESULTS } from "./questions.mjs";
import { contact, SHEET } from "../lien-he.mjs";
import { crest } from "../yen-universilly/build.mjs";

const HOME = "/choi/yen-universilly/";
const en = s => s.replace(/<b>/g, '<b lang="en">');

const head = (dir, title, about) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f2f1ea">
<meta name="description" content="${about}">
<meta name="referrer" content="no-referrer">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${dir === "bang" ? `<!-- the letters of the certificate itself -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&display=swap">
` : ""}<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Fraunces:opsz,wght@144,900&family=Lobster&display=swap">
<link rel="stylesheet" href="${HOME}yen-universilly.css">
<link rel="stylesheet" href="${HOME}${dir}/${dir}.css">
${SHEET}
<title>${title} | Yên Universilly</title>
<link rel="canonical" href="https://yencafeday.com${HOME}${dir}/">
<link rel="stylesheet" href="/season/season.css">
<script src="/season/season.js" data-buttons="none"></script>
<script src="${HOME}${dir}/${dir}.js" defer></script>
</head>
<body>
<!-- Written by tools/yen-universilly-thi/build.mjs. Do not change it here. -->
<header class="cong page">
<nav class="top" aria-label="Yên"><a class="home" href="/" aria-label="Yên Coffee &amp; Tea, về trang chủ"><span class="logo"></span></a><a class="back" href="${HOME}">Về trường</a></nav>`;

const foot = words => `<footer>
${contact()}
<p class="hieu">Một ngu trường học đại.</p>
<p>Yên Universilly là trường tưởng tượng của Yên Coffee &amp; Tea, không phải cơ sở giáo dục và không liên quan tới trường nào có thật. ${words}</p>
</footer>
</body>
</html>
`;

const question = (q, i) => `<section class="cau" data-dung="${q.right}" aria-labelledby="c${i + 1}">
<h3 id="c${i + 1}"><span class="so">Câu ${i + 1}</span> ${en(q.ask)}</h3>
<ol class="chon">
${q.say.map(([text, reply, lang]) => `<li data-loi="${reply}"><span class="chu"${lang ? ` lang="${lang}"` : ""}>${text}</span></li>`).join("\n")}
</ol>
<p class="loi-phe" role="status"></p>
<details class="giai"><summary>Lời giải</summary><p><strong>${q.say[q.right][2] ? `<span lang="en">${q.say[q.right][0]}</span>` : q.say[q.right][0]}</strong></p><p>${en(q.why)}</p></details>
</section>`;

export const thi = `${head("thi", "Thi cuối kỳ", "Bài thi cuối kỳ của Yên Universilly: mười câu tiếng Anh có đáp án và ba câu không ai trả lời được.")}
<div class="mat">
<div class="dau">
<p class="ma-mon">EXM001 · <span lang="en">Final Exam</span></p>
<h1>Thi cuối kỳ</h1>
<p class="hieu">Ai cũng đậu. Cứ bình tĩnh.</p>
<p class="that-ra">Không tính giờ, không xếp hạng, không gửi điểm đi đâu. Bỏ trống cũng được.</p>
</div>
</div>
</header>
<main class="de">
<section aria-labelledby="phan-1">
<h2 id="phan-1">Phần một <small>Tiếng Anh có thật</small></h2>
${QUESTIONS.map(question).join("\n")}
</section>
<section aria-labelledby="phan-2">
<h2 id="phan-2">Phần hai <small>Câu hỏi có thật?</small></h2>
<div class="cau hai-chieu" data-dung="${IMPOSSIBLE.right}">
<p class="dan">Trong bốn câu này, ba câu không ai trả lời được. Tìm ra câu còn lại là trọn điểm.</p>
<ol class="chon">
${IMPOSSIBLE.say.map(([text, vi, reply]) => `<li data-loi="${reply}"><span class="chu"><span lang="en">${text}</span> <small>${vi}</small></span></li>`).join("\n")}
</ol>
<p class="loi-phe" role="status"></p>
<details class="giai"><summary>Lời giải</summary><p><strong lang="en">${IMPOSSIBLE.say[IMPOSSIBLE.right][0]}</strong></p><p>${en(IMPOSSIBLE.why)}</p></details>
</div>
</section>
<div class="nop" hidden><button type="button" class="nut" id="nop">Nộp bài</button></div>
<section class="ket" id="ket" tabindex="-1" aria-labelledby="dau" hidden>
<h2 id="dau">Đậu.</h2>
<p class="diem" id="diem"></p>
<p id="phe"></p>
<p id="phe-2"></p>
<div class="di-tiep"><a class="nut" href="${HOME}bang/">Nhận bằng Cử nhân Vô tri</a><button type="button" class="nut phu" id="lai">Thi lại cho vui</button></div>
</section>
</main>
<script type="application/json" id="ket-qua">${JSON.stringify(RESULTS)}</script>
${foot("Bài thi này để vui và để nhớ vài chữ tiếng Anh. Trang này không lưu gì hết.")}`;

export const bang = `${head("bang", "Cử nhân Vô tri", "Tấm bằng đùa của Yên Universilly: Cử nhân Vô tri, vì đã hoang mang một cách xuất sắc bình thường. Không có giá trị học thuật.")}
<div class="mat">
<div class="dau">
<p class="ma-mon">Lễ tốt nghiệp · <span lang="en">Graduation</span></p>
<h1>Cử nhân Vô tri</h1>
<p class="hieu">Một tấm bằng không giúp được gì.</p>
<p class="that-ra">Bằng đùa cho vui: không phải văn bằng, không có giá trị học thuật, không dùng được ở đâu hết.</p>
</div>
</div>
</header>
<main class="le">
<div class="dien" hidden>
<label for="ten">Tên trên bằng <small>(không bắt buộc)</small></label>
<input id="ten" type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Một ai đó" aria-describedby="rieng">
<p id="rieng">Tên chỉ hiện trên máy của bạn, không gửi đi và không lưu lại. Tải lại trang là mất.</p>
<div class="di-tiep"><button type="button" class="nut" id="luu">Lưu thành ảnh</button><button type="button" class="nut phu" id="in">In ra giấy</button></div>
<p id="bao" role="status"></p>
</div>
<figure class="to-bang">
<canvas id="bang" width="1748" height="2480" role="img" aria-label="Tấm bằng đùa" hidden></canvas>
<noscript><p>Tấm bằng được vẽ bằng JavaScript, mà trình duyệt này đang tắt. Coi như bạn tốt nghiệp vắng mặt.</p></noscript>
<figcaption>Bằng đùa của Yên Coffee &amp; Tea. <span lang="en">A joke. No academic credit.</span></figcaption>
</figure>
</main>
<template id="huy">${crest}</template>
${foot("Tấm bằng này là trò đùa, đừng nộp nó cho ai.")}`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [dir, html] of [["thi", thi], ["bang", bang]]) writeFileSync(new URL(`../../choi/yen-universilly/${dir}/index.html`, import.meta.url), html);
  console.log(`thi/index.html: ${QUESTIONS.length} questions; bang/index.html`);
}
