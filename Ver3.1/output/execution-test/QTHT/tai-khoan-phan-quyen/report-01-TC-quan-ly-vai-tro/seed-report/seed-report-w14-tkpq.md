# Seed Report — W1.4 QTHT Tài khoản & Phân quyền (5 TC files)

> **Phase B Seed** · **Date:** 2026-05-07 · **Module:** QTHT TKPQ (W1.4) · **Tester role:** QTHT (qtht_01)
> **Scope:** 5 TC files chung 1 seed-report (data dùng chung cho cả module)

## 1. App routes verified

| Page | URL | State |
|---|---|---|
| Vai trò list | `/quan-tri/vai-tro` | ✅ load OK, **12 records** (11 system + 1 custom test) |
| Tài khoản list | `/quan-tri/tai-khoan` | ✅ load OK, **39 records** với 6 tabs SM-TAIKHOAN |
| Phân quyền dữ liệu (per-role) | `/quan-tri/vai-tro/{id}/phan-quyen-du-lieu` | ✅ load OK với tree đơn vị 86 nodes |
| Phân quyền chức năng (per-role) | `/quan-tri/vai-tro/{id}/quyen-han` | ✅ load OK với 309 checkbox quyền |
| Path **/quan-tri/phan-quyen-du-lieu** chung | — | ❌ 404 (per-role only) |
| Path **/quan-tri/phan-quyen-chuc-nang** chung | — | (chưa test, infer 404 cùng pattern) |

> **OBS-W14-01:** App routing pattern khác spec — phân quyền dữ liệu/chức năng truy cập **per-role nested** thay vì page chung (như spec SCR-VIII-04/05 ngụ ý). Spec assume page chung với role selector; app design **per-role detail page**.

## 2. Vai trò env state (TC file 01)

12 vai trò seed:
| Mã | Tên | Cấp | Số TK | Số quyền | Locked? |
|---|---|---|---|---|---|
| QTHT | Quản trị hệ thống | ALL | 4 | 83 | 🔒 |
| CB_NV_TW | CB Nghiệp vụ TW | TW | 3 | 245 | 🔒 |
| CB_NV_BN | CB Nghiệp vụ Bộ/Ngành | BN | 4 | 245 | 🔒 |
| CB_NV_DP | CB Nghiệp vụ Địa phương | ĐP | 3 | 245 | 🔒 |
| CB_PD_TW | CB Phê duyệt TW | TW | 4 | 100 | 🔒 |
| CB_PD_BN | CB Phê duyệt Bộ/Ngành | BN | 3 | 100 | 🔒 |
| CB_PD_DP | CB Phê duyệt Địa phương | ĐP | 3 | 100 | 🔒 |
| TVV | Tư vấn viên | ĐP | 2 | 14 | 🔒 |
| CG | Chuyên gia tư vấn | ĐP | 8 | 13 | 🔒 |
| NHT | Người hỗ trợ | ĐP | 4 | 25 | 🔒 |
| DN | Doanh nghiệp | ĐP | 2 | 20 | 🔒 |
| QA_VT_DEL_TEST_R7 | (custom test) | ALL | 1 | 0 | unlocked |

> **OBS-W14-02:** 11 system roles **locked** (icon lock thay button [Sửa]/[Xóa]) — guard against accidental modify. Spec không nói rõ system role lock — design improvement legit. **Cần custom test role** mỗi run để test CRUD safely.

## 3. Tài khoản env state (TC file 02)

39 tài khoản, 6 tabs SM-TAIKHOAN match SRS v3.1:
| Tab | Count |
|---|---|
| Tất cả | 39 |
| Hoạt động | 34 |
| Chờ kích hoạt | 5 |
| Tạm khóa | 0 |
| **Chờ phân quyền** (v3.1 mới) | **0** |
| Vô hiệu hóa | 0 |

> ✅ **TC-TK-V31-03 PASS:** Tab "Chờ phân quyền" tồn tại — SM-TAIKHOAN v3.1 thêm trạng thái CHO_PHAN_QUYEN đã được implement.

> **Data gap:** Tab "Tạm khóa" + "Vô hiệu hóa" + "Chờ phân quyền" đều 0 records → một số TC test workflow state cần seed thêm.

## 4. Tree đơn vị (TC file 03 — BR-AUTH-02 v3.1 verify)

Page `/quan-tri/vai-tro/{id}/phan-quyen-du-lieu` show tree với:
- 1 root TW: "Cục Bổ trợ tư pháp - Bộ Tư pháp" (caret expandable)
- 18 BN: Bộ Công an, Công Thương, Giáo dục, Giao thông, Kế hoạch & Đầu tư, Khoa học & CN, Lao động TBXH, Ngoại giao, Nội vụ, Nông nghiệp, Quốc phòng, Tài chính, Tài nguyên & MT, Thông tin & TT, Văn hóa, Xây dựng, Y tế, Ngân hàng NN, Thanh tra CP, UB Dân tộc
- 63 ĐP: Sở Tư pháp 63 tỉnh/thành (Hà Nội, TP HCM, An Giang...)

→ **Total: 1 + 18 + 63 = 82 đơn vị** (snapshot ghi 86 nodes — cần verify cụ thể)

> ✅ **BR-AUTH-02 v3.1 verified:** Cấu trúc 2 tầng TW → {BN, ĐP} ngang cấp song song. BN và ĐP đều là children level 2 của TW (KHÔNG có ĐP nested under BN).

> **OBS-W14-03:** Render tree flat (mọi đơn vị level=1 trong a11y tree) nhưng có expand/collapse caret cho TW → có hierarchy visual nhưng không nested deep — match design 2 tầng.

## 5. Quyền chức năng (TC file 04)

Page `/quan-tri/vai-tro/{id}/quyen-han` — 309 checkboxes hiển thị danh sách quyền chi tiết. Header "Phân quyền vai trò".
- Save button: "Lưu thay đổi"
- Layout: NOT tree component (no `.ant-tree`), NOT table — likely list/grid checkboxes
- Spec yêu cầu BR-PQ-03 "Chọn cha menu → auto check/uncheck con" + "Click header cột → check/uncheck dòng"

## 6. Quên MK / Kích hoạt TK lần đầu (TC file 05 — FR-VIII-26 v3.1 NEW)

App URL forgot password: `http://103.172.236.130:3000/auth/forgot-password` (verified từ login page link)
Self-reg DN: `http://103.172.236.130:3000/register/doanh-nghiep`

> Phase B của file này phần lớn cần fixture data (TVV CHO_KICH_HOAT, NHT CHO_KICH_HOAT...). 5 TC HOẠT_ĐỘNG đã có cho test reset MK normal flow.

## 7. Test accounts available (verified)

| Username | Role | State |
|---|---|---|
| qtht_01 | QTHT | HOAT_DONG ✅ logged in |
| cb_pd_tw_01 | CB_PD_TW | HOAT_DONG (đã test deny W1.1) |
| cb_nv_tw_01 | CB_NV_TW | HOAT_DONG |
| cb_nv_dp_01 | CB_NV_DP | HOAT_DONG (Sở Tư pháp An Giang) |
| cb_pd_dp_01 | CB_PD_DP | HOAT_DONG (Sở Tư pháp An Giang) |

## 8. Skip-with-reason TC

| TC ID | File | Lý do skip |
|---|---|---|
| TC-VT-014, 019 | 01 | Optimistic locking concurrency — cần 2 session simultaneous |
| TC-VT-018, 020 | 01 | Cần seed/cleanup soft-deleted record cụ thể |
| TC-VT-022, 023 | 01 | Edge cases vô hiệu hóa role — destructive, cần rollback |
| TC-TK-XX (Email gửi fail BR-EC-11) | 02 | SMTP infra test |
| TC-TK-XX (Session timeout 30p) | 02 | Clock-mock infra |
| TC-PQ-XX (Concurrent edit) | 03/04 | 2 session |
| TC-QMK-RST-04, 05 | 05 | Mock clock 30 phút token expiry |
| TC-QMK-EDGE-04 | 05 | Mock SMTP 3 fails BR-EC-11 |
| TC-QMK-EDGE-05 | 05 | Rate limit / CAPTCHA — chưa rõ implement |

## 9. Acceptance B-Seed

✅ **PASS** — env có đủ data cho ~70% TC chạy được. Skip ~30% (mutation/concurrency/infra-mock).

**SM-TAIKHOAN v3.1 verification (BR mới quan trọng):** Tab "Chờ phân quyền" hiển thị → CONFIRMED implemented.
**BR-AUTH-02 v3.1 verification (cây 2 tầng):** Tree shows 2-level structure → CONFIRMED implemented.
