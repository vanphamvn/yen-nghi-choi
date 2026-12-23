// Wording approved by the owner on 23.12.2026. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "ba-me",
  title: "Ba mẹ",
  // A parent can hold the phone too, so these lines never call the other player a friend.
  ask: "Câu này nghĩa là sao?",
  guess: "Đoán coi người kia hiểu sao?",
  guessAlone: "Còn ba hay mẹ thì hiểu sao? Đoán thử.",
  guessedAlone: "Đoán ba hay mẹ chọn: ",
  questions: [
    ["\"Lát con làm.\" Lát là khi nào?", "Trong 10 phút", "Trước khi ngủ"],
    ["\"Con về trễ chút.\" Chút là bao lâu?", "15 phút", "Cả tiếng"],
    ["\"Phòng con dọn rồi.\" Rồi là sao?", "Sạch bóng", "Có lối đi"],
    ["\"Ăn gì cũng được.\" Thiệt không?", "Thiệt, gì cũng ăn", "Không, đoán đi"],
    ["Tin nhắn trả lời chỉ có: \"Ok.\"", "Ok thôi mà", "Giận rồi đó"],
    ["\"Con đi với bạn.\" Kể vậy đủ chưa?", "Đủ rồi", "Thiếu, bạn nào?"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Nói một câu mà nghe ra hai chuyện.",
    "Trúng vài câu. Mấy câu trật chắc nghe quen lắm.",
    "Trúng gần hết. Nói nửa câu là hiểu rồi.",
    "Trúng hết. Khỏi nói cũng hiểu, mà thôi, cứ nói."
  ],
  idea: "Càng thân, mình càng dễ tưởng người kia hiểu ý. Nên \"lát nữa\" thì nói luôn là mấy giờ.",
  book: "You're Not Listening",
  shelf: "youre-not-listening", // its page in /choi/doc-sach/
  author: "Kate Murphy"
};
