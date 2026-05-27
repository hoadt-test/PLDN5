# Smoke Test Report — FR-04 Quản lý Chuyên gia / Tư vấn viên

- **Ngày chạy:** 2026-04-24 (smoke gốc) · **Retest B1:** 2026-04-25
- **Target:** http://103.172.236.130:3000/
- **Runner:** gstack browse (Claude Code, headless Chromium)
- **Pilot TVV:** `TVV-STP-AG-0001` — "TVV Smoke 7034133" — id `36d69e7b-6767-468f-a25d-887534739a11`
- **Kết luận tổng:** **FAIL SMOKE** — blocker tại S3 (Phê duyệt) gây cascade block S4–S7.
- **Retest 2026-04-25:** B1 dev báo fix nhưng **vẫn fail** — root cause cụ thể: code/seed-data role naming mismatch. Chi tiết tại `B1-retest-2026-04-25.md`.

## Bảng trạm smoke

| # | Trạm | FR | Role | State expected | State actual | Kết quả | Evidence |
|---|------|----|----|----------------|--------------|---------|----------|
| S0 | Prereq login 4 roles | auth | nht_01 / cb_nv_dp_01 / cb_pd_dp_01 / dn_01 | Đăng nhập thành công, OTP=666666 | 3/4 OK. `dn_01` login trả 403 | PARTIAL | S0-login-page.png, S0-after-otp-nht01.png, S0-dn01-login-error.png, S0-scr-iv-01-list.png |
| S1 | Tạo hồ sơ TVV (thay FR-IV-03) | FR-IV-01 | cb_nv_dp_01 | MOI_DANG_KY | **MOI_DANG_KY** + code `TVV-STP-AG-0001` | PASS | S1-form-filled.png, S1-after-save-detail.png |
| S2 | Thẩm định 4 tiêu chí | FR-IV-06 | cb_nv_dp_01 | DANG_THAM_DINH → CHO_PHE_DUYET | Gửi KQ → **Đang thẩm định**; Trình duyệt → **Chờ phê duyệt** | PASS | S2-tham-dinh-form.png, S2-tham-dinh-filled.png, S2-after-trinh-duyet.png |
| S3 | Phê duyệt TVV | FR-IV-07 | cb_pd_dp_01 | CHO_PHE_DUYET → DANG_HOAT_DONG + ngay_cong_nhan | **Không thể thực hiện** — UI không hiển thị nút Phê duyệt/Từ chối | **BLOCKED** | S3-cbpd-detail-view.png, S3-cbpd-detail-no-approve-btn.png, S3-cbpd-cho-phe-duyet-tab.png |
| S4 | Công khai Cổng PLQG | FR-IV-08 | cb_nv_dp_01 | cong_khai = true | 0 record DANG_HOAT_DONG toàn hệ thống | BLOCKED (cascade S3) | S4-list-dang-hoat-dong-empty.png |
| S5 | DN đánh giá TVV | FR-IV-09 | dn_01 | diem_danh_gia_tb > 0 | dn_01 không login được + không có TVV active | BLOCKED (cascade) | S0-dn01-login-error.png |
| S6 | Tạm dừng TVV | FR-IV-12 | cb_nv_dp_01 | DANG_HOAT_DONG → TAM_DUNG | Không có target | BLOCKED (cascade) | — |
| S7 | Khôi phục TVV | FR-IV-12 | cb_nv_dp_01 | TAM_DUNG → DANG_HOAT_DONG | Không có target | BLOCKED (cascade) | — |

## Blockers & SRS Gaps

### B1 — [CRITICAL, retest 2026-04-25 STILL FAIL] CB PD không có UI phê duyệt (FR-IV-07)

**Retest verdict:** dev báo fix nhưng UI vẫn không render → **chưa fix triệt để**. Root cause xác định: code line 135 (`/src/pages/chuyen-gia-tvv/chi-tiet/index.tsx`) hard-code `r.startsWith("LANH_DAO_") || r === "QTHT"` nhưng seed data dùng `CB_PD_DP` / `CB_PD_TW`. Recommended fix: 1 dòng — bổ sung `r.startsWith("CB_PD_")` vào check. Chi tiết + bằng chứng runtime ở `B1-retest-2026-04-25.md`.


**SRS yêu cầu (SCR-IV-03):**
- Header action "Nút Phê duyệt" — primary button, visible khi `trang_thai = CHO_PHE_DUYET` và user là CB PD cùng cấp.
- Header action "Nút Từ chối" — danger button, modal lý do ≥10 ký tự.
- Tab "Chờ phê duyệt" trong SCR-IV-01: "Batch approve".

**Quan sát thực tế:**
- `cb_pd_dp_01` (cùng đơn vị STP-AG với TVV đã thẩm định) vào SCR-IV-03 của TVV CHO_PHE_DUYET. Header **không có bất kỳ action button nào** (vs CB NV có "Sửa hồ sơ" + "Cập nhật trạng thái").
- Tab Thẩm định hiển thị kết quả thẩm định ĐẠT nhưng không có panel action cho CB PD.
- Tab danh sách "Chờ phê duyệt": chỉ có cột "Xem" + "Sao chép". Checkbox Select-all **disabled**. Không thấy nút batch approve.
- Đã thử với user `qtht_01` (super admin) — cũng không có action button nào cho TVV detail.
- Query toàn bộ `<button>` trong DOM sau khi filter theo regex `/phê duyệt|từ chối|approve|reject/i` trả về **mảng rỗng**.

**Cascade impact:** Toàn bộ hệ thống có **0 record DANG_HOAT_DONG** → không thể test S4–S7.

**Recommendation:** Verify với team dev việc triển khai approval workflow. Có thể feature đang ẩn sau một flag, permission chưa seed đúng cho CB PD, hoặc SCR-IV-03 actions-panel chưa được render cho role này.

### B2 — [CRITICAL] NHT không có chuyên trang đăng ký (FR-IV-03)

**SRS yêu cầu:** SCR-IV-02 (chuyên trang) cho NHT đăng ký tham gia mạng lưới.

**Quan sát:** `nht_01` đăng nhập thành công nhưng:
- Landing page → `/403` (Không có quyền).
- Menu sidebar chỉ có: Đào tạo, Vụ việc, Doanh nghiệp, Tư vấn chuyên sâu. Không có "Đăng ký mạng lưới TVV" / "Hồ sơ TVV của tôi".
- `/profile` trả 404.
- Không tìm thấy public URL đăng ký.

**Smoke workaround:** Dùng CB NV "Thêm TVV" (FR-IV-01) để đạt trạng thái MOI_DANG_KY. Feature NHT registration phải test riêng khi có chuyên trang.

### B3 — [HIGH] Tài khoản DN không login được

**Quan sát:** `dn_01` + `Secret@123` → khi bấm Đăng nhập, không qua được username/password (không show OTP), console có 403. Các role khác (NHT, CB NV, CB PD, QTHT) login OK với cùng password và OTP 666666.

**Recommendation:** Kiểm tra (1) DN có portal riêng (URL khác) hay không, (2) seed permission cho tài khoản DN, (3) endpoint auth phân biệt theo role_type.

### B4 — [LOW] Console noise: 401/403 + antd deprecation warnings

Sau login, /api/... trả 401 Unauthorized cho vài resource (không ảnh hưởng render page). Antd cảnh báo deprecated props: `tip`, `wrapperStyle`, `visible`, `onVisibleChange`, `message` (Notification). Không blocking nhưng nên clean-up trước release.

## Phần đã verify tốt (có thể build detail case trên nền này)

- **Auth + OTP 666666** cho NHT / CB NV / CB PD / QTHT: OK.
- **SCR-IV-01 (danh sách):** Đúng layout 5 tab (Đang hoạt động, Tạm dừng, Mới đăng ký, Chờ thẩm định, Chờ phê duyệt), filter bar 6 field, nút Thêm TVV, Xuất Excel. Tab badge "Mới đăng ký 6" hiển thị chính xác.
- **SCR-IV-02 (form Thêm mới):** 5 accordion đầy đủ field theo SRS. Validate required (*) đúng. Submit → tạo bản ghi + redirect SCR-IV-03 + toast "Tạo hồ sơ TVV thành công". Auto-gen mã `TVV-STP-AG-0001` đúng pattern `TVV-{DON_VI_CODE}-{SEQ}`.
- **SCR-IV-03 (chi tiết) — tab Thẩm định (FR-IV-06):** Form 4 nhóm tiêu chí đúng SRS. Nhóm 1 radio Đạt/Không đạt. Nhóm 3 có checkbox N/A (disable slider khi tick). Nút "Trình duyệt" disabled tới khi kết luận = ĐẠT. State transition MOI_DANG_KY → DANG_THAM_DINH (khi Gửi KQ) → CHO_PHE_DUYET (khi Trình duyệt) **đúng SM-TVV**.
- **Role-handoff partial:** Record CHO_PHE_DUYET xuất hiện đúng trong tab "Chờ phê duyệt" của cb_pd_dp_01.

## Exit decision

- **Không chạy detail cases** cho FR-IV-07 (Phê duyệt), FR-IV-08 (Công khai), FR-IV-09 (Đánh giá), FR-IV-12 (Cập nhật TT) cho đến khi B1 được fix.
- **Có thể chạy detail** cho FR-IV-01 (CRUD), FR-IV-02 (Tìm kiếm), FR-IV-05 (Xem chi tiết), FR-IV-06 (Thẩm định) — smoke đã validate happy path của nhóm này.
- FR-IV-03 (NHT đăng ký), FR-IV-04 (Cập nhật năng lực NHT), FR-IV-11 (NHT cập nhật hồ sơ) chờ B2 fix.
- Tạo bug report cho B1, B2, B3 trước khi mở detail phase.

## Context artifacts

- `context.env`: `TVV_ID=36d69e7b-6767-468f-a25d-887534739a11`, `TVV_CODE=TVV-STP-AG-0001`
- Pilot record đang mắc kẹt ở **CHO_PHE_DUYET** — dùng làm test data cho retest S3 khi B1 fix.
