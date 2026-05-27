# Seed Walking Progress — W3.2 Vụ việc Round 2 — 2026-05-10 chiều

## Achievements

| # | Transition | Role | Status | Evidence |
|---|---|---|---|---|
| 1 | `DA_TIEP_NHAN → DANG_KIEM_TRA` | CB NV | ✅ Verified prior session | VV-510-002 đã ở DANG_KIEM_TRA khi bắt đầu |
| 2 | `DANG_KIEM_TRA → DA_PHAN_CONG` | CB NV | ✅ **R2 NEW** | VV-510-002 advanced via [Phân công] modal — chọn `nht_tc001_btp_tw` |
| 3 | `DA_PHAN_CONG → DANG_XU_LY` | NHT | ✅ **R2 NEW** | NHT login OK + click [Chấp nhận] → state advance |
| 4 | `DANG_XU_LY → CHO_PHE_DUYET` | CB NV | ❌ **GUARD ENFORCED** | POST `/trinh-phe-duyet` → HTTP 409 vì NHT chưa cập nhật KQ |
| 5 | NHT Cập nhật KQ (DANG_XU_LY) | NHT/CB NV | ⚠️ **PARTIAL** | Modal mở OK nhưng submit fail do session expire trước Xác nhận |
| 6 | `CHO_PHE_DUYET → DA_DUYET` | CB PD | ⏸️ **BLOCKED** | Cần KQ saved + login cb_pd_tw_01 |
| 7 | `DA_DUYET → HOAN_THANH` | CB NV | ⏸️ **BLOCKED** | Cascade |
| 8 | `HOAN_THANH → DA_DANH_GIA` | CB NV/DN | ⏸️ **BLOCKED** | Cascade |

## Critical findings R2

### 🎯 CRITICAL FIX VERIFY
- **BUG-VV-A3-003 R7 (CG/NHT 403)** — ✅ **FIXED!** `nht_tc001_btp_tw` login OK + sidebar có "Quản lý vụ việc hỗ trợ pháp lý" + thấy VV được phân công + click [Chấp nhận] thành công. R7 critical bug đã close.

### 🎯 Modal Phân công UI verify
- **BUG-VV-A3-001 R7 (modal 1 dropdown thay 3 cột + 2 thẻ)** — ⚠️ **PARTIAL FIX**: 2 thẻ "Cá nhân"/"Tổ chức tư vấn" ✅, dropdown gợi ý 8 NHT/TVV với metadata "[NHT/TVV] Họ tên (mã) — N VV đang xử lý" ✅, ghi chú ✅. Nhưng **3 cột phân công** (Người chính/Phối hợp/Quan sát) vẫn chưa có.

### 🆕 NEW R2 findings

| ID | Severity | Title | Evidence |
|---|---|---|---|
| **OBS-VV-TIMELINE-001** | Medium | Timeline label raw enum chưa Vietnamese | After NHT [Chấp nhận]: timeline ghi "XAC_NHAN_PHAN_CONG" thay vì "Xác nhận phân công". Spec timeline yêu cầu UI label tiếng Việt. |
| **OBS-VV-DXL-002** | Major | NHT trên DANG_XU_LY state KHÔNG có button [Cập nhật Kết quả] | Spec srs-fr-05 bảng action: "DANG_XU_LY → [Cập nhật Kết quả] (NHT/CB NV)". Thực tế NHT login thấy accordion 6 read-only "Tư vấn viên chưa cập nhật kết quả." không có button update. Chỉ CB NV mới có button [Cập nhật kết quả] toolbar. → NHT không thể fulfill spec UC65. |
| **OBS-VV-DKT-003** | Observation | DANG_KIEM_TRA state UI có 3 nút action riêng [Phân công]/[Yêu cầu bổ sung]/[Không đạt] thay vì 1 nút [Hoàn tất Kiểm tra] với dropdown kết luận | Per spec srs-fr-05:1750. Functional output đúng, chỉ khác UX. |
| **OBS-VV-FRONTLOAD-004** | Major | Tabs DANG_KIEM_TRA → DA_PHAN_CONG bypass form Kiểm tra HS | Click [Phân công] trên DANG_KIEM_TRA advance state mà không yêu cầu fill 6 hạng mục checklist (Đạt/Không đạt). Spec srs-fr-05:516-522 yêu cầu CB NV input checklist trước khi chuyển state. Cần BA confirm: bypass có hợp lệ? |

### Env constraint phát hiện R2

- **Session timeout ngắn ~3 phút** — block multi-step UI flow. Mỗi user switch + form submit cần fresh login. Cumulative ≥6 lần re-login trong session.
- **NHT account `nht_tc001_btp_tw` password = `Secret@123`** ✅ confirmed working. Các NHT/CG khác (`tvv_r11_a16`, `nht_01..03`, `ngo_15`) password ≠ Secret@123.

## Bug verify R7 status update

| R7 Bug | Severity | R2 status |
|---|---|---|
| BUG-VV-A3-001 (Major) | Modal 1 dropdown | ⚠️ PARTIAL FIX |
| BUG-VV-A3-002 (Medium) | UI 10 state vs spec 6 | ⚠️ Doc-only — không test |
| **BUG-VV-A3-003 (Critical)** | **CG/NHT /403** | ✅ **FIXED — VERIFIED R2** |
| BUG-FORM-TVV-TC-001 | Combobox TC TV cũ | ⏸️ chưa test (W2.2 scope) |
| BUG-FORM-TVV-TC-002 | Combobox unmount | ⏸️ chưa test |

## Workflow seed data

VV-510-002 (`dce4c308-b550-4823-af90-a2a13a387eaa`) hiện ở state `DANG_XU_LY`:
- `nguoiHoTroId`: aec7096d... (`tvv_r11_a16` cũ, đã re-phân công sang `nht_tc001_btp_tw`)
- Phân công user: `nht_tc001_btp_tw` (NHT-BTP-TW-0005, hoTen "NHT TC001 Test BTP TW")
- `ketQuaTomTat`: NULL (chưa save)
- `version`: 4

## Resume R3

Để tiếp seed walking:
1. **Re-do Cập nhật KQ** với cb_nv_tw_01 — chạy nhanh trong session window 3 phút
2. **Trình PD** sau khi KQ saved — verify advance CHO_PHE_DUYET
3. **Login cb_pd_tw_01** Phê duyệt → DA_DUYET
4. **CB NV cập nhật KQ cuối** → HOAN_THANH
5. **Đánh giá** → DA_DANH_GIA (full lifecycle)

Sau đó: re-run các TC unblocked B7/B8/B9/B10/B11.

## Block ship

- **OBS-VV-DXL-002 Major (NEW)** — NHT không có UI [Cập nhật KQ] trên DANG_XU_LY, vi phạm spec UC65 NHT là tác nhân chính. Block compliance.

## Files updated

- `seed-walking-progress-2026-05-10.md` (this)
- `report-07-phan-cong-xac-nhan/Tcs-report/07-TC-phan-cong-execution-report-2026-05-10-round2.md`
- `report-07-phan-cong-xac-nhan/seed-report/seed-VV-510-002-DA_PHAN_CONG-2026-05-10.md`
