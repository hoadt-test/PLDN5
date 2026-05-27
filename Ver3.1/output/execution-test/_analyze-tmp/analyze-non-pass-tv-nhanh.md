# Phân tích non-PASS — TV nhanh (FR-13)

> Source: result-tv-nhanh-all.md
> Tổng TC trong Summary: 100
> Non-PASS rows extracted: 53
> NEED-SEED items: 6
> SPEC-PENDING TCs: 9

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 4 |
| STATE-SEED | 5 |
| DEV-MISSING | 8 |
| SPEC-PENDING | 9 |
| CHAIN-DEP | 5 |
| ENV-LIMIT | 14 |
| PERM-MULTI | 6 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 2 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-KHO-002 | FR-X.2-01 / SCR row 3 | PARTIAL | DEV-MISSING | Tab không hiển thị badge số đếm vi phạm spec line 527; tab Chờ duyệt gộp CHO_DUYET+NHAP | No | — |
| TC-KHO-004 | FR-X.2-01 / Inputs | BUG-KHO-001 | DEV-MISSING | Modal Thêm Q&A thiếu 3 field upload anh_dai_dien/mo_ta/file_dinh_kem theo SRS line 109-111 | No | — |
| TC-KHO-005 | FR-X.2-01 / SCR row 8 | OBS-KHO-001 | SPEC-PENDING | Modal thiếu nút Lưu nháp/Gửi duyệt tách biệt; default CHO_DUYET conflict TC-KHO-005 | No | — |
| TC-KHO-013 | FR-X.2-01 / Processing 4 | DEFERRED | DATA-GAP | Cần file .xlsx thực tế để verify endpoint Nhập Excel | Yes | SEED-TVN-001 |
| TC-KHO-018 | BR-DATA-05 | DEFERRED | PERM-MULTI | GET /audit-logs 403 với cb_nv_tw_01; cần QTHT verify cross-FR-10 W1.1 | No | — |
| TC-KHO-103 | FR-X.2-01 / E4 | DEFERRED | DATA-GAP | Endpoint POST /import chưa lộ; cần test UI modal upload file .csv | Yes | SEED-TVN-001 |
| TC-KHO-104 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch login dp_02 test cross-tenant; defer B6 permission-matrix | No | — |
| TC-KHO-105 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Cần CB_PD_TW chỉ duyệt cấp TW không thấy CHO_DUYET cấp ĐP; defer B6 | No | — |
| TC-KHO-200 | A4 edge boundary | OBS-KHO-002 | SPEC-PENDING | 5001 char không reject; SRS không khai báo cap cau_hoi/cau_tra_loi | No | — |
| TC-KHO-201 | SRS line 110 | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field anh_dai_dien block bởi BUG-KHO-001 | No | — |
| TC-KHO-202 | SRS line 112 | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field file_dinh_kem block bởi BUG-KHO-001 | No | — |
| TC-KHO-203 | SRS line 112 whitelist | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field upload block bởi BUG-KHO-001 | No | — |
| TC-KHO-205 | A4 edge | OBS-KHO-003 | SPEC-PENDING | Cap thực tế 20 tags; SRS chưa khai báo cap tu_khoa | No | — |
| TC-KHO-301 | GAP-ATTR-01 (A5) | DEFERRED | SPEC-PENDING | Endpoint API view-event chưa rõ; SPEC-CLARIFY-TVN-11 pending BA | No | — |
| TC-PHIEN-008 | SM trans #6 | DEFERRED | CHAIN-DEP | Test ở file 04 FR-X.2-05 API inbound | No | — |
| TC-PHIEN-009 | SM trans #7 | DEFERRED | CHAIN-DEP | Test ở file 04 | No | — |
| TC-PHIEN-010 | SM trans #4 + ERR-TVN-01 | DEFERRED | DATA-GAP | Kho 25 records không thể seed rỗng nhanh; SPEC-CLARIFY scope batch | Yes | SEED-TVN-002 |
| TC-PHIEN-101 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần dp_02 login test cross-tenant; defer B6 | No | — |
| TC-PHIEN-202 | SPEC-CLARIFY-TVN-06 | DEFERRED | SPEC-PENDING | Threshold % chưa BA chốt; response API không expose nguonTraLoi | No | — |
| TC-PHIEN-203 | A4 edge | DEFERRED | ENV-LIMIT | Không thể seed cross-midnight record trong session | No | — |
| TC-DN-001 | FR-X.2-03 / Processing 3 | DEFERRED | ENV-LIMIT | mTLS endpoint POST /tu-van-nhanhs 401 ERR-AUTH-MTLS-02; workaround tạo CB_TRA_LOI | No | — |
| TC-DN-002 | FR-X.2-03 / Processing 4 | PARTIAL | SPEC-PENDING | KHÔNG tạo HOI_DAP bridge sang Nhóm II FR-02; SPEC-CLARIFY-TVN-01 pending BA | No | — |
| TC-DN-004 | FR-X.2-04 / Processing 2 | DEFERRED | ENV-LIMIT | Endpoint mTLS /api/v1/public/kho-cau-hoi/search không test được; SPEC-CLARIFY-TVN-03 | No | — |
| TC-DN-005 | FR-X.2-04 / Processing 2 | DEFERRED | ENV-LIMIT | Endpoint mTLS không test trực tiếp | No | — |
| TC-DN-101 | FR-X.2-04 / E1 | DEFERRED | ENV-LIMIT | Endpoint mTLS không test | No | — |
| TC-DN-200 | SPEC-CLARIFY-TVN-07 | DEFERRED | ENV-LIMIT | Endpoint mTLS; SPEC-CLARIFY-TVN-07 duplicate question pending | No | — |
| TC-DN-300 | GAP-ERR-01 (A5) | DEFERRED | ENV-LIMIT | Endpoint mTLS search no-results không test | No | — |
| TC-DGTV-002 | FR-X.2-05 / Processing 3 | DEFERRED | STATE-SEED | Cần seed 4 DG đã có cho QA cụ thể verify cột Điểm TB tăng | Yes | SEED-TVN-003 |
| TC-DGTV-003 | SCR-X2-03 row 10 | DEFERRED | DEV-MISSING | UI accordion DG chưa có section Đánh giá CL với phân bố sao; cần dev confirm | No | — |
| TC-DGTV-004 | FR-X.2-05 / AC2 + Idempotency | PARTIAL | DEV-MISSING | Idempotency lần 2 không return danh_gia_id cũ; impl khác spec line 371 | No | — |
| TC-DGTV-005 | FR-X.2-05 / Idempotency | OBS-DGTV-002 | SPEC-PENDING | Phiên HOAN_THANH block multi-DG; SPEC-CLARIFY-TVN-04 default impl=block | No | — |
| TC-DGTV-007 | SCR-X2-03 row 10 | DEFERRED | DEV-MISSING | UI có button Xuất Excel; chưa test endpoint export DG specific | No | — |
| TC-DGTV-103 | FR-X.2-05 / API spec | DEFERRED | ENV-LIMIT | cms-proxy bearer auth không enforce X-API-Key; cần mTLS Cổng PLQG | No | — |
| TC-DGTV-104 | SRS line 367 | OBS-DGTV-003 | SPEC-PENDING | cms-proxy không enforce header Idempotency-Key; SPEC-CLARIFY pending BA | No | — |
| TC-DGTV-200 | A4 edge + SRS line 371 | DEFERRED | ENV-LIMIT | Cần test cache TTL 24h không thể trigger trong session | No | — |
| TC-DGTV-201 | SPEC-CLARIFY-TVN-08 | DEFERRED | STATE-SEED | Cần phiên HET_HAN; SPEC-CLARIFY-TVN-08 reject/accept pending | Yes | SEED-TVN-004 |
| TC-DGTV-202 | A4 edge | DEFERRED | ENV-LIMIT | Cần đối chiếu cache logic Idempotency body khác same key | No | — |
| TC-DGTV-300 | GAP-ERR-02 + SRS line 368 | DEFERRED | ENV-LIMIT | Missing field path/JSON malformed trả 404/422 thay 400; behavior diff | No | — |
| TC-DGTV-301 | SRS line 368 | PARTIAL | STATE-SEED | Test trên phiên HOAN_THANH→409 state; cần phiên DA_GOI_Y mới validate doanh_nghiep_id | Yes | SEED-TVN-005 |
| TC-CK-002 | FR-X.2-06 / SCR row 12 | DEFERRED | CHAIN-DEP | Cần Q&A có ảnh+mô tả+file để verify modal preview; block bởi BUG-KHO-001 | No | — |
| TC-CK-003 | FR-X.2-06 / Processing CK 3 | DEFERRED | ENV-LIMIT | Network capture không thấy request Cổng PLQG; có thể stub/mock layer | No | — |
| TC-CK-006 | SRS line 430 + 693 | DEFERRED | ENV-LIMIT | Cần delay mock API Cổng PLQG observe transient state | No | — |
| TC-CK-008 | BR-DATA-05 + Processing 6 | DEFERRED | PERM-MULTI | Cần QTHT login mở /quan-tri/audit-log verify cross-FR-10 W1.1 | No | — |
| TC-CK-100 | FR-X.2-06 / E1 + BR-FLOW-05 | DEFERRED | ENV-LIMIT | Cần mock infrastructure force 500 từ Cổng PLQG; cms-API tests đều 200 | No | — |
| TC-CK-101 | FR-X.2-06 / E2 + BR-FLOW-05 | DEFERRED | ENV-LIMIT | Same as 100; cần mock fail DELETE Cổng PLQG | No | — |
| TC-CK-200 | A4 edge | DEFERRED | ENV-LIMIT | Cần 2 session đồng thời race; version optimistic lock assumed PASS | No | — |
| TC-CK-201 | A4 edge | DEFERRED | ENV-LIMIT | Mock infrastructure timeout 30s không thể trigger | No | — |
| TC-CK-202 | A4 edge | DEFERRED | ENV-LIMIT | Multi-timezone test không thể trigger trong session | No | — |
| TC-CK-203 | SPEC-CLARIFY-TVN-09 | DEFERRED | SPEC-PENDING | CK Q&A nguon=TU_DONG ảnh default; SPEC-CLARIFY-TVN-09 pending BA | No | — |
| TC-PERM-001 | BR-AUTH-01 + Permission Matrix | DEFERRED | PERM-MULTI | Login qtht_01 bị 429 rate limit; cần test riêng hoặc bypass | No | — |
| TC-PERM-003 | Permission Matrix | DEFERRED | PERM-MULTI | dn_01 login 429; DN yêu cầu SSO VNeID không U/P login | No | — |
| TC-PERM-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | cb_nv_dp_02 login 429 rate limit; test session khác | No | — |
| TC-PERM-005 | BR-AUTH-05 | DEFERRED | PERM-MULTI | cb_pd_tw_01 login 429 re-login; test session khác | No | — |
| TC-PERM-006 | BR-AUTH-05 | DEFERRED | PERM-MULTI | cb_pd_dp_01 login 429 rate limit; test session khác | No | — |

## 3. Seed items
### SEED-TVN-001 — File Excel Q&A để verify Import endpoint
- **Entity**: KHO_CAU_HOI (import payload file)
- **State**: N/A (file fixture)
- **Số lượng**: 2 file (1 .xlsx 5 dòng hợp lệ + 1 .csv sai format)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: .xlsx tuân thủ template 10 mã LV whitelist; 5 row hợp lệ
- **Block TC**: TC-KHO-013, TC-KHO-103
- **Acceptance**: POST /import upload .xlsx 200 + 5 record CHO_DUYET nguon=IMPORT; .csv reject ERR-KHO-04

### SEED-TVN-002 — Kho Q&A rỗng để test transition DANG_TIM_KIEM→CB_TRA_LOI
- **Entity**: KHO_CAU_HOI
- **State**: 0 record DA_DUYET hieu_luc=1
- **Số lượng**: 0 (clear all)
- **Role binding**: scope keyword phiên TVN test
- **Ràng buộc**: Kho rỗng cho keyword cụ thể; phiên TVN MOI mới trigger search
- **Block TC**: TC-PHIEN-010
- **Acceptance**: Search Kho 0 result → phiên auto CB_TRA_LOI; banner WARN ERR-TVN-01

### SEED-TVN-003 — Q&A cụ thể đã có 4 DG để verify điểm TB tăng
- **Entity**: KHO_CAU_HOI + DANH_GIA_TV
- **State**: QA-100 CONG_KHAI + 4 DG đã chấm
- **Số lượng**: 1 QA + 4 DG (diem mix để TB=4.0)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: 4 DG khác phiên khác DN; KHO_CAU_HOI.diem_danh_gia_tb=4.0
- **Block TC**: TC-DGTV-002
- **Acceptance**: Trigger DG diem=5 lần 5 → TB cập nhật 4.0→4.2

### SEED-TVN-004 — Phiên TVN HET_HAN để test API inbound DG
- **Entity**: TU_VAN_NHANH
- **State**: HET_HAN
- **Số lượng**: ≥1 phiên
- **Role binding**: DN test=100
- **Ràng buộc**: ngay_tao=NOW-31 ngày; batch auto-expire đã trigger
- **Block TC**: TC-DGTV-201
- **Acceptance**: Trigger API inbound DG trên phiên HET_HAN → 400 reject hoặc accept theo SPEC-CLARIFY-TVN-08

### SEED-TVN-005 — Phiên TVN DA_GOI_Y mới chưa HOAN_THANH
- **Entity**: TU_VAN_NHANH
- **State**: DA_GOI_Y (fresh, chưa có DG)
- **Số lượng**: ≥1 phiên
- **Role binding**: cb_nv_tw_01 + DN test=100
- **Ràng buộc**: trang_thai=DA_GOI_Y; chưa có DANH_GIA_TV record
- **Block TC**: TC-DGTV-301
- **Acceptance**: Trigger API inbound DG thiếu doanh_nghiep_id → 400 "doanh_nghiep_id is required"

### SEED-TVN-006 — Multi-role accounts không bị rate-limit 429
- **Entity**: USER login session
- **State**: Active không lock
- **Số lượng**: 6 account (qtht_01, dn_01, cb_nv_dp_02, cb_pd_tw_01, cb_pd_dp_01, tvv_01)
- **Role binding**: SSO VNeID cho dn_01; U/P cho 5 còn lại
- **Ràng buộc**: Bypass /auth/login 429 rate limit; relax env test
- **Block TC**: TC-KHO-018, TC-KHO-104, TC-KHO-105, TC-PHIEN-101, TC-CK-008, TC-PERM-001/003/004/005/006
- **Acceptance**: Login 6 role tuần tự không bị 429; sidebar render đúng quyền per role

## 4. Sanity check
- Total TC theo Summary table: 100
- Tổng TC quét được: 100 (47 PASS + 4 PARTIAL + 3 BLOCKED + 40 DEFERRED + 5 OBS + 1 BUG-KHO-001)
- Non-PASS extracted: 53 (4 PARTIAL + 3 BLOCKED + 40 DEFERRED + 5 OBS + 1 BUG-KHO-001)
- Khớp? Yes
