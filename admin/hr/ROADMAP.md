# Yên HR — kế hoạch triển khai

Bắt đầu 06/12/2026. Mốc ngày là mục tiêu đề xuất, không cam kết release. Nguồn trạng thái: `admin/hr/roadmap.json` và PR/issue GitHub. 

| Mã | Mục tiêu | Mốc | Trạng thái |
|---|---|---|---|
| HR-01 | Local vault stability and QA | 2026-12-08 | implemented_qa_pending |
| HR-02 | Interview UX | 2026-12-10 | planned |
| HR-03 | Shared HR architecture | 2026-12-13 | owner_gate |
| HR-04 | Authenticated shared interview records | 2026-12-20 | planned |
| HR-05 | Onboarding and skill matrix | 2026-12-27 | planned |
| HR-06 | Scheduling, attendance and payroll foundation | 2027-01-10 | planned |

## Nhịp điều phối
- Kiểm tra hàng ngày: PR #293, commit mới nhất, CI, lỗi và việc chưa đạt. Mỗi lượt chọn một việc đủ điều kiện, không sửa trùng nhánh có người khác đang làm.
- Báo cáo: đã làm, đã kiểm thử, chưa kiểm thử, blocker, bước tiếp theo. Không dùng % ước đoán làm bằng chứng hoàn thành.
- Mỗi tuần rà soát tiến độ và điều chỉnh mốc dựa trên bằng chứng. Không merge khi chưa đủ QA/review; không gọi build thành công là release.
- Không dùng dữ liệu nhận diện ứng viên thật trong bản beta; dùng Google Sheet riêng tư hiện có cho hồ sơ thật.
- Dừng tại cổng owner trước việc trả phí, cấp quyền, xử lý dữ liệu thật hoặc thay đổi production.

## Lệnh kiểm thử
`node --test tests/sop-hr*.test.mjs` và `npx playwright test --config=playwright.hr.config.mjs`. Phải có bằng chứng chạy thật, không chỉ có file test. Còn cần kiểm tra restore và idle timer ở browser, kiểm tra trực quan trên iPhone và review bảo mật độc lập.

## Nhật ký QA 06/12/2026
- SHA `9bbcb6a180fc013ba746f197928a19a651324214`: 3/3 unit tests passed on Node 22.16.0; exact three files retrieved via GitHub connector and copied locally, verified with `git hash-object` against remote blob IDs. Covered scoring, completion gate, AES-GCM roundtrip, wrong password, tampered ciphertext and fresh IV. Not a full checkout or a browser test.
- Added browser regression cases for encrypted backup restore/delete and five-minute idle lock; added dedicated HR QA workflow. Execution still needs actual CI run evidence. HR-01 remains open until browser/visual/security review is complete.
