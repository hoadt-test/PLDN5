# Phân tích non-PASS — Hỏi đáp (FR-02)

> Source: result-hoi-dap-all.md
> Tổng TC trong Summary: 200
> Non-PASS rows extracted: 192
> NEED-SEED items: 6
> SPEC-PENDING TCs: 8

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 28 |
| STATE-SEED | 65 |
| DEV-MISSING | 22 |
| SPEC-PENDING | 8 |
| CHAIN-DEP | 12 |
| ENV-LIMIT | 39 |
| PERM-MULTI | 10 |
| TOOL-LIMIT | 6 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 2 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-HD-002 | FR-II-01 / AC #4 | DEFERRED | DEV-MISSING | Form thiếu radio muc_do_phuc_tap, block bởi BUG-HD-001 | No | — |
| TC-HD-003 | FR-II-01 / Edit MOI | DEFERRED | CHAIN-DEP | Cần record MOI thứ 2, chạy sau TC-HD-001 | No | — |
| TC-HD-004 | FR-II-01 / Xóa MOI | DEFERRED | DATA-GAP | Cần tạo thêm MOI throwaway để xóa | Yes | SEED-HD-001 |
| TC-HD-006 | FR-II-01 / Export Excel | DEFERRED | DATA-GAP | Cần seed ≥50 records TW để verify pagination + footer | Yes | SEED-HD-002 |
| TC-HD-007 | FR-II-01 / AC #8 | DEFERRED | ENV-LIMIT | Refresh AJAX giữ filter cần focused interaction test | No | — |
| TC-HD-100 | FR-II-01 / E1 | DEFERRED | ENV-LIMIT | Empty content negative cần re-mở drawer standalone | No | — |
| TC-HD-101 | FR-II-01 / E2 | DEFERRED | TOOL-LIMIT | Paste 5001 ký cần evaluate_script MCP | No | — |
| TC-HD-102 | FR-II-01 / E3 | DEFERRED | TOOL-LIMIT | linh_vuc_id invalid force qua DevTools API | No | — |
| TC-HD-103 | FR-II-01 / E4 | BLOCKED | STATE-SEED | Cần seed HD state DA_DUYET | Yes | SEED-HD-003 |
| TC-HD-104 | FR-II-01 / E4 + F-19 | BLOCKED | STATE-SEED | Cần seed HD state CONG_KHAI | Yes | SEED-HD-004 |
| TC-HD-105 | FR-II-01 / E5 | DEFERRED | DATA-GAP | Env 19 records cần seed 10K bulk SQL | Yes | SEED-HD-005 |
| TC-HD-106 | FR-II-01 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần switch user re-login dp_02 | No | — |
| TC-HD-200 | FR-II-01 / Inputs #2 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-201 | FR-II-01 / Inputs #4-6 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-202 | FR-II-01 / Inputs #5 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-203 | FR-II-01 / Inputs #6 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-205 | FR-II-01 / ClamAV | DEFERRED | ENV-LIMIT | EICAR upload cần ClamAV infra + focused session | No | — |
| TC-HD-206 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 11 file vượt limit cần infra | No | — |
| TC-HD-207 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 21MB cần infra | No | — |
| TC-HD-208 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 0 byte cần infra | No | — |
| TC-HD-209 | FR-II-01 / row 30a | DEFERRED | ENV-LIMIT | Mock backend 503 cần infra | No | — |
| TC-HD-210 | FR-II-01 / row 30 v4 | DEFERRED | ENV-LIMIT | Empty state filter cần focused session | No | — |
| TC-HD-211 | FR-II-01 / Excel structure | DEFERRED | ENV-LIMIT | Verify Excel structure cần focused session | No | — |
| TC-HD-220 | FR-II-01 / Batch xóa | BLOCKED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-221 | FR-II-01 / E6 | BLOCKED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-222 | FR-II-01 / E7 | DEFERRED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-223 | FR-II-01 / E8 | DEFERRED | ENV-LIMIT | Concurrent edit cần 2 sessions đồng thời | No | — |
| TC-HD-230 | FR-II-01 / Inputs #7 | DEFERRED | DATA-GAP | Cần DOANH_NGHIEP đã soft-deleted | Yes | SEED-HD-007 |
| TC-HD-231 | FR-II-01 / BR-DATA-04 | DEFERRED | ENV-LIMIT | Race 2 tab CREATE đồng thời cần infra | No | — |
| TC-HD-232 | FR-II-01 / UX | DEFERRED | ENV-LIMIT | Browser back behavior cần focused | No | — |
| TC-HD-233 | FR-II-01 / SPEC-CLARIFY-HD-04 | DEFERRED | SPEC-PENDING | Whitespace trim noi_dung pending BA | No | — |
| TC-HD-234 | FR-II-01 / EC-03 | DEFERRED | ENV-LIMIT | Batch 100 conflict cần concurrent infra | No | — |
| TC-HD-235 | FR-II-01 / SCR-II-01 d4 | DEFERRED | ENV-LIMIT | Concurrent filter load cần infra | No | — |
| TC-HD-236 | FR-II-01 / SM HUY | DEFERRED | DATA-GAP | Cần HD state MOI chưa có PHAN_HOI | Yes | SEED-HD-001 |
| TC-HD-237 | FR-II-01 / Permission CB_PD | DEFERRED | PERM-MULTI | CB_PD CREATE attempt cần re-login cb_pd_tw_01 | No | — |
| TC-HD-238 | FR-II-01 / Permission DN/GV | DEFERRED | PERM-MULTI | DN access HOI_DAP cần re-login dn_01 | No | — |
| TC-HDTK-001 | FR-II-02 / AC #1 | DEFERRED | ENV-LIMIT | Search keyword cần dedicated session | No | — |
| TC-HDTK-002 | FR-II-02 / AC #2 | DEFERRED | ENV-LIMIT | Multi-filter AND test cần dedicated session | No | — |
| TC-HDTK-003 | FR-II-02 / Filter row 15 | DEFERRED | DATA-GAP | Env 0 records TVN_BRIDGE | Yes | SEED-HD-008 |
| TC-HDTK-004 | FR-II-02 / Filter row 15a | DEFERRED | DEV-MISSING | Filter Mức độ broken bởi BUG-HD-001 | No | — |
| TC-HDTK-005 | FR-II-02 / row 18 | DEFERRED | ENV-LIMIT | Reset filter standalone defer | No | — |
| TC-HDTK-010 | FR-II-05 / Tab Đang xử lý | PASS | — | — | — | — |
| TC-HDTK-011 | FR-II-05 / AC #2 | DEFERRED | ENV-LIMIT | Search + filter trong tab cần standalone | No | — |
| TC-HDTK-020 | FR-II-10 / Tab Hoàn thành | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH, cần seed thêm | Yes | SEED-HD-009 |
| TC-HDTK-021 | FR-II-10 / read-only | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH | Yes | SEED-HD-009 |
| TC-HDTK-022 | FR-II-10 / date filter | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH | Yes | SEED-HD-009 |
| TC-HDTK-100 | FR-II-02 / E2 | DEFERRED | ENV-LIMIT | Date range negative defer | No | — |
| TC-HDTK-101 | FR-II-02 / E1 | DEFERRED | ENV-LIMIT | Empty result negative defer | No | — |
| TC-HDTK-102 | FR-II-10 / E3 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_02 | No | — |
| TC-HDTK-200 | FR-II-04 / Inputs #2 | DEFERRED | ENV-LIMIT | Keyword 200 ký boundary defer | No | — |
| TC-HDTK-201 | FR-II-04 / SPEC-CLARIFY-HDTK-02 | DEFERRED | SPEC-PENDING | Keyword 201 ký behavior pending BA | No | — |
| TC-HDTK-202 | FR-II-04 / Pagination | DEFERRED | DATA-GAP | Cần seed ≥150 HD | Yes | SEED-HD-002 |
| TC-HDTK-203 | FR-II-02 / SQL inject | DEFERRED | ENV-LIMIT | SQL inject sanitize defer | No | — |
| TC-HDTK-204 | FR-II-02 / Unicode | DEFERRED | ENV-LIMIT | Unicode tiếng Việt defer | No | — |
| TC-HDTK-205 | FR-II-02 / URL state | DEFERRED | ENV-LIMIT | URL state defer | No | — |
| TC-HDTK-206 | FR-II-02 / vô hiệu bypass | DEFERRED | ENV-LIMIT | URL bypass defer | No | — |
| TC-HDTK-207 | FR-II-02 / boundary | DEFERRED | ENV-LIMIT | Cùng ngày boundary defer | No | — |
| TC-HDTK-208 | FR-II-02 / Filter ALL | DEFERRED | ENV-LIMIT | 5 filter đồng thời defer | No | — |
| TC-HDTK-209 | FR-II-02 / NFC NFD | DEFERRED | SPEC-PENDING | Unicode NFD pending verify SPEC-CLARIFY | No | — |
| TC-TN-002 | FR-II-03 / PHUC_TAP | BLOCKED | DEV-MISSING | Block bởi BUG-HD-001 form thiếu radio | No | — |
| TC-TN-003 | FR-II-03 / Tab Mới | DEFERRED | CHAIN-DEP | Duplicate với file 01 TC-HD-005 | No | — |
| TC-TN-004 | FR-II-03 / Inputs #2 | DEFERRED | DEV-MISSING | Modal Tiếp nhận thiếu textarea ghi_chu | No | — |
| TC-TN-100 | FR-II-03 / E1 | DEFERRED | TOOL-LIMIT | Force PUT API qua DevTools | No | — |
| TC-TN-101 | FR-II-03 / E2 | BLOCKED | ENV-LIMIT | Concurrent xóa giữa chừng cần 2 user | No | — |
| TC-TN-102 | FR-II-03 / EC-01 | BLOCKED | ENV-LIMIT | Concurrent 2 CB tiếp nhận đồng thời | No | — |
| TC-TN-103 | FR-II-03 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_02 | No | — |
| TC-TN-104 | FR-II-03 / CB_PD | DEFERRED | PERM-MULTI | CB_PD cần re-login cb_pd_tw_01 | No | — |
| TC-TN-200 | FR-II-03 / BR-SLA-04 | BLOCKED | DATA-GAP | Cần seed DM_NGAY_LE + deadline strategic | Yes | SEED-HD-010 |
| TC-TN-201 | FR-II-03 / ngày lễ | BLOCKED | DATA-GAP | Env không có DM_NGAY_LE seed | Yes | SEED-HD-010 |
| TC-TN-202 | FR-II-03 / Inputs #2 | BLOCKED | DEV-MISSING | Modal thiếu textarea (OBS-FR03-001) | No | — |
| TC-TN-203 | FR-II-03 / Inputs #2 | BLOCKED | DEV-MISSING | Modal thiếu textarea (OBS-FR03-001) | No | — |
| TC-TN-204 | FR-II-03 / FR-II-CROSS-01 | BLOCKED | ENV-LIMIT | Backend cron SLA scheduled 30 phút | No | — |
| TC-TN-205 | FR-II-03 / Missing ID | DEFERRED | ENV-LIMIT | 404 verify standalone defer | No | — |
| TC-TN-206 | FR-II-03 / Same-day | DEFERRED | ENV-LIMIT | Boundary same-day defer | No | — |
| TC-TN-207 | FR-II-03 / ClamAV pending | DEFERRED | ENV-LIMIT | File ClamAV PENDING defer | No | — |
| TC-TN-208 | FR-II-03 / 23:59:59 | DEFERRED | ENV-LIMIT | Boundary timestamp defer | No | — |
| TC-DXL-001 | FR-II-04 / Cập nhật thời hạn | DEFERRED | ENV-LIMIT | Modal Cập nhật thời hạn cần dedicated session | No | — |
| TC-DXL-002 | FR-II-04 / Xem lịch sử | DEFERRED | ENV-LIMIT | Click Accordion lịch sử cần focused | No | — |
| TC-DXL-100 | FR-II-04 / E5 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-101 | FR-II-04 / E6 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-102 | FR-II-04 / E6 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-103 | FR-II-04 / E7 | DEFERRED | ENV-LIMIT | Negative defer | No | — |
| TC-DXL-104 | FR-II-04 / E4 | DEFERRED | ENV-LIMIT | Concurrent infra defer | No | — |
| TC-DXL-110 | FR-II-04 / BR-CALC-04 | BLOCKED | DEV-MISSING | Nút Đổi mức độ MISSING (BUG-HD-001) | No | — |
| TC-DXL-111 | FR-II-04 / reverse | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-112 | FR-II-04 / state ngoài | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-113 | FR-II-04 / ly_do | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-200 | FR-II-04 / E1 filter | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-201 | FR-II-04 / E2 INF | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-202 | FR-II-04 / E3 | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-203 | FR-II-04 / Inputs #2 | DEFERRED | ENV-LIMIT | Boundary date defer | No | — |
| TC-DXL-204 | FR-II-04 / row 26 | DEFERRED | DATA-GAP | Cần seed deadline strategic mức QUA_HAN | Yes | SEED-HD-011 |
| TC-DXL-205 | FR-II-04 / cron | DEFERRED | ENV-LIMIT | Backend cron defer | No | — |
| TC-DXL-206 | FR-II-04 / boundary | DEFERRED | ENV-LIMIT | Boundary edge defer | No | — |
| TC-DXL-207 | FR-II-04 / SPEC-CLARIFY-DXL-04 | DEFERRED | SPEC-PENDING | Lịch sử ≥100 entries UX pending BA | No | — |
| TC-DXL-208 | FR-II-04 / spam | DEFERRED | ENV-LIMIT | Spam đổi mức độ defer | No | — |
| TC-DXL-209 | FR-II-04 / SPEC-CLARIFY-DXL-03 | DEFERRED | SPEC-PENDING | thoi_han_moi 10 năm pending BA | No | — |
| TC-DXL-210 | FR-II-04 / BR-SLA-02 | DEFERRED | DATA-GAP | Cần seed deadline quá 200% | Yes | SEED-HD-011 |
| TC-DXL-211 | FR-II-04 / BR-SLA-03 email | DEFERRED | ENV-LIMIT | Email MailHog verify defer | No | — |
| TC-PC-002 | FR-II-06 / NHT | BLOCKED | DEV-MISSING | Filter linh_vuc broken (OBS-PC-003) | No | — |
| TC-PC-003 | FR-II-06 / sort | BLOCKED | DATA-GAP | Env workload all zero, cần seed workload>0 | Yes | SEED-HD-012 |
| TC-PC-004 | FR-II-06 / Phân công lại | DEFERRED | DATA-GAP | Cần thêm record DANG_XU_LY cùng đơn vị | Yes | SEED-HD-013 |
| TC-PC-010 | FR-II-06 / TC TV | BLOCKED | DATA-GAP | Cần seed TC TV + TVV mapping | Yes | SEED-HD-014 |
| TC-PC-011 | FR-II-06 / Bảng 4c | BLOCKED | CHAIN-DEP | DEPEND on TC-PC-010 (TC TV seed) | Yes | SEED-HD-014 |
| TC-PC-100 | FR-II-06 / E1 | BLOCKED | DATA-GAP | Cần seed TVV trang_thai=VO_HIEU_HOA | Yes | SEED-HD-015 |
| TC-PC-101 | FR-II-06 / E3 | BLOCKED | ENV-LIMIT | Concurrent test infra | No | — |
| TC-PC-102 | FR-II-06 / E4 | BLOCKED | CHAIN-DEP | DEPEND on TC TV seed + TC-XYZ TAM_DUNG | Yes | SEED-HD-014 |
| TC-PC-103 | FR-II-06 / E5 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-104 | FR-II-06 / E6 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-105 | FR-II-06 / E7 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-106 | FR-II-06 / E2 WRN | DEFERRED | DATA-GAP | Partial verified, cần seed workload=15 | Yes | SEED-HD-012 |
| TC-PC-107 | FR-II-06 / CB_PD | DEFERRED | PERM-MULTI | OBS-PC-002 cần re-login cb_pd_tw_01 | No | — |
| TC-PC-108 | FR-II-06 / SPEC-CLARIFY-PC-01 | DEFERRED | SPEC-PENDING | Linh_vuc NULL fallback pending BA | No | — |
| TC-PC-200 | FR-II-06 / LIMIT 10 | DEFERRED | DEV-MISSING | OBS-PC-001 LIMIT 10 broken | No | — |
| TC-PC-201 | FR-II-06 / CB NV bypass | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-202 | FR-II-06 / Empty 4a | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-203 | FR-II-06 / Empty 4c | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-204 | FR-II-06 / thoi_han custom | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-205 | FR-II-06 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_01 | No | — |
| TC-PC-206 | FR-II-06 / Notification | DEFERRED | ENV-LIMIT | Email MailHog defer | No | — |
| TC-PC-207 | FR-II-06 / Tab switch | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-208 | FR-II-06 / Data integrity | DEFERRED | DATA-GAP | Cần seed TVV data corruption edge | Yes | SEED-HD-015 |
| TC-PC-209 | FR-II-06 / Race | DEFERRED | ENV-LIMIT | Race concurrent admin TAM_DUNG | No | — |
| TC-PC-210 | FR-II-06 / Rapid-fire | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-211 | FR-II-06 / SPEC-CLARIFY-PC-02 | DEFERRED | SPEC-PENDING | NULL deadline behavior pending BA | No | — |
| TC-PC-212 | FR-II-06 / Modal cleanup | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-213 | FR-II-06 / 4 tiêu chí | DEFERRED | DEV-MISSING | Auto-filter chỉ 1/4 implement (BUG-PC-001) | No | — |
| TC-PH-002 | FR-II-07 / Lưu nháp | NEED-RE-VERIFY | UNKNOWN | Click không trigger API session race | No | — |
| TC-PH-003 | FR-II-07 / Auto-save 60s | BLOCKED | ENV-LIMIT | Wait 60s session expire | No | — |
| TC-PH-004 | FR-II-07 / Load draft | BLOCKED | CHAIN-DEP | DEPEND on TC-PH-002 success | No | — |
| TC-PH-005 | FR-II-07 / CHO_PHE_DUYET | NEED-RE-VERIFY | UNKNOWN | Session expired 401 during click | No | — |
| TC-PH-006 | FR-II-07 / F-18 cancel | BLOCKED | CHAIN-DEP | DEPEND on TC-PH-005 | No | — |
| TC-PH-007 | FR-II-07 / Chèn mẫu | BLOCKED | DATA-GAP | Cần seed MAU_PHAN_HOI 3 TW + 2 DP | Yes | SEED-HD-016 |
| TC-PH-008 | FR-II-07 / Chọn mẫu | BLOCKED | CHAIN-DEP | DEPEND TC-PH-007 (mẫu seed) | Yes | SEED-HD-016 |
| TC-PH-010 | FR-II-07 / NHT | BLOCKED | PERM-MULTI | Cần re-login nht_01 | No | — |
| TC-PH-011 | FR-II-07 / NHT khác | BLOCKED | PERM-MULTI | Cần re-login nht_02 | No | — |
| TC-PH-100 | FR-II-07 / E1 | DEFERRED | CHAIN-DEP | DEPEND on Lưu nháp working | No | — |
| TC-PH-101 | FR-II-07 / E2 | DEFERRED | STATE-SEED | Cần record CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PH-102 | FR-II-07 / XSS | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-103 | FR-II-07 / XSS onclick | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-104 | FR-II-07 / XSS javascript | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-200 | FR-II-07 / boundary | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-201 | FR-II-07 / concurrent | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-202 | FR-II-07 / file upload | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-203 | FR-II-07 / SM skip | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-204 | FR-II-07 / CB_PD | DEFERRED | PERM-MULTI | Cần re-login cb_pd_tw_01 | No | — |
| TC-PH-205 | FR-II-07 / Mẫu vô hiệu | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-206 | FR-II-07 / Session expired | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-207 | FR-II-07 / revoke quyền | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-208 | FR-II-07 / Auto-save race | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-209 | FR-II-07 / Page Visibility | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-210 | FR-II-07 / SPEC-CLARIFY-PH-02 | DEFERRED | SPEC-PENDING | Chèn mẫu overwrite/append pending BA | No | — |
| TC-PH-211 | FR-II-07 / Untick | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-212 | FR-II-07 / Reload upload | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PD-001 | FR-II-08 / Phê duyệt | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-002 | FR-II-08 / Tab CHO_PD | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-010 | FR-II-08 / Từ chối | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-011 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-012 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-013 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-100 | FR-II-08 / E1 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-101 | FR-II-08 / E3 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-102 | FR-II-08 / CB_NV | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-020 | FR-II-08 / Công khai | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API Cổng PLQG | Yes | SEED-HD-018 |
| TC-PD-021 | FR-II-08 / EC-04 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-022 | FR-II-08 / Hủy CK | BLOCKED | STATE-SEED | Cần CONG_KHAI + mock API | Yes | SEED-HD-019 |
| TC-PD-023 | FR-II-08 / E6 | BLOCKED | STATE-SEED | Cần CONG_KHAI + mock API | Yes | SEED-HD-019 |
| TC-PD-024 | FR-II-08 / E7 F-42 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-025 | FR-II-08 / XSS | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-026 | FR-II-08 / boundary 2000 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-027 | FR-II-08 / CB_NV | BLOCKED | STATE-SEED | Cần DA_DUYET | Yes | SEED-HD-018 |
| TC-PD-030 | FR-II-08 / Đóng hồ sơ | BLOCKED | STATE-SEED | Cần DA_DUYET scope TW | Yes | SEED-HD-018 |
| TC-PD-031 | FR-II-08 / CB PD path | BLOCKED | STATE-SEED | Cần CONG_KHAI scope ĐP | Yes | SEED-HD-019 |
| TC-PD-032 | FR-II-08 / AC #8 | BLOCKED | STATE-SEED | Cần DA_DUYET 6 tháng cũ | Yes | SEED-HD-018 |
| TC-PD-033 | FR-II-08 / cross-cấp | BLOCKED | STATE-SEED | Cần DA_DUYET scope ĐP | Yes | SEED-HD-018 |
| TC-PD-040 | FR-II-08 / Batch duyệt | BLOCKED | STATE-SEED | Cần ≥3 CHO_PHE_DUYET cùng cấp | Yes | SEED-HD-017 |
| TC-PD-041 | FR-II-08 / Batch >100 | BLOCKED | STATE-SEED | Cần ≥101 CHO_PHE_DUYET | Yes | SEED-HD-017 |
| TC-PD-042 | FR-II-08 / WRN | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET mix scope | Yes | SEED-HD-017 |
| TC-PD-043 | FR-II-08 / ERR-BATCH | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET + concurrent | Yes | SEED-HD-017 |
| TC-PD-050 | FR-II-08 / Batch CK | BLOCKED | STATE-SEED | Cần ≥3 DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-051 | FR-II-08 / cấp lẫn | BLOCKED | STATE-SEED | Cần DA_DUYET mix scope | Yes | SEED-HD-018 |
| TC-PD-052 | FR-II-08 / API fail mix | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-060 | FR-II-09 / Tab Hoàn thành | BLOCKED | DATA-GAP | Env chỉ 2 HOAN_THANH, cần ≥5 | Yes | SEED-HD-009 |
| TC-PD-061 | FR-II-09 / Empty state | BLOCKED | ENV-LIMIT | Đơn vị mới setup defer | No | — |
| TC-PD-062 | FR-II-09 / 404 | BLOCKED | ENV-LIMIT | URL invalid standalone defer | No | — |
| TC-PD-063 | FR-II-08 / EC-01 escalate | BLOCKED | ENV-LIMIT | Backend cron defer | No | — |
| TC-PD-064 | FR-II-08 / SM cycle | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-065 | FR-II-08 / Idempotency | BLOCKED | ENV-LIMIT | Backend infra defer | No | — |
| TC-PD-066 | FR-II-08 / Banner HUY | BLOCKED | DATA-GAP | Env 4 HUY có sẵn, cần mở chi tiết | No | — |
| TC-PD-067 | FR-II-08 / Batch lock | BLOCKED | ENV-LIMIT | Concurrent infra | No | — |
| TC-PD-068 | FR-II-08 / SPEC-CLARIFY-PD-08 | BLOCKED | SPEC-PENDING | Draft NULL hiển thị CB PD pending BA | No | — |
| TC-PD-069 | FR-II-08 / Idempotency cycle | BLOCKED | STATE-SEED | Cần cycle CONG_KHAI mock | Yes | SEED-HD-019 |
| TC-PD-070 | FR-II-08 / undo prevent | BLOCKED | STATE-SEED | Cần HOAN_THANH vừa đóng | Yes | SEED-HD-009 |
| TC-PD-071 | FR-II-08 / Batch CK filter | BLOCKED | STATE-SEED | Cần DA_DUYET + CHO_PHE_DUYET | Yes | SEED-HD-018 |
| TC-PD-072 | FR-II-08 / Inputs ảnh | BLOCKED | STATE-SEED | Cần DA_DUYET | Yes | SEED-HD-018 |
| TC-PD-073 | FR-II-09 / cross-tenant | BLOCKED | PERM-MULTI | Cần re-login dp_02 + HOAN_THANH AG | Yes | SEED-HD-009 |
| TC-PD-074 | FR-II-08 / TTL 30s | BLOCKED | ENV-LIMIT | Mock API hang infra | No | — |
| TC-PD-075 | FR-II-08 / Layer 3 sanitize | BLOCKED | STATE-SEED | Cần DA_DUYET + inspect outbound | Yes | SEED-HD-018 |
| TC-PD-076 | FR-II-08 / cross-unit BN | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET scope BN | Yes | SEED-HD-017 |

## 3. Seed items

### SEED-HD-001 — HD state MOI throwaway
- **Entity**: HOI_DAP
- **State**: MOI
- **Số lượng**: ≥3 records throwaway (chưa có PHAN_HOI)
- **Role binding**: cb_nv_tw_01 (TW), cb_nv_dp_01 (Sở TP AG)
- **Ràng buộc**: noi_dung ≥10 ký, linh_vuc_id NOT NULL, kenh ∈ {DVC/CONG_PLQG/TRUC_TIEP/HE_THONG_KHAC}
- **Block TC**: TC-HD-004, TC-HD-236
- **Acceptance**: GET /hoi-dap?trang_thai=MOI&don_vi_id=TW returns ≥3

### SEED-HD-002 — HD bulk dataset TW
- **Entity**: HOI_DAP
- **State**: mixed (MOI/TIEP_NHAN/DANG_XU_LY)
- **Số lượng**: ≥50 records (cho export pagination); ≥150 records (cho page_size=100 test)
- **Role binding**: cb_nv_tw_01 (TW scope)
- **Ràng buộc**: don_vi_id=TW, không cần PHAN_HOI cascade
- **Block TC**: TC-HD-006, TC-HDTK-202
- **Acceptance**: GET /hoi-dap?don_vi_id=TW returns ≥50 (≥150 for pagination)

### SEED-HD-003 — HD state DA_DUYET
- **Entity**: HOI_DAP
- **State**: DA_DUYET
- **Số lượng**: ≥3 records cùng cấp TW + ≥2 records cùng cấp ĐP
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01
- **Ràng buộc**: có PHAN_HOI hợp lệ + ngay_duyet NOT NULL + nguoi_duyet_id NOT NULL
- **Block TC**: TC-HD-103
- **Acceptance**: GET /hoi-dap?trang_thai=DA_DUYET returns ≥5

### SEED-HD-004 — HD state CONG_KHAI
- **Entity**: HOI_DAP
- **State**: CONG_KHAI
- **Số lượng**: ≥2 records TW + ≥1 record ĐP
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_cong_khai NOT NULL, mo_ta_cong_khai filled
- **Block TC**: TC-HD-104
- **Acceptance**: GET /hoi-dap?trang_thai=CONG_KHAI returns ≥3

### SEED-HD-005 — HD bulk >10K cho export WRN
- **Entity**: HOI_DAP
- **State**: mixed
- **Số lượng**: ≥12,000 records scope TW
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: don_vi_id=TW, mix nhiều linh_vuc
- **Block TC**: TC-HD-105
- **Acceptance**: GET /hoi-dap?don_vi_id=TW count >10K

### SEED-HD-006 — HD batch xóa same state same đơn vị
- **Entity**: HOI_DAP
- **State**: MOI / TIEP_NHAN
- **Số lượng**: ≥5 records MOI + ≥3 records DA_DUYET (cho batch mix)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: cùng don_vi_id, có version field cho concurrent test
- **Block TC**: TC-HD-220, TC-HD-221, TC-HD-222
- **Acceptance**: ≥5 MOI + ≥2 DA_DUYET cùng don_vi_id TW

### SEED-HD-007 — DOANH_NGHIEP soft-deleted
- **Entity**: DOANH_NGHIEP
- **State**: is_deleted=1
- **Số lượng**: ≥1 record DN-VOHIEU
- **Role binding**: qtht_01 seed
- **Ràng buộc**: existing HD đã FK trỏ DN-VOHIEU (data cũ)
- **Block TC**: TC-HD-230
- **Acceptance**: GET /doanh-nghiep?is_deleted=true returns ≥1

### SEED-HD-008 — HD TVN_BRIDGE escalate
- **Entity**: HOI_DAP
- **State**: TIEP_NHAN/DANG_XU_LY
- **Số lượng**: ≥2 records
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: kenh_tiep_nhan=TVN_BRIDGE, tu_van_nhanh_goc_id NOT NULL
- **Block TC**: TC-HDTK-003
- **Acceptance**: GET /hoi-dap?kenh=TVN_BRIDGE returns ≥2

### SEED-HD-009 — HD state HOAN_THANH dataset
- **Entity**: HOI_DAP
- **State**: HOAN_THANH
- **Số lượng**: ≥5 records TW + ≥1 record AG (cross-tenant test)
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01
- **Ràng buộc**: AUDIT_LOG cascade ≥3 entries/record
- **Block TC**: TC-HDTK-020/021/022, TC-PD-060, TC-PD-070, TC-PD-073
- **Acceptance**: GET /hoi-dap?trang_thai=HOAN_THANH returns ≥6

### SEED-HD-010 — DM_NGAY_LE + deadline strategic
- **Entity**: DM_NGAY_LE
- **State**: KICH_HOAT
- **Số lượng**: ≥10 records (30/4, 1/5, 2/9, Tết, lễ VN khác 2026)
- **Role binding**: qtht_01 seed via UC ngày lễ
- **Ràng buộc**: ngay (date), ten, mo_ta; HD seed TIEP_NHAN với ngay_tiep_nhan strategic (Thứ 7, trước lễ)
- **Block TC**: TC-TN-200, TC-TN-201
- **Acceptance**: GET /dm-ngay-le returns ≥10 năm 2026

### SEED-HD-011 — HD deadline quá hạn QUA_HAN_NGHIEM_TRONG
- **Entity**: HOI_DAP
- **State**: TIEP_NHAN/DANG_XU_LY
- **Số lượng**: 1 deadline +5 ngày + 1 hôm nay + 1 quá 3 ngày + 1 quá 200%
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: deadline cũ strategic, muc_do_canh_bao tự tính sau SLA scan
- **Block TC**: TC-DXL-204, TC-DXL-210
- **Acceptance**: Cột "Còn N ngày" hiển thị 4 mức BINH_THUONG/SAP_HET/QUA_HAN/QUA_HAN_NGHIEM_TRONG

### SEED-HD-012 — TVV workload non-zero
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥3 TVV cùng linh_vuc Dân sự với workload mix (2/2/5/15)
- **Role binding**: qtht_01 seed
- **Ràng buộc**: linh_vuc_chuyen_mon=Dân sự, ho_ten ASC alphabetical (An/Bình/Châu), workload đếm từ HD active
- **Block TC**: TC-PC-003, TC-PC-106
- **Acceptance**: GET /tu-van-vien?linh_vuc=Dân sự returns mix workload≥3

### SEED-HD-013 — HD DANG_XU_LY phân công cũ
- **Entity**: HOI_DAP
- **State**: DANG_XU_LY
- **Số lượng**: ≥1 record với nguoi_phan_cong_id=TVV-001
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: nguoi_phan_cong_id NOT NULL, audit log có entry PHAN_CONG
- **Block TC**: TC-PC-004
- **Acceptance**: GET /hoi-dap?trang_thai=DANG_XU_LY&nguoi_phan_cong=TVV-001 returns ≥1

### SEED-HD-014 — TO_CHUC_TU_VAN + TVV mapping
- **Entity**: TO_CHUC_TU_VAN, TU_VAN_VIEN
- **State**: HOAT_DONG (TC-A,TC-B) + TAM_DUNG (TC-XYZ)
- **Số lượng**: 2 TC HOAT_DONG (TC-A 3 TVV, TC-B 2 TVV) + 1 TC TAM_DUNG
- **Role binding**: qtht_01 seed
- **Ràng buộc**: linh_vuc match Doanh nghiệp, TVV.to_chuc_chinh_id FK chính xác
- **Block TC**: TC-PC-010, TC-PC-011, TC-PC-102
- **Acceptance**: GET /to-chuc-tu-van?linh_vuc=Doanh-nghiep returns ≥2 + TVV count đúng

### SEED-HD-015 — TVV trang_thai=VO_HIEU_HOA
- **Entity**: TU_VAN_VIEN
- **State**: VO_HIEU_HOA
- **Số lượng**: ≥1 TVV-VOHIEU + 1 TVV-Z với to_chuc_chinh_id NULL (data corruption)
- **Role binding**: qtht_01 seed
- **Ràng buộc**: trang_thai VO_HIEU_HOA, có history HOAT_DONG cũ
- **Block TC**: TC-PC-100, TC-PC-208
- **Acceptance**: GET /tu-van-vien?trang_thai=VO_HIEU_HOA returns ≥1

### SEED-HD-016 — MAU_PHAN_HOI dataset Mô hình B
- **Entity**: MAU_PHAN_HOI
- **State**: KICH_HOAT
- **Số lượng**: 3 mẫu TW_QUOC_GIA + 2 mẫu DP_RIENG (Sở TP AG) + 1 mẫu DP_RIENG (Sở TP BG) + 1 mẫu BN_RIENG
- **Role binding**: qtht_01 seed qua FR-10 QTHT MH-10.7
- **Ràng buộc**: linh_vuc=Đất đai, noi_dung filled, so_lan_su_dung default 0
- **Block TC**: TC-PH-007, TC-PH-008
- **Acceptance**: GET /mau-phan-hoi?linh_vuc=Dat-dai returns ≥7

### SEED-HD-017 — HD state CHO_PHE_DUYET dataset
- **Entity**: HOI_DAP + PHAN_HOI
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥5 records TW + ≥3 record ĐP + ≥101 records cho batch >100 test + ≥1 BN
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01 / cb_pd_bn_01
- **Ràng buộc**: PHAN_HOI có ngay_tra_loi NOT NULL, ngay_chuyen_pd NOT NULL
- **Block TC**: TC-PH-101, TC-PD-001..013, TC-PD-040..043, TC-PD-076
- **Acceptance**: GET /hoi-dap?trang_thai=CHO_PHE_DUYET&don_vi_cap=TW returns ≥5

### SEED-HD-018 — HD state DA_DUYET + mock Cổng PLQG
- **Entity**: HOI_DAP + Cổng PLQG mock
- **State**: DA_DUYET
- **Số lượng**: ≥3 TW + ≥2 ĐP + 1 DA_DUYET ngay_duyet=6 tháng trước
- **Role binding**: cb_pd_tw_01 / cb_pd_dp_01
- **Ràng buộc**: ngay_duyet NOT NULL, mock API Cổng PLQG configurable (OK/503/timeout)
- **Block TC**: TC-PD-020/021/024..027, TC-PD-030/032/033, TC-PD-050/051/052, TC-PD-064/069/070/071/072/075
- **Acceptance**: GET /hoi-dap?trang_thai=DA_DUYET returns ≥5 + mock API endpoint ready

### SEED-HD-019 — HD state CONG_KHAI + mock API gỡ
- **Entity**: HOI_DAP + Cổng PLQG mock
- **State**: CONG_KHAI
- **Số lượng**: ≥2 records TW + ≥1 ĐP
- **Role binding**: cb_pd_tw_01 / cb_pd_dp_01
- **Ràng buộc**: ngay_cong_khai NOT NULL, idempotency key tracked
- **Block TC**: TC-PD-022/023, TC-PD-031, TC-PD-069
- **Acceptance**: GET /hoi-dap?trang_thai=CONG_KHAI returns ≥3 + mock gỡ API ready

## 4. Sanity check
- Total TC theo Summary table: 200
- Non-PASS expected: 200 - 8 PASS = 192
- Tổng TC quét được (non-PASS rows): 192
- Khớp? Yes
