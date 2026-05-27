# Test Report — FR-II-CROSS-01: Cấu hình & Kiểm soát SLA Hỏi đáp

| Key | Value |
|---|---|
| FR | FR-II-CROSS-01 — Background Job kiểm soát SLA |
| Baseline | v1.1 — 2026-04-19 |
| Total auto tests | 44 (38 manual TC + 6 UI-layer tests) |
| Scope | Background job backend → SKIP chính đáng; UI-layer tests exercise auth + route + badge mapping + MailHog |
| Env | APP=http://103.172.236.130:3000, MAILHOG=http://103.172.236.130:8025, OTP dev bypass=666666 |
| Framework | Playwright 1.59.1 + TypeScript, Chromium 1920×1080 |

## Tổng hợp kết quả

| Kết quả | Số lượng | Tỉ lệ |
|---|---:|---:|
| ✅ PASS | 1 | 2.3% |
| ❌ FAIL (app env bug) | 2 | 4.5% |
| ⏭️ SKIP (fixme) | 41 | 93.2% |
| **Tổng** | **44** | **100%** |

## Chi tiết tests

### ✅ PASS (1)

| Test | Module | Ghi chú |
|---|---|---|
| M6_UI_MAILHOG_ACCESSIBLE | M6 | MailHog inbox API `http://103.172.236.130:8025/api/v2/messages` truy cập được |

### ❌ FAIL (2) — Tất cả do `BUG-CROSS01-02` (OTP=666666 bypass thiếu claim username)

| Test | Module | Expected | Actual |
|---|---|---|---|
| M2_UI_ROUTE_GUARD | M2 | `/hoi-dap` accessible sau login canbo_tw | Redirect `/login` |
| M3M4_UI_BADGE_MAPPING | M3+M4 | `page.url()` chứa `/hoi-dap` + badges thuộc 4 mức | URL = `/login` (trước đây vacuous pass) |

> **Bug-discovery value**: Test `M2_UI_ROUTE_GUARD` + URL assertion trong `M3M4_UI_BADGE_MAPPING` là test HỮU ÍCH — phát hiện env bug OTP bypass. Trước baseline v1.0 (2026-04-19 sáng), `M3M4_UI_BADGE_MAPPING` vacuous pass (loop over empty array) che mất bug. Rule SF lộ bẫy đúng như thiết kế.

### ⏭️ SKIP `test.fixme()` (41)

#### Nhóm A — Backend job: chờ job chạy 30' hoặc endpoint admin trigger (35)

Bao gồm: **M1_001, M1_002** (scheduler), **M2_001–004** (filter status), **HD_SLA_001–015** (% calc + BVA threshold), **M5_001–003** (state update), **M6_001–011** (notification dispatcher), **M7_001–003** (reset deadline).

Toàn bộ cần 1 trong 3:
- Endpoint admin trigger: `POST /admin/sla/run-job?now=...` + `POST /admin/sla/seed-hoidap` + `GET /admin/sla/hoidap/:id` (expose `muc_canh_bao_sla` + AUDIT_LOG)
- DB direct access với seed script
- Chờ chu kỳ 30' tự nhiên (không khả thi trong CI — mỗi TC >30 phút)

Spec tự nêu blocker tại mục "GHI CHÚ THỰC THI" dòng 150–155 của test cases.

#### Nhóm B — UI flow bị chặn bởi BUG-CROSS01-02 (3)

| Test | Scope | Khi bug fix |
|---|---|---|
| M2_UI_CREATE_01 | Tạo HD mới + verify trạng thái MOI chưa có SLA badge | Chuyển `fixme` → `test()`, flow: `HoiDapCrudPage.createHoiDap` + list verify |
| M6_UI_CONFIG_01 | SCR-VIII-06 Tab 1 render info box 4 mức + snapshot warning | Chuyển `fixme` → `test()` + confirm URL route chính xác |
| M7_UI_TIEP_NHAN_01 | Tạo HD → Tiếp nhận → status chuyển TIEP_NHAN | Chuyển `fixme` → `test()`, flow: `createHoiDap` + `clickTiepNhan` |

#### Nhóm C — UI không tồn tại theo SRS (0 test, ghi nhận)

SRS confirm qua NotebookLM: **Notification Center** (bell icon) cho CB NV chưa thiết kế; **UI CRUD NGAY_LE** chưa thiết kế. Các tests observation về 2 element này đã xóa khỏi baseline v1.1 (có trong v1.0).

## Kiến trúc code đã deliver

```
src/features/fr-ii-cross-01-sla-job/
├── data/data-generator.ts                   ← SlaSeedRecord, buildTraceId, SLA_LEVELS
├── pages/
│   ├── SlaObservationPage.ts                ← read SLA badge từ /hoi-dap list
│   ├── NotificationCenterPage.ts            ← POM dự phòng (khi dev thêm bell UI)
│   ├── RejectHoiDapModal.ts                 ← reject modal cho M7
│   ├── HoiDapCrudPage.ts                    ← create/tiep-nhan/cap-nhat-thoi-han/reject
│   └── CauHinhSlaPage.ts                    ← SCR-VIII-06 Tab 1
├── tests/
│   ├── m1-scheduler.spec.ts                 ← 2 fixme
│   ├── m2-query-filter.spec.ts              ← 4 fixme + 1 UI fixme + 1 route-guard (FAIL)
│   ├── m3m4-sla-calc.spec.ts                ← 15 fixme + 1 badge mapping (FAIL)
│   ├── m5-status-update.spec.ts             ← 3 fixme
│   ├── m6-notification.spec.ts              ← 11 fixme + 1 UI fixme + 1 MailHog (PASS)
│   └── m7-reject-reset.spec.ts              ← 3 fixme + 1 UI fixme
├── test_report_fr-ii-cross-01.md            ← file này
└── bug_report_fr-ii-cross-01.md             ← BUG-CROSS01-01 (MailHog SMTP - lỗi cũ) + BUG-CROSS01-02 (OTP bypass)
```

## Điều kiện unblock

### Unblock 3 UI tests (M2_UI_CREATE_01, M6_UI_CONFIG_01, M7_UI_TIEP_NHAN_01)

Dev cần fix `BUG-CROSS01-02`: khi OTP=666666, backend phải trả sessionStorage `auth-store.userInfo` có field `username` = username thực (không rỗng). AuthGuard dùng `username` check quyền access `/hoi-dap`, `/cau-hinh-he-thong`, v.v.

Khi fix xong: chuyển `test.fixme` → `test()` cho 3 test trên và confirm URL route SCR-VIII-06.

### Unblock 35 backend TC

Phương án A (recommended): Dev cung cấp 3 admin endpoint:
- `POST /admin/sla/seed-hoidap` với body { ma, trang_thai, ngay_tiep_nhan, thoi_han_ngay, is_deleted, muc_canh_bao_sla }
- `POST /admin/sla/run-job` với query `?now=<ISO datetime>` để trigger 1 lần job tại NOW giả lập
- `GET /admin/sla/hoidap/:id` trả về `{ muc_canh_bao_sla, audit_log: [...] }`

Khi có: refactor `data-generator.ts` + tests để gọi endpoint, convert 35 fixme → test() với real assertion.

Phương án B (slow-mode): Không thêm endpoint. Chạy 1 TC thực tế với `test.slow()` + `expect.poll(35 phút)`. Chỉ phù hợp nightly CI.

## Cách chạy

```bash
cd c:/HoaAG/LuatDN5/automation

# Toàn bộ FR
npm run fr-ii-cross-01

# Theo module
npm run test:fr-ii-cross-01:m1      # 2 fixme
npm run test:fr-ii-cross-01:m2      # 4 fixme + 1 UI fixme + 1 route-guard test
npm run test:fr-ii-cross-01:m3m4    # 15 fixme + 1 badge mapping test
npm run test:fr-ii-cross-01:m5      # 3 fixme
npm run test:fr-ii-cross-01:m6      # 11 fixme + 1 UI fixme + 1 MailHog test
npm run test:fr-ii-cross-01:m7      # 3 fixme + 1 UI fixme

# Chỉ tests chạy thật (non-fixme)
npx playwright test --project=fr-ii-cross-01 -g "UI_|MAILHOG|BADGE|ROUTE"
```
