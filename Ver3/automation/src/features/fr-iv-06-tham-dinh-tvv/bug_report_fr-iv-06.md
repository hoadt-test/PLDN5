# FR-IV-06 — Bug Report v1.1

**Feature:** Thẩm định hồ sơ TVV (UC44)
**Ngày lập:** 2026-04-20 (v1.0) → update 2026-04-21 (v1.1 sau khi env seed 20 TVV `MOI_DANG_KY`)
**Baseline:** 24 PASS / 0 FAIL / 26 fixme
**Compliance:** Rule BR (Bug-Report Rigor) — mọi bug đều có recon/DOM evidence.

---

## Tổng quan

| Severity | Count | IDs |
|---|---|---|
| Critical | 0 | — |
| High | 1 | BUG-FR4-06-01 (cross-unit leak — suspected, chờ seed 3 đơn vị verify) |
| Medium | 0 | — |
| Low | 0 | — |
| Observation | 1 | OBS-FR4-06-SPEC (app ≠ spec 4 mismatches — design choice hay gap?) |

---

## BUG-FR4-06-01 — Suspected cross-unit leak (High, CHỜ VERIFY)

**Severity:** High (nếu confirm — pattern trùng BUG-FR2-02-12)
**Status:** **Suspected — pending data seed để verify**
**Phát hiện qua:** Recon `_recon/recon-findings.json` (multi-account probe)

### Mô tả

Khi login bằng 3 account thuộc 3 đơn vị khác nhau:
- `canbo_tw` (TW — Cục BTTP)
- `canbo_tinh` (ĐP — Sở Tư pháp Hà Nội)
- `canbo_bn` (BN — Bộ Kế hoạch & Đầu tư)

→ cả 3 đều thấy **cùng 1 TVV UUID** `268fa2bc-a8b2-4e91-9d41-01002c3924c6` (Smoke V2 TVV, Trung tâm trợ giúp pháp lý, Hà Nội) trong tab "Đang hoạt động".

Theo spec BR-AUTH-01 và BR-AUTH-08 (đơn vị lock), TVV chỉ được hiển thị cho:
- TW: toàn quốc ✅ (hợp lệ)
- ĐP Hà Nội: chỉ TVV thuộc Sở Tư pháp HN ✅ (hợp lệ nếu TVV này thuộc Sở TP HN)
- **BN (Bộ KH&ĐT)**: **KHÔNG** được thấy TVV thuộc ngành Tư pháp ở ĐP khác ❌ (nghi vấn leak)

### Tại sao chưa "confirmed"?

Env chỉ có 1 TVV duy nhất, không thể kết luận:
- TVV này có thực sự thuộc đơn vị Sở TP HN không?
- Backend có enforce filter `don_vi_id` không?

Cần seed thêm 3 TVV ở 3 đơn vị khác nhau (TW, ĐP-HN, BN) rồi re-verify: nếu `canbo_bn` vẫn thấy TVV của Sở TP HN → **confirmed bug**, pattern lặp lại BUG-FR2-02-12.

### Evidence

- `src/features/fr-iv-06-tham-dinh-tvv/_recon/recon-findings.json` (multi-account findings)
- Annotation `cross-unit-counts` ghi trong TC_003 run result

### Impact

Vi phạm nguyên tắc phân quyền theo cấp. Nếu confirmed, đây là Critical:
- CB NV ở đơn vị A có thể thẩm định/đánh giá TVV thuộc đơn vị B
- Vi phạm NĐ77/2008 (BR-LEGAL-04) về bí mật thông tin hành nghề

### Steps to reproduce (sau khi seed data)

1. Login `canbo_tinh` → `/chuyen-gia-tvv/danh-sach` tab "Đang hoạt động" → ghi danh sách UUID visible (list A)
2. Logout → login `canbo_bn` → same page → ghi list B
3. So sánh: nếu UUID ∈ A ∩ B (cross-unit leak detected) → confirm bug

### Recommendation

Backend phải enforce filter cứng theo `don_vi_id` hoặc `cap_don_vi` ở layer service, không chỉ dựa vào FE filter dropdown.

---

## OBS-FR4-06-SPEC — App vs SRS mismatch (v1.1 discovery)

**Loại:** Observation — cần PO/BA xác nhận là design choice hay gap
**Phát hiện qua:** Recon `_recon/recon-form.json` + test TC_009-014

Sau khi env seed 20 TVV `MOI_DANG_KY`, agent mở được form thẩm định và phát hiện 4 điểm khác biệt giữa **SRS § FR-IV-06** và **implementation thực tế**:

| # | Field | SRS quy định | App thực tế |
|---|---|---|---|
| 1 | Nhóm 2 "Năng lực chuyên môn" | Input điểm **0-100** | `ant-slider` **0-10 step 0.5** |
| 2 | Nhóm 3 "Hiệu quả & Uy tín" | 0-100 hoặc N/A | `ant-slider` 0-10 + checkbox N/A |
| 3 | Nhóm 1 "Pháp lý" | 4 checkbox (bằng cấp, chứng chỉ, thẻ, không vi phạm) + radio | Chỉ **radio Đạt / Không đạt** (không có checklist) |
| 4 | Nhóm 4 "Mạng lưới" | Radio Có / Không | **Checkbox** "Có tham gia mạng lưới" |

### Tác động

- Manual test cases gốc (`output_manual/FR-IV-06_test_cases.md`) dùng điểm 0-100 → cần rewrite theo 0-10.
- TC_013 (nhập chữ "abc") và TC_014 (điểm 8.5) **không thể trigger** qua UI — slider không accept text + step=0.5 (không có 8.5).
- Nhóm 1 mất 4 checklist bằng cấp → CB NV không thể ghi nhận chi tiết mục nào không đạt (mất granularity verify nghị định NĐ77/2008 BR-LEGAL-04).

### Recommendation

1. **PO/BA xác nhận:** App thiếu intentionally hay đang pending implementation? Nếu là design choice, cập nhật SRS.
2. **Nếu cần follow spec:** Thêm 4 checkbox Nhóm 1 (bằng cấp/chứng chỉ/thẻ/không vi phạm) + unified điểm scale 0-100.
3. **Nếu giữ design hiện tại:** Update `output_manual/FR-IV-06_test_cases.md` — chuyển TC_013/TC_014 thành N/A, điều chỉnh BVA theo 0-10.

### Evidence

- Recon HTML: `_recon/recon-form.json` — paneHTML chứa `<div id="nhom2Diem" class="ant-slider" aria-valuemin="0" aria-valuemax="10">`
- labels: `"Điểm (0–10)"` (×2 cho N2, ×2 cho N3)
- `nhom1-ket-qua` chỉ có 2 radio (DAT/KHONG_DAT) trong value attrs

---

## Observations (KHÔNG phải bug — chỉ ghi nhận)

### OBS-01 — Detail page rendering chậm / flaky

**Mức:** Observation (không phải bug)
**Triệu chứng:** Recon probe trên TVV 268fa2bc sau `networkidle` + `waitForTimeout(2000)` đôi khi cho ra `mainHeadings: []` + no breadcrumb — nhưng sau khi click 1 tab thì 6 tabs xuất hiện đầy đủ.

**Phân tích:** React progressive hydration / lazy mount. Không phải functional bug.

**Workaround:** Test dùng `page.goBack()` thay vì click sidebar/back button để tránh race.

### OBS-02 — Tab "Thẩm định" hiển thị với mọi trạng thái TVV

**Mức:** Observation — cần verify đối chiếu spec
**Triệu chứng:** Theo SRS § SCR-IV-03 row 10: *"Chi hien khi TT in {DANG_THAM_DINH, CHO_PHE_DUYET}"* — nhưng khi mở detail TVV `DANG_HOAT_DONG`, tab "Thẩm định" vẫn hiển thị trong menu (`availableTabs` có 6 tabs đầy đủ).

**Phân tích:** Có thể là một trong:
1. UI quyết định hiển thị tab nhưng content rỗng (acceptable — read-only summary)
2. Spec viết chưa chặt — app cho phép view thẩm định kết quả trong mọi state (không vi phạm BR-FLOW-03 nếu form đã disable)
3. **Potential gap:** User có thể click thấy tab trống → trải nghiệm không tốt

**Verified OK:** TC_040 PASS — trên TVV DHD, active pane không có input editable + không có button submit → **BR-FLOW-03 được enforced**.

**Action:** Confirm với PO/BA xem spec row 10 có ý "tab có trong menu nhưng pane disabled" hay "tab hoàn toàn ẩn".

---

## Không phát hiện bug app (explicit)

Các nhóm TC sau đã PASS hoặc được verify không vi phạm app bug:

- **Auth & permission (M1)**: CB NV ĐP access OK, CB PD không có submit buttons.
- **Read-only enforcement (M10 — TC_040)**: TVV DHD đã enforce BR-FLOW-03 — không có form editable.
- **List UI (M10 — TC_044)**: 5 tab render đúng theo spec SM-TVV, pagination hoạt động.

---

## Điều kiện để re-run bug verification

| Bug ID | Cần unblock | Test sẽ re-run |
|---|---|---|
| BUG-FR4-06-01 (suspected) | Seed 3 TVV / 3 đơn vị + enforce test với real cross-unit check | TC_003 + `_verify/verify-bugs.spec.ts` (cần tạo) |

---

*— End of bug_report_fr-iv-06.md —*
