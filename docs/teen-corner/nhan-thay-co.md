# "Nhắn thầy cô": a short, polite message to a teacher

Status: built 26/12/2026 at `/choi/nhan-thay-co/`. **The owner approved the wording on 26/12/2026.** A new or changed sentence needs a new yes. Once merged, the address works for anyone who has it; it is not linked from Góc chơi and is `noindex`.

The idea is our own judgement. There is no study behind it, and no real teenager or teacher has tried it.

## How it works
1. Cô or thầy, em or con (many pupils here say "con" to a teacher), then one of five situations.
2. Two or three questions, one tap each.
3. Two messages, "Ngắn" and "Đủ hơn". The bubble can be edited. "Gửi tin này" opens the phone's own share sheet; without one there is only "Chép tin này"; if copying is refused, the text is selected.

## Rules for new sentences
- `___` stays blank for name, class, lesson and reason. The page asks for none of them.
- A reason is never suggested. The pupil can leave it out or gets one blank.
- Nothing says that the teacher will agree.
- An absence only asks about the lesson. Asking for leave stays with the adults and the school. No school rules on the page.
- "Muốn nói riêng một chuyện" only asks for a time to meet at school. It never asks what it is about, and says on every step not to wait for a reply when something is dangerous. No phone numbers: that would be an official fact.
- Nothing is stored or sent. Edits are lost when a choice is changed or the page closes; the page says so before a choice is changed.

## Files and checks
`rules.js` has the sentences, `hinh.js` the drawings, `page.js` the steps. `$`, `button`, `make`, `open` and `big` come from `choi/xin/chung.js`, the shared look from `choi/xin/xin.css`: a change there also changes this page.

```bash
node --test tests/nhan-thay-co.test.mjs
```
```bash
NHAN_THAY_CO_PORT=4797 npx playwright test -c playwright.nhan-thay-co.config.mjs
```
After a change to a sentence: `NHAN_THAY_CO_WRITE=1 node --test tests/nhan-thay-co.test.mjs` writes the list below again.

To publish: take the `noindex` line out of `index.html`, add the page to `sitemap.xml`, add the card to `choi/index.html`.

## Other words on the page
- Start: Nhắn thầy cô · Bấm vài cái, ra tin nhắn để gửi. · Nhắn cho: Cô, Thầy · Mình xưng: Em, Con · Chuyện gì? · Không lưu gì hết. Tin chỉ đi khi bạn tự gửi.
- Questions: Câu 1 trên 3 · Đổi câu này thôi · Quay lại
- End: Tin nè, coi lại đi · Tin: Ngắn, Đủ hơn · Bấm vô tin để sửa. · Gửi tin này · Chép tin này · Đổi lựa chọn · Nhắn chuyện khác
- Blanks: Còn 3 chỗ ___ là của bạn. Điền trong tin nhắn rồi hãy bấm gửi. / Hết chỗ trống rồi. Đọc lại một lần rồi gửi.
- After copying: Chép rồi. Mở tin nhắn với cô, dán vô là xong.
- Copying refused: Máy này không cho chép tự động. Tin đã được chọn sẵn, nhấn giữ rồi bấm Sao chép.
- Sharing failed: Máy này không mở được chỗ gửi. Bấm “Chép tin này” rồi dán vô tin nhắn.
- After an edit: Đổi ở đây thì tin được viết lại, chỗ bạn sửa sẽ mất.
- Tip, not for "nói riêng": Đừng nhắn lúc 11 giờ đêm. Cô cũng phải ngủ.
- Without JavaScript: Trang này cần JavaScript để chạy. Không có thì mượn tin này: “Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu bài ___. Giờ ra chơi cô chỉ lại giùm em được không cô?”

## Every message
Shown for "cô" and "em". "Thầy" and "con" take their place without any other change.

<!-- messages: written by tests/nhan-thay-co.test.mjs -->

### 1. Chưa hiểu bài

- **Chưa hiểu chỗ nào?** Một bài tập · Một phần trong bài · Gần như cả bài
- **Nhờ cô chỉ lại lúc nào?** Trong tiết tới · Giờ ra chơi · Sau giờ học · Qua tin nhắn
- Tip at the end: Ghi rõ chỗ bị kẹt thì cô dễ chỉ hơn.

**Một bài tập + Trong tiết tới**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Tiết tới cô giảng lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Em bị kẹt ở chỗ ___. Tiết tới cô giảng lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một bài tập + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Giờ ra chơi cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Em bị kẹt ở chỗ ___. Giờ ra chơi bữa nào rảnh, cô chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một bài tập + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Sau giờ học cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Em bị kẹt ở chỗ ___. Sau giờ học bữa nào rảnh, cô chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một bài tập + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Cô nhắn tin chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu cách làm bài tập ___. Em bị kẹt ở chỗ ___. Lúc nào rảnh, cô nhắn tin chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một phần trong bài + Trong tiết tới**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Tiết tới cô giảng lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Em thấy rối nhất là chỗ ___. Tiết tới cô giảng lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một phần trong bài + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Giờ ra chơi cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Em thấy rối nhất là chỗ ___. Giờ ra chơi bữa nào rảnh, cô chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một phần trong bài + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Sau giờ học cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Em thấy rối nhất là chỗ ___. Sau giờ học bữa nào rảnh, cô chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Một phần trong bài + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Cô nhắn tin chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em chưa hiểu phần ___ của bài ___. Em thấy rối nhất là chỗ ___. Lúc nào rảnh, cô nhắn tin chỉ lại chỗ đó giùm em được không cô? Em cám ơn cô.

**Gần như cả bài + Trong tiết tới**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Tiết tới cô giảng lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Em bắt đầu thấy rối từ chỗ ___. Tiết tới cô giảng lại từ chỗ đó giùm em được không cô? Em cám ơn cô.

**Gần như cả bài + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Giờ ra chơi cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Em bắt đầu thấy rối từ chỗ ___. Giờ ra chơi bữa nào rảnh, cô chỉ lại từ chỗ đó giùm em được không cô? Em cám ơn cô.

**Gần như cả bài + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Sau giờ học cô chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Em bắt đầu thấy rối từ chỗ ___. Sau giờ học bữa nào rảnh, cô chỉ lại từ chỗ đó giùm em được không cô? Em cám ơn cô.

**Gần như cả bài + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Cô nhắn tin chỉ lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ em gần như chưa hiểu gì hết. Em bắt đầu thấy rối từ chỗ ___. Lúc nào rảnh, cô nhắn tin chỉ lại từ chỗ đó giùm em được không cô? Em cám ơn cô.

### 2. Xin nộp trễ

- **Tới hạn nộp chưa?** Chưa tới hạn · Quá hạn rồi
- **Chừng nào nộp được?** Tối nay · Ngày mai · Bữa khác (note: Chọn bữa mình làm kịp thiệt.)
- **Có muốn nói lý do không?** Khỏi nói · Có, để mình tự ghi (note: Có thì ghi lý do thiệt. Không muốn nói thì thôi, đừng bịa.)
- Tip at the end: Cô có thể không cho. Mình hỏi đàng hoàng là được rồi.

**Chưa tới hạn + Tối nay + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Tối nay em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Tối nay em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Chưa tới hạn + Tối nay + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Tối nay em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Tối nay em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Chưa tới hạn + Ngày mai + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Ngày mai em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Ngày mai em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Chưa tới hạn + Ngày mai + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Ngày mai em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Ngày mai em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Chưa tới hạn + Bữa khác + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Bữa ___ em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Bữa ___ em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Chưa tới hạn + Bữa khác + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Bữa ___ em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em xin nộp trễ bài ___. Lý do là ___. Bữa ___ em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Tối nay + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Tối nay em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Tối nay em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Tối nay + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Tối nay em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Tối nay em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Ngày mai + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Ngày mai em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Ngày mai em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Ngày mai + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Ngày mai em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Ngày mai em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Bữa khác + Khỏi nói**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Bữa ___ em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Bữa ___ em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

**Quá hạn rồi + Bữa khác + Có, để mình tự ghi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Bữa ___ em nộp được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài ___ quá hạn rồi mà em chưa nộp. Em xin lỗi cô. Lý do là ___. Bữa ___ em nộp được không cô? Nếu không được thì cô nhắn em biết nha. Em cám ơn cô.

### 3. Nghỉ học, cần hỏi bài

- **Nghỉ bữa nào?** Hôm nay · Hôm qua · Mấy bữa nay · Bữa khác
- **Cần hỏi gì?** Bài tập về nhà · Bài đã học trên lớp · Cả hai
- Tip at the end: Tin này chỉ để hỏi bài. Còn xin phép nghỉ học thì để người lớn trong nhà nói với trường.

**Hôm nay + Bài tập về nhà**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Hôm nay + Bài đã học trên lớp**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay lớp học bài nào vậy cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay lớp học bài nào, em nên coi phần nào trước vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Hôm nay + Cả hai**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay lớp học bài nào, có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm nay em nghỉ học. Cô cho em hỏi bữa nay lớp học bài nào, có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Hôm qua + Bài tập về nhà**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Hôm qua + Bài đã học trên lớp**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào vậy cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, em nên coi phần nào trước vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Hôm qua + Cả hai**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Hôm qua em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Mấy bữa nay + Bài tập về nhà**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Mấy bữa nay + Bài đã học trên lớp**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay lớp học bài nào vậy cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay lớp học bài nào, em nên coi phần nào trước vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Mấy bữa nay + Cả hai**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay lớp học bài nào, có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Mấy bữa nay em nghỉ học. Cô cho em hỏi mấy bữa nay lớp học bài nào, có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Bữa khác + Bài tập về nhà**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Bữa khác + Bài đã học trên lớp**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào vậy cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, em nên coi phần nào trước vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

**Bữa khác + Cả hai**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, có bài tập gì không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bữa ___ em nghỉ học. Cô cho em hỏi bữa đó lớp học bài nào, có bài tập gì, chừng nào nộp vậy cô? Lúc nào rảnh cô nhắn em biết nha. Em cám ơn cô.

### 4. Hỏi lại bài kiểm tra

- **Muốn hỏi chuyện gì?** Không hiểu vì sao sai · Cộng điểm thấy lệch · Không biết nên ôn gì
- **Muốn hỏi cô lúc nào?** Giờ ra chơi · Sau giờ học · Qua tin nhắn
- Tip at the end: Hỏi để hiểu bài thôi. Điểm có khi vẫn y vậy.

**Không hiểu vì sao sai + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Giờ ra chơi cô chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Em muốn hiểu để lần sau khỏi sai chỗ đó nữa. Giờ ra chơi bữa nào rảnh, cô chỉ giùm em được không cô? Em cám ơn cô.

**Không hiểu vì sao sai + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Sau giờ học cô chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Em muốn hiểu để lần sau khỏi sai chỗ đó nữa. Sau giờ học bữa nào rảnh, cô chỉ giùm em được không cô? Em cám ơn cô.

**Không hiểu vì sao sai + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Cô nhắn tin chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, câu ___ em chưa hiểu mình sai chỗ nào. Em muốn hiểu để lần sau khỏi sai chỗ đó nữa. Lúc nào rảnh, cô nhắn tin chỉ giùm em được không cô? Em cám ơn cô.

**Cộng điểm thấy lệch + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Giờ ra chơi cô coi lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Em cộng ra ___, trên bài ghi ___. Giờ ra chơi bữa nào rảnh, cô coi lại giùm em được không cô? Em cám ơn cô.

**Cộng điểm thấy lệch + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Sau giờ học cô coi lại giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Em cộng ra ___, trên bài ghi ___. Sau giờ học bữa nào rảnh, cô coi lại giùm em được không cô? Em cám ơn cô.

**Cộng điểm thấy lệch + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Cô coi lại rồi nhắn em biết được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Bài kiểm tra ___, em cộng điểm từng câu thì thấy khác với điểm ghi trên bài. Em cộng ra ___, trên bài ghi ___. Lúc nào rảnh, cô coi lại rồi nhắn em biết được không cô? Em cám ơn cô.

**Không biết nên ôn gì + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Giờ ra chơi cô chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Mấy câu em sai là câu ___. Giờ ra chơi bữa nào rảnh, cô chỉ giùm em được không cô? Em cám ơn cô.

**Không biết nên ôn gì + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Sau giờ học cô chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Mấy câu em sai là câu ___. Sau giờ học bữa nào rảnh, cô chỉ giùm em được không cô? Em cám ơn cô.

**Không biết nên ôn gì + Qua tin nhắn**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Cô nhắn tin chỉ giùm em được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Coi lại bài kiểm tra ___, em chưa biết nên ôn phần nào trước. Mấy câu em sai là câu ___. Lúc nào rảnh, cô nhắn tin chỉ giùm em được không cô? Em cám ơn cô.

### 5. Muốn nói riêng một chuyện

- **Muốn gặp cô bữa nào?** Hôm nay hoặc ngày mai · Trong tuần này · Bữa nào cũng được
- **Lúc nào thì dễ nói?** Giờ ra chơi · Sau giờ học · Lúc nào cô tiện
- Tip at the end: Tin này chỉ xin một cái hẹn, khỏi kể chuyện gì trong đó. Muốn có bạn đi cùng thì ghi thêm một câu.
- In red, on every step: Chuyện gì đang nguy hiểm thì nói liền với một người lớn bạn tin, đừng đợi tin trả lời.

**Hôm nay hoặc ngày mai + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Giờ ra chơi hôm nay hoặc ngày mai, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Giờ ra chơi hôm nay hoặc ngày mai, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Hôm nay hoặc ngày mai + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Sau giờ học hôm nay hoặc ngày mai, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Sau giờ học hôm nay hoặc ngày mai, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Hôm nay hoặc ngày mai + Lúc nào cô tiện**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Hôm nay hoặc ngày mai, lúc nào tiện, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Hôm nay hoặc ngày mai, lúc nào tiện, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Trong tuần này + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Trong tuần này, giờ ra chơi bữa nào rảnh, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Trong tuần này, giờ ra chơi bữa nào rảnh, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Trong tuần này + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Trong tuần này, sau giờ học bữa nào rảnh, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Trong tuần này, sau giờ học bữa nào rảnh, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Trong tuần này + Lúc nào cô tiện**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Trong tuần này, lúc nào tiện, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Trong tuần này, lúc nào tiện, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Bữa nào cũng được + Giờ ra chơi**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Giờ ra chơi bữa nào rảnh, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Giờ ra chơi bữa nào rảnh, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Bữa nào cũng được + Sau giờ học**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Sau giờ học bữa nào rảnh, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Sau giờ học bữa nào rảnh, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

**Bữa nào cũng được + Lúc nào cô tiện**

- Ngắn: Dạ cô ơi, em là ___, lớp ___. Em muốn nói riêng với cô một chuyện. Bữa nào tiện, cô cho em gặp một chút ở trường được không cô?
- Đủ hơn: Dạ em chào cô. Em là ___, lớp ___. Em có một chuyện muốn nói riêng với cô. Bữa nào tiện, cô cho em gặp một chút ở trường được không cô? Chuyện này em xin nói lúc gặp cô. Em cám ơn cô.

<!-- end of messages -->
