# Test Report — FR-IV-12 Cập nhật trạng thái TVV (UC50)

**Project:** `fr-iv-12` · **Baseline v1.0** · **Run date:** 2026-04-21
**Environment:** `http://103.172.236.130:3000` (Chromium 1920×1080, vi-VN, OTP=666666)
**Primary user:** `canbo_tinh` (CB NV Sở Tư pháp Hà Nội — có button trên TVV target)
**Data target:** TVV `268fa2bc-a8b2-4e91-9d41-01002c3924c6` (trạng thái `DANG_HOAT_DONG`)

## Tổng kết

| Category | Count |
|---|---:|
| **Total TC** (manual) | 40 |
| **Automated (executable)** | 16 |
| **Fixme (data/infra block)** | 26 |
| **Passed** | **16 / 16** (100%) |
| **Failed** | 0 |
| **Stability** | 2 lần run liên tiếp đều PASS (16/16) |

## Executable PASS — 16 TCs

| TC ID | Module | Title | Time |
|---|---|---|---:|
| TC_001 | M1 | Mở modal từ SCR-IV-03 bằng button "Cập nhật trạng thái" | 19s |
| TC_002 | M1 | Đóng modal bằng nút Hủy — không lưu | 23s |
| TC_003 | M1 | Đóng modal bằng nút ✕ (Close icon) | 24s |
| TC_004 | M1/M3 | Dropdown DHD chỉ có {Tạm dừng, Vô hiệu hóa} | 21s |
| TC_006 | M2 | Lý do rỗng → báo lỗi bắt buộc | 21s |
| TC_007 | M2 | Lý do 9 ký tự (BVA min-1) → báo lỗi min 10 | 23s |
| TC_009 | M2 | Lý do 11 ký tự (BVA min+1) — không báo lỗi | 26s |
| TC_010 | M2 | Chưa chọn trạng thái → báo lỗi bắt buộc | 22s |
| TC_037 | M2 | Lý do chứa `<script>` — plain text, không thực thi | 25s |
| TC_038 | M2 | Lý do biên 1000 ký tự — UI chặn | 19s |
| TC_016..019 pre-check | M3 | Dropdown DHD không chứa transition sai | 19s |
| TC_031 | M8 | CB NV cùng đơn vị (canbo_tinh) THẤY button | 14s |
| TC_032 | M8 | Lãnh đạo TW KHÔNG thấy button | 14s |
| TC_033 | M8 | QTHT TW KHÔNG thấy button | 23s |
| TC_034 | M8 | CB NV TW cũng THẤY button (BR-AUTH-08 ngoài scope) | 14s |
| TC_034b | M8 | CB NV BN cũng THẤY button | 8s |

## Fixme — 26 TCs (condition unblock)

### Nhóm A — Cần seed dữ liệu hoặc API rollback (15)

| TC ID | Module | Block reason | Unblock |
|---|---|---|---|
| TC_005 | M1 | Không có TVV `TAM_DUNG` trong env (tab rowCount=0) | Seed 1 TVV `TAM_DUNG` hoặc chạy TC_011 trước |
| TC_008 | M2 | Submit thật → phá baseline (chỉ 1 TVV DHD) | Seed TVV phụ / API rollback |
| TC_011-015 | M3 | 5 transition happy-path — submit thật | Seed TVV phụ cho từng state |
| TC_016-019 | M3 | API gọi trực tiếp với state xấu | Token admin + API doc |
| TC_035 | Post | Verify badge + timestamp sau submit | Seed + TC_011 |

### Nhóm B — Cần backend/infra (8)

| TC ID | Module | Block reason | Unblock |
|---|---|---|---|
| TC_020-024 | M4 | Seed VU_VIEC / HOI_DAP đang xử lý gán TVV | Admin seed endpoint |
| TC_025-027 | M5 | Network intercept API Cổng PLQG + submit thật | Seed TVV `cong_khai=true` |
| TC_028 | M6 | MailHog observe sau submit + NHT session | Setup sau TC_011 |
| TC_029-030 | M7 | Audit log DB query | Admin DB/API |

### Nhóm C — Edge cases (3)

| TC ID | Module | Block reason | Unblock |
|---|---|---|---|
| TC_036 | Edge | 2 session CB NV concurrent submit | Seed + 2 context |
| TC_039 | Edge | `page.route().abort()` + submit | Seed phụ |
| TC_040 | Post | Cross-FR (FR-II-06 Phân công VV) | Cần TVV VHH + flow phân công |

## Recon findings (artifact `_recon/recon.json`)

- **Modal DOM confirmed:**
  - Title: "Cập nhật trạng thái tư vấn viên"
  - Form field #1 `#trangThaiMoi` — AntD Select, required
  - Form field #2 `#lyDo` — textarea, required, `maxlength="1000"` (SRS dùng min 10, max không quy định rõ — UI chặn 1000)
  - Footer: `[Hủy]` `[Xác nhận]`
- **Options dropdown khi TVV `DANG_HOAT_DONG`:** `["Tạm dừng", "Vô hiệu hóa"]` — khớp SM-TVV.
- **Visibility button "Cập nhật trạng thái" theo role:**

  | User | Role | Đơn vị | Button visible? |
  |---|---|---|:-:|
  | `canbo_tinh` | CB NV ĐP | Sở TP HN | ✅ |
  | `canbo_tw` | CB NV TW | Cục BTTP | ✅ |
  | `canbo_bn` | CB NV BN | Bộ KH&ĐT | ✅ |
  | `lanhdao_tw` | Lãnh đạo | Cục BTTP | ❌ |
  | `qtht_tw` | QTHT | Cục BTTP | ❌ |

- **Lưu ý về BR-AUTH-08:** theo SRS `6-business-rules-lin-quan.md`, BR-AUTH-08 (phân quyền dữ liệu theo đơn vị) chỉ áp dụng **FR-IV-01, FR-IV-02**. FR-IV-12 ngoài scope → mọi CB NV (bất kể đơn vị/cấp) đều thao tác được. Điểm Q6 trong manual TC (assumption "lock theo đơn vị") là SAI — đã sửa trong automation.

## Ambiguity đã được xác nhận qua recon

| # | Câu hỏi manual | Kết luận sau recon |
|---|---|---|
| Q1 | Max `ly_do`? | **1000 ký tự** (DOM `maxlength="1000"`). Manual giả định 5000 → sửa thành 1000. |
| Q6 | CB NV khác đơn vị có thao tác được? | **Có** (BR-AUTH-08 ngoài scope FR-IV-12). |

## Ambiguity còn mở (cần PO xác nhận)

- Q2: Có bước confirm C12 trước khi submit không? (cần submit để verify)
- Q3: Khi VHH có hủy VV chờ tiếp nhận không?
- Q4: Số lần retry API Cổng PLQG?
- Q5: `TAM_DUNG` có chặn phân công VV mới không?
- Q7: Concurrent có optimistic locking không?

## Files đã tạo

- `pages/TvvListNav.ts` — SPA navigation sidebar → list
- `pages/TvvDetailPage.ts` — SCR-IV-03 focus FR-IV-12
- `pages/CapNhatTrangThaiModal.ts` — modal interactions (recon-backed)
- `data/test-data.ts` — unique/traceable `ly_do` generator
- `tests/m1-ui-modal.spec.ts` — 5 TC (1 fixme)
- `tests/m2-validation.spec.ts` — 7 TC (1 fixme)
- `tests/m3-transition.spec.ts` — 10 TC (9 fixme)
- `tests/m4-guard.spec.ts` — 5 fixme
- `tests/m5-m7-business.spec.ts` — 6 fixme
- `tests/m8-permission.spec.ts` — 5 TC all executable
- `tests/m9-edge-post.spec.ts` — 4 fixme
- `_recon/recon.spec.ts` — SPA-nav recon spec
- `_recon/{recon.json, recon.md, recon_roles.json}` — raw findings

## Commands

```bash
# Full FR
npm run fr-iv-12

# Per module
npm run test:fr-iv-12:m1
npm run test:fr-iv-12:m2
npm run test:fr-iv-12:m3
npm run test:fr-iv-12:m8

# 1 TC
npx playwright test --project=fr-iv-12 -g "TC_004"

# Recon
npm run fr-iv-12-recon
```
