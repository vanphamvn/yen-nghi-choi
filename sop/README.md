# SOP menu Yên

- 34 món nước + 4 topping, 18 mục đánh dấu hoàn thiện theo danh sách 05.12.2026.
- Mỗi món có URL tĩnh, danh mục /sop/ có tìm kiếm không dấu và lọc trạng thái.
- Trạng thái món không đồng nghĩa duyệt SOP. Các nguyên liệu/trình tự chỉ là gợi ý. Chủ quán cần cung cấp công thức thật, size, lượng, thời gian, nhiệt độ, bảo quản, dị ứng và duyệt trước khi phục vụ.
- Không đưa thông tin bí mật lên repo public; noindex không phải xác thực.
- /sop/cafe/ là hướng dẫn máy Wega, được giữ nguyên ngoài liên kết về danh mục.

- `/sop/don-hang-lon/`: quy trình đơn từ 10 ly; phiếu theo dõi số ly đạt QC theo dòng, checklist, không lưu thông tin. Ngưỡng 20 ly là đề xuất cần duyệt; không có SLA giả định.

## Vận hành hàng ngày (06.12.2026)

- `/sop/mo-ca/`: Kiểm tra quầy trước khi nhận khách; checklist 6 mục, bản đề xuất cần quản lý duyệt.
- `/sop/dong-ca/`: Đối soát, bảo quản và khóa quầy; checklist 7 mục, bản đề xuất cần quản lý duyệt.
- `/sop/phuc-vu/`: Đúng khách, đúng món, đúng thứ tự; checklist 5 mục, bản đề xuất cần quản lý duyệt.
- `/sop/nguyen-lieu/`: Kiểm tồn, nhãn mẻ, nhập hàng và hao hụt; checklist 5 mục, bản đề xuất cần quản lý duyệt.
- `/sop/ve-sinh/`: Bàn tay, dụng cụ, bề mặt, khu khách và WC; checklist 7 mục, bản đề xuất cần quản lý duyệt.
- `/sop/su-co/`: Dừng nguy cơ, bảo vệ khách, báo đúng người; checklist 5 mục, bản đề xuất cần quản lý duyệt.
- `/sop/ban-giao-ca/`: Một ca sau tiếp nối được ca trước; checklist 5 mục, bản đề xuất cần quản lý duyệt.

Không thay đổi công thức, giới hạn bảo quản, SLA, chính sách thu/hoàn tiền hoặc quyền xử lý khi chưa được duyệt. Dữ liệu ca và sự cố ghi ở hệ thống nội bộ, không trên SOP công khai.

## Đào tạo và lập kế hoạch

- `/sop/dao-tao/`: 4 giai đoạn, 16 mục thực hành, 6 tình huống ôn tập. Không thay thế phê duyệt làm việc độc lập.
- `/sop/du-bao-nguyen-lieu/`: máy tính nhu cầu nhập theo tiêu thụ, ngày bao phủ, tồn, hàng về, dự phòng và quy cách. Ví dụ đá là giả định, không phải định mức của Yên. Không lưu dữ liệu.
- Kiểm thử: `node --test tests/sop-development.test.mjs`.

## Quản lý và cải tiến
- `/sop/gia-von/`: máy tính giá vốn/lãi góp từng ly, dữ liệu giả định; không phải lợi nhuận ròng.
- `/sop/dashboard/`: nhập thủ công số liệu giả định, không kết nối POS, không lưu lịch sử.
- `/sop/cai-tien/`: PDCA và quản lý phiên bản; lịch rà soát đề xuất cần duyệt.
- Kiểm thử: `node --test tests/sop-management.test.mjs`.

## Dữ liệu chuẩn
- `/sop/du-lieu-chuan/`: quy trình đối chiếu công thức, nhập giá mua và kiểm duyệt giá vốn. Master dữ liệu thật được quản lý riêng tư; không commit URL nội bộ, chứng từ, định lượng bí mật hoặc giá thật lên repo công khai. Không có kết nối trực tiếp với master.
