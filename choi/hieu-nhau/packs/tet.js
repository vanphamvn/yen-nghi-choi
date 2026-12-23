// Wording approved by the owner on 23.12.2026. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "tet",
  title: "Tết",
  until: "2027-02-20", // the last day it is shown (Rằm tháng Giêng). For the next Tết, change only this date.
  // The other player may be a cousin or a parent, so these lines never call them a friend.
  guessAlone: "Còn một người trong nhà thì chọn gì? Đoán thử.",
  guessedAlone: "Đoán người nhà chọn: ",
  questions: [
    ["Đang mặc đồ ngủ thì khách tới.", "Trốn vô phòng", "Ra chào luôn"],
    ["Năm nào cũng bị hỏi: \"Lớp mấy rồi?\"", "Trả lời lần thứ mười", "Đố lại: \"Đoán coi?\""],
    ["Khay mứt chỉ còn lại mứt gừng.", "Ăn luôn, có sao đâu", "Đậy nắp lại"],
    ["Đứa em họ đòi mượn điện thoại.", "Cho mượn 5 phút", "\"Hết pin rồi em ơi\""],
    ["Hát karaoke, micro tới tay mình.", "Hát liền hai bài", "Đưa qua người kế bên"],
    ["Bánh tét ăn tới ngày thứ năm.", "Chiên lên ăn tiếp", "Xin tô mì gói"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Còn mấy ngày Tết để hỏi cho ra.",
    "Trúng vài câu. Vừa cắn hột dưa vừa cãi tiếp.",
    "Trúng gần hết. Chắc ăn Tết chung mấy năm rồi.",
    "Trúng hết. Năm sau khỏi hỏi thăm luôn."
  ],
  idea: "Tết nhà mình chắc cũng có vài chuyện chẳng giống ai, làm hoài nên không để ý. Hỏi người nhà thử coi là chuyện gì.",
  book: "The Ritual Effect",
  shelf: "the-ritual-effect", // its page in /choi/doc-sach/
  author: "Michael Norton"
};
