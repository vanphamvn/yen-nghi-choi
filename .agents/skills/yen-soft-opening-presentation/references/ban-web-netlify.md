# Bản web trên yencafeday.netlify.app: những chỗ dễ vấp

Ghi lại từ đợt làm trang chủ "Sắp khai trương", thư mời `/soon/` và Góc chơi (PR 256 đến 269, tháng 11/2026). Mỗi mục là một lỗi đã gặp thật và cách kiểm tra bắt được nó. Tên nút, số bước và bố cục thay đổi thường xuyên, nên đọc mã hiện tại để biết chúng.

## Đổi ngày giờ

- Một ngày được viết nhiều kiểu trên hai trang: `12 · 12 · 2026`, `12.12.2026`, `12/12/2026`, `December 12, 2026`, cộng với mốc đếm ngược `Date.UTC(2026, 11, 11, 17, 0, 0)` (00:00 ngày 12/12 giờ Việt Nam, tháng tính từ 0). Tìm theo từng kiểu viết của ngày cũ, ở cả `index.html` và `soon/index.html`, kể cả thẻ `meta` và câu tiếng Anh.
- Xong khi tìm ngày cũ theo mọi kiểu viết trên `origin/main` và trên trang thật đều ra 0 kết quả.
- Khi chủ quán báo ngày bằng lời có vẻ gõ nhầm (ví dụ năm 2016 cho một quán sắp mở), dùng cách hiểu hợp lý và nói rõ cách hiểu đó trong câu trả lời.

## Huy hiệu "Powered by Netlify"

- Gói miễn phí chèn `iframe#nl-badge-frame` cố định ở góc dưới phải, nằm trên mọi thứ, và không tắt được. Trên điện thoại nó che nút điều khiển và nút loa nếu chúng nằm ở góc đó.
- Khung này lúc đầu to (khoảng 216×92) rồi co lại (khoảng 202×64) sau khi tải. Đo một lần lúc tải là sai. `/soon/` theo dõi bằng `ResizeObserver` và ghi vào biến CSS `--nl`, `--nlw`. Trang mới hoặc đơn giản thì chừa sẵn 84 đến 96 px ở đáy.
- Huy hiệu chỉ có trên trang thật. Bản chạy cục bộ không có, nên việc "nút có bị che không" chỉ kết luận được sau khi xem trang thật ở cỡ điện thoại.

## Chạm và điều hướng

- Điều khiển đang ẩn phải có `pointer-events:none`, nếu không nó nuốt cú chạm và khách thấy "bấm lúc được lúc không".
- Phân biệt chạm với vuốt bằng khoảng cách từ điểm đầu đến điểm cuối, vì ngón tay luôn xê dịch vài pixel.
- Nút nằm trong khối bị `transform: scale()` sẽ co theo. Một nút 44 px từng còn 29 px. Đặt lời mời chính ngoài khối co giãn và định vị bằng phép đo.
- Thuộc tính `hidden` thua `display:inline-flex` của nút. Trang nào ẩn hiện nút bằng `hidden` cần `[hidden]{display:none!important}`.
- `/soon/` đồng bộ các thẻ đang mở qua `BroadcastChannel('yen-invite')`. Thử với hai thẻ sẽ cho kết quả giả (kẹt, nhảy bước). Thử trong một thẻ sạch.
- Xong khi đi hết mọi bước theo chiều tới rồi chiều lui, bằng nút và bằng chạm màn hình, mà bộ đếm bước khớp ở từng bước.

## Cỡ màn hình

- Thử tối thiểu ba cỡ: điện thoại dọc 390×844, điện thoại ngang, máy tính 1280×720. Hai lỗi từng lọt là tràn 14 px ở 1280×720 và băng dán đè lên chữ ở chiều ngang.
- Kiểm tra tràn bằng số: `document.documentElement.scrollWidth` so với `innerWidth`, và `scrollHeight` so với `innerHeight` ở trang một màn hình.
- Phần tử rộng làm giãn cột lưới. Dùng `grid-template-columns:minmax(0,1fr)` hoặc `min-width:0`.
- Nhãn trên bản đồ chồng nhau thì xếp lớp theo độ quan trọng, nhãn Yên nằm trên cùng.

## Giảm chuyển động và không có WebGL

- `/soon/` có bản ảnh tĩnh cho hai trường hợp này. Mỗi lần bỏ hoặc đổi nút, tìm mọi chỗ mã còn gọi tới nút đó. Bỏ nút "Tĩnh" từng để sót một dòng chỉ chạy trên đường không WebGL, nên bản thường vẫn chạy tốt còn bản dự phòng thì hỏng.
- Xong khi đã mở trang với WebGL bị tắt và với `prefers-reduced-motion: reduce`, đi hết các bước tới lui, và bảng lỗi trống.

## Chỉ mời thứ đã có

- Phần nào chưa có thật ở quán thì ẩn bằng một công tắc có ghi chú cho chủ quán, để mở lại bằng một dòng. Mẫu: `window.YEN_SACH_AN` trong `doc-gi/sach.js` ẩn trò chọn sách cho tới khi sách về.
- Hình minh họa phải giống vật thật. Tự xem ảnh chụp màn hình trước khi giao. Ảnh chụp trả lời "trông ra sao", hai phép đo vị trí cách nhau vài giây trả lời "có chuyển động không".

## Đưa lên và xác nhận

- Netlify dựng lại khi có merge vào `main`, mất từ 30 giây đến khoảng 2 phút rưỡi. Bản xem trước của PR trả về "Site not found" và Vercel không dựng các trang này, nên kiểm tra trước khi merge phải làm trên máy.
- Trước khi đẩy thêm vào một nhánh, xem `gh pr view <số> --json state`. Đẩy vào nhánh của PR đã merge thì thay đổi nằm lại trên nhánh và không lên `main`.
- Merge khi chủ quán nói merge.
- Xác nhận bản thật bằng một chuỗi dài, chỉ có ở bản mới, và kiểm tra nội dung cũ đã biến mất. `soon/index.html` nặng khoảng 2,7 MB vì chứa ảnh dạng base64, nên chuỗi ngắn như `nlw` khớp nhầm.
- `node --test tests/*.test.mjs` có sẵn một số bài hỏng không liên quan trên `main`. So danh sách bài hỏng với `main` trước khi kết luận, và chỉ trỏ lại những bài thật sự đọc tệp mình vừa đổi.
- Báo cáo tách hai phần: đã thử trên gì, và chưa thử trên gì (điện thoại thật, Safari, Firefox, trình đọc màn hình, âm thanh).
