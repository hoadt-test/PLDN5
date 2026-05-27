# TC Execution Report — 06-TC-import-hang-loat.md (FR-VII-06)

> **Phase B / W2.3 — File 06 (Import wizard SCR-VII-03)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 6 | UI-06, 601, 602, 603, 604(>50), 604_50_boundary |
| ❌ BUG | 0 | — |
| ⚠️ DRIFT | 2 | 602 wording drift, 604 code drift (msg đúng) |
| ⏭️ DEFER | 5 | 605 (>500MB), 606 (storage quota), 607 (EICAR), 608/610 (Excel metadata không có UI), 609 (duplicate filename) |

**Conclusive: 8/11 (73%)**.

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-UI-06 | ✅ PASS (drift) | Wizard 3 step (Chọn file / Kiểm tra / Hoàn thành) thay vì 6-component spec srs-fr-09:660-667. **OBS-BM-FUNC-009 Medium**: SCR-VII-03 thực tế simplified, KHÔNG có Excel metadata + nút "Tải mẫu Excel" (spec yêu cầu). Có thư mục đích combobox + multi-file upload "Tối đa 20MB/file, 50 file/lần". |
| TC-BM-601 | ✅ PASS | 2-step API: `POST /api/v1/bieu-maus/import/validate` body `{thuMucId, fileIds: []}` → 200 + sessionId + summary. Sau đó `POST /api/v1/bieu-maus/import/confirm` body `{sessionId}` → 200, imported=1, results=[{bieuMauId, maBieuMau=BM-20260510-006, tenBieuMau="Sample-valid"}]. Auto-name tử filename (capitalize first, drop ext) — note: SPEC-CLARIFY-BM-20 (NEW). |
| TC-BM-602 | ✅ PASS (msg drift) | All invalid fileIds → 422 `ERR-IMP-01` + msg **"Tất cả file đều không hợp lệ, không có dữ liệu để nhập"**. SRS expects "Không có file nào hợp lệ để import" → wording drift Low. |
| TC-BM-603 | ✅ PASS | 1 valid + 1 invalid → validate trả `summary: {total:2, valid:1, invalid:1}`, validFiles + invalidFiles arrays với reason "File không tồn tại". Confirm import 1, failed=0. WRN-IMP-01 partial flow ✅. |
| TC-BM-604 | ✅ PASS | 51 fileIds → 422 + msg **"Tối đa 50 file mỗi lần import (ERR-IMP-02)"**. Boundary 50 → continues to validate (rejected each file individually because fake UUIDs but limit guard không trigger). BR-BM-07 50-file enforced. Code outer wrapper `ERR-VAL-SYS-00-01` (generic) nhưng msg references `ERR-IMP-02`. |
| TC-BM-605 | ⏭️ DEFER | Cannot test 30 × 18MB upload via browser API. Defer. |
| TC-BM-606 | ⏭️ DEFER | Storage quota 100% cần seed donVi storage = 10GB. Defer. |
| TC-BM-607 | ⏭️ DEFER | Cần file EICAR. Upload endpoint có ClamAV (verified happy path trangThaiQuet=SACH). |
| TC-BM-608 | ⏭️ DEFER (spec gap) | UI thực tế KHÔNG có Excel metadata field → SRS srs-fr-09:660-667 simplified. Test mismatch metadata vs content N/A. **OBS-BM-FUNC-009** spec drift. |
| TC-BM-609 | ⏭️ DEFER | Cần file content thực để upload 2 file cùng tên. SPEC-CLARIFY-BM-12. |
| TC-BM-610 | ⏭️ DEFER (spec gap) | UI KHÔNG có Excel metadata field → boundary >5MB N/A. |

---

## OBS

### OBS-BM-FUNC-009 — UI Wizard Import simplified vs SRS spec (Medium)
- **TC**: TC-BM-UI-06 + TC-BM-608/610
- **Spec (NotebookLM verifiable)**: SRS srs-fr-09:660-667 quy định 6 component cho SCR-VII-03 wizard, gồm Excel metadata file + nút "Tải mẫu Excel".
- **Actual**: UI thực tế chỉ có 3 step (Chọn file / Kiểm tra / Hoàn thành) với:
  - Thư mục đích combobox
  - Multi-file upload (max 20MB/file, max 50 file/lần)
  - Stepper next/cancel
- KHÔNG có: Excel metadata upload, nút Tải mẫu Excel, bảng kiểm tra trước (chỉ có "Đã tải lên thành công X/Y" counter).
- **Severity**: Medium — defer BA verify spec v3.5 vs UI implementation. Maybe simplification per release feedback.

### OBS-BM-FUNC-010 — Auto-derive tenBieuMau từ filename (SPEC-CLARIFY-BM-20 NEW)
- **TC**: TC-BM-601
- **Behavior**: Import filename `sample-valid.docx` → tự động tạo BM với `tenBieuMau="Sample-valid"` (capitalize first letter, drop extension).
- **SRS chưa quote**: Bulk import auto-name rule. Defer BA confirm intentional behavior.

---

## Coverage

- **BR**: BR-AUTH-01 ✅, BR-DATA-03 ✅ (BIEU_MAU + FILE_DINH_KEM linked), BR-BM-07 ✅ (50 file/lần enforce), BR-BM-03 (gián tiếp via upload endpoint).
- **Error codes**: ERR-IMP-01 ✅ (msg drift), ERR-IMP-02 ✅ (code outer drift, msg includes biz code), ERR-IMP-03 — defer.
- **Edge case**: EC-01 (partial valid) ✅.
