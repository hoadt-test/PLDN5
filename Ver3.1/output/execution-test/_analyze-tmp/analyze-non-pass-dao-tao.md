# Phân tích non-PASS — Đào tạo (FR-03)

> Source: result-dao-tao-all.md
> Tổng TC trong Summary: 359
> Non-PASS rows extracted: 261
> NEED-SEED items: 14
> SPEC-PENDING TCs: 10

## 1. Counters

| Category | Count |
|---|---|
| DATA-GAP | 71 |
| STATE-SEED | 58 |
| DEV-MISSING | 0 |
| SPEC-PENDING | 10 |
| CHAIN-DEP | 4 |
| ENV-LIMIT | 38 |
| PERM-MULTI | 49 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 17 |
| UNKNOWN | 14 |

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-KH-NAM-H-004 | FR-III-14 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch user cb_nv_bn_01 để verify scope BN | No | — |
| TC-KH-NAM-N-009 | FR-III-14 Inputs r2 | N/A | OUT-OF-SCOPE | Mô hình A v3.5 đảo chiều, KH năm bỏ FK ctdt_id | No | — |
| TC-KH-NAM-N-014 | FR-III-14 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch user CB_NV_BN cross-cấp | No | — |
| TC-KH-NAM-S-019 | FR-III-15 AC2 | DEFERRED | STATE-SEED | KH-001 đã advance DA_DUYET, cần seed CHO_DUYET mới | Yes | SEED-DT-001 |
| TC-KH-NAM-S-025 | FR-III-16 BR-FLOW-05 | DEFERRED | ENV-LIMIT | Cần mock outbound Cổng PLQG trả 503 | No | — |
| TC-KH-NAM-P-026 | Permission DN | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-KH-NAM-E-028 | FR-III-16 idempotency | DEFERRED | ENV-LIMIT | UI race condition double-click | No | — |
| TC-KH-NAM-E-029 | BR-EC-01 | DEFERRED | PERM-MULTI | Concurrent multi-session 2 CB_PD_TW | No | — |
| TC-CTDT-H-001 | FR-III-01 UI | DEFERRED | ENV-LIMIT | UI inspect chưa load, execution dùng API mode | No | — |
| TC-CTDT-H-002 | FR-III-01 Form | DEFERRED | ENV-LIMIT | UI inspect form chưa thực hiện | No | — |
| TC-CTDT-H-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-CTDT-H-005 | Expandable | DEFERRED | ENV-LIMIT | UI test endpoint khoa-hocs filter ctdtId | No | — |
| TC-CTDT-X-012 | Cross FR-10 DM | DEFERRED | ENV-LIMIT | UI dropdown verify chưa thực hiện | No | — |
| TC-CTDT-X-013 | DM Hình thức | N/A | OUT-OF-SCOPE | Field Hình thức ở KH level, không CTĐT | No | — |
| TC-CTDT-N-017 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-CTDT-X-020 | Soft-delete cascade | DEFERRED | STATE-SEED | Cần orchestration KH soft delete first | Yes | SEED-DT-002 |
| TC-CTDT-N-026 | ERR-EXP-01 10k row | DEFERRED | DATA-GAP | Cần seed >10000 CTĐT record | Yes | SEED-DT-003 |
| TC-CTDT-P-027 | Public DN/NHT | DEFERRED | PERM-MULTI | Switch role DN + endpoint public chuyên trang | No | — |
| TC-CTDT-E-030 | Concurrent | DEFERRED | PERM-MULTI | Multi-session concurrent 2 CB_NV_TW | No | — |
| TC-CTDT-X-031 | Cross-module DM cascade | DEFERRED | CHAIN-DEP | Cần FR-10 DM soft-delete orchestration | No | — |
| TC-DEXUAT-H-001 | UI Tab Đề xuất | DEFERRED | ENV-LIMIT | UI Tab verify, execution dùng API mode | No | — |
| TC-DEXUAT-H-002 | Cổng PLQG DN | DEFERRED | ENV-LIMIT | External Cổng PLQG không test được env | No | — |
| TC-DEXUAT-H-003 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_TW chính thức | No | — |
| TC-DEXUAT-H-004 | Filter trạng thái | BLOCKED | DATA-GAP | Còn 1 record DA_TIEP_NHAN residue + 0 MOI | Yes | SEED-DT-004 |
| TC-DEXUAT-H-005 | Output truncate | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-DEXUAT-H-007 | NHT source | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DEXUAT-N-011 | ERR-DX-02 | DEFERRED | PERM-MULTI | External DN role | No | — |
| TC-DEXUAT-H-013 | SM transition | DEFERRED | STATE-SEED | Cần seed đề xuất DA_TIEP_NHAN + KH năm | Yes | SEED-DT-005 |
| TC-DEXUAT-P-014 | Cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-DEXUAT-E-015 | Idempotency | DEFERRED | ENV-LIMIT | External DN flow Cổng | No | — |
| TC-DEXUAT-E-016 | Concurrency receive | DEFERRED | STATE-SEED | Cần seed MOI + multi-session | Yes | SEED-DT-004 |
| TC-DEXUAT-E-017 | Boundary nội dung | DEFERRED | ENV-LIMIT | External DN flow Cổng | No | — |
| TC-LICH-H-001 | UI Tab Lịch học | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-LICH-H-002 | Edit-rule readonly | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-LICH-H-004 | Tỷ lệ chuyên cần | DEFERRED | STATE-SEED | Cần seed HV + điểm danh đầy đủ | Yes | SEED-DT-006 |
| TC-LICH-H-005 | Empty state | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA 0 buổi | Yes | SEED-DT-007 |
| TC-LICH-H-008 | Edit-rule violation | DEFERRED | STATE-SEED | Cần seed KH state DA_CONG_KHAI | Yes | SEED-DT-008 |
| TC-LICH-H-009 | Sửa buổi học | DEFERRED | STATE-SEED | Cần seed buổi học cụ thể | Yes | SEED-DT-009 |
| TC-LICH-H-010 | Edit-rule DA_KET_THUC | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC + buổi học | Yes | SEED-DT-010 |
| TC-LICH-H-012 | Xóa buổi có điểm danh | DEFERRED | STATE-SEED | Cần seed buổi học + điểm danh | Yes | SEED-DT-009 |
| TC-LICH-S-013 | Auto-transition cron | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-S-014 | Auto-transition cron | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-S-015 | AT idempotency | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-N-019 | Boundary overlap | DEFERRED | STATE-SEED | Cần multi lich-hoc seed cùng GV | Yes | SEED-DT-009 |
| TC-KH-H-001 | Tab Thông tin UI | DEFERRED | ENV-LIMIT | UI inspect chưa load | No | — |
| TC-KH-H-003 | Expandable | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KH-H-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-KH-H-007 | Dropdown CTĐT | DEFERRED | ENV-LIMIT | UI dropdown verify | No | — |
| TC-KH-H-008 | Cross FR-04 GV | DEFERRED | ENV-LIMIT | UI dropdown verify TVV | No | — |
| TC-KH-N-016 | SM guard HV | DEFERRED | DATA-GAP | Chưa test guard COUNT HV vì cần seed 5 HV | Yes | SEED-DT-011 |
| TC-KH-S-018 | T2 approve | BLOCKED | PERM-MULTI | Self-approve blocked SoD, cần user cb_pd_tw_02 | No | — |
| TC-KH-S-021 | T5 start | DEFERRED | STATE-SEED | /start không test risk corruption seed | Yes | SEED-DT-008 |
| TC-KH-S-022 | T6 finish | DEFERRED | STATE-SEED | /finish không test risk corruption | Yes | SEED-DT-010 |
| TC-KH-S-023 | T7 submit-result | DEFERRED | STATE-SEED | /submit-result chưa test, cần seed đủ điểm | Yes | SEED-DT-006 |
| TC-KH-S-024 | T8 approve-result | DEFERRED | STATE-SEED | /approve-result chưa test | Yes | SEED-DT-012 |
| TC-KH-S-025 | T9 reject-result | DEFERRED | STATE-SEED | /reject-result chưa test | Yes | SEED-DT-012 |
| TC-KH-N-030 | SM invalid | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-031 | ERR-PD-01 cấp | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-032 | ERR-PD-02 lý do | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-033 | SM guard cancel | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-P-036 | Public DN/NHT | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-P-037 | Cross-cấp | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-038 | Optimistic lock | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-039 | Edge công khai | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-040 | Edge guard HV | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-041 | SEQ auto-gen | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-042 | Audit lifecycle | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-X-043 | Cross FR-04 cascade | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-044 | Token demote | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-S-045 | Race AT submit | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-DK-UI-01 | Tab Học viên UI | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-DK-UI-02 | Cổng PLQG form | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DK-002 | Filter trạng thái | DEFERRED | DATA-GAP | Cần seed DK đa trạng thái | Yes | SEED-DT-013 |
| TC-DK-003 | DN view list | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-001 | DN cử HV | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DK-H-002 | NHT đăng ký | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-003 | TVV đăng ký | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-004 | Thêm thủ công | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA | Yes | SEED-DT-006 |
| TC-DK-H-005 | Import Excel | DEFERRED | DATA-GAP | Cần file Excel mẫu + 10 HV seed | Yes | SEED-DT-014 |
| TC-DK-H-006 | Duyệt ĐK | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-H-007 | Từ chối ĐK | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-N-001 | ERR-DK-DT-03 slot full | DEFERRED | DATA-GAP | Cần seed slot full 20 DK + Cổng | Yes | SEED-DT-015 |
| TC-DK-N-002 | ERR-DK-DT-02 trùng | DEFERRED | STATE-SEED | Cần seed DK trước + Cổng | Yes | SEED-DT-013 |
| TC-DK-N-003 | ERR-DK-DT-01 chưa công khai | DEFERRED | STATE-SEED | Cần seed KH DA_DUYET không công khai | Yes | SEED-DT-016 |
| TC-DK-N-004 | BR-FLOW-04 reject empty | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-N-005 | Email format | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-P-001 | BR-AUTH-08 cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-DK-P-002 | CB_PD không duyệt | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-DK-E-001 | Concurrency slot cuối | DEFERRED | ENV-LIMIT | External Cổng + multi-session | No | — |
| TC-DK-E-002 | Hủy KH notify | DEFERRED | STATE-SEED | Cần seed KH có 5 DK DA_DUYET | Yes | SEED-DT-011 |
| TC-DK-E-003 | Boundary thời gian | DEFERRED | ENV-LIMIT | External Cổng + cron test | No | — |
| TC-DK-E-004 | Hủy self-service | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-E-005 | Idempotency double-click | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-E-006 | Concurrency approve | DEFERRED | PERM-MULTI | Multi-session 2 CB_NV_TW | No | — |
| TC-DK-N-006 | Special character XSS | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-KQ-UI-01 | UI Tab Lịch học | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KQ-UI-02 | UI Tab KQ KT | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KQ-002 | Filter họ tên DAT | DEFERRED | STATE-SEED | Cần seed KH HOAN_THANH 10 HV | Yes | SEED-DT-017 |
| TC-KQ-003 | Pagination | DEFERRED | DATA-GAP | Cần seed ≥25 KQ | Yes | SEED-DT-017 |
| TC-KQ-H-001 | Điểm danh cell | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA + HV | Yes | SEED-DT-006 |
| TC-KQ-H-002 | Bulk attendance | DEFERRED | STATE-SEED | Cần seed KH + HV bulk | Yes | SEED-DT-006 |
| TC-KQ-H-003 | Import Excel KQ | DEFERRED | DATA-GAP | Cần file Excel mẫu | Yes | SEED-DT-014 |
| TC-KQ-H-004 | Nhập điểm 8.5 KHA | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC HV | Yes | SEED-DT-010 |
| TC-KQ-H-005 | Điểm 9.5 GIOI | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-H-006 | Điểm 4.5 KHONG_DAT | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-H-007 | Điểm 5.0 boundary | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-KQ-03 boundary 5.0 DAT/TB | Yes | SEED-DT-010 |
| TC-KQ-S-001 | Trình KQ happy | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC đủ điểm | Yes | SEED-DT-010 |
| TC-KQ-S-002 | Guard điểm danh thiếu | DEFERRED | STATE-SEED | Cần seed KH thiếu điểm danh | Yes | SEED-DT-010 |
| TC-KQ-S-003 | Guard điểm KT thiếu | DEFERRED | STATE-SEED | Cần seed KH thiếu điểm KT | Yes | SEED-DT-010 |
| TC-KQ-S-004 | SM invalid | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA | Yes | SEED-DT-006 |
| TC-KQ-N-001 | Điểm <0 | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC | Yes | SEED-DT-010 |
| TC-KQ-N-002 | Điểm >10 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-N-003 | Sửa sau CHO_DUYET_KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-KQ-N-004 | Sửa sau DA_KET_THUC | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC | Yes | SEED-DT-010 |
| TC-KQ-N-005 | Import sai format | DEFERRED | DATA-GAP | Cần file Excel sai | Yes | SEED-DT-014 |
| TC-KQ-N-006 | Import mã HV sai | DEFERRED | DATA-GAP | Cần file Excel có mã sai | Yes | SEED-DT-014 |
| TC-KQ-P-001 | CB_PD chỉ READ | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-KQ-P-002 | BR-AUTH-08 cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-KQ-P-003 | DN view-only | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-KQ-E-001 | Boundary 0 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-002 | Boundary 10 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-003 | Điểm lẻ 7.5 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-004 | Half-class điểm danh | DEFERRED | STATE-SEED | Cần seed 6 HV × 6 buổi | Yes | SEED-DT-006 |
| TC-KQ-E-005 | Concurrency điểm | DEFERRED | PERM-MULTI | Multi-session 2 CB | No | — |
| TC-KQ-E-006 | Chuyên cần <50% threshold | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-KQ-E-007 | KH 0 HV trình KQ | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-KQ-E-008 | Idempotency import | DEFERRED | DATA-GAP | Cần file Excel | Yes | SEED-DT-014 |
| TC-KQ-N-007 | Special character nhận xét | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-CB-001 | Tab ẨN CHO_DUYET_KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-002 | Tab HIỂN THỊ HOAN_THANH | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-CB-003 | Filter xếp loại DAT | DEFERRED | STATE-SEED | Cần seed KH HOAN_THANH 5 HV mix | Yes | SEED-DT-017 |
| TC-CB-H-001 | CB PD duyệt KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-H-002 | CB PD từ chối KQ | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-003 | Auto-gen mã CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-004 | Mass 50 HV | DEFERRED | DATA-GAP | Cần seed 50 HV DAT | Yes | SEED-DT-018 |
| TC-CB-H-005 | KHONG_DAT no CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-006 | Tải PDF CN | DEFERRED | STATE-SEED | Cần auto-gen CHUNG_NHAN entity | Yes | SEED-DT-017 |
| TC-CB-H-007 | DN tải PDF | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-N-001 | ERR-PD-01 khác cấp | DEFERRED | PERM-MULTI | Switch role CB_PD_DP | No | — |
| TC-CB-N-002 | Reject empty lý do | DEFERRED | STATE-SEED | Cần seed CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-N-003 | Reject <10 ký lý do | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-N-004 | KHONG_DAT no CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-017 |
| TC-CB-N-005 | Signing service fail | DEFERRED | ENV-LIMIT | Mock signing service không có | No | — |
| TC-CB-P-001 | CB NV không duyệt KQ | DEFERRED | PERM-MULTI | Switch role | No | — |
| TC-CB-P-002 | DN scope CN | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-P-003 | NHT scope CN | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-E-001 | Mass 100 HV | DEFERRED | DATA-GAP | Cần heavy seed 100 HV | Yes | SEED-DT-018 |
| TC-CB-E-002 | Reject rồi resubmit | DEFERRED | STATE-SEED | Cần seed CHO_DUYET_KQ đã reject | Yes | SEED-DT-012 |
| TC-CB-E-003 | SEQ continuity | DEFERRED | STATE-SEED | Cần seed 2 KH | Yes | SEED-DT-012 |
| TC-CB-E-004 | Idempotency cấp lại | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-CB-E-005 | Storage 429 rate | DEFERRED | ENV-LIMIT | Mock storage không có | No | — |
| TC-CB-E-006 | Idempotency download | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-BG-UI-02 | Form Thêm/Sửa BG | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-BG-002 | Filter VIDEO | DEFERRED | DATA-GAP | Cần seed BG mix loại | Yes | SEED-DT-019 |
| TC-BG-003 | Filter cong_khai | DEFERRED | DATA-GAP | Cần seed BG mix cong_khai | Yes | SEED-DT-019 |
| TC-BG-004 | Search AND | DEFERRED | DATA-GAP | Cần seed BG mix | Yes | SEED-DT-019 |
| TC-BG-007 | PDF 19.5MB | DEFERRED | DATA-GAP | Cần file PDF upload vật lý | Yes | SEED-DT-014 |
| TC-BG-008 | PDF orphan | DEFERRED | DATA-GAP | Cần file upload | Yes | SEED-DT-014 |
| TC-BG-009 | VIDEO YouTube short | DEFERRED | ENV-LIMIT | Cần test create video | No | — |
| TC-BG-010 | VIDEO YouTube full | DEFERRED | ENV-LIMIT | Cần test create | No | — |
| TC-BG-011 | Sửa metadata BG | DEFERRED | STATE-SEED | Cần seed BG-001 PDF | Yes | SEED-DT-019 |
| TC-BG-012 | Replace file PDF | DEFERRED | DATA-GAP | Cần upload file mới | Yes | SEED-DT-014 |
| TC-BG-013 | Xóa BG orphan | DEFERRED | STATE-SEED | Cần seed BG-003 orphan | Yes | SEED-DT-019 |
| TC-BG-014 | Xóa BG đang dùng | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-14 + seed | Yes | SEED-DT-019 |
| TC-BG-015 | Toggle cong_khai | DEFERRED | STATE-SEED | Cần seed BG-005 | Yes | SEED-DT-019 |
| TC-BG-016 | Toggle cong_khai off | DEFERRED | STATE-SEED | Cần seed BG-006 | Yes | SEED-DT-019 |
| TC-BG-017 | Preview PDF inline | DEFERRED | STATE-SEED | Cần seed BG-007 PDF | Yes | SEED-DT-019 |
| TC-BG-018 | Preview YouTube | DEFERRED | STATE-SEED | Cần seed BG-008 VIDEO | Yes | SEED-DT-019 |
| TC-BG-019 | File >20MB reject | DEFERRED | DATA-GAP | Cần upload file 21MB vật lý | Yes | SEED-DT-014 |
| TC-BG-020 | File sai format | DEFERRED | DATA-GAP | Cần upload xlsx | Yes | SEED-DT-014 |
| TC-BG-021 | URL YT invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-022 | Tên BG trống | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-023 | SLIDE no file | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-024 | VIDEO no URL | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-025 | BR-AUTH-08 scope DP | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-BG-026 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-BG-027 | CB_PD read-only | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-BG-028 | Boundary 20MB | DEFERRED | DATA-GAP | Cần upload file boundary | Yes | SEED-DT-014 |
| TC-BG-029 | Upload đứt mạng | DEFERRED | ENV-LIMIT | DevTools Network toggle | No | — |
| TC-BG-030 | Filename Unicode | DEFERRED | DATA-GAP | Cần upload file | Yes | SEED-DT-014 |
| TC-BG-031 | File 0 byte | DEFERRED | DATA-GAP | Cần upload 0 byte | Yes | SEED-DT-014 |
| TC-NHCH-UI-01 | UI 2 tabs | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-UI-02 | Form NHCH | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-UI-03 | Form Đề KT | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-001 | Pagination NHCH | DEFERRED | DATA-GAP | Cần seed ≥25 NHCH | Yes | SEED-DT-020 |
| TC-NHCH-002 | Filter LV+KHO | DEFERRED | DATA-GAP | Cần seed NHCH mix LV/muc_do | Yes | SEED-DT-020 |
| TC-NHCH-003 | Filter loại multi | DEFERRED | DATA-GAP | Cần seed | Yes | SEED-DT-020 |
| TC-DEKT-002 | Click chi tiết đề | DEFERRED | STATE-SEED | Cần seed DEKT-001 THU_CONG 5 câu | Yes | SEED-DT-021 |
| TC-NHCH-005 | TRAC_NGHIEM_NHIEU | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-NHCH-006 | TU_LUAN | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-NHCH-007 | Sửa NHCH NHAP | DEFERRED | STATE-SEED | Cần seed NHCH-001 NHAP | Yes | SEED-DT-020 |
| TC-NHCH-008 | Sửa NHCH đang dùng | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-17 + seed | Yes | SEED-DT-021 |
| TC-NHCH-010 | Xóa NHCH đang dùng | DEFERRED | STATE-SEED | Cần seed NHCH-004 + 2 đề KT | Yes | SEED-DT-021 |
| TC-DEKT-003 | Đề THU_CONG 5 câu | DEFERRED | DATA-GAP | Cần seed ≥5 NHCH CONG_KHAI | Yes | SEED-DT-020 |
| TC-DEKT-004 | Đề NGAU_NHIEN 10 | DEFERRED | DATA-GAP | Cần seed ≥30 NHCH | Yes | SEED-DT-020 |
| TC-DEKT-005 | Boundary pool 7 | DEFERRED | DATA-GAP | Cần seed 7 câu | Yes | SEED-DT-020 |
| TC-DEKT-006 | Sửa đề NHAP | DEFERRED | STATE-SEED | Cần seed DEKT-002 NHAP | Yes | SEED-DT-021 |
| TC-DEKT-007 | Sửa đề DA_PHAN_PHOI | DEFERRED | STATE-SEED | Cần seed DEKT-003 DA_PHAN_PHOI | Yes | SEED-DT-021 |
| TC-DEKT-008 | Xóa đề NHAP | DEFERRED | STATE-SEED | Cần seed DEKT-004 NHAP | Yes | SEED-DT-021 |
| TC-DEKT-009 | Xóa đề DA_PHAN_PHOI | DEFERRED | STATE-SEED | Cần seed DEKT-005 | Yes | SEED-DT-021 |
| TC-DEKT-010 | Phân phối đề | DEFERRED | STATE-SEED | Cần seed đề+KH+BG | Yes | SEED-DT-021 |
| TC-DEKT-011 | Phân phối lại | DEFERRED | STATE-SEED | Cần seed DEKT DA_PHAN_PHOI | Yes | SEED-DT-021 |
| TC-NHCH-013 | NHCH no đúng | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-DEKT-012 | Đề 0 câu | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-DEKT-013 | Re-distribute reject | DEFERRED | STATE-SEED | Cần seed DEKT-008 | Yes | SEED-DT-021 |
| TC-NHCH-014 | Scope BN | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-NHCH-015 | DN no menu | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-DEKT-014 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-NHCH-016 | Boundary 0/200 câu | DEFERRED | STATE-SEED | Cần seed pool | Yes | SEED-DT-020 |
| TC-NHCH-017 | Cross FR-10 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-DEKT-015 | Cross FR-03 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-GV-UI-01 | UI list GV | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-GV-UI-02 | Form Thêm GV | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-GV-002 | Filter LV+vai_tro | DEFERRED | DATA-GAP | Cần seed GV mix | Yes | SEED-DT-022 |
| TC-GV-003 | Detail tab Thông tin | DEFERRED | ENV-LIMIT | UI test | No | — |
| TC-GV-004 | Lịch sử giảng dạy | DEFERRED | STATE-SEED | Cần KH gắn GV-002 | Yes | SEED-DT-022 |
| TC-GV-006 | Link TVV | DEFERRED | DATA-GAP | Cần seed TVV DANG_HOAT_DONG | Yes | SEED-DT-022 |
| TC-GV-007 | Picker filter TVV active | DEFERRED | DATA-GAP | Cần seed TVV mix state | Yes | SEED-DT-022 |
| TC-GV-009 | Sửa GV linked TVV | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-27 + seed | No | — |
| TC-GV-011 | Xóa GV đang dạy | DEFERRED | STATE-SEED | Cần seed GV-006 đang dạy 2 KH | Yes | SEED-DT-022 |
| TC-GV-012 | Vai trò aggregate | DEFERRED | STATE-SEED | Cần seed GV-007 multi vai trò | Yes | SEED-DT-022 |
| TC-GV-015 | FK TVV invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-GV-017 | Scope DP | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-GV-018 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-GV-019 | CB_PD read-only | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-GV-020 | Cross FR-04 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-GV-021 | Empty linh_vuc | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-GV-022 | Concurrency rename | DEFERRED | PERM-MULTI | Multi-session 2 CB | No | — |
| TC-GV-023 | Email invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-H-001 | UI button Xuất | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-XUAT-H-002 | Button ẨN DU_THAO | DEFERRED | ENV-LIMIT | UI test | No | — |
| TC-XUAT-H-004 | Xuất DOCX DA_CONG_KHAI | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 feature DOCX missing | No | — |
| TC-XUAT-H-005 | Xuất DOCX HOAN_THANH | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 | No | — |
| TC-XUAT-H-007 | Verify PDF signature | DEFERRED | CHAIN-DEP | Block by BUG-EXP-002 PDF 500 | No | — |
| TC-XUAT-H-008 | Verify DOCX signature | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 | No | — |
| TC-XUAT-N-009 | Service down ERR-EXP-02 | DEFERRED | ENV-LIMIT | Mock signing service không có | No | — |
| TC-XUAT-N-010 | Template missing | DEFERRED | ENV-LIMIT | Cần infra thao tác xóa template | No | — |
| TC-XUAT-N-011 | DU_THAO reject | DEFERRED | STATE-SEED | Cần seed CTĐT DU_THAO | Yes | SEED-DT-002 |
| TC-XUAT-N-012 | dinh_dang invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-N-018 | dinh_dang empty | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-P-013 | DP cố xuất TW 403 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-XUAT-P-014 | CB_PD xuất 403 | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-XUAT-E-015 | CTĐT lớn 50KH 5MB | DEFERRED | DATA-GAP | Block BUG-EXP-001 + seed | No | — |
| TC-XUAT-E-016 | Timeout 30s | DEFERRED | ENV-LIMIT | Mock signing service delay | No | — |
| TC-XUAT-E-017 | Race xuất | DEFERRED | PERM-MULTI | Multi-session + block BUG | No | — |
| TC-PERM-P-001 | Cross-cấp TW→BN | DEFERRED | PERM-MULTI | Multi-role test cb_nv_tw_03 | No | — |
| TC-PERM-N-004 | DN no module | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-PERM-N-005 | NHT CRUD reject | DEFERRED | PERM-MULTI | Switch role NHT | No | — |
| TC-PERM-N-006 | TVV/CG public view | DEFERRED | PERM-MULTI | Switch role TVV/CG | No | — |
| TC-PERM-N-007 | CG CRUD reject | DEFERRED | PERM-MULTI | Switch role CG | No | — |
| TC-PERM-P-009 | FK outside scope | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-PERM-P-011 | CB_PD_DP duyệt BN | DEFERRED | PERM-MULTI | Switch role CB_PD_DP | No | — |
| TC-PERM-P-012 | CB_PD_TW duyệt DP | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-PERM-P-013 | TVV public view | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-PERM-P-014 | TVV self ĐK | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-PERM-P-015 | Public anonymous CTĐT | DEFERRED | ENV-LIMIT | External public API | No | — |
| TC-PERM-P-016 | Public no private fields | DEFERRED | ENV-LIMIT | External public API | No | — |
| TC-PERM-P-017 | QTHT read-only | DEFERRED | PERM-MULTI | Switch role QTHT | No | — |
| TC-PERM-E-019 | Public rate limit 1000 | DEFERRED | ENV-LIMIT | External + load test | No | — |

## 3. Seed items

### SEED-DT-001 — KH năm CHO_DUYET cấp TW
- **Entity**: KE_HOACH_DAO_TAO
- **State**: CHO_DUYET
- **Số lượng**: ≥2 record
- **Role binding**: cb_nv_tw_01 tạo, cb_pd_tw_01 duyệt
- **Ràng buộc**: don_vi cấp TW, ten_ke_hoach ≠ empty
- **Block TC**: TC-KH-NAM-S-019
- **Acceptance**: GET /ke-hoach-dao-taos?trang_thai=CHO_DUYET ≥2

### SEED-DT-002 — CTĐT DU_THAO + soft-delete cascade
- **Entity**: CHUONG_TRINH_DAO_TAO
- **State**: DU_THAO (≥1 chưa có KH con); DU_THAO có 2 KH con đều is_deleted=1
- **Số lượng**: 2 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: TW01, lĩnh vực DAN_SU
- **Block TC**: TC-CTDT-X-020, TC-XUAT-N-011
- **Acceptance**: GET CTĐT DU_THAO ≥2 + 1 record có cascade soft-deleted KH

### SEED-DT-003 — Dataset CTĐT >10000 record
- **Entity**: CHUONG_TRINH_DAO_TAO
- **State**: any
- **Số lượng**: >10000 record
- **Role binding**: cb_nv_tw_01 export
- **Ràng buộc**: cùng năm/đơn vị để filter trả >10k
- **Block TC**: TC-CTDT-N-026
- **Acceptance**: GET CTĐT count >10000, POST /export trả cap warning

### SEED-DT-004 — Đề xuất đào tạo trạng thái MOI
- **Entity**: DE_XUAT_DAO_TAO
- **State**: MOI ≥3 + DA_TIEP_NHAN ≥1 + DA_THUC_HIEN ≥1
- **Số lượng**: ≥5 record
- **Role binding**: dn_01/nht_01 tạo (nguồn DN/NHT)
- **Ràng buộc**: don_vi_id_dich=TW, lĩnh vực DAN_SU
- **Block TC**: TC-DEXUAT-H-004, TC-DEXUAT-E-016
- **Acceptance**: GET /de-xuat?trang_thai=MOI ≥3

### SEED-DT-005 — Đề xuất DA_TIEP_NHAN sẵn ghép KH năm
- **Entity**: DE_XUAT_DAO_TAO
- **State**: DA_TIEP_NHAN
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01 tiếp nhận
- **Ràng buộc**: KH năm "KH-2026-001" DA_DUYET sẵn
- **Block TC**: TC-DEXUAT-H-013
- **Acceptance**: GET đề xuất DA_TIEP_NHAN ≥1 + KH năm DA_DUYET ≥1

### SEED-DT-006 — KH DANG_DIEN_RA + 5 HV + 6 buổi học
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO + LICH_HOC
- **State**: KH DANG_DIEN_RA, DK DA_DUYET, buổi học 6 ngày
- **Số lượng**: 1 KH + 5 HV + 6 buổi
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: hình thức TRUC_TIEP, GV đã gắn
- **Block TC**: TC-LICH-H-004, TC-KQ-H-001/002/E-004, TC-DK-H-004, TC-KQ-S-004
- **Acceptance**: GET KH state DANG_DIEN_RA + nested 5 DK + 6 lịch học

### SEED-DT-007 — KH DANG_DIEN_RA 0 buổi học
- **Entity**: KHOA_HOC
- **State**: DANG_DIEN_RA
- **Số lượng**: 1 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: chưa có LICH_HOC nào
- **Block TC**: TC-LICH-H-005
- **Acceptance**: GET KH-EMPTY DANG_DIEN_RA + lich-hoc empty

### SEED-DT-008 — KH DA_CONG_KHAI chưa bắt đầu
- **Entity**: KHOA_HOC
- **State**: DA_CONG_KHAI
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_bat_dau > NOW()
- **Block TC**: TC-LICH-H-008, TC-KH-S-021
- **Acceptance**: GET KH DA_CONG_KHAI ngay_bd tương lai

### SEED-DT-009 — Buổi học chi tiết để CRUD
- **Entity**: LICH_HOC
- **State**: active, KH DANG_DIEN_RA
- **Số lượng**: ≥3 buổi, ≥1 có điểm danh
- **Role binding**: cb_nv_tw_01, GV-001
- **Ràng buộc**: cùng GV để test overlap
- **Block TC**: TC-LICH-H-009/012/N-019
- **Acceptance**: GET nested lich-hoc ≥3, 1 buổi có KET_QUA_HOC_TAP

### SEED-DT-010 — KH DA_KET_THUC đủ/thiếu điểm
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: KH DA_KET_THUC, 3 variants (đầy đủ / thiếu điểm danh / thiếu điểm KT)
- **Số lượng**: 3 KH × 5 HV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cấp TW, đã qua DANG_DIEN_RA
- **Block TC**: TC-LICH-H-010, TC-KH-S-022, TC-KQ-H-004..H-007/S-001..S-003/N-001..N-004/E-001..E-003/N-007
- **Acceptance**: GET 3 KH DA_KET_THUC + nested KQ 3 variant

### SEED-DT-011 — KH DA_DUYET có ≥5 HV DA_DUYET
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO
- **State**: KH DA_DUYET, DK 5 DA_DUYET
- **Số lượng**: 1 KH + 5 DK
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cấp TW
- **Block TC**: TC-KH-N-016, TC-DK-E-002
- **Acceptance**: GET KH DA_DUYET với nested DK count=5 DA_DUYET

### SEED-DT-012 — KH CHO_DUYET_KQ + 4 DAT 1 KHONG_DAT
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: KH CHO_DUYET_KQ
- **Số lượng**: ≥3 KH (1 cho approve, 1 cho reject, 1 đã reject)
- **Role binding**: cb_nv_tw_01 + cb_pd_tw_01
- **Ràng buộc**: cấp TW, mix xếp loại 4 DAT + 1 KHONG_DAT
- **Block TC**: TC-KH-S-024/S-025, TC-KQ-N-003, TC-CB-001/H-001..H-003/H-005/N-002..N-004/E-002/E-003
- **Acceptance**: GET 3 KH CHO_DUYET_KQ với xếp loại đầy đủ

### SEED-DT-013 — Đăng ký DK đa trạng thái
- **Entity**: DANG_KY_DAO_TAO
- **State**: CHO_DUYET ≥1, DA_DUYET ≥1, TU_CHOI ≥1
- **Số lượng**: ≥5 DK/KH
- **Role binding**: dn_01 cử HV
- **Ràng buộc**: KH-TW-DDR-001 DANG_DIEN_RA
- **Block TC**: TC-DK-002/H-006/H-007/N-002/N-004
- **Acceptance**: GET ?trang_thai=CHO_DUYET ≥1, =DA_DUYET ≥1, =TU_CHOI ≥1

### SEED-DT-014 — File mẫu Excel + file upload vật lý
- **Entity**: file fixture (Excel + PDF + PPTX)
- **State**: N/A
- **Số lượng**: 6 file mẫu (Excel HV import / Excel KQ import / Excel sai format / PDF 19.5MB / PDF >20MB / xlsx fake-loại-PDF)
- **Role binding**: cb_nv_tw_01 upload
- **Ràng buộc**: filename Unicode + 0 byte + boundary 20MB
- **Block TC**: TC-DK-H-005, TC-KQ-H-003/N-005/N-006/E-008, TC-BG-007/008/012/019/020/028/030/031
- **Acceptance**: file vật lý tồn tại trên fixture path, ≥1 file mỗi loại

### SEED-DT-015 — KH DA_CONG_KHAI slot full
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO
- **State**: KH DA_CONG_KHAI, so_luong_toi_da=20, 20 DK DA_DUYET
- **Số lượng**: 1 KH + 20 DK
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: slot full, mở đăng ký
- **Block TC**: TC-DK-N-001
- **Acceptance**: KH có so_hv_dang_ky=20 = so_luong_toi_da

### SEED-DT-016 — KH DA_DUYET chưa công khai
- **Entity**: KHOA_HOC
- **State**: DA_DUYET, la_cong_khai=false
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: chưa publish
- **Block TC**: TC-DK-N-003
- **Acceptance**: GET KH DA_DUYET không la_cong_khai=true

### SEED-DT-017 — KH HOAN_THANH có 10 HV + CN
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP + CHUNG_NHAN
- **State**: HOAN_THANH
- **Số lượng**: 1 KH + 10 HV (8 DAT + 2 KHONG_DAT) + 8 CN
- **Role binding**: cb_nv_tw_01 + cb_pd_tw_01 duyệt
- **Ràng buộc**: cấp TW, file PDF CN sẵn
- **Block TC**: TC-KQ-002/003, TC-CB-003/H-006/N-004
- **Acceptance**: GET KH HOAN_THANH + 10 HV mix + 8 CN PDF link

### SEED-DT-018 — KH mass CHO_DUYET_KQ ≥50 HV
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: CHO_DUYET_KQ
- **Số lượng**: 1 KH + 50 HV (+ 1 KH 100 HV boundary)
- **Role binding**: cb_pd_tw_01 duyệt
- **Ràng buộc**: tất cả xếp loại DAT
- **Block TC**: TC-CB-H-004, TC-CB-E-001
- **Acceptance**: GET KH-LARGE 50 HV + KH-MASS 100 HV

### SEED-DT-019 — BAI_GIANG mix loại + cong_khai
- **Entity**: BAI_GIANG
- **State**: active
- **Số lượng**: ≥8 record (SLIDE/PDF/VIDEO mix, 4 cong_khai=true + 4 false)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ≥1 BG orphan, ≥1 đang dùng trong KH DU_THAO
- **Block TC**: TC-BG-002/003/004/011/013/014/015/016/017/018
- **Acceptance**: GET BG cover 3 loại + 2 cong_khai value + 1 orphan

### SEED-DT-020 — NGAN_HANG_CAU_HOI ≥30 mix
- **Entity**: NGAN_HANG_CAU_HOI
- **State**: NHAP + CONG_KHAI mix
- **Số lượng**: ≥30 record (cover 3 loại × 3 muc_do × 2 LV)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ≥5 NHCH CONG_KHAI cùng LV+muc_do để test NGAU_NHIEN
- **Block TC**: TC-NHCH-001/002/003/007, TC-DEKT-003/004/005, TC-NHCH-016
- **Acceptance**: GET NHCH count ≥30, filter ?linh_vuc=DAN_SU&muc_do=KHO ≥5

### SEED-DT-021 — DE_KIEM_TRA + DE_CAU_HOI mix state
- **Entity**: DE_KIEM_TRA + DE_CAU_HOI + DE_BAI_GIANG
- **State**: NHAP ≥3 + DA_PHAN_PHOI ≥2
- **Số lượng**: ≥5 đề
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: DEKT-001 có 5 NHCH; DEKT DA_PHAN_PHOI map KH+BG
- **Block TC**: TC-DEKT-002, TC-NHCH-008/010, TC-DEKT-006..011, TC-DEKT-013
- **Acceptance**: GET 5 đề mix state + nested DE_CAU_HOI tồn tại

### SEED-DT-022 — GIANG_VIEN mix + lịch sử + link TVV
- **Entity**: GIANG_VIEN + GV_LINH_VUC + (FR-04) TU_VAN_VIEN + LICH_HOC
- **State**: GV DANG_HOAT_DONG mix, TVV active/TAM_DUNG/VO_HIEU_HOA
- **Số lượng**: ≥6 GV (3 manual + 3 link TVV), 6 TVV mix state, ≥3 KH gắn GV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: GV-002 đã dạy 3 KH; GV-006 đang dạy 2 KH DANG_DIEN_RA
- **Block TC**: TC-GV-002/004/006/007/011/012
- **Acceptance**: GET GV ≥6, TVV active ≥3, KH-GV junction ≥3

## 4. Sanity check

- Total TC theo Summary table: 359
- Tổng TC quét được: 359 (78 PASS + 11 BUG + 9 OBS + 261 non-PASS + 0 FAIL = 359 ✓)
- Non-PASS extracted: 261 (DEFERRED 243 + BLOCKED 2 + N/A 2 + NOT-EXECUTED 14)
- Khớp? Yes
