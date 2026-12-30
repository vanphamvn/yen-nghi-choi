# Yên HR — kế hoạch triển khai

Bắt đầu 06/12/2026. Mốc ngày là mục tiêu đề xuất, không cam kết release. Nguồn trạng thái: `admin/hr/roadmap.json` và PR/issue GitHub. 

| Mã | Mục tiêu | Mốc | Trạng thái |
|---|---|---|---|
| HR-01 | Local vault stability and QA | 2026-12-08 | implemented_qa_pending |
| HR-02 | Interview UX | 2026-12-10 | implemented_qa_pending |
| HR-03 | Shared HR architecture | 2026-12-13 | implemented_qa_pending |
| HR-04 | Authenticated shared interview records | 2026-12-20 | implemented_qa_pending |
| HR-05 | Onboarding and skill matrix | 2026-12-27 | planned |
| HR-06 | Scheduling, attendance and payroll foundation | 2027-01-10 | planned |

## Nhịp điều phối
- Kiểm tra hàng ngày: PR #293, commit mới nhất, CI, lỗi và việc chưa đạt. Mỗi lượt chọn một việc đủ điều kiện, không sửa trùng nhánh có người khác đang làm.
- Báo cáo: đã làm, đã kiểm thử, chưa kiểm thử, blocker, bước tiếp theo. Không dùng % ước đoán làm bằng chứng hoàn thành.
- Mỗi tuần rà soát tiến độ và điều chỉnh mốc dựa trên bằng chứng. Không merge khi chưa đủ QA/review; không gọi build thành công là release.
- Không dùng dữ liệu nhận diện ứng viên thật trong bản beta; dùng Google Sheet riêng tư hiện có cho hồ sơ thật.
- Dừng tại cổng owner trước việc trả phí, cấp quyền, xử lý dữ liệu thật hoặc thay đổi production.

## Lệnh kiểm thử
`node --test tests/sop-hr*.test.mjs` và `npx playwright test --config=playwright.hr.config.mjs`. Phải có bằng chứng chạy thật, không chỉ có file test. Còn cần kiểm tra trực quan trên iPhone Safari, khả năng tiếp cận và review bảo mật độc lập.

## Nhật ký QA 06/12/2026
- SHA `9bbcb6a180fc013ba746f197928a19a651324214`: 3/3 unit tests passed on Node 22.16.0; exact three files retrieved via GitHub connector and copied locally, verified with `git hash-object` against remote blob IDs. Covered scoring, completion gate, AES-GCM roundtrip, wrong password, tampered ciphertext and fresh IV. Not a full checkout or a browser test.
- Baseline SHA `c4efb268`: [HR QA #1](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/47596955751) passed 7 Node + 15 Chromium tests (1440/390/320 CSS px), including backup restore/delete and idle lock. Chromium mobile emulation is not iPhone Safari.
- Follow-up: a stale tab with no unsaved changes now locks without writing; added regression coverage and keyboard focus checks. If a tab has unsaved changes and cannot save, lock now clears plaintext and offers a temporary encrypted recovery file without replacing the newer vault. Restore the file in a separate empty browser/profile with the original passphrase; no automatic merge. HR-01 remains open pending recovery regression CI, visual/accessibility QA on iPhone Safari and independent security review.

- SHA `3efaeff`: [HR QA #2](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/47597504631) passed 7 Node + 18 Chromium tests across the three configured widths. This predates the encrypted recovery flow.

- SHA `f4c29a9fcd0dd68d1ea60886c6bc3f460809a516`: HR QA #5 passed 7 Node + 21 Chromium tests ([run](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/47598792740)). Added WebKit 390px project and regression cases for storage clearing and unsupported browsers. Source-level review found restore credential cleanup, validation-before-key assignment, and embedding/cache hardening opportunities. CI and preview HTTP header verification pending. Linux Playwright WebKit is not a physical iPhone Safari test; independent review remains open.

- HR-02: one-question navigation, age-specific evidence, progress, history search and age filter implemented; legacy records compatible, browser QA on new SHA pending. HR-01 real iPhone/security gate remains open; no production release.

- HR-03/04: shared staging source added; owner gate still applies to external service, real records and production. See SHARED-STAGING.md; no live database or account provisioning yet.

- Owner selected Supabase Free for staging; Singapore proposed. SQL rollback QA script added. Project connection and provisioning pending; no live database tests or real records. Previous SHA `7a7b5a7` HR QA CI green.

- HR-03/04: dedicated Free Supabase Singapore project provisioned; applied schema, private RPC hardening and audit alias correction; 9 transactional SQL scenarios passed, all synthetic records rolled back. Remaining: auth signup disable, two synthetic users, Netlify staging env, actual HTTP/E2E, retention/backup, review. No production or real data.

## Đối chiếu nghiệm thu 10/12/2026
- SHA `d8da8bd3bf4cfd42d5b5ffbe8f0530647353c484`: [HR QA #12 log](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/47617136803/job/145979786034) xác nhận 13 Node đạt, 0 lỗi, 52 browser đạt; 4 workflow thành công, Vercel/Netlify preview success. Test chạy 06/12, đối chiếu 10/12, không phải lượt chạy mới.
- HR-01 quá mốc và HR-02 đến mốc mục tiêu; giữ nguyên trạng thái chưa nghiệm thu. Cần iPhone Safari thật, kiểm tra trực quan/accessibility, review bảo mật độc lập, rồi owner thử hai luồng tuổi bằng dữ liệu giả. Không đổi production hoặc mở rộng phạm vi.

## Đối chiếu HR-01 12/12/2026
- SHA `6c6f0aca8b432d8622f5a934bdcb32c0e5cb77b2`: [HR QA #13 log](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/48451302325/job/148827913591) xác nhận 13 Node đạt, 0 lỗi, 52 browser đạt; 4 workflow và hai preview thành công. Đây là đối chiếu log ngày 10/12, không phải test mới. Giữ nguyên gate iPhone thật, visual/accessibility và review bảo mật độc lập. Không đổi code chức năng hoặc production.

## Đối chiếu HR-01 16/12/2026
- SHA `7c308ad4e48f8c5de598be5bb3e146f7818288da`: [HR QA #14 log](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/48911813698/job/150428830971) xác nhận 13 Node đạt, 0 lỗi, 52 browser đạt (2,9 phút); bốn workflow và hai preview thành công. Đối chiếu log ngày 12/12, không phải test mới.
- Đồng bộ trạng thái HR-03 với JSON; không đồng nghĩa nghiệm thu hoặc cấp quyền. HR-01 vẫn cần iPhone thật, visual/accessibility và review bảo mật độc lập; HR-02 cần owner thử dữ liệu giả. Không thay đổi code chức năng, production hay mốc mục tiêu.
- Bước tiếp theo: ghi thiết bị/iOS, SHA preview, kết quả từng ca lưu nháp/reload/khóa/backup-restore và lỗi trực quan; review độc lập trước đóng HR-01. Không dùng hồ sơ thật.

## HR-01 20/12/2026
- 20/12/2026: HR-01 added two synthetic Node regression cases for malformed/oversized backup envelopes and passphrase bounds at b15ba76eaa81fc9f4d88dcb460dea36ddd78ebe0. New tests not executed yet; CI not listed at initial check. Prior head 87add013: four workflows and both previews successful; HR QA run 49694911980. Physical iPhone, visual/accessibility and independent security review remain pending. HR-04 target reached, not accepted; dependencies HR-02/03 remain open. Next: verify new CI logs, fix failures, then physical-device acceptance. No production or real data.

## HR-01 21/12/2026
- Đối chiếu [HR QA log ngày 20/12](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/50564131626/job/156021163986): head `4aef8f56f059066299a857004cf3170a4822f749`, merge checkout `96e4495bd58b25681e17c5bcb2811a79b5329d2e`. 15 Node đạt, 0 lỗi (cả hai regression mới đạt), 52 browser đạt (3 phút), 4 workflow và 2 preview thành công. Không phải lượt chạy mới. Log base `63c4a4e1528e455f0b8a6251894f0b01548c2884` khác base PR metadata `6570970f`; cần đối chiếu trước nghiệm thu tích hợp.
- HR-01 vẫn chưa nghiệm thu: iPhone Safari thật, visual/accessibility và review bảo mật độc lập. HR-04 quá mốc, giữ nguyên gate. Không đổi code chức năng, production hoặc dữ liệu thật.

## HR-01 24/12/2026
- 24/12/2026: PR #293 merged at cd36e86e; main inspected at d184c31c8338effd2acaf1f72d144c3bbb7549cd. Vercel status success; no push workflow runs returned for this SHA. HR QA workflow triggers on relevant pull requests or manual dispatch, not push. Open PR search found no dedicated HR QA follow-up; new isolated draft PR updates roadmap to trigger fresh synthetic regression CI. No new test result yet; physical iPhone Safari, visual/accessibility and independent security review remain pending. Production runtime not verified; no real records or production changes.

## HR-01 26/12/2026
- 26/12/2026: verified HR QA #26 execution log from 24/12 (not a new run): 16 Node tests passed, 0 failed; 76 browser tests passed (4.3m), including WebKit; checkout caadd6348ef55d582cb6d6d3c70f13394e08648c merges head c416014d8b6780211599110fec9bb54b777d8b51 into base d184c31c8338effd2acaf1f72d144c3bbb7549cd. Both preview statuses success. Evidence applies only to this tested merge ref, not later main. Physical iPhone Safari, visual/accessibility and independent security review remain pending. Next: device QA with synthetic data and independent review. HR-05 depends on HR-04 and is not accepted. No functional or production changes. [CI log](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/51485742057/job/159109028126).

## HR-01 28/12/2026
- 28/12/2026: reviewed HR QA #27 execution log from 26/12 (not a new run): 16 Node tests, 0 failures; 76 browser passed (4.4m); Vercel and Netlify preview statuses success. Actual checkout 5e997e8e36359925900cf1b3648cc2291e996838 merges head c4c2d4c9d53da0407edee40f8f9f7f3f4aa895d5 into base 260179c253827c5be67e40379f5e78248ded9070; PR metadata base d184c31c and merge ref 5555b413 differ. Do not infer current integration acceptance. Physical iPhone Safari, visual/accessibility and independent security review remain pending; HR-05 target passed, dependency HR-04 open. No functional or production changes. [CI log](https://github.com/vanphamvn/yen-nghi-choi/actions/runs/51879784854/job/160396211799).
