# Phân tích non-PASS — TV chuyên sâu (FR-12)

> Source: result-tv-chuyen-sau-all.md
> Tổng TC trong Summary: 134
> Non-PASS rows extracted: 87
> NEED-SEED items: 11
> SPEC-PENDING TCs: 1

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 4 |
| STATE-SEED | 21 |
| DEV-MISSING | 36 |
| SPEC-PENDING | 1 |
| CHAIN-DEP | 0 |
| ENV-LIMIT | 5 |
| PERM-MULTI | 17 |
| TOOL-LIMIT | 2 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 1 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-TVCS-007 | line 303 ERR-TVCS-02 | BLOCKED | DATA-GAP | Seed gap CG trạng thái VO_HIEU_HOA chưa có. | Yes | SEED-TVCS-001 |
| TC-TVCS-009 | line 156-158 T2 | PARTIAL | DATA-GAP | 4/4 CG có lvIds rỗng, search modal Phân công 0 result. | Yes | SEED-TVCS-002 |
| TC-TVCS-010 | line 162-170 T3 | BLOCKED | STATE-SEED | Cần CG login + seed PHAN_CONG; cascade T2 chặn. | Yes | SEED-TVCS-003 |
| TC-TVCS-011 | line 174-181 T4 | BLOCKED | STATE-SEED | Cần CG login + seed PHAN_CONG; cascade T2. | Yes | SEED-TVCS-003 |
| TC-TVCS-012 | line 183-192 T5 | BLOCKED | STATE-SEED | Cần CG login + seed DANG_TU_VAN; cascade T2/T3. | Yes | SEED-TVCS-004 |
| TC-TVCS-013 | line 191 T6 | BLOCKED | STATE-SEED | Cascade T5; seed HOAN_THANH không có. | Yes | SEED-TVCS-005 |
| TC-TVCS-014 | line 196-204 T7 | BLOCKED | STATE-SEED | Cần CB PD login + seed CHO_PHE_DUYET; cascade. | Yes | SEED-TVCS-006 |
| TC-TVCS-015 | line 198 T7 | BLOCKED | PERM-MULTI | Cần CB PD DP login + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-016 | line 208-215 T8 | BLOCKED | STATE-SEED | Cần CB PD login + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-017 | line 212 BR-FLOW-04 | BLOCKED | STATE-SEED | Cascade — cần seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-019 | line 224 T10 | BLOCKED | PERM-MULTI | Multi-actor flow + seed DANG_TU_VAN. | Yes | SEED-TVCS-004 |
| TC-TVCS-021 | line 305 invalid trans | BLOCKED | STATE-SEED | Cần seed HOAN_THANH (cascade T5). | Yes | SEED-TVCS-005 |
| TC-TVCS-022 | BR-EC-01 lock | BLOCKED | PERM-MULTI | Multi-tab + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-023 | line 229-238 BR-PUBLIC | BLOCKED | STATE-SEED | Cần seed DA_DUYET owner cb_nv_tw_01. | Yes | SEED-TVCS-007 |
| TC-TVCS-024 | line 240-248 | BLOCKED | STATE-SEED | Cascade từ TC-023; cần DA_DUYET. | Yes | SEED-TVCS-007 |
| TC-TVCS-025 | line 234 BR-PUBLIC-01 | BLOCKED | STATE-SEED | Cascade DA_DUYET không có trong env. | Yes | SEED-TVCS-007 |
| TC-TVCS-026 | line 1613 BR-PUBLIC-03 | BLOCKED | STATE-SEED | Cascade DA_DUYET. | Yes | SEED-TVCS-007 |
| TC-TVCS-027 | BR-EC-20 rollback | BLOCKED | ENV-LIMIT | Cascade DA_DUYET + mock infra API Cổng PLQG fail. | Yes | SEED-TVCS-007 |
| TC-TVCS-029 | BR-EC-19 batch 100/101 | BLOCKED | DATA-GAP | Env 27 record, cần seed 101 TIEP_NHAN cho boundary. | Yes | SEED-TVCS-008 |
| TC-TVCS-030 | line 108 max 50KB | BLOCKED | ENV-LIMIT | Boundary triple inline 50KB-1/exact/+1 defer A4. | No | — |
| TC-TVCS-031 | line 108 BR-DATA-08 | BLOCKED | ENV-LIMIT | Unicode emoji + RTL + ZWS defer A4. | No | — |
| TC-TVCS-032 | BR-EC-01 race | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET state seed cho double-click race. | Yes | SEED-TVCS-006 |
| TC-TVCS-033 | BR-AUTH-01 | BLOCKED | ENV-LIMIT | Cần multi-tab + token mock session expire. | No | — |
| TC-TVCS-034 | line 208-215 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET state để test browser back. | Yes | SEED-TVCS-006 |
| TC-TVCS-035 | BR-EC-01 race CK | BLOCKED | PERM-MULTI | Cascade DA_DUYET + multi-tab 2 user. | Yes | SEED-TVCS-007 |
| TC-TVCS-036 | BR-EC file size | BLOCKED | STATE-SEED | Cascade DA_DUYET + file 100MB+. | Yes | SEED-TVCS-007 |
| TC-TVCS-037 | line 250-257 dashboard | NOT-EXECUTED | UNKNOWN | Dashboard URL chưa khám phá; không có row trong report. | No | — |
| TC-TVCS-040 | line 306 ERR-TVCS-05 | NOT-EXECUTED | SPEC-PENDING | BE auto-gen ma_noi_dung, TC design INVALID — SPEC-CLARIFY-TVCS-MA-AUTOGEN-001. | No | — |
| TC-TVCS-042 | line 115 anh_dai_dien | BLOCKED | STATE-SEED | Cascade DA_DUYET + accordion Công khai. | Yes | SEED-TVCS-007 |
| TC-TVCS-043 | line 1297 cross-FR | BLOCKED | CHAIN-DEP | Cần HD-TV seed FR-14 link hop_dong_tv_id. | Yes | SEED-TVCS-009 |
| TC-TVCS-044 | line 1553 BR-DATA-04 | BLOCKED | ENV-LIMIT | Cần concurrent 5 request parallel, defer. | No | — |
| TC-TVCS-TK-011 | line 343 ERR-TK-01 | DEFERRED | TOOL-LIMIT | Session expire trước khi click textbox calendar. | No | — |
| TC-TVCS-TK-014 | line 1531-1535 BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần login cb_nv_dp_01 (AG) test isolation. | No | — |
| TC-TVCS-TK-015 | BR-DATA-06 export 10k | DEFERRED | DATA-GAP | Env 23 records (<<10k), không test cap được. | Yes | SEED-TVCS-008 |
| TC-TVCS-TK-019 | line 1073 retain filter | DEFERRED | TOOL-LIMIT | Session expire mid-test khi click tab. | No | — |
| TC-HSPL-005 | line 588-595 DELETE | PARTIAL | DEV-MISSING | POST empty tenHoSo trả "max 500" thay vì "required" — wording confusing. | No | — |
| TC-HSPL-011 | ERR-HSPL-03/04 | BLOCKED | ENV-LIMIT | UI tab Hồ sơ PL + file upload defer. | No | — |
| TC-HSPL-014 | line 1531-1535 BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần NHT account login verify BR-AUTH-10. | No | — |
| TC-HSPL-015 | line 669-671 BR-AUTH-10 | BLOCKED | PERM-MULTI | Cần NHT login; defer session role switch. | No | — |
| TC-HSPL-016 | ERR-HSPL-03 boundary | DEFERRED | ENV-LIMIT | UI tab + form + file upload defer. | No | — |
| TC-HSPL-017 | ERR-HSPL-03/04 corrupt | DEFERRED | ENV-LIMIT | Tab nav + form + network throttle defer. | No | — |
| TC-HSPL-018 | line 540 date | DEFERRED | ENV-LIMIT | UI navigate tab Hồ sơ PL DN form defer. | No | — |
| TC-HSPL-019 | BR-DATA-08 Unicode | BLOCKED | ENV-LIMIT | Cascade UI navigate + form upload defer. | No | — |
| TC-TLPL-001 | line 784 verify tab | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152, 16 path đều 404. | No | — |
| TC-TLPL-002 | line 826-833 CREATE | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-003 | line 946 READ | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-004 | line 865-874 UPDATE | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-005 | WRN-TLPL-01 | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-006 | line 876-885 DELETE CK | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-007 | line 835-843 upload | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-008 | ERR-TLPL-03/04 | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-009 | line 898-907 search | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-010 | BR-EC-13 sanitize | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-011 | BR-FLOW-07 CK happy | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-012 | ERR-TLPL-05 | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-013 | ERR-TLPL-06 rollback | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-014 | BR-PUBLIC-03 toggle | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-015 | ERR-TLPL-01/02 | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-016 | BR-EC-01 race | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-017 | ERR-TLPL-03 boundary | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-018 | ERR-TLPL-06 timeout | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-019 | BR-FLOW-07 cross-state | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-020 | BR-EC-20 multi-file | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-TLPL-021 | line 949 AC-5 preview | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152. | No | — |
| TC-PERM-005 | BR-AUTH-05 cross-cấp | BLOCKED | PERM-MULTI | Cần cb_pd_tw_01 + cb_pd_dp_01 cross-role test. | No | — |
| TC-PERM-006 | BR-AUTH-05 DP→BN | BLOCKED | PERM-MULTI | Cần cross-role cb_pd_dp_01 test. | No | — |
| TC-PERM-007 | BR-AUTH-08 cross-unit BN | BLOCKED | PERM-MULTI | Cần switch login cb_nv_bn_01 + cb_nv_bn_02. | No | — |
| TC-PERM-008 | BR-AUTH-08 cross-unit DP | BLOCKED | PERM-MULTI | Cần switch login cb_nv_dp_01/02. | No | — |
| TC-PERM-009 | SPEC-CLARIFY-TVCS-PERM-01 | BLOCKED | PERM-MULTI | Cần switch login cg_01/cg_02 verify CG được phân công. | No | — |
| TC-PERM-010 | UC150 line 671 BR-AUTH-10 | BLOCKED | PERM-MULTI | Cần nht_01 login; defer session role switch. | No | — |
| TC-PERM-011 | BR-AUTH-01 token expire | BLOCKED | PERM-MULTI | Cần TVV/DN/Public role + token mock. | No | — |
| TC-PERM-012 | BR-AUTH-01/08 role change | BLOCKED | PERM-MULTI | Cần TVV/DN/Public role + multi-tab. | No | — |
| TC-PERM-013 | BR-AUTH-01 SSO VNeID | BLOCKED | ENV-LIMIT | Cần mock SSO VNeID provider; defer. | No | — |
| TC-PERM-014 | overview §2.4 permission | BLOCKED | PERM-MULTI | Cần cb_pd_tw_01 + qtht_01 login cross-cấp. | No | — |
| TC-API-IN-001 | UC149 Step 10 | BLOCKED | DEV-MISSING | Endpoint DG/Phiên TV/Nhật ký MISSING cascade. | No | — |
| TC-API-IN-002 | UC149 Bước 7-13 | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-003 | UC149 E3 | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-004 | UC149 BR-ROUTE-TVCS-01 | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-005 | UC151 Bước 7-12 | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-006 | UC153 Step 5 | BLOCKED | DEV-MISSING | Endpoint DG MISSING; có thể inline design choice. | No | — |
| TC-API-IN-007 | UC153 idempotency | BLOCKED | DEV-MISSING | Endpoint DG MISSING. | No | — |
| TC-API-IN-008 | BR-EC rate limit | BLOCKED | DEV-MISSING | Endpoint inbound + admin endpoint MISSING. | No | — |
| TC-API-IN-009 | UC149 corrupt payload | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-010 | UC149 concurrent race | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-011 | UC151 duplicate | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-012 | UC153 CAP_NHAT | BLOCKED | DEV-MISSING | Endpoint DG MISSING. | No | — |
| TC-API-IN-013 | UC149 negative matrix | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-014 | UC151 negative matrix | BLOCKED | DEV-MISSING | Endpoint inbound MISSING. | No | — |
| TC-API-IN-015 | UC153 negative matrix | BLOCKED | DEV-MISSING | Endpoint DG MISSING. | No | — |

## 3. Seed items

### SEED-TVCS-001 — CG trạng thái VO_HIEU_HOA
- **Entity**: CHUYEN_GIA
- **State**: VO_HIEU_HOA
- **Số lượng**: ≥1
- **Role binding**: CG (mã TVV-INACTIVE)
- **Ràng buộc**: trang_thai=VO_HIEU_HOA để ERR-TVCS-02 fire
- **Block TC**: TC-TVCS-007
- **Acceptance**: GET /chuyen-gias?trangThai=VO_HIEU_HOA ≥1

### SEED-TVCS-002 — CG hoạt động kèm lvIds matching
- **Entity**: CHUYEN_GIA
- **State**: HOAT_DONG
- **Số lượng**: ≥5
- **Role binding**: CG, mỗi CG có ≥1 lĩnh vực DAN_SU/HINH_SU
- **Ràng buộc**: lvIds không rỗng để modal Phân công TOP 5 search được
- **Block TC**: TC-TVCS-009
- **Acceptance**: Modal Phân công CG trả ≥5 row khi lĩnh vực = DAN_SU

### SEED-TVCS-003 — TVCS trạng thái PHAN_CONG owner cg_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: PHAN_CONG
- **Số lượng**: ≥2 (cho T3 + T4)
- **Role binding**: chuyen_gia_id=cg_01
- **Ràng buộc**: cg_01 login được để Chấp nhận/Từ chối
- **Block TC**: TC-TVCS-010, TC-TVCS-011
- **Acceptance**: GET /tu-van-chuyen-sau?trangThai=PHAN_CONG&cgId=cg_01 ≥2

### SEED-TVCS-004 — TVCS trạng thái DANG_TU_VAN owner cg_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: DANG_TU_VAN
- **Số lượng**: ≥2 (cho T5 + T10)
- **Role binding**: chuyen_gia_id=cg_01, ket_qua đã nhập
- **Ràng buộc**: cg_01 có thể tích Hoàn thành
- **Block TC**: TC-TVCS-012, TC-TVCS-019
- **Acceptance**: GET /tu-van-chuyen-sau?trangThai=DANG_TU_VAN&cgId=cg_01 ≥2

### SEED-TVCS-005 — TVCS trạng thái HOAN_THANH
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: HOAN_THANH
- **Số lượng**: ≥2
- **Role binding**: created_by=cb_nv_tw_01, chuyen_gia_id=cg_01
- **Ràng buộc**: ngay_hoan_thanh set, cascade T6 chuẩn bị CHO_PHE_DUYET
- **Block TC**: TC-TVCS-013, TC-TVCS-021
- **Acceptance**: GET ?trangThai=HOAN_THANH ≥2

### SEED-TVCS-006 — TVCS trạng thái CHO_PHE_DUYET
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥3 (cover T7/T8/race/back)
- **Role binding**: don_vi_id=TW (cho cb_pd_tw_01); 1 record don_vi_id=BN (cho TC-PERM-005)
- **Ràng buộc**: nguoi_phe_duyet_id=NULL, có updated_at cho optimistic lock
- **Block TC**: TC-TVCS-014/015/016/017/022/032/034
- **Acceptance**: GET ?trangThai=CHO_PHE_DUYET ≥3

### SEED-TVCS-007 — TVCS trạng thái DA_DUYET owner cb_nv_tw_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: DA_DUYET
- **Số lượng**: ≥2
- **Role binding**: created_by=cb_nv_tw_01, cong_khai=0 ban đầu
- **Ràng buộc**: nguoi_phe_duyet_id set, sẵn sàng toggle CONG_KHAI
- **Block TC**: TC-TVCS-023/024/025/026/027/035/036/042
- **Acceptance**: GET ?trangThai=DA_DUYET ≥2

### SEED-TVCS-008 — Batch TVCS TIEP_NHAN 101 records
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: TIEP_NHAN
- **Số lượng**: ≥101 (BR-EC-19 boundary) + 10001 cho export cap
- **Role binding**: don_vi_id=TW scope cb_nv_tw_01
- **Ràng buộc**: phân bố trên 7 enum trạng thái nếu cần test pagination/export
- **Block TC**: TC-TVCS-029, TC-TVCS-TK-015
- **Acceptance**: GET ?trangThai=TIEP_NHAN ≥101; tổng ≥10001 cho export

### SEED-TVCS-009 — HỢP ĐỒNG TƯ VẤN linked TVCS
- **Entity**: HOP_DONG_TU_VAN (FR-14)
- **State**: ACTIVE + DELETED + INVALID
- **Số lượng**: 3 (HDTV-001 ACTIVE, HDTV-DELETED, HDTV-INVALID)
- **Role binding**: link TVCS-A.hop_dong_tv_id=HDTV-001
- **Ràng buộc**: FK qua FR-14 entity, navigation cross-FR phải hoạt động
- **Block TC**: TC-TVCS-043
- **Acceptance**: GET /hop-dong-tv/HDTV-001 200, TVCS-A.hopDongTvId=HDTV-001

## 4. Sanity check
- Total TC theo Summary table: 134
- Tổng TC quét được: 134 (PASS 46 + FAIL 1 + PARTIAL 2 + BLOCKED 77 + DEFERRED 6 + NOT-EXECUTED 2 = 134)
- Non-PASS in scope (PARTIAL+BLOCKED+DEFERRED+NOT-EXECUTED): 2+77+6+2 = 87
- TC trong bảng §2: 87
- Khớp? Yes
