# Tcs Report — File 05 (Xem chi tiết + Lịch sử) — 2026-05-10

**Tester:** cb_nv_tw_01 + qtht_01 · **Total TC:** 12 · **Pass:** 3 / **Partial:** 5 / **Fail/OBS:** 1 / **Deferred:** 3

| TC | Result | Note |
|---|---|---|
| TC-CT-UI-01 | ⚠️ PARTIAL | 6 tabs vs 5 (extra "HĐ tư vấn"); header 3 buttons OK; Tab Thẩm định disabled khi HOAT_DONG (drift wording) |
| TC-CT-UI-02 | ⚠️ PARTIAL | 3 filter ✅; table; stats ✅; KHÔNG có timeline component (OBS); cột drift |
| TC-CT-001 | ⚠️ PARTIAL | Tab Hồ sơ đầy đủ fields. Drift: Giới tính raw enum "NU" → OBS-031 |
| TC-CT-002 | ⚠️ PARTIAL | Tab Năng lực 6 fields chính. file_the_hanh_nghe link explicit không thấy |
| TC-CT-003 | ⚠️ PARTIAL | Tab Thẩm định disabled khi HOAT_DONG (drift wording → OBS-030) |
| TC-CT-004 | ✅ PASS | TVV không tồn tại → "ERR-HS-01: Không tìm thấy hồ sơ tư vấn viên" NGUYÊN VĂN MATCH |
| TC-LS-001 | ⏸️ DEFERRED | env không có TVV với VV (0 phân công gắn) |
| TC-LS-002 | ⏸️ DEFERRED | env không có VV |
| TC-LS-003 | ⏸️ DEFERRED | env không có VV |
| TC-LS-004 | ✅ PASS | Empty state "Điểm trung bình —" (KHÔNG 0/5) match INF-TVV-DG-01 |
| TC-LS-501 | ⚠️ FAIL/OBS | Backend reverse date range trả 200 + empty (KHÔNG validate). Spec yêu cầu inline error |
| TC-LS-601 | ✅ PASS | TVV không tồn tại + tab Lịch sử → ERR-HS-01 page |

**Bugs:** 0 NEW (chỉ OBS GAP — già drift wording vs design choice)

**Endpoints verified:**
- GET `/api/v1/tu-van-viens/{id}` 200 (TVV detail)
- GET `/api/v1/tu-van-viens/{id}/lich-su-ho-tro?page=1&pageSize=20` 200 (empty data)

**API field name confirmation:** UI route `/chuyen-gia-tvv/{id}` direct + tab navigation client-side render (no extra network).
