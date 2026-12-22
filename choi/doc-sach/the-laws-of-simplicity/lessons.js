// Original practice scenarios. Page references follow the 2006 MIT Press edition.
export const lessons = [
  ["Mở đầu", "Simplicity = Sanity", "i", "Chọn việc chính",
    "Một người mở trang sự kiện ngay trước khi ra khỏi nhà. Họ cần biết buổi gặp ở đâu và bắt đầu lúc nào.",
    "Màn đầu nên cho thấy gì?", [
      ["Giờ, địa điểm và bản đồ", "Đi được ngay", "Họ có thể quyết định đi ngay."],
      ["Lịch sử của sự kiện", "Đọc thêm", "Câu chuyện có thể xem sau. Người đang vội cần thêm một nhịp để tìm lịch."],
      ["Mục lục mọi nội dung", "Tìm tiếp", "Mục lục giúp khám phá, nhưng người xem vẫn phải tìm thông tin quyết định."]
    ], "Chốt việc người xem cần làm trước khi sắp bố cục."],
  ["Luật 1", "Reduce", "1", "Bớt đúng chỗ",
    "Máy đọc sách hiện tám nút khi đang đọc. Người dùng hay lật trang, tra từ và chỉnh cỡ chữ.",
    "Đưa bớt nút nào khỏi hàng chính?", [
      ["Bỏ luôn việc tra từ", "Mất tra từ", "Màn hình thoáng hơn, nhưng ai gặp từ lạ mất công cụ ngay lúc đọc."],
      ["Giữ nút lật trang, gom tùy chọn", "Giữ việc chính", "Lật trang hiện ngay. Tra từ có thể xuất hiện khi chọn chữ và cỡ chữ có thể nằm trong tùy chọn."],
      ["Giữ cả tám nút", "Tám nút ngang nhau", "Từng nút đều dễ thấy. Trên màn nhỏ, các nút cạnh tranh với chữ."]
    ], "Rút gọn và đưa chức năng phụ về đúng lúc cần."],
  ["Luật 2", "Organize", "11", "Gom theo cách tìm",
    "Thư viện số có sách in, sách nói, in ấn, mượn, trả, gia hạn và hỏi thủ thư.",
    "Sắp mục theo cách nào?", [
      ["Tìm tài liệu · Mượn và trả · Hỗ trợ", "Nhóm theo việc", "Gia hạn nằm tự nhiên trong nhóm mượn và trả. Người đọc tìm theo việc đang làm."],
      ["Xếp mọi mục theo chữ cái", "Danh sách rời", "Hữu ích khi biết tên chính xác. Người mới phải xem cả danh sách."],
      ["Gom theo phòng ban", "Nhóm nội bộ", "Tiện quản lý nội bộ. Người đọc phải biết phòng ban nào làm việc gì."]
    ], "Thử đặt một mục mới. Nếu khó chọn nhóm, xem lại tên nhóm."],
  ["Luật 3", "Time", "23", "Bớt thời gian chờ",
    "Bản hướng dẫn có bốn nhịp. Dòng ngắn và đoạn cần đọc kỹ đều xuất hiện lâu như nhau.",
    "Điều chỉnh gì trước?", [
      ["Thêm hoạt ảnh lúc chờ", "Chờ có hình", "Chờ có thể dễ chịu hơn, trong khi thời gian đến thông tin giữ nguyên."],
      ["Tăng tốc đồng loạt", "Đọc chưa kịp", "Đoạn dài có thể biến mất trước khi đọc xong."],
      ["Rút nhịp ngắn, giữ thời gian đọc", "Chờ vừa đủ", "Bớt thời gian ở chỗ thừa và giữ nhịp cho phần cần suy nghĩ."]
    ], "Đo riêng số giây đến thông tin và khả năng đọc đúng."],
  ["Luật 4", "Learn", "33", "Dạy ngay lúc cần",
    "Người mới dùng ứng dụng ghi âm cần cắt hai giây im ở đầu đoạn.",
    "Đưa hướng dẫn vào đâu?", [
      ["Hiện toàn bộ hướng dẫn lúc mở", "Học trước", "Đầy đủ, nhưng người dùng phải nhớ trước khi có việc thật để thử."],
      ["Chỉ thao tác khi họ mở công cụ cắt", "Thử tại chỗ", "Họ thấy cách kéo mép, thử ngay và nghe được kết quả."],
      ["Chỉ đổi biểu tượng nút", "Tự đoán", "Biểu tượng quen giúp nhận ra công cụ. Cách kéo vẫn cần một dấu hiệu."]
    ], "Quan sát xem người mới tự làm lần thứ hai được chưa."],
  ["Luật 5", "Differences", "45", "Tạo tương phản",
    "Triển lãm số có ảnh toàn màn và chữ lớn ở mọi màn. Khách khó nhận ra tác phẩm chính.",
    "Đổi bố cục ra sao?", [
      ["Đặt tác phẩm chính cạnh màn đọc nhẹ hơn", "Có điểm nhấn", "Thay đổi nhịp giúp tác phẩm chính có chỗ gây ấn tượng."],
      ["Phóng to tất cả tác phẩm", "Cùng nổi", "Mỗi ảnh nổi bật khi đứng riêng. Xem liên tiếp thì chúng tranh sự chú ý."],
      ["Làm mọi màn nhẹ như nhau", "Cùng nhẹ", "Bố cục đồng nhất. Tác phẩm giàu chi tiết khó nổi bật."]
    ], "Cho phần phức tạp xuất hiện ở nơi nó tạo đối chiếu có ích."],
  ["Luật 6", "Context", "53", "Xem cả những gì ở cạnh",
    "Khách đến đúng ghim của triển lãm, nhưng tòa nhà có ba cửa giống nhau.",
    "Điều gì nên đứng cạnh nút bản đồ?", [
      ["Chỉ để nút bản đồ", "Đến gần", "Ghim đưa họ đến gần. Đoạn cuối vẫn cần quyết định tại chỗ."],
      ["Ảnh cửa vào và một dòng nhận diện", "Tìm đúng cửa", "Khách có vật thật để so ngay. Ảnh cần đúng với lối vào hiện nay."],
      ["Địa chỉ dài hơn", "Thêm địa chỉ", "Có ích khi tra cứu. Chọn giữa ba cánh cửa vẫn khó."]
    ], "Thử dùng trang ngay tại nơi người xem sẽ dùng."],
  ["Luật 7", "Emotion", "63", "Thêm thứ có ý nghĩa",
    "Ứng dụng nhật ký vừa lưu xong một năm ghi chép. Màn kết có thể gợi lại điều gì?",
    "Bạn chọn chi tiết nào?", [
      ["Hiệu ứng rực ở mọi lần lưu", "Rực mỗi ngày", "Ban đầu có thể vui. Lặp mỗi ngày làm mất tính đặc biệt."],
      ["Chỉ hiện mã lần lưu", "Mã xác nhận", "Thông tin xác nhận có ích khi tra cứu. Nó ít gợi lại chuyện đã viết."],
      ["Một kỷ niệm họ đã đánh dấu", "Một kỷ niệm", "Chi tiết từ chính họ gợi lại lý do viết nhật ký. Cho phép bỏ qua nếu họ muốn."]
    ], "Hỏi người xem còn nhớ điều gì sau khi đóng màn hình."],
  ["Luật 8", "Trust", "73", "Nói trước kết quả",
    "Người dùng có thể xem lại bản nháp trước khi gửi cho toàn nhóm.",
    "Nút mở bước đó nên ghi gì?", [
      ["Xem lại trước khi gửi", "Biết bước sau", "Họ biết còn một cơ hội sửa. Màn sau nên ghi rõ người nhận."],
      ["Tiếp tục", "Đích mơ hồ", "Nhãn chưa cho biết họ sắp xem lại hay thực hiện gửi."],
      ["Xong", "Dễ hiểu nhầm", "Có thể bị hiểu là đã gửi dù vẫn còn bước xác nhận."]
    ], "Nêu đích đến và điều sẽ xảy ra ở thao tác có hậu quả."],
  ["Luật 9", "Failure", "83", "Giữ chỗ cần chi tiết",
    "Rút gọn mẫu đặt khung ảnh khiến khách nhầm kích thước phủ bì và kích thước lọt lòng.",
    "Sửa gì ở bản kế tiếp?", [
      ["Giữ mẫu ngắn rồi giải thích qua chat", "Thêm lượt hỏi", "Phần việc chuyển sang khách và đội hỗ trợ."],
      ["Khôi phục toàn bộ thông số lên đầu", "Dày trở lại", "Có thể đủ ý, nhưng nhiều chi tiết khác trở lại cùng lúc."],
      ["Giữ hai phép đo và hình chỉ chỗ đo", "Phân biệt hai số", "Lỗi đã chỉ ra hai khái niệm cần tách. Hình cho thấy đo ở đâu."]
    ], "Khôi phục đúng phần cần từ lỗi đã quan sát."],
  ["Luật 10", "The One", "89", "Bớt phần lặp, giữ phần có ích",
    "Trang đăng ký lớp có ba đoạn lặp ý, lịch, học phí và ví dụ bài tập thật.",
    "Giữ bản nào?", [
      ["Một câu giới thiệu, lịch, học phí và bài mẫu", "Đủ để chọn", "Bớt phần đọc lặp và giữ đủ dữ kiện để quyết định."],
      ["Giữ hết lời giới thiệu, giấu học phí", "Thiếu chi phí", "Câu chuyện vẫn đủ, nhưng điều kiện quan trọng khó tìm."],
      ["Chỉ giữ nút đăng ký", "Còn một nút", "Dễ thấy hành động, nhưng người xem thiếu dữ kiện để chọn."]
    ], "Nêu một thứ cần bỏ và một thứ đáng giữ trước khi chốt."],
  ["Chìa khóa 1", "Away", "90", "Chuyển phần nặng đi chỗ khác",
    "Một trang bản đồ cần hiện tuyến chính trên mạng yếu. Bộ ảnh chi tiết khá nặng.",
    "Xử lý phần nặng ở đâu?", [
      ["Tải mọi lớp rồi mới hiện tuyến", "Tải tất cả", "Thiết bị của khách chịu chi phí cho cả phần chưa dùng."],
      ["Chuẩn bị ảnh nhẹ, mở bản chi tiết khi cần", "Hiện tuyến trước", "Việc nặng nằm ở bước chuẩn bị. Tuyến chính hiện sớm."],
      ["Chuyển hết sang ứng dụng khác", "Rời trang", "Công việc dời đi, nhưng khách phải mở thêm một nơi."]
    ], "Kiểm tra phần thiết yếu khi mạng chậm."],
  ["Chìa khóa 2", "Open", "92", "Chia sẻ để người khác dùng lại",
    "Một nhóm cộng đồng muốn các thư viện đăng lại lịch chính xác.",
    "Chia sẻ bằng cách nào?", [
      ["Gửi mỗi nơi một ảnh lịch", "Nhiều bản", "Ảnh dễ gửi. Khi đổi lịch, có thể còn nhiều bản cũ."],
      ["Để lịch dạng chữ ở một link ổn định", "Một nguồn dùng lại", "Người khác có thể dẫn lại hoặc sao chép giờ từ cùng một nguồn."],
      ["Chỉ thông báo trong công cụ nội bộ", "Chỉ nội bộ", "Dễ quản lý, nhưng nơi muốn đăng lại phải hỏi."]
    ], "Mở phần cần chia sẻ và giữ dữ liệu riêng ở đúng nơi."],
  ["Chìa khóa 3", "Power", "95", "Dùng ít tài nguyên",
    "Một màn hình thông tin chạy suốt ngày ở hành lang. Khách vẫn phải đọc được từ xa.",
    "Thử giảm tài nguyên bằng cách nào?", [
      ["Đổi máy mạnh hơn để phát video", "Thêm công suất", "Có thể mượt hơn, nhưng mức tiêu thụ khó giảm nếu nhu cầu giữ nguyên."],
      ["Hạ độ sáng thấp nhất", "Khó đọc", "Có thể tiết kiệm điện. Nếu khách đọc không được, màn hình mất công dụng."],
      ["Dùng ảnh tĩnh và bật vào giờ có người", "Đủ dùng", "Bớt phần xử lý và giờ chạy. Kiểm tra lại từ vị trí người xem."]
    ], "Đo tài nguyên và khả năng hoàn thành việc chính cùng lúc."],
  ["Kết sách", "Life", "99", "Chọn điều đáng giữ",
    "Một dự án vừa kết thúc. Bạn chỉ muốn giữ một thứ để nhớ điều đáng quý nhất.",
    "Bạn sẽ giữ gì?", [
      ["Một câu nói", "Một câu nói", "Một câu có thể giữ lại lý do việc đó quan trọng với bạn."],
      ["Một tấm ảnh", "Một tấm ảnh", "Chọn ảnh vì kỷ niệm nó gợi. Nếu chia sẻ, lưu ý người xuất hiện."],
      ["Một vật nhỏ", "Một vật nhỏ", "Giá trị có thể nằm ở câu chuyện vật đó nhắc tới."]
    ], "Tự viết hoặc nói một câu về lý do bạn muốn giữ điều đó."]
];

export const capstone = [
  ["Màn đầu", [
    ["Giờ, địa điểm và bản đồ", "Context và Time. Khách tìm được lịch và chỗ đi ngay."],
    ["Ảnh mở đầu, lịch ở màn thứ ba", "Emotion. Hình tạo cảm xúc. Đặt lịch cạnh hình để người đang vội đọc được ngay."],
    ["Danh sách toàn bộ nội dung", "Organize. Cho người xem một lối vào thẳng thông tin chính."]
  ]],
  ["Điều khiển", [
    ["Hiện Tiếp và Tạm dừng, gom phần phụ", "Reduce và Trust. Bớt nút cạnh tranh và giữ quyền dừng."],
    ["Ẩn tất cả nút trong mục Thêm", "Trust. Nút dừng cần dễ tìm khi trang đang tự chuyển."],
    ["Đặt mọi nút ngang hàng", "Organize. Mọi chức năng đều hiện, nhưng việc chính khó nổi bật."]
  ]],
  ["Khi mạng yếu", [
    ["Hiện chữ trước, tải ảnh nhẹ sau", "Away và Power. Chuẩn bị ảnh nhẹ để lịch hiện sớm."],
    ["Chờ đủ hình rồi mới hiện lịch", "Time. Một ảnh chậm giữ lại toàn bộ thông tin chính."],
    ["Mở thêm ứng dụng để xem lịch", "Away. Việc được dời đi và thêm một điểm phụ thuộc."]
  ]]
];
