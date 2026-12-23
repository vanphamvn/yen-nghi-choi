// Chiêu trò: approved wording, docs/teen-corner/tin-hay-xao-rounds.md. Change it there first.
export default {
  id: "chieu-tro",
  name: "Chiêu trò",
  rounds: [
    { id: "CT1", from: "Báo Làng", face: "hen", claim: "SỐC! Mèo vừa làm chuyện chưa ai từng thấy!!!", real: false,
      hidden: "Mèo đang uống nước.", line: "Ngày nào cũng thấy.", trick: "Giật tít" },
    { id: "CT2", from: "Chó nhà bên", face: "dog", claim: "KHẨN! Xe kem tới đầu xóm rồi!", real: true,
      hidden: "Xe kem đang đậu đầu xóm. Hàng dài tới cây bàng.", line: "La lớn mà thiệt. Chạy đi." },
    { id: "CT3", from: "Vịt", face: "duck", claim: "Không mua nón của vịt là ghét vịt!", real: false,
      hidden: "Cả bọn không ai đội nón, đang ăn sinh nhật vịt.", line: "Đầu trần vẫn thương vịt.", trick: "Bắt chọn một trong hai" },
    { id: "CT4", from: "Quán cóc", face: "toad", claim: "Quán cóc hết đá tới 3 giờ chiều.", real: true,
      hidden: "Thùng đá trống. Giấy hẹn xe đá: 3 giờ.", line: "Tin nhạt vậy mà thiệt." },
    { id: "CT5", from: "Vịt", face: "duck", claim: "Vịt bơi nhanh hơn gà!", real: true,
      hidden: "Vịt tới đích. Gà còn đứng trên bờ, ôm cái phao.", line: "Khoe, mà khoe đúng." },
    { id: "CT6", from: "Gà", face: "hen", claim: "Mất dép hả? Tại cóc chứ ai!", real: false,
      hidden: "Dép nằm dưới gầm ghế của người đăng.", line: "Cóc đâu có mang dép.", trick: "Đổ thừa" },
  ],
  idea: "Biết trước chiêu thì dễ nhận ra hơn. Mà lâu không gặp lại cũng dễ quên.",
  book: "Foolproof",
  shelf: "foolproof", // its page in /choi/doc-sach/
  author: "Sander van der Linden"
};
