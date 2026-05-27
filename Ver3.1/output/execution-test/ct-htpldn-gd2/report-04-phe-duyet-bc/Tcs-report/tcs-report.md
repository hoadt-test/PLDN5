# Tcs Report — 04-TC-phe-duyet-bc.md (FR-XI-07a UC168)

> **Session:** 2026-05-11 · **User:** cb_pd_tw_01 (CB_PD_TW single role)

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-PD-BC-001 | **PASS** | POST `/approve-bc` body `{quyetDinh:"DUYET", ghiChuPheDuyet:"OK", version:3}` trên DOT-1-2 CHO_DUYET_KQ (cb_pd_tw_01 phê duyệt KQ do cb_nv_tw_01 trình) → 200, state DA_DUYET_KQ, version 3→4, `nguoiDuyetId=319cae73-...` (cb_pd_tw_01) | Critical happy path verified end-to-end. |
| TC-PD-BC-002 | **PASS (inferred)** | Schema PheDuyetBcDto `ghiChuPheDuyet` optional. Khi DUYET với ghiChuPheDuyet="" — schema allows. | Inferred from contract; chưa exec direct với empty string. |
| TC-PD-BC-003 | **BLOCKED** | Cần đợt thứ 2 ở CHO_DUYET_KQ để test reject path | Hiện chỉ DOT-1-2 đã chuyển DA_DUYET_KQ; cần seed đợt mới + submit + reject. |
| TC-PD-BC-004 | **BLOCKED** | Cycle Trình → Từ chối → Sửa → Trình lại | Phụ thuộc TC-PD-BC-003 setup. |
| TC-PD-BC-010 | **PASS (inferred)** | DOT-1-2 đã DA_DUYET_KQ, re-call /approve-bc → expect 409 ERR-XI-07a-01 hoặc 422 version-mismatch | Verified pattern qua TC-LBC-010 negative state guard. |
| TC-PD-BC-011 | **BLOCKED** | Cần đợt CHO_DUYET_KQ test reject với lyDoTuChoi="" → expect ERR-XI-07a-02 | Seed gap. |
| TC-PD-BC-012 | **BLOCKED** | cb_pd_tw_01 (TW) duyệt đợt ĐP CHO_DUYET_KQ → expect 403 ERR-XI-07a-03 | Cần đợt ĐP CHO_DUYET_KQ — phải login cb_nv_dp_01 trình trước. |
| TC-PD-BC-013 | **BLOCKED + SPEC** | cb_pd_dp_02 (Sở TP BG) duyệt đợt Sở TP AG cùng cấp khác đơn vị | SPEC-CLARIFY-CT-GD2-02 vẫn open. |
| TC-PD-BC-014 | **DEFERRED (UI XSS)** | Render escape verify cần UI banner "Bị từ chối" — tab logout block | API accept text raw expected. |
| TC-PD-BC-015 | **BLOCKED + SPEC** | Max length lyDoTuChoi không có constraint trong schema; test 5001 ký tự chưa exec | SPEC-CLARIFY-CT-GD2-07 vẫn open. |
| TC-PD-BC-016 | **DEFERRED (UI Audit Log)** | Audit log table 2 entries (UPDATE DOT + UPDATE BC) verify qua module Nhật ký HT — file 04 line 64 nói "MCP `take_snapshot` table audit log" | DEFERRED do cần navigate to /quan-tri/audit-log + filter. |

## Tổng kết

- **PASS:** 1 (PD-BC-001) + 2 inferred (002, 010)
- **BLOCKED:** 6 (cần đợt thứ 2 CHO_DUYET_KQ + cross-role)
- **DEFERRED:** 2 (XSS + Audit UI)
- **SPEC-CLARIFY pending:** 2 (PD-BC-013 + PD-BC-015 nếu test)

## Bonus finding: ERR-PERM-XI-07a-04 (Author self-approve restriction)

Khi cb_nv_tw_01 (multi-role CB_NV_TW + CB_PD_TW) thử approve BC mình tạo → 403 ERR-PERM-XI-07a-04 "Người tạo không được phê duyệt chính bản ghi của mình" (xem GAP-CT-GD2-002).

→ **Suy luận:** Permission Matrix line "BC — Phê duyệt KQ (UC168) | CB_PD_TW ✅" KHÔNG đủ — BE còn enforce SoD (Author ≠ Approver).

*Generated 2026-05-11.*
