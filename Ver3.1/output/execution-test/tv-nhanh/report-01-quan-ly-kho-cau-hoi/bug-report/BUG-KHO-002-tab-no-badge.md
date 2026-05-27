# BUG-KHO-002 — 3 tab Tất cả/Đã duyệt/Chờ duyệt thiếu badge số đếm

> **Severity:** Medium (UX gap, không block functional)
> **Module:** FR-13 / SCR-X2-01
> **TC Trace:** TC-KHO-002 + SRS line 527 (SCR-X2-01 filter-bar row 3)

## Mô tả

UI hiện tại render 3 tab nhãn thuần text:
- `Tất cả`
- `Đã duyệt`
- `Chờ duyệt`

KHÔNG có badge số đếm bên cạnh nhãn.

## 2-source verify

1. **SRS local** line 527: "3 tab: Tat ca / Da duyet (DA_DUYET + hieu_luc=1) / Cho duyet (CHO_DUYET). **Badge so dem**".
2. **NotebookLM** 4dd0675e cross-check: SCR-X2-01 spec yêu cầu badge số đếm để CB PD biết số record cần duyệt.
3. **TC-KHO-002** expected: "Mỗi tab hiển thị badge số đếm chính xác".

→ Đây là spec violation rõ ràng.

## Bước tái hiện

1. Login `cb_nv_tw_01`. Navigate `/tv-nhanh/kho-cau-hoi`.
2. Quan sát 3 tab Tất cả / Đã duyệt / Chờ duyệt.

## Hiện trạng

Tab chỉ render text — không có chip/badge số đếm. So sánh với module khác (vd. FR-04 Mạng lưới TVV), tab có pattern `Tab 1 (5)` hoặc badge `(5)`.

## Kỳ vọng

```
[Tất cả 25] [Đã duyệt 15] [Chờ duyệt 8]
```

Hoặc badge bên phải nhãn dạng pill `5`.

## Tác động

- CB PD phải click vào tab "Chờ duyệt" mới biết có 8 record cần xử lý.
- Reduce productivity của bộ phận duyệt.

## Ship-blocker?

Không (UX gap). Có thể ship + fix sau.
