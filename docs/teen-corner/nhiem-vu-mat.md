# "Nhiệm vụ mật": a good deed nobody may notice

Status: built 26/12/2026 at `/choi/nhiem-vu-mat/`. A draft: **the owner has not approved the wording line by line**, no real teenager has tried it, and no page links to it. It has a `noindex` tag and is not in `sitemap.xml`.

For one teenager at home. Draw one mission, do it without the family noticing. Getting caught means losing.

## How it plays
1. "Rút nhiệm vụ" opens the envelope. "Đổi cái khác" swaps a mission that does not fit.
2. They put the phone away and do it.
3. Back on the page they press "Trót lọt" or "Bị lộ rồi" and get a joke. "Bị lộ rồi" also switches the lights on in the picture.

- **Hours later.** A phone often drops a page that was left open, and then the mission is gone. So both buttons are there from the start, no joke
  depends on the mission, and the page never draws one by itself. The small print says the mission has to be remembered.
- A wrong press costs nothing: the mission stays, and the other button still answers.
- All 12 missions come before one returns, and never the same one twice in a row. After a reload the page has forgotten what came before,
  so then the same one can come first again (1 in 12).
- No points, streaks or levels. The page counts nothing, stores nothing and sends nothing.
- It says openly that this is a small job for the home, and that nobody has to deny it when asked. It makes no claim about what the game does to anyone.

## Rules for a new mission
- Small, safe, free, a few minutes, indoors. No fire, knives, climbing, medicine, going out or strangers. No electricity beyond plugging in a charger.
- Never messages, money or private things. Never a lie, and nothing hidden that matters.
- Fits a home without two parents, with one room, or with grandparents. "Má" is in one mission only.
- Fair for boys and girls. Nobody is called lazy or messy. A mission that may not apply starts with a question ("Bịch rác gần đầy?").
- At most 70 letters, so it fits the note at 320 px and stays in the head.
- `video` only for a clip that exists in "Chưa ai chỉ hả?" and shows this very job. Today that is only "Rửa chén".

Change the words in `choi/nhiem-vu-mat/viec.js` and here. A test compares the two.

## Words

Seen by the owner in chat, not approved line by line:
1. Rửa chén trước khi có ai kêu. (button: Coi cách rửa)
2. Cắm sạc giùm điện thoại của má.
3. Châm đầy bình nước, không ai hay.
4. Xếp dép trước cửa cho ngay. Coi ai để ý đầu tiên.

New, not seen by the owner yet:

5. Lau chỗ ngồi ăn trước khi dọn cơm.
6. Bịch rác gần đầy? Cột lại, thay bịch mới.
7. Để ly nước kế bên người đang bận. Rồi biến.
8. Cất chén khô về chỗ cũ. Không được kêu leng keng.
9. Quét một góc nhà. Đúng một góc thôi, rồi rút.
10. Mớ đồ khô còn nằm đó? Xếp vài cái rồi rút êm.
11. Cái remote, cây bút, cục gôm: món nào đi lạc thì đem về chỗ cũ.
12. Cơm ngon? Ghi ra giấy, để chỗ người nấu thấy. Khỏi ký tên.

After "Trót lọt":
- Không dấu vết, không nhân chứng. Chỉ có con thằn lằn trên tường biết.
- Cả nhà sẽ tưởng chuyện này tự nhiên mà có.
- Bằng chứng duy nhất là cái mặt đang cười. Cất đi.
- Ninja coi xong muốn đi học lại.
- Hồ sơ đóng lại. Yên cũng không biết gì hết.
- Êm hơn mèo đi trên nệm.

After "Bị lộ rồi":
- Thua! Điệp viên gì mà dép kêu lẹp xẹp.
- Thua! Tội danh: làm lén. Hình phạt: không có.
- Thua! Nhà nào cũng có một người có mắt sau lưng.
- Thua! Bị bắt tại trận. Khai thiệt đi, khỏi chối.
- Thua! Tại đi nhón chân đó. Đi nhón chân là ai cũng nghi.
- Thua! Lần sau canh lúc ai cũng mắc coi điện thoại.

Other words on the page:
- Nhiệm vụ mật · Góc chơi
- Làm một việc nhỏ cho nhà mình mà không ai hay. Bị bắt gặp là thua.
- Đừng để ai thấy. Mà có ai hỏi thì cứ nói thiệt, khỏi chối.
- Rút nhiệm vụ · Đổi cái khác · Rút cái mới
- Làm xong rồi hả? · Trót lọt · Bị lộ rồi
- In the drawing: MẬT · LỌT · LỘ
- Nhớ nhiệm vụ trong đầu nha, trang này không lưu gì hết. Đóng trang cũng được, làm xong quay lại bấm.
- For screen readers, before the mission: Nhiệm vụ:
- Without JavaScript: Trò này cần JavaScript để chạy.
- For search and shared links: Nhiệm vụ mật: rút một việc nhỏ trong nhà, làm xong mà không ai hay. Bị bắt gặp là thua.

Suggested card in Góc chơi, group "Đi một mình": **Nhiệm vụ mật** · Một việc nhỏ trong nhà. Làm sao đừng ai hay.

## To release it
1. The owner approves the words.
2. Take the `noindex` line out of `index.html` and add `/choi/nhiem-vu-mat/` to `sitemap.xml`. A test asks for both together.
3. Add the card to `choi/index.html` and to `GROUPS` in `tests/goc-choi.test.mjs`.

## Checks
- `node --test tests/nhiem-vu-mat.test.mjs`
- `npx playwright test -c playwright.nhiem-vu-mat.config.mjs` (port 4923, or `NHIEM_VU_MAT_PORT`)
