// Released by the owner on 24.12.2026, before any test with teenagers. Source of truth: docs/teen-corner/hieu-nhau-packs.md
// Only the quoted rule may say "con trai" or "con gái". An option, an ending or the idea never does: nobody picks an answer about being one.
export default {
  id: "ai-noi-vay",
  title: "Ai nói vậy?",
  questions: [
    ["\"Con trai đâu có khóc.\" Cả rạp sụt sùi.", "Chuyền khăn giấy", "Đổ thừa máy lạnh"],
    ["\"Con gái đâu có sửa xe.\" Xe sút sên rồi.", "Gắn lại, lem tay thì rửa", "Rủ đứa bạn sửa chung"],
    ["\"Con trai may vá gì.\" Áo rớt cái nút.", "May đại, xéo cũng được", "Kẹp đỡ cây kim băng"],
    ["\"Con gái đừng huýt sáo.\" Cún chạy tới.", "Huýt thêm, coi nó nhảy", "Ngưng, gãi bụng nó"],
    ["\"Con trai ai chơi nhà chòi.\" Đứa nhỏ rủ.", "Làm khách, đòi thêm ớt", "Làm chủ quán, tính mắc"],
    ["\"Con gái đá banh gì.\" Banh lăn tới chân.", "Đá trả, trật thì thôi", "Lượm lên, trả tận tay"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. May là đâu có luật nào cấm.",
    "Trúng vài câu. Ai nói phải trúng hết mới vui?",
    "Trúng gần hết. Đố ai dám nói là hên.",
    "Trúng hết. Vậy ai nói người ta khó hiểu?"
  ],
  idea: "Câu gì nghe hoài cũng dễ thấy đúng hơn. Thấy hợp thì cứ theo. Chưa chắc thì hỏi thử: ai nói vậy?",
  book: "Foolproof",
  shelf: "foolproof", // its page in /choi/doc-sach/
  author: "Sander van der Linden"
};
