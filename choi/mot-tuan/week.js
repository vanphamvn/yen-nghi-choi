// Every scene of the week. Amounts are in thousands of đồng. Text: docs/teen-corner/mot-tuan-200k.md (approved by the owner on 23.12.2026).
// Each option: [what you do, what it costs, what happens]. Neither option is ever "the right one".
export const START = 200;
export const DAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
export const SCENES = [
  { id: "sang", day: 0, ask: "Sáng trễ học. Bụng réo.", options: [["Bánh mì thịt", 20, "Rớt mất miếng chả. Tiếc cả buổi."], ["Gói xôi", 10, "No tới trưa. Buồn ngủ tới chiều."]] },
  { id: "viet", day: 0, ask: "Đang chép bài thì viết hết mực.", options: [["Viết hình con vịt", 15, "Bấm vô nó kêu cạp. Cả lớp quay lại."], ["Viết thường", 5, "Viết được. Hết chuyện."]] },
  { id: "mua", day: 1, ask: "Trời mưa. Quên áo mưa.", options: [["Mua áo mưa", 10, "Mặc vô thì trời nắng."], ["Chạy thiệt lẹ", 0, "Ướt y chang, mà mệt hơn."]] },
  { id: "nuoc", day: 1, ask: "Cóc rủ đi uống nước.", options: [["Trà sữa đầy trân châu", 35, "Còn mười hột dưới đáy, hút hoài không lên."], ["Trà đá", 5, "Cóc cũng trà đá. Hai đứa ngồi tới chiều."]] },
  { id: "gau", day: 2, ask: "Máy gắp thú. Con gấu nhìn bạn.", options: [["Gắp tới khi được", 40, "Được rồi! Con gấu thiếu một mắt."], ["Gắp một lần", 10, "Trật. Con gấu vẫn nhìn."]] },
  { id: "tron", day: 2, ask: "Căn tin có bánh tráng trộn.", options: [["Mua một bịch", 15, "Cay quá. Uống hết nước của đứa bên cạnh."], ["Đứng ngửi", 0, "Đứa bạn thấy tội, cho một miếng."]] },
  { id: "xe", day: 3, ask: "Xe đạp xẹp bánh trước.", options: [["Vá liền", 20, "Vá xong bánh trước. Tới bánh sau xẹp."], ["Dắt bộ về", 0, "Rùa đi ngang, chào rồi vượt luôn."]] },
  { id: "dep", day: 3, ask: "Dép đứt quai giữa đường.", options: [["Mua đôi mới", 40, "Đôi mới kêu chíp chíp. Hết trốn được ai."], ["Cột dây thun", 5, "Đi được. Đừng chạy."]] },
  { id: "qua", day: 4, ask: "Sinh nhật Vịt.", options: [["Hùn quà với nhóm", 30, "Cả nhóm tặng cái phao. Vịt biết bơi mà."], ["Tự làm thiệp", 5, "Vẽ Vịt mà ra Gà. Vịt vẫn treo lên tường."]] },
  { id: "ca", day: 4, ask: "Xe cá viên đứng ngay cổng trường.", options: [["Ba xiên", 25, "Chó nhà bên đi theo bạn về tận nhà."], ["Một xiên", 10, "Ăn xong đứng nhìn xiên của đứa khác."]] },
  { id: "phim", day: 5, ask: "Cả nhóm rủ đi coi phim.", options: [["Đi coi phim", 60, "Phim hay. Vịt kể trước đoạn kết."], ["Qua nhà Gà coi ké", 10, "Bạn góp bịch bắp. Gà ăn hết."]] },
  { id: "bong", day: 5, ask: "Trái bóng bay lên mái nhà Gà.", options: [["Mua trái mới", 45, "Đá một cái, nó lên mái nằm chung."], ["Ngồi chờ gió", 0, "Tới chiều nó tự lăn xuống. Kèm một cái trứng."]] },
  { id: "vong", day: 6, ask: "Hội chợ xóm có trò ném vòng.", options: [["Ném sáu lượt", 30, "Trúng cái ca nhựa. Nhà có sáu cái rồi."], ["Ném một lượt", 5, "Vòng bay trúng đầu Cóc."]] },
  { id: "meo", day: 6, ask: "Mèo đói ngồi trước cửa.", options: [["Mua hộp cá", 15, "Ăn xong nó đi. Không quay đầu lại."], ["Chia nó miếng chả", 0, "Nó ăn, rồi dẫn thêm ba con nữa tới."]] }
];
export const IDEA = "Trả tiền càng dễ thì càng ít để ý là mình đang trả. Muốn biết tiền đi đâu, lâu lâu mở ví ra đếm.";
export const BOOK = "Dollars and Sense";
export const AUTHOR = "Dan Ariely và Jeff Kreisler";
