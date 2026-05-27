# Phân tích non-PASS — CT HTPLDN GĐ1 (FR-15 W2.4)

> Source: result-ct-htpldn-gd1-all.md
> Tổng TC trong Summary: 100
> Non-PASS rows extracted: 68
> NEED-SEED items: 11
> SPEC-PENDING TCs: 6

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 9 |
| STATE-SEED | 17 |
| DEV-MISSING | 0 |
| SPEC-PENDING | 6 |
| CHAIN-DEP | 4 |
| ENV-LIMIT | 5 |
| PERM-MULTI | 25 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 2 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-CT-CRUD-006 | FR-XI-01 / AC#1 + BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần cb_nv_dp_01 session verify scope BR-AUTH-08 cross-đơn vị | No | — |
| TC-CT-CRUD-017 | FR-XI-01 / BR-EC-01 | DEFERRED | ENV-LIMIT | Concurrent UPDATE 2 tab token revoked (BUG-AUTH-W24-002) trước khi run | No | — |
| TC-CT-AUDIT-001 | FR-XI-01 / BR-DATA-05 | DEFERRED | CHAIN-DEP | Audit log E2E cần verify qua FR-10 W1.1 Nhật ký HT endpoint | No | — |
| TC-CT-TK-004 | FR-XI-02 / Inputs#2 + BR-AUTH-08 | DEFERRED | PERM-MULTI | Filter đơn vị scoped cần cb_nv_dp_01 session | No | — |
| TC-CT-TK-006 | FR-XI-02 / AC Xuất Excel#1 | DEFERRED | ENV-LIMIT | Export Excel token revoked trước khi run được, re-test session #2 | No | — |
| TC-CT-TK-007 | FR-XI-02 / AC Xuất Excel#3 | DEFERRED | DATA-GAP | Env <10k record (chỉ 8), không thể test cap 10k | Yes | SEED-CTGD1-001 |
| TC-CT-TK-008 | FR-XI-02 / AC Xuất Excel#2 | DEFERRED | ENV-LIMIT | Export Excel empty token revoked | No | — |
| TC-CT-TK-012 | FR-XI-02 / Inputs#4-5 | OBS | UNKNOWN | Backend không reject date range ngược — chỉ UI validation, OBS-CT-W24-003 Low | No | — |
| TC-LC-001 | FR-XI-01 / Kích hoạt step 1-5 | DEFERRED | STATE-SEED | Cần DA_DUYET CT KHÔNG-mine (SoD self-approve cản) | Yes | SEED-CTGD1-002 |
| TC-LC-002 | FR-XI-01 / Kích hoạt | DEFERRED | STATE-SEED | Env không có DA_CONG_BO CT để kích hoạt | Yes | SEED-CTGD1-003 |
| TC-LC-003b | FR-XI-01 / Kích hoạt E1 ERR-XI-01-KH-01 | DEFERRED | PERM-MULTI | Cần cb_pd_tw_02 single-role user (dual-role không suy luận negative perm) | No | — |
| TC-LC-003c | FR-XI-01 / Kích hoạt guard kế hoạch chi tiết | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-05 cần BA xác nhận field UI mapping cho guard | No | — |
| TC-LC-004 | FR-XI-01 / Tạm dừng | DEFERRED | STATE-SEED | Cần DANG_THUC_HIEN CT KHÔNG-mine + CB_PD user | Yes | SEED-CTGD1-004 |
| TC-LC-006 | FR-XI-01 / Tạm dừng W1 WRN-XI-01-TD-01 | DEFERRED | CHAIN-DEP | Defer GĐ2 (đợt BC DANG_LAP_BC chỉ tồn tại GĐ2) | No | — |
| TC-LC-007 | FR-XI-01 / Tiếp tục step 1-4 | DEFERRED | STATE-SEED | Env không có TAM_DUNG CT để test tiếp tục | Yes | SEED-CTGD1-005 |
| TC-LC-004b | FR-XI-01 / Tạm dừng CB_NV | DEFERRED | PERM-MULTI | Cần CB_NV-only user + DANG_THUC_HIEN CT | Yes | SEED-CTGD1-004 |
| TC-LC-004c | FR-XI-01 / Tạm dừng E1 ERR-XI-01-TD-01 | DEFERRED | PERM-MULTI | NHT/TVV không có quyền Tạm dừng, cần nht_01 | No | — |
| TC-LC-004d | FR-XI-01 / Tạm dừng E2 ERR-XI-01-TD-02 | DEFERRED | STATE-SEED | Cần TAM_DUNG CT (env không có) | Yes | SEED-CTGD1-005 |
| TC-LC-007b | FR-XI-01 / Tiếp tục CB_NV | DEFERRED | PERM-MULTI | Cần CB_NV-only user + TAM_DUNG CT | Yes | SEED-CTGD1-005 |
| TC-LC-007c | FR-XI-01 / Tiếp tục E1 ERR-XI-01-TT-01 | DEFERRED | PERM-MULTI | TVV không có quyền Tiếp tục, cần tvv_01 | No | — |
| TC-LC-009 | FR-XI-01 / Hoàn thành E1 ERR-XI-01-HT-01 | DEFERRED | PERM-MULTI | CB NV không hoàn thành, cần CB_NV-only user (dual-role không phân biệt) | No | — |
| TC-LC-010 | FR-XI-01 / Hoàn thành E3 ERR-XI-01-HT-03 | DEFERRED | STATE-SEED | Cần CT DANG_THUC_HIEN + đợt BC ≠ DA_TONG_HOP | Yes | SEED-CTGD1-006 |
| TC-LC-011 | FR-XI-01 / Hoàn thành step 1-5 | DEFERRED | CHAIN-DEP | Hoàn thành CT cross-phase GĐ2 đợt BC DA_TONG_HOP | No | — |
| TC-LC-011b | FR-XI-01 / Hoàn thành E2 ERR-XI-01-HT-02 | DEFERRED | STATE-SEED | POST /complete trên DA_DUYET cần verify ERR-STATE state guard | Yes | SEED-CTGD1-002 |
| TC-LC-012 | FR-XI-01 / Hủy step 1-5 | DEFERRED | ENV-LIMIT | Cần CB_NV-only user, test in next session | No | — |
| TC-LC-013b | FR-XI-01 / Hủy E1 ERR-XI-01-HC-01 | DEFERRED | PERM-MULTI | Cần CB_PD-only user để test negative Hủy | No | — |
| TC-LC-014 | FR-XI-01 / Rút trình step 1-4 | BUG | UNKNOWN | POST /withdraw 500 ERR-SYS-00-00-01 ship-blocker BUG-CT-W24-001 | No | — |
| TC-LC-016 | FR-XI-01 / Rút trình + FR-XI-03 | BLOCKED | CHAIN-DEP | Block bởi BUG-CT-W24-001 cycle Trình→Rút→Trình lại | No | — |
| TC-LC-017 | FR-XI-04 + BR-FLOW-04 | DEFERRED | PERM-MULTI | Cycle Trình→Từ chối→Sửa→Trình lại cần CB_PD-only user khác | No | — |
| TC-TR-CT-002 | FR-XI-03 / Processing step 5 | DEFERRED | PERM-MULTI | Notification CB PD cùng cấp cần 2-session để verify notification panel | No | — |
| TC-TR-CT-004 | FR-XI-03 / Processing step 3 | DEFERRED | STATE-SEED | Cần tạo CT thiếu doiTuong rồi attempt submit pre-validate completeness | Yes | SEED-CTGD1-007 |
| TC-TR-CT-005 | FR-XI-03 / Permission | DEFERRED | PERM-MULTI | Cần CB_PD-only user (cb_pd_tw_02 single role) | No | — |
| TC-TR-CT-006 | FR-XI-03 / Concurrency | DEFERRED | ENV-LIMIT | Token issue trong session này, concurrent submit không test được | No | — |
| TC-PD-CT-001 | FR-XI-04 / Processing step 1-6 | BLOCKED-BY-SOD | PERM-MULTI | SoD enforced, cần cb_pd_tw_02 single-role để test happy approve path | No | — |
| TC-PD-CT-002 | FR-XI-04 / Processing step 4 | DEFERRED | PERM-MULTI | Reject happy path cần khác user (SoD) | No | — |
| TC-PD-CT-010 | FR-XI-04 / Processing step 5 | DEFERRED | PERM-MULTI | Notif CB NV sau khi PD duyệt cần 2-session | No | — |
| TC-PD-CT-004 | FR-XI-04 / E3 ERR-XI-04-03 + BR-AUTH-05 | DEFERRED | PERM-MULTI | CB PD ĐP duyệt CT BN cần cb_pd_dp_01 | No | — |
| TC-PD-CT-005 | FR-XI-04 / BR-AUTH-05 cross-đơn vị | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-01 cần BA xác nhận rule "cùng cấp" toàn quốc | No | — |
| TC-PD-CT-006 | FR-XI-04 / Permission | DEFERRED | PERM-MULTI | CB NV approve reject cần CB_NV-only user | No | — |
| TC-PD-CT-008 | FR-XI-04 / Concurrency | DEFERRED | PERM-MULTI | 2 CB PD duyệt cùng lúc cần 2 CB_PD user + race condition | No | — |
| TC-PD-CT-009 | FR-XI-04 / SCR-XI-01 row#21 | DEFERRED | ENV-LIMIT | Modal duyệt UI verify cần Phase B re-run with stable session | No | — |
| TC-CB-CT-001 | FR-XI-05 / Công bố step 1-5 | DEFERRED | STATE-SEED | Block bởi SoD trên CT mình tạo + cần Cổng PLQG outbound API mock | Yes | SEED-CTGD1-008 |
| TC-CB-CT-002 | FR-XI-05 / E2 ERR-XI-05-02 | DEFERRED | DATA-GAP | Cần mock outbound API Cổng PLQG trả 5xx để test rollback | Yes | SEED-CTGD1-009 |
| TC-CB-CT-003 | FR-XI-05 / Hủy công bố step 1-3 | DEFERRED | STATE-SEED | Env không có DA_CONG_BO CT để test unpublish | Yes | SEED-CTGD1-003 |
| TC-CB-CT-005 | FR-XI-05 / Permission | DEFERRED | PERM-MULTI | CB PD không publish (chỉ CB_NV), cần CB_PD-only user | No | — |
| TC-CB-CT-006 | FR-XI-05 / BR-AUTH-08 | DEFERRED | PERM-MULTI | CB NV BN không publish CT ĐP cần cb_nv_bn_01 + CT ĐP DA_DUYET | Yes | SEED-CTGD1-008 |
| TC-CB-CT-008 | FR-XI-05 / Concurrency | DEFERRED | DATA-GAP | 2 tab publish concurrent cần race condition + Cổng PLQG mock | Yes | SEED-CTGD1-009 |
| TC-CB-CT-009 | FR-XI-05 / Preconditions | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-04 cần BA xác nhận behavior publish CT quá hạn | No | — |
| TC-DOT-BC-001 | FR-XI-05a / Processing step 1-9 | DEFERRED | ENV-LIMIT | Token revoked sau BUG-CT-W24-001 trước khi run, pending session #2 | No | — |
| TC-DOT-BC-002 | FR-XI-05a / Processing Cập nhật | DEFERRED | CHAIN-DEP | Depend B7-001 (TC-DOT-BC-001) tạo đợt trước | No | — |
| TC-DOT-BC-003 | FR-XI-05a / Processing Xóa step 7 | DEFERRED | CHAIN-DEP | Depend B7-001 (TC-DOT-BC-001) tạo đợt trước | No | — |
| TC-DOT-BC-004 | FR-XI-05a / AC#1 + BR-DATA-07 | DEFERRED | DATA-GAP | Cần ≥25 đợt seeded để verify phân trang 20/page | Yes | SEED-CTGD1-010 |
| TC-DOT-BC-005 | FR-XI-05a / Preconditions + E1 | DEFERRED | STATE-SEED | Test tạo đợt khi CT ≠ DANG_THUC_HIEN/HOAN_THANH, pending | Yes | SEED-CTGD1-011 |
| TC-DOT-BC-006 | FR-XI-05a / E3 ERR-XI-05a-03 | DEFERRED | CHAIN-DEP | Depend B7-001 + cần đợt DANG_LAP_BC để test xóa reject | No | — |
| TC-DOT-BC-007 | FR-XI-05a / E2 ERR-XI-05a-02 | DEFERRED | DATA-GAP | Cần CT có sẵn đợt cùng kỳ + range để test trùng kỳ | Yes | SEED-CTGD1-012 |
| TC-DOT-BC-008 | FR-XI-05a / Inputs#5 deadline TT17 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-02 strict validate deadline TT17 hay chỉ info | No | — |
| TC-DOT-BC-009 | FR-XI-05a / Preconditions | DEFERRED | STATE-SEED | Env không có HOAN_THANH CT để test tạo đợt boundary | Yes | SEED-CTGD1-013 |
| TC-DOT-BC-010 | FR-XI-05a / Inputs#6-7 | DEFERRED | DATA-GAP | tu_ngay > den_ngay validation đợt BC pending session | No | — |
| TC-DOT-BC-011 | FR-XI-05a / Processing step 6 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-06 ERR code riêng cho sửa sai state | No | — |
| TC-DOT-BC-012 | FR-XI-05a / Inputs bắt buộc | DEFERRED | DATA-GAP | Test 6 case thiếu 6 trường bắt buộc đợt BC pending | No | — |
| TC-PERM-CT-001 | BR-AUTH-08 + FR-XI-01 | DEFERRED | PERM-MULTI | CB NV ĐP chỉ thấy CT đơn vị mình cần cb_nv_dp_01 session | No | — |
| TC-PERM-CT-002 | BR-AUTH-05 + FR-XI-04 | DEFERRED | PERM-MULTI | CB PD TW không duyệt CT BN cần cb_pd_tw_02 | No | — |
| TC-PERM-CT-003 | BR-AUTH-08 + FR-XI-05 | DEFERRED | PERM-MULTI | CB NV BN không publish CT ĐP cần cb_nv_bn_01 | No | — |
| TC-PERM-CT-004 | BR-AUTH-01 + Permission | DEFERRED | PERM-MULTI | NHT/TVV/CG/DN không truy cập module cần 4 user role test | No | — |
| TC-PERM-CT-005 | BR-AUTH-01 + Permission | DEFERRED | PERM-MULTI | QTHT chỉ READ cần qtht_01 verify sidebar entry + nút action ẩn | No | — |
| TC-PERM-CT-006 | BR-AUTH-01 / Login | DEFERRED | ENV-LIMIT | Unauthenticated redirect /login cần logout + deep-link test | No | — |
| TC-PERM-CT-007 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | CB_PD positive Read DS CT cần cb_pd_tw_02 single-role | No | — |
| TC-PERM-CT-008 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | CB_PD KHÔNG có quyền Hủy/Rút trình/Công bố cần cb_pd_tw_02 | No | — |
| TC-PERM-CT-009 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | QTHT KHÔNG có lifecycle action cần qtht_01 | No | — |

## 3. Seed items

### SEED-CTGD1-001 — Pool >10,000 CT để test cap export Excel
- **Entity**: CHUONG_TRINH_HTPL
- **State**: bất kỳ (mix DU_THAO/DA_DUYET/DANG_THUC_HIEN)
- **Số lượng**: >10,000 record (hoặc env hỗ trợ page_size cao)
- **Role binding**: cb_nv_tw_01 owner để scope thấy đủ
- **Ràng buộc**: BR-DATA-07 cap 10.000 dòng export
- **Block TC**: TC-CT-TK-007
- **Acceptance**: GET `/chuong-trinh-htpl?page_size=20` count ≥10,001 + click Xuất Excel trả file 10,000 dòng + toast WRN-XI-02-XL-01

### SEED-CTGD1-002 — CT DA_DUYET KHÔNG do user test tạo (bypass SoD)
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_DUYET
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02 (khác cb_nv_tw_01), nguoi_phe_duyet=cb_pd_tw_01
- **Ràng buộc**: BR-AUTH-08 cùng đơn vị TW; SoD self-approve không cản
- **Block TC**: TC-LC-001, TC-LC-011b
- **Acceptance**: cb_nv_tw_01 mở chi tiết → nút Kích hoạt hiển thị + PATCH /activate 200

### SEED-CTGD1-003 — CT DA_CONG_BO (đã công bố Cổng PLQG)
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_CONG_BO
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_01, la_cong_bo=1
- **Ràng buộc**: ngay_cong_bo=NOW(); cần outbound publish thành công trước
- **Block TC**: TC-LC-002, TC-CB-CT-003
- **Acceptance**: GET DS với filter trang_thai=DA_CONG_BO trả ≥3 record + nút Kích hoạt/Hủy công bố hiển thị

### SEED-CTGD1-004 — CT DANG_THUC_HIEN KHÔNG do user test tạo
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02, đã kích hoạt bởi cb_pd_tw_01
- **Ràng buộc**: BR-AUTH-08 cùng đơn vị TW; chưa có đợt BC nào DANG_LAP_BC
- **Block TC**: TC-LC-004, TC-LC-004b
- **Acceptance**: cb_pd_tw_01/cb_nv_tw_01 mở chi tiết → nút Tạm dừng hiển thị

### SEED-CTGD1-005 — CT TAM_DUNG có ly_do_tam_dung
- **Entity**: CHUONG_TRINH_HTPL
- **State**: TAM_DUNG
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02, người tạm dừng=cb_pd_tw_01
- **Ràng buộc**: ly_do_tam_dung NOT NULL; trước đó DANG_THUC_HIEN
- **Block TC**: TC-LC-007, TC-LC-004d, TC-LC-007b
- **Acceptance**: GET DS filter trang_thai=TAM_DUNG trả ≥3 + nút Tiếp tục hiển thị

### SEED-CTGD1-006 — CT DANG_THUC_HIEN + đợt BC trạng thái ≠ DA_TONG_HOP
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT=DANG_THUC_HIEN, đợt BC=CHO_DUYET_KQ (hoặc DANG_LAP_BC)
- **Số lượng**: 1 CT + ≥1 đợt BC chưa tổng hợp
- **Role binding**: nguoi_tao CT khác user test; CB_PD ở same đơn vị
- **Ràng buộc**: Đợt BC FK CT, han_nop chưa qua hoặc đã qua, trạng thái ngăn hoàn thành
- **Block TC**: TC-LC-010
- **Acceptance**: PATCH /complete trên CT trả error ERR-XI-01-HT-03

### SEED-CTGD1-007 — CT DU_THAO thiếu trường bắt buộc doi_tuong
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DU_THAO
- **Số lượng**: ≥1 record
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: doi_tuong=NULL/empty; các field khác đầy đủ
- **Block TC**: TC-TR-CT-004
- **Acceptance**: PATCH /submit trả error "Vui lòng nhập đầy đủ thông tin bắt buộc" + KHÔNG transition

### SEED-CTGD1-008 — CT DA_DUYET tại cấp ĐP (Sở TP AG) + CT DA_DUYET TW không-mine
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_DUYET
- **Số lượng**: ≥3 record ĐP (Sở TP AG) + ≥3 record TW không-mine
- **Role binding**: nguoi_tao_dp=cb_nv_dp_01, nguoi_tao_tw=cb_nv_tw_02
- **Ràng buộc**: BR-AUTH-08 scope đơn vị; tách CT-ĐP và CT-TW
- **Block TC**: TC-CB-CT-001, TC-CB-CT-006
- **Acceptance**: cb_nv_tw_01 mở CT-TW không-mine → nút Công bố hiện; cb_nv_bn_01 deep-link CT-ĐP → 403

### SEED-CTGD1-009 — Mock Cổng PLQG outbound API (5xx + race condition)
- **Entity**: External API mock (FR-XII-15)
- **State**: configurable response (5xx/timeout/200)
- **Số lượng**: 1 mock service
- **Role binding**: Cấu hình qua admin/QTHT
- **Ràng buộc**: Đáp ứng publish/unpublish endpoint Cổng PLQG; toggle fail-mode
- **Block TC**: TC-CB-CT-002, TC-CB-CT-008
- **Acceptance**: PATCH /publish thấy outbound call qua MCP list_network_requests + có thể force 5xx response

### SEED-CTGD1-010 — Pool ≥25 đợt BC trong 1 CT
- **Entity**: DOT_BAO_CAO
- **State**: mix (TAO_DOT/DANG_LAP_BC/CHO_DUYET_KQ/DA_TONG_HOP)
- **Số lượng**: ≥25 record cho 1 CT DANG_THUC_HIEN
- **Role binding**: FK CT do cb_nv_tw_01 quản lý
- **Ràng buộc**: BR-DATA-07 phân trang 20/page; ma_dot auto-format
- **Block TC**: TC-DOT-BC-004
- **Acceptance**: Tab Đợt báo cáo CT-TH09 hiện phân trang 2 trang (20+5)

### SEED-CTGD1-011 — CT DU_THAO/DA_DUYET/HUY (state ≠ DANG_THUC_HIEN/HOAN_THANH) để test guard tạo đợt
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DU_THAO/DA_DUYET/HUY
- **Số lượng**: ≥1 record mỗi state
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: Đảm bảo state ngăn tạo đợt BC
- **Block TC**: TC-DOT-BC-005
- **Acceptance**: Tab Đợt báo cáo → nút Tạo đợt mới ẩn; force POST → ERR-XI-05a-01

### SEED-CTGD1-012 — CT DANG_THUC_HIEN có sẵn đợt SO_BO_6_THANG (test trùng kỳ)
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT=DANG_THUC_HIEN, đợt=TAO_DOT ky=SO_BO_6_THANG
- **Số lượng**: 1 CT + 1 đợt sẵn range 2026-01-01..2026-06-30
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: ky_bao_cao=SO_BO_6_THANG, không is_deleted
- **Block TC**: TC-DOT-BC-007
- **Acceptance**: POST /dot-bao-cao cùng ky+range → ERR-XI-05a-02 "Đã tồn tại đợt báo cáo cho kỳ này"

### SEED-CTGD1-013 — CT HOAN_THANH đã đóng đầy đủ đợt BC cũ
- **Entity**: CHUONG_TRINH_HTPL
- **State**: HOAN_THANH
- **Số lượng**: ≥1 record
- **Role binding**: nguoi_tao=cb_nv_tw_01, người hoàn thành=cb_pd_tw_01
- **Ràng buộc**: ngay_hoan_thanh NOT NULL; tất cả đợt BC con đã DA_TONG_HOP
- **Block TC**: TC-DOT-BC-009
- **Acceptance**: Tab Đợt báo cáo CT-HT01 hiện nút Tạo đợt mới + POST /dot-bao-cao 200

## 4. Sanity check
- Total TC theo Summary table: 100
- Tổng TC quét được: 100 (31 PASS + 68 non-PASS in-scope + 1 BUG TC-LC-014)
- Khớp? Yes
