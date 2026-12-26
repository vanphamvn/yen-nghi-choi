# Đi đâu đây?

A second group game for Góc chơi: `/choi/di-dau-day/`. Three to five friends, one phone, about 2 minutes.

**Status: offline since 26 December 2026. The owner decided to keep only "Xạo!". The game was online from 25 December 2026; its text below was approved. It was never played by real groups or on real phones.**

To bring it back, if the owner asks: remove it from `.vercelignore` and `netlify.toml`, put its card back in `choi/index.html` and its line in `sitemap.xml`, and set `ONLINE` to `true` in `tests/di-dau-day.test.mjs` and `tests/di-dau-day.spec.mjs`. The card is in Git: `git show 65bc208:choi/index.html`.

## How it plays

1. The phone goes around. Each player holds the cloud to see, in secret, the one place they want to go. No two players want the same place.
2. The phone lies on the table. The players take turns drawing one line from Yên, one dot at a time. The line may go in eight directions. It never uses a dot twice and never crosses itself.
3. When the line is stuck, the round is over. Everybody ends up at the last place it reached. If it reached none, everybody stays at Yên.
4. The group guesses who wanted what, or skips that. Then the page shows the truth.

At the table, a player may only say "Đâu cũng được."

## Choices to check

These were not in the first proposal, or it left them open:

- **Eight places besides Yên.** With seven, five players leave only two places nobody wants, and guessing gets easy.
- **The line may go diagonally.** With only four directions, a quarter of all turns had just one possible dot. With eight it is 8%.
- **Everybody gets at least two turns.** Without this, a round could end before the last player had drawn. Dots that would end it too early carry a barrier for the first two laps.
- **"Lỡ tay"** takes back the last dot. **"Quên rồi"** lets the player whose turn it is see their place again.
- **The table rule** that a player may only say "Đâu cũng được." The phone cannot check it.
- **The player who draws first changes every round.**

## What the simulation says

`node tools/di-dau-day.mjs 600`, 600 rounds per line. "Careful" players look for their own place; "random" ones tap anywhere.

| Players | Turns per round, careful / random | Shortest round | Careful seats win, by turn order | One careful player among random ones | Nobody wanted it, careful / random |
|---|---|---|---|---|---|
| 3 | 18.9 / 16.5 | 6 | 26 / 20 / 24% | 43%, the others 7% each | 30 / 64% |
| 4 | 19.5 / 16.9 | 8 | 18 / 18 / 21 / 20% | 30%, the others 10% each | 24 / 52% |
| 5 | 20.6 / 18.4 | 10 | 17 / 16 / 18 / 15 / 17% | 27%, the others 11% each | 18 / 38% |

- No seat has a clear advantage. With 3 players the middle seat wins a little less often; the changing start evens that out.
- The ending is usually open until about 85% of the round.
- At most 1.3% of the rounds end at Yên.

The simulation cannot show whether the game is fun. Only real players can.

## All the text

`{ai}` is a player, `{cho}` a place, `{muon}` a wish, `{n}` and `{m}` are numbers. The words are in `choi/di-dau-day/words.js` and `choi/di-dau-day/index.html`. A test compares both with this list, so change them together.

### In Góc chơi and when the link is shared

- Đi đâu đây?
- Ba tới năm người, một điện thoại. Ai cũng nói đâu cũng được.
- Ba tới năm người, một điện thoại, vẽ chung một đường. Miệng nói đâu cũng được, bụng muốn đi chỗ khác.
- Search result: Đi đâu đây? Ba tới năm người, một điện thoại, vẽ chung một đường. Miệng nói đâu cũng được, bụng muốn đi chỗ khác.
- Picture, for screen readers: Trước quán Yên, chữ lớn Đi đâu đây? và ba bong bóng thoại: Đâu cũng được. Sao cũng được. Tùy.

### First screen

- Đi đâu đây?
- Bubbles: "Đâu cũng được.", "Sao cũng được.", "Tùy."
- Miệng nói vậy thôi. Trong bụng ai cũng có một chỗ.
- Mấy người đi?
- Buttons, for screen readers: {n} người
- Một điện thoại, chừng 2 phút. Trang này không lưu gì hết.
- Buttons at the top: "Luật", "Góc chơi"
- Without JavaScript: Trò này cần bật JavaScript.

### Rules

- Chơi sao?
- Chuyền máy. Mỗi người coi lén chỗ mình muốn đi. Không ai trùng ai.
- Để máy giữa bàn. Mỗi người vẽ tiếp một chấm, chung một đường, bắt đầu từ Yên.
- Đường không quay lại, không cắt ngang chính nó. Hai vòng đầu, chỗ nào cụt sớm thì có rào.
- Hết đường là hết ván. Cả đám tới chỗ ghé sau cùng.
- Đoán coi ai muốn đi đâu, rồi coi thiệt.
- Ai hỏi muốn đi đâu thì chỉ được nói: “Đâu cũng được.”
- Button: Hiểu rồi

### Players

Nón đỏ, Nón vàng, Nón xanh, Nón tím, Nón trắng

### Places

| On the map | What somebody wants | When everybody gets there |
|---|---|---|
| Biển | ra biển | Biển đẹp. Mà quên đem đồ tắm. |
| Chợ | đi chợ | Tới nơi thì chợ vừa dọn. |
| Quán chè | ăn chè | Quán còn đúng một ly. |
| Bánh xèo | ăn bánh xèo | Đợi tới lượt thì hết bột. |
| Sân banh | đi đá banh | Tới nơi mới nhớ: không ai đem banh. |
| Nhà sách | đi nhà sách | Vô rồi im re, khỏi nói chuyện. |
| Rạp phim | đi coi phim | Phim chiếu được một tiếng rồi. |
| Về nhà | đi về nhà | Rủ nhau đi chơi, rồi nhà ai nấy về. |

### Looking in secret

- Đưa máy cho {ai}.
- {ai} cầm máy lên.
- Người khác ngó chỗ khác giùm.
- Nhấn giữ để coi trong bụng muốn đi đâu
- Nhấn giữ để coi lại
- Muốn {muon}
- Button: Nhớ rồi

### Drawing

- Tới {ai}
- What the helmet says. Chosen without looking at the secret, so it gives nothing away: "Đâu cũng được.", "Sao cũng được.", "Tùy mấy bạn.", "Gì cũng chịu.", "Hỏi bạn kia đi.", "Ờ, đi thì đi.", "Miễn vui là được.", "Đừng hỏi mình."
- Để máy giữa bàn. Chấm một chấm vàng để vẽ đường.
- Chấm một chấm vàng để đi tiếp.
- Kẹt bây giờ là tới:
- Chưa ghé đâu hết.
- Chấm đỏ là đường cụt, vô là hết ván.
- Chỗ có rào: hai vòng đầu chưa vô được.
- Buttons: "Lỡ tay", "Quên rồi"
- For screen readers: "Bản đồ. Đường đang ở {cho}.", "giữa đường", "đường cụt, hết ván", "Đi lên", "Đi xuống", "Qua trái", "Qua phải", "Chéo lên trái", "Chéo lên phải", "Chéo xuống trái", "Chéo xuống phải"

### Stuck

- Hết đường!
- Cả đám tới:
- Ngồi lại Yên.
- Button: Ai muốn đi đâu?

### Guessing

- {ai} muốn đi đâu?
- Cả đám bàn rồi chấm một chỗ. {ai} làm thinh.
- Khúc đường có màu là của {ai} vẽ.
- Đoán xong rồi. Muốn đổi thì chấm lại.
- Buttons: "Khỏi đoán", "Coi thiệt nè"

### The end

- Cả đám tới đây mà hổng ai muốn.
- {ai} muốn tới đây từ đầu mà hổng nói.
- Bàn một hồi, ngồi lại Yên.
- Thôi, kêu thêm nước.
- Miệng nói đâu cũng được. Trong bụng thì:
- Đoán trúng
- Đoán: {cho}
- Cả đám đoán trúng {n}/{m}.
- Lần sau nói thiệt thử coi.
- Buttons: "Ván nữa", "Nghỉ"

### Pressing Back during a game

- Bỏ chuyến này hả?
- Đường đang vẽ dở.
- Buttons: "Đi tiếp", "Bỏ"
