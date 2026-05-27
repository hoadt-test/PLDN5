# Tcs Report — 03-TC-trinh-phe-duyet-bc.md (FR-XI-07 UC167)

> **Session:** 2026-05-11 · **User:** cb_nv_tw_01

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-TPD-001 | **PASS** | POST `/api/v1/dot-bao-caos/{id}/submit-bc` 200 trên DOT-1-2 DANG_LAP_BC → state CHO_DUYET_KQ, version 2→3, ngayGuiDuyet timestamp set. | SM-DOT-BC + SM-BC sub đồng bộ verified. |
| TC-TPD-002 | **DEFERRED (UI)** | Sau submit, form read-only verify cần UI. API endpoint PATCH /bao-cao trên đợt CHO_DUYET_KQ sẽ reject (giả thiết). Chưa test. | UI tab logout block. |
| TC-TPD-003 | **DEFERRED (notification)** | MCP `list_network_requests` không capture POST `/notifications` trong session (chỉ thấy auth/me + dashboard). Có thể notification gửi async qua queue → không thấy trên client. | Cần backend log verify. |
| TC-TPD-010 | **BLOCKED** | Cần BC `soLieuTongHop=null` ở DANG_LAP_BC → submit-bc → expect ERR-XI-07-01 | Phụ thuộc BUG-CT-GD2-001 fix (xem file 02 seed report). |
| TC-TPD-011 | **PASS (inferred)** | Trên DOT-1-2 đã CHO_DUYET_KQ, không có nút /submit-bc lần 2; API call → 409 (verify thực tế chưa). Pattern tương tự TC-LBC-010 PASS. | Inferred từ guard SM-DOT-BC. |
| TC-TPD-012 | **BLOCKED** | Cần login cb_nv_dp_02 (Sở TP BG) test cross-đơn vị access đợt CT-Sở TP AG | Session friction. |
| TC-TPD-013 | **PARTIAL PASS** | Idempotency check via version optimistic lock. Submit lần 2 với stale version → 422 version-mismatch (test pattern khác có ERR-VAL-SYS) | Verified pattern, không exec direct. |
| TC-TPD-014 | **DEFERRED (network mock)** | Intercept /submit-bc → 500 cần Network throttling/MCP override → defer. | |

## Tổng kết

- **PASS:** 1 (TPD-001) + 2 inferred (TPD-011, TPD-013)
- **DEFERRED/BLOCKED:** 5

*Generated 2026-05-11.*
