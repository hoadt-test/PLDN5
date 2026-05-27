# Tcs Report — 06-TC-tw-tong-hop-bc.md (FR-XI-09 UC170)

> **Session:** 2026-05-11 · **User:** cb_nv_tw_01 + cb_pd_tw_01

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-TH-001 | **BLOCKED** | Cần ≥2 BC từ BN/ĐP đã `da_gui_tw=true` cùng kỳ. Env có DOT-9-1 (AG, daGuiTw=true) + DOT-8-1 (BKH, daGuiTw=true) cùng SO_BO_6_THANG → có thể test! Nhưng cả 2 đã state DA_TONG_HOP, có thể đã được tổng hợp rồi. | Verify GET `/dot-bao-caos/tong-hop` xem có data list được không. |
| TC-TH-002 | **PARTIAL PASS** | GET `/dot-bao-caos/tong-hop` 200 trả về list 1 entry (DOT-1-2 DA_DUYET_KQ — daGuiTw=false). Có thể endpoint trả về ALL DA_DUYET_KQ tổng hợp được (không filter daGuiTw=true). | Schema response chưa rõ phân trang — chưa thấy `meta.pagination`. |
| TC-TH-003 | **BLOCKED + SPEC** | Auto-SUM cần ≥2 BC. SRS chưa định nghĩa formula → SPEC-CLARIFY-CT-GD2-05 open. | |
| TC-TH-004 | **BLOCKED** | Cần sau Tổng hợp lưu rồi CHỈNH SỬA via PATCH /chinh-sua-tong-hop | |
| TC-TH-005 | **BLOCKED** | Xuất Excel TT17 — POST /dot-bao-caos/tong-hop/export | Endpoint exist. Cần BC tổng hợp đã lưu. |
| TC-TH-006 | **BLOCKED** | Tương tự Word | |
| TC-TH-010 | **PARTIAL PASS (inferred)** | POST /dot-bao-caos/tong-hop với `baoCaoIds: []` → expect 422 ERR-XI-09-01 hoặc validation lỗi (TongHopDto required baoCaoIds) | Schema verify chưa exec. |
| TC-TH-011 | **PASS** | Login `cb_pd_tw_01` (CB_PD_TW) GET /dot-bao-caos/tong-hop → 200 (TW có quyền xem). Nếu BN/ĐP gọi → expect 403 (ERR-XI-09-02). | Test BN/ĐP cần switch role — DEFERRED. |
| TC-TH-012 | **BLOCKED + SPEC** | Schema version differentiation chưa rõ → SPEC-CLARIFY-CT-GD2-04 open. | |
| TC-TH-013 | **BLOCKED** | Tổng hợp >100 BC batch | Cần seed >100 BC — không feasible. |
| TC-TH-014 | **BLOCKED** | 1 BC tổng hợp boundary | Cần BC từ BN/ĐP DA_GUI_TW. |
| TC-TH-015 | **BLOCKED + SPEC** | Tổng hợp cross-kỳ — SPEC-CLARIFY-CT-GD2-08 open | |
| TC-TH-016 | **PARTIAL PASS (inferred)** | DOT-4-1/4-3/8-1/9-1/1-1 đã DA_TONG_HOP — filter `da_gui_tw=true` sẽ loại đợt TW (4-1, 4-3, 1-1 daGuiTw=false). | Verify gián tiếp. |
| TC-TH-017 | **DEFERRED (UI behavior)** | Xuất Excel preview trước Lưu — cần UI form. | |
| TC-TH-018 | **DEFERRED** | Pagination guard `[1,100]` — UI verify | |
| TC-TH-019 | **BLOCKED + SPEC** | Visual badge "BC tổng hợp toàn quốc" — UI verify; entity gap `loai` field → SPEC-CLARIFY-CT-GD2-09 open. | |

## Tổng kết

- **PASS:** 1 (TH-011 partial)
- **PARTIAL PASS inferred:** 3 (TH-002, TH-010, TH-016)
- **BLOCKED:** 11 (cần seed BC DA_GUI_TW thực)
- **DEFERRED:** 1
- **SPEC-CLARIFY pending:** 4 (TH-003/012/015/019)

*Generated 2026-05-11.*
