// Con số: approved wording, docs/teen-corner/tin-hay-xao-rounds.md. Change it there first.
export default {
  id: "con-so",
  name: "Con số",
  rounds: [
    { id: "CS1", from: "Quán cóc", face: "toad", claim: "Trà đào bán gấp đôi trà chanh!", real: false,
      hidden: "Kéo cột xuống tới số 0. Trà chanh 98 ly, trà đào 100 ly. Hai cột gần bằng nhau.", line: "Hơn đúng hai ly. Cột bắt đầu từ số 96.", trick: "Cắt chân cột" },
    { id: "CS2", from: "Ốc sên", face: "snail", claim: "Hôm nay ốc sên đi xa gấp đôi hôm qua!", real: true,
      hidden: "Hôm qua một gang tay. Hôm nay hai gang.", line: "Gấp đôi thiệt. Từ một gang lên hai gang." },
    { id: "CS3", from: "Quán cóc", face: "toad", claim: "Cả xóm mê quán cóc! 9 trên 10 khách khen.", real: false,
      hidden: "Mười khách được hỏi. Chín khách là bà con của cóc.", line: "Hỏi người nhà thì ai mà chê.", trick: "Hỏi toàn người quen" },
    { id: "CS4", from: "Vịt", face: "duck", claim: "Năm nay điểm lên đều!", real: false,
      hidden: "Mở ba tháng đầu bị gấp lại: 9, 8, 4. Rồi mới tới 5, 6, 7.", line: "Lên đều, sau khi rớt từ 9 xuống 4.", trick: "Giấu khúc đầu" },
    { id: "CS5", from: "Chó nhà bên", face: "dog", claim: "Mèo ngủ hơn nửa ngày.", real: true,
      hidden: "Lịch của mèo: ngủ 14 tiếng, nằm 5 tiếng, nhìn cửa sổ 3 tiếng, ăn 2 tiếng. Đủ 24.", line: "14 trên 24. Còn 5 tiếng nằm chơi nữa." },
    { id: "CS6", from: "Tiệm kẹo", face: "rabbit", claim: "Kẹo rẻ hơn hôm qua! 10.000 đồng được 3 viên.", real: true,
      hidden: "Bảng giá hôm qua: 10.000 đồng, 2 viên.", line: "Rẻ hơn thiệt. Tính lại rồi." },
  ],
  idea: "Biểu đồ cũng đang nói một ý. Coi nó bắt đầu từ số mấy, và bỏ bớt cái gì.",
  book: "How Charts Lie",
  shelf: "how-charts-lie", // its page in /choi/doc-sach/
  author: "Alberto Cairo"
};
