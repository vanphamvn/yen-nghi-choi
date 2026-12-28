# Put videos online

Needs the owner's yes for each video. If the story is about staff or a guest who can be recognised, they must have agreed too: ask the owner, and leave the video out until the answer is there.

## 1. A clean worktree

```bash
cd "$(git rev-parse --path-format=absolute --git-common-dir)/.."
git fetch origin main
git worktree add -b claude/<short-name> .claude/worktrees/<short-name> origin/main
ln -s "$PWD/node_modules" .claude/worktrees/<short-name>/node_modules
cd .claude/worktrees/<short-name>
```

Never publish from the main folder; it holds other unfinished work.

## 2. Describe the videos

`cards.json`, outside the repository:

```json
{
  "date": "28/12/2026",
  "request": "put finished videos online",
  "videos": [
    {
      "folder": "48-con-hac-nay-hong-bay",
      "id": "con-hac",
      "title": "Con hạc này hông bay",
      "group": "vat",
      "crop": 75,
      "words": ["One paragraph for each part of the story.", "All lines of the video are in it, in “…”.", "Three to five paragraphs, together more than 200 characters."]
    }
  ]
}
```

- `request`: the owner's own words.
- `group`: where the page lists it. `dam` a whole group of friends, `hai` two friends, `dua` the one friend every group has, `cung` zodiac signs, `do` riddles, `hoc` school and mother, `khach` guests, `vat` things that have a story, `quan` opening the café, `quay` the staff. A new group needs a tile in `index.html` and a picture in `nhom/`.
- `words` is for people who cannot see or hear the video. If the video ends with an open question, do not answer it here.
- `crop` (0 to 100, optional) moves the part of the cover that the card shows, from top to bottom.

```bash
node <skill>/scripts/publish.mjs cards.json
```

It makes the web copies (under 4.5 MB) and covers (under 80 kB), and adds the cards, each video's own address and link picture (`tools/chuyen-o-yen-links.mjs`), the list in the tests and the note in `docs/teen-corner/chuyen-o-yen.md`.

## 3. Check

Run these at the same time:

```bash
node --test tests/chuyen-o-yen.test.mjs
CHUYEN_O_YEN_PORT=4631 node_modules/.bin/playwright test -c playwright.chuyen-o-yen.config.mjs
git ls-files | grep -E '\.test\.m?js$' | xargs node --test
```

Some older tests about the stamp and the mascot fail on `main` too. Compare with `main` before you call a failure old.

Then **look** at `cards-390.png` and `cards-1440.png`, which `publish.mjs` made next to `cards.json`: no speech bubble may be cut off. Change `crop` in `index.html` where needed.

## 4. Pull request and merge

- `git add` only `choi/chuyen-o-yen`, `docs/teen-corner/chuyen-o-yen.md` and the two test files. Nothing from `nghien-cuu/` is ever committed: this repository is public.
- Say in the pull request what was tested and what was not. No internal reasons.
- The owner's yes to going online covers the merge, once all checks are green: `gh pr merge <number> --merge --match-head-commit <sha>`.

## 5. Check the real site

```bash
node <skill>/scripts/live-check.mjs cards.json
```

Run it in the worktree after the merge. It waits for the new page, compares every file with yours, plays each video in Chrome and WebKit at phone size, and then copies the videos into the owner's folder `nghien-cuu/video-da-dang/`, numbered in page order.

Only now say that the videos are online. Update the "Online" line in `HUONG-DAN.md`, then remove the worktree: first `rm node_modules` (it is only a link), then `git worktree remove`.
