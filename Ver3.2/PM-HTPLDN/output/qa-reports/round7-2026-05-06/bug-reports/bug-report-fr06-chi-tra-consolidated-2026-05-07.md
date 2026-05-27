# Bug report consolidated — FR-06 Chi trả Chi phí (R7.7.12 + R7.7.12.1 + R7.7.12.4 + R7.5.2)

**Date:** 2026-05-07 (verified với NotebookLM + SRS local 2026-05-07 evening)
**Session:** Wave 1 + Wave 2 + Wave 2-Extension (sau seed 7 HSCT mới)
**Tester:** Claude Code (Chrome DevTools MCP)
**Env:** http://103.172.236.130:3000
**Spec ground truth:**
- SRS local: `c:\HoaAG\LuatDN5\Ver3.2\PM-HTPLDN\input\srs-update-2026-5-5\srs-fr-06-chi-tra.md` (1.414 dòng)
- NotebookLM: `https://notebooklm.google.com/notebook/4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`
**Roles tested:** admin (QTHT), cb_nv_tw_01, cb_nv_dp_01 (AG), cb_nv_dp_02 (BG), cb_nv_bn_01 (BKH), cb_pd_dp_01

> **⚠️ Verify history:** Bug report đã rà lại với NotebookLM + SRS sau khi user yêu cầu. **2 finding cũ bị loại** vì false positive (đã document trong Section 5). Memory rule đã lưu: BẮT BUỘC verify spec trước khi log bug.

---

## Tổng kết (sau verify)

| Severity | Count | Bugs |
|---|---|---|
| 🟠 **Major** | 2 | BUG-FR06-FUNC-004A, BUG-FR06-FUNC-014 |
| 🟢 **Medium** | 6 | BUG-FR06-FUNC-004B, BUG-FR06-FUNC-012, OBS-FR06-FUNC-005, OBS-FR06-FUNC-008, OBS-FR06-FUNC-009, BUG-FR07-CT-001, BUG-FR07-CT-002 |
| 🔵 **Low** | 4 | BUG-FR06-VN-001, BUG-FR06-FUNC-006, BUG-FR06-FUNC-013, BUG-FR07-CT-003 |
| ⏸️ **Defer (BA confirm / permission-matrix)** | 3 | OBS-FR06-FUNC-001, OBS-FR06-FUNC-003, BUG-FR06-FUNC-011 |
| ❌ **Removed (false positive)** | 2 | ~~BUG-FR06-FUNC-007~~, ~~OBS-FR06-FUNC-002~~ |
| **Total active** | **15** | (12 valid + 3 defer) |

**Trạng thái:** 0/15 closed. **0 ship-blocker** (sau khi loại false positive). Còn 1 OBS data seed (FR06-FUNC-003) wide impact CT-008/009/010 đã PASS sau seed mới.

---

## Section 1 — Bugs functional FR-06 (Wave 2 + Extension)

### 🟠 BUG-FR06-FUNC-014 — Form CB NV cho phép edit "Phí tư vấn thực tế" (MAJOR)

- **Vi phạm spec:** SRS line 973 *"Tự động lấy từ DVC"* + NotebookLM Q1: *"Phí tư vấn thực tế nên là Read-only. Cán bộ đối chiếu dựa trên dữ liệu khai báo gốc của Doanh nghiệp, chứ không tự ý sửa đổi giá trị này"*
- **TC liên quan:** CT-007 (Đánh giá), CT-017 (Validation kim tiền)
- **Path:** `/chi-tra/{uuid}` form Đánh giá mức hỗ trợ
- **Quan sát:** Spinbox "Phí tư vấn thực tế" cho phép edit (value default = phí từ DVC, nhưng CB NV có thể clear + gõ tay số khác). Test với fill `0` → BE accept HTTP 2xx (theo EC-01 spec: phí=0 cho phép, đây không phải bug BE — bug ở UI cho edit giá trị từ DVC).
- **Repro:**
  1. Login `cb_nv_dp_02` + Secret@123
  2. Mở HSCT000017 (BG SIEU_NHO DANG_DANH_GIA)
  3. Spinbox "Phí tư vấn thực tế" → clear + fill `999999999`
  4. Bấm "Xác nhận đánh giá"
  5. BE accept với phí thay đổi → vi phạm "single source of truth" DVC
- **Hệ lụy:** CB NV có thể bypass dữ liệu DVC → phí khai báo DN bị thay đổi hậu kỳ → vi phạm audit trail + risk gian lận
- **Fix:** Đổi spinbox thành readonly hoặc disable input cho field này
- **Owner:** FE Dev

### 🟠 BUG-FR06-FUNC-004A — CB NV form: spinbox "Phí tư vấn thực tế" có bound invalid (MAJOR)

- **Path:** `/chi-tra/{uuid}` form Đánh giá CB NV
- **Quan sát:** Spinbox `valuemin=1`, **`valuemax=0`** (max < min) ở **mọi đơn** (cả over-cap lẫn không over-cap). Increase/Decrease arrow buttons disabled.
- **Hệ lụy chain:** CB NV không tăng/giảm phí qua arrow → workaround clear field + gõ tay (= chính BUG-FR06-FUNC-014). 2 bug overlap.
- **Note:** Sau khi fix BUG-FR06-FUNC-014 (đổi readonly), bug này tự khỏi.
- **Owner:** FE Dev (1 fix giải quyết cả 2)

### 🟢 BUG-FR06-FUNC-004B — CB PD form: spinbox cap cứng = số dự tính (MEDIUM)

- **Vi phạm spec:** NotebookLM Q2: *"Cấp cơ sở dữ liệu chỉ yêu cầu giới hạn Min là ≥0 (không quy định Max cứng). Có cho phép CB PD nhập số khác."*
- **Path:** `/chi-tra/{uuid}` form Phê duyệt CB PD (state CHO_PHE_DUYET)
- **Quan sát:** Spinbox "Số tiền duyệt" có `valuemax = số tiền dự tính được duyệt` cứng. CB PD không tăng được số duyệt > số dự tính (BE compute từ MIN formula).
  - HSCT000071 dự tính 1M → spinbox `valuemax=1000000`
  - HSCT000001 over-cap (dự tính 0) → spinbox `valuemax=0 < valuemin=1` (broken bound)
- **Spec (NotebookLM):** CB PD có quyền tự quyết định và nhập con số cuối cùng — không cap cứng theo dự tính.
- **Hệ lụy:** CB PD bị block use case duyệt cao hơn dự tính (ví dụ: BR-CALC-02 ngầm hiểu nhưng CB PD có thể có chính sách đặc biệt từ cấp trên).
- **Fix:** Bỏ valuemax cap, chỉ giữ `valuemin=0` + warn (không block) khi nhập > dự tính.
- **Owner:** FE Dev + BA confirm policy

### 🟢 BUG-FR06-FUNC-012 — Form Đánh giá thiếu hiển thị "Số tiền đề nghị" (MEDIUM)

- **Vi phạm spec:** SRS line 984: *"Công thức: `MIN(Số tiền đề nghị, Phí tư vấn × Mức hỗ trợ %, Trần hỗ trợ/năm − Đã chi trả trong năm)`. **Hiển thị rõ 3 thành phần + kết quả MIN**"*
- **Path:** `/chi-tra/{uuid}` form Đánh giá CB NV (state DANG_DANH_GIA)
- **Quan sát:** Form hiển thị **2 thành phần** cho phép preview:
  - "Trần hỗ trợ năm: X ₫"
  - "Đã chi trong năm: Y ₫"
  - "Số tiền được duyệt (dự tính): —"
  
  **Thiếu** thành phần thứ 3 quan trọng: "Số tiền đề nghị" (so_tien_de_nghi) — nó cũng cap kết quả MIN.
- **Hệ lụy:** CB NV không nhìn được trực quan số_tiền_đề_nghị làm cap output → có thể nhầm hiểu công thức.
- **Fix:** Thêm row "Số tiền đề nghị" vào info card preview, đứng trước "Trần hỗ trợ năm"
- **Owner:** FE Dev

### 🟢 OBS-FR06-FUNC-008 — Field "Mức hỗ trợ (%)" preview luôn "—" (MEDIUM)

- **Vi phạm spec:** SRS line 981: *"Mức hỗ trợ (%) Auto-calc readonly: 'Siêu nhỏ' → 100%, 'Nhỏ' → tối đa 30%, 'Vừa' → tối đa 10% (NĐ18/2026)"*
- **Path:** `/chi-tra/{uuid}` form Đánh giá CB NV
- **Quan sát:** Field "Mức hỗ trợ (%)" luôn hiển thị `—` trước khi CB submit. Spec yêu cầu auto-fill theo quy mô DN (đã biết từ header).
- **Sau submit:** value đúng (100%/30%/10% lưu vào DB + display ở section khác). Nhưng **preview trước submit gap** UX.
- **Hệ lụy:** CB NV không biết trước mức HT % → không tự verify công thức MIN trước submit.
- **Fix:** FE auto-fill `Mức hỗ trợ (%)` theo `quy_mo_dn` từ DVC ngay khi mở form Đánh giá.
- **Owner:** FE Dev

### 🟢 OBS-FR06-FUNC-009 — Session timeout 8-10 phút thay vì 30 phút spec (MEDIUM)

- **Vi phạm spec:** NotebookLM **BR-AUTH-06**: *"Session CMS: 30 phút idle timeout. API token (JWT) TTL 15 phút, refresh token 24 giờ"*
- **Path:** Toàn hệ thống CMS
- **Quan sát:** Trong session test 2026-05-07, session expired 2 lần sau 8-10 phút inactive (lúc switch role + lúc navigate sau test). Phải re-login + nhập 6 chữ OTP đầy đủ.
- **Phân tích:** Access token TTL 15 phút → khi hết, FE phải gọi `/auth/refresh` (refresh token 24h sẵn). Nhưng app redirect `/login` → FE chưa wire silent refresh.
- **Hệ lụy:**
  - QA mất thời gian re-login giữa flow
  - CB NV thực tế đang giữa workflow phải dừng đi họp 10p, quay lại mất session
  - User experience kém đáng kể vs spec 30p idle CMS
- **Fix:** FE wire silent refresh khi access token hết. Khi refresh fail (refresh token cũng hết) mới redirect `/login`.
- **Owner:** FE Dev (axios interceptor 401 → call /auth/refresh → retry)

### 🔵 BUG-FR06-FUNC-006 — `valuemax` off-by-one form Cập nhật thanh toán (LOW)

- **Vi phạm spec:** SRS line 997: *"Số tiền thực trả... Validate: > 0 AND **≤ so_tien_duoc_duyet**"*
- **Path:** `/chi-tra/{uuid}` form Cập nhật thanh toán (state DA_DUYET)
- **Quan sát:** Spinbox "Số tiền thực trả" có `valuemax = so_tien_duyet + 1`
  - HSCT000054 BKH: duyệt 17.333.309, spinbox `valuemax=17333310` (dư 1)
  - HSCT000035 BG: duyệt 24.104.923, spinbox `valuemax=24104924` (dư 1)
- **Test:** chưa test BE có chấp nhận `duyệt+1` không. UI cho phép input > duyệt.
- **Owner:** FE Dev (sửa `valuemax = so_tien_duoc_duyet`)

### 🔵 BUG-FR06-FUNC-013 — Nút CB PD label "Từ chối" thiếu suffix " — trả về thẩm định" (LOW)

- **Vi phạm spec:** SRS line 995: *"Nút 'Từ chối — trả về thẩm định' C08 Danger. Nhãn hiển thị: 'Từ chối — trả về thẩm định'"*
- **Path:** `/chi-tra/{uuid}` form Phê duyệt CB PD (state CHO_PHE_DUYET)
- **Quan sát:** UI render nhãn `Từ chối`. Spec yêu cầu nhãn rõ ràng `Từ chối — trả về thẩm định` để tránh CB PD nhầm với "Từ chối cuối" (state TU_CHOI vĩnh viễn).
- **Hệ lụy UX:** CB PD có thể nhầm nghĩ click "Từ chối" sẽ chuyển HSCT về TU_CHOI cuối, nhưng thực tế trả về DANG_THAM_DINH (CB NV sửa lại).
- **Fix:** Đổi label button từ "Từ chối" → "Từ chối — trả về thẩm định"
- **Owner:** FE Dev (1 dòng i18n)

---

## Section 2 — Bugs cross-tab FR-07 (Wave 1 smoke)

### 🟢 BUG-FR07-CT-001 — Tổng chi phí có "0" thừa đầu (MEDIUM, format)

- **Path:** Quản lý DN → DN-AG-001 (`/doanh-nghiep/{uuid}?tab=ho-so-chi-tra`)
- **Quan sát:** Box "Tổng chi phí đã hỗ trợ (đã thanh toán)" hiển thị `010617247.00 đ`
- **Expected:** `10.617.247 ₫`
- **Hypothesis:** FE concat string thay vì sum number → leading "0" + thiếu format currency
- **Owner:** FE Dev (FR-07 Tab Chi trả component)

### 🟢 BUG-FR07-CT-002 — Status enum thô không Việt hóa cross-tab (MEDIUM, i18n)

- **Vi phạm spec:** SRS FR-06 line 1032: *"Tất cả label, button, badge, radio, message hiển thị bằng tiếng Việt chuẩn (không viết tắt, **không dùng enum/field code như `DANG_KIEM_TRA`, `so_tien_de_nghi`**). Enum chỉ dùng làm giá trị nội bộ — khi hiển thị phải map sang nhãn Việt"*
- **Path:** DN detail Tab "Hồ sơ chi trả"
- **Quan sát:** Trạng thái HSCT render `CHO TIEP NHAN`, `DANG THAM DINH`, `DA THANH TOAN`, `YEU CAU BO SUNG`, `DA DUYET` (raw enum, space-replace underscore)
- **Expected:** Việt hóa "Chờ tiếp nhận", "Đang thẩm định", v.v. (đúng như trang `/chi-tra/danh-sach`)
- **Hypothesis:** FE thiếu apply i18n dictionary FR-06 status khi reuse table component cross-tab
- **Cùng pattern:** Tab #3 LSHT render `DA_PHAN_CONG` raw enum
- **Fix:** FE export i18n dictionary status thành shared utility, import từ FR-06 sang FR-07 + cross-tab
- **Owner:** FE Dev

### 🔵 BUG-FR07-CT-003 — Date format không pad 0 (LOW)

- **Path:** DN detail Tab Chi trả + Tab Lịch sử hỗ trợ
- **Quan sát:** Date hiển thị `4/5/2026`, `7/5/2026` (không pad 0)
- **Expected:** `04/05/2026`, `07/05/2026` (DD/MM/YYYY chuẩn)
- **Owner:** FE Dev

---

## Section 3 — Bug UI Việt FR-06 (Wave 1 audit)

### 🔵 BUG-FR06-VN-001 — Placeholder "Chọn quy mô **dn**" lowercase (LOW)

- **Vi phạm spec:** NotebookLM Q4: *"Theo quy tắc đồng bộ UI string literals, SRS nhấn mạnh viết hoa nhất quán cho các vai trò/danh từ chính thức. Từ viết tắt của Doanh nghiệp luôn được viết hoa là 'DN'."*
- **Path:** `/chi-tra/danh-sach` filter dropdown "Quy mô DN"
- **Quan sát:** Combobox placeholder render `Chọn quy mô dn` (lowercase "dn")
- **Expected:** `Chọn quy mô DN` — match label "Quy mô DN" + cell "Quy mô DN" cùng trang
- **Owner:** FE Dev (1 i18n key fix)

---

## Section 4 — Observation (defer / chưa đủ evidence)

### ⚠️ OBS-FR06-FUNC-005 — Lịch sử xử lý hiển thị action enum thô (MEDIUM, confirmed)

- **Vi phạm spec:** SRS line 1032 (cùng vi phạm BUG-FR07-CT-002)
- **Path:** `/chi-tra/{uuid}` section "Lịch sử xử lý"
- **Quan sát:** Action labels render raw enum: `TIEP_NHAN`, `KIEM_TRA`, `DANH_GIA`, `THAM_DINH`, `TRINH_PHE_DUYET`, `PHE_DUYET`, `TU_CHOI`, `CAP_NHAT_THANH_TOAN`
- **Expected:** Việt hóa "Tiếp nhận", "Kiểm tra hồ sơ", "Đánh giá", "Thẩm định", "Trình phê duyệt", "Phê duyệt", "Từ chối", "Cập nhật thanh toán"
- **Cùng pattern:** BUG-FR07-CT-002 (FR-07 Tab Chi trả) → cross-cutting FE i18n gap
- **Owner:** FE Dev (shared dictionary action codes)

### ⏸️ OBS-FR06-FUNC-001 — Permission Excel inconsistency (MEDIUM, defer)

- **Path:** `/chi-tra/danh-sach` action bar
- **Quan sát:**
  - QTHT (admin) login → KHÔNG thấy nút "Xuất Excel"
  - cb_nv_tw_01 login → THẤY nút "download Xuất Excel"
- **Spec FR-06 (SRS line 912):** Toolbar có `[Xuất Excel]` nhưng không quy định role nào.
- **Action:** Defer ra `permission-matrix.md` (full coverage permission ngoài scope FR-06).

### ⏸️ OBS-FR06-FUNC-003 — Data seed wide vi phạm BR-CALC-01 (CRITICAL data, không phải app bug)

- **Quan sát:** 70 HSCT seed cũ đều thuộc DN đã `da_chi_trong_nam ≥ tran_ho_tro_nam` (over-cap). Sau seed thêm 7 HSCT mới (HSCT000071..077) cho 6 DN không over-cap → CT-008/009/010 + CT-018 verify đầy đủ formula MIN.
- **Action:** Đã giải quyết — BE đã seed thêm theo `data-seed-request-fr06-chi-tra-2026-05-07.md`. Có thể đóng OBS.
- **Owner:** Đã closed sau seed mới.

### ⏸️ BUG-FR06-FUNC-011 — Inconsistent SRS UI vs Entity về Kết quả thẩm định (DEFER ask BA)

- **Vi phạm spec:** Mâu thuẫn nội bộ SRS:
  - SRS line 989 (UI spec): *"Kết quả thẩm định Radio. **Nhãn 2 lựa chọn: 'Đạt' / 'Không đạt'**"*
  - NotebookLM Q3 (Entity DB CHECK): *"`ket_qua_tham_dinh` constraint `CHECK IN ('DAT', 'KHONG_DAT', 'CAN_BO_SUNG')`. Giao diện phải thiết kế **3 options**"*
- **Path:** `/chi-tra/{uuid}` form Thẩm định (state DANG_THAM_DINH)
- **Quan sát UI:** UI hiện render **3 radio**: Đạt / Không đạt / **Cần bổ sung** — match Entity DB CHECK nhưng vi phạm UI spec line 989.
- **Hỏi BA:** Spec UI line 989 đúng (2 option) hay Entity 3 option đúng? Nếu 3 thì UI line 989 cần update.
- **Owner:** BA confirm

---

## Section 5 — Bug đã LOẠI sau verify (false positive)

### ❌ ~~BUG-FR06-FUNC-007~~ — BE accept `phi_tu_van = 0` (REMOVED)

- **Severity ban đầu:** 🟠 High ship-blocker
- **Lý do log ban đầu:** Tôi quan sát BE accept phí=0 → infer là vi phạm BR-EC-22.
- **Verify result:** SRS line 426 **EC-01**: *"phi_tu_van = 0 → **Cho phép**. so_tien_duoc_ho_tro = 0. Ghi nhận hồ sơ nhưng không phát sinh thanh toán"*
- **Conclusion:** **App behave đúng spec EC-01**. Đây không phải bug, là edge case có chủ ý cho phép trong spec.
- **Note inconsistency nhỏ:** SRS Entity table (line 1166) ghi `phi_tu_van CHECK > 0`. Mâu thuẫn với EC-01 cho phép =0. Nhưng EC-01 là behavior spec rõ hơn — Entity CHECK có thể là sai sót spec, không phải hợp đồng app.
- **Lesson:** Không log ship-blocker mà chưa verify spec. **Đã lưu memory rule** `feedback_verify_spec_before_bug.md`.

### ❌ ~~OBS-FR06-FUNC-002~~ — Workflow stepper UI 6 vs spec 12 bước (REMOVED)

- **Severity ban đầu:** 🔵 Low (note BA)
- **Lý do log ban đầu:** Tôi đọc todo.md `R7.6.1` ghi "Workflow Chi trả v3.5 — 12 bước, SM 10 state" → infer UI thiếu bước.
- **Verify result:** SRS line 971: *"Stepper C17 — **6 bước** hiển thị nhãn tiếng Việt: [Tiếp nhận] → [Kiểm tra] → [Đánh giá] → [Thẩm định] → [Phê duyệt] → [Thanh toán]. Bước hiện tại nổi bật"*
- **Conclusion:** UI 6 bước **đúng spec**. "12 bước" trong todo.md có thể ý là "12 transition" hoặc spec hash sai trước khi v3.5 chốt 6 step.
- **Lesson:** Không suy đoán bug từ todo.md. Phải verify với SRS ground truth.

---

## Action items priority (sau verify)

| Priority | Action | Owner | Deadline |
|---|---|---|---|
| 🟠 P1 fix | **BUG-FR06-FUNC-014 + 004A** — Đổi field "Phí tư vấn thực tế" thành readonly trên form CB NV | FE Dev | Tuần sau |
| 🟢 P2 fix | **BUG-FR06-FUNC-004B** — Bỏ valuemax cap form CB PD (BA confirm policy trước) | FE + BA | Tuần sau |
| 🟢 P2 fix | **BUG-FR06-FUNC-012** — Thêm "Số tiền đề nghị" vào preview 3 thành phần MIN | FE Dev | Tuần sau |
| 🟢 P2 fix | **OBS-FR06-FUNC-008** — Auto-fill "Mức HT %" theo quy mô | FE Dev | Tuần sau |
| 🟢 P2 fix | **OBS-FR06-FUNC-009** — Wire silent refresh access token | FE Dev | Tuần sau |
| 🟢 P2 i18n | **BUG-FR07-CT-002 + OBS-FR06-FUNC-005** — Việt hóa cross-tab status + Lịch sử action enum (1 PR shared dictionary) | FE Dev | Tuần sau |
| 🔵 P3 fix | BUG-FR07-CT-001/003 + BUG-FR06-VN-001 + BUG-FR06-FUNC-006 + BUG-FR06-FUNC-013 — format + typo + label | FE Dev | Cùng batch P2 |
| 🔵 P3 BA | **BUG-FR06-FUNC-011** — Confirm Kết quả thẩm định 2 hay 3 option | BA | Khi rảnh |
| 🔵 P3 env | Tạo DN account test → unblock CT-026/027/029/032 | DevOps | Khi rảnh |
| ❌ Closed | OBS-FR06-FUNC-003 — Data seed wide đã giải quyết bằng seed thêm 7 HSCT | — | DONE |
| ❌ Removed | BUG-FR06-FUNC-007 + OBS-FR06-FUNC-002 — false positive | — | DONE |

---

## Cross-reference

- Functional report: `functional-test-report-ChiTra-v3.5.md` — verdict updated (CT-017 đổi từ FAIL → PASS theo EC-01)
- Smoke report: `smoke-test-report-fr06-impact-2026-05-06.md`
- UI Việt audit: `ui-audit-report-fr06-vietnamese-2026-05-06.md`
- Cross-module DN: `cross-module-dn-tabs-2026-05-07.md`
- Data seed request (closed): `data-seed-request-fr06-chi-tra-2026-05-07.md`
- Wave 2 progress memory: `~/.claude/projects/.../memory/fr06_wave2_progress_2026-05-07.md`
- Verify rule memory: `~/.claude/projects/.../memory/feedback_verify_spec_before_bug.md`
