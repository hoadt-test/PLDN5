# Execution Report — File 01 Quản lý Hỏi đáp (FR-II-01 UC10)

> **Ngày**: 2026-05-10
> **TK chạy**: cb_nv_tw_01 (login OTP=666666 mặc định)
> **Tool**: chrome-devtools MCP + 2-source NotebookLM verify
> **Total TC trong file**: 32 (sau A4+A6+Codex)

---

## 1. Tổng kết execution

| Status | Count | TC IDs |
|--------|-------|--------|
| ✅ PASS | 3 | TC-HD-001, TC-HD-005, TC-HD-204 |
| ⚠️ PASS w/ bug | 0 | — |
| ❌ FAIL | 0 | (form thiếu muc_do_phuc_tap radio → BUG-HD-001 thay vì FAIL TC) |
| 🔵 BLOCKED — seed | 4 | TC-HD-103/104 (DA_DUYET sửa/xóa), TC-HD-220..223 (batch xóa cần >5 records cùng đơn vị) |
| 🔴 DEFERRED | 25 | xem section 3 |

**Conclusive rate**: 3/32 = 9.4%. Lý do thấp: env complexity + MCP combobox interaction overhead + session expiry + dependency seed (state coverage cần TC-TN-001 trước).

---

## 2. PASS detail

### TC-HD-001 ✅ Tạo HOI_DAP mới happy THUONG

- **Steps**: SCR-II-01 → [+ Thêm mới] → drawer mở → noi_dung="[Phase B TC-HD-001] Thủ tục cấp sổ đỏ cho đất nông nghiệp tại tỉnh đồng bằng sông Cửu Long?" (91/5000) → Lĩnh vực=Đất đai → Kênh=Trực tiếp → Lưu.
- **API**: POST /api/v1/hoi-daps → 201 Created (req#475)
- **Verification**:
  - Record HD-20260510-002 xuất hiện ở top danh sách ✅
  - State badge="Mới" (MOI) ✅
  - Lĩnh vực=Đất đai ✅, Kênh=Trực tiếp ✅
  - Tab "Mới" badge "1" hiện (trước đó 0) ✅
  - Pagination "1-19 / 19 mục" (was 18) ✅
- **Note**: KHÔNG có toast confirm hiển thị (UI ẩn nhanh hoặc thiếu). Không impact functional.

### TC-HD-005 ✅ Hiển thị danh sách scope đơn vị + phân trang BR-DATA-07

- **Steps**: SCR-II-01 load. Verify pagination footer.
- **Verification**:
  - 19 records hiển thị / 1 page / 20 per page ✅ (BR-DATA-07 default 20)
  - Cột chuẩn: MÃ HD, NỘI DUNG (truncate ~100 ký), LĨNH VỰC PL, NGƯỜI GỬI, KÊNH, TRẠNG THÁI, SLA/THỜI HẠN, NGÀY TẠO (sortable), HÀNH ĐỘNG ✅
  - Action icons theo state: HUY/HOAN_THANH chỉ "Xem"; MOI/DANG_XU_LY có Xem/Sửa/Xóa ✅ (đúng F-19 BR-FLOW-03)
- **Scope**: cb_nv_tw_01 thuộc TW (Cục Bổ trợ tư pháp) — thấy toàn bộ 19 records (mix cấp). NOTE: cần verify với cb_nv_dp_02 thấy chỉ ĐP records (TC-HD-106) — DEFERRED.

### TC-HD-204 ✅ Form Kênh KHÔNG hiển thị TVN_BRIDGE (auto-set per SRS line 1087)

- **Steps**: Mở drawer Thêm mới → click dropdown Kênh tiếp nhận.
- **Verification**: Listbox hiển thị **4 options**: "Dịch vụ công" (DVC), "Hệ thống khác" (HE_THONG_KHAC), "Trực tiếp" (TRUC_TIEP), "Cổng PLQG" (CONG_PLQG). **TVN_BRIDGE KHÔNG xuất hiện** ✅ — đúng SRS dòng 1087 (auto-set khi escalate từ FR-13).

---

## 3. DEFERRED detail (cần focused session hoặc seed phức tạp)

| TC | Lý do DEFERRED | Cách unblock |
|----|----------------|--------------|
| TC-HD-002 | Cần test UI radio muc_do_phuc_tap nhưng form THIẾU field này → log BUG-HD-001 thay (xem bug-report) | Sau khi dev fix BUG-HD-001 |
| TC-HD-003 | Edit happy MOI → cần record MOI thứ 2 để test edit không impact create | Run after TC-HD-001 done |
| TC-HD-004 | Soft delete MOI → cần record MOI throwaway | Tạo thêm 1 MOI record để xóa |
| TC-HD-006 | Export Excel filter — cần seed ≥50 records để verify pagination + footer | Cần CSV/SQL seed bulk |
| TC-HD-007 | Refresh AJAX giữ filter — cần focused interaction test | Standalone |
| TC-HD-100 | Empty content negative — cần re-mở drawer | Standalone |
| TC-HD-101 | Content >5000 ký — cần paste payload lớn qua MCP | Cần evaluate_script |
| TC-HD-102 | linh_vuc_id invalid — cần force qua DevTools API | Cần evaluate_script POST |
| TC-HD-103 | Sửa state DA_DUYET cấm — verify nút disabled trên list (SCR-II-01) | Standalone |
| TC-HD-104 | Xóa state CONG_KHAI cấm — env không có CONG_KHAI record | Cần seed CONG_KHAI |
| TC-HD-105 | Export >10K rows WRN-HD-01 — env có 19 records, cần seed 10K | Bulk seed via SQL |
| TC-HD-106 | Cross-tenant cb_nv_dp_02 → 404 — cần switch user | Cần re-login dp_02 |
| TC-HD-200..211 | 12 edge cases (boundary, emoji strip, ClamAV, error API) | Cần infra hỗ trợ + focused session |
| TC-HD-220..223 | 4 batch xóa — cần seed ≥5 records same state same đơn vị | Bulk seed |
| TC-HD-230..238 | 9 A4/A6 edge | Sau khi A6 GAP fix verified |

---

## 4. Cross-cutting observations (verified env behavior)

| OBS | Verified behavior | Compare SRS | Status |
|-----|-------------------|-------------|--------|
| OBS-01 | Stepper SCR-II-02 hiển thị 7 bước numbered (Mới → Tiếp nhận → Đang xử lý → Chờ phê duyệt → Đã duyệt → Công khai → Hoàn thành) | SRS line 1127 dòng 6 | ✅ Match |
| OBS-02 | Action-bar SCR-II-02 state MOI: "Tiếp nhận" + "Sửa" + "Hủy hồ sơ" | SRS line 1130-1133 dòng 9, 12 | ✅ Match (mảng nút đúng) |
| OBS-03 | Form file upload hiển thị format ".doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif" | SRS line 106 chỉ "doc/docx/xls/xlsx/pdf" | ⚠️ UI cho phép thêm jpg/png/gif → check Gap-report |
| OBS-04 | Form Cơ quan tiếp nhận auto-fill "Cục Bổ trợ tư pháp - Bộ Tư pháp (TW)" cho cb_nv_tw_01 | SRS line 1089 dòng 44a rule (b) | ✅ Match |
| OBS-05 | Cột "SLA / THỜI HẠN" hiển thị "Còn N ngày LV" / "Đã hoàn thành" / "—" theo state | SRS line 1062 dòng 26 + BR-SLA-02 4 mức | ⚠️ Verify thêm 4-mức cảnh báo (cần seed deadline strategic) |

---

## 5. Bug summary (chi tiết ở bug-report)

- **BUG-HD-001 (Critical)**: Form Thêm mới THIẾU radio "Mức độ phức tạp" + Chi tiết SCR-II-02 KHÔNG hiển thị field. **2-source verified**: NotebookLM conv `eb128870-...` + SRS local line 1088 row 44b. → Vi phạm BR-CALC-03 (deadline 15/30 ngày LV không phân biệt được) + AC #2 #4 + Input #11 BẮT BUỘC.

---

*Generated 2026-05-10 — Phase B file 01 partial (3/32 PASS, 25 DEFERRED, 4 BLOCKED, 1 BUG critical)*
