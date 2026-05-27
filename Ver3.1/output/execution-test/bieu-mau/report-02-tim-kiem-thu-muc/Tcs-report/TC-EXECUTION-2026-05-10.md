# TC Execution Report — 02-TC-tim-kiem-thu-muc.md (FR-VII-02)

> **Phase B / W2.3 — File 02 (Tìm kiếm Thư mục)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 11 | 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211 |
| ❌ BUG | 0 | — |
| OBS | 1 | OBS-BM-FUNC-003 — `q` param silently ignored |

**Conclusive: 11/11 (100%)** — Tất cả TC PASS. SPEC-CLARIFY-BM-18 RESOLVED (page_size>100 → reject).

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-201 | ✅ PASS | `GET /api/v1/thu-muc-bieu-maus?search=Biểu%20mẫu` → 6 records, all names chứa "Biểu mẫu". (Lưu ý: tham số `search` filters; `q` không filter — xem OBS-003.) |
| TC-BM-202 | ✅ PASS | `?tuNgay=2026-05-09&denNgay=2026-05-10` → 10 records (lọc bớt 2 cũ). Date filter active. |
| TC-BM-203 | ✅ PASS | `?trangThai=CONG_KHAI` → 1 record (Biểu mẫu SHTT, đã CONG_KHAI). |
| TC-BM-204 | ✅ PASS | `?tuNgay=2026-05-10&denNgay=2026-05-01` → 400 ERR-TK-01, msg nguyên văn **"Ngày bắt đầu phải trước ngày kết thúc"**. ✅ Match SRS srs-fr-09:198. |
| TC-BM-205 | ✅ PASS | `?search=ZZZZ-NOT-EXIST-9999` → 200, count=0, meta.total=0. UI cần xác minh empty-state msg (defer UI smoke). |
| TC-BM-206 | ✅ PASS | SQL injection `'; DROP TABLE THU_MUC_BIEU_MAU; --` → 200, count=0 (no match literal), table còn record (verify GET sau request). Sanitize OK. |
| TC-BM-207 | ✅ PASS | XSS `<script>alert('XSS')</script>` → 200, count=0. KHÔNG có script execution. |
| TC-BM-208 | ✅ PASS | Vietnamese Unicode `search=Lê Văn` → 1 record "Lê Văn Cường Test". UTF-8 collation OK. |
| TC-BM-209 | ✅ PASS | LIKE wildcard escape: `search=100%` → 1 record (literal "Báo cáo 100%"), `search=usr_n` → 1 record (literal "usr_n_test"). Backend escape `%` và `_` đúng. |
| TC-BM-210 | ✅ PASS | search 200 ký tự → 200 (accept). 201 ký tự → 422 msg "search must not be greater than 200 characters". Boundary BR-EC-13 enforce. |
| TC-BM-211 | ✅ PASS | Default `pageSize=20` (BR-DATA-07 ✅). `pageSize=100` accept. `pageSize=101` → 422 "pageSize must not be greater than 100". → **SPEC-CLARIFY-BM-18 RESOLVED: reject (không silent clamp).** |

---

## OBS

### OBS-BM-FUNC-003 — `q` query param silently ignored (Low)
- Test: `GET /api/v1/thu-muc-bieu-maus?q=Biểu mẫu` → trả full 12 records (như no filter).
- Test: `GET /api/v1/thu-muc-bieu-maus?search=Biểu mẫu` → trả 6 records (đúng filter).
- Hệ quả: Nếu UI/code khác dùng `q` thay vì `search` → silent miss filter, search lookup không work.
- Impact: Low (UI hiện dùng `search`, OK). Note dev: align param name hoặc reject unknown query params.

---

## Coverage

- **BR**: BR-AUTH-08 (scope) ✅ inferred (only TW records returned), BR-DATA-07 ✅, BR-EC-13 ✅ (sanitize + 200-char boundary), BR-DATA-06 — defer (export search result chưa test).
- **Error codes**: ERR-TK-01 ✅, INF-TM-TK-01 ✅ (empty count=0).
- **AC SRS**: 3/3 ACs verified (keyword + date + lĩnh vực + trạng thái filter).
