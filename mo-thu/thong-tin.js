// Thư mời mở thử của Yên (/mo-thu/).
//
// CHỦ QUÁN SỬA Ở ĐÂY. Ngày mở thử, ngày khai trương và ghim bản đồ nằm trong index.html
// (đổi mấy thứ đó thì nhờ người làm web, vì có bài test giữ cho khỏi sai).
//
//   gio   giờ mở cửa trong tuần mở thử. Để trống "" thì thư mời ghi "Yên báo sau".
//         Ví dụ: "7:00 đến 21:00"
//
//   anh   ảnh thật của quán, dán thêm vô tờ bill, sau tấm hình mô hình giấy.
//         Bỏ tệp ảnh vô thư mục /mo-thu/anh/ rồi thêm một dòng cho mỗi tấm:
//           { tep: "san-buoi-sang.jpg", chu: "Sân Yên buổi sáng" }
//         tep  tên tệp trong /mo-thu/anh/ (ảnh ngang hay dọc đều được, nên dưới 300 KB)
//         chu  một câu chú thích ngắn, cũng là lời tả cho người dùng trình đọc màn hình
window.YEN_MO_THU = {
  gio: "",
  anh: []
};
