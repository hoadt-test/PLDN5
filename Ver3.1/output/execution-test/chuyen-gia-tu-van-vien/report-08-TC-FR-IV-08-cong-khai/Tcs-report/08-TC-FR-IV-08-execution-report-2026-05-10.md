# Tcs Report — File 08 (Công khai TVV + TC TV) — 2026-05-10

**Tester:** cb_nv_tw_01 · **Total TC:** 18 · **Pass clean:** 3 / **Pass w/ drift:** 3 / **Partial:** 1 / **Fail/BUG:** 1 / **Deferred:** 10

| TC | Result | Note |
|---|---|---|
| TC-CK-UI-01 | ⚠️ PARTIAL | Modal có 2 fields ✅. Title drift; File format pdf/doc/docx/xls/xlsx (drift vs spec PDF only) |
| TC-CK-UI-02 | ⏸️ DEFERRED | Batch action bar visibility |
| **TC-CK-001** | ✅ PASS | Happy POST `/cong-khai` 200, laCongKhai 0→1 |
| **TC-CK-002** | ✅ PASS | CHO_KICH_HOAT công khai → 200 (v3.1 nới BR-PUBLIC-01) |
| TC-CK-003 | ⚠️ PASS w/ minimal drift | TAM_DUNG cố công khai → 409 ERR-STATE-IV-CK-01 NGUYÊN VĂN match (thiếu phần "hoặc tổ chức đang hoạt động") |
| TC-CK-004 | ⚠️ PASS w/ drift | Empty mô tả → UI inline + API 422 "Mô tả công khai không được để trống" (drift NGUYÊN VĂN ERR-CK-02) |
| **TC-CK-005** | ✅ PASS | Hủy công khai POST `/huy-cong-khai` 200, laCongKhai 1→0 |
| TC-CK-006 | ⏸️ DEFERRED | Mock Cổng PLQG retry |
| TC-CK-101 | ⏸️ DEFERRED | TC TV công khai endpoint |
| TC-CK-102 | ⏸️ DEFERRED | TC TV CHO_PHE_DUYET state |
| TC-CK-201 | ⏸️ DEFERRED | Batch công khai 3 |
| TC-CK-202 | ⏸️ DEFERRED | Cổng PLQG public view |
| TC-CK-203 | ⏸️ DEFERRED | VO_HIEU_HOA tự gỡ Cổng |
| TC-CK-204 | ⏸️ DEFERRED | Tab Lịch sử công khai → AUDIT_LOG via FR-VIII-28 |
| TC-CK-301 | ⏸️ DEFERRED | Race vs vô hiệu hóa |
| TC-CK-302 | ⏸️ DEFERRED | API timeout 30s + retry |
| TC-CK-303 | ⏸️ DEFERRED | Batch mixed states |
| **TC-CK-304** | 🚫 **FAIL → BUG-024 Critical (Security)** | Backend KHÔNG sanitize XSS: lưu raw `<a href="javascript:alert(1)"><script>alert(2)</script>`. Vi phạm EC-SEC-06a |

**Bugs:** BUG-CGTVV-024 Critical (Security) — XSS sanitize không enforce server-side

**OBS GAP:**
- OBS-035: Warning text drift modal
- OBS-038: Backend response laCongKhai chỉ trả 2 fields

**Test data:**
- TVV-BTP-TW-0001 (Lý Thị Mười Ba): cong_khai 0→1→0→1 (cleanup needed: set 0)
- mo_ta_cong_khai chứa XSS payload — cần clear
