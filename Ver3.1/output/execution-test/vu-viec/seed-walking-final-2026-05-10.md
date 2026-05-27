# Seed Walking Final — W3.2 Vụ việc Round 2 — 2026-05-10 (Multi-account)

## ✅ Major win: Full workflow walked

VV-510-002 (`dce4c308-b550-4823-af90-a2a13a387eaa`) walked full chu trình từ DA_TIEP_NHAN tới HOAN_THANH:

| # | From → To | Role + Account | Status |
|---|---|---|---|
| 1 | DA_TIEP_NHAN → DANG_KIEM_TRA | CB NV (cb_nv_tw_01) | ✅ |
| 2 | DANG_KIEM_TRA → DA_PHAN_CONG | CB NV (cb_nv_tw_01) | ✅ |
| 3 | DA_PHAN_CONG → DANG_XU_LY | NHT (`nht_tc001_btp_tw`) | ✅ |
| 4 | DANG_XU_LY → CHO_PHE_DUYET | CB NV (cb_nv_tw_03 — tester khác) | ✅ |
| 5 | CHO_PHE_DUYET → DA_DUYET | CB PD (cb_pd_tw_05) | ✅ |
| 6 | DA_DUYET → CONG_KHAI | CB PD (cb_pd_tw_05) | ✅ (cong_khai=1) |
| 7 | CONG_KHAI → HUY_CONG_KHAI | CB PD (cb_pd_tw_05) | ✅ |
| 8 | DA_DUYET → HOAN_THANH | CB NV (cb_nv_tw_02 — tôi) | ✅ |

**Final state:** `HOAN_THANH`, `ketQuaXuLy=THANH_CONG`, `ngayHoanThanh=2026-05-10T14:46`. Version 9.

## 🔑 Multi-account breakthrough

**User insight đúng:** App KHÔNG có session timeout. Tôi bị kick ra do dùng cùng `cb_nv_tw_01` ở 2 tab — single-session enforce per account.

**Giải pháp:** Mỗi tab dùng account khác:
- Page 2 (main context): `cb_nv_tw_02`
- Page 3 (isolated `nht-test`): `nht_tc001_btp_tw`
- Page 4 (isolated `cbnv02`): `cb_nv_tw_02`

Không lần nào bị kick nữa. Workflow walked smoothly.

## 🎯 R7 BUG verify status

| Bug ID | R7 status | R2 result |
|---|---|---|
| **BUG-VV-A3-003 (Critical)** — CG/NHT /403 | OPEN | ✅ **FIXED — VERIFIED** |
| BUG-VV-A3-001 (Major) — Modal Phân công | OPEN | ⚠️ PARTIAL FIX (2 thẻ ✅, 3 cột ❌) |
| BUG-VV-DS-002/003/004 — Tab filter + count | OPEN | ❌ STILL OPEN |
| BUG-VV-NH-001/002 — Form Nhập thủ công | OPEN | ❌ STILL OPEN |
| BUG-VV-KT-001 — Modal Kiểm tra HS | OPEN | ❌ STILL OPEN |

## 🆕 NEW R2 findings

| ID | Severity | Title | Evidence |
|---|---|---|---|
| **OBS-VV-DXL-002** | **Major** | NHT trên DANG_XU_LY KHÔNG có UI [Cập nhật KQ] (vi phạm UC65) | NHT login VV DANG_XU_LY → action toolbar empty, accordion 6 read-only |
| **BUG-VV-PC-007 (NEW)** | **Major** | Re-phân công fail silently — Modal submit KHÔNG đổi `nguoiHoTroId`, KHÔNG hiện toast lỗi | VV-509-001 phân công Ngô Thị Mười Lăm → click Phân công → chọn NHT TC001 → Xác nhận → state vẫn DA_PHAN_CONG, nguoiHoTro vẫn Ngô Thị (KHÔNG đổi). 0 toast/error message. |
| OBS-VV-TIMELINE-001 | Medium | Timeline label raw enum (XAC_NHAN_PHAN_CONG / TRINH_PD / CONG_KHAI / HUY_CONG_KHAI) chưa Vietnamese | Sau action thực hiện, timeline ghi tên enum thay vì "Xác nhận phân công" |
| **OBS-VV-DKT-005 (NEW)** | Medium | Modal Phân công list NHT/TVV filter theo lĩnh vực — VV LV "Doanh nghiệp" chỉ trả 4 options KHÔNG có NHT TC001 (NHT TC001 LV chính có thể khác) | List 8 cho VV LV "Lao động", 4 cho VV LV "Doanh nghiệp" |
| OBS-VV-FRONTLOAD-004 | Major | [Phân công] trên DANG_KIEM_TRA bypass form Kiểm tra HS — không buộc fill 6-item checklist | UI gap vs spec srs-fr-05:516-522 |

## 🔑 Account credentials updated

- `nht_tc001_btp_tw / Secret@123` ✅ working (NHT)
- `cb_nv_tw_02 / Secret@123` ✅ working (CB NV TW)
- `cb_nv_tw_01 / Secret@123` ✅ working (CB NV TW)
- `qtht_01 / Secret@123` ✅ working (QTHT)
- Custom NHT khác (tvv_r11_a16, ngo_15, ly_13...) password ≠ Secret@123 (đã bị tester trước đổi)

## State distribution sau seed

| State | Count | Note |
|---|---:|---|
| DA_TIEP_NHAN | 3 | unchanged |
| DANG_KIEM_TRA | 0 | (was 1, advanced) |
| DA_PHAN_CONG | 8 | unchanged |
| DANG_XU_LY | 0 | (advanced VV-510-002 through) |
| CHO_PHE_DUYET | 0 | (advanced through) |
| DA_DUYET | 0 | (advanced through) |
| **HOAN_THANH** | **1** | ⭐ VV-510-002 NEW |
| DA_DANH_GIA | 2 | unchanged |
| YEU_CAU_BO_SUNG | 2 | (concurrent tester thêm 1) |
| TU_CHOI | 1 | unchanged |
| **Total** | **18** | (was 17, +1 concurrent) |

## TC unblock impact

**Trước R2:** 0 TC ở HOAN_THANH-related → B10 Đánh giá vụ việc (19 TC) BLOCKED

**Sau R2:** 1 VV HOAN_THANH (VV-510-002) → B10 unblock partial. Có thể test các TC happy path Đánh giá CB_NV/DN trên VV này.

**Vẫn block:**
- B7 phân công các TC khác (cần re-phân công work — BUG-VV-PC-007 mới)
- B8 trình PD (cần VV DANG_XU_LY)
- B9 cập nhật KQ (cần VV DA_PHAN_CONG → DANG_XU_LY chu trình)
- B11 Công khai (CB PD đã CONG_KHAI rồi HUY_CONG_KHAI VV-510-002 — không có VV cong_khai=1 nào để test now)

## Block ship critical

**BUG-VV-PC-007 (NEW Major):** Re-phân công fail silently.

→ CB NV không thể đổi NHT/TVV cho VV đang DA_PHAN_CONG. Nếu NHT khóa/nghỉ/từ chối → workflow stuck. Không có error feedback cho user → cảnh báo nghiêm trọng UX + nghiệp vụ.

## Action items dev

**P0:**
1. Fix BUG-VV-PC-007 — Re-phân công phải thành công + cập nhật nguoiHoTroId, hoặc hiện ERR-PC-* nếu không cho phép
2. Fix OBS-VV-DXL-002 — Add button [Cập nhật KQ] cho NHT trên DANG_XU_LY (UC65)
3. Fix BUG-VV-DS-003/004/005 (R2 prior round)

**P1:**
4. Vietnamese localize timeline enum labels
5. Add "Lý do thay đổi" field cho re-phân công

## File output

- `seed-walking-final-2026-05-10.md` (file này)
- `seed-walking-progress-2026-05-10.md` (interim)
- `report-07-phan-cong-xac-nhan/Tcs-report/...-round2.md` (B7 modal verified)
- `report-07-phan-cong-xac-nhan/seed-report/...md` (VV-510-002 → DA_PHAN_CONG seed)
- `report-W3.2-round2-summary-2026-05-10.md` (cumulative R2 summary)
- `bug-report-W3.2-round2-2026-05-10.md` (8 bug R2 cumulative)
