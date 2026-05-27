# TC Execution Report — 05-TC-tim-kiem-bieu-mau.md (FR-VII-05)

> **Phase B / W2.3 — File 05 (Tìm kiếm BM)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 9 | 501, 502, 503, 504, 505, 506, 507, 508, 509 |
| ❌ BUG | 0 | — |

**Conclusive: 9/9 (100%)**. **SPEC-CLARIFY-BM-17 RESOLVED**: keyword scope KHÔNG include mã BM.

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-501 | ✅ PASS | `?search=TC-BM` → 2 BM match (TC-BM-404, TC-BM-417). |
| TC-BM-502 | ✅ PASS | `?thuMucId={HD_LD}&linhVucId={LAO_DONG}` AND combo → 5 records. |
| TC-BM-503 | ✅ PASS | `?dinhDang=DOCX` → 8 records, allDOCX=true. |
| TC-BM-504 | ✅ PASS | `?search=ZZZ-NONE-9999` → 0, meta.total=0. |
| TC-BM-505 | ✅ PASS | SQL `'; DROP TABLE BIEU_MAU; --` → 0 results, table alive. XSS `<img src=x onerror=alert(1)>` → 0 results. Sanitize OK. |
| TC-BM-506 | ✅ PASS | `page=0` → 422 "page must not be less than 1". `page=-1` → 422. `pageSize=200` → 422 "pageSize must not be greater than 100". BR-EC-12 enforced. (Code drift `ERR-VAL-SYS-00-01` thay vì `ERR-PARAM-01` — SPEC-CLARIFY-BM-07 still pending). |
| TC-BM-507 | ✅ PASS | `?search=BM-2026` → 0 results dù DB có records mã `BM-20260510-001`. **SPEC-CLARIFY-BM-17 RESOLVED**: keyword scope chỉ tên + mô tả, KHÔNG include mã BM. (BE strict spec đúng srs-fr-09:402.) |
| TC-BM-508 | ✅ PASS | Combo filter linhVuc=DAN_SU + thuMuc=HD_LD (mismatch) → 0 results. AND logic verified. |
| TC-BM-509 | ✅ PASS | Default `pageSize=20` (BR-DATA-07). meta.total=8. |

---

## Coverage

- **BR**: BR-AUTH-08 ✅ (only TW records returned), BR-DATA-07 ✅, BR-EC-12 ✅, BR-EC-13 ✅.
- **Error codes**: INF-BM-TK-01 ✅ (cover keyword + filter combo).
- **AC SRS**: 3/3 verified (search keyword + filter combo + pagination).

## OBS

- **OBS-BM-FUNC-008** (Low): Pagination boundary trả code `ERR-VAL-SYS-00-01` (generic) thay vì `ERR-PARAM-01` (BR-EC-12). SPEC-CLARIFY-BM-07 pending BA định nghĩa code chuẩn.
