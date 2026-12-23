// Wording NOT yet approved by the owner (built 23.12.2026). Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "than-tho",
  title: "Than thở",
  questions: [
    ["Đứa bạn than: \"Nay xui dễ sợ.\"", "\"Kể nghe coi!\"", "\"Tao còn xui hơn!\""],
    ["Cả tuần đứa bạn than đúng một chuyện.", "Nghe tiếp", "\"Rồi giờ tính sao?\""],
    ["Mình đang bực, đứa bạn kể chuyện cười.", "Cười luôn", "\"Khoan, để bực xong đã\""],
    ["Mình than xong thì muốn nghe câu gì?", "\"Ừ, mệt thiệt.\"", "\"Hay là làm vầy đi.\""],
    ["Mình đang kể, đứa bạn ngó điện thoại.", "Ngưng, coi có hay không", "Kể to hơn"],
    ["Có chuyện muốn than. Than ở đâu?", "Nhóm chat, ai cũng nghe", "Nhắn riêng một đứa"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Trật gần hết. Được cái giờ có chuyện để than.",
    "Trúng vài câu. Ngồi than thêm vài bữa là rành.",
    "Trúng gần hết. Mới thở dài là đoán ra rồi.",
    "Trúng hết. Vậy mà vẫn chịu nghe kể lại từ đầu."
  ],
  idea: "Có khi bạn mình chỉ muốn kể thôi. Chưa biết bạn muốn gì thì hỏi thêm một câu.",
  book: "You're Not Listening",
  shelf: "youre-not-listening", // its page in /choi/doc-sach/
  author: "Kate Murphy"
};
