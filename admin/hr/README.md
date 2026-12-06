# Kho hồ sơ phỏng vấn cục bộ (thử nghiệm)

- Route /admin/hr/ không phải máy chủ xác thực, không phải kho dùng chung. Chỉ nhập mã tự sinh và thông tin công việc không nhận diện. Dữ liệu thật chưa được phê duyệt sử dụng cho tới khi kiểm thử bảo mật/trình duyệt.
- Web Crypto AES-GCM 256 bit, PBKDF2-SHA256 600.000 vòng, salt 16 byte, IV mới 12 byte mỗi lần ghi, key không export được và chỉ ở bộ nhớ. localStorage chứa envelope mã hóa; CSP connect-src none. Tự lưu có debounce 400ms; tự khóa sau 5 phút không tương tác nếu lưu thành công. Web Locks bắt buộc, khóa ghi giữa tab cùng origin và kiểm revision trước/sau mã hóa; không ghi đè nếu dữ liệu đã thay đổi. Nếu lưu lỗi trong lúc khóa, kho vẫn khóa; trình duyệt giữ tạm tệp khôi phục mã hóa của tab hiện tại (nếu mã hóa thành công), không ghi đè lên kho đã lưu. Tải tệp trước khi đóng hoặc tải lại trang; tệp dùng mật khẩu gốc và chỉ khôi phục vào trình duyệt/hồ sơ trống, không tự gộp các thay đổi. Không dùng trên thiết bị chung.
- Xóa browser data, đổi origin, quên mật khẩu có thể mất dữ liệu. Tệp backup mã hóa có thể khôi phục trên trình duyệt/kho trống với mật khẩu gốc. Không đưa mật khẩu vào repo, không ghi nhận PII. Đối thủ có quyền thực thi JS cùng origin hoặc máy đã nhiễm malware có thể lấy dữ liệu khi mở kho; CSP không thay thế bảo mật origin. Không dùng bản thử nghiệm với hồ sơ nhận diện thật.
- Bước cloud: chọn nhà cung cấp auth có tài khoản riêng, datastore private, phân quyền theo server, session cookie HttpOnly/Secure/SameSite, CSRF, kiểm quyền mỗi endpoint, schema validation, audit events, retention/deletion, backup và kiểm thử. Cần owner duyệt dịch vụ/chi phí/thu thập dữ liệu trước triển khai. Không dùng bí mật chung hardcode hoặc localStorage làm đăng nhập máy chủ.
- QA: chạy node --test tests/sop-hr-vault.test.mjs và Playwright tests; kiểm sai mật khẩu, dữ liệu sửa byte, reload, đổi tuổi, draft, hoàn tất, xóa, backup/restore, lock, viewport và xung đột. Đã chạy Chromium trong CI cho bản trước sửa lỗi tab cũ; xem bằng chứng trong roadmap.

## Roadmap và QA
- Xem `ROADMAP.md` và `roadmap.json`. Cấu hình Playwright riêng không ảnh hưởng bộ game. Test bằng dữ liệu giả trên Chromium ở desktop, 390px và 320px; không thay thế kiểm trên iPhone Safari.

06/12/2026: vault/model unit test 3/3 passed on exact hash-matched files (see roadmap evidence). Baseline HR CI passed 7 Node and 15 Chromium tests on c4efb268. `HR QA` workflow uses synthetic data only, no production credentials.

Tab không có thay đổi chưa lưu vẫn phải khóa khi tab khác đã cập nhật kho. Thao tác khóa không ghi đè; khi mở lại, tab đọc bản mới nhất.

## 06/12/2026: HR-01 compatibility/security hardening
- Reject unsupported or embedded browsers before opening/creating/restoring; validate records before retaining the key. Clear password inputs after failed restore. Storage clear events invalidate the open vault; history navigation with bfcache attempts to lock. Hosting rules add HR-scoped frame denial and no-store. These do not establish server auth or origin isolation. Added WebKit 390px CI project and two regression cases. Actual iPhone and independent security review still required; synthetic records only. No real HR data.

## HR-02 · Interview workflow
One question at a time, 10 common plus four age-specific prompts; optional 200-character non-identifying evidence and asked/skipped status. Skipped requires reason. Age change removes age-specific answers but keeps common answers. Existing v1 backups without answers remain readable. Search by generated ID and filter by age/status. Completion still requires age, seven scores and checklist; explicit confirmation if unanswered questions remain. No real applicant identity, network sync or production approval. New regression tests pending CI and owner acceptance.

Shared staging prototype: `/admin/hr-shared/`. See `SHARED-STAGING.md` for activation gates; no real applicant data or production provisioning.
