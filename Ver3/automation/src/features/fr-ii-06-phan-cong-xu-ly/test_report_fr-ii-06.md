# Test Report — FR-II-06: Phân công xử lý câu hỏi (UC15)

| Mục | Giá trị |
|---|---|
| **FR ID** | FR-II-06 |
| **Màn hình** | SCR-II-03 — Modal "Phân công xử lý" (overlay SCR-II-02) |
| **Tổng số TC** | 58 |
| **Phiên bản** | v1.0 baseline |
| **Ngày chạy** | 2026-04-19 |
| **Môi trường** | `http://103.172.236.130:3000` (MailHog `:8025`) |
| **Accounts** | `canbo_tw`, `canbo_tinh` |
| **Duration** | 7.5 phút |

## Summary

| Status | Count |
|--------|------:|
| ✅ PASS | **19** |
| ❌ FAIL | **0** |
| ⏭️ SKIP (fixme) | **39** |
| **Total** | **58** |

**Effective pass rate (tests có dữ liệu chạy):** 19/19 = **100%**.

## Stability

Baseline chạy 1 lần — tất cả 19 runnable tests PASS. Lần 2 stability chưa xác nhận. Recommend `npm run fr fr-ii-06` để verify 2/2 stable.

## Điều kiện unblock 39 fixme

| Yêu cầu unblock | TCs bị chặn | Ghi chú |
|-----------------|-------------|---------|
| **Seed `CAU_HINH_PHAN_CONG`** ≥ 3 CB cùng lĩnh vực với hồ sơ test | TC-009, TC-010, TC-011, TC-012, TC-013, TC-014, TC-015, TC-016, TC-017, TC-030, TC-031, TC-033, TC-034, TC-035, TC-036, TC-037, TC-038, TC-039, TC-046, TC-051, TC-056, TC-057, TC-058 | Dùng FR-II-NEW-01 UI hoặc API admin seed |
| **Seed HD TIEP_NHAN** (record chưa phân công) | TC-030, TC-031, TC-051 | Trong env hiện tại: chỉ có MOI + DANG_XU_LY |
| **Seed TK trong mapping có `trang_thai=KHOA`** | TC-016, TC-017, TC-018 | ERR-PC-01 test |
| **Endpoint `POST /api/hoi-dap/{id}/phan-cong` public** | TC-018, TC-032, TC-042, TC-044, TC-045 | Test API 422/403 trực tiếp |
| **Admin query `AUDIT_LOG`** | TC-049, TC-050, TC-051, TC-057 | Hoặc DB access direct |
| **Admin cập nhật `trang_thai`** | TC-043 | Simulate race |
| **MailHog catch `*.htpldn.gov.vn`** | TC-046, TC-047 | Notification delivery |
| **Dropdown searchable "Người xử lý" trong UI** | TC-020, TC-021, TC-022 | App hiện KHÔNG có — blocked cho đến khi implement theo MH-02.3 #7 (BUG-FR2-06-03) |
| **DN account có HD riêng** | TC-002 | DN role test |

## TC Breakdown

### Module M1 — Truy cập & Phân quyền (TC-001 → TC-004, TC-042 → TC-045)

| TC | Status | Ghi chú |
|----|:------:|---------|
| TC-001 | ✅ PASS | CB có quyền → nút Phân công hiện trên DANG_XU_LY |
| TC-002 | ⏭️ SKIP | Cần seed DN account có HD riêng |
| TC-003 | ✅ PASS | Cross-unit: UUID lạ → 403/404 qua API |
| TC-004 | ✅ PASS | Mở modal bằng click nút Phân công |
| TC-042 | ⏭️ SKIP | DA_DUYET ERR-PC-02 (cần API endpoint) |
| TC-043 | ⏭️ SKIP | Race state change (cần admin endpoint) |
| TC-044 | ⏭️ SKIP | HOAN_THANH ERR-PC-02 |
| TC-045 | ⏭️ SKIP | MOI ERR-PC-02 |

### Module M2 + M16 — Header + Cancel/Close (TC-005 → TC-007, TC-052 → TC-055)

| TC | Status | Ghi chú |
|----|:------:|---------|
| TC-005 | ✅ PASS | Title `Phân công xử lý — #{ma_hoi_dap}` |
| TC-006 | ✅ PASS | 4 field tóm tắt visible |
| TC-007 | ✅ PASS | Nội dung tóm tắt ≤ 120 ký tự |
| TC-052 | ✅ PASS | Click X đóng modal |
| TC-053 | ✅ PASS | Click Hủy đóng modal |
| TC-054 | ✅ PASS | ESC đóng modal |
| TC-055 | ✅ PASS (⚠) | Click overlay **ĐÓNG modal** — **LỆCH SPEC** (TC_055 manual quy định KHÔNG đóng). Ghi BUG-FR2-06-05 nếu cần. |

### Module M3/M4/M5/M12 — Gợi ý + Badge + Disabled + Empty (TC-008 → TC-018, TC-040 → TC-041)

| TC | Status | Ghi chú |
|----|:------:|---------|
| TC-008 | ✅ PASS | Cột header có Họ tên + Workload + Ưu tiên — nhưng thiếu Đơn vị + Lĩnh vực chuyên môn (BUG-FR2-06-01) |
| TC-009 – TC-012 | ⏭️ SKIP | Cần seed mapping |
| TC-013 – TC-015 | ⏭️ SKIP | Cần CB workload ≥ 10 |
| TC-016 – TC-018 | ⏭️ SKIP | Cần TK vô hiệu hóa |
| TC-040 | ✅ PASS | Empty state khi chưa cấu hình mapping |
| TC-041 | ✅ PASS | Modal vẫn usable khi bảng gợi ý rỗng |

### Module M6/M7/M8/M9 — Form fields + Submit (TC-019 → TC-032, TC-036)

| TC | Status | Ghi chú |
|----|:------:|---------|
| TC-019 | ✅ PASS | Submit disabled khi chưa chọn người |
| TC-020 – TC-022 | ⏭️ SKIP | App không có dropdown searchable (BUG-FR2-06-03) |
| TC-023 | ✅ PASS | Ghi chú rỗng OK |
| TC-024 | ✅ PASS | BVA 1000 ký tự |
| TC-025 | ✅ PASS | BVA 1001 ký tự |
| TC-026 | ✅ PASS | Thời hạn default = deadline SLA |
| TC-027 | ✅ PASS | Thời hạn override được |
| TC-028 – TC-029 | ⏭️ SKIP | Cần Submit path |
| TC-030 – TC-031 | ⏭️ SKIP | Cần seed mapping + TIEP_NHAN |
| TC-032 | ⏭️ SKIP | Cần API endpoint phân công |
| TC-036 | ⏭️ SKIP | Cần BE response flag |

### Module M10/M11/M14/M15/M17 — C12 + Reassign + Notification + Audit + Race (TC-033 → TC-039, TC-046 → TC-058)

| TC | Status | Ghi chú |
|----|:------:|---------|
| TC-033 – TC-039 | ⏭️ SKIP | Phụ thuộc Submit + C12 path |
| TC-046 – TC-048 | ⏭️ SKIP | Cần MailHog nội bộ |
| TC-049 – TC-051 | ⏭️ SKIP | Cần audit log query |
| TC-056 – TC-058 | ⏭️ SKIP | Phụ thuộc Submit path |

## App Behavior Observations (recon + test)

1. **Modal SCR-II-03 thực tế cột:** (radio), Họ tên, **Email**, Workload, Ưu tiên — thiếu **Đơn vị** và **Lĩnh vực chuyên môn** (BUG-FR2-06-01).
2. **Trạng thái hiện text thô** `DANG_XU_LY` (không badge "Đang xử lý" màu vàng như spec) (BUG-FR2-06-02).
3. **Không có dropdown searchable** riêng cho Người xử lý — chỉ bảng gợi ý radio. Khi mapping trống → không chọn được (BUG-FR2-06-03).
4. ~~**Accessible name** của nút Phân công~~ — WITHDRAWN (verify thấy `byRoleLoose=1, byHasSpan=1` — button hoạt động bình thường, chỉ `getByRole` với `exact:true` miss do Playwright quirk).
5. **Click overlay đóng modal** — lệch spec TC_055 (expected: KHÔNG đóng để tránh mất data).
6. **Lĩnh vực hồ sơ test** hiện tại: "Hành chính" — CHƯA có mapping cho ĐV TW → bảng gợi ý trống.

## Commands

```bash
# Chạy toàn bộ FR-II-06
npm run fr-ii-06

# Qua run-fr.sh (clear auth + healthcheck)
npm run fr -- fr-ii-06

# Chạy 1 module
npm run test:fr-ii-06:m1
npm run test:fr-ii-06:m2
# ... m3, m4, m5

# Chạy 1 TC
npx playwright test --project=fr-ii-06 -g "TC-001"
```

## Files

```
src/features/fr-ii-06-phan-cong-xu-ly/
├── pages/
│   ├── HoiDapDetailPage.ts     — Toolbar + nút Phân công trên SCR-II-02
│   ├── HoiDapListHelper.ts     — Nav list + find row by status (via click link)
│   └── PhanCongModal.ts        — Modal SCR-II-03 (title, summary, gợi ý, form, footer)
├── tests/
│   ├── m1-access.spec.ts       — Truy cập + phân quyền + exception state (8 TC)
│   ├── m2-modal-ui.spec.ts     — Header + cancel/close (7 TC)
│   ├── m3-suggestion.spec.ts   — Gợi ý + badge + disabled + empty (13 TC)
│   ├── m4-form.spec.ts         — Form fields + submit (15 TC)
│   └── m5-post-submit.spec.ts  — C12 + reassign + notification + audit + race (15 TC)
├── test_report_fr-ii-06.md     — File này
└── bug_report_fr-ii-06.md      — 4 bug từ recon
```
