// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "me-du-lam",
  title: "Mê dữ lắm",
  questions: [
    ["Bộ phim mình mê còn đúng một tập.", "Coi liền cho biết", "Chưa coi, sợ hết"],
    ["Vẽ một con mắt quá ưng. Còn con kia?", "Vẽ tiếp, hên xui", "Cho tóc che lại"],
    ["Có một bài nghe bốn mươi lần rồi.", "Nghe lần bốn mươi mốt", "Nghỉ, mai nghe tiếp"],
    ["Đội bóng mình mê vừa thua đậm.", "Im tới sáng mai", "Ngồi phân tích tới khuya"],
    ["Có tấm sticker mình thích nhất.", "Dán liền lên bình nước", "Cất kỹ, không dám dán"],
    ["Kể game mình mê, đứa bạn nghe cho có.", "Nói gọn một câu", "Kể tới khi nó mê theo"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Vậy chớ đứa kia mê cái gì?",
    "Trúng vài câu. Mấy câu kia chắc nghe mà ngáp.",
    "Trúng gần hết. Nghe kể hoài nên thuộc luôn.",
    "Trúng hết. Đứa kia mê gì, mình cũng rành luôn."
  ],
  idea: "Người gom tem, người gom vỏ ốc. Ai chịu hỏi thì gom được chuyện. Hỏi thử đứa bạn: \"Khúc nào hay nhất?\"",
  book: "You're Not Listening", // the same book as "Ba mẹ", with another idea: intended
  shelf: "youre-not-listening", // its page in /choi/doc-sach/
  author: "Kate Murphy"
};
