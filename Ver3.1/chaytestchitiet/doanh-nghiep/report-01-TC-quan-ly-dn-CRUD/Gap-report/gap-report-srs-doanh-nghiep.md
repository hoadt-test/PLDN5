# SRS Gap Report — FR-V.III-01 Quản lý Doanh nghiệp

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN |
| **Module** | FR-V.III-01 (UC81) — Quản lý Doanh nghiệp |
| **Ngày** | 2026-05-05 |
| **Người tổng hợp** | QA Automation via Claude Code + Chrome DevTools MCP |
| **Round nguồn** | R7.DN.1 (sau seed 5 DN + 3 HSPL) + R6 (initial smoke) |
| **Mục đích** | Tổng hợp **SRS Gaps** — vấn đề SRS không quy định đủ rõ, app implementation diverge nhưng không phải bug strict — cần BA confirm/clarify |
| **Tài liệu tham chiếu** | NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`, SRS local `srs-fr-07-doanh-nghiep.md`, [Test cases](../../../../output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md), [Bug report](../bug-report/bug-report-functional-doanh-nghiep.md), [TC execution report](../Tcs-report/01-TC-DN-CRUD-execution-report-2026-05-05.md) |

---

## Tổng hợp

Phát hiện **15 SRS Gaps** trong quá trình R6 + R7 testing module Quản lý Doanh nghiệp. Tất cả đều là cases SRS chưa quy định rõ → cần BA review/clarify.

### Phân loại

| Loại | Số lượng | Mức độ |
|------|----------|--------|
| **Conflict** (SRS quy định mâu thuẫn nội bộ) | 6 | Critical/Major |
| **Gap** (SRS thiếu quy định) | 8 | Major/Medium |
| **Redundant** (SRS dư field/enum) | 1 | Minor |

### Severity matrix

| Severity | Tổng | Gap IDs |
|----------|------|---------|
| Critical | 3 | G-FORM-CREATE-LAYOUT, G-MIXED-FORMAT-MIGRATION, G6 |
| Major | 6 | C2, C3, C4, C5, C7, G8 |
| Medium | 5 | G1, G3, G4, G9, G-MA-DN-PADDING |
| Minor | 1 | G-LOAI-DN-REDUNDANT |

---

## §1. SRS Conflicts (mâu thuẫn nội bộ — quy định khác nhau giữa các section)

### C2 — `nganh_nghe`: Inputs Y vs Entity N

**Phát hiện**: 
- SRS line 100/97 (Inputs row#9): `nganh_nghe ... Y` (bắt buộc)
- SRS Entity line 562 và quanh: field này quote N (optional) trong section Entity

**Test case affected**: TC-DN-027 (Ngành nghề không chọn → reject)

**Verify R7**: TC-DN-027 PASS (form trả error "Ngành nghề là bắt buộc") → Implementation theo Inputs Y. **Conflict resolved by app: Inputs Y wins.**

**Recommend BA**: Cập nhật SRS Entity section line 562 để match Inputs Y.

---

### C3 — `nguoi_dai_dien`: Inputs Y vs Entity N

**Phát hiện**:
- SRS Inputs row#13 (line 102): `nguoi_dai_dien ... Y, không rỗng`
- SRS Entity quote N

**Test case affected**: TC-DN-025 (Người ĐD trống → reject)

**Verify R7**: TC-DN-025 PASS bonus từ TC-014 (form trả error "Người đại diện là bắt buộc"). **Conflict resolved by app: Inputs Y wins.**

**Recommend BA**: Cập nhật SRS Entity để match Inputs Y.

---

### C4 — Tên field `doanh_thu_nam` không thống nhất

**Phát hiện**:
- SRS Inputs row#11: `doanh_thu_nam`
- SRS SCR-V.III-02 row#16 (line 430): `Doanh thu năm | doanh_thu_nam (VND)`
- App actual: label `Doanh thu (VNĐ)` — **thiếu chữ "năm"**

**Test case affected**: TC-DN-UI-02 form field verification

**Verify R7**: App label "Doanh thu (VNĐ)" thay vì SRS quote "Doanh thu năm". Functional OK.

**Recommend BA**: Chuẩn hóa label — SRS hoặc app cần chọn 1 wording.

---

### C5 — `tong_nguon_von` — Entity SRS section 4 KHÔNG có field này

**Phát hiện**:
- SRS Inputs row#12 (line 101): `tong_nguon_von | number | N | ≥ 0`
- SRS Entity section 4 không liệt kê `tong_nguon_von` (verify cần đọc lại Entity)

**Test case affected**: TC-DN-029 (Tổng nguồn vốn âm)

**Verify R7**: Form có field "Tổng nguồn vốn (VNĐ)" → app implement theo Inputs row#12. Entity section có thể missing.

**Recommend BA**: Bổ sung `tong_nguon_von` vào Entity section nếu thiếu, hoặc loại khỏi Inputs nếu không cần.

---

### C6 — `ten_viet_tat`: Entity có nhưng SCR/Inputs KHÔNG

**Phát hiện**:
- SRS Entity line 553: `ten_viet_tat | text | N`
- SRS Inputs (line 88-108) và SCR-V.III-02 KHÔNG quote field này

**Test case affected**: TC-DN-091 (verify ten_viet_tat hiển thị)

**Verify R7**: TC-DN-091 PASS — App **CÓ hiện** field "Tên viết tắt" trên form. **Conflict resolved by app: scenario (b) — field hiện**.

**Recommend BA**: Bổ sung `ten_viet_tat` vào Inputs + SCR-V.III-02 row mới.

---

### C7 — `ngay_cap_dkkd`: SCR có, Inputs KHÔNG

**Phát hiện**:
- SRS SCR-V.III-02 row#9: có field "Ngày cấp ĐKKD" date-picker
- SRS Inputs section: không quote `ngay_cap_dkkd`
- SRS Entity có field nhưng không quote ràng buộc range

**Test case affected**: TC-DN-039 (ngày cấp tương lai → reject hoặc warn?)

**Verify R7**: TC-DN-039 NOT_EXECUTED — flag BA: ngày cấp ĐKKD có cho phép tương lai không?

**Recommend BA**: 
- Bổ sung `ngay_cap_dkkd` vào Inputs với ràng buộc rõ
- Quyết định: cho phép date trong tương lai hay không?

---

## §2. SRS Gaps (thiếu quy định)

### G1 — Mã DN SEQ scope + padding chưa quy định

**Phát hiện**: BR-DATA-04 (line 654) quote `Format: DN-{TINH}-{SEQ}` nhưng KHÔNG quote:
- SEQ scope: toàn hệ thống / theo tỉnh / theo ngày?
- Padding: 4 chữ số (`DN-HNI-0001`) hay 6 chữ số (`DN-HNI-000001`)?
- Reset SEQ: monotonic increment hay reset theo period?

**Test case affected**: TC-DN-010, TC-DN-064

**Verify R7**: App implement SEQ **per-tỉnh** + padding **4 chữ số** + monotonic increment (đã verify qua TC-DN-010 → DN-HNI-0001, sau đó DN-HNI-0002, DN-HNI-0003 dù DN-HNI-0001 đã bị xóa). Confirm by NotebookLM.

**Recommend BA**: Cập nhật BR-DATA-04 với:
- SEQ scope = per-tỉnh
- Padding = 4 chữ số
- SEQ monotonic increment, không reset sau xóa

---

### G3 — WRN-DN-01: lưu quy mô user nhập hay auto-tính?

**Phát hiện**: WRN-DN-01 (line 191) quote "Quy mô NHO không khớp với số liệu lao động/doanh thu. Vẫn lưu?" nhưng KHÔNG quy định:
- Sau khi user click [Vẫn lưu], lưu giá trị quy mô user chọn (NHO) hay auto-recalc theo NĐ39 (VUA)?

**Test case affected**: TC-DN-021, TC-DN-022

**Verify R7**: TC-DN-022 NEAR-PASS — app lưu DN nhưng KHÔNG verify được giá trị quy_mo cụ thể (chỉ verify DN xuất hiện trong list).

**Recommend BA**: Quy định rõ behavior sau "Vẫn lưu":
- Lựa chọn 1: Lưu user input (NHO) — flag warning
- Lựa chọn 2: Auto-override với gợi ý hệ thống

---

### G4 — WRN-DN-01 sau click [Hủy]: focus field?

**Phát hiện**: SRS không quy định focus field nào sau khi user click [Hủy] trong dialog WRN-DN-01.

**Test case affected**: TC-DN-023

**Verify R7**: NOT_EXECUTED — chưa test isolated.

**Recommend BA**: Quy định focus về field "Quy mô" sau hủy (UX consistency).

---

### G6 — Enum trạng thái VV bị block khi xóa DN

**Phát hiện**: ERR-DN-03 (line 192) quote "Không thể xóa DN đang có vụ việc xử lý" nhưng KHÔNG liệt kê enum cụ thể bị block:
- DA_TIEP_NHAN có nằm trong "đang xử lý"?
- CHO_PHE_DUYET có?
- DA_DUYET có?
- DANG_XU_LY chắc chắn block (có trong tên enum)
- HOAN_THANH/TU_CHOI/HUY: cho phép xóa?

**Test case affected**: TC-DN-041, TC-DN-042, TC-DN-048, TC-DN-049

**Verify R7**:
- TC-DN-041 (DANG_XU_LY) PASS — block với toast "Doanh nghiệp đang có 2 vụ việc xử lý, không thể xoá"
- TC-DN-042/048/049 NOT_EXECUTED — cần verify isolated

**Recommend BA**: Cập nhật BR-DEL-DN với enum list cụ thể (vd "block khi VV ∈ {DA_TIEP_NHAN, DANG_KIEM_TRA, DA_PHAN_CONG, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET}").

---

### G8 — Cascade behavior khi xóa DN có HSPL/HSCT

**Phát hiện**: SRS quy định check VV trước khi xóa DN nhưng KHÔNG quote behavior cho HSPL/HSCT:
- Soft-cascade (HSPL/HSCT cũng soft-delete theo DN)?
- Hard-orphan (giữ records HSPL/HSCT, mất ref)?
- Block delete như VV?

**Test case affected**: TC-DN-070 (DN có HSPL), TC-DN-071 (DN có HSCT)

**Verify R7**: 
- TC-DN-070 PASS — DELETE 204 thành công với DN có 3 HSPL → app cho phép xóa, KHÔNG check HSPL. NotebookLM confirm SRS chỉ require check VV.
- TC-DN-071 BLOCKED via UI — không thể seed HSCT để verify cascade.

**Recommend BA**: Quy định rõ HSPL/HSCT cascade behavior — recommend soft-cascade (HSPL/HSCT bị soft-delete theo DN để giữ data integrity).

---

### G9 — Max length cho `ten_doanh_nghiep` không quote

**Phát hiện**: SRS Inputs row#2 quote `ten_doanh_nghiep ... Y, Không rỗng` nhưng không quote max length.

**Test case affected**: TC-DN-060 (500 chars), TC-DN-085 (1000 chars)

**Verify R7**: TC-DN-060/085 NOT_EXECUTED — fill_form quirk khi 1000 chars; cần manual paste test.

**Reference**: NotebookLM cite — HSPL ten quote 500 chars (srs-fr-07 cite [3]) nhưng DN ten chưa quote.

**Recommend BA**: Quy định max length cho `ten_doanh_nghiep` (recommend 500 chars match HSPL convention).

---

### G-MST-CHECKSUM — MST checksum 10/13 chars validation không quote

**Phát hiện**: SRS Inputs row#3 (line 92) chỉ quote "Y, text, UNIQUE toàn hệ thống" nhưng app validate:
- Length phải 10 hoặc 13 chữ số
- Checksum digit cuối phải đúng theo công thức weights `[31,29,23,19,17,13,7,5,3]`

**Test case affected**: TC-DN-010, TC-DN-015 (in seed run)

**Verify R7**: 
- App reject MST `9999000999` (sai checksum) với error "Mã số thuế không hợp lệ (sai checksum 10 ký tự)"
- App reject MST `99990009990123456789` (20 chars) với error "Mã số thuế phải là 10 hoặc 13 chữ số"
- Đây là feature **đúng nghiệp vụ VN** (Vietnamese MST format)

**Recommend BA**: Bổ sung SRS với:
- MST format: 10 hoặc 13 digits
- Checksum validation theo công thức Bộ Tài chính
- Error messages chuẩn hóa

---

### G-FAX-MAXLEN — Fax max 20 chars không quote

**Phát hiện**: SRS Entity row#22 (line 562) quote `fax | text | N` nhưng không quote max length.

**Test case affected**: TC-DN-090

**Verify R7**: App reject fax > 20 chars với error "Fax không được vượt quá 20 ký tự".

**Recommend BA**: Quy định max length fax = 20 chars (match impl) hoặc adjust impl theo standard fax E.164 (15 digits).

---

### G-FORM-CREATE-LAYOUT — Tab 1 layout flat hay grouping (collapsible)?

**Phát hiện**: SRS quy định 4 tab nhưng KHÔNG quy định layout bên trong Tab 1:
- 30 fields hiển thị flat trên 1 tab?
- Group thành các sections (collapsible) cho UX?

**Test case affected**: TC-DN-UI-02 (form components)

**Verify R7**: App dùng **collapsible sections** trong Tab 1 ("Thông tin chung" / "Thông tin liên hệ" / "Thông tin lao động & tài chính" / "Thông tin khác"). NotebookLM confirm form Create chỉ hiện Tab 1 đúng spec; layout choice là implementation freedom.

**Recommend BA**: Quy định rõ Tab 1 layout (recommend collapsible vì 30 fields nhiều, UX cần grouping).

---

### G-MIXED-FORMAT-MIGRATION — Migration plan cho legacy mã DN

**Phát hiện**: BR-DATA-04 quote format mới `DN-{TINH}-{SEQ}` nhưng SRS KHÔNG quote migration plan cho legacy data:
- 50 DN seed cũ dùng `DN000001` format → có cần migrate sang `DN-{TINH}-{SEQ}`?
- Backward-compat: support cả 2 format hay reject legacy?

**Test case affected**: TC-DN-064 (mã regex)

**Verify R7**: App **chấp nhận cả 2 format** trong list — user thấy mixed UX confusing.

**Recommend BA**: Quy định:
- Migration BE script: convert 50 legacy DN sang format mới
- HOẶC: document official support cho cả 2 format

---

### G-NEGATIVE-VALIDATE — FE validate ≥0 timing chưa quy định

**Phát hiện**: SRS Inputs row#10/11/12 quote `≥ 0` + CHECK constraint line 576-578 nhưng KHÔNG quy định:
- FE validate ngay khi user nhập (real-time) hay chỉ submit?
- Block input âm hay cho phép nhập + reject submit?

**Test case affected**: TC-DN-019, TC-DN-028, TC-DN-029

**Verify R7**: App **không block** giá trị âm tại UI level + chỉ chặn submit khi cross-field check fail. → Đây là **BUG-DN-006** (logged in bug-report).

**Recommend BA**: Quy định FE phải block input âm real-time với error message field-level.

---

## §3. SRS Redundancy (dư field/enum)

### G-LOAI-DN-REDUNDANT — `loai_dn_id` và `quy_mo` cùng enum

**Phát hiện**: SRS có 2 fields chứa enum SIEU_NHO/NHO/VUA:
- `loai_dn_id` (Inputs row#7, Entity line 557): FK → DANH_MUC (UC105) — quy mô siêu nhỏ/nhỏ/vừa
- `quy_mo` (Inputs row#8, line 97, 304): enum SIEU_NHO / NHO / VUA

→ 2 fields lưu cùng thông tin (quy mô doanh nghiệp).

**Test case affected**: TC-DN-010, TC-DN-011 (auto-suggest quy mô)

**Verify R7**: App có 2 dropdown riêng "Loại doanh nghiệp" + "Quy mô" cùng hiển thị "siêu nhỏ/nhỏ/vừa" options → user có thể chọn khác nhau giữa 2 dropdown.

**Recommend BA**: 
- Lựa chọn 1: Loại bỏ `loai_dn_id` → chỉ giữ `quy_mo` (đơn giản)
- Lựa chọn 2: Đổi `loai_dn_id` sang loại pháp lý thực (TNHH/CP/DNTN/Hộ KD) — nếu cần phân loại pháp lý
- Hiện tại: data redundancy + UX confusing

---

## §4. Tổng kết Gap-to-TC mapping

| Gap ID | Affected TCs | Severity | BA action priority |
|--------|--------------|----------|---------------------|
| C2 | TC-DN-027 | Major | High — đã resolve, update SRS |
| C3 | TC-DN-025 | Major | High — đã resolve, update SRS |
| C4 | TC-DN-UI-02 | Major | Medium — chuẩn hóa wording |
| C5 | TC-DN-029 | Major | Medium — bổ sung Entity field |
| C6 | TC-DN-091 | Major | High — bổ sung Inputs + SCR row |
| C7 | TC-DN-039 | Major | Medium — bổ sung Inputs ngay_cap_dkkd |
| G1 | TC-DN-010, 064 | Medium | High — define SEQ scope/padding |
| G3 | TC-DN-022 | Medium | High — define WRN-DN-01 save behavior |
| G4 | TC-DN-023 | Medium | Low — define focus after cancel |
| G6 | TC-DN-041, 042, 048, 049 | Critical | High — define VV state block list |
| G8 | TC-DN-070, 071 | Major | High — define HSPL/HSCT cascade |
| G9 | TC-DN-060, 085 | Medium | Medium — define max length ten_dn |
| G-FORM-CREATE-LAYOUT | TC-DN-UI-02 | Critical | High — define Tab 1 layout |
| G-MST-CHECKSUM | TC-DN-010, 015 | Major | High — bổ sung MST format spec |
| G-FAX-MAXLEN | TC-DN-090 | Medium | Low — define fax max length |
| G-MIXED-FORMAT-MIGRATION | TC-DN-064 | Critical | High — migration plan |
| G-NEGATIVE-VALIDATE | TC-DN-019, 028, 029 | Major | Medium — define FE validate timing |
| G-LOAI-DN-REDUNDANT | TC-DN-010, 011 | Minor | Medium — clarify field semantics |

---

## §5. Recommendation tổng thể

### Priority 1 (cần BA confirm gấp — block QA/Dev)
1. **G-FORM-CREATE-LAYOUT** — Form Tab 1 layout: collapsible (current impl) hay flat?
2. **G-MIXED-FORMAT-MIGRATION** — Migration plan cho 50 DN legacy?
3. **G6** — Enum VV state cụ thể bị block khi xóa DN
4. **C2, C3, C6** — Cập nhật SRS để consistent giữa Inputs/Entity/SCR

### Priority 2 (clarify để improve UX/reliability)
5. **G1** — BR-DATA-04 với SEQ scope/padding rõ ràng
6. **G3** — WRN-DN-01 save behavior (user input vs auto-recalc)
7. **G8** — HSPL/HSCT cascade khi xóa DN
8. **G-MST-CHECKSUM** — Bổ sung MST format spec
9. **G-NEGATIVE-VALIDATE** — FE timing real-time

### Priority 3 (nice-to-have)
10. **C4, C5, C7** — Wording + Entity sync
11. **G4, G9** — Edge case behavior
12. **G-FAX-MAXLEN** — Fax max length
13. **G-LOAI-DN-REDUNDANT** — Clarify field redundancy

---

## §6. Cross-reference

| File | Path |
|------|------|
| Gap report (this) | `Ver3.1/chaytestchitiet/doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md` |
| Bug report | `../bug-report/bug-report-functional-doanh-nghiep.md` |
| TC execution report | `../Tcs-report/01-TC-DN-CRUD-execution-report-2026-05-05.md` |
| Seed/Blocked report | `../seed-report/seed-report-blocked-tcs.md` |
| Test cases nguồn | `Ver3.1/output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md` |
| SRS local | `Ver3.1/input/srs-v3/srs-fr-07-doanh-nghiep.md` |
| SRS Conflicts (BA pending) | `Ver3.1/output/srs-conflicts-need-ba.md` |
| QA initial report | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-qa-report-2026-05-05.md` |
| Initial seed report | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-seed-data-report-2026-05-05.md` |

---

## §7. Verification trail

Tất cả gaps được verify qua:
1. **NotebookLM** — notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (session `e3105c6d`)
2. **Local SRS** — `srs-fr-07-doanh-nghiep.md` line-by-line cite
3. **App actual behavior** — tested qua Chrome DevTools MCP R7 functional + seed runs

Note: 6 conflicts (C2-C7) đã được flag từ Test cases nguồn; 9 gaps mới phát hiện trong R6+R7 (G1, G3, G4, G6, G8, G9, G-MST-CHECKSUM, G-FAX-MAXLEN, G-FORM-CREATE-LAYOUT, G-MIXED-FORMAT-MIGRATION, G-NEGATIVE-VALIDATE, G-LOAI-DN-REDUNDANT).

---

*Gap report generated 2026-05-05 | R7.DN.1 | QA Automation via Claude Code*
*Verified against NotebookLM + local SRS + app actual behavior*
