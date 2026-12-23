# "Làm thử một ca"

`/choi/lam-thu/`, topic 5 in [next-topics.md](next-topics.md). Built 23/12/2026. Wording approved and released by owner decision the same day, before any test with customers.

## How it plays
About 2 minutes, alone.
1. Pick two of four café jobs, only from their names.
2. Do both. Keep one, swap the other for a job you have not tried.
3. Do the kept job again (it has a second joke), then the new one.
4. "Ca sau, bạn làm gì?" Pick again, or say "Chưa biết nữa".
5. The end puts the first choice next to the last one, and names the job you never tried.

| Job | Gesture | First joke | Second joke, if you keep it |
|---|---|---|---|
| Rót trà | Hold to pour, tap for a splash | The duck wanted a big glass to swim in | The toad wants exactly one drop |
| Vẽ bảng | Draw on the menu board | The kitchen makes exactly what you drew | You draw the café's cat; the cat asks who that is |
| Kê bàn | Slide until the table is level | The turtle becomes the missing wedge | It still wobbles: the rabbit is shaking its leg |
| Dỗ khách | Fan or stroke, slowly | The angry hen forgets why, and leaves an egg | One stroke too many and the cat bites |

## What it rests on
An [interview with David Epstein](https://knowledge.wharton.upenn.edu/article/generalists-vs-specialists/) about his book *Range*, read on 23/12/2026.
He says that what we know about ourselves is limited by what we have already done, and that we learn our interests and strengths by trying
things. He mentions research on England and Scotland: students who had to choose at about 16 tended to pick what they already knew.

**Limits**
- The book itself was not read, and the page does not claim that it was. The studies were not read either.
- Four jokes in a café say nothing about a real career. The page never says which job suits anyone, counts nothing and gives no marks.
- Every result is a small story, so nobody can fail.

## Choices worth knowing
- **No clock.** The plan said 20 seconds per job. A job now ends when its joke lands, so slow players lose nothing. In "Dỗ khách" slow is even
  the right way: two presses within 0.7 seconds make it worse, and any slower press helps.
- **Every gesture has a second way:** single presses pour, "Quẹt đại" draws a line for you, the slider takes arrow keys.
- The kitchen copies the drawing; nothing recognises what it shows. The drawing is never stored or sent.
- The end links to the playable *Range*, which plays another idea from the same interview: see [doc-sach-choi-duoc.md](doc-sach-choi-duoc.md).

## Still open
- Real phones: holding the button to pour, and drawing with a finger
- Customers aged 12–18: do they laugh at the second joke, or are four turns one too many?

Tests: `node --test tests/lam-thu.test.mjs` and `node_modules/.bin/playwright test -c playwright.lam-thu.config.mjs`
