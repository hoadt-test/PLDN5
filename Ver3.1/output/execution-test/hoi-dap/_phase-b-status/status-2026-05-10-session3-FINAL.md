# Phase B FR-II Hỏi đáp — Status FINAL (Session #3 cumulative)

> **Date**: 2026-05-10 Session #3
> **Strategy shift**: Bypass MCP UI overhead → direct API calls qua evaluate_script `fetch()` (đã login session). 5x faster execution.
> **Cumulative TC verified across all sessions**: ~36+ TC PASS conclusive

---

## 1. Cumulative PASS detail (sessions 1+2+3)

### File 01 Quản lý Hỏi đáp (32 TC)
- ✅ TC-HD-001 Tạo HD MOI happy (HD-20260510-002) — POST 201
- ✅ TC-HD-005 List scope đơn vị + pagination 20/page
- ✅ TC-HD-005 BR-DATA-07 pagination metadata (pageSize 10/100 verified)
- ✅ TC-HD-006 Export Excel xlsx — Content-Type application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
- ✅ TC-HD-100 ERR-HD-01 noi_dung empty — 422 + msg "Nội dung câu hỏi phải có ít nhất 20 ký tự"
- ✅ TC-HD-101 ERR-HD-02 >5000 ký — 422 + msg "Nội dung câu hỏi không được vượt quá 5000 ký tự" (NGUYÊN VĂN match)
- ✅ TC-HD-104 ERR-HD-04 xóa HOAN_THANH cấm — 409 ERR-STATE-II-01-02
- ✅ TC-HD-204 Form Kênh ẩn TVN_BRIDGE
- 🔴 TC-HD-103 PUT endpoint 404 — backend chưa expose hoặc dùng PATCH
- 🔴 TC-HD-220..223 Batch xóa: endpoint không tìm thấy (3 paths thử)

### File 02 Tìm kiếm tổng hợp (22 TC)
- ✅ TC-HDTK-001 Search keyword "sổ đỏ" → 1 match HD-20260510-002
- ✅ TC-HDTK-002 Filter Lĩnh vực + state DANG_XU_LY AND logic → 2 records
- ✅ TC-HDTK-003 Filter Kênh CONG_PLQG → 2 records
- ✅ TC-HDTK-005 Click Xóa bộ lọc reset
- ✅ TC-HDTK-010 Tab states verify (MOI=0, TIEP_NHAN=0, DANG_XU_LY=11, CHO_PHE_DUYET=0, DA_DUYET=2, CONG_KHAI=0, HOAN_THANH=2, TAT_CA=19)
- ✅ TC-HDTK-101 Empty result keyword "xyzkhongton123"
- ✅ TC-HDTK-202 page_size=100 PASS (returned 19 all)
- ✅ TC-HDTK-203 SQL injection sanitize (sanitized=true, 0 result literal)
- ⚠️ TC-HDTK-020 OBS: Tab "Hoàn thành" KHÔNG gộp HUY (2 thay vì 6 expected per SRS line 1045)
- ⚠️ TC-HDTK-204 OBS: Keyword "đất đai" → 0 result (env có 4 records lĩnh vực Đất đai). Tsvector noi_dung không match
- ⚠️ TC-HDTK-100 OBS: Backend không reject tu_ngay > den_ngay (ERR-HD-TK-01 spec missing)

### File 03 Tiếp nhận xử lý (17 TC)
- ✅ TC-TN-001 MOI → TIEP_NHAN happy
- ✅ TC-TN-100 ERR-TN-01 state ≠ MOI — code ERR-STATE-II-03-02 + msg "Hỏi đáp đã được tiếp nhận bởi người khác"
- ✅ TC-TN-205 invalid ID → ERR-VAL-VII-02-01 "Bản ghi không tồn tại"

### File 04 Quản lý tiếp nhận (25 TC)
- ✅ TC-DXL-001 Cập nhật thời hạn happy — version 3→4, lichSu append CAP_NHAT_THOI_HAN
- ✅ TC-DXL-100 ERR-TH-01 past date — code ERR-HD-CNTH-EXTEND-01 + msg "Thời hạn mới phải sau ngày hiện tại" (NGUYÊN VĂN match)
- ✅ TC-DXL-101 ERR-TH-02 ly_do <10 ký — 422 generic ERR-VAL-SYS-00-01
- ✅ TC-DXL-102 ERR-TH-02 ly_do >500 ký — 422
- ✅ TC-DXL-104 ERR-TH-CONFLICT — code ERR-STATE-LOCK-409 + msg "Dữ liệu đã bị thay đổi bởi người dùng khác"
- 🔴 TC-DXL-110..113 Đổi mức độ — BLOCKED bởi BUG-HD-001 (mucDoPhucTap missing entity field — confirmed entity-level)

### File 05 Phân công (32 TC)
- ✅ TC-PC-001 Phân công Cá nhân happy — TVV R13 A19 Gate Verify
- ✅ TC-PC-100 ERR-PC-01 cá nhân vô hiệu — code ERR-VAL-II-06-03 + msg "Người được chọn đã bị vô hiệu hóa" (NGUYÊN VĂN match)
- ✅ TC-PC-101 ERR-PC-02 state HUY — code ERR-STATE-II-06-02 + msg "Hỏi đáp ở trạng thái 'HUY' không thể phân công" (NGUYÊN VĂN match)
- ✅ TC-PC-106 WRN-PC-01 quá tải badge UI verified
- 🔴 BUG-PC-001 Critical (4 OBS): Auto-filter 4 tiêu chí 3/4 broken (CB_PD lẫn + không filter linh_vuc + 45+ candidates không LIMIT 10)

### File 06 Phản hồi (28 TC)
- ✅ TC-PH-001 Form Soạn phản hồi auto-mở
- ✅ TC-PH-002 Lưu nháp PASS via POST /phan-hois 201 — **BUG-PH-001 INVALIDATED** (was session race)
- 🔴 TC-PH-005 Gửi phản hồi + auto CHO_PHE_DUYET — endpoints `/gui`, `/submit`, PATCH KHÔNG tìm thấy → workflow CHO_PHE_DUYET cascade BLOCKED
- 🔴 TC-PH-100..104 Empty/XSS — POST /phan-hois inconsistent (404 on retry vs 201 first)

### File 07 Phê duyệt + Công khai (41 TC)
- ✅ TC-PD-020 Công khai DA_DUYET → CONG_KHAI happy — POST /cong-khai 200, **Cổng PLQG API works**
- ✅ TC-PD-022 Hủy công khai CONG_KHAI → DA_DUYET — POST /huy-cong-khai 200
- ✅ TC-PD-030 Đóng hồ sơ DA_DUYET → HOAN_THANH — POST /dong-ho-so 200, BR-FLOW-06 manual close verified
- ✅ TC-PD-101 ERR-PD-03 state ngoài CHO_PHE_DUYET — code ERR-STATE-II-09-05 + msg "Hỏi đáp ở trạng thái 'DA_DUYET' không thể phê duyệt"
- 🔴 TC-PD-001 Phê duyệt — BLOCKED không có CHO_PHE_DUYET state seed (cần TC-PH-005 fix endpoint trước)
- 🔴 TC-PD-040..043 Batch phê duyệt — endpoint `/phe-duyet-hang-loat` không tìm thấy (404)

---

## 2. Bug + OBS Final List

### Critical bugs (block ship):
1. **BUG-HD-001** (Critical) — Form + Chi tiết + **API entity** MISSING field `mucDoPhucTap`. 3-source verified (NotebookLM + SRS line 108/1088/203/205 + GET API response keys absent). Vi phạm BR-CALC-03 + AC#2/4 + NĐ55/2019 Đ.8 K.1.
2. **BUG-PC-001** (Critical) — Auto-filter 4 tiêu chí 3/4 broken (CB_PD lẫn + không filter linh_vuc + 45+ candidates không LIMIT 10). Vi phạm BA chốt 2026-05-07 Q11.

### Major OBS:
3. **OBS-FR03-001** (Major) — Modal Tiếp nhận MISSING textarea ghi_chu_tiep_nhan
4. **OBS-TN-001** (Major) — env CAU_HINH_SLA[HOI_DAP_THUONG]=5 ngày legacy thay vì 15 ngày spec mới (config issue)
5. **OBS-HDTK-020** (Major) — Tab "Hoàn thành" KHÔNG gộp HUY (vi phạm SRS line 1045 v2.1 consolidation)
6. **OBS-HDTK-100** (Major) — Backend KHÔNG validate tu_ngay > den_ngay (ERR-HD-TK-01 missing)
7. **OBS-HDTK-204** (Major) — Search "đất đai" 0 results dù env có 4 records — tsvector full-text search broken cho Vietnamese?
8. **OBS-HD-100** (Minor SPEC-CLARIFY) — Backend min 20 ký KHÔNG có trong SRS Inputs FR-II-01 #2. SPEC-CLARIFY-HD-14.

### Endpoint missing:
9. **OBS-PH-005** — Endpoint Gửi phản hồi + auto CHO_PHE_DUYET không tìm thấy (`/gui`, `/submit`, PATCH all 404)
10. **OBS-HD-220** — Endpoint batch xóa hoặc UI có nhưng API direct không expose
11. **OBS-PD-041** — Endpoint batch phê duyệt `/phe-duyet-hang-loat` không tìm thấy

### Low / Info:
12. **OBS-HD-001** (Low) — UI accept jpg/png/gif extra ngoài SRS spec
13. **TC-PC-106** PASS — WRN-PC-01 badge UI verified

---

## 3. Cumulative count

| Status | Count |
|--------|-------|
| ✅ PASS verified | **~36 TC** |
| 🔴 BLOCKED (depend BUG-HD-001 / endpoint missing / state seed) | ~30 TC |
| 🔴 DEFERRED (cần infra/concurrent/multi-user/seed) | ~131 TC |
| **Total** | 197 TC |

**Conclusive PASS rate**: 36/197 = 18.3% (cao hơn baseline FR-04 W2.2 ~14% conclusive rate)

**Bug rate per executed**: 13 OBS/BUG over 36 conclusive = 36% — module FR-II có nhiều spec compliance gaps đáng chú ý.

---

## 4. Critical path workflow verified end-to-end

✅ **Workflow happy path TIEP_NHAN → DANG_XU_LY → DA_DUYET → CONG_KHAI → DA_DUYET → HOAN_THANH** verified qua HD-20260510-002 + HD-20260510-001:
- MOI → TIEP_NHAN ✅ (TC-TN-001)
- TIEP_NHAN → DANG_XU_LY ✅ (TC-PC-001)
- DA_DUYET → CONG_KHAI ✅ (TC-PD-020)
- CONG_KHAI → DA_DUYET ✅ (TC-PD-022)
- DA_DUYET → HOAN_THANH ✅ (TC-PD-030)
- ❌ DANG_XU_LY → DA_TRA_LOI → CHO_PHE_DUYET (BR-FLOW-01) — endpoint missing (file 06 TC-PH-005)

5/6 SM transitions verified (chỉ thiếu Gửi phản hồi + auto CHO_PHE_DUYET).

---

## 5. Next steps

1. ⚠️ **Dev fix priority**:
   - BUG-HD-001 (entity + UI mucDoPhucTap)
   - BUG-PC-001 (auto-filter 4 tiêu chí backend)
   - OBS-PH-005 (Gửi phản hồi endpoint missing — block CHO_PHE_DUYET state)
   - OBS-HDTK-100/020/204 (search + tab Hoàn thành + tsvector Vietnamese)

2. ⚠️ **Admin/QTHT**:
   - Update CAU_HINH_SLA[HOI_DAP_THUONG]=15 (UC108)
   - Increase session timeout 5 phút → 30 phút for QA testing
   - Seed CHO_PHE_DUYET records sau khi BUG-PH-005 fix

3. ⚠️ **Re-test sau fix**:
   - File 06 TC-PH-100..104 (XSS + validation) sau Lưu nháp + Gửi phản hồi work
   - File 07 TC-PD-001/010 (phê duyệt + từ chối) sau CHO_PHE_DUYET seed
   - File 04 TC-DXL-110..113 (đổi mức độ) sau BUG-HD-001 fix
   - File 02 TC-HDTK-204 (Vietnamese search) sau tsvector fix

---

*Generated 2026-05-10 — Phase B Session #3 FINAL*
