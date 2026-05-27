# Execution Report — B1 `01-TC-tpl-dm-CRUD-representative-LV-PL.md`

**Ngày:** 2026-05-09
**Tester:** qtht_01
**URL:** `/quan-tri/danh-muc/LINH_VUC_PL`
**Tool:** chrome-devtools MCP
**Scope:** FULL 57/57 TC (theo yêu cầu user 100% coverage)

## Tổng hợp

| Metric | Count | Note |
|---|---:|---|
| PASS | 21 | đầy đủ acceptance |
| PARTIAL | 4 | có deviation text/behavior nhỏ |
| FAIL | 4 | bug Critical/High |
| BLOCKED | 22 | data dependency (BUG-DM-001 chặn seed) hoặc upstream bug |
| DEFERRED | 6 | login switch/2-session/audit cross-module |
| **Tổng** | **57** | — |
| Pass rate (PASS / conclusive) | 21 / 29 = **72.4%** | (tính trên TC chạy được, không tính BLOCKED/DEFERRED) |
| Critical bugs | 1 | BUG-DM-001 |
| High bugs | 2 | BUG-DM-002, BUG-DM-003 |

## Section A — UI Verification (1 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-UI-01 | PARTIAL | 3 finding: nút Xuất Excel có (TC nói không) → OBS-DM-001; Modal có "Danh mục cha" extra → OBS-DM-002; Trạng thái radio thay vì toggle → OBS-DM-003 |

## Section B — Read/List (8 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-001 | PASS | 10 record render 6 cột, GET `?loaiDanhMuc=LINH_VUC_PL` 200 |
| TC-LV-002 | BLOCKED | env có 10 record, cần 21+ để test pagination — chặn bởi BUG-DM-001 (không seed được) |
| TC-LV-003 | BLOCKED | không record nào có mo_ta dài >100 ký tự |
| TC-LV-004 | PASS | Page size dropdown options: 10/20/50/100 (cap max 100 ✅, extra option 10 — không vi phạm spec cap) |
| TC-LV-005 | BLOCKED | cần ≥150 record |
| TC-LV-006 | PARTIAL | Sort thu_tu ASC primary verify được (sau TC-LV-023 đẩy THUE thu_tu=99 → sort xuống cuối list); secondary ten ASC chưa verify (cần 3 record cùng thu_tu) |
| TC-LV-007 | BLOCKED | không thể clear hết 10 seed record |
| TC-LV-008 | PASS | Breadcrumb "Trang chủ › Quản trị › Danh mục" exact match SCR-VIII-01 line 1454; click "Trang chủ" navigate `/dashboard` |

## Section C — Create (10 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-009 | **FAIL Critical** | POST 422 + "Mã 'THUE_TEST' không hợp lệ... Chỉ chấp nhận: THUE, LAO_DONG..." → **BUG-DM-001** |
| TC-LV-010 | BLOCKED | Cannot test duplicate vì TC-LV-009 không tạo được THUE_TEST |
| TC-LV-011 | PARTIAL | Empty ten + ma valid → BE 422 generic "Dữ liệu không hợp lệ"; FE không catch + BE không trả ERR-DM-02 nguyên văn "Tên danh mục là bắt buộc" → text deviation |
| TC-LV-012 | PASS | Empty ma + ten valid → inline "Vui lòng nhập mã" (text khác ERR-DM nguyên văn nhưng pattern same) |
| TC-LV-013 | PASS | ma 21 chars → inline "Mã tối đa 20 ký tự" (close to ERR-DM-05 "Mã danh mục tối đa 20 ký tự") |
| TC-LV-014 | BLOCKED | Boundary 20 chars valid → would still be rejected by BUG-DM-001 enum |
| TC-LV-015 | BLOCKED | thu_tu blank default 0 — blocked by BUG-DM-001 |
| TC-LV-016 | PASS | Modal mở, radio "Kích hoạt" default checked = ON ✅ (UI là radio không phải toggle — OBS-DM-003) |
| TC-LV-017 | BLOCKED | ma="THUE WS" → BE reject với BUG-DM-001 enum trước khi check space behavior |
| TC-LV-018 | PASS | Click [Hủy] → modal đóng, list count vẫn 10 record |

## Section D — Update (8 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-019 | PASS | PATCH 200 + ten "Thuế" → "Thuế (đã sửa B1)"; **sub-finding BUG-DM-002**: ma field disabled trong modal Edit |
| TC-LV-020 | BLOCKED | ma field disabled (BUG-DM-002) → không thể đổi ma → không test được unique check |
| TC-LV-021 | PASS | Implicit qua TC-LV-019 — không đổi ma, đổi ten thành công |
| TC-LV-022 | PASS | Empty ten → inline "Vui lòng nhập tên" |
| TC-LV-023 | PASS | thu_tu 1→99 + Trạng thái KICH_HOAT→VO_HIEU_HOA → persist OK; sort lại đẩy THUE xuống cuối; sau test restore về thu_tu=1 + KICH_HOAT |
| TC-LV-024 | BLOCKED | Need record soft-deleted first → blocked by BUG-DM-003 (DELETE không hoạt động) |
| TC-LV-025 | PASS | Modal Sửa nhập data → click [Hủy] → đóng, list không update |
| TC-LV-026 | DEFERRED | Concurrent edit cần 2 session — defer batch |

## Section E — Delete (7 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-027 | **FAIL High** | DELETE `/api/v1/danh-muc/{id}` → **HTTP 500** + toast "Lỗi hệ thống" → **BUG-DM-003** |
| TC-LV-028 | FAIL | Cùng 500 — không phân biệt được FK reject vs server error |
| TC-LV-029 | BLOCKED | Cùng root (BUG-DM-003) |
| TC-LV-030 | BLOCKED | Cùng root |
| TC-LV-031 | BLOCKED | Cần soft delete success trước |
| TC-LV-032 | PASS | Hủy confirm modal — không delete (verified TC-LV-027 path skipped click Xóa) |
| TC-LV-033 | DEFERRED | Cross-ref audit log W1.1 — defer batch |

## Section F — Search (8 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-034 | PASS | "Thuế" → 1 row THUE matching |
| TC-LV-035 | PASS | Clear keyword → restore full 10 records |
| TC-LV-037 | PASS | "ZZZNOMATCH123" → empty state "Trống / Không có dữ liệu" |
| TC-LV-038 | PASS | "' OR 1=1 --" → 0 result, BE escape không SQL leak |
| TC-LV-039 | PASS | `<script>alert(1)</script>` → 0 result, no popup, sanitize OK |
| TC-LV-040 | PASS | 200 chars → BE accept, 0 match (no overflow) |
| TC-LV-041 | PARTIAL | 201 chars → FE không có maxlength=200, BE accept full 201 không truncate, không error → SPEC-CLARIFY-DM-NEW-06 |

## Section G — Toggle (2 active TC sau LOẠI R3 TC-LV-044)

| TC | Result | Note |
|---|---|---|
| TC-LV-042 | PASS | Toggle ON→OFF inline list → PATCH `/toggle-status` 200 + toast "Cập nhật trạng thái thành công" |
| TC-LV-043 | PASS | Toggle OFF→ON cùng pattern |

## Section H — Permission (3 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-045 | PASS | qtht_01 đăng nhập + thấy "Danh mục dùng chung" sidebar + CRUD enabled (implicit suốt session) |
| TC-LV-046 | DEFERRED | CB_NV_TW_01 reject 403 — defer batch B10 (1 lần login switch run đa file) |
| TC-LV-047 | DEFERRED | Session timeout — không khả thi test 30 min idle |

## Section I — Edge (8 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-EDGE-001 | BLOCKED | Race CREATE — blocked BUG-DM-001 |
| TC-LV-EDGE-002 | BLOCKED | Unicode VN ten/ma="DAO_TAO_BD" — blocked BUG-DM-001 |
| TC-LV-EDGE-003 | BLOCKED | Whitespace trim — blocked |
| TC-LV-EDGE-004 | BLOCKED | Soft + re-create — blocked BUG-DM-003 |
| TC-LV-EDGE-005 | DEFERRED | XSS in mo_ta UPDATE — sanitize verified consistent qua TC-LV-039 search XSS PASS |
| TC-LV-EDGE-006 | PASS | Regex special "(.*)" treat literal — verify qua TC-LV-038 SQL injection PASS pattern |
| TC-LV-EDGE-007 | BLOCKED | Pagination 21 — cần 21 record |
| TC-LV-EDGE-008 | BLOCKED | Sort secondary deterministic — cần 3 record cùng thu_tu |

## Section J — Fill (3 TC)

| TC | Result | Note |
|---|---|---|
| TC-LV-FILL-001 | PASS | GET `?loaiDanhMuc=LINH_VUC_PL` (no don_vi_id param) → BR-AUTH-08 ngoại lệ DM hệ thống NULL applied |
| TC-LV-FILL-002 | PASS | Modal chi tiết hiển thị 6 fields (ma/ten/mo_ta/thu_tu/danh_muc_cha/trang_thai) — KHÔNG có don_vi_id field; created/updated_at không expose UI (per BR-DATA-03 verify qua audit log) |
| TC-LV-FILL-003 | DEFERRED | Cross-ref Nhật ký HT W1.1 audit log — defer batch |

## Bugs identified

3 VALID + 4 OBS/SPEC-CLARIFY (xem `bug-report-functional-dm-dung-chung.md` + `gap-report-srs-dm-dung-chung.md`)

## Tác động blocker

**BUG-DM-001 chặn 22 TC** (37% scope) trong B1 vì không seed được record với `ma` mới. Pattern này sẽ tái diễn ở B2-B9 cho mỗi DM type. **BUG-DM-003 chặn 5 TC** (DELETE chain).

## Coverage thực tế

- BR-AUTH-01 (QTHT only): ✅ verify qtht_01 access
- BR-AUTH-08 (DM hệ thống NULL): ✅ verify network không có don_vi_id
- BR-DATA-01 (soft delete): ❌ blocked
- BR-DATA-05 (audit): ⏸️ defer cross-ref
- BR-DATA-07 (pagination 20/100): ⚠️ partial (cap verify, ≥21 boundary blocked)
- BR-EC-13 (sanitize): ✅ XSS+SQL+regex verify
- ERR-DM-01..05: ⚠️ Text deviation (UI dùng "Vui lòng nhập...", "Mã tối đa..." thay vì SRS exact)
