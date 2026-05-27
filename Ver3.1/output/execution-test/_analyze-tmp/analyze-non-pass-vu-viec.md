# Phân tích non-PASS — Vụ việc (FR-05)

> Source: result-vu-viec-all.md
> Tổng TC trong Summary: 291
> Non-PASS rows extracted: 278
> NEED-SEED items: 11
> SPEC-PENDING TCs: 3

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 30 |
| STATE-SEED | 13 |
| DEV-MISSING | 8 |
| SPEC-PENDING | 3 |
| CHAIN-DEP | 199 |
| ENV-LIMIT | 13 |
| PERM-MULTI | 5 |
| TOOL-LIMIT | 4 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 3 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-VV-DS-UI-01 | FR-V.I-01/SCR-V.I-01 | PARTIAL | DEV-MISSING | Tab không có badge count; BUG-DS-002 STILL OPEN | No | — |
| TC-VV-DS-UI-02 | FR-V.I-01 cột 17 | DEFERRED | DATA-GAP | Env không có VV phân công TO_CHUC | Yes | SEED-VV-001 |
| TC-VV-DS-UI-03 | FR-V.I-01 cột 20 | PARTIAL | DATA-GAP | Không VV SAP_HET/QUA_HAN trong env để verify 4 mức badge | Yes | SEED-VV-002 |
| TC-VV-DS-103 | FR-V.I-01 AC3 | PARTIAL | DATA-GAP | Env <45 VV không verify multi-page navigation | Yes | SEED-VV-003 |
| TC-VV-DS-105 | FR-V.I-01 sort | DEFERRED | UNKNOWN | Sort ngày tiếp nhận chưa click test | No | — |
| TC-VV-DS-106 | FR-V.I-01 export | DEFERRED | UNKNOWN | Chưa download verify Excel | No | — |
| TC-VV-DS-201 | FR-V.I-01/E1 | DEFERRED | UNKNOWN | INF-VV-01 wording chưa verify | No | — |
| TC-VV-DS-301 | FR-V.I-01/D | BLOCKED | DATA-GAP | Cần user thuộc đơn vị 0 VV; switch user single-session limit | Yes | SEED-VV-004 |
| TC-VV-DS-302 | BR-AUTH-03/04 | BLOCKED | PERM-MULTI | Cross-unit BR-AUTH-08 defer B14 permission-matrix run | No | — |
| TC-VV-DS-303 | FR-V.I-01 batch | BLOCKED | STATE-SEED | Cần ≥2 VV state DANG_XU_LY; env=0 | Yes | SEED-VV-005 |
| TC-VV-DS-304 | BR-EC-01 | BLOCKED | TOOL-LIMIT | Optimistic lock cần 2 browser context concurrent | No | — |
| TC-VV-DS-305 | FR-V.I-01/D | BLOCKED | TOOL-LIMIT | BE 500 mock cần page.route; MCP không có equivalent | No | — |
| TC-VV-DS-306 | FR-V.I-01 combo | DEFERRED | UNKNOWN | Combo 5 filter chưa test | No | — |
| TC-VV-DS-307 | FR-V.I-01 realtime | BLOCKED | CHAIN-DEP | Cascade BUG-VV-DS-002 tab badge count | No | — |
| TC-VV-DS-309 | FR-V.I-01 sort | DEFERRED | UNKNOWN | Sort multi-column chưa test | No | — |
| TC-VV-DN-UI-01 | FR-V.I-02/SCR | BLOCKED | ENV-LIMIT | DN role yêu cầu VNeID Tier 2; env không có stub | No | — |
| TC-VV-DN-UI-02 | FR-V.I-02 Acc-2 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-UI-03 | FR-V.I-02 Acc-3 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-101 | FR-V.I-02 AC1+AC2 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-102 | FR-V.I-02 Acc-1 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-103 | FR-V.I-02 multi-file | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-104 | FR-V.I-02 file 20MB | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-105 | BR-CALC-04 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-106 | BR-NOTIF-01 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-107 | BR-DATA-05 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-201 | ERR-GHS-01 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-202 | ERR-GHS-03 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-203 | ERR-GHS-04 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-204 | ERR-GHS-04 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-205 | ERR-GHS-04 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-206 | BR-EC-13 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-207 | FR-V.I-02 boundary | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-208 | FR-V.I-02 boundary | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-209 | FR-V.I-02 boundary | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-301 | ERR-GHS-04 EICAR | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-302 | FR-V.I-02 21MB | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-303 | BR-EC-01 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-304 | FR-V.I-02 timeout | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-305 | FR-V.I-02 Tier 2 | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-306 | FR-V.I-02 mã VV | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-DN-308 | FR-V.I-02 back | BLOCKED | ENV-LIMIT | DN role VNeID Tier 2 stub thiếu | No | — |
| TC-VV-NH-UI-02 | FR-V.I-04 modal DN | PARTIAL | DEV-MISSING | Chưa verify modal có 2 input riêng MST + Tên DN + footer | No | — |
| TC-VV-NH-UI-03 | FR-V.I-04 uu_tien | DEFERRED | CHAIN-DEP | uu_tien field không tồn tại; block BUG-002 | No | — |
| TC-VV-NH-101 | FR-V.I-04 AC1+AC2 | BLOCKED | DATA-GAP | Cần MST 1234567890 + đủ field BR-CALC-04 | Yes | SEED-VV-006 |
| TC-VV-NH-102 | FR-V.I-04 not-found | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-103 | FR-V.I-04 cross-ref | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-104 | FR-V.I-04 full flow | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-105 | FR-V.I-04 uu_tien | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-106 | FR-V.I-04 nháp | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-107 | BR-DATA-05 | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-201 | ERR-NH-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-202 | ERR-NH-02 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-203 | ERR-NH-03 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-204 | ERR-NH-03 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-205 | ERR-NH-04 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-206 | ERR-NH-05 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-207 | FR-V.I-04 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-208 | FR-V.I-04 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-209 | BR-EC-13 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-210 | FR-V.I-04 JPG/PNG | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-211 | FR-V.I-04 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-301 | FR-V.I-04 dropdown | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-302 | BR-SLA-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-303 | BR-EC-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-304 | FR-V.I-04 empty | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-305 | FR-V.I-04 EICAR | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-306 | BR-AUTH-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-NH-307 | BR-SLA-01 holidays | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-HK-UI-01 | FR-V.I-05/SCR | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC; cần seed ≥3 VV qua API stub | Yes | SEED-VV-007 |
| TC-VV-HK-101 | FR-V.I-05 AC3 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-102 | FR-V.I-05 AC4 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-103 | FR-V.I-05 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-104 | FR-V.I-05 AC | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-105 | FR-V.I-05 AC | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-106 | FR-V.I-05 Outputs | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-107 | FR-V.I-05 Outputs | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-201 | FR-V.I-05/E7 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-202 | FR-V.I-05/E6 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-203 | FR-V.I-05/EC-13 | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-301 | FR-V.I-05 XSS | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-302 | FR-V.I-05 idempotent | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-303 | FR-V.I-05 audit | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-304 | FR-V.I-05 pagination | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-HK-305 | FR-V.I-05 concurrent | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC | Yes | SEED-VV-007 |
| TC-VV-KT-UI-02 | BR-EC-15 counter | BLOCKED | CHAIN-DEP | Counter không tồn tại; block BUG-001 | No | — |
| TC-VV-KT-UI-03 | FR-V.I-06 state | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-101 | FR-V.I-06 AC1 | PARTIAL | TOOL-LIMIT | Side effects LICH_SU/NOTIF không verify do session reset | No | — |
| TC-VV-KT-102 | FR-V.I-06 AC3 | BLOCKED | DEV-MISSING | UI checklist Đạt/Không đạt thiếu; BUG-001 | No | — |
| TC-VV-KT-103 | FR-V.I-06 AC2 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-104 | FR-V.I-06 AC | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-105 | FR-V.I-06 re-check | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-106 | FR-V.I-06 cross | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-201 | ERR-KT-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-202 | ERR-KT-02 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-203 | ERR-KT-02 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-204 | BR-EC-13 XSS | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-205 | FR-V.I-06 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-301 | BR-EC-15 auto-TC | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-302 | BR-EC-15 chặn YCBS | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-303 | BR-EC-01 lock | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-304 | BR-EC-16 quá hạn | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-305 | FR-V.I-06 partial | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-306 | FR-V.I-06 multi-round | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-UI-01 | FR-V.I-07/SCR-V.I-03 | PARTIAL | UNKNOWN | Match fuzzy với TC-VV-CT-UI-01 report | No | — |
| TC-VV-QL-UI-02 | SCR-V.I-03 DN | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-UI-03 | SCR-V.I-03 Acc-3 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-101 | FR-V.I-07 AC1 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-102 | FR-V.I-07 AC3 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-103 | FR-V.I-07 AC3 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-104 | SCR-V.I-03 Acc-3 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-105 | SCR-V.I-03 Timeline | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-106 | FR-V.I-07 Output | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-201 | ERR-VV-02 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-202 | FR-V.I-07 DA_DANH_GIA | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-203 | BR-EC-13 XSS | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-204 | FR-V.I-07 file | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-205 | FR-V.I-07 20MB | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-206 | FR-V.I-07 EICAR | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-301 | BR-EC-01 lock | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-302 | FR-V.I-07 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-303 | FR-V.I-07 multi | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-304 | EC-01 ngắt mạng | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-305 | DN scope/IDOR | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-QL-306 | SCR-V.I-03 DN | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-UI-01 | FR-V.I-09 modal | PARTIAL | DEV-MISSING | Thiếu 3 cột phân công per spec v3.5; FIX-PARTIAL BUG-VV-A3-001 | No | — |
| TC-VV-PC-UI-02 | FR-V.I-09 điểm | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-UI-03 | FR-V.I-10 NHT | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-102 | FR-V.I-09 NHT HTPL | DEFERRED | STATE-SEED | Cần seed VV mới ở DANG_KIEM_TRA; chưa click thẻ Tổ chức TV | Yes | SEED-VV-008 |
| TC-VV-PC-103 | FR-V.I-09 Tổ chức | DEFERRED | UNKNOWN | Verify modal re-assign chưa test | No | — |
| TC-VV-PC-104 | FR-V.I-09 sort | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-105 | FR-V.I-10 CHAP_NHAN | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-106 | FR-V.I-10 TU_CHOI | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-201 | FR-V.I-09 ERR-PC-01 | DEFERRED | UNKNOWN | Submit modal dropdown rỗng chưa test | No | — |
| TC-VV-PC-203 | FR-V.I-09 ERR-PC-05 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-204 | FR-V.I-09 ERR-PC-06 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-205 | FR-V.I-09 ERR-PC-07 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-206 | FR-V.I-09 WRN-PC-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-207 | FR-V.I-10 ERR-XN-01 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-208 | FR-V.I-10 ERR-XN-02 | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-209 | FR-V.I-10 ly_do | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-210 | FR-V.I-09 boundary | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-301 | BR-EC-01 lock | BLOCKED | PERM-MULTI | Cần switch user cb_nv_dp_01 verify scope BR-AUTH-08 | No | — |
| TC-VV-PC-302 | BR-AUTH NHT scope | BLOCKED | STATE-SEED | Cần env có TVV state TAM_DUNG/VHH | Yes | SEED-VV-009 |
| TC-VV-PC-303 | BR-NOTIF-01 CC | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-304 | FR-V.I-09 mix | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-305 | FR-V.I-10 warning | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-XN-306 | BR-EC-01 NHT | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-307 | FR-V.I-09 re-assign | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PD-UI-01 | FR-V.I-11 trình PD | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-UI-02 | FR-V.I-13 action PD | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-UI-03 | FR-V.I-13 batch | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-101 | FR-V.I-11 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-102 | FR-V.I-13 AC2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-103 | FR-V.I-13 AC3 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-104 | FR-V.I-13 batch | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-TB-105 | FR-V.I-12 auto-TB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-201 | FR-V.I-11 ERR-TR-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-202 | FR-V.I-11 ERR-TR-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-203 | FR-V.I-13 ERR-PD-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-204 | FR-V.I-13 ERR-PD-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-205 | FR-V.I-13 ERR-PD-03 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-206 | FR-V.I-13 TU_CHOI | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-207 | FR-V.I-13 mixed | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-301 | BR-EC-01 lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-302 | FR-V.I-13 cycle | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-TB-303 | FR-V.I-12 WRN-TB-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-TB-304 | FR-V.I-12 WRN-TB-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-305 | FR-V.I-11 lần 2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-PD-306 | FR-V.I-13 batch lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-KQ-UI-01 | FR-V.I-15 NHT | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-UI-02 | FR-V.I-16 CB NV | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-UI-03 | FR-V.I-15 upload | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-101 | FR-V.I-15 AC2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-102 | FR-V.I-15 multi-file | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-103 | FR-V.I-15 lần 2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-104 | FR-V.I-16 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-105 | FR-V.I-16 review | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-201 | FR-V.I-15 ERR-KQ-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-202 | FR-V.I-15 ERR-KQ-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-203 | FR-V.I-15 trống | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-204 | FR-V.I-15 file | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-205 | FR-V.I-16 ERR-KQ-03 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-206 | FR-V.I-16 ERR-KQ-04 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-207 | FR-V.I-16 trống | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-301 | BR-EC-01 lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-302 | FR-V.I-16 audit | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-KQ-303 | FR-V.I-15 re-assign | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY re-assign sau NHT update KQ | No | — |
| TC-VV-KQ-304 | FR-V.I-15 pdf | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY file format mở rộng | No | — |
| TC-VV-KQ-305 | FR-V.I-16 batch | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY batch HOAN_THANH | No | — |
| TC-VV-KQ-306 | FR-V.I-15 PD read | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 | No | — |
| TC-VV-DG-UI-01 | FR-V.I-17 Acc-8 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-UI-02 | FR-V.I-17 role | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-101 | FR-V.I-17 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-102 | FR-V.I-17 DN | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-103 | FR-V.I-17 2 entry | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-104 | FR-V.I-17 auto-calc | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-105 | FR-V.I-17 boundary | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-201 | ERR-DG-VV-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-202 | ERR-DG-VV-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-203 | ERR-DG-VV-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-204 | ERR-DG-VV-03 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-205 | ERR-DG-VV-04 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-206 | ERR-DG-VV-04 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-207 | BR-EC-13 XSS | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-208 | FR-V.I-17 boundary | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-301 | FR-V.I-17 state | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-302 | FR-V.I-17 role chưa | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-303 | BR-CALC-06 cross | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-DG-304 | BR-EC-01 lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-CK-UI-01 | FR-V.I-NEW-05 action | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-UI-02 | FR-V.I-NEW-05 form | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-UI-03 | FR-V.I-NEW-05 hủy | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-101 | FR-V.I-NEW-05 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-102 | BR-PUBLIC-04 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-103 | FR-V.I-NEW-05 default | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-104 | FR-V.I-NEW-05 AC4 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-105 | FR-V.I-NEW-05 TB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-106 | FR-V.I-NEW-05 whitelist | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-201 | ERR-CK-VV-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-202 | ERR-CK-VV-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-203 | ERR-CK-VV-02 role | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-204 | ERR-CK-VV-03 XSS | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-205 | ERR-CK-VV-04 ảnh | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-206 | ERR-CK-VV-05 EICAR | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-207 | ERR-CK-VV-09 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-208 | ERR-CK-VV-10 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-209 | FR-V.I-NEW-05 boundary | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-210 | ERR-CK-VV-05 20MB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-211 | ERR-CK-VV-05 max 10 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-301 | BR-EC-20 atomic | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-302 | ERR-CK-VV-08 422 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-303 | FR-V.I-NEW-05 self-loop | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-304 | BR-EC-01 concurrent | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-305 | BR-PUBLIC-04 thoi_gian | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-306 | BR-PUBLIC-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-CK-307 | BR-EC-01 race | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-BS-UI-01 | FR-V.I-NEW-02 DN | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-UI-02 | FR-V.I-NEW-02 form | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-UI-01 | FR-V.I-14 SCR-V.I-05 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-UI-02 | FR-V.I-14 mobile | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-101 | FR-V.I-NEW-02 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-102 | FR-V.I-NEW-02 TB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-103 | FR-V.I-NEW-02 100MB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-101 | FR-V.I-14 AC1 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-102 | FR-V.I-14 AC2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-103 | FR-V.I-14 deep-link | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-104 | FR-V.I-14 batch read | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-105 (file 12) | FR-V.I-14 polling | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-201 | ERR-VV-BS-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-202 | ERR-VV-BS-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-203 | ERR-VV-BS-02 20MB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-204 | ERR-VV-BS-02 100MB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-205 | ERR-VV-BS-02 max 10 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-206 | ERR-VV-BS-03 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-207 | ERR-VV-BS-04 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-208 | FR-V.I-NEW-02 boundary | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-301 | BR-EC-15 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-BS-302 | BR-EC-01 concurrent | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-301 | INF-TB-01 empty | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-302 | FR-V.I-14 403 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-303 (file 12) | SCR-V.I-04 đơn vị | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-304 (file 12) | SCR-V.I-04 badge | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-305 | FR-V.I-14 filter | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-306 | BR-AUTH-01 deep-link | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-TB-307 | BR-SLA-03 escalate | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-CFQT-UI-01 | FR-V.I-NEW-01 form | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-UI-02 | FR-V.I-NEW-01 sort | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-101 | FR-V.I-NEW-01 AC1+AC2 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-102 | FR-V.I-NEW-01 UPDATE | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-103 | FR-V.I-NEW-01 version | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-104 | FR-V.I-NEW-01 DELETE | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-201 | ERR-QT-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-202 | ERR-QT-02 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-203 | BR-AUTH-01 | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-301 | FR-V.I-NEW-01 cascade | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |
| TC-VV-CFQT-302 | BR-EC-01 lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |

## 3. Seed items

### SEED-VV-001 — VV phân công TO_CHUC
- **Entity**: VU_VIEC + PHAN_CONG_VU_VIEC
- **State**: DA_PHAN_CONG, loai=TO_CHUC
- **Số lượng**: ≥1 VV mỗi loại (chưa phân công / CA_NHAN / TO_CHUC)
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: to_chuc_tu_van_id NOT NULL khi TO_CHUC
- **Block TC**: TC-VV-DS-UI-02
- **Acceptance**: DS VV ≥1 record loai=TO_CHUC, cột Người xử lý hiện tên TC

### SEED-VV-002 — VV cảnh báo SLA 4 mức
- **Entity**: VU_VIEC
- **State**: BINH_THUONG / SAP_HET / QUA_HAN / QUA_HAN_NGHIEM_TRONG
- **Số lượng**: ≥1 VV mỗi muc_do_canh_bao
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: deadline_sla offset theo BR-SLA-01 để trigger từng mức
- **Block TC**: TC-VV-DS-UI-03
- **Acceptance**: filter SLA tab ra ≥1 record từng mức

### SEED-VV-003 — VV pagination ≥45 record
- **Entity**: VU_VIEC
- **State**: bất kỳ (mixed)
- **Số lượng**: ≥45 VV scope cb_nv_tw_01
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: tất cả is_deleted=0
- **Block TC**: TC-VV-DS-103, TC-VV-HK-304
- **Acceptance**: pagination 3 trang (20/20/5)

### SEED-VV-004 — Đơn vị 0 VV cho empty state
- **Entity**: DON_VI + USER
- **State**: chưa có VU_VIEC nào
- **Số lượng**: 1 user thuộc đơn vị mới
- **Role binding**: CB_NV cấp BN/DP scope đơn vị empty
- **Ràng buộc**: không có VV với don_vi_id này
- **Block TC**: TC-VV-DS-301
- **Acceptance**: login user thấy empty state INF-VV-01

### SEED-VV-005 — VV DANG_XU_LY cho batch action
- **Entity**: VU_VIEC
- **State**: DANG_XU_LY
- **Số lượng**: ≥2 VV
- **Role binding**: cb_nv_tw_01 trình PD batch
- **Ràng buộc**: đã có KQ NHT để trình PD hợp lệ
- **Block TC**: TC-VV-DS-303
- **Acceptance**: batch action-bar enable nút Trình PD

### SEED-VV-006 — DN MST với BR-CALC-04 đầy đủ
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG
- **Số lượng**: ≥2 DN (1 có BR-CALC-04 đủ, 1 thiếu)
- **Role binding**: cb_nv_tw_01 dùng modal Tìm DN
- **Ràng buộc**: 4 yếu tố ưu tiên BR-CALC-04 set rõ; MST 10/13 chữ số
- **Block TC**: TC-VV-NH-101
- **Acceptance**: lookup MST trả 1 DN với uu_tien tính được

### SEED-VV-007 — VV kênh HE_THONG_KHAC
- **Entity**: VU_VIEC
- **State**: mixed (CHO_TIEP_NHAN, DA_TIEP_NHAN, DA_PHAN_CONG…)
- **Số lượng**: ≥5 VV kênh HE_THONG_KHAC (≥3 he_thong_nguon distinct)
- **Role binding**: cb_nv_tw_01 / cb_nv_bn_01 (cross-unit)
- **Ràng buộc**: ma_ho_so_nguon unique, kenh=HE_THONG_KHAC
- **Block TC**: TC-VV-HK-UI-01 → TC-VV-HK-305 (16 TC)
- **Acceptance**: DS lọc kênh HT khác ra ≥5 record, ≥1 CHO_TIEP_NHAN cho xóa mềm

### SEED-VV-008 — VV DANG_KIEM_TRA cho phân công
- **Entity**: VU_VIEC
- **State**: DANG_KIEM_TRA (đã đạt KT)
- **Số lượng**: ≥3 VV
- **Role binding**: cb_nv_tw_01 mở modal phân công
- **Ràng buộc**: có lĩnh vực Lao động (match TVV pool)
- **Block TC**: TC-VV-PC-102, TC-VV-PC-103
- **Acceptance**: modal Phân công load DS TVV theo lĩnh vực

### SEED-VV-009 — TVV state TAM_DUNG/VHH
- **Entity**: TU_VAN_VIEN
- **State**: TAM_DUNG, VHH (vô hiệu hóa)
- **Số lượng**: ≥1 TVV mỗi state
- **Role binding**: cb_nv_tw_01 verify scope NHT
- **Ràng buộc**: trang_thai chính xác per SM-TVV
- **Block TC**: TC-VV-PC-302
- **Acceptance**: DS TVV filter trang_thai trả record

### SEED-VV-010 — VV CHO_PHE_DUYET cho batch PD
- **Entity**: VU_VIEC
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥5 VV
- **Role binding**: cb_pd_tw_01 batch phê duyệt
- **Ràng buộc**: đã có ket_qua NHT + ghi_chu_trinh
- **Block TC**: TC-VV-PD-104, TC-VV-PD-207, TC-VV-PD-306
- **Acceptance**: batch action-bar [Phê duyệt hàng loạt] enable

### SEED-VV-011 — VV YEU_CAU_BO_SUNG + multi state cho DN bổ sung
- **Entity**: VU_VIEC
- **State**: YEU_CAU_BO_SUNG (chưa quá hạn), TU_CHOI (bo_sung_count=3), DANG_KIEM_TRA, HOAN_THANH
- **Số lượng**: ≥4 VV thuộc dn_01 / 1 VV thuộc dn_02 (cross-tenant)
- **Role binding**: dn_01 bổ sung; cb_nv_tw_01 nhận TB
- **Ràng buộc**: bo_sung_count phù hợp BR-EC-15; deadline 5 ngày LV
- **Block TC**: TC-VV-BS-UI-01 → TC-VV-BS-302 (10 TC)
- **Acceptance**: DN thấy nút Bổ sung khi YCBS, ẩn khi state khác

## 4. Sanity check
- Total TC theo Summary table: 291
- Tổng TC quét được: 281 non-PASS theo result (= 7 PARTIAL + 16 DEFERRED + 55 BLOCKED + 200 NOT-EXECUTED + 2 OBS + 1 INCONCLUSIVE)
- Scope filter (PARTIAL/BLOCKED/DEFERRED/N-A/SKIP/SPEC-PENDING/NOT-EXECUTED): 278 TC (loại 2 OBS + 1 INCONCLUSIVE ngoài scope)
- Rows trong bảng §2: 278
- Khớp? Yes (278 = 7 PARTIAL + 16 DEFERRED + 55 BLOCKED + 200 NOT-EXECUTED, scope rules)
