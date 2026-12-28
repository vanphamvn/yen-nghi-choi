# Drawing a video

## The three files

| File | What it does |
|---|---|
| `scenes.js` | `CANH(t)` returns the SVG for second `t`. It must depend only on `t`: no state, no `Math.random()`, no clock. Frames are drawn out of order. |
| `tieng.py` | Computes `out/mix.wav`. It reads the times `T` from `scenes.js`, so picture and sound move together. If you rename a time in `T`, rename it in `tieng.py` too, or it stops with a `KeyError`. No recordings, no music, no computer voice. |
| `out/timeline.json` | The length of the video. It must be the same as `T.het`. |

The stage is 540 x 960 and is filmed at 1080 x 1920. The engine gives you `seg(t, a, b)` (0 to 1, soft), `bounce(t, a)` (pops in), `bob`, `shake`, `mix`, `N(n)`, `at(x, y, svg, { s, r, o })`, `line`, `dot`, `net` (a filled shape with an ink line), `words`, `oval`, `rong` (width of a text), `on(t, a, () => …)` (from second `a`) and `clamp`. `M` is the ink colour. All of them are in `engine/engine.js` and `engine/truyen.js`, together with ready things like a glass (`coc`), a chair (`ghe`), a phone (`dienThoai`), a round number (`so`) and a sign (`bien`). Look there before you draw something new.

## The camera

`may(name, cx, cy, w)` shows the photo so that photo point `(cx, cy)` is in the middle and `w` photo pixels are visible across. Its `.p(x, y)` turns photo pixels into stage units. Place everything that stands on a table or the floor with `.p()`, and it stays there when the camera moves. Below about 1100 photo pixels across, a photo gets soft.

## Style

- Ink line in `M`, a white edge like a sticker around hands and things (`nhan2`), font Shantell Sans. The photos stay photos.
- The camera is somebody's eyes. We see their hands, never a face or a whole person.
- Each speaker keeps one bubble colour and one side of the picture. The owner of Yên: hand `#dc9c74`, sleeve `#a3202b`. These colours belong to nobody else.
- A turn, a surprise or a silence carries more than another line of text.

## Mistakes earlier videos made

- **Flashing.** The check allows 6 light/dark swings in a second. Fast streams of bright and dark photos fail. Slow them down, blur them or mix them with a middle colour.
- **Bubble tails** twist when they are long. The starter's `chu` keeps them straight.
- **A person in a mirror**: paint the spot over from its surroundings; a blur still shows somebody.
- **Erased furniture** leaves its shadow. Remove the shadow too.
- **A pointing hand** needs a visible thumb and index finger, or it can look rude.
- **A hand shake or a very fast move** looks like a broken frame to the check, and often to people as well.
- **Night made from a day photo** must look drawn on purpose.
- **Silence** at the end of a video sounds broken unless something still moves.
- **Big photos** (24 megapixels) do not load in the browser. Make a smaller copy first: `sips -Z 3400 in.jpg --out copy.jpg`.
- `ffmpeg` and PIL are not installed. `sips`, Playwright and numpy are.
