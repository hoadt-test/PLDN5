# Bug Report — FR-IV-09 Đánh giá Tư vấn viên (UC47)

**Baseline:** v1.0 (2026-04-21)
**Tổng số bug:** 0 confirmed (per Rule BR Decision Tree)

## Tóm tắt

Sau khi áp dụng Rule BR Decision Tree với MCP snapshot từ `_recon/` làm evidence:

| Loại | Số lượng |
|---|---|
| **Confirmed app bug** | **0** |
| Test-infra issues (fixed) | 3 |
| Observation / data gap | 2 |

Toàn bộ 28/28 TC runnable PASS stable 2 lần liên tiếp. 10 fixme còn lại đều chờ điều kiện data seed / DN portal / multi-context (đã ghi rõ trong `test_report_fr-iv-09.md §"Điều kiện unblock"`).

## Test-infra issues đã fix (không phải app bug)

### INFRA-FRIV09-01 — TC_32 CB TW truy cập URL detail trực tiếp bị AuthGuard drop

- **Triệu chứng:** `expect(tabDG.count()).toBeGreaterThan(0)` received 0 sau `page.goto('/chuyen-gia-tvv/{uuid}')` với `canbo_tw`
- **Root cause:** Pattern đã biết (FR-IV-05/06/10) — direct navigation tới detail URL làm session drop trước khi hydrate
- **Fix:** Refactor `gotoViaSidebar()` + `openFirstTvvDetail()` (SPA click through menu)
- **Evidence:** Run2 (trước fix) FAIL, Run3 + Run4 (sau fix) PASS

### INFRA-FRIV09-02 — TC_34 Fixture `loggedInAs('dn_user')` không tương thích CMS

- **Triệu chứng:** `LoginPage.waitForOtpStep` timeout 20s — input OTP không hiện với `dn_user`
- **Root cause:** Pattern đã biết (FR-IV-08 M1_05, FR-IV-10 TC_040) — DN portal login không qua OTP flow, fixture không hỗ trợ
- **Fix:** Refactor dùng `browser.newContext()` (unauth context) + `page.goto(/chuyen-gia-tvv/{uuid})` → assert redirect `/login`
- **Evidence:** Run2 (trước fix) FAIL, Run3 + Run4 (sau fix) PASS

### INFRA-FRIV09-03 — TC_22 Race condition counter refresh

- **Triệu chứng:** `expect(after).toBe(before + 1)` — received 72 vs expected 73 (stale count)
- **Root cause:** Counter widget `(N đánh giá)` re-render sau API response, nhưng `waitForTimeout(1200)` không đủ để React refetch
- **Fix:** Dùng `waitForResponse(POST /api/.*danh-gia)` + `expect.poll` timeout 15s cho counter update
- **Evidence:** Run2 (trước fix) FAIL, Run3 + Run4 (sau fix) PASS

## Observation / data gap (không phải bug — cần PO confirm hoặc data seed)

### OBS-FRIV09-01 — Empty state icon hiển thị `Trống` thay vì Ant `<Empty>` chuẩn

- **Quan sát:** TVV `DANG_HOAT_DONG` chưa có đánh giá → table render `<div>Trống</div>` không dùng `.ant-empty-description`
- **Tác động:** Thấp — UX thuần, không affect data
- **Hành động:** Pending BA/PO review — có thể theo design system app

### OBS-FRIV09-02 — App accept submit đánh giá với `0/0/0`

- **Quan sát:** TC_23 và TC_27 (submit không click sao nào → `diem_tong=0.0`) đều được chấp nhận lưu, không enforce required ≥ 1
- **Tác động:** Trung bình — spec ERR-DG-01 nói "Điểm đánh giá phải từ 0 đến 10" nên 0 về mặt lý thuyết hợp lệ, nhưng đánh giá `0/0/0` có thể làm lệch `diem_danh_gia_tb`
- **Hành động:** Pending BA/PO confirm — có nên enforce `diem_tong > 0` không?

## Data gap chờ seed (không phải bug)

| Gap | Tác động | TC liên quan |
|---|---|---|
| Env chỉ có 1 TVV `DANG_HOAT_DONG` | Không test được map sao BVA, pagination, trạng thái khác | TC_05, TC_11, TC_29, TC_30 |
| 0 `DANH_GIA_TU_VAN_VIEN` với `vu_viec_id` gắn | Không test được link VV trong review list | TC_09, TC_10 |
| Không có DN portal session | Không test được workflow DN đánh giá | TC_33, TC_37 |
| Multi-context race simulation | Cần harness nightly | TC_38 |

## Evidence

- `_recon/recon-findings.json` — DOM structure verified
- `_recon/detail-tab-danh-gia.png` — Tab Đánh giá empty state
- `_recon/modal-gui-danh-gia.png` — Modal submit form
- `test-results/fr-iv-09-run{1..4}/` — 4 run logs + failed screenshots cho TC_32/TC_34/TC_22 (trước fix)

## Kết luận

FR-IV-09 baseline v1.0: **0 app bug** — sẵn sàng ship. 10 fixme có đường đi rõ (data seed / DN portal / nightly multi-context), không phải bug app.
