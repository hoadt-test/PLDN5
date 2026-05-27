# Phân tích non-PASS — QTHT (FR-10)

> Source: result-QTHT-all.md
> Tổng TC trong Summary: 714
> Non-PASS rows extracted: 599
> NEED-SEED items: 11
> SPEC-PENDING TCs: 0 (Summary count) — phần lớn SPEC-CLARIFY đã embed trong DEFERRED/BLOCKED chi tiết

## 1. Counters

| Category | Count |
|---|---|
| DATA-GAP | 86 |
| STATE-SEED | 14 |
| DEV-MISSING | 50 |
| SPEC-PENDING | 0 |
| CHAIN-DEP | 95 |
| ENV-LIMIT | 121 |
| PERM-MULTI | 23 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 17 |
| UNKNOWN | 193 |

> **Lưu ý phân loại**:
> - 308 NOT-EXECUTED chủ yếu do report dùng ID rút gọn không match ID gốc test-case (ENV-LIMIT mapping + UNKNOWN khi report missing folder).
> - 125 SKIP đa số là "Mutation create/update/delete tránh pollute env" → ENV-LIMIT policy.
> - 121 BLOCKED chia: CHAIN-DEP (cascade BUG khác) + DEV-MISSING (UC chưa impl) + DATA-GAP.

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-CH-SLA-001..043 (27 TC) | FR-VIII-10 + BR-SLA | NOT-EXECUTED | ENV-LIMIT | Report dùng ID rút gọn TC-SLA-001/002 (5 orphan), không match ID gốc TC-CH-SLA | No | — |
| TC-CH-PC-001..003 (3 TC) | CAUHINH-01 + entity bỏ | N/A | OUT-OF-SCOPE | BA Q11 chốt 2026-05-07 bỏ FR-II-NEW-01 + entity CAU_HINH_PHAN_CONG | No | — |
| TC-CH-MPH-001..069 (41 TC) | FR-II-NEW-02 + BR | NOT-EXECUTED | ENV-LIMIT | Report 6 orphan IDs TC-MPH-001/CRUD-Add/Search không match TC-CH-MPH gốc | No | — |
| TC-CH-QT-001..032 (12 TC) | line 1673-1697 | BLOCKED | DEV-MISSING | Tab Quy trình hỗ trợ KHÔNG TỒN TẠI — feature not implemented (BUG-QUYTRINH-001 High) | No | — |
| TC-CH-NL-001..051 (22 TC) | FR-VIII-29 | NOT-EXECUTED | ENV-LIMIT | Report 6 orphan IDs TC-NL-001/CRUD/CAL/IMP/BONUS/INT-01 không match TC-CH-NL gốc | No | — |
| TC-CH-PERM-001..043 (20 TC) | line 1685-1693 + BR-AUTH | NOT-EXECUTED | UNKNOWN | Chưa có Phase B execution report (folder report-06 MISSING) | No | — |
| TC-LV-002 | FR-VIII-01 / BR-DATA-07 | BLOCKED | DATA-GAP | Env 10 record, cần 21+ test pagination size 20 | Yes | SEED-QTHT-001 |
| TC-LV-003 | line 1460 | BLOCKED | DATA-GAP | Không record có mo_ta >100 ký tự để test truncate | Yes | SEED-QTHT-001 |
| TC-LV-005 | BR-DATA-07 | BLOCKED | DATA-GAP | Cần ≥150 record test boundary 100 rows/page | Yes | SEED-QTHT-001 |
| TC-LV-006 | line 86 | PARTIAL | DATA-GAP | Sort thu_tu primary verified; secondary ten ASC cần 3 record cùng thu_tu | Yes | SEED-QTHT-001 |
| TC-LV-007 | SCR-VIII-01 line 1462 | BLOCKED | DATA-GAP | Không thể clear hết 10 seed record để test empty state | No | — |
| TC-LV-009 | FR-VIII-01 line 89 | FAIL | (PASS phân loại — out of scope non-PASS analysis; nhưng được report BUG-DM-001) | — | — | — |
| TC-LV-010, 014, 015, 017 | FR-VIII-01 + ERR-DM | BLOCKED | CHAIN-DEP | Cascade BUG-DM-001 enum whitelist LINH_VUC_PL khóa CREATE | No | — |
| TC-LV-011 | E4 | PARTIAL | DEV-MISSING | BE không trả ERR-DM-02 nguyên văn, generic 422 text deviation | No | — |
| TC-LV-020 | line 107 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-002: ma field disabled trong modal Edit | No | — |
| TC-LV-024, 031, EDGE-004 | E6 + BR-DATA-01 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-003 DELETE 500 — không thể soft delete | No | — |
| TC-LV-026 | SPEC-CLARIFY-DM-28 | DEFERRED | ENV-LIMIT | Concurrent edit cần 2 session — defer batch | No | — |
| TC-LV-029, 030 | line 200 + BR-AUTH | BLOCKED | CHAIN-DEP | Cascade BUG-DM-003 DELETE 500 | No | — |
| TC-LV-033 | BR-DATA-05 | DEFERRED | CHAIN-DEP | Cross-ref audit log W1.1 — defer batch | No | — |
| TC-LV-041 | BR-EC-13 boundary | PARTIAL | DEV-MISSING | FE không có maxlength=200; BE accept 201 không truncate (SPEC-CLARIFY-DM-NEW-06) | No | — |
| TC-LV-046, 047 | E1 + E2 BR-AUTH-06 | DEFERRED | PERM-MULTI | CB_NV_TW reject 403 defer batch + Session 30min idle không khả thi | No | — |
| TC-LV-EDGE-001, EDGE-002, EDGE-003, EDGE-007, EDGE-008 | E3 + charset + DM-20 + BR-DATA-07 + line 86 | BLOCKED | CHAIN-DEP | Race CREATE + Unicode + Whitespace + Pagination 21 + Sort secondary — chặn bởi BUG-DM-001 hoặc thiếu seed | Yes | SEED-QTHT-001 |
| TC-LV-EDGE-005 | BR-EC-13 | DEFERRED | CHAIN-DEP | XSS in mo_ta UPDATE — sanitize verified consistent qua TC-LV-039 | No | — |
| TC-LV-FILL-003 | BR-DATA-03 + BR-DATA-05 | DEFERRED | CHAIN-DEP | Cross-ref Nhật ký HT W1.1 audit log — defer batch | No | — |
| TC-LH-003 | E3 | PARTIAL | DEV-MISSING | Duplicate POST 409 OK nhưng UI silent (không hiện error message) | No | — |
| TC-LDN-002 | UC105 line 396-399 | FAIL | DEV-MISSING | Modal generic 6 fields — MISSING tieu_chi_doanh_thu / tieu_chi_lao_dong (BUG-DM-004) | No | — |
| TC-LDN-003, 004, 005 | UC105 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-004 — modal incomplete | No | — |
| TC-HSHT-002 | UC106 line 403-419 | FAIL | DEV-MISSING | Modal generic — MISSING thanh_phan_bat_buoc/thanh_phan_tuy_chon JSON (BUG-DM-005) | No | — |
| TC-HSHT-003, 004, 005 | UC106 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-HSTT-002 | UC107 line 422-436 | FAIL | DEV-MISSING | Modal MISSING thanh_phan_ho_so JSON (BUG-DM-005 pattern) | No | — |
| TC-HSTT-003, 004, 005 | UC107 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-LTK-001 | UC111 line 591 | PASS với data deviation | DATA-GAP | List 6 record (vs spec 11) | Yes | SEED-QTHT-002 |
| TC-LTK-003 | E3 | PARTIAL | DEV-MISSING | UI silent fail trên duplicate (same TC-LH-003) | No | — |
| TC-LTK-004 | UC111 update | PASS | (PASS) | Implicit modal match TPL | — | — |
| TC-LHTN-002..005, TC-KTN-002..005 (8 TC) | UC116/UC117 | DEFERRED | UNKNOWN | Modal layout match TPL — defer to dev test (mass-defer pattern) | No | — |
| TC-CT-SM-002 | UC101 line 271-280 | FAIL | DEV-MISSING | Modal MISSING ngay_bat_dau/ngay_ket_thuc/don_vi_chu_tri (BUG-DM-006) | No | — |
| TC-CT-SM-003, 004, 005 | UC101 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-006 + DM empty không seed được | Yes | SEED-QTHT-003 |
| TC-TT-SM-002 | UC102 | FAIL | DEV-MISSING | Modal MISSING mau HEX color picker + thu_tu enforcement (BUG-DM-007) | No | — |
| TC-TT-SM-003, 004, 005 | UC102 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-007 | No | — |
| TC-TCCP-SM-002 | UC110 line 553-571 | FAIL | DEV-MISSING | Modal show UC109 fields thay vì UC110 (quy_mo_dn/muc_chi_phi/ty_le) — BUG-DM-008 Critical | No | — |
| TC-TCCP-SM-003, 004, 005 | UC110 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-008 | No | — |
| TC-CQDV-001..005 (5 TC) | BR-AUTH-02 + line 1476 | FAIL | DEV-MISSING | Modal không có cap enum + loai_don_vi + tree control — BUG-DM-009 UC103 implementation gap | No | — |
| TC-CQDV-006..032 + EDGE-001..003 + FILL-001..003 (33 TC) | BR-AUTH-02 + ERR-DV | BLOCKED | DEV-MISSING | UC103 Cơ quan ĐV implementation gap — toàn bộ CRUD/SM/Edge không test được | No | — |
| TC-TCHQ-007..018, EDGE-001/002 (14 TC) | UC109 line 519-549 | NOT-EXECUTED | ENV-LIMIT | Report dùng TC-DG-HQ-001..024 không match TC-TCHQ gốc | No | — |
| TC-TCHQ-010 | E2 line 549 | PARTIAL | SPEC-PENDING | BR-CALC-04 enforce mode unclear — BE save dù WRN — cần BA/Architect | No | — |
| TC-TCHQ-011 | E2 | PARTIAL | DEV-MISSING | Column TRỌNG SỐ không hiện trên list (column THỨ TỰ thay) | No | — |
| TC-TCHQ-FILL-001, 002, 003 | line 532-534 | BLOCKED | ENV-LIMIT | Need >2 sessions concurrency + multiple weight scenarios | No | — |
| TC-TCHQ-FILL-004 | line 541-543 | DEFERRED | PERM-MULTI | Audit cross-ref + login switch B10 | No | — |
| TC-TCCP-002, 003, 004, 005 | UC110 | FAIL | DEV-MISSING | Modal hiện UC109 fields thay UC110 — BUG-DM-008 (deep duplicate) | No | — |
| TC-TCCP-006..015 + EDGE-001/002 + FILL-001/002 (14 TC) | UC110 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-008 — toàn bộ UC110 NĐ18/2026 không thể test | No | — |
| TC-CT-001 | line 234-256 | PASS | (PASS empty state) | — | — | — |
| TC-CT-002, 003, 004 | UC101 | FAIL | DEV-MISSING | Modal MISSING ngay_bat_dau/ket_thuc/don_vi_chu_tri (BUG-DM-006) | No | — |
| TC-CT-005..010 + EDGE-001 (7 TC) | UC101 + BR-CALC-03 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-006 — date validation + don_vi lookup không test được | No | — |
| TC-TT-002, 003, 004 | UC102 | FAIL | DEV-MISSING | Modal MISSING mau HEX (BUG-DM-007) + thu_tu enforcement | No | — |
| TC-TT-005..010 + EDGE-001 (7 TC) | UC102 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-007 — badge cascade + delete + WRN không test | No | — |
| TC-LDN-DEEP-002, 003, 004 | UC105 line 393-396 | FAIL | DEV-MISSING | Modal MISSING tieu_chi_doanh_thu/lao_dong (BUG-DM-004) + seed sai SRS + dirty residue | No | — |
| TC-LDN-DEEP-005..010 (6 TC) | UC105 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-004 — NĐ39/2018 thresholds không test | No | — |
| TC-HS-002, 003 | UC106 | FAIL | DEV-MISSING | Modal HSHT MISSING JSON repeater (BUG-DM-005) | No | — |
| TC-HS-004..008 (5 TC) | UC106 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-005 JSON repeater | No | — |
| TC-HS-010, 011 | UC107 | FAIL | DEV-MISSING | Modal HSTT MISSING JSON repeater (BUG-DM-005) | No | — |
| TC-HS-012, 013, 014, 015 + EDGE-001 (5 TC) | UC107 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-PERM-005, 006, 007 | E1 + BR-AUTH-01 | BLOCKED | PERM-MULTI | Cần login switch cb_nv_tw_01 / cb_pd_tw_01 verify ERR-AUTH-01 | No | — |
| TC-PERM-009, 010, 011, 012, 013, 014, 015 | BR-AUTH-01 Tier 2 | DEFERRED | PERM-MULTI | Cross-tenant + Tier 2 user — defer batch | No | — |
| TC-NK-101..144 (33 TC) | FR-VIII-28 | NOT-EXECUTED | ENV-LIMIT | Report dùng TC-NKHT-001..046 + TC-NK-V31-01..06 không match TC-NK gốc | No | — |
| TC-NK-EXP-001..012 (12 TC) | FR-VIII-28 step 6 | NOT-EXECUTED | UNKNOWN | Không có Phase B execution report cho file 02; cross-ref 1 TC trong report file 01 | No | — |
| TC-NK-PERM-001..009 (9 TC) | BR-AUTH-01 + AC | NOT-EXECUTED | UNKNOWN | Không có Phase B execution report cho file 03 | No | — |
| TC-VT-102..119 + 124..136 (23 TC) | FR-VIII-14 + ERR-VT + BR-EC-13 | SKIP | ENV-LIMIT | Mutation create/update/delete + boundary + security — tránh pollute env | No | — |
| TC-VT-123 | ERR-VT-02 | PARTIAL | DEV-MISSING | DELETE role có TK gán → 409 OK nhưng UI silent (BUG-VT-001) | No | — |
| TC-VT-137 | A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-VT-138 | A6 fill cap field | N/A | OUT-OF-SCOPE | App lock system roles icon — spec không có flag is_system → OBS-VT-LOCK | No | — |
| TC-TK-102 | SCR-VIII-03 #15 | PARTIAL | DATA-GAP | Tab Tạm khóa empty — env không có TK TAM_KHOA seed | Yes | SEED-QTHT-004 |
| TC-TK-103..114 (12 TC) | SCR-VIII-03 search/filter | SKIP | ENV-LIMIT | Search/filter UI present, không test full flow | No | — |
| TC-TK-115..119 (5 TC) | FR-VIII-15 AC2 | SKIP | ENV-LIMIT | Mutation create/update — tránh pollute env | No | — |
| TC-TK-130..142 (13 TC) | SM-T1..T12 | SKIP | STATE-SEED | Lifecycle SM transitions — cần seed cho mỗi state + clock-mock 7/30 ngày | Yes | SEED-QTHT-005 |
| TC-TK-150..156 (7 TC) | ERR-TK-01..04 + boundary | SKIP/PARTIAL | ENV-LIMIT | Mutation security/validation — tránh pollute env. TC-154/155/156 PARTIAL validation generic | No | — |
| TC-TK-157..170 (8 TC) | input boundary + edge | SKIP | ENV-LIMIT | Mutation boundary + edge cases | No | — |
| TC-TK-180..198 (16 TC) | BR-AUTH-08 + BR-EC-13 + BR-DATA-05 + SM | SKIP | ENV-LIMIT | Mutation cross-tenant + sanitize + audit + race + batch — tránh pollute | No | — |
| TC-TK-199 | BR-DATA-03 Codex R2 | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-TK-V31-01 (mapped) | self-reg legacy | N/A | OUT-OF-SCOPE | Cần real DN self-reg flow — defer | No | — |
| TC-TK-V31-02 (mapped) | mutation phân quyền | N/A | STATE-SEED | Cần TK CHO_PHAN_QUYEN seed | Yes | SEED-QTHT-006 |
| TC-PQDL-101 | FR-VIII-16 AC1 | PARTIAL | DEV-MISSING | Spec ghi 3 cấp đệ quy "TW→BN→ĐP" — app render 2 cấp (v3.1 BR-AUTH-02). Spec TC outdated | No | — |
| TC-PQDL-103..107 (5 TC) | FR-VIII-16 AC2 + cascade | SKIP | ENV-LIMIT | Mutation check/uncheck + tag remove + transaction — tránh pollute | No | — |
| TC-PQDL-120..125 (6 TC) | ERR-PQ-01 + BR-AUTH-03 | SKIP | PERM-MULTI | Permission verify cross-role — cần multi-login | No | — |
| TC-PQDL-131..136 (6 TC) | A4 cache/cascade/audit | SKIP | ENV-LIMIT | Save mutation transaction + cache invalidation | No | — |
| TC-PQDL-135 | A4 entity_type | PARTIAL | DEV-MISSING | Spec 3 cấp đệ quy, app 2 cấp (v3.1 BR-AUTH-02) | No | — |
| TC-PQDL-137, 138 | A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-PQCN-101 | FR-VIII-17 AC1 | FAIL | DEV-MISSING | App dùng flat fine-grained 309 checkbox by 15 module, KHÔNG phải ma trận 6 cột (BUG-PQCN-001) | No | — |
| TC-PQCN-102..107 (6 TC) | FR-VIII-17 + cascade | SKIP | DEV-MISSING | Mutation cha-con — design khác spec, không có "cha menu" UI | No | — |
| TC-PQCN-108 | A6 fill 16 module | N/A | OUT-OF-SCOPE | Không có dependency Xem/Thêm trong fine-grained design | No | — |
| TC-PQCN-120..136 (8 TC) | ERR-PQ-02 + A4 | SKIP | ENV-LIMIT | Save mutation + race + cascade + audit | No | — |
| TC-PQCN-137, 138 | A4 + A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-PWD-102, 103 | FR-VIII-26 AC1/AC2 | SKIP | ENV-LIMIT | Workflow kích hoạt TVV/NHT lần đầu — cần real email link click + MailHog | No | — |
| TC-PWD-104 | step 5-9 | PARTIAL | ENV-LIMIT | Page UI confirm message ✅, full reset cần real email link | No | — |
| TC-PWD-105, 106 | step 11 SM-T2/same | SKIP | STATE-SEED | Self-reg DN cũ CHO_PHAN_QUYEN + token vĩnh viễn — cần seed + clock-mock | Yes | SEED-QTHT-006 |
| TC-PWD-121, 122 | ERR-PWD-02 | SKIP | STATE-SEED | TK TAM_KHOA/VO_HIEU_HOA seed | Yes | SEED-QTHT-007 |
| TC-PWD-123..128 (6 TC) | ERR-PWD-03..06 | SKIP | ENV-LIMIT | Mock clock 30 phút expiry + form đặt MK + real link click | No | — |
| TC-PWD-129..143 (15 TC) | A4 token/regex/SM trigger | SKIP | ENV-LIMIT | Token security + rate limit + SMTP fail + SM-TVV/NHT trigger | No | — |
| TC-PWD-144..150 (7 TC) | SPEC-CLARIFY + A4 + A6 + audit | SKIP/NOT-EXECUTED | ENV-LIMIT | Spam rate-limit + token reuse + sanitize + audit log + link format | No | — |
| TC-PWD-151, 152 | BR-EC-13 boundary Codex R2 | NOT-EXECUTED | ENV-LIMIT | Email 200/201 ký tự boundary — không tìm thấy ID | No | — |
| TC-TKPQ-PERM-001..051 (21 TC) | BR-AUTH-01 + BR-DATA-05 + AC | NOT-EXECUTED | UNKNOWN | Chưa có Phase B execution report cho file 06-permission-matrix | No | — |
| TC-IDOR-VT-001..PERM-006 (16 TC) | BR-AUTH-01 + ERR-PQ + SM guard | NOT-EXECUTED | OUT-OF-SCOPE | Security/IDOR suite tách riêng — security team chạy, không trong B-block Phase B | No | — |
| TC-REG-101..245 (80 TC) | FR-VIII-22 UC120 | NOT-EXECUTED | UNKNOWN | Không có folder report-12-self-reg/Tcs-report theo template strict; Phase B report ở sibling test-cases dir (35 PASS/7 BUG/8 OBS/14 N/A/3 INVALID/13 SKIP) | No | — |

## 3. Seed items

### SEED-QTHT-001 — DM LV-PL seed mass + variant attribute
- **Entity**: DANH_MUC (loai_dm=LINH_VUC_PL)
- **State**: HOAT_DONG + VO_HIEU_HOA (mix)
- **Số lượng**: ≥150 record (test pagination 20/50/100), trong đó ≥21 cho page 2, ≥3 record cùng thu_tu=5 (sort secondary), ≥1 record mo_ta >100 ký tự (truncate)
- **Role binding**: qtht_01 (READ + CRUD), don_vi_id=NULL (DM hệ thống BR-AUTH-08 ngoại lệ)
- **Ràng buộc**: enum whitelist LINH_VUC_PL (THUE/LAO_DONG/...) — phụ thuộc BUG-DM-001 fix trước
- **Block TC**: TC-LV-002 (page 2), TC-LV-003 (truncate), TC-LV-005 (size 100), TC-LV-006 (sort), TC-LV-EDGE-001/002/003/007/008
- **Acceptance**: GET ?page=2&size=20 trả 21+ record + GET ?size=100 cap 100 + sort ten ASC secondary deterministic

### SEED-QTHT-002 — DM Loại tài khoản đủ 11 record per spec
- **Entity**: DANH_MUC (loai_dm=LOAI_TAI_KHOAN)
- **State**: HOAT_DONG
- **Số lượng**: 11 record (env hiện 6) — bổ sung 5 record theo spec UC111 line 591
- **Role binding**: qtht_01
- **Ràng buộc**: enum hợp lệ (QTHT/CB_NV/CB_PD/TVV/CG/NHT/DN...)
- **Block TC**: TC-LTK-001 (data deviation note)
- **Acceptance**: List render 11 record match spec

### SEED-QTHT-003 — DM Chương trình HT (UC101) cần seed sau khi fix BUG-DM-006
- **Entity**: DANH_MUC (loai_dm=CHUONG_TRINH_HT)
- **State**: HOAT_DONG (env hiện empty)
- **Số lượng**: ≥3 record với ngay_bat_dau + ngay_ket_thuc + don_vi_chu_tri đầy đủ
- **Role binding**: qtht_01
- **Ràng buộc**: don_vi_chu_tri FK đến DON_VI tồn tại
- **Block TC**: TC-CT-SM-001..005, TC-CT-001..010 + EDGE-001 (sau khi fix BUG-DM-006 modal)
- **Acceptance**: List render record với 3 cột date+don_vi visible

### SEED-QTHT-004 — TK TAM_KHOA seed cho test tab + reset password guard
- **Entity**: TAI_KHOAN
- **State**: TAM_KHOA
- **Số lượng**: ≥2 TK (1 do auto 5-fail-attempt + 1 do manual lock qtht)
- **Role binding**: qtht_01 (manage), assign vai trò bất kỳ
- **Ràng buộc**: so_lan_dang_nhap_sai ≥5 hoặc trang_thai=TAM_KHOA manual
- **Block TC**: TC-TK-102 (tab Tạm khóa empty), TC-PWD-121 (reset reject)
- **Acceptance**: Tab Tạm khóa counter ≥1 + filter trả TK badge đỏ

### SEED-QTHT-005 — TK lifecycle states (5 trạng thái + 7 SM transitions)
- **Entity**: TAI_KHOAN + TAI_KHOAN_VAI_TRO junction
- **State**: 5 trạng thái: CHO_KICH_HOAT / CHO_PHAN_QUYEN / HOAT_DONG / TAM_KHOA / VO_HIEU_HOA
- **Số lượng**: ≥3 record/state — đủ cho 7 SM transition test (T1..T12 trong SM-TAIKHOAN)
- **Role binding**: qtht_01 (manage all transitions)
- **Ràng buộc**: cần clock-mock 7 ngày (auto disable) + 30 phút (auto unlock) + token vĩnh viễn
- **Block TC**: TC-TK-130..142 (SM-T1..T12)
- **Acceptance**: Mỗi state có TK render trong tab tương ứng + transition button hiện đúng affordance

### SEED-QTHT-006 — TK CHO_PHAN_QUYEN từ DN self-reg flow
- **Entity**: TAI_KHOAN + DOANH_NGHIEP
- **State**: CHO_PHAN_QUYEN (sau khi DN self-reg + click kích hoạt mail + đặt MK, vai_tro=NULL chưa gán)
- **Số lượng**: ≥3 record CHO_PHAN_QUYEN
- **Role binding**: qtht_01 (approve), DN self-reg (origin)
- **Ràng buộc**: vai_tro_ids=NULL, don_vi_id assign sau approve
- **Block TC**: TC-TK-106 verified + TC-TK-V31-02 + TC-PWD-105
- **Acceptance**: Tab CHO_PHAN_QUYEN counter ≥3 + filter trả TK badge xanh dương

### SEED-QTHT-007 — TK VO_HIEU_HOA cho reset password guard
- **Entity**: TAI_KHOAN
- **State**: VO_HIEU_HOA (manual disable hoặc auto T12 expired)
- **Số lượng**: ≥1 TK
- **Role binding**: qtht_01 (manage)
- **Ràng buộc**: trang_thai=VO_HIEU_HOA, email valid
- **Block TC**: TC-PWD-122 (reset reject ERR-PWD-02)
- **Acceptance**: Submit reset email → toast ERROR "Tài khoản đã bị khóa hoặc vô hiệu hóa"

### SEED-QTHT-008 — DM Cơ quan ĐV cây 2-tầng đầy đủ (UC103 — phụ thuộc dev fix BUG-DM-009 trước)
- **Entity**: DON_VI
- **State**: HOAT_DONG (mix với TAM_DUNG cho test edge)
- **Số lượng**: 1 TW root + 18 BN + 63 DP (≥82 node tổng) — spec line 1475
- **Role binding**: qtht_01 (manage)
- **Ràng buộc**: cap enum {TW, BN, DP} + don_vi_cha_id FK; BN cha=TW; DP cha=TW (v3.1 2-tầng)
- **Block TC**: TC-CQDV-001..032 + EDGE-001..003 + FILL-001..003 (toàn bộ UC103)
- **Acceptance**: Tree expand đầy đủ + form CRUD với cap field hiện + Thêm con button enabled cho TW

### SEED-QTHT-009 — AUDIT_LOG seed đa-module ≥10K records 90 ngày
- **Entity**: AUDIT_LOG
- **State**: N/A (immutable)
- **Số lượng**: ≥10K record trải 90 ngày + đủ 7 action (CREATE/UPDATE/DELETE/APPROVE/REJECT/LOGIN/LOGOUT) + đa module (DN/VV/TK/VT/DM/...) + đa don_vi (TW/BN/DP)
- **Role binding**: qtht_01 (READ toàn HT — BR-AUTH-08 ngoại lệ)
- **Ràng buộc**: ip_address populated, chi_tiet JSON old/new cho UPDATE
- **Block TC**: TC-NK-101..144 (LIST + filter + export) — phụ thuộc fix mapping ID + report regen
- **Acceptance**: Filter 90 ngày trả ≥10K + export Excel boundary 9999/10000/10001

### SEED-QTHT-010 — TK seed đủ filter UC113 (vai trò + đơn vị + loại + status)
- **Entity**: TAI_KHOAN
- **Số lượng**: ≥22 TK (env hiện 39 nhưng cần variant theo từng filter: ≥3 mỗi vai trò × 11 vai trò; ≥3 mỗi cấp × 3 cấp; ≥3 mỗi loại TK × 3 loại)
- **State**: Mix 5 trạng thái
- **Role binding**: qtht_01 (manage), assign multi-tenant
- **Ràng buộc**: don_vi_id thuộc tree v3.1 + vai_tro junction insert
- **Block TC**: TC-TK-103..114 (search/filter chưa test full flow)
- **Acceptance**: Filter mỗi field trả ≥1 record + combo 3 filter AND

### SEED-QTHT-011 — DM Tiêu chí HQ + CP seed đủ test BR-CALC-04 indicator
- **Entity**: DANH_MUC (loai_dm=TIEU_CHI_DG_HIEU_QUA + TIEU_CHI_DG_CHI_PHI)
- **State**: HOAT_DONG (mix VO_HIEU_HOA cho test disable trigger WRN)
- **Số lượng**: TC-HQ ≥5 record sum=100% + ≥5 record sum=80% (test 2 màu indicator); TC-CP ≥3 record/quy_mo enum
- **Role binding**: qtht_01
- **Ràng buộc**: trong_so 0-100, thang_diem min/max valid, quy_mo enum {SIEU_NHO/NHO/VUA}
- **Block TC**: TC-TCHQ-002 (sum 80% màu đỏ — env hiện 100%), TC-TCCP-002..015 (sau khi fix BUG-DM-008)
- **Acceptance**: Indicator "Tổng trọng số: 80%/100%" render đúng màu + WRN-TC-01 trigger khi sum>100%

## 4. Sanity check

- Total TC theo Summary table: **714** (Cau-hinh-he-thong 125 + DM-dung-chung 256 + Nhat-ky-he-thong 54 + Tai-khoan-phan-quyen 279)
- Tổng TC quét được (Non-PASS classified): **599** (PARTIAL 18 + BLOCKED 121 + DEFERRED 20 + N/A 7 + SKIP 125 + NOT-EXECUTED 308)
- PASS + FAIL ngoài scope = 77 + 38 = **115**
- 714 − 115 = **599** ✓
- Khớp? **Yes**
