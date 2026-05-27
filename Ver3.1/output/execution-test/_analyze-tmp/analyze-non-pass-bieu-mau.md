# Phân tích non-PASS — Biểu mẫu (FR-09)

> Source: result-bieu-mau-all.md
> Tổng TC trong Summary: 92
> Non-PASS rows extracted: 34
> NEED-SEED items: 5
> SPEC-PENDING TCs: 3

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 3 |
| STATE-SEED | 0 |
| DEV-MISSING | 2 |
| SPEC-PENDING | 3 |
| CHAIN-DEP | 1 |
| ENV-LIMIT | 13 |
| PERM-MULTI | 5 |
| TOOL-LIMIT | 5 |
| OUT-OF-SCOPE | 2 |
| UNKNOWN | 0 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-TM-021 | FR-VII-01 / Inputs#1 | DEFER | PERM-MULTI | Cần login khác account `cb_nv_bn_01` để verify cross-don_vi unique. Defer hoặc B7 cover gián tiếp. | No | — |
| TC-TM-023 | FR-VII-01 / SPEC-CLARIFY-BM-11 | SPEC-CLARIFY-BM-11 | SPEC-PENDING | SRS không quy định trim trailing/leading whitespace → flag SPEC-CLARIFY-BM-11 cho BA quyết định trim policy. | No | — |
| TC-TM-024 | FR-VII-01 / Inputs#3 | DEFER | SPEC-PENDING | SRS không có ràng buộc max ở BE (chỉ UI maxlength=2000). Theo rule UI-vs-business → BE allow đúng spec. | No | — |
| TC-TM-027 | FR-VII-01 / AC#2 | PARTIAL | DEV-MISSING | GET /thu-muc-bieu-maus/{id} thiếu relation linhVuc nested (list có, detail thiếu). Defer BA → OBS-MEDIUM. | No | — |
| TC-BM-304 | ERR-CK-01 / BR-BM-05 | PARTIAL | CHAIN-DEP | Code đúng nhưng msg drift wording → BUG-BM-FUNC-002 Low đã log. Same bug pattern message drift. | No | — |
| TC-BM-305 | ERR-CK-02 / SPEC-CLARIFY-BM-15 | DEFER | TOOL-LIMIT | Cần mock Cổng PLQG endpoint trả 500. Không có toggle network throttle backend trên staging. | No | — |
| TC-BM-309 | ERR-CK-02 / network timeout | DEFER | TOOL-LIMIT | Network timeout BE outbound không thể test với client throttle. SPEC-CLARIFY-BM-13. | No | — |
| TC-BM-306 | WRN-CK-01 | PARTIAL | CHAIN-DEP | Msg đúng nhưng warning code drift WRN-STATE-VII-94-04 → BUG-BM-FUNC-003 Medium đã log. | No | — |
| TC-BM-307 | FR-VII-03 / BR-EC-19 | DEFER | DATA-GAP | Cần seed 105 TM cùng đơn vị TW có ≥1 BM. Env hiện chỉ 13 TM. | Yes | SEED-BM-001 |
| TC-BM-418 | BR-BM-09 / Switch ON no upload | DEFER | DATA-GAP | Switch ON nhưng không upload ảnh — BE behavior khi anh_dai_dien=NULL chưa test (cần case test riêng). | No | — |
| TC-BM-401b | FR-VII-04 AC5 / BR-BM-03 | DEFER | STATE-SEED | Cần re-seed BM TC-BM-401 (đã bị xóa bởi TC-BM-406). PATCH endpoint đã verify qua TC-BM-405. | Yes | SEED-BM-002 |
| TC-BM-402 | FR-VII-04 AC4 | DEFER | ENV-LIMIT | Preview docx→PDF cần UI test thực tế, defer verify render PDF viewer. | No | — |
| TC-BM-407 | ERR-BM-01 | PARTIAL | CHAIN-DEP | Code drift ERR-VAL-FILE-04/03 thay ERR-BM-01. Cần verify ở create-BM endpoint phía main file. | No | — |
| TC-BM-408 | ERR-BM-02 / BR-BM-03 | PARTIAL | DEV-MISSING | Code drift ERR-SYS-00-00-01 + msg English thay ERR-BM-02 Vietnamese → OBS-Medium drift. | No | — |
| TC-BM-410 | ERR-BM-07 / BR-EC-03 | DEFER | ENV-LIMIT | Cần file EICAR test signature trong .docx. Happy path ClamAV đã verify (trangThaiQuet=SACH). | No | — |
| TC-BM-420 | ERR-BM-04 | DEFER | ENV-LIMIT | Cần file corrupt magic bytes. Covered indirectly bởi TC-BM-407 cùng cơ chế. | No | — |
| TC-BM-416 | BR-BM-03 / SPEC-CLARIFY-BM-16 | PARTIAL | SPEC-PENDING | Cần real DOCX với extension uppercase để verify case-insensitive vs strict. SPEC-CLARIFY-BM-16 pending BA. | No | — |
| TC-BM-411 | EC-01 / ERR-BM-06 | DEFER | TOOL-LIMIT | Network throttle Offline simulation cần manual UI test trong DevTools, automation không trigger được. | No | — |
| TC-BM-412 | EC-03 | DEFER | TOOL-LIMIT | Cần mock Cổng PLQG endpoint fail 500 để test queue retry sync. | No | — |
| TC-BM-414 | BR-BM-09 / EC ảnh đại diện | DEFER | ENV-LIMIT | Cần file .bmp 8MB. UI tooltip sai "20MB" → BUG-BM-FUNC-005 Medium đã log. | No | — |
| TC-BM-419 | EC-04 / cascade delete CONG_KHAI | DEFER | TOOL-LIMIT | Cascade delete CONG_KHAI cần mock Cổng PLQG fail 500 verify rollback path. | No | — |
| TC-BM-424 | FR-VII-04 / SM-BIEUMAU lifecycle | DEFER | STATE-SEED | SM 6 transitions cần test full cycle nhiều BM. SPEC-CLARIFY-BM-19 (Switch OFF có set AN?) — behavior độc lập. | Yes | SEED-BM-003 |
| TC-BM-605 | ERR-IMP-03 / BR-BM-07 | DEFER | ENV-LIMIT | Cannot test upload 30 file × 18MB = 540MB via browser API automation. | No | — |
| TC-BM-608 | FR-VII-06 / metadata mismatch | DEFER | OUT-OF-SCOPE | UI thực tế KHÔNG có Excel metadata field → SRS simplified. OBS-BM-FUNC-009 spec drift, test N/A. | No | — |
| TC-BM-609 | FR-VII-06 / SPEC-CLARIFY-BM-12 | DEFER | ENV-LIMIT | Cần file content thực để upload 2 file cùng tên khác content. SPEC-CLARIFY-BM-12. | No | — |
| TC-BM-610 | FR-VII-06 / metadata size boundary | DEFER | OUT-OF-SCOPE | UI KHÔNG có Excel metadata field → boundary >5MB N/A theo UI thực tế. | No | — |
| TC-BM-606 | EC-01 / BR-EC-04 | DEFER | DATA-GAP | Storage quota 100% cần seed donVi storage = 10GB. Env chưa seed gần ngưỡng. | Yes | SEED-BM-004 |
| TC-BM-607 | BR-EC-03 | DEFER | ENV-LIMIT | Cần file EICAR test signature. Happy path ClamAV verify trangThaiQuet=SACH. | No | — |
| TC-BM-PERM-002 | BR-AUTH-08 ngoại lệ | DEFER | ENV-LIMIT | qtht_01 login bị rate-limit (429). Inferred: QTHT scope toàn quốc. Defer sau cooldown. | No | — |
| TC-BM-PERM-008 | BR-FLOW-05 / DN download | DEFER | ENV-LIMIT | DN download Cổng PLQG cần Tier 2 SSO simulation. Không có công cụ test SSO trên staging. | No | — |
| TC-BM-PERM-004 | BR-AUTH-08 / Permission low-priv | DEFER | DATA-GAP | cb_nv_tw_03 role chưa biết permissions chính xác. Cần seed account role tinh giản BIEU_MAU không CRUD. | Yes | SEED-BM-005 |
| TC-BM-PERM-006 | BR-AUTH-01 / Tier 2 | DEFER | ENV-LIMIT | dn_01 rate-limited (429). DN không truy cập CMS direct per BR-AUTH-11. Defer. | No | — |
| TC-BM-PERM-007 | BR-AUTH-08 / cross-don_vi same-cấp | DEFER | PERM-MULTI | cb_nv_bn_01 rate-limited. Defer ngang cấp test BN_A (BKHĐT) vs BN_B (BTC). | No | — |
| TC-BM-PERM-010 | BR-AUTH-01 / NHT-TVV-CG block | TC-SOURCE-INCORRECT | OUT-OF-SCOPE | TC source viết SAI. Permission Matrix authoritative NHT=R. BE thực tế đúng. Action: update TC source (Phase C). | No | — |

## 3. Seed items

### SEED-BM-001 — 105 THU_MUC_BIEU_MAU TW có ≥1 BM cho batch publish boundary
- **Entity**: THU_MUC_BIEU_MAU + BIEU_MAU (FK)
- **State**: trang_thai=NHAP, mỗi TM có ≥1 BM (NHAP)
- **Số lượng**: ≥105 TM cùng don_vi_id=TW
- **Role binding**: cb_nv_tw_01 (TW) tạo / sở hữu
- **Ràng buộc**: don_vi_id=TW, is_deleted=0, mỗi TM có ≥1 BM (cho điều kiện BR-BM-05). Tên unique trong đơn vị.
- **Block TC**: TC-BM-307 (Batch công khai hàng loạt boundary 100, BR-EC-19)
- **Acceptance**: ?don_vi_id=TW&trang_thai=NHAP → ≥105 record; mỗi TM ≥1 BM con (verify qua join hoặc count endpoint).

### SEED-BM-002 — 1 BIEU_MAU re-seed cho TC-BM-401 (đã bị xóa bởi TC-BM-406)
- **Entity**: BIEU_MAU
- **State**: trang_thai=NHAP, cong_khai=0, is_deleted=0
- **Số lượng**: ≥1 BM thuộc TM "HĐ LĐ"
- **Role binding**: cb_nv_tw_01 (TW) tạo
- **Ràng buộc**: thu_muc_id=TM "HĐ LĐ", ten_bieu_mau unique trong TM, file `.docx` ≤20MB, ClamAV SACH.
- **Block TC**: TC-BM-401b (UPDATE BM — đổi tên + replace file)
- **Acceptance**: ?thu_muc_id=HĐ_LĐ&is_deleted=0&trang_thai=NHAP → ≥1 record sau khi re-seed; PATCH endpoint accept.

### SEED-BM-003 — BIEU_MAU dataset cho SM-BIEUMAU 6 transitions
- **Entity**: BIEU_MAU
- **State**: NHAP (mới tạo) + cycle qua CONG_KHAI/AN/XOA
- **Số lượng**: ≥3 BM riêng (mỗi BM 1 transition path) hoặc 1 BM walk 6 cycle
- **Role binding**: cb_nv_tw_01 (TW) sở hữu
- **Ràng buộc**: Thuộc TM TW NHAP, ảnh + mô tả + file cong_khai chuẩn cho Switch ON/OFF, BR-PUBLIC-01.
- **Block TC**: TC-BM-424 (SM-BIEUMAU 6 transitions: NHAP / NHAP→CONG_KHAI / CONG_KHAI→AN / AN→CONG_KHAI / NHAP→XOA / AN→XOA)
- **Acceptance**: Verify cột BIEU_MAU.trang_thai sau mỗi transition khớp expected; SPEC-CLARIFY-BM-19 Switch OFF behavior xác nhận.

### SEED-BM-004 — Đơn vị TW với storage usage = 10GB (đầy quota)
- **Entity**: DON_VI (storage counter) + dummy files chiếm chỗ
- **State**: storage_used >= storage_quota = 10GB
- **Số lượng**: 1 đơn vị TW (cb_nv_tw_01 thuộc) usage = 10GB exact
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: BR-EC-04 quota 10GB/đơn vị. Seed bằng cách insert files tổng dung lượng = 10GB hoặc update storage counter trực tiếp.
- **Block TC**: TC-BM-606 (Storage quota 100% — bulk import reject)
- **Acceptance**: GET /don-vi/{TW.id}/storage trả storage_used=10GB; POST upload BM trả ERR-FILE-01.

### SEED-BM-005 — Account `cb_nv_tw_03` role low-priv không có BIEU_MAU.CRUD
- **Entity**: TAI_KHOAN + VAI_TRO + QUYEN
- **State**: account active, vai_tro KHÔNG include `manage_bieu_mau` / `create_bieu_mau`
- **Số lượng**: 1 account cb_nv_tw_03 (hoặc tương đương) cấp TW
- **Role binding**: bản thân account là test target
- **Ràng buộc**: Permissions = chỉ read_bieu_mau + read_thu_muc_bieu_mau, KHÔNG có create/update/delete/publish/import. Password Secret@123.
- **Block TC**: TC-BM-PERM-004 (CB_NV_TW low-priv không thấy nút [+ Thêm thư mục])
- **Acceptance**: Login cb_nv_tw_03 → SCR-VII-01 toolbar KHÔNG có nút [+ Thêm thư mục]; cột Hành động chỉ [Xem trước].

## 4. Sanity check
- Total TC theo Summary table: 92
- Tổng TC quét được trong các bảng detail: 92 (17 + 11 + 9 + 25 + 9 + 11 + 10 = 92)
- Khớp? Yes
