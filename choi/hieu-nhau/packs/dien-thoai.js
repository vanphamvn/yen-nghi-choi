// Wording approved by the owner on 23.12.2026. Source of truth: docs/teen-corner/hieu-nhau-packs.md
export default {
  id: "dien-thoai",
  title: "Điện thoại",
  questions: [
    ["Còn 5% pin, chưa về tới nhà.", "Xài tới khi sập", "Tắt máy để dành"],
    ["Đứa bạn gửi tin nhắn thoại 3 phút.", "Nghe hết", "Nhắn lại: \"Tóm tắt đi\""],
    ["Nhóm chat có 99+ tin chưa đọc.", "Kéo lên đọc hết", "Hỏi: \"Có gì vậy?\""],
    ["Đứa bạn \"đã xem\" mà không trả lời.", "Gửi thêm dấu \"?\"", "Im luôn, coi ai lì hơn"],
    ["Đi nửa đường mới biết quên điện thoại.", "Quay về lấy", "Kệ, đi luôn"],
    ["Lỡ gửi nhầm tin vào nhóm lớp.", "Thu hồi liền", "Làm như cố ý"]
  ],
  // 0–1, 2–3, 4–5, 6 matches
  endings: [
    "Sóng yếu quá. Đổi vai thử coi ai bắt sóng hơn.",
    "Được hai vạch sóng. Vẫn gọi được.",
    "Sóng mạnh đó. Có coi lén màn hình không vậy?",
    "Đầy vạch sóng. Khỏi nhắn cũng biết bên kia nói gì."
  ],
  idea: "Lướt hoài không dứt, một phần vì bảng tin không có chỗ hết. Không có gì báo là tới lúc ngừng.",
  book: "Irresistible",
  shelf: "irresistible", // its page in /choi/doc-sach/
  author: "Adam Alter"
};
