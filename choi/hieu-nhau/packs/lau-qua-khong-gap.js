// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "lau-qua-khong-gap",
  title: "Lâu quá không gặp",
  questions: [
    ["Bạn cũ tự nhiên nhắn: \"Ê, khỏe không?\"", "Nhắn lại một tràng", "\"Khỏe. Mà ai đây?\""],
    ["Nhớ ra cả tháng chưa nhắn cho đứa bạn.", "Nhắn liền", "Chờ có cớ rồi nhắn"],
    ["Muốn nhắn mà không biết mở đầu sao.", "Gửi hình con mèo", "\"Ê.\""],
    ["Gặp bạn hồi lớp Một, quên mất tên.", "Hỏi lại luôn", "Cười cho qua"],
    ["Bạn mới vô lớp, ngồi ăn một mình.", "Qua ngồi chung", "Rủ lại bàn mình"],
    ["Cả nhóm cười, mình không hiểu gì.", "\"Gì vậy, gì vậy?\"", "Cười theo cái đã"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Chắc lâu quá chưa ngồi nói chuyện.",
    "Trúng vài câu. Ngồi thêm chút nữa là nhớ ra.",
    "Trúng gần hết. Xa mấy bữa cũng chưa quên.",
    "Trúng hết. Vậy mà cứ than \"lâu quá không gặp\"."
  ],
  idea: "Nhắn hỏi thăm một câu, người nhận thường vui hơn mình tưởng. Nhất là khi họ không ngờ tới.",
  book: "Mindwise", // the same book as "Bạn bè", with another idea: intended
  shelf: "mindwise", // its page in /choi/doc-sach/
  author: "Nicholas Epley"
};
