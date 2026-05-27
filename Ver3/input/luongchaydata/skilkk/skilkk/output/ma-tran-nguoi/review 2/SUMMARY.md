# TL;DR — Tóm tắt 1 page

> Deep review 2 file ma trận phân quyền ngày 2026-04-21. Full report: [review-report.md](review-report.md) (2056 dòng).

## Con số

- **184 UC** so sánh | **182 UC có discrepancy** | **1,403 dòng lệch**
- **2 file không thể map 1-1** vì có bản chất khác nhau (UI-level vs Entity-level)

## 3 lỗi lớn nhất cần fix ngay

### 🔴 Lỗi 1 — Ma-tran v2.1 thiếu R cho 10 role trên 13 UC Danh mục

**UC bị ảnh hưởng:** UC99, UC100, UC101, UC102, UC103, UC104, UC105, UC106, UC107, UC110, UC111, UC116, UC117

**Hiện tại Ma-tran ghi:** `QTHT: CRUD` (chỉ có 1 role)

**Thực tế (SRS §3.4.2 DANH_MUC):** `QTHT: CRUD` + `10 role còn lại: R`

**Tại sao?** CB_NV tạo hỏi đáp → chọn lĩnh vực pháp lý từ dropdown → cần R trên DANH_MUC. DN điền form trên Cổng PLQG → chọn loại hình hỗ trợ → cần R trên DANH_MUC. Ma-tran v2.1 quên ghi.

**Fix:** Sửa Ma-tran-Phan-quyen.md section 3.1, thêm ghi chú "Tất cả role khác: R data (qua entity DANH_MUC, dùng cho dropdown)".

---

### 🟡 Lỗi 2 — File mới over-grant CRUD trên 18 UC search/list (thực tế chỉ R)

**UC bị ảnh hưởng:** UC2, UC3, UC4, UC5, UC6, UC7, UC11, UC14, UC21, UC25, UC27, UC29, UC31, UC40, UC48, UC58, UC82, UC165

**Hiện tại File mới ghi:** `CB_NV: CRUD*` (dựa vào entity VU_VIEC / HOI_DAP / ...)

**Thực tế (Ma-tran v2.1):** `CB_NV: R`, `CB_PD: R` — chỉ R thôi

**Tại sao?** File mới heuristic gán entity cho function quá thô. Function "Tìm kiếm vụ việc" dùng entity VU_VIEC nên gán full CRUD*. Nhưng screen tìm kiếm chỉ có button Xem/Tìm, không Create/Delete.

**Fix:** File mới cần override primary_entity cho các UC search + cả FR-01 Dashboard (UC1-9) + FR-11 Báo cáo (UC120-142) → chuyển thành R-only.

---

### 🔴 Lỗi 3 — 38 dòng xung đột DỨT KHOÁT (1 file nói có quyền, file kia nói — không quyền)

**Case nghiêm trọng cần escalate BA:**

| UC | Chức năng | Ma-tran nói | SRS nói | Cần làm |
|----|-----------|-------------|---------|---------|
| UC191 | Đăng ký tài khoản DN | DN: C | DN: — | Verify: DN self-register qua Cổng PLQG (API), không phải CMS |
| UC192 | Đăng nhập VNeID | TVV/CG/NHT: X | TVV/CG/NHT: — | SRS thiếu action "login" — cần bổ sung |
| UC193 | Đăng xuất VNeID | TVV/CG/NHT: X | TVV/CG/NHT: — | Giống UC192 |
| UC194 | Đồng bộ VNeID | Tất cả user đăng nhập: R | Tất cả trừ QTHT: — | Ma-tran over-grant hay SRS thiếu? |
| UC149, UC151, UC153 | API inbound TV Chuyên sâu | Cổng PLQG: W | — | SRS §3.4.2 thiếu hoặc file mới chưa parse |

---

## Pattern đầy đủ (xem full report)

| # | Pattern | UC count | Lỗi ở đâu | Mức độ |
|---|---------|----------|-----------|--------|
| 1 | Danh mục thiếu R | 13 UC | Ma-tran v2.1 | 🔴 Major |
| 2 | Search over-grant CRUD | 18 UC | File mới | 🟡 Medium |
| 3 | Dashboard over-grant | 9 UC | File mới | 🟡 Medium |
| 4 | Báo cáo over-grant CU | 23 UC | File mới | 🟡 Medium |
| 5 | Xung đột nghiêm trọng | ~5 UC | Cả 2 file | 🔴 Major |
| 6 | UC chỉ ở Ma-tran | 3 UC | File mới thiếu | 🔵 Info |
| 7 | UC chỉ ở file mới | 34 UC | Ma-tran v2.1 thiếu | 🔵 Info |
| 8 | SRS deny, Ma-tran allow | 38 dòng | Cần verify | 🔴 Major |

---

## Recommend cho tester

**Dùng file nào khi test?**

| Test scenario | File ưu tiên |
|---------------|--------------|
| "Role X có click được menu Y không?" | **Ma-tran v2.1** (screen-level) |
| "Role X có query được data Z qua API không?" | **File mới permission-matrix-by-role.md** (entity-level) |
| "Role X có CRUD được bản ghi không?" | **Cả 2** — nếu disagree, STOP hỏi BA |

**Xung đột Pattern 5 hay Pattern 8 gặp khi test** → STOP, báo BA, đừng đoán.

---

## File liên quan

- **Full report:** [review-report.md](review-report.md) — Chi tiết từng UC, 2056 dòng
- **File gốc 1 (v2.1):** [../Ma-tran-Phan-quyen.md](../Ma-tran-Phan-quyen.md)
- **File gốc 2 (v3.1):** [../../permission-matrix-by-role.md](../../permission-matrix-by-role.md)
- **SRS source:** [../../../input/srs-v3/srs-v3.md](../../../input/srs-v3/srs-v3.md) §3.4.2
- **Report mapping cũ:** [../report-mapping-2-file-phan-quyen.md](../report-mapping-2-file-phan-quyen.md)

*2026-04-21*
