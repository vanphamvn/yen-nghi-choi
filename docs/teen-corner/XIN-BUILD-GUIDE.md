# "Xin sao cho được?": how the four tools are built

For every session that builds a tool. What each tool is and why: [XIN-SAO-CHO-DUOC.md](XIN-SAO-CHO-DUOC.md). The owner asked on 24/12/2026 to build the set side by side, not one after another. The owner approved the wording on the same day; see [duyet-xin/DUYET.md](duyet-xin/DUYET.md). New sentences need a new yes.

## Who does what
One session builds one tool. One coordinator joins them.

| Yours | Only the coordinator |
|---|---|
| `choi/xin/<id>/` | `choi/xin/index.html`, `chung.js`, `hinh.js`, `xin.css` |
| `tests/xin/<id>.test.mjs`, `tests/xin/<id>.spec.mjs` | `tests/xin/chung.*`, `tests/xin/do.mjs`, `playwright.xin.config.mjs` |
| `docs/teen-corner/duyet-xin/<id>.md` | `choi/index.html`, `sitemap.xml`, `.github/`, both plans, every other page |

Need something in the base? Write it in your own folder and report it. When two tools need it, it moves.
**Nobody pushes, opens a pull request, merges or publishes.** Commit on your own local branch.

| id | Tool | Port |
|---|---|---|
| `noi-thu` | Nói thử | 4671 |
| `soan-cau` | Soạn câu xin | 4672 |
| `nghe-khong` | Nghe chữ "không" | 4673 |
| `giu-keo` | Giữ kèo | 4674 |

## The base
Your folder already has a draft: `index.html` with `#start` and `#end`, `page.js`, `<id>.css`. Replace every `@@`; add sections as you need. Put words and rules in `rules.js` (no page in it, so Node can test it) and what happens in `page.js`.

- `chosen(location.search)`: the request and the person, from the address. `picker(host, now, changed)`: the two choices. `links(now)`: takes both along to the other tools.
- `say("{Ai} ơi, …", now.person)`: write `{ai}` and `{Ai}`, never "mẹ". It must read well for mẹ, ba and bà. All six requests must work in your tool.
- `open("id")`: shows one section, moves the focus, ignores a double tap. `.speech.adult` and `.speech.child`: what somebody says. `.slip`, `.card`, `.options`, `.option`, `.bill`, `.actions`, `.go`, `.back`: papers and buttons of the table.
- Ready pictures and the "Giữ làm kỷ niệm" picture maker: `hinh.js` and `/choi/ky-niem.js`.

## What every tool is
- It starts within 10 seconds, takes about 2 minutes, and ends with a sentence the teenager can really say tonight.
- Spoken southern Vietnamese, short, dry, funny. Not translated English, no slang that dates quickly. The café speaks ("Yên", "quán") and sparingly. No mascot.
- **Asking, not tricking.** No lying, no cover stories, no guilt, no playing one parent against the other.
- **Parents are never the target of the joke.** The joke is the way we ask. The adult's worry is always a reasonable one.
- **Never promise a yes.** "Chưa được" is a normal ending, not a loss. No score, no level, no "good negotiator".
- Not in it: dating, alcohol, motorbikes, strangers from the internet, skipping school, how much money the family has, bodies, beating.
- Nothing typed, stored or sent. Names stay blank. No accounts, no clock.
- Everything works by keyboard and screen reader, with reduced motion, and in every step from 320 to 1440 px.
- No study tested these tools: the page makes no claim about results.

## Check
```bash
node --test tests/xin/*.test.mjs
```
```bash
XIN_PORT=<your port> npx playwright test -c playwright.xin.config.mjs
```
Your own spec imports `test`, `expect`, `fits`, `settle`, `SIZES` from `./do.mjs` and calls `fits(page)` **in every step** of your tool, at all five sizes. Test all six requests with all three people in Node: no `{ai}` or `@@` left, no sentence that breaks. Run once more with `XIN_FONTS=1`, because the real fonts are wider.
**Then look at it yourself** at 390 and 1280, with screenshots: tests do not see an ugly page. Read every sentence as a 15-year-old would, then as a mother would.

## Finish
1. `docs/teen-corner/duyet-xin/<id>.md`: every sentence a visitor can see, in order, for the owner to approve, and at the end what you are unsure about.
2. Commit on your branch.
3. Report: branch and SHA, what was tested and what was not, what the base lacked.
