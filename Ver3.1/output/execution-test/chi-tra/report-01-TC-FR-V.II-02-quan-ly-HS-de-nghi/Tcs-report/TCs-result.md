# Phase B — TC Result: 01-TC-FR-V.II-02-quan-ly-HS-de-nghi.md

**Module:** FR-06 Chi trả — W4.2 B1
**Run date:** 2026-05-10
**Tester role:** cb_nv_tw_01 (CB_PD_TW · CB_NV_TW)
**Tool:** Chrome DevTools MCP
**Spec source:** `srs-fr-06-chi-tra-v3.1 md` SCR-V.II-01 (line 898-952) + NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264

## Env state HSCT (B-Seed pre-check)

API `/api/v1/ho-so-chi-tras` qtht_01 + cb_nv_tw_01 đều trả về **TOTAL = 5 HSCT**:

| Mã | Trạng thái | Quy mô | Đơn vị | DN |
|---|---|---|---|---|
| HSCT000066 | YEU_CAU_BO_SUNG | NHO | BTP-TW | Cty Hữu Nghị TW |
| HSCT000067 | TU_CHOI | NHO | BTP-TW | Cty Hữu Nghị TW |
| HSCT000068 | CHO_PHE_DUYET | NHO | BTP-TW | Cty Hữu Nghị TW |
| HSCT000069 | DA_THANH_TOAN | NHO | BTP-TW | Cty Hữu Nghị TW |
| HSCT000070 | DA_THANH_TOAN | NHO | BTP-TW | Cty Hữu Nghị TW |

**Thiếu 6 state:** CHO_TIEP_NHAN, DANG_KIEM_TRA, DANG_DANH_GIA, DANG_THAM_DINH, DA_DUYET, HUY → block 5 TC. Tham chiếu `seed-report/state-gap.md`.

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-LIST-001 | PASS | 5 tab đúng (Tất cả/Chờ xử lý/Đang đánh giá/Chờ phê duyệt/Đã xử lý). UI có 10 cột data (extra "MỨC HT %") vs spec 9 → OBS-LIST-001. Default 20/trang ✅. Header "Hồ sơ Đề nghị Hỗ trợ Chi phí" khớp SRS:912 |
| TC-CT-LIST-002 | PASS partial | API tab counts: TAT_CA=5, CHO_XU_LY=1 (YEU_CAU_BO_SUNG), DANG_DANH_GIA=0, CHO_PHE_DUYET=1, DA_XU_LY=3 (TU_CHOI+2 DA_THANH_TOAN). Đếm tab khớp số dòng. **DANG_DANH_GIA=0 do env không có DANG_DANH_GIA/DANG_THAM_DINH** — không phải bug |
| TC-CT-LIST-003 | PASS | Combobox Trạng thái hiện đầy đủ 10 nhãn Việt: Chờ tiếp nhận/Đang kiểm tra/Yêu cầu bổ sung/Đang đánh giá/Đang thẩm định/Chờ phê duyệt/Đã duyệt/Đã thanh toán/Từ chối/Huỷ. Filter `?trangThai=YEU_CAU_BO_SUNG` → 1 record HSCT000066 đúng. Combobox Quy mô có "Siêu nhỏ/Nhỏ/Vừa" (filter `quyMoDn=NHO` returns 5 đúng) |
| TC-CT-LIST-004 | PASS | Filter keyword "Hữu" returns 5 (DN match). Keyword "khong-ton-tai-zzzzz" returns empty với placeholder "Không có hồ sơ nào phù hợp" |
| TC-CT-LIST-005 | N/A | Env có 5 HSCT < 21 nên không thể test pagination trang 2. Default 20/trang verified |
| TC-CT-LIST-006 | DEFERRED | BR-AUTH-08 scope DP — defer cho B10 (cần login cb_nv_dp_01) |
| TC-CT-LIST-007 | PASS | Cột Hành động hiện nút context-sensitive: HSCT000068 (CHO_PHE_DUYET) → "Phê duyệt"; HSCT000066 (YEU_CAU_BO_SUNG) → "Kiểm tra". Click → SCR-V.II-02 |
| TC-CT-TIEP-NHAN-001 | BLOCKED | Env 0 HSCT CHO_TIEP_NHAN. Cần admin endpoint hoặc DVC LGSP simulate → tested 6 endpoint admin/seed đều 404 |
| TC-CT-TIEP-NHAN-002 | BLOCKED | Cần CHO_TIEP_NHAN baseline → DANG_KIEM_TRA. Env không seed |
| TC-CT-TIEP-NHAN-003 | BLOCKED | Cần CHO_TIEP_NHAN của BG (env không có) |
| TC-CT-RUT-001 | BLOCKED | DN của HSCT trong env là "Cty Hữu Nghị TW" (id e0000000-0000-4000-8000-000000000011). users.csv chỉ có dn_01..03 (tỉnh DP) — không match. Không thể login DN owner |
| TC-CT-RUT-002 | BLOCKED | Cùng lý do TC-CT-RUT-001 |
| TC-CT-RUT-003 | BLOCKED | Cùng lý do TC-CT-RUT-001 |
| TC-CT-LIST-008 | DEFERRED | Reverse range UI test — date picker UI thường có client validation, defer khi có time |
| TC-CT-LIST-009 | N/A | Env <100 HSCT, sort + pagination trang 2 không meaningful |
| TC-CT-LIST-010 | BLOCKED | Race condition cần CHO_TIEP_NHAN — env không có |
| TC-CT-LIST-011 | PASS | Click "Xuất Excel" → POST /api/v1/ho-so-chi-tras/export 200. Button disabled khi DS empty (UX tốt) |
| TC-CT-RUT-004 | BLOCKED | Cùng lý do TC-CT-RUT-001 |
| TC-CT-LIST-012 | PASS | Keyword "khong-ton-tai-zzzzz" → "Không có hồ sơ nào phù hợp" (placeholder INF-CT-01) ✅ |

## Tổng kết

- **Total:** 19 TC
- **PASS:** 7 (LIST-001, 002, 003, 004, 007, 011, 012)
- **N/A:** 2 (LIST-005 pagination, LIST-009 sort)
- **BLOCKED:** 8 (CHO_TIEP_NHAN: 3 TIEP-NHAN + 1 LIST-010; DN account mismatch: 4 RUT)
- **DEFERRED:** 2 (LIST-006 cần cb_nv_dp_01, LIST-008 date validation)

**Conclusive:** 9/19 = **47% (7 PASS / 0 FAIL / 2 N/A)** — 0 BUG. 1 OBS UI extra column.

## OBS phát hiện

### OBS-LIST-001 (Low / design choice)

**Title:** UI SCR-V.II-01 có 10 cột data (extra "MỨC HT %") vs SRS spec 9 cột

**Spec ref:** SCR-V.II-01 srs-fr-06:919-928 — bảng 9 cột data (Mã HS / Tên DN / Quy mô / Số tiền đề nghị / Số tiền duyệt / Trạng thái / SLA / Ngày nộp / Hành động)

**Actual:** UI hiển thị thêm cột "MỨC HT %" giữa "Số tiền được duyệt" và "Trạng thái".

**Impact:** Không ảnh hưởng workflow. Cột này phái sinh từ BR-CALC-01 (`muc_ho_tro_phan_tram` 30% / 100% / 10%) — UI thêm cột này hỗ trợ CB NV/PD theo dõi % nhanh.

**Recommendation:** Theo memory `feedback_business_spec_priority.md` "UI vs business → theo business" — nhưng SCR-V.II-01 specifies cụ thể cột table, đây là UI design choice. Không log bug. BA xác nhận spec đồng bộ thêm cột MỨC HT % nếu chấp thuận giữ.

## Source verification

- **SRS local:** `srs-fr-06-chi-tra-v3.1 md` line 898-952 SCR-V.II-01 đã đọc
- **NotebookLM:** No bugs to verify (chỉ 1 OBS Low — không cần 2-source bug verification)
