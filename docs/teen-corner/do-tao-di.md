# Đố tao đi (`/choi/do-tao-di/`)

Two friends, one phone, up to five questions from their own notes. Built 26 December 2026. The owner approved the wording on 26 December 2026. No teenager has tried it, and the page is not open yet.

## How it works

1. One person copies up to five questions and answers from a notebook. One question is enough.
2. They hand over the phone once. The answer lies under an upside-down cup.
3. The other person says the answer out loud, then lifts the cup. Together they press "Trúng" or "Hỏi lại".
4. "Hỏi lại" puts the question at the end of the row. The round is over when each question was got once.
5. "Đổi vai" asks the same questions again for the person who wrote them, so nobody has to type twice.

Alone it is the same without handing over.

## Decisions

- No marks, no count of misses, no praise and no scolding. The row of cups looks the same however often a question came back. A test holds this.
- We give no example question and never say an answer is right: the content is theirs.
- No line about research on the page. Only summaries were read, so nothing is claimed. The end only suggests asking each other once more tomorrow.
- "Make It Stick" on the book page has the same idea about memory; this page does not repeat its game.

## Privacy, and not losing the questions

- Typed text lives in memory only. It reaches the page through `textContent` and `value`. A security rule in the page itself blocks any connection and any form.
- The answers leave the page before the phone changes hands, and come back one at a time when a cup is lifted.
- Back, "Thoát" and the logo ask first. Stopping a round keeps the questions. Reload and closing can only be asked by the browser, and **an iPhone often does not ask**. A phone short of memory may also drop the page while another app is open. So the page says: "Đóng trang là mất câu hỏi."

## Files and tests

![Every screen at 375 px](do-tao-di-man-hinh.jpg)

`rules.js` (the row, cleaning text), `art.js` (cups), `game.js` (screens), `do-tao-di.css`.

```
node --test tests/do-tao-di.test.mjs
node_modules/.bin/playwright test -c playwright.do-tao-di.config.mjs
```

## To open the page, once the owner says so

1. Take `<meta name="robots" content="noindex">` out of `choi/do-tao-di/index.html`.
2. Add `<url><loc>https://yencafeday.com/choi/do-tao-di/</loc></url>` to `sitemap.xml`.
3. Add the card to the group "Hai đứa" in `choi/index.html`, and its line to `GROUPS` in `tests/goc-choi.test.mjs` (see `TRUYEN-TRANH.md`).
4. Take the last test out of `tests/do-tao-di.test.mjs`: it guards the closed state.
