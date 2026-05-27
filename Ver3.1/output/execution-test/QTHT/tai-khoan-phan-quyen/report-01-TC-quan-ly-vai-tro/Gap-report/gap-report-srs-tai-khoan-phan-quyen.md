# Gap Report — W1.4 QTHT Tài khoản & Phân quyền

> **Date:** 2026-05-07 · **5 TC files consolidated**

## SPEC-CLARIFY entries

### SPEC-CLARIFY-TKPQ-01: Phân quyền chức năng — matrix vs fine-grained

App design fine-grained 309 permissions thay vì matrix 6 cột spec. Cần BA/PO confirm:
- (A) Update FR-VIII-17 + SCR-VIII-04 theo app reality
- (B) Refactor app

**Cross-ref:** BUG-PQCN-001

### SPEC-CLARIFY-TKPQ-02: Phân quyền dữ liệu — page chung vs per-role

App route `/quan-tri/vai-tro/{id}/phan-quyen-du-lieu` (per-role) thay vì SCR-VIII-05 page chung với role selector. Cần BA confirm design pattern.

### SPEC-CLARIFY-TKPQ-03: System role lock UI

App lock 11 system roles (icon lock, không có button [Sửa]/[Xóa]). SRS không có flag is_system. Có nên flag chính thức trong spec?

### SPEC-CLARIFY-TKPQ-04: Form tạo TK auto-gen password vs manual

App workflow: tạo TK → CHO_KICH_HOAT → email kích hoạt → user đặt MK lần đầu (match FR-VIII-26 v3.1). KHÁC FR-VIII-15 input field "mat_khau" manual.

→ Spec FR-VIII-15 cần update theo workflow v3.1 (auto-gen + activate).

### SPEC-CLARIFY-TKPQ-05: TC file 03 outdated 3-tầng

TC-PQD-001/003/019 ghi cây 3 cấp (TW → BN → ĐP). v3.1 đổi 2 tầng. App đúng v3.1 nhưng TC cần re-write.

→ Phase C re-sync TC file 03 (recommended).

### SPEC-CLARIFY-TKPQ-06: Anti-enumerate echo email

App message echo email user nhập trong response forgot password. Best practice không echo (just "Nếu email đã đăng ký..."). Cần dev review impact timing attack.

## INVALID bugs

(Không có — 4 finding đều VALID/GAP)
