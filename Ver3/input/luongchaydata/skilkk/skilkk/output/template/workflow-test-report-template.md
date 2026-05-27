# Workflow Test Report — {{MODULE_NAME}} ({{SM_CODE}})

> **Phase:** GĐ 2 Workflow / State Machine (per test-strategy.md §7.0b v3.0)
> **Ngày:** YYYY-MM-DD
> **Tester:** {{name}}
> **Round:** round{{N}}
> **State Machine:** {{SM-VUVIEC / SM-HOIDAP / SM-TVV / SM-KHOAHOC / ...}} — {{N}} states
> **Input flow:** [`input/flow-module.md §{{section}}`](../../../input/flow-module.md)
> **Seed precondition:** [`seed-checklist-{{module}}.md`](seed-checklist-{{module}}.md)

## Scope

- Happy path walk-through bảng flow Bước 1 → N
- Reject branches (từ chối + yêu cầu bổ sung — "Lưu ý test flow rẽ nhánh" trong flow-module.md)
- Auto-transition (checkbox trigger, SLA timeout)
- 4 preset E2E P1/P2/P3/P4 (khi cần phủ tab downstream) — xem flow-module.md Phụ lục 2

## Accounts dùng

| Role | Username | Cấp | Ghi chú |
|------|----------|-----|---------|
| CB NV | {{cb_nv_tw_01}} | TW | Tạo + trình duyệt |
| CB PD | {{cb_pd_tw_01}} | TW | Phê duyệt cùng cấp |
| TVV | {{tvv_01}} | Portal | Xử lý VV (nếu có) |
| CG | {{cg_01}} | Portal | Xử lý TVCS (nếu có) |

---

## 1. Happy Path — bảng flow Bước 1 → N

Sample ID dùng: `{{DN-HN-001 / TVV-20260423-001 / …}}` (từ seed-checklist)

| Bước | Account | Thao tác (tóm tắt) | State from | State to | Result | Evidence | Time |
|:----:|---------|-------------------|------------|----------|:------:|----------|------|
| 1 | {{CB NV}} | Click [+ Thêm mới] | — | `{{ENTRY_STATE}}` | ☐ PASS / ☐ FAIL | `screenshots/step1.png` | YYYY-MM-DD HH:MM |
| 2 | {{CB NV}} | Click [Tiếp nhận] | `{{S1}}` | `{{S2}}` | ☐ PASS / ☐ FAIL | | |
| 3 | {{CB NV}} | Click [Kiểm tra Hồ sơ] | `{{S2}}` | `{{S3}}` | ☐ PASS / ☐ FAIL | | |
| 4 | {{TVV}} | Login TVV, Click [Chấp nhận] | `{{S3}}` | `{{S4}}` | ☐ PASS / ☐ FAIL | | |
| 5 | {{TVV}} | Upload kết quả | `{{S4}}` | (giữ nguyên) | ☐ PASS / ☐ FAIL | | |
| 6 | {{CB NV}} | Login CB NV, Click [Trình Phê duyệt] | `{{S4}}` | `{{S5}}` | ☐ PASS / ☐ FAIL | | |
| 7 | {{CB PD}} | Login CB PD, Click [Phê duyệt] | `{{S5}}` | `{{S6}}` | ☐ PASS / ☐ FAIL | | |
| 8 | {{CB NV}} | Click [Cập nhật KQ cuối] | `{{S6}}` | `HOAN_THANH` | ☐ PASS / ☐ FAIL | | |

**Happy path summary:** {{N}}/{{Total}} bước PASS. Nếu có FAIL → log bug ngay theo bug-report-template.md.

---

## 2. Reject branches

Test mỗi điểm phê duyệt có từ chối — dùng Sample ID riêng để không nhiễu happy path.

| # | Branch | Từ state | Sang state | Lý do từ chối (≥10 ký tự) | Account | Result | Evidence |
|---|--------|----------|------------|---------------------------|---------|:------:|----------|
| 1 | CB PD từ chối (lần 1) | `CHO_PHE_DUYET` | `DANG_XU_LY` | "{{lý do}}" | {{CB PD}} | ☐ PASS / ☐ FAIL | |
| 2 | CB NV yêu cầu bổ sung (lần 1) | `DANG_KIEM_TRA` | `YEU_CAU_BO_SUNG` | "{{lý do}}" | {{CB NV}} | ☐ PASS / ☐ FAIL | |
| 3 | Auto-reject lần 4 (Max 3 lần bổ sung) | `YEU_CAU_BO_SUNG` | `TU_CHOI` | (system auto) | system | ☐ PASS / ☐ FAIL / ☐ BLOCKED_TIME_TRAVEL | |

---

## 3. Auto-transition

| # | Trigger | From | To | Cơ chế | Result | Note |
|---|---------|------|----|----|:------:|------|
| 1 | {{checkbox "Đã trả lời" Hỏi đáp}} | `DANG_XU_LY` | `CHO_PHE_DUYET` | Auto khi save form | ☐ PASS / ☐ FAIL | — |
| 2 | {{checkbox "Hoàn thành" TVCS}} | `HOAN_THANH` | `CHO_PHE_DUYET` | Auto khi save | ☐ PASS / ☐ FAIL | — |
| 3 | {{SLA timeout 3 ngày}} | `MOI` | `AUTO_REJECT` | Cron (BLOCKED nếu chưa có BE trigger) | ☐ BLOCKED_CRON_DEPENDENT | Cần BE trigger manually |

---

## 4. Preset E2E (tuỳ chọn — flow-module.md Phụ lục 2)

Chạy khi tab downstream rỗng hoặc cần cover integration cross-module.

| Preset | Mục tiêu | Chạy? | Result | Note |
|--------|----------|:-----:|:------:|------|
| P1 — DN detail đầy đủ 3 tab | Tab #2 Hồ sơ PL + Tab #3 KPI + Tab #4 Chi trả | ☐ | ☐ PASS / ☐ FAIL / ☐ SKIP | |
| P2 — TVV detail Lịch sử | ≥2 VV (state khác nhau) cho TVV | ☐ | ☐ PASS / ☐ FAIL / ☐ SKIP | |
| P3 — Chi trả E2E | Workflow phê duyệt Chi trả | ☐ | ☐ BLOCKED (chờ LGSP) | §7.0c EXTERNAL_API |
| P4 — Đánh giá HQ đủ mẫu | 3 VV `HOÀN THÀNH` cho kỳ đánh giá | ☐ | ☐ PASS / ☐ FAIL / ☐ SKIP | Cần P2×3 trước |

---

## 5. Troubleshooting đã gặp

Tra [flow-module.md Phụ lục 3](../../../input/flow-module.md) trước khi escalate.

| Triệu chứng | Tra Phụ lục 3? | Fix áp dụng | Escalate? |
|-------------|:--------------:|-------------|:---------:|
| {{Dropdown TVV rỗng ở bước Phân công}} | ☐ Yes | Quay lại M2 phê duyệt TVV | ☐ |
| {{Tab #3 DN KPI = 0 sau VV}} | ☐ Yes | Advance VV đến HOAN_THANH | ☐ |

---

## 6. Verdict

| Metric | Giá trị |
|--------|---------|
| Happy path (Bước 1→N) | ☐ PASS / ☐ FAIL |
| Reject branches | {{N}}/{{Total}} PASS |
| Auto-transition | {{N}}/{{Total}} PASS (ghi BLOCKED nếu cron) |
| Preset E2E | {{N}} PASS / {{N}} SKIP / {{N}} BLOCKED |
| Bug found | {{N}} (link bug-report-{{module}}.md) |
| **Overall** | ☐ PASS — sẵn sàng GĐ 3 Functional / ☐ FAIL — block GĐ 3 |

## Gate cho GĐ 3 Functional

- ☐ Happy path 100% PASS → precondition cho functional negative/edge đã ready
- ☐ Không có Blocker/Critical bug trong workflow
- ☐ Reject branches PASS (cho auth negative test)

## Tham chiếu

- [test-strategy.md §7.0b Workflow Test Protocol](../../test-strategy.md)
- [flow-module.md](../../../input/flow-module.md)
- [seed-checklist-{{module}}.md](seed-checklist-{{module}}.md)
- [bug-report-template.md](../../template/bug-report-template.md)
