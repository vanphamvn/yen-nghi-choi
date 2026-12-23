// SAMPLE DATA FOR TESTS ONLY. Not the café's menu: every name, price and description here is made up.
// The browser tests answer /thuc-don/drinks.js with this file. Never copy it into thuc-don/drinks.js.
export const DRINKS = [
  { group: "Nhóm mẫu A", name: "MẪU món thường", price: 11000, sold: true, caffeine: true, about: "Câu tả mẫu, một dòng ngắn.", photo: "" },
  { group: "Nhóm mẫu A", name: "MẪU không caffeine", price: 22000, sold: true, caffeine: false, about: "Câu tả mẫu cho món không caffeine.", photo: "" },
  { group: "Nhóm mẫu A", name: "MẪU chưa biết caffeine", price: 33000, sold: true, caffeine: null, about: "", photo: "" },
  { group: "Nhóm mẫu A", name: "ẨN chưa có giá", price: null, sold: true, caffeine: false, about: "", photo: "" },
  { group: "Nhóm mẫu A", name: "ẨN đã nghỉ bán", price: 44000, sold: false, caffeine: false, about: "", photo: "" },
  { group: "Nhóm mẫu B", name: "MẪU có hình", price: 25000, sold: true, caffeine: false, about: "Hình mẫu là cổng quán, không phải hình món nước.", photo: "mau.webp" },
  { group: "Nhóm mẫu B", name: "MẪU hình bị lỗi", price: 26000, sold: true, caffeine: null, about: "Tấm hình không tải được thì chỗ đó tự gọn lại.", photo: "khong-co.webp" },
  { group: "Nhóm mẫu B", name: "ẨN chưa xác nhận còn bán", price: 27000, sold: null, caffeine: null, about: "", photo: "" },
  { group: "Nhóm toàn món ẩn", name: "ẨN món duy nhất", price: null, sold: null, caffeine: null, about: "", photo: "" },
  { group: "Nhóm mẫu C tên hơi dài", name: "MẪU một cái tên thiệt là dài để coi nó xuống hàng ra sao trên điện thoại nhỏ", price: 1250000, sold: true, caffeine: false, about: "Câu tả mẫu cũng dài, để coi chữ có bị cắt hay đụng vô giá tiền ở mép phải hay không.", photo: "" },
  { group: "Nhóm mẫu C tên hơi dài", name: "MẪUmộtchữdínhliềnkhôngcókhoảngtrắngnàohếttrơnluônđó", price: 38000, sold: true, caffeine: true, about: "", photo: "" },
  { group: "Nhóm mẫu C tên hơi dài", name: "MẪU <b>dấu lạ</b> & ký tự", price: 39000, sold: true, caffeine: null, about: "Chữ phải hiện nguyên như đã ghi.", photo: "" },
  { group: "Nhóm mẫu D", name: "MẪU món thứ nhất", price: 15000, sold: true, caffeine: null, about: "", photo: "" },
  { group: "Nhóm mẫu D", name: "MẪU món thứ hai", price: 16000, sold: true, caffeine: null, about: "", photo: "" },
  { group: "Nhóm mẫu D", name: "MẪU món thứ ba", price: 17000, sold: true, caffeine: null, about: "", photo: "" },
];
