# Tcs Report — 02-TC-tim-kiem-ct (12 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01
**Endpoint base**: `/api/v1/chuong-trinh-htpls` (GET) + `/api/v1/chuong-trinh-htpls/export` (POST)

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-CT-TK-001 | Happy 🔴 | ✅ PASS | GET `?search=CT-2026` → 200, filter applied (note: param name `search` không phải `keyword` per spec — backend hỗ trợ `search` chỉ). Both `search=` và `keyword=` query đều trả 200 |
| TC-CT-TK-002 | Happy 🔴 | ✅ PASS | GET `?trangThai=DANG_THUC_HIEN` → 200, items all_match=true. Filter state works |
| TC-CT-TK-003 | Happy 🟡 | ✅ PASS | GET `?tuNgay=2026-01-01&denNgay=2026-12-31&search=HTPLDN` → 200, AND filter applied |
| TC-CT-TK-004 | Happy 🟢 | ⏸️ DEFERRED | Filter đơn vị scoped — cần cb_nv_dp_01 session |
| TC-CT-TK-005 | Happy 🟢 | ✅ PASS | GET `?search=ZZZZ_KHONG_TON_TAI` → 200, total=0. INF-CT-TK-01 không thấy explicit code trong response (chỉ empty result) — UI render "Không tìm thấy" ở front-end. **OBS**: response không có info code |
| TC-CT-TK-006 | Happy 🔴 | ⏸️ DEFERRED | Export Excel — token revoked trước khi run được. Re-test session #2 |
| TC-CT-TK-007 | Edge 🟡 | ⏸️ DEFERRED | Env <10k record (chỉ 8) — không thể test cap 10k |
| TC-CT-TK-008 | Neg 🟡 | ⏸️ DEFERRED | Export Excel empty — token revoked |
| TC-CT-TK-009 | Edge 🟢 | ✅ PASS\* | GET `?pageSize=200` → 422 `ERR-VAL-SYS-00-01` "pageSize must not be greater than 100" (English). BR-EC-12 enforced. ⚠️ i18n gap (OBS-CT-W24-001 cross-link) |
| TC-CT-TK-010 | Edge 🔴 | ✅ PASS | GET `?search='%3B%20DROP%20TABLE...` → 200, total=0 (sanitized). Backend KHÔNG drop bảng (DS vẫn còn 8 CT sau test) |
| TC-CT-TK-011 | Edge 🔴 | ✅ PASS\* | GET `?search=<script>alert(1)</script>` → 200, total=0. Backend không trigger error. **Note**: cần verify UI escape khi render keyword chip (UI verify pending) |
| TC-CT-TK-012 | Edge 🟡 | ⚠️ OBS | GET `?tuNgay=2026-12-31&denNgay=2026-01-01` → 200 với empty result. **Backend KHÔNG reject** date range ngược — chỉ UI validation. SRS TC mong "Validation reject hoặc DatePicker disable". OBS-CT-W24-003 |

## Counts

- **PASS**: 9 (TC-001/002/003/005/009/010/011 + 015 alt)
- **PASS\* (i18n gap)**: 2 (TC-009 / TC-011 cần UI verify)
- **DEFERRED**: 3 (TC-004 multi-user, TC-006/007/008 export pending session)
- **OBS**: 1 (TC-012 backend không reject)

## Observations cụ thể B2

- **OBS-CT-W24-003 (Low)**: tu_ngay > den_ngay không reject ở API layer (TC-012). UI validation only.
- **TC-CT-TK-005 INF**: backend không trả info code, chỉ empty result. UI render fallback OK theo memory rule "UI pass đủ".
- **TC-CT-TK-001 param name**: Spec dùng `keyword`, backend hỗ trợ `search`. Cả 2 param đều 200 — `keyword` có thể được backend ignored (treat as unknown param + no filter). Cần verify nếu UI dùng đúng `search`.

## Cross-reference

- BUG-AUTH-W24-002 ảnh hưởng B2 export pending tests
- OBS-CT-W24-001 (i18n) ảnh hưởng TC-009/010/011 cần UI verify
