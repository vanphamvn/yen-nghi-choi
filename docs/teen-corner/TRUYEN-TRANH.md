# The comic kit for Góc chơi

The owner chose this look on 24 December 2026 for every game and video in `/choi/`.
This guide is for whoever moves the next game. Three pages use the kit today: the hub (`choi/index.html`), `choi/tin-hay-xao/` and `choi/keo-tuan/`. Copy from them.

## The rules

1. **A real place at Yên in every game.** The background is painted from the café's own photos.
2. **One idea per game.** The panel must *do* something: pull back, drain, open. A picture that only sits there is not enough.
3. **Things carry the game**, drawn with thick ink lines and flat colour: a glass, a sign, a chair, a token.
4. **No animals, people or mascot in the picture.** Whoever speaks stands outside. A bubble points off the page, and a caption box names the speaker ("Vịt nói:"). The toy dog in the counter photo may stay.
5. **Words over a picture always sit in a caption box or a bubble.** Big title letters with an ink edge are the one exception.
6. **Money is a round token with the amount**, never a banknote. Nothing that looks like gambling.
7. Do not change wording, rules, links or addresses while you move a game. Nothing is stored or sent.
8. None of the old anime art.

## Move a game in five steps

1. In `index.html`, load only the comic font, then the kit **after** the shared sheets and **before** the game's own:

   ```html
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@500;700;800&display=swap">
   <link rel="stylesheet" href="/choi/choi.css">
   <link rel="stylesheet" href="/choi/ky-niem.css">                <!-- only if the game has a picture to keep -->
   <link rel="stylesheet" href="/choi/hieu-nhau/hieu-nhau.css">
   <link rel="stylesheet" href="/choi/truyen-tranh/truyen-tranh.css">
   <link rel="stylesheet" href="/choi/ten-tro/ten-tro.css">
   ```

   Set `<meta name="theme-color" content="#ffffff">`.
2. Open the page. Title, bubbles, answers, buttons, end page, season buttons and the sideways phone already have the new form.
3. Go through the game's own stylesheet and **take out** what fights the kit: tilts, paper shadows, `--serif` sizes, old colours, old landscape rules. It should get shorter.
4. Choose a painted place for each screen, and replace the animals in the game's drawings with things.
5. Work through "What to check" below.

Never edit `choi/choi.css`, `choi/hieu-nhau/hieu-nhau.css` or `choi/tin-hay-xao/art.js` for the look: games that have not moved yet still use them. When the last game has moved, they can be cleaned up.

### What a trial on five other games showed

On 24 December 2026 the kit was added, for a test only, to `hieu-nhau`, `mot-tuan`, `co-ai-thay`, `xin/soan-cau` and `lam-thu`. Titles, headings, bubbles, answers and buttons were right at once. This is left for the session that moves the game:

- **Boxes with a class of the game's own** keep their tilt, paper shadow and burgundy letters: the things to choose in `co-ai-thay`, `xin/soan-cau` and `lam-thu`. Give them the form of `.option` or `.pack .paper`.
- **Drawings** still have a beige ground and animals.
- **`mot-tuan` starts with a wallet and coloured slips of money.** Draw round tokens with `coin()`.
- **A phone held sideways:** the right column is narrow, so five or six choices beside each other do not fit (`hieu-nhau`, `co-ai-thay`, `lam-thu`). Set two or three columns there. In `co-ai-thay` and `mot-tuan`, choose which of the two panels goes left; `keo-tuan.css` shows how the title moves to the right.

## Colours and sizes

`--ink` `--yellow` `--plaque` (logo red) `--green` (chair green) `--caption` `--shout` (red) `--sky` `--gap` `--letter-edge` (the ink edge for big letters, used in `text-shadow`).
Use `--letter-edge` and not `-webkit-text-stroke`: older Android phones draw a stroke over the letter itself.

## Shared classes and what they become

| Class | Comic form |
|---|---|
| `.top` `.home` `.logo` `.back` | Logo on the red plaque, the way back as plain bold text |
| `.wall` with an `h1` or `h2` | A painted panel with the big title, or with somebody saying the heading |
| `.wall .lede`, `.which`, `.choose`, `.packs legend` | Caption box |
| `.floor` `.set` `.table` | Nothing: only wrappers now (`display: contents`) |
| `.shade` `.chair` `.drink` | Hidden. Keep `#shade` in the page: `sach.js` looks for it |
| `.card` | A painted panel; its `h2` becomes a bubble |
| `.option` | A flat answer box, blue and pink in turn. It may hold a whole sentence |
| `.slip` `.bill` `.say` | Yellow caption box, small or large |
| `.idea` `.cover` | White box with the red book |
| `.go` | The next step: an ink bar with yellow words |
| `.back` in the page | White box with an ink edge |
| `.packs` `.pack` `.group` | Topic choice as small panels |
| `.kn-…` | Controls of the picture to keep |

## New pieces

```html
<!-- a panel with a painted place that moves, a speaker, a bubble and a drawing -->
<article class="tt-panel" id="post">
  <i class="tt-scene" id="place" aria-hidden="true"></i>
  <p class="tt-caption"><b>Tin 1/6</b> <span>Vịt nói:</span></p>
  <h2 class="tt-bubble">Năm nay điểm lên đều!</h2>
  <svg class="tt-view" id="view" aria-hidden="true"></svg>
  <b class="tt-stamp real" aria-hidden="true">Tin</b>
</article>

<!-- two short answers with a slanted gap: exactly two buttons, each with one <span> -->
<div class="tt-pair" role="group" aria-labelledby="claim">
  <button type="button"><span>Tin</span></button><button type="button"><span>Xạo</span></button>
</div>

<!-- what the picture showed -->
<div class="tt-said" role="status">
  <p class="punch"><b class="tt-shout">Trúng.</b> Hơn đúng hai ly.</p>   <!-- tt-shout off = pink, for a miss -->
  <p class="tt-tag">Chiêu: Cắt chân cột</p>
</div>
```

- `tt-pair` is for one or two words. For sentences use `.option`. Other colours: `style="--mau:#17457a"` on a button.
- `tt-rays`: rays, on an empty element (`<i class="tt-rays" aria-hidden="true">`, placed by you) or on a panel. Other colours: `--t1`, `--t2`.
- `tt-cover`: put it on an `<svg>` outside a `tt-view` so its words get the comic font.
- `tt-caption`, `tt-bubble`, `tt-tag` and `tt-stamp` also work on their own.

**The painted place of any `.wall`, `.card`, `.tt-panel` or `.pack .art`** comes from three variables:

```css
.wall{--nen:url(/choi/truyen-tranh/tranh/vuon.webp);--nen-at:50% 70%;--nen-phu:#fff3}  /* picture, point that stays in view, tint */
```

A tint helps when the drawing in front is busy. A picture in a hidden section is not loaded until the section opens.

## Helpers: `/choi/truyen-tranh/truyen-tranh.js`

Import it by a **relative** path in files that tests also load (`../truyen-tranh/truyen-tranh.js`). Nothing in it runs on import.

| Helper | Gives |
|---|---|
| `INK` `YELLOW` `PLAQUE` `CHAIR` `CAPTION` `SHOUT` `WOOD` | The colours |
| `box(x, y, w, h, fill, round)` `dot(x, y, r, fill)` `oval(x, y, rx, ry, fill)` `shape(path, fill)` | Shapes with the ink edge |
| `cord(path, colour, width)` | A coloured line with an ink edge: straw, rope |
| `stroke(path, width, colour)` | A plain line |
| `put(x, y, drawing, scale, turn)` | Moves, scales, turns |
| `sign(words, x, y, size, fill)` | Words painted on a thing. They grow with it |
| `label(words, x, y, loud)` | Words about the picture. They get a caption box and are kept inside the panel; `loud` is red |
| `later(t, drawing)` | A part that is only in the page at the end of the move, so nothing gives the answer away |
| `mix(a, b, t)` | From a to b |
| `glass(x, top, width, foot, drink, slice)` | Iced tea; the rim is exactly at `top`, so it can stand for a number |
| `tableTop(x, y, rx)` `lamp(x, y, words)` `speech(x, y, r, fill, inside)` `burst(x, y, r, fill, points)` `coin(x, y, r, words, fill)` | Table, bulb, small bubble, shout star, money token |
| `setScene(node, name, { at, tint })` | Puts a painted picture behind a node |
| `preload(name)` | Loads the picture of the next question early |
| `createPanel(svg, scene)` | A picture that can pull back: `show(picture)`, `open()` |
| `drawPicture(picture, t, W, H)` `windowAt(picture, t, W, H)` | The same drawing as text, for tests and small covers |

A picture that pulls back, for example columns whose foot was cut off:

```js
import { createPanel, setScene, box, label, later } from "/choi/truyen-tranh/truyen-tranh.js";
const picture = {
  near: [0, 10, 90, 101],          // seen at first: x from, x to, y from, y to
  far: [0, 10, -10, 118],          // seen after open()
  up: true,                        // y counts upwards, as in a chart
  cut: [1, 9, 90, 101],            // dashed box around the piece that was shown first
  draw: ({ X, Y, t }) => box(X(2), Y(98), X(4) - X(2), Y(0) - Y(98), "#ffe04a") + later(t, label("98 ly", X(3), Y(50)))
};
const panel = createPanel(document.querySelector("#view"), document.querySelector("#place"));
setScene(document.querySelector("#place"), "ban-tra", { at: "50% 100%", tint: "#fff3" });
panel.show(picture);               // the claim
panel.open();                      // the truth; at once with reduced motion
```

Use `fit: true` for things that must not be stretched; `draw` then also gets `place(drawing)`. `spill: true` lets the drawing run on under the bubble. All 18 pictures in `choi/tin-hay-xao/panels.js` are examples.

A game does not need `createPanel`. `choi/keo-tuan/art.js` draws one fixed SVG with the same shapes, and CSS lets the glass go down.

## The picture to keep

`openSouvenir()` in `choi/ky-niem.js` works as before. It looks at the page: with the kit on the page it draws the comic picture, without it the old one. "Hiểu nhau cỡ nào?" therefore keeps its old picture until it moves, and needs no code change then.

## The painted pictures

In `choi/truyen-tranh/tranh/`, 41 to 133 kB each:

| Name | Shows |
|---|---|
| `ngay` | The front by day |
| `khac` | The same, with yellow flowers and a blue sign |
| `dem` | The front in the evening |
| `den` | The front in the evening, wider |
| `hoa` | Flowers and the sign at the gate |
| `vuon` | The garden |
| `ban` | A round table in the garden |
| `ban-tra` | A table closer by |
| `quay` | The counter with the toy dog, green wall |
| `quay-keo` | The same, yellow wall |
| `may` | The coffee machine |
| `xay` | The coffee grinder |
| `sach` | The book shelf and the grinder |
| `ke` | The book shelf |
| `san` | The floor tiles |
| `mai` | The roof from above |

### Paint a new one

1. Put the photo in `tools/truyen-tranh/anh-goc/`. Only the café's own photos, without people.
2. Add a line to `PICTURES` in `tools/truyen-tranh/ve.mjs`: a name, the photo, and the piece to cut (`x, y, width, height` in pixels of the photo).
3. Run `node tools/truyen-tranh/ve.mjs ten-moi`.
4. Look at the result. Too dark: `gamma:.7`. Lines too thin or thick: `ink`. A dull wall: `wall:[hue, saturation]` with `wallAt`. Other options stand in `tools/truyen-tranh/loc.js`.
5. Add the name to the table above. A test asks for it, and for a file below 150 kB.

Do not name a file or folder `anh`: a test of "Tin hay xạo?" looks for that word, because the game may not address the reader that way.

## What to check

- Look at real screenshots: 320×640, 390×844, 768×1024, 1440×900 and 844×390 (sideways). Is the main button in view without scrolling?
- With `?theme=noel` and `?theme=nam-moi`: lights, season button and music button fit beside the logo.
- With Google Fonts blocked. The tests do this, and the letters are then wider.
- Before the answer: is anything in the picture, or in its text, giving it away?
- Labels inside the panel, not on top of each other, and nothing important under the bubble.
- Keyboard only, reduced motion, buttons at least 44 px.
- `node --test tests/truyen-tranh.test.mjs`, the game's own node test, and its Playwright config with `--workers=2` and a free port in its `…_PORT` variable.
- A test on behaviour, wording, privacy or accessibility stays as it is. Only a test on the old look may change.

## The four groups on the Góc chơi page

Since 26/12/2026 the cards stand in four groups: **Cả đám**, **Hai đứa**, **Lười, coi thôi**, **Đi một mình**. The owner approved the four names on 26/12/2026. No teenager has tested them yet.

- A card stands in one group only: how the game is really played, not what it is about. If two fit, take the one its own first button or caption names.
- The short groups come first, so nobody has to pass eleven cards to see them. "Kèo của tuần" stays the very first card; its tests ask for that.
- New card: add its `<li>` to a group in `choi/index.html` and to `GROUPS` in `tests/goc-choi.test.mjs`. On a phone, `L` and `R` make a pair and no class is a wide panel. On a desktop, `a`, `b`, `c` are the left, middle and right panel; the `--wide` numbers of one row add up to 100%.
- Check with `node --test tests/goc-choi.test.mjs` and `npx playwright test -c playwright.goc-choi.config.mjs` (port in `GOC_CHOI_PORT`).

## The videos of "Chưa ai chỉ hả?"

The owner approved all 18 videos in the comic look on 24/12/2026, including the big cartoon eyes in "Vô quán một mình" (they show the fear of being stared at). What holds for the next videos:

- The animals stay hidden, also from behind. A coloured name tab at the edge of the picture stands for each of them.
- A shop with made-up prices is an unnamed shop, never Yên: no logo, sign or recognisable shopfront.
- Money is a round token with the amount.
- The owner approves every new video before it is added to the page.
