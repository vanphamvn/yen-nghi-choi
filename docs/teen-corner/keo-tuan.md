# "Kèo của tuần": one dare a week

Status: built 23/12/2026, not released. At `/choi/keo-tuan/`. A printed QR code will point there, so the address must not change.

Piece B from [COVERAGE-PLAN.md](COVERAGE-PLAN.md). The owner approved the four dares. The other words on the page are not approved yet.

## How it plays
1. The page opens on this week's dare. No introduction.
2. "Chơi" starts a quiet countdown: a drink goes down until the glass is empty. "Dừng" ends it at any time.
3. The end offers "Đổi vai" (same dare, the other one starts) and "Kèo khác" (older dares, the latest first, then back to this week's).

- In the first week there is no older dare, so "Kèo khác" is not shown yet.
- The countdown follows the real clock, also when the page is in the background. A group may switch to their own camera.
- Where the browser allows it, the screen stays on during the countdown, because many phones go dark after 30 seconds.
- No sound, no score. The page never opens the camera or microphone, asks for nothing, and stores and sends nothing.

## The dares

| Starts on Monday | Seconds | Dare |
|---|---|---|
| 28/12/2026 | 30 | Kể lại một bộ phim bằng đúng 5 chữ. Đứa kia đoán phim gì. |
| 4/1/2027 | 30 | Nói chuyện 30 giây mà không được nói "ừ" hay "không". |
| 11/1/2027 | 30 | Kể chung một câu chuyện, mỗi đứa một chữ. Ai khựng trước thì đổi chuyện. |
| 18/1/2027 | 15 | Không nhìn xuống, vẽ ly nước trước mặt trong 15 giây. Rồi coi hình. |

The fourth dare needs paper and a pen on the table.

## Other words on the page
- Kèo của tuần · Góc chơi
- Kèo tuần này · Kèo cũ
- Chơi · Dừng · Đổi vai · Kèo khác
- Hết giờ. · Dừng rồi. · Lượt này đứa kia trước.
- Thứ Hai 4/1 đổi kèo. Trang này không lưu gì hết. (the date changes)
- Đang xem thử tuần 3. (only in a preview)
- On the card in Góc chơi: Hai người trở lên, chừng 30 giây. Thứ Hai đổi kèo.

## Changing the dares
Edit only `choi/keo-tuan/keo.js`, and the table above.

- Each dare has its own Monday. It changes at 0:00 on Monday in Vietnam, whatever timezone the phone is set to.
- A week without its own dare repeats the one shown longest ago. After 18/1/2027 the four dares go round again.
- A new dare can be added for any later Monday. A Tết dare can take one exact week.
- Before 28/12/2026 the page already shows the first dare. If the release is later, move the four Mondays.
- Preview a week with `/choi/keo-tuan/?tuan=2`. Week 1 is the week of the first dare.
- Use only wording the owner approved, and check it against the rule in the plan ("A dare is out if…").
