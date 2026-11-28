---
name: yen-soft-opening-presentation
description: Plan, draft, build, or review Yên Coffee & Tea presentations for soft opening. Use for a Vietnamese guest-facing deck, mobile web invitation, café screen loop, or internal soft-opening briefing. Turn confirmed opening details and real café photos into a short storyboard, readable screens, deliberate pacing, and a verified next action.
---

# Làm presentation cho đợt mở thử của Yên

## Chốt việc người xem cần làm

- Xác định người xem, nơi xem và một hành động chính. Với khách, mặc định là hiểu Yên đang mở thử, biết lúc nào ghé và mở được chỉ đường. Với đội quán, chốt thử điều gì, ai phụ trách và ghi nhận ra sao. Nếu cần cả hai, làm hai luồng nội dung theo đúng người xem.
- Xác minh lịch, giờ, địa điểm, ghim bản đồ, món hoặc khu vực thực sự phục vụ trước khi viết bản công khai. Dùng thông tin mới nhất mà chủ quán đã chốt. Nếu còn thiếu, đi tiếp bằng storyboard có ô cần xác nhận. Giữ ngày từ thư mời hoặc bản nháp cũ ở trạng thái tham khảo cho đến khi được xác nhận cho đúng đợt mở thử.
- Mốc chủ quán đã chốt, tính đến 29/11/2026: khai trương chính thức 12/12/2026, có mở thử vài hôm trước đó và ngày mở thử còn để ngỏ. Cho tới khi có ngày, viết "mở thử trước khai trương" và mời khách ghé trải nghiệm.
- Mời đúng thứ đã có ở quán. Món, sách hoặc khu vực chưa sẵn thì ẩn sau một công tắc để mở lại nhanh khi có.
- Trang chủ mang thông báo khai trương và lối vào thư mời. Góc chơi và các nhánh tự chọn khác nằm trong thư mời (chủ quán quyết định 28/11/2026, `tests/goc-choi.test.mjs` giữ điều này).
- Ưu tiên ảnh thật được chủ quán chọn. Gắn nhãn minh họa khi dùng mô hình hoặc hình dựng. Giữ giọng tiếng Việt tự nhiên, ngắn, giống người trong quán đang mời khách. Bám nhận diện Yên hiện có.

## Lên storyboard rồi chọn định dạng

1. Viết một câu mô tả việc người xem sẽ hiểu hoặc làm xong. Lập một hàng cho mỗi màn gồm mục đích, chữ trên màn, ảnh, nhịp và hành động.
2. Với khách, bắt đầu bằng khoảng 4–6 màn theo mạch **Yên mở thử → lúc nào ghé → thấy một góc thật của quán → biết điều cần biết → chỉ đường**. Gộp hoặc đổi thứ tự theo mục đích. Cho thấy lịch đủ sớm để người xem vội vẫn lấy được thông tin. Giữ một lời mời chính. Đưa Góc chơi, chuyện cà phê hoặc các cảnh bổ sung thành nhánh tự chọn nếu phù hợp.
3. Áp dụng Reduce, Hide và Embody của John Maeda. Cắt màn lặp ý, thời gian đứng chờ và thao tác thừa. Gom điều khiển ít dùng vào mục Thêm hoặc phần phụ. Dồn sự chăm chút vào một khoảnh khắc có ích, chẳng hạn ảnh sân lên đèn hoặc động tác mở thư. Ghi lại mỗi thay đổi giúp người xem hiểu hoặc làm gì dễ hơn. Dùng [The Laws of Simplicity](https://mitpress.mit.edu/9780262260954/the-laws-of-simplicity/) khi cần dẫn nguồn.
4. Chọn định dạng theo nơi xem. Bản web chia sẻ qua Zalo ưu tiên điện thoại dọc, liên kết Chỉ đường và điều khiển chạm. Bản chiếu tại quán dùng khung 16:9 và chỉ dẫn đọc được từ chỗ đứng. Bản do người nói trình bày giữ ghi chú trong lời dẫn hoặc speaker notes. Nếu nội dung còn thay đổi, làm storyboard trước khi dựng file hoàn chỉnh.
5. Với bản web tự chuyển, bắt đầu sau một hành động rõ ràng. Hiện trạng thái và nút dừng dễ tìm, để âm thanh mặc định tắt và bật bằng tay. Bật loa giữ nguyên thời điểm chuyển. Dành thời gian đọc theo lượng chữ và mục đích của màn, cho khách dừng khi đang thao tác, và giữ CTA hữu ích ở màn cuối. Dùng nội dung tĩnh tương đương khi giảm chuyển động hoặc WebGL không khả dụng. Với bản chiếu tự lặp, lặp cả thông tin thiết yếu để khách bước vào giữa vòng vẫn xem được.

## Kiểm tra trước khi giao

- Khi sửa hoặc kiểm tra bản web trên yencafeday.netlify.app (trang chủ, `/soon/`, Góc chơi), đọc [references/ban-web-netlify.md](references/ban-web-netlify.md) trước: đổi ngày giờ, huy hiệu Netlify che nút, chạm và điều hướng, cỡ màn hình, đường không WebGL, xác nhận bản đã lên.
- Thử với người lần đầu xem. Hỏi họ tìm được ngày giờ, nơi ghé và việc cần làm ở đâu. Ghi nhận chỗ chờ lâu, bấm nhầm hoặc đọc chưa kịp. Sửa điều gây trục trặc trước khi thêm hiệu ứng.
- Mở trên đúng thiết bị. Với điện thoại, thử chiều dọc, bấm link và nút điều khiển bằng một tay. Với màn chiếu, xem từ vị trí khách đứng và thử khi tắt tiếng. Kiểm tra tiếng, dừng, xem tiếp và điểm kết nếu có tự chuyển.
- Giao storyboard, bản trình chiếu hoặc preview đúng yêu cầu, nêu các chi tiết còn cần xác nhận, những gì đã kiểm tra và những gì chưa thử được (điện thoại thật, Safari, Firefox, âm thanh). Chỉ công bố hoặc triển khai khi được yêu cầu. Nếu đã triển khai, xác nhận bản công khai tải đúng nội dung.
