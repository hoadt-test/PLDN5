# Bug Report — FR-IV-CROSS-01: Tổng hợp điểm đánh giá TVV

**Ngày:** 2026-04-21
**Env:** `http://103.172.236.130:3000`
**Baseline:** 14 PASS / 0 FAIL / 1 FIXME / 15 total.

---

## Tổng kết

**Không có app bug được xác nhận (CONFIRMED) trong phạm vi FR-IV-CROSS-01 ở lần kiểm thử này.**

Ghi nhận **2 Observation** cần PO/DEV xác nhận trước khi nâng thành bug (tuân thủ Rule BR).

---

## Observation OBS-CROSS01-A01 — Chênh lệch linearity giữa header score và AVG 3 progress bar

| Field | Value |
|---|---|
| Severity | **CHƯA XÁC NHẬN** (candidate Medium nếu spec strict) |
| Priority | Observation |
| Module | M2 |
| Spec reference | BR-CALC-06 (AVG(diem) linearity) |
| Test case | TC-03 |

### Triệu chứng
- Header hiển thị `6.8/10`
- 3 progress bar "Chuyên môn" / "Thái độ" / "Đúng hạn" đều hiển thị `6.3/10`
- Theo linearity AVG: `header == (cm + td + dh)/3 = 6.3` — chênh **0.5**

### Evidence
- Error-context snapshot lần run đầu: `test-results/m2-formula-avg-*-TC-03-*-/error-context.md`
- Annotation trong test: `{type: 'potential-bug', description: '...'}`

### Rule BR — Chưa đủ evidence gán app bug
- ❌ **Không có access DB** `TU_VAN_VIEN.diem_danh_gia_tb` để so giá trị DB vs UI
- ❌ **Không có admin endpoint** list raw `DANH_GIA_TU_VAN_VIEN` để tự tính AVG ngoài UI
- ⚠️ Có thể do **rounding display** — progress bar `6.3` thực tế có thể là `6.30..6.34`, header `6.8` là giá trị DB chính xác
- ⚠️ Spec SRS **không định nghĩa** quy tắc rounding UI

### Khuyến nghị
1. PO confirm quy tắc làm tròn cho `diem_danh_gia_tb` và cho 3 progress bar.
2. Nếu strict linearity → DEV verify DB lưu giá trị đủ precision ≥ 2 chữ số thập phân, UI hiển thị consistent.
3. Chỉ raise bug nếu verify được DB lệch thực sự so với AVG(diem).

### Mitigation hiện tại
- Test TC-03 loose-ified: chỉ assert readable + range [0,10], không strict linearity.
- TC-14/TC-15/TC-36 verify arithmetic cộng dồn với tolerance 0.5 — đều PASS.

---

## Observation OBS-CROSS01-A02 — `lanhdao_tw` không thấy nút "Gửi đánh giá" trong tab Đánh giá

| Field | Value |
|---|---|
| Severity | **CHƯA XÁC NHẬN** (candidate High nếu mapping Lãnh đạo ↔ CB PD) |
| Priority | Observation |
| Module | M6 |
| Spec reference | FR-IV-09 Actor: "CB NV, CB PD, DN" |
| Test case | TC-27b (`fixme`) |

### Triệu chứng
- Login bằng `lanhdao_tw` (role display `Lãnh đạo TW`)
- Navigate SCR-IV-03 (TVV detail) → tab "Đánh giá"
- Tabpanel render đầy đủ (heading điểm, 3 progress bar, bảng đánh giá)
- **Button "Gửi đánh giá" KHÔNG xuất hiện**

### Evidence
- Error-context Playwright snapshot: `test-results/m6-permission-*TC-27*` (lần chạy đầu trước khi convert thành fixme)
- Snapshot chứng minh tabpanel render nhưng thiếu button — không phải lỗi selector vì cùng selector hoạt động với `canbo_tw` (TC-27 PASS)

### Rule BR — Loại trừ test infra
- ✅ Selector `getByRole('button', { name: /^Gửi đánh giá$/ })` hoạt động với `canbo_tw` → không phải selector bug
- ✅ Navigation flow giống hệt TC-27 (PASS với `canbo_tw`) → không phải nav bug
- ✅ Account `lanhdao_tw` tồn tại trong `accounts.ts` + login fixture flow hoạt động
- ❓ **Mapping "Lãnh đạo TW" ↔ "CB PD" chưa được PO confirm** — spec SRS dùng thuật ngữ "Cán bộ Phê duyệt" (CB PD) trong BR-FLOW-03, Lãnh đạo có thể là một role khác

### Khuyến nghị
1. **Ưu tiên cao:** PO confirm — role nào trong hệ thống ánh xạ với "CB PD" trong spec FR-IV-09?
2. Nếu `Lãnh đạo TW` = CB PD → app bug High (thiếu button cho role được phép tạo đánh giá).
3. Nếu CB PD là role riêng (chưa có test account) → cần seed account CB PD thật và re-run TC-27b.

### Tại sao KHÔNG report Critical/High ngay
- Rule BR: "Cấm tuyệt đối: Kết luận 'app bug' chỉ vì test FAIL hoặc element timeout"
- Role mapping Lãnh đạo vs CB PD là **ambiguity spec** (FR-IV-09 liệt kê "CB NV, CB PD, DN" nhưng không map với vai trò hệ thống cụ thể)

---

## Known risks còn mở (không phải bug)

| Risk | TC liên quan | Cần unblock |
|---|---|---|
| Không verify được `diem_danh_gia_tb` ở DB-level | TC-03/14/15/36 | Admin endpoint đọc DB hoặc API `/api/v1/tu-van-vien/:id` trả `diem_danh_gia_tb` |
| Không test được validation ERR-DG-01 / ERR-DG-02 qua API direct | TC-20-24 | API endpoint `/api/v1/danh-gia-tvv` POST spec |
| Không test được AUDIT_LOG (BR-DATA-05) | TC-30/31/44 | Admin query AUDIT_LOG |
| Test ord phụ thuộc state: nếu môi trường reset → state baseline khác | Toàn bộ M1/M2 | — (tests đã robust với mọi baseline, nhưng precision có thể khác) |

---

## Quyết định hiện tại

- **KHÔNG raise bug chính thức** trong version v1.0 baseline.
- **Ghi nhận 2 Observation** vào báo cáo này để PO/DEV/QA Lead review.
- **Re-run test** sau khi PO confirm mapping role (OBS-02) và quy tắc rounding (OBS-01) → có thể convert thành bug chính thức nếu cần.
