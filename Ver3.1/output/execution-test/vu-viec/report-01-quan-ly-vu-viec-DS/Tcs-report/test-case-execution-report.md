# Test Case Execution Report — B1: Quản lý DS Hồ sơ Vụ việc

> **Source TC file:** `output/test-cases/vu-viec/01-TC-quan-ly-vu-viec-DS.md` (25 TC sau Codex 2026-05-09)
> **Ngày chạy:** 2026-05-10
> **Tài khoản:** `cb_nv_tw_01` (CB_NV_TW + CB_PD_TW, BTP-TW, toàn quốc)
> **Tool:** Playwright MCP (server `playwright`)
> **Verify nguồn:** SRS local `input/srs-v3/srs-fr-05-vu-viec-v3.1.md` (NotebookLM MCP failed to reconnect — fallback SRS only)
> **Env state:** 17 VV total trong scope `cb_nv_tw_01` (TW xem toàn quốc). Phân bố: 1 HOAN_THANH, 1 DA_DANH_GIA, 6 DA_TIEP_NHAN, 7 DA_PHAN_CONG, 1 YEU_CAU_BO_SUNG, 1 TU_CHOI.

## Tóm tắt

| Section | Total | PASS | FAIL | BLOCKED | DEFERRED |
|---------|------:|----:|----:|-------:|--------:|
| A. UI verification (3) | 3 | 0 | 0 | 0 | 3 PARTIAL |
| B. Happy CRUD (7) | 7 | 1 | 2 | 1 | 3 |
| C. Negative (6) | 6 | 0 | 0 | 0 | 6 |
| D. Edge (9) | 9 | 0 | 0 | 0 | 9 |
| **Tổng** | **25** | **1** | **2** | **1** | **21** |

**BUG VALID:** 4 (verify SRS local 100%)
- 2 Critical: tab filter sai composite states (Đang xử lý + Hoàn thành)
- 1 Major: toolbar thiếu nút [+ Thêm mới]
- 1 Medium: tab không hiển thị count realtime

**Lý do DEFERRED nhiều TC:** Env session instability (re-login mỗi 30-60s sau mỗi navigation) → không thể chạy hết 25 TC trong 1 session liên tục. Cần fix session persistence trước khi continue.

---

## Chi tiết TC

### A. UI Field Verification

| TC ID | Result | Note |
|-------|--------|------|
| TC-VV-DS-UI-01 | **PARTIAL** | Layout verify: ✅ 6 tab + ✅ filter-bar 7 control + 2 button + ✅ table 11 cột + ✅ batch action-bar hiện sau check checkbox. **❌ Toolbar 3 nút thay 4 (thiếu [+ Thêm mới])** → BUG-VV-DS-001. **❌ Tab không hiện count realtime** → BUG-VV-DS-002. ⚠️ Pagination wording "1-17 / 17 mục" thay spec "Hiển thị 1-20 / N kết quả" — minor wording. ⚠️ Cột header "Deadline thời hạn"/"Cảnh báo thời hạn" thay spec "Deadline SLA"/"Cảnh báo SLA" — minor wording. |
| TC-VV-DS-UI-02 | **PARTIAL** | ✅ VV chưa phân công hiển thị "—". ✅ VV phân công CA_NHAN hiển thị tên TVV (vd "TVV R11 A16 Gate Test", "Lý Thị Mười Ba", "Ngô Thị Mười Lăm"). ❌ KHÔNG có VV mode TO_CHUC trong env để verify tooltip "TVV xử lý: ..." — DEFERRED. |
| TC-VV-DS-UI-03 | **PARTIAL** | ✅ Cột "Cảnh báo thời hạn" hiển thị text "Còn N ngày LV" + aria-label "X% thời hạn đã dùng". ❌ Tất cả 17 VV đều ở 🟢 BINH_THUONG (mới tạo, chưa quá hạn). KHÔNG có data 4 mức (SAP_HET / QUA_HAN / QUA_HAN_NGHIEM_TRONG) → DEFERRED 3/4 mức badge. |

### B. Happy CRUD

| TC ID | Result | Note |
|-------|--------|------|
| TC-VV-DS-101 | **PASS-PARTIAL** | ✅ DS hiển thị 17 VV thuộc multi-đơn vị: BTP-TW (10), STP-AG (4), STP-BG (1), BCT (4), BNI (1). Phân quyền TW xem toàn quốc → PASS. ⚠️ Tổng 17 < 20 (precondition ≥20) — không block test result. Network GET /vu-viec verify ngầm via UI render. |
| TC-VV-DS-102 | **FAIL** | ❌ Tab "Đang xử lý" hiển thị 0 records ("Trống / Không có dữ liệu") nhưng DS "Tất cả" có ≥7 VV ở state thuộc nhóm "Đang xử lý" (DA_TIEP_NHAN: 6 + DA_PHAN_CONG: 7 + YEU_CAU_BO_SUNG: 1 = 14 VV). Filter sai → BUG-VV-DS-003 Critical. |
| TC-VV-DS-103 | **BLOCKED** | Pagination 20/trang test cần ≥45 VV (precondition). Env hiện 17 VV < 20 → không thể test page 2/3. DEFERRED tới khi seed data. |
| TC-VV-DS-104 | **DEFERRED** | Click VV → SCR-V.I-03 detail. Chưa run do session reset. Plan retest sau khi fix env stability. |
| TC-VV-DS-105 | **DEFERRED** | Sort "Ngày tiếp nhận" DESC/ASC. Chưa run. |
| TC-VV-DS-106 | **DEFERRED** | Xuất Excel max 10K rows. Chưa run. **OBS:** Khi tab "Đang xử lý" 0 records, button [Xuất Excel] disabled — likely intentional. |
| TC-VV-DS-107 | **PARTIAL-FAIL** | Tab coverage verify: ✅ "Tất cả" hiện 17 VV. ⚠️ "Chờ tiếp nhận" 0 records (env không có CHO_TIEP_NHAN — không phải bug). ❌ "Đang xử lý" 0 records sai (BUG-003). ⚠️ "Chờ phê duyệt" 0 records (env không có CHO_PHE_DUYET). ❌ "Hoàn thành" chỉ 1 record HOAN_THANH (sai — thiếu DA_DUYET + DA_DANH_GIA — DA_DANH_GIA tồn tại trong DS với VV-509-009) → BUG-VV-DS-004. ⚠️ "Từ chối" — không verify được do session reset. |

### C. Negative — DEFERRED toàn bộ (session instability)

| TC ID | Result | Note |
|-------|--------|------|
| TC-VV-DS-201 | DEFERRED | Filter empty result INF-VV-01 |
| TC-VV-DS-206 | DEFERRED | Search empty INF-VV-TK-01 |
| TC-VV-DS-202 | DEFERRED | tu_ngay > den_ngay ERR-VV-TK-01 |
| TC-VV-DS-203 | DEFERRED | XSS sanitize |
| TC-VV-DS-204 | DEFERRED | Boundary 200 char |
| TC-VV-DS-205 | DEFERRED | LIKE wildcard escape |

### D. Edge — DEFERRED toàn bộ

| TC ID | Result | Note |
|-------|--------|------|
| TC-VV-DS-301 | BLOCKED | Empty state — cần user đơn vị chưa có VV (không có trong env) |
| TC-VV-DS-302 | DEFERRED | Scope chéo BN-DP — cần switch user, session reset block |
| TC-VV-DS-303 | DEFERRED | Batch [Trình PD hàng loạt] eligible filter |
| TC-VV-DS-304 | BLOCKED | Optimistic lock 2 tab — Playwright MCP single context, không simulate được 2 user concurrent |
| TC-VV-DS-305 | BLOCKED | Mock BE 500 — không có endpoint mock |
| TC-VV-DS-306 | DEFERRED | Filter combined 5 conditions |
| TC-VV-DS-307 | DEFERRED | Tab badge realtime — đã FAIL do BUG-002 (no count badge) |
| TC-VV-DS-308 | DEFERRED | Batch [Xóa hàng loạt] — SPEC-CLARIFY-VV-DS-04 chưa resolve |
| TC-VV-DS-309 | DEFERRED | Sort multi-column |

---

## SPEC-CLARIFY phát sinh từ run

(không có mới — kế thừa 4 SPEC-CLARIFY từ TC file: VV-DS-01..04)

## Action items

1. ⚠️ Fix session instability trước khi continue B2-B14: app re-init session check redirect /login khi navigate cross-page → cần BE check session refresh logic
2. 🌱 Seed data cho remaining TC: ≥45 VV multi-state (cho pagination + 4 SLA badge mức + DA_DUYET state); ≥1 VV mode TO_CHUC; ≥1 user đơn vị BN/DP empty
3. 🐛 4 BUG VALID block ship — xem `bug-report/`
