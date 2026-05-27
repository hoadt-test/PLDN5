# Smoke Test Report — FR-V.II Chi trả Chi phí Tư vấn (FR-06)

- **Ngày chạy:** 2026-05-03
- **Target:** http://103.172.236.130:3000/
- **Runner:** Chrome DevTools MCP (headless 1920×1080, isolated contexts/role)
- **Module:** SCR-V.II-01 (Danh sách `/chi-tra/danh-sach`) + SCR-V.II-02 (Chi tiết `/chi-tra/:id`)
- **FR scope:** FR-V.II-01 → FR-V.II-13 (UC68–UC80)
- **SRS source:** `input/srs/srs-v3/srs-fr-06-chi-tra.md`
- **Cross-verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-03 (session `8e857f4e`) — confirm 3/4 nghi vấn ban đầu, loại 1 false positive (BR-AUTH-08 hành vi 404 đúng spec data scoping)
- **Rule:** SF (Spec-Faithful) + BR (Bug-Routed). Best-effort smoke trên data DB sẵn có (không có UI seed — FR-V.II-01 chỉ inbound LGSP).
- **Kết luận tổng:** **PARTIAL PASS** — UI structure OK, role/scope OK, nhưng **business calc (BR-CALC-01/02) và auto-calc UI (FR-V.II-05) sai nghiêm trọng** → block thực thi NĐ18/2026.

## Inventory data (env hiện có — verify Q1)

| State (SM-CHITRA) | TW count | DP count (cb_nv_dp_01) | Action button hiện | Quy mô |
|---|---:|---:|---|---|
| CHO_TIEP_NHAN | ~7-8 | có | Kiểm tra | mọi quy mô |
| DANG_KIEM_TRA | ~7-8 | có | Kiểm tra | mọi quy mô |
| YEU_CAU_BO_SUNG | ~6 | có | Kiểm tra | mọi quy mô |
| DANG_DANH_GIA | 8 | n/a | Đánh giá | toàn Siêu nhỏ |
| DANG_THAM_DINH | 8 | có | Thẩm định + Trình PD | mọi quy mô |
| CHO_PHE_DUYET | 8 | (rỗng) | (CB NV không có) / Phê duyệt + Từ chối (CB PD) | toàn Vừa |
| DA_DUYET | nhiều | có | Cập nhật TT | mọi quy mô |
| DA_THANH_TOAN | nhiều | có | (none) | mọi quy mô |
| TU_CHOI | nhiều | có | (none) | mọi quy mô |
| HUY | (chưa thấy) | (chưa thấy) | — | — |
| **Tổng (TW)** | **100** | **34 (DP-AG)** | | |

Có đủ data cho 8/10 trạng thái → smoke đầy đủ workflow. Không có HS HUY và không seeded HS với mức % chuẩn NĐ18 (toàn 80/60/40 sai chuẩn).

## Bảng trạm smoke

| # | Trạm | FR | Account | Expected | Actual | Kết quả | Evidence |
|---|------|----|----|----------|--------|---------|----------|
| S0 | Login + sidebar | auth | cb_nv_tw_01 / cb_pd_tw_01 / cb_nv_dp_01 / cb_pd_dp_01 / tvv_01 | OTP=666666 OK, sidebar có "Quản lý chi trả chi phí" với CB; TVV bị /403 | OK 4/5 (TVV → /403 đúng spec). Sidebar có entry chính xác. | PASS | S1, S6, S8 |
| S1 | SCR-V.II-01 cấu trúc | FR-V.II-02 | cb_nv_tw_01 | Heading + 5 tab + filter-bar (kw/state/quy mô/date) + Xuất Excel + Làm mới + 9 cột table + pagination | Đủ controls — **THIẾU cột Checkbox; THỪA cột "Mức HT %"; THIẾU breadcrumb** | PARTIAL — ghi BUG-006 | S1-list-tab-tat-ca |
| S1.1 | Tab "Chờ xử lý" filter | FR-V.II-02 | cb_nv_tw_01 | Filter 3 state (CHO_TIEP_NHAN+DANG_KIEM_TRA+YEU_CAU_BO_SUNG) | URL `?tab=CHO_XU_LY&page=1` + 26 mục đúng 3 state + nút "Kiểm tra" | PASS | (snapshot) |
| S1.2 | Tab "Đang đánh giá" | FR-V.II-02 | cb_nv_tw_01 | DANG_DANH_GIA + DANG_THAM_DINH | 16 mục, action "Đánh giá" / "Thẩm định" + "Trình PD" | PASS | (snapshot) |
| S1.3 | Tab "Chờ phê duyệt" CB NV | FR-V.II-02 | cb_nv_tw_01 | 8 HS, KHÔNG có action phê duyệt cho CB NV | Đúng — cột Hành động trống cho CB NV | PASS | S1-list-tab-cho-phe-duyet |
| S1.4 | Dropdown Trạng thái render | SCR-V.II-01 row #5 | cb_nv_tw_01 | 10 trạng thái SM-CHITRA | App render 10 (Chờ TN, Đang KT, YCBS, Đang ĐG, Đang TĐ, Chờ PD, Đã duyệt, Đã TT, Từ chối, **Từ chối TT**) — có "Từ chối TT" nhưng **thiếu HUY** | PARTIAL (SRS gap mismatch SM vs FR-V.II-13) | (snapshot) |
| S2 | SCR-V.II-02 header + stepper | FR-V.II-02 | cb_nv_tw_01 (HSCT000050) | Breadcrumb + Quay lại + Header card (Mã HS/Tên DN/Quy mô/Trạng thái/SLA) + 6-step Stepper | Đầy đủ trừ **THIẾU SLA badge** trên header card | PARTIAL — ghi BUG-007 | S2-detail-dang-kiem-tra |
| S2.1 | Accordion I (DN) read-only | row #5 | cb_nv_tw_01 | 9 fields DN từ DVC | App render 6/9 — thiếu dia_chi/sdt_fax_email/giay_cndkkd/nganh_nghe/nguoi_dai_dien/loai_hinh_dn | PARTIAL — ghi BUG-008 | S2 |
| S2.2 | Accordion II (TVV) read-only | row #6 | cb_nv_tw_01 | 9 fields TVV+VV từ DVC | App render 4/9 (Họ tên TVV/Mã TVV/Mã VV/Tiêu đề VV) — thiếu vu_viec_vuong_mac/thoi_diem_phat_sinh/to_chuc_hanh_nghe/dia_chi_tvv/sdt_tvv/so_ngay_hd_tvpl | PARTIAL — ghi BUG-008 | S2 |
| S3 | Section Kiểm tra (DANG_KIEM_TRA) | FR-V.II-03 | cb_nv_tw_01 (HSCT000050) | Title + Counter n/3 + Checklist 5 mục + Radio 3 outcome + Textarea ly_do (cond) + Button Xác nhận | Đủ tất cả; textarea Lý do hiện đúng khi click "Yêu cầu bổ sung" | PASS | S2 |
| S4 | Section Đánh giá (DANG_DANH_GIA) | FR-V.II-05 | cb_nv_tw_01 (HSCT000003 Siêu nhỏ) | Auto-calc 4 trường (muc_ho_tro/tran/da_chi/so_tien_duoc_duyet); Hiển thị rõ 3 thành phần MIN | Title + Tran 3M ✅ + Đã chi 0 ₫ ✅; **Mức hỗ trợ "—" KHÔNG auto-calc**; **Số tiền được duyệt "—"** không tính; **Công thức ghi chú thiếu so_tien_de_nghi** | **FAIL — BUG-003 + BUG-005** | S3-detail-dang-danh-gia |
| S5 | Section Phê duyệt CB PD | FR-V.II-12 | cb_pd_tw_01 (HSCT000005 Vừa CHO_PHE_DUYET) | Summary card + 2 nút Phê duyệt + Từ chối | Đủ 2 nút ✅; summary có DN/Quy mô/Phí/Số tiền ĐN; **Số tiền được duyệt "—"** (do BUG-003 upstream) | PASS (button hiện đúng); cascade BUG-003 | S5-detail-cho-phe-duyet-cbpd |
| S6 | Section Cập nhật TT (DA_DUYET) | FR-V.II-13 | cb_nv_tw_01 (HSCT000098 Siêu nhỏ) | Form so_tien_thuc_tra > 0 AND ≤ so_tien_duoc_duyet, Ngày TT (default hôm nay), Số biên nhận, Ghi chú, Button Cập nhật TT | Form đủ ✅; Ngày TT default 2026-05-03 ✅; spinbutton accept input nhưng aria valuemax=0 (metadata quirk, không enforce); **Số tiền được duyệt 7.872.000 ₫ vượt trần Siêu nhỏ 3M** | **FAIL — BUG-001** | S4-detail-da-duyet |
| S7 | BR-AUTH-08 cross-cấp | data scoping | cb_pd_dp_01 → URL HSCT000005 (TW) | App trả "Không tìm thấy hồ sơ chi trả" (data scoped at query layer) | Confirmed — DP không thấy HS TW | PASS (NotebookLM xác nhận đúng spec) | S7-cbpd-dp-cross-tw-blocked |
| S8 | BR-AUTH-08 list scope | FR-V.II-02 | cb_nv_dp_01 (STP-AG) | DP chỉ thấy HS thuộc đơn vị (vs TW 100) | DP thấy 34 HS — match dashboard 34 VV STP-AG | PASS | S6-list-cbnv-dp-scope-34 |
| S9 | TVV chặn /chi-tra/* | RBAC | tvv_01 | Sidebar không có entry, direct URL → /403 | Sidebar 4 entries (không có Chi trả) + /chi-tra/danh-sach → /403 ngay | PASS | S8-tvv-403-blocked |

## Bảng tổng calc bug (BUG-001) — verify trên 5 HS

| HS | Quy mô | Phí TV | Số tiền ĐN | App duyệt | SRS đúng = MIN(ĐN, Phí×%, Trần−ĐãChi) | Sai bao nhiêu |
|---|---|---:|---:|---:|---:|---|
| HSCT000098 | Siêu nhỏ | 5.900.000 | 9.840.000 | **7.872.000** | MIN(9.84M, 5.9M×100%=5.9M, 3M−0=3M) = **3.000.000** | +4.872M (vượt trần 2.6×) |
| HSCT000099 | Nhỏ | n/a | 9.920.000 | **5.952.000** | MIN(9.92M, ?×30%, 5M−?=5M) = **≤5.000.000** | +952K (vượt trần) |
| HSCT000095 | Siêu nhỏ | n/a | 9.600.000 | — (Từ chối) | n/a | n/a |
| HSCT000050 | Vừa | 3.500.000 | 6.000.000 | — (DANG_KIEM_TRA chưa duyệt) | n/a | — |
| HSCT000005 | Vừa | 1.250.000 | 2.400.000 | **— (CHO_PHE_DUYET không tính)** | MIN(2.4M, 1.25M×10%=125K, 10M) = **125.000** | thiếu hiển thị (BUG-003) |

App pattern: `so_tien_duoc_duyet = so_tien_de_nghi × muc_ho_tro_%` (sai BR-CALC-02 ở 2 chỗ: bỏ qua phi_tu_van factor + bỏ qua trần năm).

## Bảng tổng % bug (BUG-002) — quy mô vs % render

| App quy mô | App "Mức HT %" | SRS NĐ18/2026 | Khớp? |
|---|---|---|---|
| Siêu nhỏ | 80.00% | 100% (trần 3M) | ❌ Sai |
| Nhỏ | 60.00% | tối đa 30% (trần 5M) | ❌ Sai |
| Vừa | 40.00% | tối đa 10% (trần 10M) | ❌ Sai |

NotebookLM lưu ý: NĐ18/2026 đang ở trạng thái "🟡 Đề xuất — Chờ CĐT xác nhận" + ĐP có thể có biến thể. Tuy nhiên 80/60/40 không match NĐ55/2019 lẫn NĐ18/2026 lẫn TT64/2021 — cần CĐT clarify. Severity tạm rate **High** (chờ NĐ chính thức).

## Phần đã verify tốt

- **Auth + OTP 666666** cho 4 role CB (TW NV/PD + DP NV/PD): OK.
- **SCR-V.II-01:** 5 tab phân loại + filter + 100 HS + pagination 20/trang OK.
- **Tab filter URL state:** `?tab=CHO_XU_LY/DANG_DANH_GIA/CHO_PHE_DUYET&page=1` apply đúng filter (vs FR-V.I tab/dropdown filter bug — module này OK).
- **Action button per state:** Kiểm tra (CHO_TIEP_NHAN/DANG_KIEM_TRA/YEU_CAU_BO_SUNG) / Đánh giá (DANG_DANH_GIA) / Thẩm định + Trình PD (DANG_THAM_DINH) / Cập nhật TT (DA_DUYET) — render đúng theo state. CB NV không thấy nút Phê duyệt khi CHO_PHE_DUYET (đúng SRS row #27).
- **Section 3 Kiểm tra (FR-V.II-03):** Đầy đủ — Counter n/3, checklist 5 mục, radio 3 outcome, textarea conditional Lý do (hiện khi YCBS/Không đạt), button Xác nhận.
- **Section 6 Phê duyệt CB PD (FR-V.II-12):** CB PD TW thấy 2 nút Phê duyệt + Từ chối ✅ (khác hẳn FR-IV-07 BUG B1 trước đây — module này pass).
- **Section 7 Cập nhật TT (FR-V.II-13):** Form đầy đủ (Số tiền/Ngày TT/Biên nhận/Ghi chú); Ngày TT default hôm nay 2026-05-03.
- **BR-AUTH-08 data scoping:** TW thấy 100, DP thấy 34, DP cross-cấp truy cập TW → "Không tìm thấy" (đúng spec — NotebookLM xác nhận).
- **TVV chặn /chi-tra/\*:** Sidebar không có entry + direct URL → /403.
- **Stepper 6 bước** + breadcrumb chi tiết hoạt động đúng SRS row #4.
- **Conditional textarea ly_do:** Hiện đúng khi user click radio "Yêu cầu bổ sung" (SRS row #10).

## Exit decision

- **Chạy detail cases được:** FR-V.II-02 (danh sách), FR-V.II-03 (kiểm tra UI), FR-V.II-09 (thẩm định UI), FR-V.II-11 (trình PD), FR-V.II-12 (phê duyệt UI), FR-V.II-13 (cập nhật TT UI), BR-AUTH-08 scope, RBAC.
- **CHỜ FIX trước khi viết detail cases:**
  - **BUG-001 (Critical)** + **BUG-002 (High)** + **BUG-003 (High)** + **BUG-005 (Medium)** — tất cả liên quan calc engine FR-V.II-05 (đánh giá auto-calc) và FR-V.II-12 (số tiền duyệt). Detail cases cho 2 FR này sẽ vacuous nếu calc engine sai.
- **Skip không apply UI:** FR-V.II-01 (LGSP inbound API), FR-V.II-04 (LGSP outbound), FR-V.II-07 (DN gửi qua DVC), FR-V.II-08 (TVV nhận TB ở module Thông báo riêng), FR-V.II-10 (auto trigger system).

## Checklist cho dev fix tracking

- [ ] BUG-001 Critical: Enforce trần năm trong BR-CALC-02 + dùng phi_tu_van thay so_tien_de_nghi làm base
- [ ] BUG-002 High: Update mức % xuống chuẩn NĐ18/2026 (100/30/10) hoặc clarify với CĐT
- [ ] BUG-003 High: Auto-calc 4 trường evaluation panel khi mở HS DANG_DANH_GIA
- [ ] BUG-004 Medium: Generate mã HS theo `CT-{YYYYMMDD}-{SEQ}` thay vì `HSCT000xxx`
- [ ] BUG-005 Medium: Sửa text công thức ghi chú đầy đủ 3 thành phần MIN
- [ ] BUG-006 Medium: Bổ sung cột Checkbox + bỏ cột "Mức HT %" / hoặc update SRS
- [ ] BUG-007 Low: Render badge SLA trên header card chi tiết
- [ ] BUG-008 Low: Render đủ fields Accordion I + II
- [ ] BUG-009 Low: Render Section 8 Common + Timeline + File đính kèm

**Account dùng:** `cb_nv_tw_01` / `cb_pd_tw_01` / `cb_nv_dp_01` / `cb_pd_dp_01` / `tvv_01` — `Secret@123` — OTP=`666666` (fixed).
**App URL:** `http://103.172.236.130:3000`
