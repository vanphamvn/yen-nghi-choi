// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "anh-chi-em",
  title: "Anh chị em",
  // The other player may be older or younger, a cousin or a friend. "Nó" or "đứa kia" would make them the younger one, so no line says it.
  guessAlone: "Còn anh chị em, ruột hay họ, thì chọn gì? Đoán thử.",
  guessedAlone: "Đoán anh chị em chọn: ",
  questions: [
    ["Chia bánh: một đứa cắt, một đứa lựa.", "Cắt, canh cho thiệt đều", "Lựa, lấy miếng bự hơn"],
    ["Kiếm áo cả buổi, ra là có người mặc.", "Đòi lại liền", "Thôi, mượn lại món khác"],
    ["Một cái remote, hai người hai ý.", "Oẳn tù tì", "Cầm remote đi tắm luôn"],
    ["Đang nằm thì bị sai đi mua nước mắm.", "\"Sao lại là con?\"", "Đi, xin thêm cây kem"],
    ["Đang cãi nhau, câu nào linh hơn?", "\"Ở đây ai lớn hơn?\"", "\"Méc à nha!\""],
    ["Được lựa: làm đứa lớn hay đứa nhỏ?", "Đứa lớn, tha hồ sai vặt", "Đứa nhỏ, hay được nhường"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Thôi, miếng bánh đó chia lại đi.",
    "Trúng vài câu. Mấy câu trật thì oẳn tù tì.",
    "Trúng gần hết. Chắc tại giành đồ với nhau hoài.",
    "Trúng hết. Giờ giấu bánh ở đâu cũng bị kiếm ra."
  ],
  idea: "Quen lâu cỡ nào cũng có lúc đoán trật. Khỏi đoán người kia thích miếng nào, hỏi trước rồi hãy cắt.",
  book: "Mindwise", // the same book as "Bạn bè", with another idea: intended
  shelf: "mindwise", // its page in /choi/doc-sach/
  author: "Nicholas Epley"
};
