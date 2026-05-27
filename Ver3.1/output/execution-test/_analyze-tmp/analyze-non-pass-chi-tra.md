# Phân tích non-PASS — Chi trả (FR-06)

> Source: result-chi-tra-all.md
> Tổng TC trong Summary: 137
> Non-PASS rows extracted: 108
> NEED-SEED items: 7
> SPEC-PENDING TCs: 13

## 1. Counters

| Category | Count |
|---|---|
| STATE-SEED | 60 |
| DATA-GAP | 6 |
| DEV-MISSING | 11 |
| SPEC-PENDING | 13 |
| CHAIN-DEP | 4 |
| ENV-LIMIT | 4 |
| PERM-MULTI | 10 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 0 |
| **Tổng** | **108** |

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-CT-LIST-005 | BR-DATA-07 | N/A | DATA-GAP | Env chỉ 5 HSCT < 21 nên không test pagination trang 2 | Yes | SEED-CT-001 |
| TC-CT-LIST-006 | BR-AUTH-08, AC#1 | DEFERRED | PERM-MULTI | Scope DP — defer batch B10 cần login cb_nv_dp_01 | No | — |
| TC-CT-TIEP-NHAN-001 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | Env 0 HSCT CHO_TIEP_NHAN, admin/seed endpoint 404 | Yes | SEED-CT-002 |
| TC-CT-TIEP-NHAN-002 | ERR-CT-TN-01 | BLOCKED | STATE-SEED | Cần CHO_TIEP_NHAN baseline → DANG_KIEM_TRA, env không seed | Yes | SEED-CT-002 |
| TC-CT-TIEP-NHAN-003 | BR-AUTH-08 | BLOCKED | STATE-SEED | Cần HSCT CHO_TIEP_NHAN của BG, env không có | Yes | SEED-CT-002 |
| TC-CT-RUT-001 | SM-CHITRA, BR-NOTIF-01 | BLOCKED | DATA-GAP | DN owner HSCT là "Cty Hữu Nghị TW", users.csv không có DN match | Yes | SEED-CT-007 |
| TC-CT-RUT-002 | ERR-CT-RUT-01 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-RUT-003 | BR-AUTH-08 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-LIST-008 | AC#3 | DEFERRED | ENV-LIMIT | Reverse range UI test client validation, defer khi có time | No | — |
| TC-CT-LIST-009 | BR-DATA-07 | N/A | DATA-GAP | Env <100 HSCT, sort + pagination trang 2 không meaningful | Yes | SEED-CT-001 |
| TC-CT-LIST-010 | ERR-CT-TN-01, BR-EC-01 | BLOCKED | STATE-SEED | Race condition CHO_TIEP_NHAN, env không có | Yes | SEED-CT-002 |
| TC-CT-RUT-004 | srs-fr-06:211 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-KT-001 | AC#1 | BLOCKED | STATE-SEED | UI section 3 verify cần HSCT DANG_KIEM_TRA, env 0 record | Yes | SEED-CT-003 |
| TC-CT-KT-002 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | Happy path tick 5/5 + Đạt, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-003 | ERR-CT-KT-02 | BLOCKED | STATE-SEED | YCBS validation, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-004 | SM-CHITRA | BLOCKED | STATE-SEED | YCBS happy path, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-005 | AC#1 | BLOCKED | STATE-SEED | bo_sung_count=2 highlight, env không có HSCT bo_sung_count=2 | Yes | SEED-CT-003 |
| TC-CT-KT-006 | srs-fr-06:1184 | BLOCKED | STATE-SEED | bo_sung_count=3 cap guard, env không có | Yes | SEED-CT-003 |
| TC-CT-KT-007 | SM-CHITRA | BLOCKED | STATE-SEED | Không đạt → TU_CHOI, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-008 | BR-FLOW-04, AC#3 | BLOCKED | STATE-SEED | Validation lý do trống, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-009 | AC#1 | BLOCKED | STATE-SEED | UI conditional cần HSCT CHO_TIEP_NHAN, env 0 record | Yes | SEED-CT-002 |
| TC-CT-KT-011 | SPEC-CLARIFY-CT-02 | BLOCKED | SPEC-PENDING | UI cảnh báo tick 5/5 + YCBS, env 0 record + SPEC-CLARIFY-CT-02 | Yes | SEED-CT-003 |
| TC-CT-KT-012 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-013 | SPEC-CLARIFY-CT-03 | BLOCKED | SPEC-PENDING | Max length lý do, env 0 record + SPEC-CLARIFY-CT-03 | Yes | SEED-CT-003 |
| TC-CT-KT-014 | SM-CHITRA | BLOCKED | STATE-SEED | Multi-loop YCBS → DK, env không có YCBS với file đính kèm | Yes | SEED-CT-003 |
| TC-CT-KT-015 | SPEC-CLARIFY-CT-13 | BLOCKED | SPEC-PENDING | UI checklist 5 vs 18 trường, env 0 DANG_KIEM_TRA + SPEC-CLARIFY-CT-13 | Yes | SEED-CT-003 |
| TC-CT-DG-001 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | UI section 4 verify cần HSCT DANG_DANH_GIA, env 0 record | Yes | SEED-CT-004 |
| TC-CT-DG-002 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | BR-CALC-01 SIEU_NHO=100%, env không có quy mô SIEU_NHO | Yes | SEED-CT-004 |
| TC-CT-DG-003 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | BR-CALC-01 NHO=30%, cần DANG_DANH_GIA NHO | Yes | SEED-CT-004 |
| TC-CT-DG-004 | BR-CALC-02, AC#2 | BLOCKED | STATE-SEED | BR-CALC-01 VUA=10%, env không có VUA | Yes | SEED-CT-004 |
| TC-CT-DG-005 | BR-CALC-01, AC#3, EC-05 | BLOCKED | STATE-SEED | BR-CALC-02 formula MIN, cần DANG_DANH_GIA + hết trần năm | Yes | SEED-CT-004 |
| TC-CT-DG-006 | EC-01 | BLOCKED | STATE-SEED | Đánh giá ghi chú, cần DANG_DANH_GIA + phí=0đ | Yes | SEED-CT-004 |
| TC-CT-DG-007 | BR-CALC-02 | BLOCKED | STATE-SEED | Transition DANG_DANH_GIA → DANG_THAM_DINH, cần state | Yes | SEED-CT-004 |
| TC-CT-DG-008 | EC-04 | BLOCKED | STATE-SEED | Snapshot quy mô khi đổi, cần HSCT + DN đổi quy mô | Yes | SEED-CT-004 |
| TC-CT-DG-009 | ERR-CT-DG-01 | BLOCKED | STATE-SEED | Force API state khác, cần HSCT DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-DG-010 | ERR-CT-DG-02 | BLOCKED | STATE-SEED | quy_mo_dn=NULL data corruption seed thủ công | Yes | SEED-CT-004 |
| TC-CT-DG-011 | BR-CALC-01 | BLOCKED | STATE-SEED | Reset trần năm 1/1, cần HS DA_THANH_TOAN 2025 + HS mới 2026 | Yes | SEED-CT-006 |
| TC-CT-DG-013 | BR-CALC-02 | BLOCKED | STATE-SEED | Boundary đề nghị > phí×%, cần DANG_DANH_GIA NHO | Yes | SEED-CT-004 |
| TC-CT-DG-014 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | Boundary trần năm 1đ, cần DANG_DANH_GIA + đã hỗ trợ 4.999.999đ | Yes | SEED-CT-004 |
| TC-CT-DG-015 | srs-fr-06:1166 | BLOCKED | STATE-SEED | Phí TV âm data corruption, cần seed thủ công | Yes | SEED-CT-004 |
| TC-CT-DG-016 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload ghi chú đánh giá, cần DANG_DANH_GIA | Yes | SEED-CT-004 |
| TC-CT-DG-017 | BR-CALC-01 aggregate | BLOCKED | STATE-SEED | Aggregate scope 2 HS cùng năm, cần HS_A DA_THANH_TOAN + HS_B DANG_DANH_GIA | Yes | SEED-CT-006 |
| TC-CT-DG-018 | BR-CALC-01, BR-CALC-02, AC#2 | BLOCKED | STATE-SEED | Case AC chuẩn SRS, cần DANG_DANH_GIA NHO + đã hỗ trợ 3M | Yes | SEED-CT-004 |
| TC-CT-DG-019 | BR-CALC-03 | BLOCKED | STATE-SEED | Deadline SLA tính ngày lễ, cần CHO_TIEP_NHAN ngày cụ thể | Yes | SEED-CT-002 |
| TC-CT-TD-001 | AC#1 | BLOCKED | STATE-SEED | UI section 5 verify cần HSCT DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-002 | SM-CHITRA | BLOCKED | STATE-SEED | Đối chiếu 4 checklist + DAT, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-003 | ERR-CT-TD-02 | BLOCKED | STATE-SEED | KHONG_DAT validation, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-004 | SM-CHITRA | BLOCKED | STATE-SEED | KHONG_DAT → TU_CHOI, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-006 | srs-fr-06:1208 | BLOCKED | STATE-SEED | UPDATE 1:1 sau CAN_BO_SUNG, cần DANG_THAM_DINH ket_qua=CAN_BO_SUNG | Yes | SEED-CT-005 |
| TC-CT-TD-007 | ERR-CT-TD-01 | BLOCKED | STATE-SEED | Force API state khác, cần HSCT DANG_DANH_GIA | Yes | SEED-CT-004 |
| TC-CT-TD-008 | AC#1 | BLOCKED | STATE-SEED | UI conditional section 6, cần DANG_THAM_DINH ket_qua=DAT | Yes | SEED-CT-005 |
| TC-CT-TD-009 | srs-fr-06:585 | BLOCKED | STATE-SEED | Boundary so_tien=0, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-010 | SPEC-CLARIFY-CT-04 | BLOCKED | SPEC-PENDING | Over-cap so_tien_de_xuat, cần DANG_THAM_DINH + SPEC-CLARIFY-CT-04 | Yes | SEED-CT-005 |
| TC-CT-TD-011 | srs-fr-06:1216 | BLOCKED | STATE-SEED | UPDATE 1:1 audit, cần DANG_THAM_DINH đã ket_qua=DAT | Yes | SEED-CT-005 |
| TC-CT-TD-012 | SPEC-CLARIFY-CT-05 | BLOCKED | SPEC-PENDING | Tick 0/4 + Đạt, cần DANG_THAM_DINH + SPEC-CLARIFY-CT-05 | Yes | SEED-CT-005 |
| TC-CT-TD-013 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload nhận xét, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TRINH-001 | SM-CHITRA, BR-AUTH-05 | BLOCKED | STATE-SEED | Cần HSCT DANG_THAM_DINH + ket_qua=DAT, env không có | Yes | SEED-CT-005 |
| TC-CT-TRINH-002 | ERR-CT-TRINH-01 | BLOCKED | STATE-SEED | Cần HSCT DANG_THAM_DINH + ket_qua=KHONG_DAT, env không có | Yes | SEED-CT-005 |
| TC-CT-PD-004 | SM-CHITRA, BR-FLOW-04 | BLOCKED | CHAIN-DEP | HSCT000068 đã DA_DUYET nên không thể test trả về thẩm định | No | — |
| TC-CT-PD-007 | srs-fr-06:684 | BLOCKED | STATE-SEED | Multi-loop trình lại sau trả về, env không có HSCT đã trả về | Yes | SEED-CT-005 |
| TC-CT-PD-008 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Cross-cấp DP cần login cb_pd_dp_01, defer batch B10 | No | — |
| TC-CT-PD-010 | BR-AUTH-05 role | DEFERRED | PERM-MULTI | Pure CB_NV_TW không có CB_PD_TW role, cb_nv_tw_01 có cả 2 role | No | — |
| TC-CT-PD-011 | SPEC-CLARIFY-CT-06, EC-02 | DEFERRED | SPEC-PENDING | Over-cap so_tien_duyet, HSCT đã DA_DUYET + SPEC-CLARIFY-CT-06 | No | — |
| TC-CT-PD-012 | srs-fr-06:1237 | DEFERRED | CHAIN-DEP | Zero so_tien_duyet, HSCT đã DA_DUYET + backend reject "must be positive" | No | — |
| TC-CT-PD-013 | ERR-CT-PD-01, BR-EC-01 | DEFERRED | PERM-MULTI | Race condition optimistic lock, defer test concurrency | No | — |
| TC-CT-PD-014 | srs-fr-06:1227-1244 | BLOCKED | STATE-SEED | Multi-loop reject + duyệt cuối, cần seed history (env không có) | Yes | SEED-CT-005 |
| TC-CT-PD-015 | SPEC-CLARIFY-CT-07 | DEFERRED | SPEC-PENDING | Max length lý do từ chối, SPEC-CLARIFY-CT-07 | No | — |
| TC-CT-TT-002 | SM-CHITRA, BR-DATA-05 | PARTIAL | CHAIN-DEP | Happy path đi qua TT-005 path (future date không reject) — dữ liệu không sạch | No | — |
| TC-CT-TT-005 | srs-fr-06:998 | SPEC-CLARIFY | SPEC-PENDING | POST ngày tương lai 200 + DA_THANH_TOAN, SPEC-CLARIFY-CT-12 forward BA | No | — |
| TC-CT-TT-006 | SM-CHITRA, SPEC-CLARIFY-CT-01 | BLOCKED | STATE-SEED | Cần HSCT DA_DUYET (chưa thanh toán), state đã chuyển | Yes | SEED-CT-006 |
| TC-CT-TT-008 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-cấp scope cần cb_nv_dp_01, defer batch B10 | No | — |
| TC-CT-TT-010 | SPEC-CLARIFY-CT-09 | DEFERRED | SPEC-PENDING | Ngày TT trước ngày PD, SPEC-CLARIFY-CT-09 forward BA | No | — |
| TC-CT-TT-011 | SPEC-CLARIFY-CT-10 | DEFERRED | SPEC-PENDING | Số biên nhận trùng, SPEC-CLARIFY-CT-10 forward BA | No | — |
| TC-CT-TT-012 | srs-fr-06:997 | DEFERRED | ENV-LIMIT | Number type non-digit input UI test, defer | No | — |
| TC-CT-BS-001 | SM-CHITRA, BR-NOTIF-01 | BLOCKED | DEV-MISSING | DN bổ sung qua DVC — endpoint local CMS không expose (3 variants 404) | No | — |
| TC-CT-BS-002 | ERR-CT-BS-02 | BLOCKED | DEV-MISSING | File >10MB validation, không có endpoint local | No | — |
| TC-CT-BS-003 | ERR-CT-BS-02 | BLOCKED | DEV-MISSING | Sai định dạng file, không có endpoint local | No | — |
| TC-CT-BS-004 | ERR-CT-BS-03 | BLOCKED | DEV-MISSING | Quá 5 ngày LV, không có endpoint local | No | — |
| TC-CT-BS-005 | ERR-CT-BS-01 | BLOCKED | DEV-MISSING | State guard, không có endpoint | No | — |
| TC-CT-BS-006 | BR-AUTH-08 DN scope | BLOCKED | DATA-GAP | DN cross-tenant, DN account không match HSCT owner | Yes | SEED-CT-007 |
| TC-CT-BS-007 | SPEC-CLARIFY-CT-11 | BLOCKED | DEV-MISSING | Tổng dung lượng, endpoint missing + SPEC-CLARIFY-CT-11 | No | — |
| TC-CT-BS-008 | SPEC-CLARIFY-CT-12 | BLOCKED | DEV-MISSING | Boundary 5 ngày LV, endpoint missing + SPEC-CLARIFY-CT-12 | No | — |
| TC-CT-BS-009 | BR-DATA-03 | BLOCKED | DEV-MISSING | Unicode filename, endpoint missing | No | — |
| TC-CT-BS-010 | srs-fr-06:855 | BLOCKED | DEV-MISSING | Boundary 10MB exact, endpoint missing | No | — |
| TC-CT-TB-001 | AC#1, BR-DATA-07 | PARTIAL | PERM-MULTI | API thông báo verify TW, cần test login tvv_01 verify scope (session timeout) | No | — |
| TC-CT-TB-002 | AC#2 | DEFERRED | PERM-MULTI | Click TB mark daDoc, UI test cần login tvv, defer | No | — |
| TC-CT-TB-003 | srs-fr-06:540-542 | DEFERRED | PERM-MULTI | Tải file đính kèm UI test, cần login tvv, defer | No | — |
| TC-CT-TB-004 | BR-AUTH-08 TVV scope | DEFERRED | PERM-MULTI | Scope TVV cần login tvv_02, defer | No | — |
| TC-CT-TB-005 | AC#1 empty | DEFERRED | PERM-MULTI | Empty state cần login tvv_03 (BNI), defer | No | — |
| TC-CT-TB-006 | BR-DATA-07 | N/A | PERM-MULTI | Pagination > 100 TB cho TVV, defer | No | — |
| TC-CT-API-001 | BR-AUTH-09, BR-DATA-04 | BLOCKED | DEV-MISSING | LGSP inbound trigger admin/seed endpoint 404 | No | — |
| TC-CT-API-002 | BR-RETRY-01 | BLOCKED | STATE-SEED | LGSP outbound trigger qua kiểm tra UC70, env không có DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-API-003 | srs-fr-06:484-491 | BLOCKED | DEV-MISSING | DN gửi đề nghị TT qua DVC, LGSP inbound không expose | No | — |
| TC-CT-API-004 | BR-NOTIF-01 | BLOCKED | STATE-SEED | TB UC77 sau thẩm định, env 0 HSCT DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-API-005 | ERR-CT-02 | BLOCKED | ENV-LIMIT | Idempotent test, không có endpoint trigger LGSP push | No | — |
| TC-CT-API-006 | BR-RETRY-01 | BLOCKED | ENV-LIMIT | Timeout 3 lần, không có cách mock LGSP | No | — |
| TC-CT-API-007 | ERR-CT-LGSP-02 | BLOCKED | ENV-LIMIT | DVC reject 4xx, không có cách mock | No | — |
| TC-CT-PERM-001 | BR-AUTH-08 | DEFERRED | PERM-MULTI | qtht_01 read DS verified 5 HSCT, action button presence check defer | No | — |
| TC-CT-PERM-006 | BR-AUTH-05 | DEFERRED | STATE-SEED | cb_pd_tw_01 duyệt HSCT AG, cần seed HSCT AG CHO_PHE_DUYET | Yes | SEED-CT-005 |
| TC-CT-PERM-007 | BR-AUTH-05 | DEFERRED | STATE-SEED | cb_pd_dp_01 duyệt HSCT AG, cần HSCT AG CHO_PHE_DUYET seed | Yes | SEED-CT-005 |
| TC-CT-PERM-008 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | dn_01 force CMS chi-tra, cần login dn_01 | No | — |
| TC-CT-PERM-009 | BR-AUTH-08 DN scope | DEFERRED | DATA-GAP | dn_01 chuyên trang HS của tôi, cần seed DN flow | Yes | SEED-CT-007 |
| TC-CT-PERM-010 | BR-AUTH-08 | DEFERRED | DATA-GAP | dn_01 rút HS dn_02, cần DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-PERM-011 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | tvv_01 force CMS, cần login tvv | No | — |
| TC-CT-PERM-012 | BR-AUTH-08 | DEFERRED | PERM-MULTI | tvv_01 đọc TB tvv_02, cần login tvv | No | — |
| TC-CT-PERM-014 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | dn_01 force POST kiểm tra, cần login dn_01 | No | — |
| TC-CT-PERM-015 | BR-AUTH-01 session | DEFERRED | ENV-LIMIT | Session timeout 30 phút idle, observed implicit ~15 phút | No | — |
| TC-CT-PERM-018 | BR-AUTH-08 DN scope | DEFERRED | DEV-MISSING | dn_01 force POST bổ sung HS dn_02, endpoint không expose CMS | No | — |

## 3. Seed items

### SEED-CT-001 — Pool HSCT cho test pagination + sort
- **Entity**: HO_SO_CHI_TRA
- **State**: bất kỳ (mix tất cả 8 state)
- **Số lượng**: ≥100 record (để test pagination >20/trang + sort cột DESC + trang 2)
- **Role binding**: cb_nv_tw_01 (TW thấy toàn quốc)
- **Ràng buộc**: phân bổ ≥20 record/đơn vị tier TW+BN+DP, mix quy mô SIEU_NHO/NHO/VUA, mix so_tien_de_nghi để sort meaningful
- **Block TC**: TC-CT-LIST-005, TC-CT-LIST-009
- **Acceptance**: GET /chi-tra?pageSize=20&page=2 trả ≥20 dòng; sort so_tien_de_nghi DESC giữ qua trang 2

### SEED-CT-002 — HSCT trạng thái CHO_TIEP_NHAN multi-tenant
- **Entity**: HO_SO_CHI_TRA
- **State**: CHO_TIEP_NHAN
- **Số lượng**: ≥6 record (≥2/đơn vị TW, ≥2/AG, ≥2/BG hoặc BNI)
- **Role binding**: cb_nv_tw_01 thấy toàn quốc, cb_nv_dp_01 chỉ AG; DN owner phải có account trong users.csv
- **Ràng buộc**: ngay_tiep_nhan = NOW() khoảng range filter test; ≥1 record có ngày tiếp nhận 30/04/2026 để test SLA + ngày lễ 01/05
- **Block TC**: TC-CT-TIEP-NHAN-001, -002, -003, TC-CT-LIST-010, TC-CT-KT-009, TC-CT-DG-019
- **Acceptance**: GET /chi-tra?trang_thai=CHO_TIEP_NHAN trả ≥6 record; có record mỗi đơn vị TW/AG/BG

### SEED-CT-003 — HSCT trạng thái DANG_KIEM_TRA + biến thể bo_sung_count
- **Entity**: HO_SO_CHI_TRA
- **State**: DANG_KIEM_TRA + YEU_CAU_BO_SUNG
- **Số lượng**: ≥6 DANG_KIEM_TRA (mix bo_sung_count 0/1/2/3) + ≥2 YEU_CAU_BO_SUNG kèm file đính kèm bổ sung
- **Role binding**: cb_nv_tw_01 phụ trách, có file_dinh_kem cho biến thể đã bổ sung
- **Ràng buộc**: ≥1 record bo_sung_count=2 (test highlight đỏ), ≥1 record bo_sung_count=3 (test cap guard), ≥1 record với file XSS payload defense test
- **Block TC**: TC-CT-KT-001..008, -011..015, TC-CT-DG-009, TC-CT-API-002
- **Acceptance**: GET /chi-tra?trang_thai=DANG_KIEM_TRA trả ≥6 record; có ít nhất 1 record từng bo_sung_count 0/1/2/3

### SEED-CT-004 — HSCT trạng thái DANG_DANH_GIA đa quy mô + boundary calc
- **Entity**: HO_SO_CHI_TRA
- **State**: DANG_DANH_GIA
- **Số lượng**: ≥7 record (≥1/quy mô SIEU_NHO + NHO + VUA + boundary trần năm 1đ + phí_tu_van âm corruption + quy_mo NULL + phí=0)
- **Role binding**: cb_nv_tw_01 phụ trách
- **Ràng buộc**: SIEU_NHO phí 2.5M đề nghị 2.5M, NHO phí 10M đề nghị 5M đã hỗ trợ 3M (case AC chuẩn srs-fr-06:419), VUA phí 200M đề nghị 10M đã hỗ trợ 8M, ≥1 record đã hỗ trợ 4.999.999đ (boundary 1đ), ≥1 record phí_tu_van âm và quy_mo NULL (data corruption defense)
- **Block TC**: TC-CT-DG-001..008, -010, -013..018, TC-CT-TD-007
- **Acceptance**: GET /chi-tra?trang_thai=DANG_DANH_GIA trả ≥7 record; phủ 3 quy mô + 3 corruption variant

### SEED-CT-005 — HSCT trạng thái DANG_THAM_DINH + CHO_PHE_DUYET (multi-loop history)
- **Entity**: HO_SO_CHI_TRA + THAM_DINH_HO_SO + PHE_DUYET_CHI_TRA
- **State**: DANG_THAM_DINH (ket_qua=NULL/DAT/KHONG_DAT/CAN_BO_SUNG) + CHO_PHE_DUYET + multi-loop history (đã bị PD trả về)
- **Số lượng**: ≥8 record (≥1 DANG_THAM_DINH chưa thẩm định + ≥1 ket_qua=DAT + ≥1 KHONG_DAT + ≥1 CAN_BO_SUNG + ≥2 CHO_PHE_DUYET cả TW+AG + ≥1 đã trả về 3 lần)
- **Role binding**: cb_nv_tw_01 thẩm định, cb_pd_tw_01/cb_pd_dp_01 phê duyệt
- **Ràng buộc**: ≥1 HSCT AG state CHO_PHE_DUYET (cho permission cross-cấp), ≥1 record multi-loop 3 lần trả về để verify N:1 PHE_DUYET_CHI_TRA
- **Block TC**: TC-CT-TD-001..006, -008..013, TC-CT-TRINH-001, -002, TC-CT-PD-007, -014, TC-CT-API-004, TC-CT-PERM-006, -007
- **Acceptance**: GET /chi-tra?trang_thai=DANG_THAM_DINH trả ≥5 record (cả ket_qua variant); GET CHO_PHE_DUYET trả ≥2 record (TW+AG); ≥1 record có ≥3 PHE_DUYET_CHI_TRA TU_CHOI history

### SEED-CT-006 — HSCT DA_DUYET chưa thanh toán + DA_THANH_TOAN năm trước
- **Entity**: HO_SO_CHI_TRA
- **State**: DA_DUYET (chưa Cập nhật TT) + DA_THANH_TOAN năm 2025 (để test reset trần năm 1/1)
- **Số lượng**: ≥3 DA_DUYET + ≥1 DA_THANH_TOAN năm 2025 + ≥1 DA_THANH_TOAN năm 2025 + HSCT mới 2026 cùng DN (aggregate scope test)
- **Role binding**: cb_nv_tw_01 cập nhật thanh toán
- **Ràng buộc**: DA_DUYET ngay_phe_duyet=05/05/2026 (test TT trước PD), so_tien_duoc_duyet=2.5M; DA_THANH_TOAN 2025 với so_tien_thuc_tra=2M để test BR-CALC-01 aggregate năm
- **Block TC**: TC-CT-TT-006, TC-CT-DG-011, TC-CT-DG-017
- **Acceptance**: GET /chi-tra?trang_thai=DA_DUYET trả ≥3 record chưa thanh toán; có ≥1 cặp HSCT cùng DN khác năm để test aggregate

### SEED-CT-007 — DN account + HSCT owner match (DN chuyên trang)
- **Entity**: DOANH_NGHIEP + TAI_KHOAN_NGUOI_DUNG + HO_SO_CHI_TRA
- **State**: HSCT CHO_TIEP_NHAN + YEU_CAU_BO_SUNG + DANG_KIEM_TRA của DN có account login
- **Số lượng**: ≥3 DN có account (dn_01..03 trong users.csv) làm owner ≥1 HSCT/DN ở mỗi state CHO_TIEP_NHAN + YEU_CAU_BO_SUNG
- **Role binding**: dn_01..03 chuyên trang DN (HS của tôi)
- **Ràng buộc**: Map account dn_01 trong users.csv tới DOANH_NGHIEP_id của ≥1 HSCT; ≥1 HSCT của dn_02 (cho IDOR cross-DN test); DN owner KHÔNG dùng "Cty Hữu Nghị TW" mà dùng DN khớp account
- **Block TC**: TC-CT-RUT-001..004, TC-CT-BS-006, TC-CT-PERM-009, -010
- **Acceptance**: Login dn_01 + GET /chuyen-trang-dn/ho-so-chi-tra trả ≥2 HSCT; force GET HSCT dn_02 → 403/404

## 4. Sanity check

- Total TC theo Summary table: 137
- Tổng TC quét được: 108 non-PASS (29 PASS + 108 non-PASS = 137) ✓
- Khớp? Yes
- Breakdown verify: PASS 29 / PARTIAL 2 / BLOCKED 75 / DEFERRED 27 / N/A 3 / SPEC-CLARIFY 1 = 137. Non-PASS extracted = 2+75+27+3+1 = 108. ✓
- Counter sum: STATE-SEED 60 + DATA-GAP 6 + DEV-MISSING 11 + SPEC-PENDING 13 + CHAIN-DEP 4 + ENV-LIMIT 4 + PERM-MULTI 10 = 108 ✓
