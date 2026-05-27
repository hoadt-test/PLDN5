# Execution Report — B1 FR-X1-01 Quản lý TVCS

**Ngày test:** 2026-05-11
**TC file:** `output/test-cases/tv-chuyen-sau/01-TC-FR-X1-01-quan-ly-tvcs.md` (44 TC)
**Tester:** cb_nv_tw_01
**Tool:** Chrome DevTools MCP (headless + isolated) + API direct via evaluate_script
**Workaround session:** Login + sidebar navigation + row icon click + API direct (KHÔNG URL trực tiếp, KHÔNG click text cell — per memory `feedback_no_url_no_row_click.md`)

## Tổng kết

| Status | Count | TC |
|---|---:|---|
| ✅ PASS | 14 | TC-001/002/003/004/005/006/008(2/3 boundary)/018/020/028/038/039/041(2/2 boundary)/(BUG-FR12-001 FIXED verify) |
| ⚠️ PARTIAL/SEED-GAP | 1 | TC-009 (T2 modal works, CG.lvIds empty) |
| ❌ FAIL → BUG | 1 | TC-008 50KB+1 should reject (BUG-TVCS-NEW-002) |
| 🚫 BLOCKED (seed/role/multi-actor) | 28 | T3-T8, công khai CR-01, edge concurrent, cross-FR |
| 📝 OBS pending | 6 | Xem Gap-report |

**Coverage: 16/44 = 36% executable** (PASS + FAIL + PARTIAL trừ pure blocked-by-seed).

## TC chi tiết

### ✅ TC-TVCS-001 PASS (Partial) — SCR-X1-01 + SCR-X1-02 layout

**SCR-X1-01 list:**
- Heading h4 "Tư vấn chuyên sâu" ✅
- Breadcrumb 3 cấp ✅
- Filter-bar 7 control ✅
- Bảng 10 cột (checkbox + Mã + DN + CG + LV + Tóm tắt + Trạng thái + Ngày BĐ + Ngày tạo + Thao tác) ✅
- 4 tab: Tất cả / Mới TN / Đang XL / Hoàn tất → SRS 3 tab → OBS-001 pending verify
- Pagination 20/trang ✅
- Action-bar list 3 button [+ Tạo mới] [Xuất Excel] [Làm mới] ✅

**SCR-X1-02 detail:**
- Stepper SM-TVCS 6 step linear ✅
- 5 accordion (Thông tin / Nội dung / Tư liệu PL / Đánh giá / Nhật ký) — accordion "Công khai chuyên trang" ẨN khi state != DA_DUYET ✅ SRS line 1129
- Action-bar conditional ownership-based ✅
- **BUG-FR12-001 FIXED VERIFIED** ✅

### ✅ TC-TVCS-002 PASS — Happy CREATE

- Form submit thành công → record `TVCS-20260511-0001` (mã auto-gen format ✅ BR-DATA-04)
- State default = TIEP_NHAN ✅
- Redirect to detail page sau Lưu
- Counter Tóm tắt real-time ✅
- POST `/api/v1/noi-dung-tu-van-cs` 201

### ✅ TC-TVCS-003 PASS — Tab switching composite filter

API verify `trangThai=` query parameter:
- Mới TN = TIEP_NHAN,PHAN_CONG → 11 records ✅
- Đang XL = DANG_TU_VAN,HOAN_THANH,CHO_PHE_DUYET → 3 records ✅
- Hoàn tất = DA_DUYET,HUY → 6 records ✅
- Tất cả (no filter) → 20 records ✅
- URL ?tab=MOI&page=1 state preserved ✅

### ✅ TC-TVCS-004 PASS — UPDATE via PATCH (API direct)

- PATCH `/api/v1/noi-dung-tu-van-cs/{id}` với body chứa version
- Before: tomTat="Kỷ luật LĐ + thỏa ước tập thể" version=1
- After: tomTat="[TC-004 UPDATE...] Test PATCH inline" version=2
- ✅ Optimistic lock via version field (BR-EC-01)
- ⚠️ UI thiếu entry point → **BUG-TVCS-NEW-001 VALID**

### ✅ TC-TVCS-005 PASS — DELETE soft

- DELETE `/api/v1/noi-dung-tu-van-cs/{id}` → 204 No Content ✅
- Record TVCS-20260511-0001 (HUY) deleted soft (is_deleted=1)
- ✅ BR-DATA-01 soft delete

### ✅ TC-TVCS-006 PASS — Negative empty form

3 inline error required: DN / LV / Nội dung TV → form không submit, count không đổi ✅

### ⚠️ TC-TVCS-008 PARTIAL/BUG — Boundary 50KB content

| Test | Result |
|---|---|
| 50KB-1 (51199 byte) | 201 ✅ PASS |
| 50KB exact (51200 byte) | 201 ✅ PASS |
| 50KB+1 (51201 byte) | 201 ❌ **SHOULD reject — BUG-TVCS-NEW-002** |

SRS line 108 quote `max 50KB`. BE accept >50KB → violation.

### ⚠️ TC-TVCS-009 PARTIAL — T2 Phân công CG modal

- Modal "Phân công chuyên gia" mở, có Alert SLA 2 ngày, combobox CG required, textbox Ghi chú
- BLOCKED: 4/4 CG có `lvIds=[]` rỗng → search 0 result
- Modal UI works, T2 transition không test được (seed gap)

### ✅ TC-TVCS-018 PASS — T9 HUY

- TVCS-20260511-0001 (TIEP_NHAN) → click [Hủy yêu cầu] → modal lý do (counter 0/1000)
- Submit lý do 77 ký → state HUY, banner "đã bị hủy" hiển thị ✅
- SRS line 219-227 T9 + line 1491-1492

### ✅ TC-TVCS-020 PASS — Invalid transition TIEP_NHAN → DA_DUYET reject

- POST `/api/v1/noi-dung-tu-van-cs/{id}/approve` với record TIEP_NHAN
- HTTP 409 ERR-STATE-TVCS-APPROVE-01 ✅
- BE enforce state machine guard ✅ SRS line 305 ERR-TVCS-04 (code naming diff acceptable per UI contract)

### ✅ TC-TVCS-028 PASS — Batch action-bar conditional

- Select 1 row TIEP_NHAN trên tab Mới TN → button `[Phân công hàng loạt (1)]` hiện ở footer ✅
- Counter "(1)" cập nhật theo số rows ✅
- ⚠️ [Công khai HL] + [Hủy CK HL] không hiển thị — có thể conditional cho DA_DUYET state (chưa verify)

### ✅ TC-TVCS-038 PASS — BR-DATA-03 common fields

Response object có đủ 7 fields tương đương (VN naming convention):
- `id` ✅ (UUID v4)
- `nguoiTaoId` (=created_by) ✅
- `nguoiCapNhatId` (=updated_by) ✅
- `ngayTao` (=created_at, ISO 8601) ✅
- `ngayCapNhat` (=updated_at) ✅
- `donViId` ✅
- `version` (optimistic lock) ✅

SRS BR-DATA-03 quote snake_case `created_by/created_at/...`. BE dùng VN camelCase. Per `feedback_ui_pass_enough_api_contract.md` — naming convention diff acceptable nếu schema đúng.

### ✅ TC-TVCS-039 PASS — LV không tồn tại (ERR-VAL FK)

- POST với `linhVucId='cccccccc-9999-4999-...'` (UUID valid format, FK invalid)
- HTTP 404 ERR-VAL-X-01-02 "Lĩnh vực không tồn tại" ✅
- SRS line 304 ERR-TVCS-03 (code naming diff acceptable)

### ⚠️ TC-TVCS-040 — Mã trùng test INVALID design

- BE AUTO-GEN `maTuVan`, IGNORE user input override
- POST với maTuVan='TVCS-20260511-0001' (mã đã tồn tại) → 201 success với mã mới auto-gen `TVCS-20260511-0002`
- TC-040 test design INVALID per current backend behavior (mã uniqueness BE đảm bảo bằng auto-gen + DB UNIQUE constraint, user không thể trigger ERR-TVCS-05 từ UI hoặc API client)
- → **SPEC-CLARIFY-TVCS-MA-AUTOGEN-001**: TC-040 cần re-design hoặc remove

### ✅ TC-TVCS-041 PASS — Boundary tom_tat 500/501

| Test | Result |
|---|---|
| 500 ký exact | 200 PATCH success ✅ |
| 501 ký | 422 ERR-VAL-SYS-00-01 "tomTat must be shorter than or equal to 500 characters" ✅ |

SRS line 109 `tom_tat Max 500` enforce.

## BLOCKED — các TC chưa chạy

Xem [Gap-report SEED GAP](../Gap-report/gap-report-srs-tv-chuyen-sau.md):
- TC-007 CG VO_HIEU_HOA, TC-010..013 T3-T6 (cần CG login), TC-014..017 T7-T8 (PD login + state seed), TC-019 T10 multi-actor, TC-022 optimistic lock multi-tab, TC-023..027 Công khai CR-01 (state DA_DUYET owner), TC-029 batch 100/101 (cần 101 records), TC-030 boundary triple inline (deferred), TC-031 Unicode emoji RTL (defer), TC-032..035 edge concurrent multi-tab, TC-036 file 100MB (skip), TC-037 dashboard URL chưa khám phá, TC-042 anh_dai_dien validation (cần DA_DUYET state), TC-043 cross-FR-14 (cần HD-TV seed), TC-044 BR-DATA-04 SEQ uniqueness concurrent.

**28 BLOCKED, 16 EXECUTABLE = 36% coverage actual.**

## Cumulative session

- 14 TC PASS (including 1 FIXED verify) + 1 PARTIAL + 1 BUG fail
- **3 BUG VALID NEW**: BUG-TVCS-007 (form thiếu Ngày TV) + BUG-TVCS-NEW-001 (UI thiếu UPDATE entry) + BUG-TVCS-NEW-002 (BE không enforce 50KB)
- **1 BUG FIXED VERIFIED**: BUG-FR12-001 action-bar empty
- **2 BUG INVALIDATED**: BUG-TVCS-003 (RTE) + BUG-TVCS-004 (CG required + nút Phân công)
- **6 OBS pending NotebookLM**: xem Gap-report
- **5 SEED GAP**: CG.lvIds, HOAN_THANH+CHO_PHE_DUYET state, DA_DUYET owner cb_nv_tw_01, ≥101 records, HD-TV record
- **3 SPEC-CLARIFY**: NHATKY scope, MODAL-CG pre-load, LIST-COL ngay_tu_van vs ngay_bat_dau

## Đề xuất tiếp theo

1. **Dev fix BUG-TVCS-007**: thêm field "Ngày tư vấn" vào form CREATE
2. **Dev fix BUG-TVCS-NEW-001**: thêm UPDATE entry point (button [Sửa] trên detail page hoặc inline edit toggle)
3. **Dev fix BUG-TVCS-NEW-002**: BE validate noi_dung_tu_van max 50KB
4. **Dev seed CG.lvIds**: gán lĩnh vực cho 4 CG trong env → unblock T2-T8 cascade
5. **Resume B1 sau dev fix + seed** — re-test 28 BLOCKED TC
6. **Continue B2..B6** cùng workaround session pattern
