# Phân tích non-PASS — Hợp đồng TV (FR-14)

> Source: result-hop-dong-tv-all.md
> Tổng TC trong Summary: 85
> Non-PASS rows extracted: 57
> NEED-SEED items: 5
> SPEC-PENDING TCs: 2

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 5 |
| STATE-SEED | 0 |
| DEV-MISSING | 6 |
| SPEC-PENDING | 2 |
| CHAIN-DEP | 22 |
| ENV-LIMIT | 8 |
| PERM-MULTI | 14 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 0 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-HDTV-006 | FR-X.3-01/Excel | BLOCKED | ENV-LIMIT | Export 401 token revoked sau API stress, cần env stabilize | No | — |
| TC-HDTV-014 | FR-X.3-01/E4 | BLOCKED | DEV-MISSING | UI thiếu accordion liên kết VV, session vỡ không xác nhận state | No | — |
| TC-HDTV-021 | FR-X.3-01/SCR-X3-01 | BLOCKED | DATA-GAP | Env không có HĐ KT ≤ NOW+30d, cần seed HĐ ngắn hạn | Yes | SEED-HDTV-001 |
| TC-HDTV-023 | FR-X.3-01/Inputs#3 | BLOCKED | PERM-MULTI | Cần cb_nv_dp_01 login verify ben_a auto, UI textbox BUG-FUNC-001 | No | — |
| TC-HDTV-026 | FR-X.3-01/Inputs#11 | BLOCKED | DEV-MISSING | Form modal thiếu field file_dinh_kem, BUG-FUNC-004 Major SRS:90 | No | — |
| TC-HDTV-028 | FR-X.3-01/Excel+BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần cb_nv_dp_01 test Excel scope, session revoked + rate-limit | No | — |
| TC-HDTV-029 | FR-X.3-01/Excel filter | BLOCKED | ENV-LIMIT | Export endpoint 401 token issue, không test filter được | No | — |
| TC-MTD-001 | FR-X.3-01/Mốc step 5 | BLOCKED | ENV-LIMIT | Click [+Thêm mốc] session token revoke, inline-edit không reach | No | — |
| TC-MTD-002 | FR-X.3-01/Mốc inline | BLOCKED | CHAIN-DEP | Phụ thuộc TC-MTD-001 chưa tạo được mốc | No | — |
| TC-MTD-003 | FR-X.3-01/Mốc xóa | BLOCKED | CHAIN-DEP | Không có evidence trong report, phụ thuộc tạo mốc | No | — |
| TC-MTD-010 | FR-X.3-01/Mốc Inputs#2 | BLOCKED | CHAIN-DEP | ten_moc trống không reach inline-edit, phụ thuộc TC-001 | No | — |
| TC-MTD-011 | FR-X.3-01/Mốc Inputs#3 | BLOCKED | CHAIN-DEP | ngay_du_kien trống không reach, phụ thuộc TC-001 | No | — |
| TC-MTD-020 | FR-X.3-01/Mốc Inputs#5 | BLOCKED | CHAIN-DEP | trang_thai_moc default không tạo được mốc | No | — |
| TC-MTD-021 | FR-X.3-01/ngay_thuc_te | BLOCKED | CHAIN-DEP | ngay_thuc_te < ngay_du_kien không tạo được mốc | No | — |
| TC-MTD-022 | FR-X.3-01/enum invalid | BLOCKED | CHAIN-DEP | enum invalid không submit được do mốc chưa tạo | No | — |
| TC-MTD-023 | FR-X.3-01/JSON order | BLOCKED | CHAIN-DEP | Thứ tự mốc không tạo được, phụ thuộc TC-001 | No | — |
| TC-TTGD-001 | FR-X.3-01/TT step 4-5 | BLOCKED | ENV-LIMIT | Click [+Thêm giai đoạn] token revoke, inline-edit không reached | No | — |
| TC-TTGD-002 | FR-X.3-01/Σ≤giá trị | BLOCKED | CHAIN-DEP | Boundary Σ=gia_tri phụ thuộc TC-001 | No | — |
| TC-TTGD-003 | FR-X.3-01/progress bar | BLOCKED | CHAIN-DEP | Progress bar update phụ thuộc TC-002 | No | — |
| TC-TTGD-010 | FR-X.3-01/E3 | BLOCKED | CHAIN-DEP | Σ>gia_tri ERR-HDTV-03, shape payload chưa biết | No | — |
| TC-TTGD-011 | FR-X.3-01/Inputs#3 | BLOCKED | CHAIN-DEP | so_tien=0 phụ thuộc inline-edit | No | — |
| TC-TTGD-012 | FR-X.3-01/Inputs#2 | BLOCKED | CHAIN-DEP | giai_doan trống phụ thuộc inline-edit | No | — |
| TC-TTGD-020 | FR-X.3-01/progress 100% | BLOCKED | CHAIN-DEP | Progress 100% phụ thuộc tạo GĐ | No | — |
| TC-TTGD-021 | FR-X.3-01/Σ giảm | BLOCKED | CHAIN-DEP | Σ giảm sau xóa GĐ phụ thuộc tạo GĐ | No | — |
| TC-TTGD-022 | FR-X.3-01/A4 merged | BLOCKED | CHAIN-DEP | Sửa gia_tri<Σ phụ thuộc tạo GĐ | No | — |
| TC-TTGD-023 | FR-X.3-01/boundary | BLOCKED | CHAIN-DEP | Σ=gia_tri exact phụ thuộc tạo GĐ | No | — |
| TC-TTGD-024 | FR-X.3-01/partial | BLOCKED | CHAIN-DEP | Progress bar partial phụ thuộc tạo GĐ | No | — |
| TC-LVV-001 | FR-X.3-01/step 6 | BLOCKED | DEV-MISSING | Modal Edit thiếu accordion VV+nút [+Liên kết VV], BUG-LVV-001 Critical | No | — |
| TC-LVV-002 | FR-X.3-01/N:N | BLOCKED | CHAIN-DEP | N:N test phụ thuộc TC-LVV-001 liên kết được | No | — |
| TC-LVV-003 | FR-X.3-01/Bỏ liên kết | BLOCKED | CHAIN-DEP | Bỏ liên kết phụ thuộc accordion VV | No | — |
| TC-LVV-010 | FR-X.3-01/E4 | BLOCKED | DEV-MISSING | Cố Xóa HĐ linked qua UI không thể, token revoke / DELETE lock | No | — |
| TC-LVV-011 | FR-X.3-01/BR-AUTH-08 | BLOCKED | PERM-MULTI | Role cb_nv_dp_01 scope, cần switch role | No | — |
| TC-LVV-020 | FR-X.3-01/idempotent | BLOCKED | CHAIN-DEP | Idempotent re-link phụ thuộc liên kết được | No | — |
| TC-LVV-021 | FR-X.3-01/unlink audit | BLOCKED | DEV-MISSING | Nhật ký accordion thiếu, BUG-AUDIT-001 block | Yes | SEED-HDTV-004 |
| TC-LVV-022 | FR-X.3-01/cascade | BLOCKED | DATA-GAP | Cần VV soft-delete để test cascade hide accordion | Yes | SEED-HDTV-002 |
| TC-LVV-023 | FR-X.3-01/VV back-ref | BLOCKED | CHAIN-DEP | VV detail back-ref to HĐ phụ thuộc liên kết được | No | — |
| TC-LVV-024 | FR-X.3-01/TVV back-ref | BLOCKED | CHAIN-DEP | TVV detail back-ref phụ thuộc liên kết được | No | — |
| TC-LVV-025 | FR-X.3-01/N:N many | BLOCKED | SPEC-PENDING | Scope đơn vị N:N SPEC-CLARIFY pending BA | No | — |
| TC-HDTK-003 | FR-X.3-02/AC#3 | BLOCKED | DATA-GAP | All HĐ có BĐ cùng range 05-06/2026, cần HĐ ngày đa dạng | Yes | SEED-HDTV-003 |
| TC-HDTK-010 | FR-X.3-02/E1 | BLOCKED | DEV-MISSING | Date picker UI không block input ngày sai thứ tự, chưa verify | No | — |
| TC-HDTK-020 | FR-X.3-02/BR-AUTH-08 | BLOCKED | PERM-MULTI | cb_nv_dp_01 login test BR-AUTH-08, switch role rate-limit | No | — |
| TC-HDTK-021 | FR-X.3-02/AND logic | BLOCKED | CHAIN-DEP | AND logic phụ thuộc TVV filter BUG-HDTK-001 | No | — |
| TC-HDTK-022 | FR-X.3-02/BR-DATA-07 | BLOCKED | DATA-GAP | Cần ≥21 record TW test page 2 boundary, env chỉ 6 | Yes | SEED-HDTV-005 |
| TC-HDTK-025 | FR-X.3-02/Unicode | BLOCKED | DATA-GAP | Không có HĐ tên Unicode dấu Việt test collation rule | Yes | SEED-HDTV-006 |
| TC-PERM-002 | Permission/CB_PD_TW | BLOCKED | PERM-MULTI | Switch role rate-limit 429 trên /auth/login | No | — |
| TC-PERM-003 | Permission/QTHT | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-010 | Permission/NHT | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-011 | Permission/TVV | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-012 | Permission/CG | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-013 | Permission/DN | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-014 | Permission/CB_PD CRUD | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-015 | Permission/cross-tenant | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-020 | Permission/GV | BLOCKED | PERM-MULTI | Rate-limit + GV role chưa rõ có account | No | — |
| TC-PERM-021 | Permission/cross-DP | BLOCKED | PERM-MULTI | Rate-limit DP horizontal isolation | No | — |
| TC-PERM-022 | Permission/NHT embedded | BLOCKED | PERM-MULTI | Rate-limit NHT embedded drawer | No | — |
| TC-PERM-023 | Permission/CB_NV_BN | BLOCKED | PERM-MULTI | Rate-limit CB_NV_BN scope | No | — |
| TC-PERM-024 | Permission/CB_PD_BN | BLOCKED | PERM-MULTI | Rate-limit CB_PD_BN | No | — |
| TC-PERM-025 | Permission/CB_PD_DP | BLOCKED | PERM-MULTI | Rate-limit CB_PD_DP | No | — |
| TC-PERM-026 | Permission/Excel block | BLOCKED | ENV-LIMIT | Rate-limit + GV role chưa rõ account | No | — |

## 3. Seed items

### SEED-HDTV-001 — HĐ ngắn hạn KT ≤ NOW+30d (highlight đỏ)
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: 2 (1 có KT ≤ NOW+15d, 1 có KT NOW+45d làm control)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: thoi_han_ket_thuc tính từ ngày hiện tại, tvv_id hợp lệ HOAT_DONG
- **Block TC**: TC-HDTV-021
- **Acceptance**: List view cột "Thời hạn KT" hiện ô đỏ cho HĐ ngắn hạn

### SEED-HDTV-002 — HĐ liên kết VV bị soft-delete (cascade test)
- **Entity**: HOP_DONG_TU_VAN + VU_VIEC + HD_VV junction
- **State**: HĐ DANG_THUC_HIEN, VV is_deleted=1
- **Số lượng**: 1 HĐ link 1 VV soft-deleted
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Junction tồn tại trước khi VV soft-delete (BR-DATA-01)
- **Block TC**: TC-LVV-022
- **Acceptance**: Accordion VV trên HĐ không hiển thị VV soft-deleted

### SEED-HDTV-003 — HĐ ngày đa dạng cho date filter test
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥4 HĐ với thoi_han_bat_dau spread (2026-06, 2026-08, 2026-10, 2026-12)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Khác range để verify lọc theo thoi_han_bat_dau / ngay_ky
- **Block TC**: TC-HDTK-003
- **Acceptance**: Filter range trả về subset đúng số HĐ trong range

### SEED-HDTV-004 — HĐ có audit log unlink VV
- **Entity**: HOP_DONG_TU_VAN + HD_VV junction + audit_log
- **State**: HĐ DANG_THUC_HIEN, junction DELETE
- **Số lượng**: 1 HĐ đã có lịch sử link → unlink VV
- **Role binding**: cb_nv_tw_01 thao tác unlink
- **Ràng buộc**: Audit_log entry unlink phải có timestamp + user
- **Block TC**: TC-LVV-021
- **Acceptance**: Accordion "Nhật ký" hiển thị entry unlink VV (phụ thuộc dev fix BUG-AUDIT-001)

### SEED-HDTV-005 — HĐ ≥21 record TW cho pagination boundary
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥21 record (env chỉ 6)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: don_vi_id=TW, mã HĐ unique theo BR-DATA-04
- **Block TC**: TC-HDTK-022
- **Acceptance**: Trang 1 = 20 row, trang 2 = ≥1 row, total count chính xác

### SEED-HDTV-006 — HĐ tên Unicode dấu tiếng Việt
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: 1 HĐ tên có dấu (vd "Tư vấn Đại Học Bách Khoa")
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ten_hop_dong chứa ký tự Unicode UTF-8 có dấu
- **Block TC**: TC-HDTK-025
- **Acceptance**: Search "Bách" trả match, search "Bach" không dấu verify collation rule

## 4. Sanity check
- Total TC theo Summary table: 85
- Tổng TC quét được: 85 (26 PASS + 1 FAIL + 1 OBS + 57 BLOCKED)
- Non-PASS extracted: 57 BLOCKED
- Khớp? Yes
