# Phase B — TC Result: 08-TC-FR-V.II-08-thong-bao-TVV.md

**Module:** FR-06 Chi trả — W4.2 B8
**Run date:** 2026-05-10
**HSCT:** HSCT068 (DA_THANH_TOAN sau B6 TT-005)

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-TB-001 | PARTIAL | API `/thong-baos?pageSize=100` cho cb_nv_tw_01 trả về 100 TB. Có TB "Hồ sơ chi trả HSCT000068 đã thanh toán" + "đã được phê duyệt" — BR-NOTIF-01 verified ✅. **Cần test login tvv_01** để verify scope DS TB của TVV (deferred do session timeout) |
| TC-CT-TB-002 | DEFERRED | Click TB → mark daDoc=true. UI test cần login tvv. Defer |
| TC-CT-TB-003 | DEFERRED | Tải file đính kèm QĐ phê duyệt + biên nhận. UI test |
| TC-CT-TB-004 | DEFERRED | Scope BR-AUTH-08 (TVV scope) — cần login tvv_02 + verify không thấy TB của tvv_01. Defer |
| TC-CT-TB-005 | DEFERRED | Empty state placeholder — cần login tvv_03 (BNI). Defer |
| TC-CT-TB-006 | N/A | Pagination > 100 TB — env có 100+ TB cho cb_nv_tw_01 nhưng cần test cho TVV. Defer |

## Tổng kết

- **Total:** 6 TC
- **PARTIAL:** 1 (TB-001 verify TB CHI_TRA sinh ra sau UC79+UC80 ✅)
- **DEFERRED:** 4 (cần login TVV — session limitation)
- **N/A:** 1

**Conclusive:** 1/6 = **16.7%** — không có BUG.

## Findings

### Finding-TB-001 (positive) — TB sinh đúng sau UC79+UC80

Sau:
- POST `/phe-duyet` HSCT068 → TB "Hồ sơ chi trả HSCT000068 đã được phê duyệt" sinh ra cùng timestamp
- POST `/cap-nhat-thanh-toan` → TB "Hồ sơ chi trả HSCT000068 đã thanh toán" sinh ra

Verified BR-NOTIF-01 hoạt động cho UC79 + UC80.

### OBS-TB-001 — TB nguoiNhanId

cả 2 TB cho HSCT068 có `nguoiNhanId = cb_nv_tw_01.id` (chính người thực hiện). Theo SRS:
- UC79 PD: TB **CB NV (người trình)** + TVV + DN
- UC80 TT: TB **DN** + TVV

cb_nv_tw_01 nhận TB UC79 đúng (là người trình PD = nguoiGuiDuyetId). Nhưng nhận TB UC80 (thanh toán) — không khớp spec (spec nói chỉ DN+TVV).

Tuy nhiên HSCT068 có:
- `tuVanVienId = null` → không có TVV để gửi
- `doanhNghiep` = Cty Hữu Nghị TW không có DN account trong users.csv → DN không có user receiver

Có thể fallback gửi cho người tạo/người duyệt khi không có DN/TVV receiver. **Verify pending** với BA và HSCT có TVV thực.

## Recommendation

Re-test khi env có HSCT với TVV gắn + DN account match. Login tvv_xx để verify scope BR-AUTH-08.
