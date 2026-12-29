# Yên Universilly

`/choi/yen-universilly/`: a made-up university, "Một ngu trường học đại." 30 short lectures and 4 pieces from the school office to read, in English with Vietnamese under each line. From the owner's creative bible, version 1.0, 29 December 2026.

## Status
Online since 29 December 2026. The same day the owner asked for the card in Góc chơi (`/choi/`) and for Google to show the page.

## Change or add a lecture
1. Edit `tools/yen-universilly/lectures.mjs`. The comment at its top explains each field. `OFFICE` in the same file holds the school office (ADM, PRR, RES, GRD); it is not a faculty, there are always eight.
2. `node tools/yen-universilly/build.mjs` writes `choi/yen-universilly/index.html`. Do not edit that file by hand.
3. `node --test tests/yen-universilly.test.mjs` and `playwright test -c playwright.yen-universilly.config.mjs`.

## Videos
Five lectures have a video since 29 December 2026: ENG102, ENG103, ENG105, ENG110, PHI102 (the owner: "They are good", then "Put all five online"). Each new video needs its own yes.
- `video: 45` (seconds) in `lectures.mjs` shows it; the files are `choi/yen-universilly/video/<code>.mp4` and the cover `hinh/<code>.jpg`, with the code in small letters.
- Nothing loads before somebody presses play. One video at a time; the season music waits. The words in both languages are in the picture and next to it.
- The list in `tests/yen-universilly.test.mjs` names the videos that may be online.

## The trailer
YU000, 55 seconds, online since 29 December 2026 (owner). `choi/yen-universilly/phim/` has it twice: `yu000-ngang` (wide, 1920 x 1080) and `yu000-doc` (tall, 720 x 1280), each with a cover. The css shows the one that fits; nothing loads before somebody presses play. The season's music waits while it plays.

## Rules
- Keep "Một ngu trường học đại." exactly as it is.
- The page is the family edition. No swear words; ENG101 and ENG107 use the clean versions.
- The joke is on the language, never on people who learn it or speak differently.
- ENG114 jokes about the spelling of "lisp", never about anyone's speech. RES001 says that its research is made up.
- English that is wrong on purpose is put right in the same lecture ("Nói thật thì").
- The page says it is not a real school. No real university's name, seal or colours.

## Written for the page, not in the bible
The Vietnamese under each line and the faculty names, the board drawings, the professor's silences and the "Nói thật thì" notes. ENG101 joins the bible's clean sink pun to its original ending. ENG107 is called "Know Your Stuff". For lectures 19 to 30 and the four office pieces the bible gives only one line each: the scripts are written for the page.

## The look
The comic look of Góc chơi, with Yên itself as the campus (owner, 29 December 2026: the first look, an old prospectus with a blackboard, was "too formal" for teenagers). It uses `choi/truyen-tranh/truyen-tranh.css`; guide: `TRUYEN-TRANH.md`.
- Every faculty has a colour and a painted place of the café: `[data-khoa=…]` at the top of `yen-universilly.css`. What stood on the blackboard now stands in a speech bubble at that place.
- The badge is the one from the card in Góc chơi. The engraved crest is only on the joke certificate, whose sheet looks official on purpose: that is its joke.
- The exam and certificate pages share the stylesheet, so change all three together.
- `node tools/yen-universilly/bia-phim.mjs` draws the two covers of the trailer. The trailer and the first five videos still have the old look inside.

## Not in this version
The final exam and the joke certificate have their own pages: `yen-universilly-thi.md`. Not made: videos of the other lectures, questions from viewers (OFC001) and the adult editions.
