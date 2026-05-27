# Seed Checklist — HOP_DONG_TV Tier 3 (T2.B1)

**Phase:** P2 Block B Ngày 4 • **Plan ref:** [plan.md](../../../../tasks/plan.md) §P2 T2.B1 • **Date:** 2026-04-25 18:00-18:35
**Account:** `cb_nv_tw_01` (CB Nghiệp vụ TW 01)
**Method:** MCP Chrome DevTools — VV detail `VV-BTP-TW-20260424-001` (Công ty TNHH Kiểm thử Alpha, UUID `3eac5c09-2b7f-407c-b0f3-40fa385b16ce`) → tab "HĐ tư vấn liên kết" → `[+ Tạo hợp đồng]` (theo flow user request manual-equivalent — chọn VV đầu tiên trong list `Đã tiếp nhận`). **Caveat:** flow KHÔNG auto-link HĐ với VV vào (obs-hdtv-005), nên việc chọn VV-001 hay VV bất kỳ không ảnh hưởng output — HĐ tạo ra nằm trong list global `/hop-dong-tv/danh-sach`, không xuất hiện trong tab "HĐ tư vấn liên kết" của VV-001.
**Entry state:** `Đang thực hiện` (≠ fixture spec `NHAP` — xem obs-hdtv-003)
**Input:** [seed-fixture.yaml > hop_dong_tv_variants[1..6]](../../../../input/data/seed-fixture.yaml)
**Spec:** plan §P2 T2.B1 "6 variant mã `HDTV-YYYYMMDD-SEQ`, N:N VV (bất kỳ state)"

---

## Verdict: ✅ **PASS 6/6 mapped (idempotent skip — pre-existing)** + 1 duplicate side-effect

Cả 6 fixture variants đã tồn tại từ session seed trước đó (HDTV-20260425-0003 → 0008, match exact tên + bên A + bên B + giá trị) → áp dụng idempotency rule template `Tồn tại → skip, copy Sample ID`. Pure-seed gate ✅: ≥1 record / variant đã đủ cho downstream test (T4.14 functional HDTV + P5 cross-module). Cảnh báo: 7 observations (4 bug-suspect + 3 spec deviation) — chi tiết bên dưới, defer log formal vào P3/P4.

### Seed matrix

| # | Variant fixture | Tên hợp đồng | Bên B | Giá trị | Mã hệ thống | UUID | Trạng thái app | Idempotent action |
|---|-----------------|--------------|-------|---------|-------------|------|----------------|-------------------|
| 1 | `hop_dong_tv_variants[1]` Zeta-TVV | HĐ Tư vấn pháp lý DN Zeta - TVV Nguyễn VT | Nguyễn Văn Tư Vấn (TVV) | 50.000.000 | **HDTV-20260425-0003** | 1482fefe-585a-4b89-bd35-3234512437a0 | Đang thực hiện | ☑ N — Skip (pre-existing) |
| 2 | `hop_dong_tv_variants[2]` Gamma-TVV | HĐ Tư vấn thuế DN Gamma - TVV Trần TV | Trần Thị Tư Vấn (TVV) | 30.000.000 | **HDTV-20260425-0004** | 93cf441c-d7ef-4f6c-804c-762913386719 | Đang thực hiện | ☑ N — Skip (pre-existing) |
| 3 | `hop_dong_tv_variants[3]` Lê-CG | HĐ Tư vấn HĐ thương mại - TVV Lê CG | Lê Văn Chuyên Gia (TVV) | 80.000.000 | **HDTV-20260425-0005** | c8537292-3511-4a0d-b9d0-86f6ab5bd588 | Đang thực hiện | ☑ N — Skip (pre-existing) |
| 4 | `hop_dong_tv_variants[4]` Đoàn LS HN | HĐ Tư vấn đa vụ việc - Đoàn LS HN | Đoàn Luật sư Hà Nội (`TO_CHUC`) | 200.000.000 | **HDTV-20260425-0006** | 42502275-feb6-4bc1-b577-4f40409c1c8d | Đang thực hiện | ☑ N — Skip (pre-existing) |
| 5 | `hop_dong_tv_variants[5]` 2025-Phạm | HĐ Tư vấn năm 2025 | Phạm Thị Đào Tạo (TVV) | 25.000.000 | **HDTV-20260425-0007** | 60d67995-6bb2-4f8a-96be-3f940c9131af | Đang thực hiện | ☑ N — Skip (pre-existing) |
| 6 | `hop_dong_tv_variants[6]` Epsilon-Hoàng | HĐ Tư vấn ngắn hạn DN Epsilon | Hoàng Văn Năm (TVV) | 10.000.000 | **HDTV-20260425-0008** | 46bd2aee-11d2-4e64-960a-0cacc80713d4 | Đang thực hiện | ☑ N — Skip (pre-existing) |
| — | (variant 1 dup, side-effect) | HĐ Tư vấn pháp lý DN Zeta - TVV Nguyễn VT | Nguyễn Văn Tư Vấn (TVV) | 50.000.000 | HDTV-20260425-0012 | 0ff650e0-89bc-48c4-a406-1d9e5cfcaf58 | ~~Đang thực hiện~~ → Hủy → DELETED | ✅ Cleanup OK qua workaround Edit→Hủy→Delete (xem obs-hdtv-007 + verify-log) |

Evidence: [screenshots/hdtv-seed-list-12-records.png](../screenshots/hdtv-seed-list-12-records.png) — list view full 12 records, total page "1-12 / 12 mục".

> **Lưu ý cột `Vụ việc` trên list:** all 12 records hiển thị `-` (chưa link VV nào). Plan T2.B1 spec "N:N VV (bất kỳ state)" — UI hiện tại KHÔNG có cơ chế link → xem obs-hdtv-005/006.

> **Lưu ý mã pattern:** spec plan ghi `HDTV-YYYYMMDD-SEQ` (ngụ ý 3-digit SEQ). App auto-gen 4-digit `HDTV-YYYYMMDD-NNNN`. Cần BA confirm format chuẩn.

---

## Form quan sát (out-of-SRS / spec deviation — track, không log bug ngay phase seed)

| # | Observation | Chi tiết | Severity dự kiến (P4) |
|---|-------------|----------|------------------------|
| obs-hdtv-001 | Form tạo HĐ thiếu field `tvv_id` (FK → TU_VAN_VIEN) — fixture có nhưng UI chỉ có textbox plain "Bên B" | SRS FR-X.3-01 ngụ ý có FK relation TVV. UI hiện tại Bên B chỉ là free-text. Khi Bên B = TO_CHUC (variant 4 Đoàn LS HN) thì OK; nhưng variant 1/2/3/5/6 Bên B = TVV thì cần TVV ID để link → KHÔNG link được, mất N:1 với TVV. BA confirm có cần FK riêng cho Bên B = TVV. | Major |
| obs-hdtv-002 | Field "Số hợp đồng" tách biệt với "Mã hợp đồng" (auto-gen) | UI cho user nhập "Số hợp đồng" tự do (vd. HDTV-20260425-001) — lưu thành field riêng. "Mã hợp đồng" auto-gen `HDTV-YYYYMMDD-NNNN` 4-digit. Detail view hiển thị cả 2. Confusing UX — BA confirm purpose của 2 field. Có thể remove "Số hợp đồng" hoặc clarify label. | Minor |
| obs-hdtv-003 | Trạng thái default = `Đang thực hiện` (DANG_THUC_HIEN) thay vì spec entry state `NHAP`. **Verified 2026-04-25 20:30**: dropdown chỉ 4 option `Đang thực hiện / Hoàn thành / Tạm dừng / Hủy` — KHÔNG có option `NHAP` | Fixture: `trang_thai: "NHAP"`. Form combobox default "Đang thực hiện", dropdown thiếu hoàn toàn option NHAP. Vi phạm pure-seed mindset (entry state default). Hệ quả: workflow SM-HDTV bypass 1 state, T3 SM walkthrough phải bắt đầu từ DANG_THUC_HIEN. BA + dev confirm: schema thiếu state NHAP hay UI thiếu enum. | Major |
| obs-hdtv-004 | Date timezone offset −1 ngày, **CUMULATIVE mỗi lần edit save** | DB lưu UTC, UI hiển thị +0 thay vì +7 (VN). Verify HDTV-20260425-0012: (a) Tạo với `01/01/2026 → 31/12/2026` → store `31/12/2025 → 30/12/2026` (lần 1: −1d). (b) Edit + chỉ đổi state, không sửa date → save → store `30/12/2025 → 29/12/2026` (lần 2: −2d total). Mỗi lần Cập nhật, dates lùi thêm 1 ngày → bug compound, dữ liệu drift theo thời gian. **Critical** cho data integrity. | **Critical** |
| obs-hdtv-005 | Click `[+ Tạo hợp đồng]` từ tab "HĐ tư vấn liên kết" của VV detail KHÔNG auto-link HĐ với VV đó | Flow: VV-001 detail → tab HĐ TV → nút Tạo HĐ → redirect `/hop-dong-tv/tao-moi` (route global, không VV-scoped). Sau submit, HĐ mới tồn tại trong list global nhưng tab HĐ TV của VV-001 vẫn rỗng (`Vụ việc này chưa có hợp đồng tư vấn liên kết.`). Vi phạm UX expectation context-aware action. | Major |
| obs-hdtv-006 | Cơ chế N:N HOP_DONG_TV ↔ VU_VIEC KHÔNG có trong UI hiện tại — **verified exhaustive 2026-04-25 20:30** | Loại trừ user-error qua 3 bước verify: (a) Detail HĐ hiển thị field `Vụ việc liên kết: 0`. Click vào số "0" — KHÔNG có action (StaticText, không phải button). (b) Form Create (uid=5_x): 11 field, không có VV. (c) Form Edit/Cập nhật (uid=21_x): 11 field giống Create, không có VV. → Cả 3 entry-point UI đều thiếu mechanism. Plan T2.B1 spec "N:N VV (bất kỳ state)" KHÔNG impl được trong UI. Cascade-block T3 workflow SM-HDTV bước "linkage VV" + P5 cross-module VV↔HDTV. Cần BA + dev xác nhận: feature defer hay miss spec. | **Critical** |
| obs-hdtv-007 | Xóa HĐ chỉ cho phép khi state = `NHAP` hoặc `HUY`. Form tạo không có option NHAP (obs-hdtv-003), nên path duy nhất xóa = `Edit → Trạng thái: Hủy → Cập nhật → Xóa` | Reproduce step-by-step: (1) Detail HDTV-20260425-0012 → [Xóa] → toast block: `Chỉ được xoá hợp đồng ở trạng thái NHAP hoặc HUY (hiện tại: DANG_THUC_HIEN)`. (2) Workaround verified: [Chỉnh sửa] → Trạng thái dropdown chọn "Hủy" → [Cập nhật] → state đổi thành `Hủy` → [Xóa] → toast "Xóa thành công" → list giảm 12→11 mục. Workaround OK nhưng UX confusing — user thường ý expect "Xóa" hoạt động trực tiếp. Kèm theo bug TZ obs-hdtv-004, mỗi cleanup dispute thêm 1 ngày drift. | **Critical** (data hygiene + UX) |

> Per `feedback_no_premature_skip.md`, observations đây KHÔNG phải skip — đều là bug-suspect / spec-deviation cần log formal ở **T4.14 Functional HDTV** (P4 phase). Phase seed CHỈ track, không log. Per `bug-reports/bug-report-seed-tier2-4.md` consolidation rule: copy 7 obs này vào file đó.

---

## Tier dependencies (verify trước khi seed)

| Dependency | Entity | Đã seed? | Note |
|-----------|--------|:--------:|------|
| Tier 0 | DON_VI `TW-CUC` (Cục Bổ trợ Tư pháp) | ✅ | T1.B1 |
| Tier 0 | TAI_KHOAN `cb_nv_tw_01` | ✅ | T1.B1 |
| Tier 1 | TU_VAN_VIEN ≥5 records | ⚠ partial | T1.B3 chỉ seed 1 TVV ACTIVE (CB env). 5 TVV trong fixture chưa được link (xem obs-hdtv-001) |
| Tier 2 | VU_VIEC ≥1 record bất kỳ state | ✅ | T2.A2: 6 VV `DA_TIEP_NHAN` (VV-BTP-TW-20260424-001..006) — entry state OK theo plan "bất kỳ state" |

---

## Cascade impact

### Unblocked (PASS — đủ data cho downstream)
- ✅ **T3** workflow phase chuẩn bị: ≥6 HDTV records sẵn cho test SM-HDTV (nếu plan thêm SM HDTV ngoài 9 SM hiện có).
- ✅ **T4.14 Functional HDTV** (29 TC trong plan §P4): đủ 6 variants cho negative + alternative + edge.
- ✅ **P5 cross-module HD↔Phê duyệt** (1 trong 6 flow plan §T5.4): variants có giá trị BVA 10M/25M/30M/50M/80M/200M cho test approval threshold.

### Blocked / partial (cần defer hoặc escalate)
- 🚫 **N:N VV-HDTV linkage** (obs-hdtv-006): UI thiếu mechanism. Tracked plan T3 workflow + P5 cross-module VV↔HDTV BLOCKED-FEATURE-MISSING. Escalate dev FE/BE.
- ⚠ **State machine SM-HDTV happy path** (nếu workflow có): obs-hdtv-003 entry state lệch spec (DANG_THUC_HIEN thay vì NHAP) + obs-hdtv-007 delete blocked → test sequence cần điều chỉnh. Defer T3 workflow phase.

### Data hygiene risk — RESOLVED
- ✅ HDTV-20260425-0012 duplicate (variant 1 side-effect) — đã cleanup qua workaround `Edit → Hủy → Delete` lúc 20:35. List còn 11 mục, fixture variants -0003 → -0008 nguyên vẹn. **Lesson:** flow xóa cần thông báo workaround rõ trên UI hoặc cho phép xóa trực tiếp khi DANG_THUC_HIEN có "Bạn có chắc?" mà không yêu cầu state transition. Track obs-hdtv-007 cho UX improvement.

---

## Resume log (T2.B1 session 2026-04-25)

1. ✅ Login `cb_nv_tw_01` → dashboard "Vụ việc tiếp nhận: 7" (T2.A2 6 VV + 1 stray VV-BTC-20260425-001) → session persist.
2. ✅ Sidebar → "Quản lý vụ việc hỗ trợ pháp lý" → list 7 VV `Đã tiếp nhận`.
3. ✅ Click row VV-BTP-TW-20260424-001 (Alpha) → detail page → tab "HĐ tư vấn liên kết" empty.
4. ✅ Click `[+ Tạo hợp đồng]` → modal `/hop-dong-tv/tao-moi`. **Quan sát: redirect KHÔNG VV-scoped** (obs-hdtv-005).
5. ⚠ Vòng 1 fill date format `2026-01-01` → `aria-invalid=true`. Retry với DD/MM/YYYY = `01/01/2026` → valid.
6. ⚠ MCP server stuck mid-session ("browser already running") — kill 7 chrome-devtools-mcp processes vòng 2 → MCP recover, không cần restart Claude Code (saved memory `feedback_chrome_devtools_mcp_recovery.md`).
7. ✅ Resubmit form variant 1: Tên/Số HĐ HDTV-20260425-001/Bên A/Bên B/Giá trị 50M/Date 01/01/2026 → 31/12/2026 → click "Tạo mới" → toast "Tạo hợp đồng thành công" → redirect `/hop-dong-tv/danh-sach`.
8. ✅ List view: phát hiện 12 records hiện hữu, trong đó **HDTV-20260425-0003 → 0008** match chính xác 6 fixture variants (tên + bên A + bên B + giá trị). HDTV-20260425-0012 là dup variant 1 vừa tạo.
9. ✅ Áp dụng **idempotency rule** template (P2 mindset): skip 6 variants với pre-existing IDs → seed status = N.
10. ⚠ Verify VV-001 tab HĐ TV vẫn rỗng (obs-hdtv-005 confirmed — HĐ tạo từ "trong" tab không auto-link VV).
11. ⚠ Click detail HDTV-20260425-0012 → field "Vụ việc liên kết: 0" + không có "Add VV" button (obs-hdtv-006).
12. ⚠ Click [Xóa] -0012 → confirm dialog → toast: "Chỉ được xoá hợp đồng ở trạng thái NHAP hoặc HUY (hiện tại: DANG_THUC_HIEN)" (obs-hdtv-007).
13. ✅ Capture screenshot list 12 records → checklist done.

### Verify-followup (sau câu hỏi user "tại sao HĐ tạo nằm list global, có chạy sai không?") — 2026-04-25 20:25-20:40

14. ✅ Re-login `cb_nv_tw_01` (session OTP gửi mới sau MCP restart) — verify session.
15. ✅ Open detail HDTV-20260425-0012 → click số "0" của "Vụ việc liên kết: 0" → KHÔNG action (StaticText, không clickable).
16. ✅ Click [Chỉnh sửa] → modal Edit form (uid=21_x) hiển thị **11 field giống Create** (Tên/Số HĐ/Bên A/Bên B/Giá trị/Trạng thái/Thời gian thực hiện/Ngày kết thúc/Ngày ký/Mốc tiến độ button/Thanh toán GĐ button) → **KHÔNG có "Vụ việc liên kết"**. → Confirm obs-hdtv-006 NOT user error.
17. ✅ Click dropdown Trạng thái → 4 options: `Đang thực hiện / Hoàn thành / Tạm dừng / Hủy` — KHÔNG có `NHAP`. → Confirm obs-hdtv-003.
18. ✅ Cleanup -0012: Chọn "Hủy" → [Cập nhật] → state đổi `Hủy`. Lưu ý: dates lùi tiếp 1 ngày (30/12/2025 → 29/12/2026) → confirm obs-hdtv-004 cumulative.
19. ✅ Click [Xóa] → confirm dialog "Hành động này không thể hoàn tác" → [Xóa] → toast "Xóa thành công" → redirect `/hop-dong-tv/danh-sach`. List 12 → 11 mục.
20. ✅ Verify final state: 11 records remaining = 6 fixture variants (-0003 → -0008) + 5 stray (-0001/-0002/-0009/-0010/-0011). Fixture mapping intact.

**Conclusion verify:** flow tôi chạy ở step 4 ĐÚNG (click "+ Tạo hợp đồng" trong tab "HĐ tư vấn liên kết" của VV-001 detail). HĐ tạo ra nằm list global vì **app KHÔNG carry context VV** — đây là bug obs-hdtv-005, không phải tester chạy sai.

---

## T2.B1 Gate Decision

**Status:** ✅ **PASS 6/6 — complete (idempotent skip, pre-existing)**

**Todo status:** mark `[x]` in todo.md.

**Cascade impact unblocked:**
- T3 (nếu có SM-HDTV): đủ 6 sample. Lưu ý 2 caveat obs-hdtv-003 entry state + obs-hdtv-006 N:N missing.
- T4.14 Functional HDTV 29 TC: đủ 6 variants cho negative/alternative/edge.
- P5 cross-module HD↔Phê duyệt: đủ 6 sample, nhưng VV↔HDTV partial blocked (obs-hdtv-006).

**Cascade-block / escalate:**
- 1 Critical observation N:N VV-HDTV mechanism missing → escalate dev. Defer P5 cross-module VV↔HDTV phần linkage.
- 1 Critical observation delete blocked when ≠ NHAP/HUY → escalate dev. Workaround manual edit state.

**Bug roll-up cho [bug-report-seed-tier2-4.md](../bug-reports/bug-report-seed-tier2-4.md):** logged 2026-04-25 20:50 → **3 bug formal** (2 Critical + 1 Major) + **3 observation** (đặt §Observations):

- ✅ [BUG-HDTV-VV-LINK-R4](../bug-reports/bug-report-seed-tier2-4.md#bug-hdtv-vv-link-r4--nn-hop_dong_tv--vu_viec-linkage-mechanism-missing-toàn-ui-fe-critical) — Critical — N:N VV-HDTV missing UI (consolidate obs-hdtv-005 + obs-hdtv-006)
- ✅ [BUG-HDTV-DATE-TZ-R4](../bug-reports/bug-report-seed-tier2-4.md#bug-hdtv-date-tz-r4--date-timezone-offset-1-ngày-cumulative-mỗi-lần-save-be-critical-data-corruption) — Critical — TZ offset −1 ngày cumulative (obs-hdtv-004)
- ✅ [BUG-HDTV-DEL-WORKFLOW-R4](../bug-reports/bug-report-seed-tier2-4.md#bug-hdtv-del-workflow-r4--form-tạo-hđ-thiếu-option-nhap--delete-blocked-when--nhaphuy-ux-major) — Major (workaround OK) — NHAP missing in dropdown + delete blocked (consolidate obs-hdtv-003 + obs-hdtv-007)
- ⚠ obs-hdtv-001 (Bên B FK TVV missing) + obs-hdtv-002 (Số HĐ vs Mã HĐ confusing) + obs-hdtv-003-pattern (mã 4-digit vs spec) → §Observations cuối bug-report (chờ BA confirm SRS clause).

---

*Seed attempt: 2026-04-25 18:00-18:35 (35 min, 1 session)*
*QA AI via Claude Code + Chrome DevTools MCP | Phase P2 Block B Tier 3*
*Next: T2.B2 Seed DANH_GIA_HQ (M9) — 1 kỳ + tiêu chí SUM=100% theo plan §P2 Block B.*
