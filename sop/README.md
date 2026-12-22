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

## Nhân sự (06.12.2026)
- `/sop/tuyen-dung/`: Tuyển dụng — Xác định nhu cầu · sàng lọc · nhận việc.
- `/sop/phong-van/`: Phỏng vấn nhân viên — 10 câu hỏi · bài mô phỏng · phiếu 7 tiêu chí.
- `/sop/nhan-vien-duoi-18/`: Nhân viên 15–17 tuổi — Pháp lý · công việc · lịch an toàn.
- `/sop/nhan-vien-moi/`: Ngày đầu làm việc — Hợp đồng · hướng dẫn · checklist.
- `/sop/danh-gia-nhan-vien/`: Đánh giá nhân viên — Quan sát năng lực · phản hồi.
- `/sop/noi-quy/`: Nội quy và văn hóa — Tôn trọng · an toàn · báo lỗi.
- Checklist và điểm chỉ ở trang hiện tại; không lưu hồ sơ ứng viên, không tự động tuyển. Chính sách Yên về ca và công việc rủi ro là đề xuất cần duyệt. Kiểm pháp luật trước khi nhận việc.

- Phạm vi tuyển dụng: từ đủ 15 tuổi trở lên, bao gồm người trưởng thành, không giới hạn học sinh. Phiếu phỏng vấn có nhóm tuổi để kiểm tra điều kiện; đổi nhóm tuổi hoặc ứng viên phải kiểm lại checklist. Không lưu nhóm tuổi.

- Tuyển dụng, phỏng vấn và ngày đầu nhận việc: chọn nhóm tuổi ở đầu trang; nhánh nội dung, câu hỏi, hồ sơ và checklist thay đổi theo lựa chọn. Checklist chỉ đếm mục chung và mục đang áp dụng. Đổi nhóm tuổi xóa các checklist phụ thuộc, giữ điểm tiêu chí chung; ứng viên tiếp theo xóa toàn bộ. Không lưu lựa chọn, không mặc định nhóm tuổi.

- Phỏng vấn v1.1: mã lượt riêng, sao chép 14 cột A:N (nhóm tuổi, bảy điểm, tổng, tiến độ checklist, phiên bản) sang bảng riêng được quản lý cấp quyền. Không tự ghi vào Drive, không lưu dữ liệu cá nhân ở web công khai. Bổ sung bằng chứng và quyết định trong bảng riêng; kiểm dòng trước khi reset. Giữ mã khi sao chép lại, tạo mã mới khi sang ứng viên tiếp theo.

- Bản thử nghiệm `/admin/hr/`: kho mã hóa cục bộ chỉ dùng dữ liệu giả định, tự lưu nháp, lịch sử và backup. Chưa có auth máy chủ, phân quyền, đồng bộ; không nhập dữ liệu nhận diện thật trước khi duyệt và QA bảo mật.

- Theo dõi phát triển HR: `admin/hr/ROADMAP.md` và `admin/hr/roadmap.json`. Mốc thời gian là đề xuất, không tự động phê duyệt dịch vụ hoặc dữ liệu cá nhân.

## Công suất và thời gian chờ
- `/sop/cong-suat/`: dự báo theo đơn tương đương, thời gian xếp hàng và dự phòng; đối chiếu thời gian từng giai đoạn không chồng lấn; liên kết phiếu QC. Không lưu dữ liệu, không kết nối POS, không tự động hẹn giờ. Ví dụ giả định, dự phòng 20% cần chủ quán duyệt; không ngoại suy công suất khi khác nhân sự/nhóm món. Test: `node --test tests/sop-capacity.test.mjs`.

## Kiểm thử trình duyệt (SOP ngoài nhân sự)
- `npx playwright test -c playwright.sop.config.mjs`: mở mọi trang `/sop/` trừ nhóm nhân sự, `checklist/` và `inventory/` ở 320, 390, 768, 1440 và WebKit 390 (lỗi console, tràn ngang, tương phản, vùng chạm, liên kết) và dùng từng công cụ với số liệu giả định. Cổng riêng 4196, không dùng lại máy chủ đang chạy.
