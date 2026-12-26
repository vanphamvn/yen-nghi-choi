# Ai làm gì?

Page: `/choi/ai-lam-gi/`. Three to six classmates around one phone split a school group task by drawing paper slips.

**The idea is our own judgement.** There is no study behind it and no teenager has tried it yet. Do not claim that it takes a minute, that it is fair by effort, or that it helps anyone.

**Not open yet.** The owner approved the wording on 26/12/2026, but has not yet said to open the page. It has `noindex`, is not in `sitemap.xml`, and nothing links to it.

## The problems it solves, and how

| Problem | Answer |
|---|---|
| One person does everything | The slips fall evenly. A job can be swapped for a job, but not handed over for nothing |
| Nobody wants to speak | Chance decides, in the open. Then a swap, a second speaker, or the whole group with a part each |
| Nobody knows who does what | One line for each person, to copy into their own group chat. They type the names there, at `___` |

## The rules of the split (`chia.js`)

- **As many jobs as people, or more:** one slip for each job. Nobody has more than one slip more than anybody else.
- **Fewer jobs than people:** everybody gets exactly one slip, so some jobs are on two slips or more. "Đứng nói" is shared first, "Nộp bài" last.
- The slips are shuffled before the first pick. The page also draws who goes first, because the first ones may get one slip more.
- The page counts jobs, not how heavy they are. It says so by asking to split a heavy job in two.
- A swap needs both cups to press. A helper presses their own cup. Nobody has to say why not, and the last change can be taken back.
- 2 to 12 jobs, 30 letters each.

## Choices to keep

- People are **cups with a colour name** ("Ly đỏ"), never drinks: the menu is not public yet, and a drink here could look like something Yên sells. Each cup has its own shape too.
- No names on the page, no scores, no word about who is lazy or who is good at what.
- Every job can be swapped or shared, not only speaking. So nobody shows that they are afraid of it by pressing something special.
- Nothing is stored or sent. "Gửi" opens the phone's own share sheet, where the person picks the chat. It is only there when the browser has one.

## To open it, after the owner's yes

1. Take the `robots` line out of `choi/ai-lam-gi/index.html` and change the last test in `tests/ai-lam-gi.test.mjs`.
2. Add `https://yencafeday.com/choi/ai-lam-gi/` to `sitemap.xml`.
3. Add the card to `choi/index.html`, group "Cả đám". Suggested words: **Ai làm gì?** / "Bài nhóm: bốc thăm chia việc, 3 tới 6 người."

## Checks

```
node --test tests/ai-lam-gi.test.mjs
node_modules/.bin/playwright test -c playwright.ai-lam-gi.config.mjs
```

The browser tests use port 4873 (`AI_LAM_GI_PORT`). `SHOTS=<folder>` saves a picture of every screen.

## All words on the page (approved by the owner on 26/12/2026)

`{…}` is filled in by the page.

| Screen | Words |
|---|---|
| For search and link previews | Ai làm gì? \| Góc chơi / Ai làm gì? Ba tới sáu người chung một điện thoại, bốc thăm chia việc bài nhóm. |
| 1. How many | **Ai làm gì?** / Bài nhóm, bốc thăm cho lẹ. / Nhóm mấy người? / 3, 4, 5, 6 / Không lưu, không gửi gì hết. |
| 2. Jobs | **Có việc gì?** / Bấm vô việc nhóm mình có. Việc nặng thì tách ra làm hai. |
| The jobs on offer | Ticked: Tìm bài, Viết bài, Làm slide, Đứng nói, Nộp bài. Not ticked: Bấm slide, Dò lỗi, Vẽ, trang trí, Quay clip, In bài |
| Type a job | Việc khác / Thêm / Có thêm: {việc}. |
| Too few, too many | Chọn ít nhất hai việc đã. / 12 việc là nhiều lắm rồi. Gộp bớt lại nha. |
| Buttons | Tiếp / Đổi số người |
| 3. Cups | **Mỗi người nhận một ly** / Nhớ ly của mình nha. / Ly đỏ, Ly vàng, Ly xanh dương, Ly hồng, Ly xanh lá, Ly tím |
| The rule, one of three | 5 việc, 4 người: 1 người bốc 2 lá, còn lại 1 lá. / 6 việc, 3 người: mỗi người bốc 2 lá. / 5 việc, 6 người: mỗi người bốc 1 lá. Có việc hai người trở lên làm chung. |
| Buttons | Bốc thăm / Sửa việc |
| 4. The draw | **Ly đỏ bốc đi!** / Máy chọn Ly đỏ bốc trước. Thăm đã xáo sẵn. / Ly đỏ: Đứng nói. / Mở hết luôn |
| All open | **Hết thăm rồi!** / Không ưng thì lát đổi với nhau. / Coi ai làm gì |
| For screen readers | Lá thăm 1, chưa mở |
| 5. Who does what | **Chia xong rồi!** / Ngán việc nào thì bấm vô việc đó: đổi, hoặc rủ người làm chung. / Chốt |
| Next to a shared job | (chung với Ly vàng) / (cả nhóm) |
| After a change | Đổi xong. / Có người làm chung rồi. / Cả nhóm cùng làm. / Hoàn lại / Trở lại như trước. |
| 6. A job, pressed | **{việc}** / Ly đỏ đang giữ. / Rủ làm chung / Cả nhóm, mỗi người một khúc / Đổi lấy việc khác / {việc} của Ly vàng / Thôi, để vậy |
| 7. Agree | **Chịu không?** / Ly đỏ nhận: {việc}. / Ly vàng nhận: {việc}. / Ly vàng làm chung: {việc}. / Cả nhóm cùng làm: {việc}. Mỗi người một khúc. |
| Buttons | Ai chịu thì tự bấm ly của mình. / Chịu thì tự bấm ly của mình. / Ly đỏ chịu / Ly đỏ chịu rồi / Thôi, để như cũ |
| 8. The list | **Gửi vô nhóm đi!** / Dán vô nhóm chat rồi điền tên vô chỗ ___. / Gửi / Chép / Đổi tiếp / Chia lại từ đầu |
| What is copied | Ai làm gì? / Ly đỏ (___): Tìm bài, Nộp bài / Ly vàng (___): Đứng nói (chung với Ly hồng) |
| After copying | Chép rồi. Dán vô nhóm chat đi. / Máy này không cho chép tự động. Danh sách đã được chọn sẵn, nhấn giữ rồi bấm Sao chép. |
| At the foot | Trang này không lưu danh sách. Đóng trang là mất. |
| Without JavaScript | Trang này cần JavaScript để chạy. Không có thì xé giấy bốc thăm, cũng vui. |
