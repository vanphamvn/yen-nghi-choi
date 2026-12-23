# Góc chơi for ages 12–18: web app plan

Status: draft for the owner, 23/12/2026. Nothing is built.

**Goal:** a teenager opens it at the café, has fun with a friend within 10 seconds, and leaves with one idea worth repeating.
**No mascot:** Cục Yên is retired (owner, 23/12/2026). The page speaks plainly as the café, and the fun comes from the questions.
**Rule:** topic first, then the fun, then the idea. The book is our source; its title appears last, as "muốn đọc thêm".

## 1. Topics

| Topic | The question they actually have | Feature that suits it |
|---|---|---|
| Friends | "Bạn thân có hiểu mình không?" | Guess your friend's answer |
| School and exams | "Sao học hoài không nhớ?" | Memory trick you can feel working |
| Phones and social media | "Sao cầm lên là hết cả tiếng?" | Resist-the-phone challenge |
| True or fake | "Cái này trên mạng có thật không?" | Spot-the-trick rounds |
| Pocket money | "Tiền đi đâu hết rồi?" | One week on 200.000đ |
| Comparing yourself | "Sao ai cũng hơn mình?" | What the photo cropped out |
| Parents | "Nói sao cho ba mẹ hiểu?" | Question pack only |

Evidence is thin. A UNICEF study of Vietnamese schools names academic pressure, school climate and social stress as risk
factors, and a Hải Phòng survey found many pupils play team games online. No national survey of what this age group enjoys
was found, so money, comparison and "true or fake" are our judgement. Section 6 tests them with real customers.
(Read as search summaries, not full reports.)

- UNICEF: https://www.unicef.org/vietnam/reports/study-school-related-factors-impacting-mental-health-and-well-being-adolescents-viet-nam
- Hải Phòng survey: https://vjol.info.vn/otn/article/view/129244

## 2. Features

### A. "Hiểu nhau cỡ nào?" (build first)
Two friends, one phone, about 2 minutes.
1. Pick a topic pack: Bạn bè, Đi học, Điện thoại.
2. Friend A secretly answers 6 two-choice questions, then passes the phone.
3. Friend B guesses A's answers. Each reveal gives them something to argue about.
4. End: how many matched, one short line, one idea from a book, then "đổi vai" or another pack.

Why first: it is social, works for every topic, and new content is only text. Playing alone: answer now, then guess what your friend will say when you ask them.

Sample questions (draft):
- Bạn thân nhắn "tao ổn". Hỏi tiếp / để yên?
- Nhóm đi chơi mà quên rủ mình. Nói thẳng / giả bộ không biết?
- Mai kiểm tra. Học tối nay / dậy sớm học?
- Còn 5% pin. Nhắn cho ai đó / tắt máy luôn?

### B. "Tin hay xạo?"
Eight quick claims, swipe or tap "tin" or "xạo". Each answer shows the trick used (cropped photo, made-up number, fake quote).
Every claim needs a checked source. No politics, health scares or real private people.

### C. "Não cá vàng"
Try to remember 10 silly things. Then the game teaches a memory trick, and you try 10 new ones.
Show both results honestly, including when the trick did not help.

### D. "Đừng đụng vào"
Put the phone down and leave it for 60 seconds while the page throws up ridiculous fake notifications. This is the mindfulness piece,
played as a dare. Stopping early is fine. Fake messages must be obviously jokes ("Cái ghế bạn đang ngồi vừa thả tim"), never look like real alerts.

Later, only if A–D work: "Một tuần 200.000đ" and "Phía sau tấm hình".

## 3. Where it lives
- `/choi/` stays the hub. The new features go first; the current book page moves down and stays online.
- The homepage's "Đọc sách" link later points to the new feature. Decide after the test in section 6.
- Each feature has its own address so friends can share it: `/choi/hieu-nhau/`, `/choi/tin-hay-xao/`, and so on.
- Same stack as today: static HTML, CSS and JS, no framework, no server.
- Questions live in one data file per pack, so adding a pack needs no code.

## 4. Safety and privacy
- No accounts, names, photos, free text, chat, public ranking or tracking. Answers disappear when the page closes.
- This also avoids collecting children's data. A legal commentary says Vietnam's data law needs consent from both the child and a
  parent from 7 to under 16: https://lsvn.vn/bao-ve-du-lieu-ca-nhan-cua-tre-em-theo-luat-bao-ve-du-lieu-ca-nhan-nam-2025-khoang-trong-phap-ly-va-kien-nghi-hoan-thien-a176510.html
  (get this checked before ever adding online votes or accounts).
- No questions on bodies, dating, self-harm, family violence or family money. "Bỏ qua" is always available.
- Never label a friendship good or bad. A low match gets a joke, not a verdict.

## 5. Build order

| Step | Result | Done when |
|---|---|---|
| 1. Script | 3 packs of 6 questions, endings, 3 book ideas | Owner approves; each idea checked in its source |
| 2. Prototype A | Playable on a preview link | Two people finish without help; works at 320–1440 px |
| 3. Try it | Section 6 | Owner decides: continue, change or stop |
| 4. Release A | Live at the top of `/choi/` | Tests, real iPhone and Android check, live page verified |
| 5. B, then C, then D | One at a time | The same steps for each |

Out of scope: Yên Lab games, the visual novel, printed cards, an app-store app.

## 6. Try it before building more
Show the prototype to five pairs of customers aged 12–18, with a parent's OK for younger ones. Do not record names.
- Do they start without being told how?
- Do they laugh or argue?
- Do they ask for another round? **Continue if at least 3 of 5 pairs do.**
- Which topic do they pick first? Build that topic's feature next.

## 7. Owner decisions
1. Start with "Hiểu nhau cỡ nào?"?
2. First three packs: Bạn bè, Đi học, Điện thoại?
3. Who can check that the wording sounds natural to a 15-year-old?
