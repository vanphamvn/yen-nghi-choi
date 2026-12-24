// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "gian-nhau-roi",
  title: "Giận nhau rồi",
  // The two players may have just quarrelled: no line asks what it was about, who began it, or whether it is forgiven.
  questions: [
    ["Giận nhau mà tới phiên trực nhật chung.", "Chia đôi lớp mà quét", "Quét chung, khỏi nói"],
    ["Đang giận mà có chuyện hay muốn kể.", "Kể luôn, lát giận tiếp", "Nhịn tới mai"],
    ["Đang giận thì làm gì cho hạ hỏa?", "Ra ngoài đi một vòng", "Ngủ một giấc"],
    ["Hai đứa bạn giận nhau, nhờ mình nhắn.", "Nhắn giùm, bớt gắt chút", "\"Hai đứa tự nói đi!\""],
    ["Mình giỡn lố, đứa bạn hết cười.", "Xin lỗi liền tại chỗ", "Chờ nó nguội rồi xin lỗi"],
    ["Muốn làm hòa mà ngại nói xin lỗi.", "Dúi cho cục kẹo", "Giả bộ mượn cây viết"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Tại câu hỏi khó, không tại ai hết.",
    "Trúng vài câu. Mấy câu trật cứ đổ thừa cây chổi.",
    "Trúng gần hết. Biết luôn lúc nào nên đưa kẹo.",
    "Trúng hết. Có giận cũng khỏi nhờ ai nhắn giùm."
  ],
  idea: "Nhắn một câu giỡn, mình nghe ra giọng cười, bên kia chỉ thấy chữ. Câu nào khó nói thì gọi, hoặc gặp mà nói.",
  book: "Mindwise", // the same book as "Bạn bè", with another idea: intended
  shelf: "mindwise", // its page in /choi/doc-sach/
  author: "Nicholas Epley"
};
