// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "dung-ke-ai-nha",
  title: "Đừng kể ai nha",
  questions: [
    ["Đứa bạn dặn: \"Đừng kể ai nha.\"", "Im thiệt", "Kể đúng một đứa"],
    ["Tiệc bất ngờ mà đứa bạn nghi, hỏi tới.", "\"Tiệc gì đâu!\"", "\"Kìa, con mèo!\""],
    ["Đứa bạn kể bí mật mình biết từ trước.", "\"Ủa, thiệt hả?\"", "\"Biết lâu rồi.\""],
    ["Lỡ miệng kể mất chuyện của đứa bạn.", "Khai liền", "Mời ly nước rồi khai"],
    ["Cho đứa bạn coi hình, nó lướt tiếp.", "Giựt máy lại", "Kệ, coi đi"],
    ["Có bí mật muốn kể cho một đứa.", "Gặp mới kể", "Nhắn rồi thu hồi"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Bí mật vẫn còn nguyên.",
    "Trúng vài câu. Mấy câu trật thì khỏi khai.",
    "Trúng gần hết. Còn giữ được một, hai chuyện.",
    "Trúng hết. Vậy là hết bí mật với nhau rồi."
  ],
  ideaAlways: true, // the idea also shows after too many skips, because of its last sentence
  // Safety: the last sentence, about danger, must stay whole and visible. A test guards it.
  idea: "Muốn kể lại chuyện của bạn mình thì hỏi trước. Riêng chuyện nguy hiểm thì kể người lớn liền, khỏi hỏi.",
  book: "Behind Their Screens",
  shelf: "behind-their-screens", // its page in /choi/doc-sach/
  author: "Emily Weinstein và Carrie James"
};
