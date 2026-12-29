# Yên Universilly: final exam and joke certificate

Two pages beside the campus page (`yen-universilly.md`), from sections 7 and 8 of the owner's creative bible.

- `/choi/yen-universilly/thi/`: ten questions about real English from the lectures, then four questions of which only one has an answer. Everybody passes.
- `/choi/yen-universilly/bang/`: "Bachelor of Nonsense / Cử nhân Vô tri", to save as a picture or print.

## Status
Preview only. Not merged, not linked from any page, `noindex`. Each page waits for the owner's yes.

## Change something
1. Words of the exam: `tools/yen-universilly-thi/questions.mjs`. Page frames: `build.mjs` beside it. The certificate is drawn in `choi/yen-universilly/bang/bang.js`.
2. `node tools/yen-universilly-thi/build.mjs`. Run it also when the crest on the campus page changes.
3. `node --test tests/yen-universilly-thi.test.mjs` and `playwright test -c playwright.yen-universilly-thi.config.mjs`.

## Rules
- No prize, ranking, time limit or login. Nothing is stored or sent; a name on the certificate stays in the open page.
- The green band with "Bằng đùa cho vui của Yên Coffee & Tea" is part of the certificate's picture. Do not make it smaller or remove it.
- A coffee ring stands where a seal would be. No seal, state emblem or real school.
- Every explanation is true without the joke.

## When the owner says yes
Remove `noindex` in `build.mjs` (and in the test), link the pages from the campus page, and add them to `docs/OFFLINE.md` and, if Google may list them, to `sitemap.xml`.
