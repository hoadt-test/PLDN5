# Phase B — TC Result: 05-TC-FR-V.II-11-12-trinh-PD-phe-duyet.md

**Module:** FR-06 Chi trả — W4.2 B5
**Run date:** 2026-05-10
**Tester role:** cb_nv_tw_01 (vai trò DB: CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7)
**Tool:** Chrome DevTools MCP + API direct fetch
**HSCT:** HSCT000068 (CHO_PHE_DUYET → DA_DUYET via PD-002)

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-TRINH-001 | BLOCKED | Cần HSCT DANG_THAM_DINH + ket_qua=DAT — env không có |
| TC-CT-TRINH-002 | BLOCKED | Cần HSCT DANG_THAM_DINH + ket_qua=KHONG_DAT — env không có |
| TC-CT-TRINH-003 | PASS | Force POST `/trinh-phe-duyet` HSCT000068 (DA_DUYET) → 409 ERR-CT-TRINH-01 "Hồ sơ không ở trạng thái DANG_THAM_DINH" ✅ |
| TC-CT-PD-001 | PASS | Section "Phê duyệt hồ sơ" hiện đầy đủ: Info card (Tên DN/Quy mô/Phí TV/Số tiền đề nghị/Số tiền dự tính được duyệt) + form Số tiền duyệt (required *) + Ghi chú phê duyệt + 2 nút "Phê duyệt" + "Trả về thẩm định". Stepper 6 bước hiển thị Phê duyệt active |
| TC-CT-PD-002 | PASS | POST `/phe-duyet` với soTienDuyet=2500000 + version=2 + ghiChuPheDuyet → 200. HSCT000068 transition CHO_PHE_DUYET → DA_DUYET ✅. soTienDuocDuyet: null → 2500000. nguoiDuyetId set, ngayDuyet=NOW(). lichSu thêm 1 record (hanhDong=PHE_DUYET) |
| TC-CT-PD-003 | PASS | POST với body `{}` → 422 "soTienDuyet must be a positive number" + "version must be an integer number" — backend validation hoạt động ✅ |
| TC-CT-PD-004 | BLOCKED | Trả về thẩm định → cần thực hiện trước PD-002. HSCT000068 đã DA_DUYET nên không thể test. Modal "Trả về thẩm định" UI verified trong PD-005/PD-006 |
| TC-CT-PD-005 | PASS | UI: Click "Trả về thẩm định" → Modal hiện. Click "Xác nhận trả về" với textbox empty → "Vui lòng nhập lý do trả về" hiện cảnh báo client ✅ |
| TC-CT-PD-006 | PASS | UI: Nhập "ngắn" (4 ký tự) → "Lý do phải có tối thiểu 10 ký tự" hiện ✅ — khớp BR-FLOW-04 (≥10 ký tự) |
| TC-CT-PD-007 | BLOCKED | Multi-loop trình lại sau trả về — env không có HSCT đã trả về |
| TC-CT-PD-008 | DEFERRED | Cross-cấp DP cần login cb_pd_dp_01 — defer cho B10 batch |
| TC-CT-PD-009 | PASS | POST `/phe-duyet` HSCT000068 (DA_DUYET) lần 2 → 409 ERR-CT-PD-01 "Hồ sơ không ở trạng thái CHO_PHE_DUYET" ✅ |
| TC-CT-PD-010 | DEFERRED | Cần login pure cb_nv_tw_xx không có CB_PD_TW role. cb_nv_tw_01 trong env có cả 2 role → defer |
| TC-CT-PD-011 | DEFERRED | Over-cap so_tien_duyet — HSCT đã DA_DUYET. SPEC-CLARIFY-CT-06 |
| TC-CT-PD-012 | DEFERRED | Zero so_tien_duyet — HSCT đã DA_DUYET. Đã verify backend reject "must be positive number" → 0 sẽ fail validation |
| TC-CT-PD-013 | DEFERRED | Race condition — version field optimistic lock đã có trong API (verified qua param `version` required). Defer test concurrency |
| TC-CT-PD-014 | BLOCKED | Multi-loop reject + duyệt cuối — cần seed history (env không có) |
| TC-CT-PD-015 | DEFERRED | Max length lý do từ chối — SPEC-CLARIFY-CT-07 |

## Tổng kết

- **Total:** 18 TC
- **PASS:** 7 (TRINH-003, PD-001, PD-002, PD-003, PD-005, PD-006, PD-009)
- **BLOCKED:** 5 (TRINH-001/002 + PD-004/007/014)
- **DEFERRED:** 6 (PD-008/010/011/012/013/015)

**Conclusive:** 7/18 = **39% (7 PASS / 0 FAIL / 0 BUG VALID)**

## OBS phát hiện

### OBS-PD-001 (Investigate / data) — Spinbutton "Số tiền duyệt" valuemax=0 do soTienDuocDuyet null

**Severity:** Medium investigate

UI form spinbutton "Số tiền duyệt" có attributes: `value="0" valuemax="0" valuemin="1"` — invalid (max < min), không cho phép user tăng giá trị qua UI.

**Cause:** HSCT000068 seed thiếu workflow đánh giá → soTienDuocDuyet=null. Form FE đặt valuemax=so_tien_duoc_duyet (null fallback 0).

**Workaround:** Backend API `/phe-duyet` accept positive number ANY value → tested PD-002 với 2.500.000 → DA_DUYET ✅ (UI form constraint client-only).

**Recommendation:** FE nên fallback valuemax = soTienDeNghi nếu soTienDuocDuyet null, hoặc disable UI form yêu cầu CB NV/PD nhập tay nhưng cảnh báo. Verify với BA: trường hợp HSCT skip workflow đánh giá có hợp lệ không.

### OBS-PD-002 (Spec compliance / verify pending) — cb_nv_tw_01 có cả 2 role CB_PD_TW + CB_NV_TW

**Severity:** Medium investigate (config issue)

API `/auth/me` cho cb_nv_tw_01 trả về `vaiTro: ["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]`. Theo BR-AUTH-05 separation of duties, CB NV (đề nghị) phải khác người với CB PD (duyệt). cb_nv_tw_01 vừa trình PD vừa duyệt được trên cùng HSCT — vi phạm SoD.

**Verify:** Đây là **users.csv config** (1 user 1 role) vs **DB seed** (3 role assigned). Là setup/seed issue, không phải code bug.

**Test residue:** Role `QA_VT_DEL_TEST_R7` còn sót — theo memory `fr10_w14_phase_b_done_2026-05-09.md` (test residue đã đề cập trong FR-10).

**Recommendation:** 
1. Re-seed DB cho cb_nv_tw_01 chỉ giữ CB_NV_TW (không CB_PD_TW)
2. Xóa role test residue `QA_VT_DEL_TEST_R7`

### OBS-PD-003 (Verify / SRS spec) — lichSu trangThaiTruoc=null sau PD-002

**Severity:** Low (verified — không bug)

POST `/phe-duyet` thành công, lichSu thêm record `{hanhDong: "PHE_DUYET", trangThaiTruoc: null, trangThaiSau: "DA_DUYET"}`.

**Verify SRS local + spec:**
- AUDIT_LOG schema (srs-v3.5:2116-2134) — KHÔNG có `trang_thai_truoc/sau`. Chỉ có `du_lieu_cu/du_lieu_moi` (JSON snapshot).
- HO_SO_CHI_TRA entity — không có field `lichSu`.
- → `lichSu` là computed field UI từ AUDIT_LOG. trangThaiTruoc=null không vi phạm spec.

**Conclusion:** KHÔNG log bug. Per memory `feedback_verify_spec_before_bug.md` — verified spec không yêu cầu trangThaiTruoc NOT NULL.

## Source verification

- **SRS local:** `srs-fr-06-chi-tra-v3.1 md` line 661-769 (UC78 + UC79); `srs-v3.5.md` line 2116-2134 (AUDIT_LOG schema)
- **NotebookLM:** PD-002 happy path verified qua spec local → KHÔNG cần 2-source query (no bug log)
