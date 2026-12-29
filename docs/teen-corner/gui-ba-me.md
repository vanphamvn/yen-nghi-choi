# Gửi ba mẹ coi: every sentence, approved by the owner

Written 26/12/2026. **The owner approved the wording on 26/12/2026** (“Wording is OK”). The link preview and the screen reader text below were only pointed to, not shown. Page: `/choi/gui-ba-me/`. The words are in `choi/gui-ba-me/index.html`, `rules.js` and `page.js`.

## 1. The page, from top to bottom
- **Gửi ba mẹ coi**
- Yên là chỗ nào, ở đâu, mở cửa tới mấy giờ.
- Link down to the message: Tới Yên rồi? Nhắn giờ về
- Three photos: Lối vào · Sân vườn · Quầy và kệ sách
- **Yên Coffee & Tea**
- Ở đâu: **Láng Dài, Đất Đỏ** · Mở cửa: **6:00 – 22:00 mỗi ngày** · Gọi quán: **0775 722 586**
- Button to Google Maps: Chỉ đường tới quán
- Đi từ Trường Tiểu học Láng Dài: Ra QL55, đi về hướng Chợ Láng Dài. / Qua đoạn đường cong, cứ chạy thẳng. / Yên ở **bên tay phải**, ngay trước trạm xe buýt. Thấy chợ là đã đi quá.
- Đi từ Dốc Cây Cám, Chợ Láng Dài: Theo QL55 về hướng Trường Tiểu học Láng Dài. / Qua lối rẽ vào Chợ Láng Dài, rồi qua một trạm xe buýt. / Yên ở **bên tay trái**, ngay sau trạm đó.
- Button: Gửi trang này

## 2. The message
- **Muốn nhắn thì nhắn vầy**
- **Con đang ở Yên, Láng Dài, với bạn. Khoảng \_\_ giờ con về.**
- The time is chosen from a list, every half hour from now until 22:00, under Sáng, Trưa, Chiều, Tối. Example: “Khoảng 5 giờ rưỡi con về.” In the morning, when 9 giờ is on the list twice, it says “9 giờ sáng” or “9 giờ tối”.
- Buttons: Gửi tin này · Chép tin này
- Tin đi từ máy của bạn. Yên không nhận, không lưu gì hết.

## 3. Only sometimes

| When | Words |
|---|---|
| No time chosen | Chọn giờ về đã. |
| Message copied | Chép rồi. Mở chỗ hay nhắn với ba mẹ, dán vô là gửi được. |
| The phone cannot copy | Máy này không cho chép tự động. Nhấn giữ câu dưới đây rồi bấm Sao chép. |
| No share sheet | The button says: Chép link trang này |
| Link copied | Chép link rồi. Dán vô chỗ hay nhắn với ba mẹ là gửi được. |
| Link cannot be copied | Máy này chưa gửi được. Chép giùm: yencafeday.com/choi/gui-ba-me |

Link preview, only in apps that may read the page (see Open): **Yên Coffee & Tea, Láng Dài** · Hình quán, giờ mở cửa, đường đi và số điện thoại.
For screen readers: the list of times is called “Mấy giờ con về”; the photos use the descriptions of the homepage.

## 4. The link in “Xin sao cho được?”
Under the four tools: Ra Yên chơi? Gửi ba mẹ coi

## 5. Where the facts come from

| Fact | Source on the live site (checked 26/12/2026) |
|---|---|
| Place, hours, phone, map link | Homepage |
| The two ways | The invitation, `/soon/` |
| The three photos and their captions | Homepage |

`tests/gui-ba-me.test.mjs` compares them with those pages, so a change there cannot be forgotten here.

## 6. Open
- What staff say when a parent calls. Nothing about it is on the page.
- The two pictures of the front (`truoc-quan-ngay`, `truoc-quan-dem`) look edited or rendered, and the invitation calls the evening one “hình ảnh minh họa”. They are not used here.
- Where the link stands. It is at the foot of the first page of “Xin sao cho được?”, not on the last screen of each tool. Somebody who finishes a tool does not pass it. There it also stands right above “Không lưu, không gửi gì hết.”
- `robots.txt` keeps Facebook and most other crawlers out of `/choi/`, so a sent link will probably show no picture or title in chat apps.
- No GitHub workflow runs the new tests.
- The page has `noindex`, so search engines do not list it.
- No teenager or parent has tried it, and no real phone or chat app.
