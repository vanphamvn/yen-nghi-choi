---
name: yen-video
description: Make the next short vertical video for the page "Chuyện ở Yên" (yencafeday.com/choi/chuyen-o-yen/) - from a small true situation or photos of the café to a finished mp4, and put it online after the owner says yes. Use for "make a video about …", "next video for Chuyện ở Yên", "put the video online". Not for narrated explainers.
---

# Yên video

One small, true situation from the café becomes a film of 20 to 30 seconds: real photos of Yên, with hands, things and speech bubbles drawn on top. Code draws every frame. Nothing is filmed and no picture is generated.

**One run makes one video and stops when the owner has seen it.** Going online is a separate step that needs the owner's yes for that video.

`<skill>` below is the folder of this file.

## 0. Check the computer

```bash
node <skill>/scripts/check-setup.mjs
```

It prints the folder where all videos are made and the folder of the render tools, and stops with a clear message if something is missing. In this text they are `<videos>` and `<tools>`: write the full path each time, because shell variables do not last from one command to the next. The photos and the drawing engine are not in Git, so this works only on the computer that has them. If the check fails, say what is missing; do not rebuild the engine or install programs.

Then read `<videos>/HUONG-DAN.md` **completely**. It has the owner's decisions and holds, the list of videos that exist, every photo with what must be hidden in it, and how the engine works. Where it differs from this file, it wins.

## 1. Write the script

- Start from what the owner told you. Keep apart what is **true** and what you **made up** (lines, jokes, endings), and say so when you show the script.
- Find the turn: something small happens, somebody misunderstands, and the end shows it in a new light. The first 1.5 seconds already move. No lesson, no advertising, nobody is laughed at.
- Compare with the list in the guide. A new video needs its own first picture, its own ending, and a guest who looks different (sleeve, skin, bubble colour, drink).
- Few, short words in the Vietnamese people speak in the south: "hông", "nè", "ta", "dữ vậy trời". One bubble has at most about seven words.
- Save it as `<videos>/ke-hoach/<name>.md`: a table with second, picture and words, then "True / made up", "Careful" and the colours of each person. `kich-ban-52-toc-dai.md` there is a good example for one video. Do not write a folder name with a number in it: numbers in plans count as taken.
- Is the story about a person? Never draw them. Show what they see (their own eyes, also closing ones), their shoes, hat or bag, or what others do because of them.
- **Stop and ask first** when people who know Yên could say who it is (staff, a regular guest, somebody's child), or when the story touches prices, health, promises, or anything on the guide's list of holds. Otherwise go on.

## 2. Make the project

```bash
node <skill>/scripts/new-video.mjs ten-khong-dau yard=6784 table=6828
```

It takes the next free number, copies the starter and prepares the photos (`name=photo number`; add `:x,y,w,h` to blur a spot). For a test, `--trial` makes the project in a temporary folder without a number; delete it afterwards. Work only inside the new folder. Other sessions may be building videos next to you: never change `engine/`, the photo folders or another video. If the engine must change, copy the file into your folder.

The starter already runs. Its three files are explained in [references/drawing.md](references/drawing.md), with the mistakes earlier videos made. Read it before you draw.

Look at two finished videos that are close to your idea (`xem-nhanh.png`, then `scenes.js`) and copy good helpers from them. The guide has a list of reusable drawings.

Check your guest's colours: `node <skill>/scripts/look.mjs --colour "#e6d8ff"` shows which videos use one like it.

## 3. Draw, look, repeat

```bash
node "<videos>/engine/record.mjs" <folder> --stills 0.5,3.2,7.8
```

This makes a small overview, `<folder>/out/sheet.png`. Do it after every scene. When all scenes are there, use `--sheet` instead of `--stills`: it shows the whole video and reports moments where nothing moves. Both write the same file.

```bash
node <skill>/scripts/look.mjs <folder> 0.5,3.2,7.8
node <skill>/scripts/look.mjs <folder> --photo yard
"<tools>/venv/bin/python" <folder>/tieng.py
```

The first shows up to six frames **large** (`out/big.png`). The second puts a pixel grid on a photo, so you can read the points for `.p(x, y)`. The third tests the sound; stills do not.

In every scene, check the large frames:
- no real person, also not in a mirror or a window; no number plate, no other shop's name
- no price, readable menu, payment code, address or phone number
- nothing from Christmas or another season, unless the story is about it
- hands and glasses stand on something and do not float; the tail of each bubble points to its speaker
- words stay out of the top 60 and the bottom 90 of the 960 units, and long enough to be read
- it can be understood without sound

## 4. Render

```bash
bash "<videos>/engine/lam.sh" <folder> <second for the cover>
node <skill>/scripts/play-check.mjs <folder>
```

`lam.sh` makes sound, frames, checks, mp4 and cover. Two renders may run at once on this computer; it waits for its turn by itself, so give it 10 minutes or run it in the background. Look at its real exit code: `| tee` hides a failure. If it reports too much flashing, make fast changes slower or closer in brightness.

`play-check.mjs` plays the file in WebKit, checks length and sound, removes the leftovers of `lam.sh`, and writes `xem-nhanh.png`. Look at that picture once more: it comes from the finished file.

## 5. Show the owner, and stop

Give them the mp4, the final words in a table, what is made up, what you changed from the script, and what nobody has checked: the sound by ear, a real phone, real viewers. Add one line about the new video to the list in `<videos>/HUONG-DAN.md`.

Do not commit, push or publish. "Looks good" is not yet "put it online"; ask. If the first request already said "and put it online", still show the finished video first and ask then: nobody can approve what they have not seen.

## 6. Put it online (only after a yes that names this video)

Follow [references/publish.md](references/publish.md).

## The diary form

"Chuyện mở quán" tells the owner's own stories: their sentences stand in the picture word for word, like a diary. Use it only when the owner asks for it. The guide says where its parts are.
