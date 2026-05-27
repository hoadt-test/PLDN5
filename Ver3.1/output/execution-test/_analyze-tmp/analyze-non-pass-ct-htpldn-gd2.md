# Phân tích non-PASS — CT HTPLDN GĐ2 (FR-15 W5.1)

> Source: result-ct-htpldn-gd2-all.md
> Tổng TC trong Summary: 73
> Non-PASS rows extracted: 59
> NEED-SEED items: 11
> SPEC-PENDING TCs: 10

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 9 |
| STATE-SEED | 24 |
| DEV-MISSING | 0 |
| SPEC-PENDING | 10 |
| CHAIN-DEP | 3 |
| ENV-LIMIT | 7 |
| PERM-MULTI | 6 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 0 |

## 2. Chi tiết TC non-PASS
| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-LBC-002 | SM-DOT-BC guard "Đợt đã hoàn chỉnh" | SPEC-CLARIFY | SPEC-PENDING | SRS guard mơ hồ, không định nghĩa fields BẮT BUỘC. SPEC-CLARIFY-CT-GD2-01 chờ BA. | No | — |
| TC-LBC-003 | FR-XI-06 Inputs auto-fill | PARTIAL | ENV-LIMIT | UI tab logout chặn verify form so_lieu/nhan_xet rỗng. API auto-fill đã OK. | No | — |
| TC-LBC-011 | BR-AUTH-08 + BR-AUTH-01 | BLOCKED | PERM-MULTI | Cần login nht_01 verify 403. Session friction token revoke 1-2 phút. | No | — |
| TC-LBC-012 | SM-DOT-BC idempotency double-click | PARTIAL | ENV-LIMIT | Click 2 lần UI chưa verify do tab logout. BE race protection inferred. | No | — |
| TC-LBC-013 | SM-KH-CTHTPL guard CT TAM_DUNG | BLOCKED | DATA-GAP | Env không có CT TAM_DUNG có đợt BC TAO_DOT. SPEC-CLARIFY-CT-GD2-06 open. | Yes | SEED-CTGD2-001 |
| TC-BC-002 | FR-XI-06 biểu mẫu 21b | BLOCKED | DATA-GAP | Env chỉ có MAU_21A. Cần seed đợt BC bieuMauSuDung=MAU_21B. | Yes | SEED-CTGD2-002 |
| TC-BC-003 | FR-XI-06 biểu mẫu CA_HAI | BLOCKED | DATA-GAP | Env không có đợt CA_HAI. Cần seed đợt BC bieuMauSuDung=CA_HAI. | Yes | SEED-CTGD2-003 |
| TC-BC-004 | FR-XI-06 nhan_xet optional | PARTIAL | ENV-LIMIT | Verify đầu session PATCH 200 OK; UI verify đầy đủ không thực hiện được. | No | — |
| TC-BC-005 | FR-XI-06 gợi ý số liệu | BLOCKED | DATA-GAP | Cascade VV HOAN_THANH + chi trả DA_DUYET không có. SPEC-CLARIFY-CT-GD2-03 open. | Yes | SEED-CTGD2-004 |
| TC-BC-010 | FR-XI-06 ERR-XI-06-01 | BLOCKED | STATE-SEED | Cần đợt mới với BC soLieuTongHop=null. DOT-1-2 đã có data. | Yes | SEED-CTGD2-005 |
| TC-BC-011 | SM-BC BC ≠ DU_THAO/TU_CHOI | BLOCKED | STATE-SEED | Cần BC ở CHO_PHE_DUYET test read-only. DOT-1-2 đã transition DA_DUYET_KQ. | Yes | SEED-CTGD2-006 |
| TC-BC-012 | FR-XI-06 nhan_xet >5000 ký tự | BLOCKED | ENV-LIMIT | UI counter chưa verify. Test API direct 5001 ký tự chưa exec. | No | — |
| TC-BC-013 | BR-EC-13 XSS sanitize nhan_xet | DEFERRED | ENV-LIMIT | XSS sanitize cần UI render. Tab UI logout chặn verify. | No | — |
| TC-BC-014 | BR-EC-01 concurrent edit | DEFERRED | ENV-LIMIT | Race condition 2 tab simul + timing — defer. | No | — |
| TC-BC-015 | FR-XI-06 boundary số liệu lớn | BLOCKED | ENV-LIMIT | PATCH large number trong soLieuTongHop chưa exec. | No | — |
| TC-BC-016 | FR-XI-06 auto-save | DEFERRED | SPEC-PENDING | SRS không nói explicit auto-save; UI verify cần tab Đợt báo cáo. | No | — |
| TC-TPD-002 | FR-XI-07 AC#1 read-only | DEFERRED | ENV-LIMIT | UI tab logout chặn verify form read-only sau Trình. | No | — |
| TC-TPD-003 | FR-XI-07 gửi TB CB PD cùng cấp | DEFERRED | ENV-LIMIT | MCP không capture POST /notifications trong session. Async queue. | No | — |
| TC-TPD-010 | FR-XI-07 ERR-XI-07-01 | BLOCKED | STATE-SEED | Cần BC soLieuTongHop=null ở DANG_LAP_BC. Phụ thuộc BUG-CT-GD2-001 fix. | Yes | SEED-CTGD2-005 |
| TC-TPD-012 | BR-AUTH-08 khác đơn vị | BLOCKED | PERM-MULTI | Cần login cb_nv_dp_02 (Sở TP BG) test cross-đơn vị. Session friction. | No | — |
| TC-TPD-013 | FR-XI-07 idempotency 2 lần Trình | PARTIAL | ENV-LIMIT | Verify gián tiếp pattern khác có ERR-VAL-SYS. Không exec direct. | No | — |
| TC-TPD-014 | FR-XI-07 network failure rollback | DEFERRED | ENV-LIMIT | Intercept /submit-bc fail 500 cần Network throttling/MCP override. | No | — |
| TC-PD-BC-003 | SM-DOT-BC từ chối happy path | BLOCKED | STATE-SEED | Cần đợt thứ 2 ở CHO_DUYET_KQ test reject path. DOT-1-2 đã DA_DUYET_KQ. | Yes | SEED-CTGD2-006 |
| TC-PD-BC-004 | FR-XI-07a postcondition sửa + trình lại | BLOCKED | CHAIN-DEP | Cycle Trình → Từ chối → Sửa → Trình lại. Phụ thuộc TC-PD-BC-003 setup. | No | — |
| TC-PD-BC-011 | FR-XI-07a ERR-XI-07a-02 | BLOCKED | STATE-SEED | Cần đợt CHO_DUYET_KQ test reject lyDoTuChoi="". Seed gap. | Yes | SEED-CTGD2-006 |
| TC-PD-BC-012 | FR-XI-07a ERR-XI-07a-03 cấp khác | BLOCKED | STATE-SEED | Cần đợt ĐP CHO_DUYET_KQ. cb_nv_dp_01 phải trình trước. | Yes | SEED-CTGD2-007 |
| TC-PD-BC-013 | BR-AUTH-05 cùng cấp ĐP cross-đơn vị | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-02 cùng cấp "cùng đơn vị" chưa rõ. Pending BA. | Yes | SEED-CTGD2-007 |
| TC-PD-BC-014 | BR-EC-13 XSS ly_do_tu_choi | DEFERRED | ENV-LIMIT | Render escape cần UI banner "Bị từ chối" — tab logout chặn. | No | — |
| TC-PD-BC-015 | FR-XI-07a ly_do >5000 ký tự | BLOCKED | SPEC-PENDING | SRS không explicit max length lyDoTuChoi. SPEC-CLARIFY-CT-GD2-07 open. | No | — |
| TC-PD-BC-016 | FR-XI-07a audit dual entry | DEFERRED | CHAIN-DEP | Audit log table 2 entries verify cần navigate /quan-tri/audit-log + filter. | No | — |
| TC-GTW-001 | SM-DOT-BC DA_DUYET_KQ → DA_GUI_TW | BLOCKED | STATE-SEED | Cần đợt ĐP DA_DUYET_KQ end-to-end. Login cb_nv_dp_01 + cb_pd_dp_01. | Yes | SEED-CTGD2-008 |
| TC-GTW-002 | FR-XI-08 TW thấy BC vừa gửi | BLOCKED | CHAIN-DEP | Phụ thuộc TC-GTW-001. | No | — |
| TC-GTW-003 | FR-XI-08 happy từ BN | BLOCKED | STATE-SEED | Đợt BN DA_DUYET_KQ (cb_nv_bn_01 + cb_pd_bn_01) cần seed. | Yes | SEED-CTGD2-009 |
| TC-GTW-012 | FR-XI-08 idempotency 2 lần Gửi | PARTIAL | STATE-SEED | Inferred state ≠ DA_DUYET_KQ. Cần đợt DA_DUYET_KQ ĐP/BN verify direct. | Yes | SEED-CTGD2-008 |
| TC-GTW-013 | FR-XI-08 network failure | DEFERRED | ENV-LIMIT | Không có evidence intercept POST /gui-tw 500 trong report. | No | — |
| TC-GTW-014 | FR-XI-08 notification scope | BLOCKED | STATE-SEED | Notification scope verify cần BN/ĐP flow + capture. | Yes | SEED-CTGD2-008 |
| TC-TH-001 | SM-DOT-BC DA_GUI_TW → DA_TONG_HOP | BLOCKED | STATE-SEED | Cần ≥2 BC từ BN/ĐP daGuiTw=true cùng kỳ chưa tổng hợp. | Yes | SEED-CTGD2-010 |
| TC-TH-002 | FR-XI-09 DS BC từ BN/ĐP phân trang | PARTIAL | STATE-SEED | Endpoint /tong-hop trả 1 entry; cần ≥25 BC DA_GUI_TW verify phân trang 20/page. | Yes | SEED-CTGD2-010 |
| TC-TH-003 | FR-XI-09 auto-SUM | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-05 formula SUM/max/min/text chưa định nghĩa. Cần ≥2 BC. | Yes | SEED-CTGD2-010 |
| TC-TH-004 | FR-XI-09 CB NV chỉnh sửa SUM | BLOCKED | CHAIN-DEP | Cần sau Tổng hợp lưu rồi CHỈNH SỬA via PATCH /chinh-sua-tong-hop. | No | — |
| TC-TH-005 | FR-XI-09 xuất Excel TT17 | BLOCKED | STATE-SEED | Cần BC tổng hợp đã lưu. Endpoint /export tồn tại. | Yes | SEED-CTGD2-011 |
| TC-TH-006 | FR-XI-09 xuất Word TT17 | BLOCKED | STATE-SEED | Tương tự Excel — cần BC tổng hợp đã lưu. | Yes | SEED-CTGD2-011 |
| TC-TH-010 | FR-XI-09 ERR-XI-09-01 không chọn BC | PARTIAL | ENV-LIMIT | Schema verify chưa exec POST /tong-hop baoCaoIds:[]. | No | — |
| TC-TH-012 | FR-XI-09 WRN-XI-09-01 schema khác version | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-04 cơ chế nhận diện "mẫu cũ" chưa rõ. | No | — |
| TC-TH-013 | BR-EC-19 batch >100 BC | BLOCKED | DATA-GAP | Cần seed >100 BC DA_GUI_TW — không feasible. | No | — |
| TC-TH-014 | BR-DATA-06 1 BC boundary min | BLOCKED | STATE-SEED | Cần BC từ BN/ĐP DA_GUI_TW. | Yes | SEED-CTGD2-010 |
| TC-TH-015 | FR-XI-09 cross-kỳ | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-08 tổng hợp cross-kỳ block hay cho phép — pending BA. | No | — |
| TC-TH-016 | FR-XI-09 đợt DA_TONG_HOP idempotency | PARTIAL | STATE-SEED | Verify gián tiếp; cần đợt DA_TONG_HOP + đợt DA_GUI_TW mới đồng thời. | Yes | SEED-CTGD2-010 |
| TC-TH-017 | FR-XI-09 xuất file DRY-RUN | DEFERRED | SPEC-PENDING | Behavior unclear preview pre-Lưu. UI verify cần form. | No | — |
| TC-TH-018 | BR-EC-12 pagination guard | DEFERRED | ENV-LIMIT | Pagination guard [1,100] UI verify chưa thực hiện. | No | — |
| TC-TH-019 | FR-XI-09 loai=TONG_HOP_TW field gap | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-09 entity BAO_CAO_CT_HTPL không có column loai. Pending BA. | No | — |
| TC-PERM-001 | Matrix CB_NV scope đơn vị | OBS | PERM-MULTI | Không verify được CB NV ĐP scope; chỉ test được TW oversight all. | No | — |
| TC-PERM-003 | Matrix QTHT read-only | DEFERRED | PERM-MULTI | Chưa login qtht_01 verify read-only mọi state. | No | — |
| TC-PERM-010 | Matrix NHT/TVV/CG/DN/GV block | BLOCKED | PERM-MULTI | Chưa login đủ 5 role test 403 module. | No | — |
| TC-PERM-012 | Matrix BN/ĐP không Tổng hợp | BLOCKED | PERM-MULTI | Chưa login DP/BN test 403 /tong-hop-tw. | No | — |
| TC-PERM-013 | Matrix DN/GV không thấy module | BLOCKED | PERM-MULTI | Chưa login dn_03 + gv_03 test 403 + sidebar. | No | — |
| TC-PERM-014 | Matrix session expired | DEFERRED | ENV-LIMIT | Session timeout 1-2 phút verify implicit; mid-action simulate khó cleanly. | No | — |
| TC-PERM-015 | Matrix TK TAM_KHOA active session | BLOCKED | DATA-GAP | Cần admin lock TK cb_nv_dp_03.trang_thai=TAM_KHOA qua DB seed. | No | — |
| TC-PERM-016 | Matrix CB_PD_BN positive | BLOCKED | STATE-SEED | cb_pd_bn_03 approve BC BN cùng đơn vị. Cần seed BN CHO_DUYET_KQ. | Yes | SEED-CTGD2-009 |

## 3. Seed items

### SEED-CTGD2-001 — CT TAM_DUNG có đợt BC TAO_DOT
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT.trang_thai=TAM_DUNG có ≥1 DOT_BAO_CAO ở trang_thai=TAO_DOT (đợt tạo trước khi CT tạm dừng)
- **Số lượng**: 1 CT TAM_DUNG + 1 đợt BC TAO_DOT linked
- **Role binding**: cb_nv_tw_01 (TW) login drill-down
- **Ràng buộc**: Đợt BC TAO_DOT chưa transition; CT từng DANG_THUC_HIEN rồi chuyển TAM_DUNG
- **Block TC**: TC-LBC-013
- **Acceptance**: GET /chuong-trinhs?trangThai=TAM_DUNG ≥1 + nested có đợt BC TAO_DOT

### SEED-CTGD2-002 — Đợt BC MAU_21B
- **Entity**: DOT_BAO_CAO
- **State**: trang_thai=DANG_LAP_BC, bieuMauSuDung=MAU_21B
- **Số lượng**: ≥1 đợt riêng (KHÔNG ghi đè DOT-1-2 MAU_21A)
- **Role binding**: cb_nv_dp_01 (Sở TP AG) hoặc cb_nv_tw_01
- **Ràng buộc**: CT đang DANG_THUC_HIEN, kỳ + tu/den_ngay hợp lệ
- **Block TC**: TC-BC-002
- **Acceptance**: GET /dot-bao-caos?bieuMauSuDung=MAU_21B ≥1

### SEED-CTGD2-003 — Đợt BC CA_HAI
- **Entity**: DOT_BAO_CAO
- **State**: trang_thai=DANG_LAP_BC, bieuMauSuDung=CA_HAI
- **Số lượng**: ≥1 đợt
- **Role binding**: cb_nv_tw_01 login
- **Ràng buộc**: Đợt tạo mới với cả 2 schema 21a + 21b render
- **Block TC**: TC-BC-003
- **Acceptance**: GET /dot-bao-caos?bieuMauSuDung=CA_HAI ≥1

### SEED-CTGD2-004 — Cascade VV HOAN_THANH + Chi trả DA_DUYET cùng kỳ
- **Entity**: VU_VIEC + CHI_TRA (cross-module W3.2 + W4.2)
- **State**: ≥3 VV HOAN_THANH + ≥2 CHI_TRA DA_DUYET cùng kỳ với đợt BC test
- **Số lượng**: 3 VV + 2 CHI_TRA
- **Role binding**: cb_nv_tw_01 mở form gợi ý số liệu
- **Ràng buộc**: Cùng don_vi + cùng kỳ tu/den_ngay đợt BC; mapping cột BR-XI chưa rõ
- **Block TC**: TC-BC-005
- **Acceptance**: GET /bao-cao có trường gợi ý auto-fill từ VV/CHI_TRA count + SUM

### SEED-CTGD2-005 — Đợt DANG_LAP_BC + BC soLieuTongHop=null
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: Đợt DANG_LAP_BC, BC tạo via /start nhưng chưa PATCH soLieuTongHop
- **Số lượng**: ≥1 đợt mới riêng (không reuse DOT-1-2)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BC.so_lieu_tong_hop=null/empty, KHÔNG có /submit-bc lần nào
- **Block TC**: TC-BC-010, TC-TPD-010
- **Acceptance**: GET /bao-cao-cts/{id} → soLieuTongHop=null + dotBaoCao.trangThai=DANG_LAP_BC

### SEED-CTGD2-006 — Đợt CHO_DUYET_KQ + BC CHO_PHE_DUYET (TW)
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: Đợt CHO_DUYET_KQ, BC CHO_PHE_DUYET; CB NV TW đã trình
- **Số lượng**: ≥2 đợt riêng (1 cho TC-BC-011, 1 cho test reject TC-PD-BC-003/011)
- **Role binding**: cb_nv_tw_01 trình, cb_pd_tw_01 sắp duyệt
- **Ràng buộc**: BC đầy đủ so_lieu/nhan_xet, chưa duyệt/từ chối
- **Block TC**: TC-BC-011, TC-PD-BC-003, TC-PD-BC-011
- **Acceptance**: GET /dot-bao-caos?trangThai=CHO_DUYET_KQ ≥2

### SEED-CTGD2-007 — Đợt ĐP CHO_DUYET_KQ (cross-đơn vị)
- **Entity**: DOT_BAO_CAO ĐP
- **State**: 1 đợt Sở TP AG CHO_DUYET_KQ + 1 đợt khác đơn vị test cross-tenant
- **Số lượng**: 2 đợt ĐP (Sở TP AG + Sở TP BG) CHO_DUYET_KQ
- **Role binding**: cb_nv_dp_01 (AG) trình; cb_pd_tw_01 + cb_pd_dp_02 (BG) test deny
- **Ràng buộc**: don_vi_id khác nhau; cấp ĐP
- **Block TC**: TC-PD-BC-012, TC-PD-BC-013
- **Acceptance**: GET /dot-bao-caos?cap=DP&trangThai=CHO_DUYET_KQ ≥2 (2 don_vi_id khác nhau)

### SEED-CTGD2-008 — Đợt ĐP DA_DUYET_KQ end-to-end
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL ĐP
- **State**: Đợt DA_DUYET_KQ (BC DA_DUYET), daGuiTw=false, sẵn sàng [Gửi lên TW]
- **Số lượng**: ≥2 đợt ĐP (Sở TP AG) DA_DUYET_KQ
- **Role binding**: cb_nv_dp_01 trình, cb_pd_dp_01 duyệt, cb_nv_dp_01 Gửi TW
- **Ràng buộc**: Đủ chuỗi DANG_LAP_BC → CHO_DUYET_KQ → DA_DUYET_KQ
- **Block TC**: TC-GTW-001, TC-GTW-012, TC-GTW-014
- **Acceptance**: GET /dot-bao-caos?cap=DP&trangThai=DA_DUYET_KQ&daGuiTw=false ≥2

### SEED-CTGD2-009 — Đợt BN DA_DUYET_KQ + CHO_DUYET_KQ
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL BN
- **State**: 1 đợt BN DA_DUYET_KQ (cho Gửi TW) + 1 đợt BN CHO_DUYET_KQ (cho approve BN)
- **Số lượng**: 2 đợt BN (Bộ KH&ĐT) khác state
- **Role binding**: cb_nv_bn_01 trình, cb_pd_bn_01 + cb_pd_bn_03 duyệt
- **Ràng buộc**: cap=BN cùng đơn vị Bộ KH&ĐT
- **Block TC**: TC-GTW-003, TC-PERM-016
- **Acceptance**: GET /dot-bao-caos?cap=BN trả ≥2 state distinct

### SEED-CTGD2-010 — ≥25 BC ĐP/BN DA_GUI_TW cùng kỳ chưa tổng hợp
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: daGuiTw=true, đợt DA_GUI_TW (chưa DA_TONG_HOP), cùng kỳ SO_BO_NAM 2026
- **Số lượng**: ≥25 BC từ multiple đơn vị BN+ĐP (mix Sở TP AG/BG + Bộ KH&ĐT)
- **Role binding**: cb_nv_tw_01 (TW) tổng hợp
- **Ràng buộc**: Cùng kỳ; KHÔNG đã DA_TONG_HOP; SUM cột số liệu có giá trị
- **Block TC**: TC-TH-001, TC-TH-002, TC-TH-003, TC-TH-014, TC-TH-016
- **Acceptance**: GET /dot-bao-caos/tong-hop?daGuiTw=true&kyBaoCao=SO_BO_NAM ≥25

### SEED-CTGD2-011 — BC tổng hợp TONG_HOP_TW đã lưu
- **Entity**: BAO_CAO_CT_HTPL (loai=TONG_HOP_TW)
- **State**: Đã tổng hợp từ ≥2 BC, đã PATCH số liệu auto-SUM, lưu thành công
- **Số lượng**: ≥1 BC tổng hợp DA_DUYET hoặc DU_THAO
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: Source là SEED-CTGD2-010; có /tong-hop POST 200 trước đó
- **Block TC**: TC-TH-005, TC-TH-006
- **Acceptance**: GET /bao-cao-ct/tong-hop/{id} 200 + export?format=xlsx|docx 200

## 4. Sanity check
- Total TC theo Summary table: 73
- Tổng TC quét được: 73 (14 PASS + 8 PARTIAL + 36 BLOCKED + 13 DEFERRED + 1 SPEC-CLARIFY + 1 OBS)
- Non-PASS extracted: 59 (= 73 - 14 PASS)
- Khớp? Yes
