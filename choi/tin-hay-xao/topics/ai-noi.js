// Ai nói?: approved wording, docs/teen-corner/tin-hay-xao-rounds.md. Change it there first.
export default {
  id: "ai-noi",
  name: "Ai nói?",
  rounds: [
    { id: "AN1", from: "Bảng tin xóm", face: "dog", claim: "Mai quán cóc nghỉ một bữa.", real: true,
      hidden: "Tờ giấy dán ngay cửa quán, cóc tự viết: \"Đi đám cưới.\"", line: "Hỏi đúng chủ quán rồi còn gì." },
    { id: "AN2", from: "Thỏ", face: "rabbit", claim: "Chuyên gia nói: sáng nào cũng nên mua kem.", real: false,
      hidden: "Kéo hình rộng ra. Chuyên gia đang đứng sau xe kem của mình.", line: "Chuyên gia bán kem.", trick: "Người nói có lợi" },
    { id: "AN3", from: "Báo Làng", face: "hen", claim: "Mèo thú nhận: Tôi ghét cá.", real: false,
      hidden: "Mở hết câu: \"Tôi ghét cá nguội. Cá nóng thì cho hai dĩa.\"", line: "Thiếu có một chữ.", trick: "Cắt câu nói" },
    { id: "AN4", from: "Bảng tin xóm", face: "dog", claim: "Cầu gỗ đang sửa, phải đi vòng.", real: true,
      hidden: "Ba chỗ cùng nói: bảng của thợ sửa cầu, hình ốc sên chụp tại chỗ, giấy báo của trường.", line: "Ba chỗ, ba người tự thấy." },
    { id: "AN5", from: "Gà", face: "hen", claim: "Cả trăm người nói hồ sắp cạn!", real: false,
      hidden: "Trăm tin đều chuyển tiếp từ một con vịt. Vịt vừa xả cái thau tắm.", line: "Trăm người gửi, một con vịt nói.", trick: "Một nguồn, trăm lần chia sẻ" },
    { id: "AN6", from: "Rùa", face: "turtle", claim: "Thư viện xóm cho mượn cả cái thang.", real: true,
      hidden: "Bảng của thư viện: sách, dù, thang. Thang đang có người mượn.", line: "Nghe lạ mà thiệt." },
  ],
  idea: "Đừng ngồi soi hoài một trang. Ra ngoài coi chỗ khác nói gì về nó.",
  book: "Verified",
  shelf: "verified", // its page in /choi/doc-sach/
  author: "Mike Caulfield và Sam Wineburg"
};
