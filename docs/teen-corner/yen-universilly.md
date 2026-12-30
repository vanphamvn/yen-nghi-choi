# Yên Universilly

`/choi/yen-universilly/`: a made-up university, "Một ngu trường học đại." 30 short lectures and 4 pieces from the school office to read, in English with Vietnamese under each line. From the owner's creative bible, version 1.0, 29 December 2026.

## Status
Online since 29 December 2026. The same day the owner asked for the card in Góc chơi (`/choi/`) and for Google to show the page.

## Change or add a lecture
1. Edit `tools/yen-universilly/lectures.mjs`. The comment at its top explains each field. `OFFICE` in the same file holds the school office (ADM, PRR, RES, GRD); it is not a faculty, there are always eight.
2. `node tools/yen-universilly/build.mjs` writes `choi/yen-universilly/index.html`. Do not edit that file by hand.
3. `node --test tests/yen-universilly.test.mjs` and `playwright test -c playwright.yen-universilly.config.mjs`.

## Videos
Online since 29 December 2026, each new one only after its own yes:
- Talks: two friends, drawn as two iced teas, at real places of Yên. ADM001, ECO101, ECO102, ENG101, ENG102, ENG103, ENG104, ENG105, ENG106, ENG107, ENG108, ENG109, ENG110, ENG111, ENG112, ENG113, ENG115, GRD001, MAT101, MAT102, PHI101, PHI102, PHI103, PHI104, PRO101, PRR001, PSY101, PSY102, RES001, ROM101, ROM102, SCI101, SCI102, and the letter of the school (`LETTER`, code `thu-ngo`; its cover loads when somebody scrolls near it). All new videos are talks (owner, 29 December 2026). `talk: 29` (seconds) in `lectures.mjs` shows one.
- Lectures read out, the older kind: none are left. ENG102, ENG103, ENG105, ENG110 and PHI102 had one; the talks took their places. ENG114 has no video.
- `video: 45` (seconds) shows the older kind. For both the files are `choi/yen-universilly/video/<code>.mp4` and the cover `hinh/<code>.jpg`, with the code in small letters.
- Nothing loads before somebody presses play. One video at a time. Both languages are in the picture. Only the older kind says the words of the lecture next to it.
- The list in `tests/yen-universilly.test.mjs` names the videos that may be online.

## The play button
`assets/nut-coi.js` puts a big play button in the middle of every `<video>` inside `<span class="coi">` while it waits (owner, 29 December 2026). It is used here for the trailer and the lectures, and in the player of "Chuyện ở Yên" and "Chưa ai chỉ hả?". Give a new video on any page the same wrapper. Keep the middle of a cover free of words.

## The trailer
YU000, 55 seconds, online since 29 December 2026 (owner). `choi/yen-universilly/phim/` has it twice: `yu000-ngang` (wide, 1920 x 1080) and `yu000-doc` (tall, 720 x 1280), each with a cover. The css shows the one that fits; nothing loads before somebody presses play.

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
Street flyers taped to Yên's white wall (owner's choice from three sketches, 29 December 2026). The first look, a green prospectus, was "too formal"; the comic look of Góc chơi was tried next and was "all over the places" already. So this page does **not** use `choi/truyen-tranh/`.
- The wall, burgundy letters, tape and leaf shadows are those of the homepage.
- Every lecture is a flyer with its own ad line: `ad` in `lectures.mjs`. Never word it like a job at Yên or a thing that Yên sells: somebody could believe it. A test checks that every line is different.
- `build.mjs` deals out colour, letters, tilt and missing strips, so neighbours differ by themselves. A new lecture needs nothing extra.
- What stood on the blackboard is now a note taped to a real photo of Yên (`assets/quan/`); the photo loads when the lecture opens.
- The exam and certificate pages share the stylesheet, so change all three together. The certificate sheet itself looks official on purpose: that is its joke.
- `node tools/yen-universilly/bia-phim.mjs` draws the two covers of the trailer. The trailer still has the old look inside.

## Not in this version
The final exam and the joke certificate have their own pages: `yen-universilly-thi.md`. Not made: questions from viewers (OFC001) and the adult editions.
