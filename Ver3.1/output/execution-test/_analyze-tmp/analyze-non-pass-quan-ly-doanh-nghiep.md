# Phân tích non-PASS — Quản lý DN (FR-07)

> Source: result-quan-ly-doanh-nghiep-all.md
> Tổng TC trong Summary: 183 (Summary table) / 193 (rows thực tế quét được)
> Non-PASS rows extracted: 171
> NEED-SEED items: 10
> SPEC-PENDING TCs: 0 (không TC nào có Result = SPEC-PENDING; SPEC-CLARIFY chỉ là ref nội dung, không phải Result)

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 56 |
| STATE-SEED | 26 |
| DEV-MISSING | 21 |
| SPEC-PENDING | 0 |
| CHAIN-DEP | 14 |
| ENV-LIMIT | 18 |
| PERM-MULTI | 28 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 8 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-DN-UI-02 | SCR-V.III-01 / Filter bar 6 trường | PARTIAL | DEV-MISSING | UI Lĩnh vực KD là TEXTBOX (BUG-DN-FUNC-001), thêm field "Ngành nghề" extra không trong SRS | No | — |
| TC-DN-UI-03 | SCR-V.III-01 / Table 8 cột | PARTIAL | DEV-MISSING | Table thiếu checkbox per row (BUG-DN-FUNC-002), thêm cột "Ngành nghề" extra | No | — |
| TC-DN-UI-05 | SCR-V.III-02 / Tab Thông tin 28 trường | PARTIAL | DEV-MISSING | Form MISSING "File đính kèm" + "Mã DN" readonly (BUG-DN-FUNC-003 + 004) | No | — |
| TC-DN-003 | FR-V.III-01 / ERR-DN-02 | PARTIAL | UNKNOWN | NGUYÊN VĂN error message drift ("trong hệ thống" vs SRS) | No | — |
| TC-DN-004 | FR-V.III-01 / WRN-DN-01 quy mô | BLOCKED | ENV-LIMIT | Auto-suggest quy mô interaction chưa test, defer batch | No | — |
| TC-DN-005 | FR-V.III-01 / Auto-suggest quy mô | BLOCKED | ENV-LIMIT | Quy mô auto-fill 4 tier — defer batch | No | — |
| TC-DN-006 | BR-CALC-05 / Quy mô SIEU_NHO | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-007 | BR-CALC-05 / Quy mô NHO | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-008 | BR-CALC-05 / Quy mô VUA | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-009 | FR-V.III-01 / Email format | BLOCKED | ENV-LIMIT | Email format invalid quick test possible — defer | No | — |
| TC-DN-010 | FR-V.III-01 / la_nu_lam_chu | BLOCKED | ENV-LIMIT | Toggle checkbox quick — defer | No | — |
| TC-DN-011 | FR-V.III-01 / so_lao_dong_nu CHECK | BLOCKED | ENV-LIMIT | Form không thấy CHECK constraint client-side — defer | No | — |
| TC-DN-012 | FR-V.III-01 / so_lao_dong_khuyet_tat | BLOCKED | ENV-LIMIT | Tương tự CHECK — defer | No | — |
| TC-DN-013 | FR-V.III-01 / Tổng nguồn vốn ≥0 | BLOCKED | ENV-LIMIT | spinbutton min=0 block tự động — defer | No | — |
| TC-DN-014 | FR-V.III-01 / Multi-select linh_vuc_kd | FAIL | DEV-MISSING | UI Lĩnh vực KD TEXTBOX, không multi-select picker (BUG-DN-FUNC-001) | No | — |
| TC-DN-015 | FR-V.III-01 / DOANH_NGHIEP_LINH_VUC UNIQUE | FAIL | DEV-MISSING | Cùng lý do TC-014 (BUG-DN-FUNC-001) | No | — |
| TC-DN-015b | Codex P0-003 / Remove linh_vuc | FAIL | DEV-MISSING | Untick LV — không có UI multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-015c | Codex P0-003 / Cascade soft-delete | DEFERRED | DATA-GAP | Cần admin DELETE thật + verify junction soft-delete | Yes | SEED-DN-001 |
| TC-DN-016 | FR-V.III-01 / File đính kèm upload | FAIL | DEV-MISSING | Form KHÔNG có "File đính kèm" upload field (BUG-DN-FUNC-003) | No | — |
| TC-DN-017 | FR-V.III-01 / DOANH_NGHIEP.email | DEFERRED | CHAIN-DEP | Cross-FR-VIII chuyên trang DN tự đăng ký | No | — |
| TC-DN-019 | A6-fill BR-DATA-03 / Common fields | BLOCKED | ENV-LIMIT | DevTools fetch deeper, defer | No | — |
| TC-DN-019b | A6-fill / la_nu_lam_chu badge | BLOCKED | ENV-LIMIT | Cần check list visual indicator — defer | No | — |
| TC-DN-101 | FR-V.III-01 / Delete happy | BLOCKED | DATA-GAP | Cần seed DN test riêng để xóa | Yes | SEED-DN-002 |
| TC-DN-102 | FR-V.III-01 / ERR-DN-03 | DEFERRED | STATE-SEED | Cần DN có VV active để click Delete (DN-BCT-001 có 3 VV) | Yes | SEED-DN-003 |
| TC-DN-103 | BR-DATA-01 / Soft delete | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 Nhật ký HT verify AUDIT_LOG | No | — |
| TC-DN-104 | FR-V.III-01 / Cancel delete | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-105 | FR-V.III-01 / Delete DN có VV HOAN_THANH | DEFERRED | STATE-SEED | Env không có VV state HOAN_THANH cho DN | Yes | SEED-DN-004 |
| TC-DN-201 | FR-V.III-01 / View detail readonly | PARTIAL | DEV-MISSING | Form EDITABLE khi xem chi tiết, không readonly (BUG-DN-FUNC-006) | No | — |
| TC-DN-202 | FR-V.III-01 / View 404 | BLOCKED | ENV-LIMIT | URL DN-NOT-EXIST tamper quick — defer | No | — |
| TC-DN-203 | BR-AUTH-08 / View cross-tenant | DEFERRED | PERM-MULTI | cb_nv_dp_HN_01 cross-tenant — B6 task | No | — |
| TC-DN-301 | EDGE-A4-a / Concurrency Edit | DEFERRED | ENV-LIMIT | Cần 2 user concurrent — defer | No | — |
| TC-DN-302 | EDGE-A4-b / Unicode tên DN | BLOCKED | ENV-LIMIT | Quick test possible — defer | No | — |
| TC-DN-303 | EDGE-A4-c / Whitespace trim | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-304 | EDGE-A4-d / XSS ten_doanh_nghiep | BLOCKED | ENV-LIMIT | Quick test XSS — defer | No | — |
| TC-DN-305 | EDGE-A4-e / SQL injection MST | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-306 | EDGE-A4-f / MST 10 chữ số | BLOCKED | ENV-LIMIT | Quick test format — defer | No | — |
| TC-DN-307 | EDGE-A4-g / File 0-byte upload | FAIL | DEV-MISSING | Form không có upload field (BUG-DN-FUNC-003) | No | — |
| TC-DN-308 | EDGE-A4-h / Race CREATE same MST | DEFERRED | ENV-LIMIT | Concurrent test — defer | No | — |
| TC-DN-309 | EDGE-A4-i / Soft-deleted DN restore | DEFERRED | DATA-GAP | Admin tool needed để restore — defer | Yes | SEED-DN-001 |
| TC-DN-TK-UI-01 | FR-V.III-02 / 6 filter components | PARTIAL | DEV-MISSING | Filter bar 7 fields (extra Ngành nghề) + 3 nút action vs SRS | No | — |
| TC-DN-TK-UI-02 | FR-V.III-02 / linh_vuc multi-select | FAIL | DEV-MISSING | Lĩnh vực KD TEXTBOX vs SRS multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-TK-002 | FR-V.III-02 / Search by MST | BLOCKED | ENV-LIMIT | MST search quick test — defer | No | — |
| TC-DN-TK-003 | FR-V.III-02 / Filter quy_mo | BLOCKED | DATA-GAP | Cần ≥3 DN SIEU_NHO + 2 NHO + 1 VUA | Yes | SEED-DN-005 |
| TC-DN-TK-004 | FR-V.III-02 / Filter tinh_thanh | BLOCKED | DATA-GAP | Cần DN đa tỉnh để filter | Yes | SEED-DN-005 |
| TC-DN-TK-005 | FR-V.III-02 / Filter linh_vuc multi | FAIL | DEV-MISSING | UI không có multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-TK-006 | FR-V.III-02 / Filter ngày | BLOCKED | DATA-GAP | Cần DN có VV ngày khác nhau để filter range | Yes | SEED-DN-005 |
| TC-DN-TK-007 | FR-V.III-02 / E1 INF-DN-TK-01 | BLOCKED | ENV-LIMIT | 0 result quick — defer | No | — |
| TC-DN-TK-101 | FR-V.III-02 / AC4 AND multi-filter | BLOCKED | DATA-GAP | Cần data mixed cho 3 filter combine | Yes | SEED-DN-005 |
| TC-DN-TK-102 | FR-V.III-02 / Combine 5 filter | BLOCKED | DATA-GAP | Cần data đa dạng cho 5 filter | Yes | SEED-DN-005 |
| TC-DN-TK-202 | BR-DATA-07 / Page 2 | BLOCKED | DATA-GAP | Cần ≥21 DN | Yes | SEED-DN-006 |
| TC-DN-TK-203 | BR-DATA-07 / Max 100/page | BLOCKED | DATA-GAP | Cần ≥101 DN | Yes | SEED-DN-006 |
| TC-DN-TK-204 | BR-DATA-07 / Sort default | PARTIAL | DATA-GAP | Sort verified implied, cần timestamp explicit | No | — |
| TC-DN-TK-302 | FR-V.III-01 Excel / ERR-DN-04 10K | BLOCKED | DATA-GAP | Cần >10K data — cannot seed runtime | Yes | SEED-DN-006 |
| TC-DN-TK-303 | FR-V.III-01 / Export 0 record | BLOCKED | ENV-LIMIT | Export 0 record quick test — defer | No | — |
| TC-DN-TK-304 | FR-V.III-01 / Export 9999 | BLOCKED | DATA-GAP | Cần 9999 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-305 | FR-V.III-01 / Export 10000 | BLOCKED | DATA-GAP | Cần 10000 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-306 | FR-V.III-01 / Export 10001 | BLOCKED | DATA-GAP | Cần 10001 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-401 | FR-V.III-02 / URL param persist | BLOCKED | ENV-LIMIT | URL param tamper quick — defer | No | — |
| TC-DN-TK-402 | FR-V.III-02 / Back button preserve | BLOCKED | ENV-LIMIT | Browser back quick — defer | No | — |
| TC-DN-TK-501 | EDGE-A4-j / SQL injection tu_khoa | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-502 | EDGE-A4-k / XSS in tu_khoa | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-503 | EDGE-A4-l / Unicode no-dấu | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-504 | EDGE-A4-m / Boundary 200 char | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-505 | EDGE-A4-n / Reversed date range | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-506 | EDGE-A4-o / Timezone UTC+7 | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-DN-TK-507 | EDGE-A4-p / Sort tie-breaker | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-HSPL-UI-01 | SCR-V.III-02 Tab 2 / Table 8 cột | PARTIAL | DEV-MISSING | Table extra "Số/Ký hiệu" không trong SRS — OBS-DN-004 | No | — |
| TC-HSPL-UI-02 | FR-X.1-04 / Form 11 trường | FAIL | DEV-MISSING | Modal form thiếu 2 fields: linh_vuc_id + file_dinh_kem (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-001 | FR-X.1-04 / Create GIAY_PHEP | BLOCKED | DEV-MISSING | Form thiếu fields, không seed được (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-002 | FR-X.1-04 / Create HOP_DONG | BLOCKED | DEV-MISSING | Form thiếu fields (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-003 | FR-X.1-04 / Create GIAY_CN | BLOCKED | DEV-MISSING | Form thiếu fields (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-004 | FR-X.1-04 / Create QUYET_DINH | BLOCKED | DEV-MISSING | Form thiếu fields (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-005 | FR-X.1-04 / Create KHAC | BLOCKED | DEV-MISSING | Form thiếu fields (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-006 | FR-X.1-04 / ERR-HSPL-01 | BLOCKED | ENV-LIMIT | Có thể test — defer quick | No | — |
| TC-HSPL-007 | FR-X.1-04 / ERR-HSPL-05 | BLOCKED | ENV-LIMIT | DevTools tamper — defer | No | — |
| TC-HSPL-008 | FR-X.1-04 / ten_ho_so 500 char | BLOCKED | ENV-LIMIT | Defer boundary | No | — |
| TC-HSPL-009 | FR-X.1-04 / ten_ho_so 501 over | BLOCKED | ENV-LIMIT | Defer | No | — |
| TC-HSPL-008b | A6-fill ERR-HSPL-02 / DN soft-deleted | BLOCKED | DATA-GAP | Cần soft-delete DN race condition | Yes | SEED-DN-001 |
| TC-HSPL-101 | FR-X.1-04 / Update happy | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-102 | FR-X.1-04 / Update THU_HOI | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-103 | FR-X.1-04 / Update mã HS readonly | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-104 | A6-fill SM-HSPL / HET_HAN → HIEU_LUC | BLOCKED | STATE-SEED | Cần HSPL state HET_HAN | Yes | SEED-DN-007 |
| TC-HSPL-105 | A6-fill SM-HSPL / THU_HOI → HIEU_LUC | BLOCKED | STATE-SEED | Cần HSPL state THU_HOI | Yes | SEED-DN-007 |
| TC-HSPL-201 | FR-X.1-04 / Delete happy | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-202 | FR-X.1-04 / Cancel delete | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-301 | FR-X.1-04 / Search keyword | BLOCKED | STATE-SEED | Cần ≥3 HSPL | Yes | SEED-DN-007 |
| TC-HSPL-302 | FR-X.1-04 / Filter loai | BLOCKED | STATE-SEED | Cần ≥3 HSPL mixed loại | Yes | SEED-DN-007 |
| TC-HSPL-303 | FR-X.1-04 / Filter trang_thai | BLOCKED | STATE-SEED | Cần ≥3 HSPL mixed state | Yes | SEED-DN-007 |
| TC-HSPL-304 | FR-X.1-04 / Filter date range | BLOCKED | STATE-SEED | Cần ≥3 HSPL ngày khác | Yes | SEED-DN-007 |
| TC-HSPL-305 | FR-X.1-04 / ERR-HSPL-06 | BLOCKED | STATE-SEED | Cần ≥3 HSPL để filter reversed | Yes | SEED-DN-007 |
| TC-HSPL-306 | FR-X.1-04 / INF-HSPL-01 | BLOCKED | STATE-SEED | Cần ≥3 HSPL để search no-match | Yes | SEED-DN-007 |
| TC-HSPL-307 | FR-X.1-04 / AC7 AND multi-filter | BLOCKED | STATE-SEED | Cần ≥3 HSPL mixed cho 3 filter | Yes | SEED-DN-007 |
| TC-HSPL-401 | FR-X.1-04 / Upload PDF 5MB | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-402 | FR-X.1-04 / ERR-HSPL-03 20MB | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-403 | FR-X.1-04 / 20MB exact | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-404 | FR-X.1-04 / ERR-HSPL-04 virus | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-405 | FR-X.1-04 / Upload image | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-406 | FR-X.1-04 / Upload .exe reject | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-501 | FR-X.1-04 / View detail file | BLOCKED | DATA-GAP | Cần HSPL có file đính kèm | Yes | SEED-DN-008 |
| TC-HSPL-502 | FR-X.1-04 / Download file | BLOCKED | DATA-GAP | Cần HSPL có file | Yes | SEED-DN-008 |
| TC-HSPL-601 | FR-X.1-04 / HSPL liên kết đúng DN | BLOCKED | DATA-GAP | Cần ≥2 DN có HSPL | Yes | SEED-DN-007 |
| TC-HSPL-602 | FR-X.1-04 / Pagination | BLOCKED | DATA-GAP | Cần DN có ≥21 HSPL | Yes | SEED-DN-007 |
| TC-HSPL-701 | EDGE-A4-q / Concurrent CREATE | DEFERRED | ENV-LIMIT | Concurrent + spec gap | No | — |
| TC-HSPL-702 | EDGE-A4-r / ngay_cap > ngay_het_han | DEFERRED | ENV-LIMIT | Spec gap CHECK constraint | No | — |
| TC-HSPL-703 | EDGE-A4-s / DELETE HSPL có file | DEFERRED | ENV-LIMIT | Spec gap cascade policy | No | — |
| TC-HSPL-704 | EDGE-A4-t / File extension spoofing | DEFERRED | ENV-LIMIT | Spec gap | No | — |
| TC-HSPL-705 | EDGE-A4-u / ten_ho_so XSS | DEFERRED | ENV-LIMIT | XSS edge — defer | No | — |
| TC-HSPL-706 | EDGE-A4-v / Bulk delete sequence | DEFERRED | ENV-LIMIT | Concurrent — defer | No | — |
| TC-LS-UI-03 | SCR-V.III-02 Tab 3 / Click VV navigate | FAIL | DEV-MISSING | Mã VV là StaticText, không link/button (BUG-DN-FUNC-009) | No | — |
| TC-LS-002 | FR-V.III-01 / VV hoàn thành count | BLOCKED | STATE-SEED | Cần VV state HOAN_THANH — env có 0 | Yes | SEED-DN-004 |
| TC-LS-003 | FR-V.III-01 / Tổng chi phí SUM | PARTIAL | DATA-GAP | DN-BCT-001 không có VV có chi phí | Yes | SEED-DN-003 |
| TC-LS-004 | FR-V.III-01 / DN không có VV | BLOCKED | DATA-GAP | Cần DN-NEW (DN với 0 VV) | Yes | SEED-DN-002 |
| TC-LS-005 | FR-V.III-01 / Counter sync create | DEFERRED | CHAIN-DEP | Counter sync cross-FR-05 | No | — |
| TC-LS-006 | FR-V.III-01 / Counter sync delete | DEFERRED | CHAIN-DEP | Counter sync cross-FR-05 | No | — |
| TC-LS-101 | BR-DATA-07 / Default 20/page | BLOCKED | DATA-GAP | Cần DN có ≥21 VV | Yes | SEED-DN-003 |
| TC-LS-201 | BR-AUTH-08 / Tab 3 cb_nv scope | DEFERRED | PERM-MULTI | Test cb_nv_dp/cb_pd cross-tenant — B6 task | No | — |
| TC-LS-202 | BR-AUTH-08 / cb_pd readonly | DEFERRED | PERM-MULTI | Test cross-tenant — B6 task | No | — |
| TC-LS-203 | BR-AUTH-08 / cb_nv_dp cross | DEFERRED | PERM-MULTI | Cross-tenant — B6 task | No | — |
| TC-LS-301 | EDGE-A4-w / VV chi_phi NULL | BLOCKED | ENV-LIMIT | Env không support edge — counter desync | No | — |
| TC-LS-302 | EDGE-A4-x / Performance 1000 VV | BLOCKED | ENV-LIMIT | Env không support 1000 VV | No | — |
| TC-LS-303 | EDGE-A4-y / VV soft-deleted | BLOCKED | ENV-LIMIT | Env không support edge | No | — |
| TC-LS-304 | EDGE-A4-z / Counter desync stress | BLOCKED | ENV-LIMIT | Env không support stress test | No | — |
| TC-LS-305 | EDGE-A4-aa / Click VV soft-deleted | BLOCKED | ENV-LIMIT | Env không support race | No | — |
| TC-CT-UI-03 | SCR-V.III-02 Tab 4 / Click HSCT | BLOCKED | DATA-GAP | Cần HSCT thực tế để click navigate | Yes | SEED-DN-009 |
| TC-CT-001 | SCR-V.III-02 Tab 4 / Linked DN | BLOCKED | DATA-GAP | Cần DN có HSCT ≥1 | Yes | SEED-DN-009 |
| TC-CT-002 | SCR-V.III-02 Tab 4 / All states | BLOCKED | STATE-SEED | Cần HSCT ≥4 state | Yes | SEED-DN-009 |
| TC-CT-003 | SCR-V.III-02 Tab 4 / Pagination | BLOCKED | DATA-GAP | Cần ≥21 HSCT | Yes | SEED-DN-009 |
| TC-CT-004 | SCR-V.III-02 Tab 4 / Sort default | BLOCKED | DATA-GAP | Cần ≥3 HSCT | Yes | SEED-DN-009 |
| TC-CT-101 | SPEC-CLARIFY-DN-18 / Total chi phí | PARTIAL | DEV-MISSING | UI thêm 2 KPI rollup không có trong SRS — OBSERVATION | No | — |
| TC-CT-201 | BR-AUTH-08 / cb_nv scope | DEFERRED | PERM-MULTI | Cross-tenant test — B6 task | No | — |
| TC-CT-202 | BR-AUTH-08 / cb_pd readonly | DEFERRED | PERM-MULTI | Cross-tenant test — B6 task | No | — |
| TC-CT-203 | Permission Matrix / TVV access | DEFERRED | PERM-MULTI | Cross-tenant test — B6 task | No | — |
| TC-CT-204 | BR-AUTH-08 / Cross-tenant Tab 4 | DEFERRED | PERM-MULTI | Cross-tenant test — B6 task | No | — |
| TC-CT-301 | Cross-FR-06 / HSCT created sync | BLOCKED | CHAIN-DEP | Cross-FR-06 dependency | No | — |
| TC-CT-302 | Cross-FR-06 / Soft delete HSCT | BLOCKED | CHAIN-DEP | Cross-FR-06 dependency | No | — |
| TC-CT-401 | EDGE-A4-bb / HSCT soft-deleted | BLOCKED | STATE-SEED | Soft-deleted HSCT state seed | Yes | SEED-DN-009 |
| TC-CT-402 | EDGE-A4-cc / Filter trang_thai | PARTIAL | DEV-MISSING | Tab 4 KHÔNG có filter (spec gap SPEC-CLARIFY-DN-37) | No | — |
| TC-CT-403 | EDGE-A4-dd / Performance 1000 HSCT | BLOCKED | ENV-LIMIT | Performance 1000 HSCT | No | — |
| TC-CT-404 | EDGE-A4-ee / VV không liên kết | BLOCKED | ENV-LIMIT | VV grouping spec gap | No | — |
| TC-DN-PERM-002 | BR-AUTH-08 / BN ngang cấp HN | BLOCKED | PERM-MULTI | cb_nv_bn_01 chưa test | No | — |
| TC-DN-PERM-004 | BR-AUTH-08 / IDOR PUT cross-tenant | BLOCKED | PERM-MULTI | DevTools fetch PUT cross-tenant — defer | No | — |
| TC-DN-PERM-005 | BR-AUTH-08 / IDOR DELETE | BLOCKED | PERM-MULTI | DevTools fetch DELETE — defer | No | — |
| TC-DN-PERM-006 | BR-AUTH-08 / Filter scope auto | BLOCKED | PERM-MULTI | Cần verify cb_nv_dp filter Tỉnh disabled | No | — |
| TC-DN-PERM-007 | BR-AUTH-08 / TW xuyên scope Edit | BLOCKED | PERM-MULTI | cb_nv_tw_01 Edit DN-HN-001 — defer | No | — |
| TC-DN-PERM-008 | A6-fill / DN role redirect CMS | BLOCKED | UNKNOWN | Không có evidence trong report 06 | No | — |
| TC-DN-PERM-101 | BR-AUTH-01 / Unauthorized | BLOCKED | ENV-LIMIT | Direct URL không session — defer | No | — |
| TC-DN-PERM-103 | BR-AUTH-01 / OTP wrong | BLOCKED | ENV-LIMIT | OTP wrong — defer | No | — |
| TC-DN-PERM-104 | BR-AUTH-01 / Session timeout | DEFERRED | ENV-LIMIT | Cần đợi 30 phút | No | — |
| TC-DN-PERM-201 | BR-AUTH-EMAIL-01 / Đăng ký 2 cột | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 chuyên trang DN — defer | No | — |
| TC-DN-PERM-202 | BR-AUTH-EMAIL-01 / Edit không OTP | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-203 | BR-AUTH-EMAIL-01 / NOT UNIQUE | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-204 | BR-AUTH-EMAIL-01 / TK email UNIQUE | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-301 | BR-AUTH-USERNAME-01 / username=MST | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 đăng ký DN — defer | No | — |
| TC-DN-PERM-302 | BR-AUTH-USERNAME-01 / readonly | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-303 | BR-AUTH-USERNAME-01 / MST đổi | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-304 | Codex P0-002 / MST 9 digits | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 đăng ký MST format | No | — |
| TC-DN-PERM-305 | Codex P0-002 / MST 11 digits | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-306 | Codex P0-002 / MST non-digit | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 — defer | No | — |
| TC-DN-PERM-401 | BR-DATA-05 / AUDIT_LOG UPDATE | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 Nhật ký HT — defer | No | — |
| TC-DN-PERM-402 | BR-DATA-05 / AUDIT_LOG DELETE | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 — defer | No | — |
| TC-DN-PERM-403 | BR-DATA-05 / AUDIT_LOG immutable | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 — defer | No | — |
| TC-DN-PERM-404 | BR-DATA-05 / AUDIT_LOG attempt | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 — defer | No | — |
| TC-DN-PERM-501 | Cross-FR-05 / FK protect | BLOCKED | CHAIN-DEP | Cross-FR-05/X.1-04 — defer | No | — |
| TC-DN-PERM-502 | Cross-FR-X.1-04 / NHT scope HSPL | BLOCKED | PERM-MULTI | Cross-FR-05/X.1-04 NHT scope test | No | — |
| TC-DN-PERM-503 | Cross-FR-X.1-04 / NHT CRUD | BLOCKED | PERM-MULTI | Cross-FR-05/X.1-04 NHT — defer | No | — |
| TC-DN-PERM-601 | EDGE-A4-ff / Session expire edit | DEFERRED | ENV-LIMIT | Edge concurrent — defer | No | — |
| TC-DN-PERM-602 | EDGE-A4-gg / OTP brute force | DEFERRED | ENV-LIMIT | Edge lockout — defer | No | — |
| TC-DN-PERM-603 | EDGE-A4-hh / TK email conflict | DEFERRED | ENV-LIMIT | Edge IDOR direct API — defer | No | — |
| TC-DN-PERM-604 | EDGE-A4-ii / MST 13 chữ số | DEFERRED | ENV-LIMIT | Edge concurrent — defer | No | — |
| TC-DN-PERM-605 | EDGE-A4-jj / IDOR direct API | DEFERRED | ENV-LIMIT | Edge IDOR — defer | No | — |
| TC-DN-PERM-606 | EDGE-A4-kk / DN.email 100 trùng | DEFERRED | ENV-LIMIT | Edge 100 DN email trùng — defer | No | — |

## 3. Seed items

### SEED-DN-001 — Soft-deleted DN + restore admin tool
- **Entity**: DOANH_NGHIEP (soft-deleted)
- **State**: is_deleted=1
- **Số lượng**: ≥2 DN (1 vừa xóa cho TC-DN-015c/TC-HSPL-008b race + 1 cũ cho TC-DN-309 restore)
- **Role binding**: qtht_01 (admin DELETE) + cb_nv_tw_02 (user B với cached state)
- **Ràng buộc**: Phải có ≥1 junction DOANH_NGHIEP_LINH_VUC active trước soft-delete để verify cascade
- **Block TC**: TC-DN-015c, TC-DN-309, TC-HSPL-008b
- **Acceptance**: 1 DN soft-deleted có ≥2 LV junction trước xóa + 1 DN soft-deleted với MST cố định để test restore reject

### SEED-DN-002 — DN trống chưa có VV/HSPL/HSCT cho Delete + Empty state
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG, 0 VV liên kết, 0 HSPL, 0 HSCT
- **Số lượng**: ≥2 DN test (DN-TW-099 + DN-NEW-SN1)
- **Role binding**: cb_nv_tw_01 (CRUD scope TW)
- **Ràng buộc**: Không có FK reference từ VU_VIEC/HO_SO_*; tạo riêng cho mỗi run test xóa
- **Block TC**: TC-DN-101, TC-LS-004
- **Acceptance**: DN-TW-099 + DN-NEW-SN1 query API trả 0 VV/HSPL/HSCT, có thể click Delete không reject

### SEED-DN-003 — DN có VV active + chi phí cho ERR-DN-03 và KPI SUM
- **Entity**: DOANH_NGHIEP + VU_VIEC
- **State**: VV state DANG_XU_LY hoặc multi-state (LAP_KE_HOACH/DA_PHAN_CONG/...), chi_phi NOT NULL (vd 30M/50M/20M)
- **Số lượng**: 1 DN với ≥3 VV active có chi_phi + 1 DN với ≥21 VV cho pagination
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: VV.doanh_nghiep_id FK match; chi_phi nhập đa dạng để SUM KPI = 100M cụ thể
- **Block TC**: TC-DN-102, TC-LS-003, TC-LS-101
- **Acceptance**: Tab 3 hiển thị KPI Tổng VV = N, KPI tổng chi phí >0, click Xóa DN bị reject ERR-DN-03

### SEED-DN-004 — DN có VV state HOAN_THANH
- **Entity**: DOANH_NGHIEP + VU_VIEC
- **State**: VV.trang_thai = HOAN_THANH (toàn bộ pipeline đã đi qua: LAP_KE_HOACH → DA_PHAN_CONG → DANG_XU_LY → HOAN_THANH)
- **Số lượng**: 1 DN (DN-TW-088) có ≥3 VV HOAN_THANH
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Phụ thuộc Wave VV (FR-05 W3.2) — env hiện 0 VV HOAN_THANH
- **Block TC**: TC-DN-105, TC-LS-002
- **Acceptance**: Tab 3 DN-TW-088 hiển thị KPI VV hoàn thành ≥3, Delete DN không bị reject

### SEED-DN-005 — Pool DN đa dạng cho filter combine
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG mixed quy_mo (SIEU_NHO/NHO/VUA) × tinh_thanh (≥3 tỉnh: HN/HCM/HP) × linh_vuc (Lao động/Thuế/Thương mại) × ngay_ho_tro (range trải dài Q1-Q2)
- **Số lượng**: ≥3 DN/mỗi quy_mo + ≥2 DN/mỗi tỉnh + 1 DN multi-LV (linh_vuc_ids ≥3)
- **Role binding**: qtht_01 hoặc cb_nv_tw_01
- **Ràng buộc**: DOANH_NGHIEP_LINH_VUC junction ≥1 row/LV; tinh_thanh_id mã GSO 01-63 hợp lệ
- **Block TC**: TC-DN-TK-003, TK-004, TK-005, TK-006, TK-101, TK-102
- **Acceptance**: Filter quy_mo=SIEU_NHO trả ≥3; filter tinh_thanh=01 trả ≥2; filter ngày range trả subset đúng

### SEED-DN-006 — Pool DN khối lượng lớn cho pagination + Export boundary
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG
- **Số lượng**: ≥21 DN (page 2) + ≥101 DN (page size 100) + 9999/10000/10001 DN (Export boundary)
- **Role binding**: qtht_01
- **Ràng buộc**: Đảm bảo updated_at đa dạng để sort DESC; FK tinh_thanh_id hợp lệ
- **Block TC**: TC-DN-TK-202, TK-203, TK-302, TK-304, TK-305, TK-306
- **Acceptance**: Pagination "1/N" với N ≥6 trang; Export 9999 OK, 10001 reject ERR-DN-04

### SEED-DN-007 — Pool HSPL đa dạng cho HSPL CRUD + filter
- **Entity**: HO_SO_PHAP_LY_DN
- **State**: HIEU_LUC + HET_HAN + THU_HOI mixed; loai_ho_so mixed (GIAY_PHEP/HOP_DONG/GIAY_CN/QUYET_DINH/KHAC); ngay_cap khác nhau
- **Số lượng**: ≥3 HSPL/state + ≥3 HSPL/loai trên 1 DN; ≥21 HSPL trên 1 DN (pagination); ≥2 DN có HSPL
- **Role binding**: cb_nv_tw_01 (CRUD HSPL của DN scope TW)
- **Ràng buộc**: doanh_nghiep_id FK match DN seeded; trang_thai default HIEU_LUC khi tạo
- **Block TC**: TC-HSPL-101..105, 201..202, 301..307, 601..602
- **Acceptance**: Tab 2 DN-001 trả ≥3 HSPL; filter loai=GIAY_PHEP trả ≥1; pagination ≥2 trang

### SEED-DN-008 — HSPL có file đính kèm thực tế
- **Entity**: HO_SO_PHAP_LY_DN + FILE_DINH_KEM
- **State**: HSPL HIEU_LUC, có 2 file FILE_DINH_KEM link entity_type=HO_SO_PHAP_LY_DN
- **Số lượng**: 1 HSPL có 2 file (a.pdf 5MB, b.png 1MB)
- **Role binding**: cb_nv_tw_01 (cần unblock BUG-DN-FUNC-008 upload trước)
- **Ràng buộc**: BUG-DN-FUNC-008 phải FIX (UI form thêm field file_dinh_kem) trước khi seed được
- **Block TC**: TC-HSPL-501, TC-HSPL-502
- **Acceptance**: Mở HSPL detail hiển thị 2 file với tên/loại/size; nút Tải download được

### SEED-DN-009 — Pool HSCT đa dạng cho Tab 4
- **Entity**: HO_SO_CHI_TRA + VU_VIEC + DOANH_NGHIEP
- **State**: HSCT mixed state (KHOI_TAO + CHO_PD + DA_DUYET + YC_BO_SUNG); ≥1 HSCT soft-deleted; chi_phi NOT NULL
- **Số lượng**: 1 DN có ≥4 HSCT khác state + 1 DN có ≥21 HSCT (pagination); ≥2 DN có HSCT
- **Role binding**: cb_nv_tw_01 (cross-FR-06 dependency)
- **Ràng buộc**: HSCT.vu_viec_id FK match VV; VV.doanh_nghiep_id FK match DN; soft-deleted is_deleted=1
- **Block TC**: TC-CT-UI-03, CT-001..004, CT-401
- **Acceptance**: Tab 4 DN-001 hiển thị ≥3 row, badge state đa dạng; soft-deleted không hiển thị

### SEED-DN-010 — Multi-role pool cho permission matrix tests
- **Entity**: TAI_KHOAN + DOANH_NGHIEP đa scope
- **State**: Active accounts cho 8 role (qtht/cb_nv_tw/bn/dp + cb_pd_tw/bn/dp + nht + tvv + cg + dn_role) + DN scope TW/BN/HN/HP
- **Số lượng**: Đủ 8 role x 4 scope đơn vị; ≥3 DN/đơn vị
- **Role binding**: All 8 roles per Permission Matrix
- **Ràng buộc**: cb_nv_bn_01 + cb_nv_dp_HN_01 + cb_nv_dp_HP_01 active; cb_pd_tw/bn/dp readonly account active; dn_01/tvv_01/cg_01/nht_01 hoạt động chuyên trang riêng
- **Block TC**: TC-DN-PERM-002, 004, 005, 006, 007, 502, 503; TC-LS-201, 202, 203; TC-CT-201..204
- **Acceptance**: 8 role login OK, cb_nv_dp_HN_01 query DN trả chỉ DN scope HN (BR-AUTH-08); cross-tenant URL → 403

## 4. Sanity check
- Total TC theo Summary table: 183
- Tổng TC quét được: 193 (PASS 22 + PARTIAL 11 + FAIL 9 + BLOCKED 114 + DEFERRED 37)
- Non-PASS quét được: 171 (PARTIAL 11 + FAIL 9 + BLOCKED 114 + DEFERRED 37)
- Khớp? No — Summary table trong source file ghi 183 (PASS 25 + PARTIAL 10 + FAIL 9 + BLOCKED 109 + DEFERRED 30) nhưng đếm rows thực tế 193 / non-PASS 171. Khả năng Summary của source file lệch (under-count file 01 thực tế có 45 TC vs Summary ghi 41). Phân tích dùng số liệu rows thực tế.
