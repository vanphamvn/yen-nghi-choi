# Yên Universilly

`/choi/yen-universilly/`: a made-up university, "Một ngu trường học đại." 18 short lectures to read, in English with Vietnamese under each line. From the owner's creative bible, version 1.0, 29 December 2026.

## Status
Nothing links to the page and it is hidden from Google. The owner has not yet approved the look, the Vietnamese lines or linking it.

## Change or add a lecture
1. Edit `tools/yen-universilly/lectures.mjs`. The comment at its top explains each field.
2. `node tools/yen-universilly/build.mjs` writes `choi/yen-universilly/index.html`. Do not edit that file by hand.
3. `node --test tests/yen-universilly.test.mjs` and `playwright test -c playwright.yen-universilly.config.mjs`.

## Rules
- Keep "Một ngu trường học đại." exactly as it is.
- The page is the family edition. No swear words; ENG101 and ENG107 use the clean versions.
- The joke is on the language, never on people who learn it or speak differently.
- English that is wrong on purpose is put right in the same lecture ("Nói thật thì").
- The page says it is not a real school. No real university's name, seal or colours.

## Written for the page, not in the bible
The Vietnamese under each line and the faculty names, the board drawings, the professor's silences and the "Nói thật thì" notes. ENG101 joins the bible's clean sink pun to its original ending. ENG107 is called "Know Your Stuff".

## The look
Blackboard green, parchment and brass, with an old textbook serif (Old Standard TT), as the bible asks. This differs from the comic look of the rest of `/choi/` in `DESIGN.md`.

## Not in this version
Videos, sound, the final exam, the certificate, questions from viewers, the adult editions, and episodes 19 to 30, which are only ideas so far.

## To link it, once the owner says so
1. Take the `robots` line out of `build.mjs` and build.
2. Add the address to `sitemap.xml`.
3. Add a card in `choi/index.html` and its line in `tests/goc-choi.test.mjs`. That test wants each desktop row to add up to 100%.
