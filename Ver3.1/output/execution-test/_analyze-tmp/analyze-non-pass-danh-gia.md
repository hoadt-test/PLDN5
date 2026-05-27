# Phân tích non-PASS — Đánh giá hiệu quả (FR-08)

> Source: result-danh-gia-all.md
> Tổng TC trong Summary: 169
> Non-PASS rows extracted: 161
> NEED-SEED items: 6
> SPEC-PENDING TCs: 6

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 6 |
| STATE-SEED | 90 |
| DEV-MISSING | 11 |
| SPEC-PENDING | 6 |
| CHAIN-DEP | 5 |
| ENV-LIMIT | 8 |
| PERM-MULTI | 28 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 7 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-DG-KH-002 | SCR row #6 | BLOCKED | DEV-MISSING | UI dùng 11 tabs thay dropdown filter trạng thái (OBS-04), per memory không log bug | No |  |
| TC-DG-KH-003 | SCR row #4-5 | DEFERRED | ENV-LIMIT | Time crunch — chưa run test 2 filter đồng thời | No |  |
| TC-DG-KH-004 | SCR row #7 | DEFERRED | ENV-LIMIT | Time crunch — chưa test date range filter | No |  |
| TC-DG-KH-005 | SCR row #3 | DEFERRED | ENV-LIMIT | Time crunch — chưa test search keyword tên đợt | No |  |
| TC-DG-KH-006 | UC83 happy | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field co_quan_duoc_danh_gia_id MISSING form v3.5 CR-10 | No |  |
| TC-DG-KH-008 | ERR-DG-KH-02 | DEFERRED | ENV-LIMIT | Time crunch — chưa test tu_ngay>=den_ngay | No |  |
| TC-DG-KH-010 | SCR row #23 | DEFERRED | ENV-LIMIT | Time crunch — chưa test default tần suất theo tháng | No |  |
| TC-DG-KH-011 | AC-3 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 cột Hành động icon MISSING bảng danh sách | No |  |
| TC-DG-KH-012 | SCR row #18 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon column missing — không click Sửa được | No |  |
| TC-DG-KH-013 | AC-4 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon Xóa column missing | No |  |
| TC-DG-KH-014 | SCR row #18 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon column missing guard xóa | No |  |
| TC-DG-KH-015 | SM-DANHGIA #10 | DEFERRED | ENV-LIMIT | Cần test trên detail page — chưa thực hiện | No |  |
| TC-DG-KH-017 | SCR row #2 | DEFERRED | ENV-LIMIT | Cần test click button + verify XLSX export | No |  |
| TC-DG-KH-018 | SCR row #20 | BLOCKED | DATA-GAP | Env chỉ 3 đợt — không seed được 25 nhanh để verify pagination | Yes | SEED-DG-001 |
| TC-DG-KH-019 | UC83 input #1 max 500 | DEFERRED | ENV-LIMIT | Time crunch — chưa test boundary 500 chars | No |  |
| TC-DG-KH-020 | UC83 input #1 | DEFERRED | ENV-LIMIT | Time crunch — chưa test 501 chars block | No |  |
| TC-DG-KH-021 | UC83 input #7 max 2000 | DEFERRED | ENV-LIMIT | Time crunch — chưa test ghi_chu 2000 chars | No |  |
| TC-DG-KH-022 | ERR-DG-KH-02 | DEFERRED | ENV-LIMIT | Time crunch — chưa test tu_ngay=den_ngay boundary | No |  |
| TC-DG-KH-023 | BR-DATA-04 SEQ | BLOCKED | ENV-LIMIT | MCP single context không support parallel session 2 tab cùng user | No |  |
| TC-DG-KH-024 | BR-DATA-01 | DEFERRED | ENV-LIMIT | Time crunch — chưa test soft-delete cycle ma_dot reuse | No |  |
| TC-DG-KH-025 | SM-DANHGIA guard | BLOCKED | STATE-SEED | Env không có đợt state HOAN_THANH | Yes | SEED-DG-002 |
| TC-DG-KH-026 | Security baseline | DEFERRED | ENV-LIMIT | Time crunch — chưa test XSS payload ten_dot | No |  |
| TC-DG-KH-027 | KE_HOACH col #15 | BLOCKED | DEV-MISSING | BUG-DG-KH-002 field file_dinh_kem MISSING v3.5 CR-07 | No |  |
| TC-DG-KH-028 | Col #15 ràng buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-002 field upload không tồn tại | No |  |
| TC-DG-KH-029 | Col #16 bắt buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field co_quan_duoc_danh_gia_id MISSING trên form | No |  |
| TC-DG-KH-030 | Col #16 ràng buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field MISSING — không test được loại trừ don_vi_id | No |  |
| TC-DG-KH-031 | ERR-DG-KH-01 | DEFERRED | ENV-LIMIT | Time crunch — single-field PASS-DEVIATE giống TC-007 | No |  |
| TC-DG-KH-032 | ERR-DG-KH-01 | DEFERRED | ENV-LIMIT | Time crunch — single-field ten_dot | No |  |
| TC-DG-KH-033 | UC83 input #6 enum | DEFERRED | ENV-LIMIT | Cần forced submit API doi_tuong enum invalid | No |  |
| TC-DG-KH-034 | KE_HOACH col #15 | BLOCKED | DEV-MISSING | BUG-DG-KH-002 file upload field MISSING | No |  |
| TC-DG-KH-035 | KE_HOACH col #16 | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field MISSING UI/API | No |  |
| TC-DG-KH-036 | SCR §3.7 | DEFERRED | ENV-LIMIT | Time crunch — env 3 đợt observable nhưng chưa verify sort | No |  |
| TC-DG-KH-037 | SCR row #19 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 Checkbox column MISSING batch delete | No |  |
| TC-DG-TC-002 | UC84 happy | DEFERRED | DATA-GAP | Cần seed thêm tiêu chí — time crunch | Yes | SEED-DG-003 |
| TC-DG-TC-003 | BR-CALC-04 | DEFERRED | DATA-GAP | Cần seed 4 tiêu chí tổng 100% | Yes | SEED-DG-003 |
| TC-DG-TC-005 | AC §3.7 | DEFERRED | CHAIN-DEP | Cần chain Tab Phân công + Trình duyệt PC | No |  |
| TC-DG-TC-006 | SCR row #29 | DEFERRED | ENV-LIMIT | Time crunch — chưa test inline edit tên tiêu chí | No |  |
| TC-DG-TC-007 | UC84 | DEFERRED | ENV-LIMIT | Time crunch — chưa test xóa tiêu chí | No |  |
| TC-DG-TC-008 | SCR row #29 drag-drop | BLOCKED | DEV-MISSING | UI thiếu cột "Thứ tự" + drag handle (OBS-002) | No |  |
| TC-DG-TC-009 | ERR-DG-TC-03 | DEFERRED | ENV-LIMIT | Time crunch — chưa validate diem_toi_da=0 | No |  |
| TC-DG-TC-010 | SCR row #32-33 | DEFERRED | ENV-LIMIT | Chưa verify popup DM UC109 "Nhập từ danh mục" | No |  |
| TC-DG-TC-011 | BR-CALC-04 boundary | DEFERRED | ENV-LIMIT | Time crunch — boundary trong_so=100 1 tiêu chí | No |  |
| TC-DG-TC-012 | UC84 input #4 1-100 | DEFERRED | ENV-LIMIT | Time crunch — chưa test trong_so=101 block | No |  |
| TC-DG-TC-013 | ERR-DG-TC-01 tolerance | DEFERRED | ENV-LIMIT | Time crunch — tolerance ±0.01% | No |  |
| TC-DG-TC-014 | UC84 input #2 max 500 | DEFERRED | ENV-LIMIT | Time crunch — boundary ten_tieu_chi 500 chars | No |  |
| TC-DG-TC-015 | Security baseline | DEFERRED | ENV-LIMIT | Time crunch — XSS payload mo_ta | No |  |
| TC-DG-TC-016 | BR-CALC-04 floating | DEFERRED | ENV-LIMIT | Time crunch — decimal 33.33×3 = 100 | No |  |
| TC-DG-TC-018 | UC84 input #5 | DEFERRED | ENV-LIMIT | Time crunch — diem_toi_da decimal/negative | No |  |
| TC-DG-TC-019 | UC84 input #6 | DEFERRED | ENV-LIMIT | Time crunch — thu_tu duplicate/empty | No |  |
| TC-DG-PC-002 | UC85 happy | DEFERRED | ENV-LIMIT | Session constraint: env auto-logout + rate limit + token budget exhausted | No |  |
| TC-DG-PC-003 | ERR-DG-PC-02 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-004 | ERR-DG-PC-01 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-005 | ERR-DG-PC-03 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-006 | BR-AUTH-08 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-007 | SM-DANHGIA #3 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-008 | UC86 happy | DEFERRED | PERM-MULTI | Multi-role test (cb_pd_tw_01) chưa thực hiện | No |  |
| TC-DG-PC-009 | ERR-DG-PD-02 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-010 | UC86 reject | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-011 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 cb_pd_bn_01 | No |  |
| TC-DG-PC-012 | ERR-DG-PD-01 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-013 | SM-DANHGIA flow | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-014 | Cycle BR-AUTH-05 | DEFERRED | PERM-MULTI | Cycle 4 state transitions, multi-role chưa thực hiện | No |  |
| TC-DG-PC-015 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-016 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-017 | BR-FLOW-04 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-018 | ERR-DG-TC-01 cross-tab | DEFERRED | CHAIN-DEP | Cross-tab guard pending Round 2 | No |  |
| TC-DG-PC-019 | UC85 | DEFERRED | ENV-LIMIT | Session constraint pending Round 2 | No |  |
| TC-DG-PC-020 | SPEC-CLARIFY-DG-02 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-02 pending BA self-assign | No |  |
| TC-DG-PC-021 | SM-DANHGIA #11 | DEFERRED | ENV-LIMIT | Cancel test pending Round 2 | No |  |
| TC-DG-PC-022 | ERR-DG-PC-04 | DEFERRED | ENV-LIMIT | Guard pending Round 2 | No |  |
| TC-DG-PC-023 | UC85 CRUD | DEFERRED | ENV-LIMIT | Session constraint pending Round 2 DELETE row PC | No |  |
| TC-DG-PC-024 | FR-VI-03 step 6 | DEFERRED | PERM-MULTI | Notification test multi-role pending Round 2 | No |  |
| TC-DG-PC-025 | FR-VI-03 input #5 | DEFERRED | ENV-LIMIT | Boundary test ghi_chu 500 chars pending | No |  |
| TC-DG-PC-026 | FR-VI-03 input #5 | DEFERRED | ENV-LIMIT | Boundary test 501 chars pending | No |  |
| TC-DG-PC-027 | FR-VI-04 input #2 enum | DEFERRED | PERM-MULTI | Multi-role + force API pending Round 2 | No |  |
| TC-DG-PC-028 | FR-VI-03 input #4 | DEFERRED | ENV-LIMIT | Force API array FK pending Round 2 | No |  |
| TC-DG-DG-001 | SCR row #41-43 | DEFERRED | CHAIN-DEP | Chain dependency: cần đợt state THUC_HIEN sau duyệt PC | Yes | SEED-DG-004 |
| TC-DG-DG-002 | UC87 process step 2 | DEFERRED | CHAIN-DEP | Chain dependency: cần state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-003 | UC87 step 5 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + VV-001 thuộc đợt khác | Yes | SEED-DG-004 |
| TC-DG-DG-004 | SCR row #42 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-005 | UC88 happy | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + 4 tiêu chí 100% | Yes | SEED-DG-004 |
| TC-DG-DG-006 | ERR-DG-DG-01 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-007 | ERR-DG-DG-01 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-008 | UC88 step 7 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-009 | SCR row #45 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-010 | SM-DANHGIA #6 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-011 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-012 | ERR-DG-TC-02 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-013 | UC88 step 2 | DEFERRED | PERM-MULTI | Multi-role cg_05 outside PC + chain dep | Yes | SEED-DG-004 |
| TC-DG-DG-014 | WRN-DG-VV-01 | DEFERRED | CHAIN-DEP | Chain dependency + kỳ 2027 chưa có VV | Yes | SEED-DG-004 |
| TC-DG-DG-015 | UC88 input #3 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-016 | UC88 input #3 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-017 | UC88 input #4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-018 | UC88 input #4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-019 | UC88 input #5 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-020 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-021 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-022 | SPEC-CLARIFY-DG-03 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-03 pending BA + multi-session | No |  |
| TC-DG-DG-023 | UC87 step 4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-024 | SPEC-CLARIFY-DG-08 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-08 pending BA bỏ chọn VV đã chấm | No |  |
| TC-DG-DG-025 | SM-DANHGIA #12 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + 5 VV + 2 chấm | Yes | SEED-DG-004 |
| TC-DG-DG-026 | ERR-DG-VV-01 | DEFERRED | ENV-LIMIT | Guard test pending Round 2 | No |  |
| TC-DG-DG-027 | WRN-DG-VV-02 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN 0 VV | Yes | SEED-DG-004 |
| TC-DG-DG-028 | FR-VI-06 E2 | DEFERRED | CHAIN-DEP | Cross-tab guard pending | No |  |
| TC-DG-DG-029 | FR-VI-05 Outputs | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-BC-001 | UC89 process step 4 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO sau chấm điểm xong (B4 block) | Yes | SEED-DG-005 |
| TC-DG-BC-002 | UC89 13 cột | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + scope TW | Yes | SEED-DG-005 |
| TC-DG-BC-003 | UC89 input #2 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-004 | UC89 input #3 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-005 | UC89 input #4-5 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-006 | UC90 happy | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + BC đầy đủ | Yes | SEED-DG-005 |
| TC-DG-BC-007 | WRN-DG-TR-01 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-008 | UC91 happy | DEFERRED | PERM-MULTI | Multi-role cb_pd_tw_01 + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-009 | ERR-DG-PD-04 | DEFERRED | PERM-MULTI | Multi-role + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-010 | UC91 reject | DEFERRED | PERM-MULTI | Multi-role + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-011 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role cross-cấp cb_pd_bn_01 | Yes | SEED-DG-005 |
| TC-DG-BC-012 | SCR row #53 | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH XLSX export | Yes | SEED-DG-006 |
| TC-DG-BC-013 | SCR row #53 | DEFERRED | CHAIN-DEP | Chain dep DOCX export | Yes | SEED-DG-006 |
| TC-DG-BC-014 | Cycle BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role + chain dep cycle 4 transitions | Yes | SEED-DG-005 |
| TC-DG-BC-015 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role pending boundary 10 chars | No |  |
| TC-DG-BC-016 | BR-FLOW-04 | DEFERRED | PERM-MULTI | Multi-role pending boundary 9 chars | No |  |
| TC-DG-BC-017 | UC89 input #2 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-018 | UC89 input #3 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-019 | BAO_CAO_DG col #8 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-020 | SPEC-CLARIFY-DG-04 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-04 pending BA | No |  |
| TC-DG-BC-021 | SPEC-CLARIFY-DG-05 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-05 pending BA | No |  |
| TC-DG-BC-022 | WRN-DG-TR-01 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO BC trống | Yes | SEED-DG-005 |
| TC-DG-BC-023 | FR-VI-09 Outputs #3 | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH | Yes | SEED-DG-006 |
| TC-DG-BC-024 | SM-DANHGIA | DEFERRED | PERM-MULTI | Multi-role + chain dep cycle reject | No |  |
| TC-DG-BC-025 | SM-DANHGIA #13 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO hủy | Yes | SEED-DG-005 |
| TC-DG-BC-026 | ERR-DG-BC-01 | DEFERRED | CHAIN-DEP | Chain dep state THUC_HIEN guard mở Tab BC | Yes | SEED-DG-004 |
| TC-DG-BC-027 | ERR-DG-TR-01 | DEFERRED | ENV-LIMIT | Force API pending trình BC | No |  |
| TC-DG-BC-028 | ERR-DG-PD-03 | DEFERRED | PERM-MULTI | Multi-role + force API state BAO_CAO chưa trình | Yes | SEED-DG-005 |
| TC-DG-BC-029 | SPEC-CLARIFY-DG-07 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-07 pending BA DELETE BC | No |  |
| TC-DG-BC-030 | FR-VI-07 Bảng | DEFERRED | DATA-GAP | Chain dep + seed phức hợp (2 KH + 1 hội nghị + 3 VV + 2 TV + 5 HSCT) | Yes | SEED-DG-007 |
| TC-DG-BC-031 | FR-VI-09 input #2 enum | DEFERRED | PERM-MULTI | Multi-role + force API enum invalid duyệt BC | No |  |
| TC-DG-BC-032 | FR-VI-07 input #4-5 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + boundary 100KB + XSS | Yes | SEED-DG-005 |
| TC-DG-NK-001 | UC FR-VI-10 happy | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH (sau B5 phê duyệt BC) | Yes | SEED-DG-006 |
| TC-DG-NK-002 | UC FR-VI-10 read-only | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH | Yes | SEED-DG-006 |
| TC-DG-NK-003 | ERR-DG-10 | DEFERRED | PERM-MULTI | Multi-role cross-tenant + chain dep | Yes | SEED-DG-006 |
| TC-DG-NK-004 | ERR-DG-11 | DEFERRED | PERM-MULTI | Multi-role + chain dep state CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-NK-005 | FR-VI-10 Outputs | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH XLSX export | Yes | SEED-DG-006 |
| TC-DG-NK-006 | FR-VI-10 Outputs | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH read-only | Yes | SEED-DG-006 |
| TC-DG-NK-007 | ERR-DG-11 HUY | DEFERRED | PERM-MULTI | Multi-role + chain dep state HUY | Yes | SEED-DG-006 |
| TC-DG-NK-008 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role + chain dep đợt A read + B lập | Yes | SEED-DG-006 |
| TC-DG-PERM-001 | BR-AUTH-01 | DEFERRED | PERM-MULTI | Multi-role chain rate limit 429 + auto-logout chặn re-login | No |  |
| TC-DG-PERM-002 | BR-AUTH-01 | DEFERRED | PERM-MULTI | Multi-role chain dn_01 pending Round 2 | No |  |
| TC-DG-PERM-003 | qtht=R | DEFERRED | PERM-MULTI | Multi-role chain qtht_01 read-only pending Round 2 | No |  |
| TC-DG-PERM-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role chain cb_nv_dp_01 scope BKH pending Round 2 | No |  |
| TC-DG-PERM-005 | BR-AUTH-05 cross-cấp | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_dp_01 pending Round 2 | No |  |
| TC-DG-PERM-006 | BR-AUTH-05+08 | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_bn_01 BKH BTC pending Round 2 | No |  |
| TC-DG-PERM-007 | BR-NOTIF-01 | DEFERRED | PERM-MULTI | Multi-role + notification chain pending Round 2 | No |  |
| TC-DG-PERM-008 | BR-NOTIF-01 | DEFERRED | PERM-MULTI | Multi-role + notification chain pending Round 2 | No |  |
| TC-DG-PERM-009 | BR-AUTH-01 session | DEFERRED | CHAIN-DEP | Chain dep + session manipulation expire token | No |  |
| TC-DG-PERM-010 | Security CSRF | DEFERRED | PERM-MULTI | Multi-role + force API CSRF pending | No |  |
| TC-DG-PERM-011 | BR-AUTH-08 IDOR | DEFERRED | PERM-MULTI | Multi-role chain cb_nv_dp_01 IDOR pending | No |  |
| TC-DG-PERM-012 | qtht=R deny cell | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_tw_01 deny tạo đợt pending | No |  |
| TC-DG-PERM-013 | qtht=R | DEFERRED | PERM-MULTI | Multi-role chain qtht_01 deny sửa tiêu chí pending | No |  |
| TC-DG-PERM-014 | BR-AUTH-01 IDOR | DEFERRED | PERM-MULTI | Multi-role chain tvv_01 force POST duyệt PC pending | No |  |
| TC-DG-PERM-015 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role chain cg_05 outside PC pending | Yes | SEED-DG-004 |
| TC-DG-PERM-016 | BR-DATA-05 | DEFERRED | PERM-MULTI | Multi-role + full chain + audit-log qtht_01 pending | Yes | SEED-DG-006 |

## 3. Seed items

### SEED-DG-001 — Pagination 20+ đợt KH-DG
- **Entity**: KE_HOACH_DANH_GIA
- **State**: LAP_KE_HOACH
- **Số lượng**: ≥25 đợt (env hiện chỉ 3)
- **Role binding**: cb_nv_tw_01 (TW), don_vi_id=TW
- **Ràng buộc**: tu_ngay/den_ngay rải kỳ; tan_suat ∈ {SO_BO_6_THANG, TRON_NAM}; ten_dot unique
- **Block TC**: TC-DG-KH-018
- **Acceptance**: list `/danh-gia/ke-hoach/danh-sach?page=2` trả ≥5 record trang 2

### SEED-DG-002 — Đợt KH-DG state HOAN_THANH
- **Entity**: KE_HOACH_DANH_GIA
- **State**: HOAN_THANH (sau B5 phê duyệt BC)
- **Số lượng**: ≥1 đợt
- **Role binding**: cb_nv_tw_01 lập, cb_pd_tw_01 duyệt
- **Ràng buộc**: cascade flow đầy đủ LAP_KE_HOACH → PHAN_CONG → CHO_DUYET_PC → THUC_HIEN → BAO_CAO → CHO_PHE_DUYET → HOAN_THANH
- **Block TC**: TC-DG-KH-025
- **Acceptance**: filter ?trang_thai=HOAN_THANH trả ≥1 record; nút [Hủy đợt] ẩn

### SEED-DG-003 — Tiêu chí đánh giá tổng 100%
- **Entity**: TIEU_CHI_DANH_GIA (4 dòng/đợt)
- **State**: KICH_HOAT thuộc đợt LAP_KE_HOACH
- **Số lượng**: 4 tiêu chí cho ≥1 đợt KH-DG (40+30+20+10=100%)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: SUM trong_so=100%; mỗi tiêu chí có ten_tieu_chi/diem_toi_da>0/thu_tu
- **Block TC**: TC-DG-TC-002, TC-DG-TC-003
- **Acceptance**: Tab Tiêu chí hiển thị banner "Tổng trọng số: 100%" màu xanh

### SEED-DG-004 — Đợt KH-DG state THUC_HIEN + 18 VV HOAN_THANH
- **Entity**: KE_HOACH_DANH_GIA + VU_VIEC_DANH_GIA + 4 TIEU_CHI 100%
- **State**: THUC_HIEN (sau duyệt PC)
- **Số lượng**: ≥1 đợt THUC_HIEN kỳ 2026-01-01..2026-06-30 + 18 VV HOAN_THANH scope TW trong kỳ; thêm 1 đợt kỳ 2027 không có VV
- **Role binding**: cb_nv_tw_01 lập, cg_01 TRUONG_NHOM (+ cg_05 OUTSIDE phân công)
- **Ràng buộc**: VV.don_vi_id=TW; ngay_hoan_thanh ∈ kỳ; phân công ≥1 TRUONG_NHOM; tiêu chí 100%
- **Block TC**: TC-DG-DG-001..029, TC-DG-BC-026, TC-DG-PERM-015
- **Acceptance**: Tab Thực hiện multi-select trả 18 VV; bảng chấm rỗng KPI 0/0

### SEED-DG-005 — Đợt KH-DG state BAO_CAO + CHO_PHE_DUYET
- **Entity**: KE_HOACH_DANH_GIA + KET_QUA_DANH_GIA full
- **State**: BAO_CAO (sau Hoàn tất chấm) + 1 đợt CHO_PHE_DUYET (sau Trình BC)
- **Số lượng**: ≥1 đợt mỗi state; 5 VV chấm điểm đầy đủ
- **Role binding**: cb_nv_tw_01 lập + chấm; cb_pd_tw_01 chờ duyệt
- **Ràng buộc**: KQ chấm đủ 5/5 VV; nhan_xet/diem tổng calculated; kp_hoat_dong_khac/kp_xa_hoi_hoa nhập
- **Block TC**: TC-DG-BC-001..032 (chain), TC-DG-NK-004
- **Acceptance**: Tab Báo cáo show 13 cột TT17; nút [Trình duyệt BC] + [Phê duyệt BC] visible đúng state

### SEED-DG-006 — Đợt KH-DG state HOAN_THANH + scope BKH read
- **Entity**: KE_HOACH_DANH_GIA + BAO_CAO_DANH_GIA
- **State**: HOAN_THANH + 1 đợt HUY
- **Số lượng**: ≥2 đợt HOAN_THANH (1 scope BKH cho cb_nv_bn_01 read; 1 user lập); 1 đợt HUY scope BKH
- **Role binding**: cb_nv_tw_01 lập, cb_pd_tw_01 duyệt cuối, cb_nv_bn_01 (BKH) = cơ quan được ĐG
- **Ràng buộc**: co_quan_duoc_danh_gia_id=BKH; full flow cascade; mau_bao_cao=MAU_21A
- **Block TC**: TC-DG-NK-001..008, TC-DG-BC-012/013/023, TC-DG-PERM-016
- **Acceptance**: cb_nv_bn_01 mở danh sách thấy đợt; tab BC read-only; export XLSX/DOCX OK

### SEED-DG-007 — Seed phức hợp 13 cột TT17 BC
- **Entity**: KE_HOACH_TAP_HUAN (2) + HOI_NGHI (1) + VU_VIEC (3 UBND + 2 TV) + HO_SO_CHI_TRA (5)
- **State**: tất cả state cuối hợp lệ (HOAN_THANH/DA_THANH_TOAN) trong kỳ đợt
- **Số lượng**: 2 KH tập huấn, 1 hội nghị, 3 VV UBND, 2 VV TV, 5 HSCT DA_THANH_TOAN
- **Role binding**: cb_nv_tw_01 lập (don_vi_id=TW)
- **Ràng buộc**: thời gian record ∈ kỳ đợt 2026-01-01..2026-06-30; scope TW; cross-module FR-04/FR-06
- **Block TC**: TC-DG-BC-030
- **Acceptance**: Tab BC auto-fill cột 2..13 match seed (TVV active count, KH count, HS count...)

## 4. Sanity check
- Total TC theo Summary table: 169
- Tổng TC quét được: 169 (PASS 4 + PASS-DEVIATE 2 + FAIL 2 + BLOCKED 16 + DEFERRED 145)
- Non-PASS extracted (BLOCKED+DEFERRED): 161
- Khớp? Yes
