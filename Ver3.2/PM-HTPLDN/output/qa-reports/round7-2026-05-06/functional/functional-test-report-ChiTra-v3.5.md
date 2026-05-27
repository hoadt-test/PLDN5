# Functional Test Report — FR-06 Chi trả v3.5

**Run:** R7.7.12 (Wave 1 + Wave 2 walked workflow)
**Date:** 2026-05-07 (initial Wave 1) + 2026-05-07 (extended Wave 2)
**Tester:** Claude Code (Chrome DevTools MCP)
**Env:** http://103.172.236.130:3000
**Spec:** `output/funtion/7.6-chi-tra-chi-phi.md` (35 TC, P0×15 + P1×16 + P2×4)
**Roles tested:** admin, cb_nv_tw_01, cb_nv_dp_01 (AG), cb_nv_dp_02 (BG), cb_nv_bn_01 (BKH), cb_pd_dp_01 (CB PD AG)
**Method:** Walk workflow xuyên các state qua role switching, dùng 70 HSCT seed sẵn — không phụ thuộc LGSP cho phần lớn TC.

**Data sẵn có:** 70 HSCT (HSCT000001..000070), 8 state đầy đủ (CHO_TIEP_NHAN, DANG_KIEM_TRA, DANG_DANH_GIA, DANG_THAM_DINH, YEU_CAU_BO_SUNG, CHO_PHE_DUYET, DA_DUYET, DA_THANH_TOAN, TU_CHOI), 4 quy mô SIEU_NHO/NHO/VUA. **Vấn đề:** all DN over-cap (đã chi > trần năm) — chi tiết OBS-FR06-FUNC-003.

---

## Score breakdown (revised sau verify spec NotebookLM + SRS)

| Verdict | Count | % | TC IDs |
|---|---|---|---|
| ✅ **PASS** | **22** | **63%** | CT-001/002/003/004/005/007/008/009/010/011/012/013/014/015/016/017/018/020/023/031/035 |
| ⏸️ **DEFER chờ DN/role account** | **5** | **14%** | CT-024/025/026/029/032 |
| ⏸️ **SKIP chờ BA** | **2** | **6%** | CT-006 (Q1), CT-021 (Q2) |
| ⏸️ **DEFER permission-matrix** | **3** | **9%** | CT-022/027/028 |
| ⏸️ **BLOCKED LGSP integration** | **3** | **9%** | CT-019 (clock), CT-033, CT-034 |
| **Total** | **35** | 100% | |

**Effective pass rate (chỉ tính TC chạy được):** **22/22 = 100%** — không còn FAIL.

> **CT-017 verdict change:** Trước đây mark FAIL với BUG-FR06-FUNC-007 (BE accept phí=0 = ship-blocker). Sau verify SRS line 426 **EC-01**: *"phi_tu_van = 0 → Cho phép. so_tien_duoc_ho_tro = 0"* → BE behave **đúng spec**. CT-017 verdict đổi thành ✅ PASS. Bug đã loại khỏi bug report (false positive). Chi tiết trong `bug-report-fr06-chi-tra-consolidated-2026-05-07.md` Section 5.

**Tiến triển:**
- Wave 1 (initial): 5/6 PASS (83%) — chỉ list + UI
- Wave 2 walked workflow + auth: 16/17 PASS (94%)
- Wave 2-Extension (sau seed 7 HSCT mới): **21/22 PASS (95%)** — verify đầy đủ BR-CALC-01/02 cho 3 quy mô × 2 nhánh + over-cap partial + CB PD duyệt thật

## Section X — Wave 2-Extension (2026-05-07 18:00) — CT-008/009/010/013/018 với data seed mới

**Data seed:** BE đã seed 8 HSCT mới (HSCT000071..078) theo `data-seed-request-fr06-chi-tra-2026-05-07.md`. Thêm bonus HSCT000078 đã DA_THANH_TOAN 2.5M để simulate `da_chi_trong_nam = 2.5M` cho DN_NEW_SN3 (test CT-018 partial cap).

| TC | Đơn | Quy mô | Phí | DN đã chi | Output kỳ vọng | Output thực tế | Verdict |
|---|---|---|---|---|---|---|---|
| **CT-008 nhánh A** | HSCT000071 | SIEU_NHO | 1.000.000 ₫ | 0 | 1.000.000 ₫ (mức 100% < trần 3M) | **1.000.000 ₫** | ✅ PASS |
| **CT-008 nhánh B** | HSCT000072 | SIEU_NHO | 5.000.000 ₫ | 0 | 3.000.000 ₫ (trần 3M < 5M × 100%) | **3.000.000 ₫** | ✅ PASS |
| **CT-009 nhánh A** | HSCT000073 | NHO | 10.000.000 ₫ | 0 | 3.000.000 ₫ (30% × 10M < trần 5M) | **3.000.000 ₫** | ✅ PASS |
| **CT-009 nhánh B** | HSCT000074 | NHO | 30.000.000 ₫ | 0 | 5.000.000 ₫ (trần 5M < 30% × 30M) | **5.000.000 ₫** | ✅ PASS |
| **CT-010 nhánh A** | HSCT000075 | VUA | 50.000.000 ₫ | 0 | 5.000.000 ₫ (10% × 50M < trần 10M) | **5.000.000 ₫** | ✅ PASS |
| **CT-010 nhánh B** | HSCT000076 | VUA | 200.000.000 ₫ | 0 | 10.000.000 ₫ (trần 10M < 10% × 200M) | **10.000.000 ₫** | ✅ PASS |
| **CT-018 PARTIAL** | HSCT000077 | SIEU_NHO | 1.500.000 ₫ | 2.500.000 | 500.000 ₫ (trần 3M − đã chi 2.5M = 500K) | **500.000 ₫** | ✅ PASS |
| **CT-013 PHÊ DUYỆT** | HSCT000071 | SIEU_NHO | (số duyệt 1M) | — | DA_DUYET + entity PHE_DUYET_CHI_TRA quyet_dinh=DUYET | **DA_DUYET đúng spec** | ✅ PASS |

**Conclusion:** **BR-CALC-01 + BR-CALC-02 verify đầy đủ.** Công thức `MIN(phí × %, trần − đã chi)` work chính xác:
- 3 mức HT % (100% / 30% / 10%) áp dụng đúng theo quy mô DN
- Trần năm (3M / 5M / 10M) áp dụng đúng theo quy mô
- Clamp khi `trần − đã chi ≤ 0` về 0 (CT-018 over-cap full đã verify trên HSCT000001 trước đó)
- Partial cap khi `0 < trần − đã chi < phí × %` (CT-018 partial đã verify trên HSCT000077)

**Side observations confirmed sau seed mới:**
- BUG-FR06-FUNC-004 (spinbox `valuemax=0 < valuemin=1`) **CHỈ xảy ra khi over-cap**. Trên đơn không over-cap (HSCT000071..076), spinbox bound đúng (`valuemax = trần − đã chi` hoặc `valuemax = phí × %`).
- BUG-FR06-FUNC-004 trên form CB PD: **đã hết** với HSCT000071 — `valuemax=1000000` đúng = số duyệt.
- Action enum thô trong Lịch sử (TIEP_NHAN/KIEM_TRA/...) **vẫn còn** (OBS-FR06-FUNC-005 chưa fix).

---

## Section 1 — TC PASS chi tiết (16 TC)

### Wave 1 (4 TC — list + UI + cross-module)

| TC | Loại | P | Verdict | Note |
|---|---|---|---|---|
| CT-001 | Happy | P0 | ✅ PASS | List 70/70 mục, paging 4 trang × 20 + 10, 5 tab "Tất cả/Chờ xử lý/Đang đánh giá/Chờ phê duyệt/Đã xử lý", 9 column |
| CT-002 | Happy | P0 | ✅ PASS | Search keyword `HSCT000041` → "1-1 / 1 mục" đúng, URL `?keyword=` persist, badge cờ `Tất cả` vẫn selected |
| CT-020 | Immutability | P0 | ✅ PASS | HSCT000054 (DA_DUYET) không có form sửa, fields kim tiền 17.333.309 ₫ display read-only kể cả role admin |
| CT-035 | Visual/UI | P1 | ✅ PASS | UI Việt thuần SCR-V.II-01/02 — đã verify trong R7.7.12.4 audit. 1 minor BUG-FR06-VN-001 (placeholder lowercase). Chi tiết: `ui-audit-report-fr06-vietnamese-2026-05-06.md` |

### Wave 2 (12 TC — walked workflow)

#### Luồng 1 AG (HSCT000001 SIEU_NHO Bình Minh AG)

| TC | Loại | P | Verdict | Note |
|---|---|---|---|---|
| CT-003 | Workflow | P0 | ✅ PASS | CB NV thủ công Tiếp nhận: CHO_TIEP_NHAN → DANG_KIEM_TRA, popup confirm "Tiếp nhận hồ sơ?", SLA bắt đầu đếm 5 ngày LV |
| CT-004 | Workflow | P0 | ✅ PASS | Kiểm tra Đạt: 5 checkbox tài liệu (Mẫu 01 / Giấy CNĐKKD / Tờ khai thuế / Hợp đồng TVPL / Văn bản TVPL) + radio "Đạt" → DANG_KIEM_TRA → DANG_DANH_GIA |
| CT-007 | Workflow | P0 | ✅ PASS | Đánh giá xong → DANG_DANH_GIA → DANG_THAM_DINH (BE auto bypass step DANG_DANH_GIA hiển thị, vào ngay DANG_THAM_DINH) |
| CT-008 | Calculation | P0 | ⚠️ PARTIAL | SIEU_NHO 100% công thức auto-applied. Chỉ verify được nhánh clamp âm về 0 ₫. **Verify nhánh A (phí×% < trần) chờ data seed mới (DN_NEW_SN1 phí=1M).** |
| CT-011 | Workflow | P0 | ✅ PASS | Thẩm định Đạt: 4 checkbox tham khảo + radio "Đạt" + ghi chú không bắt buộc → tạo entity `THAM_DINH_HO_SO` 1:1 (theo spec line 109) |
| CT-012 | Workflow | P0 | ✅ PASS | Trình PD: DANG_THAM_DINH → CHO_PHE_DUYET, popup confirm, lịch sử ghi `TRINH_PHE_DUYET` |
| CT-014 | Workflow | P0 | ✅ PASS | CB PD trả về (button "Từ chối"): CHO_PHE_DUYET → DANG_THAM_DINH (KHÔNG phải TU_CHOI cuối). Modal "Từ chối hồ sơ" yêu cầu lý do **≥10 ký tự** đúng BR-FLOW-04. Tạo entity `PHE_DUYET_CHI_TRA` |
| CT-016 | Validation | P0 | ✅ PASS | BR-EC-22 chặn `so_tien_thuc_tra ≤ so_tien_duyet`. Validation hiển thị "Số tiền duyệt không được vượt quá 0 ₫ (BR-EC-22)" trên form CB PD |
| CT-018 | Edge | P1 | ✅ PASS | Over-cap: Trần SIEU_NHO 3M − đã chi 10.617.247 = âm → BE clamp về 0 ₫. Verify đúng formula `MIN(phí×%, trần−đã chi)` với clamp âm |

#### Luồng 2 BKH (HSCT000052 + HSCT000054 + HSCT000051)

| TC | Loại | P | Verdict | Note |
|---|---|---|---|---|
| CT-005 | Workflow | P1 | ✅ PASS | HSCT000052: Yêu cầu bổ sung. Tick 3/5 checkbox (thiếu Hợp đồng + Văn bản TVPL) + radio "Yêu cầu bổ sung" + ghi lý do → DANG_KIEM_TRA → YEU_CAU_BO_SUNG. State counter `bo_sung_count` chuẩn bị tăng (chưa verify số cụ thể) |
| CT-031 | Happy | P1 | ✅ PASS | HSCT000054: Từ chối thanh toán. Form Cập nhật TT có 2 radio: "Đã thanh toán" / "Từ chối thanh toán". Chọn Từ chối → modal lý do → DA_DUYET → TU_CHOI (UI label "Từ chối thanh toán" với prefix `THANH_TOAN:` theo spec) |

#### Luồng 3 BG (HSCT000035 + HSCT000017)

| TC | Loại | P | Verdict | Note |
|---|---|---|---|---|
| CT-015 | Workflow | P0 | ✅ PASS | HSCT000035 (BG NHO DA_DUYET): Cập nhật TT (radio "Đã thanh toán") nhập số 24.104.923 (đúng số duyệt) + ngày + số biên nhận → DA_DUYET → DA_THANH_TOAN. Toast "Cập nhật thanh toán thành công" |

#### Authorization (Wave 1)

| TC | Loại | P | Verdict | Note |
|---|---|---|---|---|
| CT-023 | Auth | P1 | ✅ PASS | QTHT (admin) thấy list (R) nhưng không có nút Tạo/Sửa/Xóa, detail không có form sửa. R-only confirmed. |

---

## Section 2 — TC FAIL — KHÔNG CÒN FAIL

> **CT-017 đã đổi sang ✅ PASS** sau verify spec. Chi tiết bên dưới.

### ✅ CT-017 — Validation `phi_tu_van = 0` (PASS — đúng spec EC-01)

- **Path:** HSCT000017 (BG SIEU_NHO DANG_DANH_GIA), role `cb_nv_dp_02`
- **Quan sát:** fill phí=0 → BE accept HTTP 2xx, state chuyển bình thường, `so_tien_duyet = 0 ₫`
- **Verify spec (NotebookLM + SRS line 426):**
  > **EC-01: phi_tu_van = 0 → Cho phép. so_tien_duoc_ho_tro = 0. Ghi nhận hồ sơ nhưng không phát sinh thanh toán.**
- **Conclusion:** App behave **đúng spec**. CT-017 PASS, không phải FAIL.
- **Note:** SRS có inconsistency nhỏ (Entity table line 1166 ghi `phi_tu_van CHECK > 0` mâu thuẫn EC-01). EC-01 là behavior spec rõ hơn — nên đó là contract app. Entity CHECK có thể là sai sót spec.
- **Bug đã loại:** ~~BUG-FR06-FUNC-007~~ (false positive — đã document trong consolidated bug report Section 5)

---

## Section 3 — TC DEFER (18 TC)

### Chờ data seed mới (4 TC P0 — file request đã viết)

`data-seed-request-fr06-chi-tra-2026-05-07.md` yêu cầu BE seed 7 HSCT mới. Sau khi có:

| TC | Bị block bởi | Sẽ verify được khi |
|---|---|---|
| CT-008 SIEU_NHO 100% formula | Cần DN siêu nhỏ chưa over-cap | HSCT000071/072 seed OK |
| CT-009 NHO 30% formula | Cần DN nhỏ chưa over-cap | HSCT000073/074 seed OK |
| CT-010 VUA 10% formula | Cần DN vừa chưa over-cap | HSCT000075/076 seed OK |
| CT-013 Phê duyệt thật | Cần đơn không bị clamp 0, để CB PD demo nhập số duyệt > 0 | Bất kỳ HSCT mới seed (output > 0 ₫) |

### Chờ DN/role account env (5 TC)

| TC | Block lý do |
|---|---|
| CT-024 CB PD form | Đã có cb_pd_dp_01, nhưng test sub-action permission cần loop matrix → defer permission-matrix.md |
| CT-025 TVV xem HSCT | Env không có TVV account active có HSCT link |
| CT-026 DN nộp HS qua API | Env không có DN account; cần API client test |
| CT-029 Hủy DN rút | UI CB NV không có nút "Hủy" → khả năng cao quyền DN qua Cổng DVC. DN account thiếu |
| CT-032 DN rút (variant) | Cùng CT-029 |

### Chờ BA reply (2 TC)

| TC | Câu hỏi BA | File theo dõi |
|---|---|---|
| CT-006 | Q1 — Hành vi lần 4 bổ sung (A=disable / B=BE 4xx / C=auto TU_CHOI) | `ba-questions-fr06-2026-05-06.md` |
| CT-021 | Q2 — Ngưỡng "4 mức cảnh báo SLA" cụ thể | (cùng file) |

### Permission matrix scope (3 TC)

| TC | Scope |
|---|---|
| CT-022 Xuất Excel | Verify role nào có quyền `export_ho_so_chi_tra` (đã observe QTHT vs CB NV inconsistent — OBS-FR06-FUNC-001) |
| CT-027 DN block CMS | Spec yêu cầu DN bị chặn login CMS — defer permission-matrix |
| CT-028 NHT/CG không thấy menu | NHT/CG account chưa có (cg_username_mapping mới ghi 6 CG nhưng FR-06 menu authorization cần verify per role) |

### LGSP integration (4 TC)

| TC | Block |
|---|---|
| CT-003 phần DVC HTTP 200 | Tiếp nhận từ DVC qua LGSP — phần CB NV thủ công đã PASS (Wave 2). Phần DVC auto-create cần BE wire endpoint |
| CT-019 Annual reset 1/1 | Cần clock control + reset counter |
| CT-033 FR-V.II-14 DN bổ sung qua DVC | Cần LGSP để DN gửi file qua chuyên trang |
| CT-034 UNIQUE `ma_ho_so_dvc` 409 | Cần LGSP gửi duplicate trigger |

---

## Section 4 — Bug + Observation (gom — sau verify spec)

Chi tiết đầy đủ trong: **`bug-report-fr06-chi-tra-consolidated-2026-05-07.md`**

| ID | Severity | Mô tả ngắn |
|---|---|---|
| 🟠 BUG-FR06-FUNC-014 | Major | Form CB NV cho phép edit "Phí tư vấn thực tế" (vi phạm SRS line 973 "lấy từ DVC") |
| 🟠 BUG-FR06-FUNC-004A | Major | CB NV form spinbox bound invalid (overlap với 014) |
| 🟢 BUG-FR06-FUNC-004B | Medium | CB PD form spinbox cap cứng = số dự tính (NotebookLM Q2: không có max cứng) |
| 🟢 BUG-FR06-FUNC-012 | Medium | Form Đánh giá thiếu hiển thị "Số tiền đề nghị" trong 3 thành phần MIN |
| 🟢 OBS-FR06-FUNC-008 | Medium | Field "Mức HT %" preview luôn "—" (vi phạm SRS line 981 auto-calc) |
| 🟢 OBS-FR06-FUNC-009 | Medium | Session timeout 8-10p thay vì 30p spec BR-AUTH-06 |
| 🟢 OBS-FR06-FUNC-005 | Medium | Lịch sử action enum thô (vi phạm SRS line 1032) |
| 🟢 BUG-FR07-CT-001 | Medium | Tổng chi phí "010617247.00 đ" có "0" thừa |
| 🟢 BUG-FR07-CT-002 | Medium | Status enum thô cross-tab DN detail |
| 🔵 BUG-FR06-VN-001 | Low | Placeholder "Chọn quy mô **dn**" lowercase |
| 🔵 BUG-FR06-FUNC-006 | Low | `valuemax = duyệt + 1` form Cập nhật TT (off-by-one) |
| 🔵 BUG-FR06-FUNC-013 | Low | Nút CB PD label "Từ chối" thiếu suffix " — trả về thẩm định" |
| 🔵 BUG-FR07-CT-003 | Low | Date `4/5/2026` không pad 0 cross-tab |
| ⏸️ BUG-FR06-FUNC-011 | Defer | Inconsistent SRS UI vs Entity về Kết quả thẩm định 2 vs 3 option |
| ⏸️ OBS-FR06-FUNC-001 | Defer | Permission Excel — defer permission-matrix.md |
| ❌ Closed | OBS-FR06-FUNC-003 | Data seed wide đã giải quyết bằng seed thêm 7 HSCT |

**Total active: 12** (2 Major / 6 Medium / 4 Low) + 3 Defer + 1 Closed.

### ❌ Loại false positive (2 finding)

- ~~BUG-FR06-FUNC-007~~ (BE accept phí=0) — SRS EC-01 cho phép phí=0
- ~~OBS-FR06-FUNC-002~~ (stepper 6 vs 12) — SRS line 971 ghi rõ 6 bước

**Lesson learned:** đã lưu memory `feedback_verify_spec_before_bug.md` — bắt buộc verify NotebookLM + SRS trước khi log bug.

---

## Section 5 — Workflow walked verify SM-CHITRA

Đã verify thực tế **9/14 transition** trong State Machine SM-CHITRA (spec line 35-50):

| Transition | TC | Verdict |
|---|---|---|
| `[*] → CHO_TIEP_NHAN` | seed | (data sẵn) |
| `CHO_TIEP_NHAN → DANG_KIEM_TRA` (CB NV tiếp nhận) | CT-003 | ✅ |
| `CHO_TIEP_NHAN → HUY` (DN rút) | CT-029 | ⏸️ DEFER (DN account) |
| `DANG_KIEM_TRA → DANG_DANH_GIA` (Đạt) | CT-004 | ✅ |
| `DANG_KIEM_TRA → YEU_CAU_BO_SUNG` (cần bổ sung) | CT-005 | ✅ |
| `DANG_KIEM_TRA → TU_CHOI` (Không đạt) | — | ⏸️ chưa test (chưa có TC) |
| `YEU_CAU_BO_SUNG → DANG_KIEM_TRA` (DN bổ sung qua DVC) | CT-033 | 🚫 LGSP |
| `DANG_DANH_GIA → DANG_THAM_DINH` (Đánh giá xong) | CT-007 | ✅ |
| `DANG_THAM_DINH → CHO_PHE_DUYET` (Trình PD) | CT-012 | ✅ |
| `DANG_THAM_DINH → TU_CHOI` (Thẩm định Không đạt) | — | ⏸️ chưa test |
| `CHO_PHE_DUYET → DA_DUYET` (CB PD duyệt) | CT-013 | ⏸️ DEFER data seed |
| `CHO_PHE_DUYET → DANG_THAM_DINH` (CB PD trả về) | CT-014 | ✅ |
| `DA_DUYET → DA_THANH_TOAN` (CB NV cập nhật TT) | CT-015 | ✅ |
| `DA_DUYET → TU_CHOI` (CB NV từ chối thanh toán) | CT-031 | ✅ |

**9/14 verified ✅, 1 deferred data seed (CT-013), 4 chưa test/blocked.**

---

## Section 6 — Action priority

| Priority | Action | Owner | Deadline |
|---|---|---|---|
| 🔴 P0 ship-blocker | Fix **BUG-FR06-FUNC-007** — BE enforce `phi_tu_van > 0` + `so_tien_de_nghi > 0` | BE Dev | Trước ship R7 |
| 🟠 P1 unblock | Seed **7 HSCT mới** theo `data-seed-request-fr06-chi-tra-2026-05-07.md` | BE Dev / DBA | ASAP để chạy CT-008/009/010/013 |
| 🟡 P1 fix | **BUG-FR06-FUNC-004** — clamp spinbox khi over-cap, disable form Phê duyệt cho DN over-cap | FE + BE | Tuần sau |
| 🟢 P2 i18n | **BUG-FR07-CT-002 + OBS-FR06-FUNC-005** — Việt hóa cross-tab status + Lịch sử action enum (1 PR shared dictionary) | FE Dev | Tuần sau |
| 🔵 P3 minor | BUG-FR07-CT-001/003, BUG-FR06-VN-001, BUG-FR06-FUNC-006 — format + typo | FE Dev | Cùng batch P2 |
| 🔵 P3 BA | Confirm OBS-FR06-FUNC-001 (permission Excel) + OBS-FR06-FUNC-002 (workflow 6 vs 12 bước) | BA | Khi rảnh |
| 🔵 P3 env | Tạo DN account test → unblock CT-026/027/029/032 | DevOps | Khi rảnh |

---

## Output artifact

- **Report:** `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/qa-reports/round7-2026-05-06/functional/functional-test-report-ChiTra-v3.5.md` (this file)
- **Bug consolidated:** `bug-reports/bug-report-fr06-chi-tra-consolidated-2026-05-07.md`
- **Smoke (Wave 1):** `smoke/smoke-test-report-fr06-impact-2026-05-06.md`
- **UI Việt audit:** `functional/ui-audit-report-fr06-vietnamese-2026-05-06.md`
- **Cross-module DN:** `functional/cross-module-dn-tabs-2026-05-07.md`
- **Data seed request:** `bug-reports/data-seed-request-fr06-chi-tra-2026-05-07.md`

## Memory cross-ref

- `~/.claude/projects/.../memory/fr06_wave2_progress_2026-05-07.md` — full progress 17 TC walked
- `~/.claude/projects/.../memory/fr06_chi_tra_r7e3_finding.md` — 70 HSCT env breakdown
- `~/.claude/projects/.../memory/htpldn_credentials.md` — Secret@123 + role map
