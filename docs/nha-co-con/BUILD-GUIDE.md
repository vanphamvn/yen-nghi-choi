# Nhà có con: how the tools are built

For every session that builds a tool. What each tool is: [TOOLSET.md](TOOLSET.md) (1 to 5) and [NEXT-AGES.md](NEXT-AGES.md) (6 to 9).

## Who does what
**One session builds one tool.** One coordinator puts them together.

| Yours | Only the coordinator |
|---|---|
| `nha-co-con/<name>/` | `nha-co-con/chung.js`, `nha-co-con/ban/`, `choi/` |
| `tests/nha-co-con/<name>.test.mjs` and `<name>.spec.mjs` | `tests/nha-co-con/chung.*`, `trang.*`, `playwright.nha-co-con.config.mjs` |
| `docs/nha-co-con/duyet/<name>.md` | `nha-co-con/index.html`, `sitemap.xml`, `goi-nuoc/`, `tools/`, `.github/`, the plans |

Need something in the kit? Write it in your own folder first and tell the coordinator. When two tools need it, it moves into the kit.

**Nobody pushes, opens a pull request, merges or publishes.** You commit on your own local branch; the coordinator joins the branches and asks the owner.

## The groups
| | Tools | Why together |
|---|---|---|
| Base | The kit, 1 gọi nước, 2 đi chợ | Two real tools showed what is shared |
| Group 1 | 3 soạn cặp, 6 dọn cơm, 7 giữ lì xì | Need no outside facts; lì xì must be ready for Tết |
| Group 2 | 4 dạy lại, 5 đọc cho nghe, 8 lo bữa cơm | Started 24/12/2026, right after group 1: the owner asked for it |
| Waits | 9 tự lo một việc, chọn đường | Need a person who can check health, paperwork or school facts |

## The look: Bàn ngoài sân
The owner chose it on 25/12/2026: Yên's yard at noon, seen from straight above. Every tool is a round table; big chair = parent, small chair = child, the number on the table = the age. The rules are in `DESIGN.md`.

- `nha-co-con/ban/ban.css` is the whole look. It also has `.picks` (a grid of things; `--across` for the columns, `round` for up to eight on a round table), `.sheet` (a list that opens over the page) and `.paper`.
- `nha-co-con/ban/ve.js` has the drawings: `chair`, `table`, `plate`, `coin`, the drinks, `YARD` (the table a tool is played on) and `lift`, which gives a thing its shadow.
- `nha-co-con/ban/do.js` has the things more than one tool uses: bowl, spoon, rice, egg, slate, pencil, envelope, ball and more. Look here before drawing one.
- `nha-co-con/ban/bia.js` has the table of each tool for the landing page. `node tools/nha-co-con.mjs bia` writes them to each `bia.svg`; do not edit those by hand. The page puts the age on top, as real text, from `the.json`.
- A drawing can be replaced by a photo taken from straight above: same size, same shadow side (down, right).

**All nine pages use it** since 25/12/2026. The paper look (`chung.css`) is deleted; a test stops it from coming back.

### Rules for a tool
1. Load the two fonts and `ban.css` as in `goi-nuoc/index.html`, never `choi/choi.css`. `theme-color` is `#4b6883`.
2. The steps carry the age, not a number: `<b>3, 4 <i>tuổi</i></b>`, no `<span>` inside. Not five steps? `style="--steps:4"`, or class `steps six`. Only "Để con lo bữa cơm" keeps 1 to 6: its steps are one dinner in order, not one step for each age.
3. `$("scene").innerHTML = YARD` puts the table under the things. Many things? Class `stage wide` makes the table larger. "Để con dọn cơm" draws its own table, because there the table is the toy.
4. A step with made-up prices: `$("stage").dataset.at = "home"`. It then lies on the family's own oilcloth, not in Yên's yard.
5. Things are drawn from above in `art.js` with `thing()`. No seller, parent or pupil on the table; only the speech sign (`#bubble`) speaks. "Để con đọc cho nghe" is the exception: its picture books keep their people and animals.
6. A list with dots in a white paper has class `dots`.
7. After a change of the look: `node tools/nha-co-con.mjs hinh <name>` for the link picture, and check its `og:image:alt`.

## Start
```bash
node tools/nha-co-con.mjs moi <name> "Để con …"
```
This makes a **draft**: it has `noindex`, no card and no sitemap line. Replace every `@@`. The parts:

- `index.html`: the page, its advice for doing it for real, and `<noscript>` with sentences or a list.
- `rules.js`: words, things and sums, nothing about the page. `page.js`: what happens. `art.js`: pictures. `<name>.css`: only your own things.
- `bia.svg`: the table on the landing page: add it to `TABLES` in `nha-co-con/ban/bia.js`, then run `node tools/nha-co-con.mjs bia`. `the.json`: group (`nho` 2–5, `hoc` 6–10, `lon` 11–18), words, age, and `order` (youngest first inside a group).
- `tieng/*.m4a`: English, made with `tools/nha-co-con-tieng.py`. `chia-se.jpg`: made with `node tools/nha-co-con.mjs hinh <name>`.

`stage()` in `chung.js` runs the numbered steps, the focus, the hints and the voice. `pick()` makes the things to tap on the table (put them in a `.picks` grid), `TET` holds the first day of Tết for words that belong to a season, `money()` and `big()` write amounts and capitals. Read `goi-nuoc/page.js` for a small example and `nha-co-con/di-cho/page.js` for a larger one. A tool that is not a practice stage may leave `stage()` and `#play` out.

## What every tool is
- **One job handed to the child, one thing the parent holds back**, then "làm thiệt": how to do it in real life, including what to do when it goes wrong.
- Short steps, easiest first, each with its own guessed age. The sum ends on paper. English is the last step: one sentence for that day, with sound.
- Vietnamese as spoken in the south, short and dry. The café speaks ("Yên", "quán"). No mascot. Under 10 the page speaks to the parent; for teenagers it speaks to them, with a part "Phần của ba mẹ".
- Never: marks or fluent English promised, parents blamed, a child compared, stickers or points, names or ages asked. Invented prices are called invented.
- Nothing stored or sent. No accounts. Sound only after a tap.
- No person's private story, in the page or in the documents: this repository is public.
- Read `DESIGN.md` and `.agents/skills/yen-ui-craft/SKILL.md` first.

## Check
```bash
node --test tests/nha-co-con/*.test.mjs
```
```bash
NHA_CO_CON_PORT=<your port> npx playwright test -c playwright.nha-co-con.config.mjs
```
`chung.test.mjs` and `chung.spec.mjs` already cover your folder: five widths in every step, text and button sizes, keyboard, no JavaScript, no other site, sounds, link picture. Your own tests cover only what is special: the sums, the words, the order of the steps. Run once more with `NHA_CO_CON_FONTS=1`, because the real fonts are wider: prices at 320 px are the first to break. `ERR_CONNECTION_CLOSED` there is the font server, not your page: repeat that test with `--workers=1`. **Then look at it yourself** at 360 and 1280: tests do not see an ugly page.

## Finish
1. `docs/nha-co-con/duyet/<name>.md`: every sentence a visitor can see, step by step, for the owner to approve, and at the end what you are unsure about. It is deleted when the tool is published.
2. Commit on your branch.
3. Report: branch, what was tested and what was not, what the kit lacked.

## Publish (coordinator, after the owner's yes for that tool)
```bash
node tools/nha-co-con.mjs dang <name>
```
This removes `noindex`, writes the card and the sitemap line. Then a pull request, green checks, merge, and a look at the live page. From four small tools on, the landing page puts them in groups by itself.
