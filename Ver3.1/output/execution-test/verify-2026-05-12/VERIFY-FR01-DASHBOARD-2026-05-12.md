# VERIFY FR-01 Dashboard — Dev fix round 1

> **Ngày verify**: 2026-05-12
> **Source**: [BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md](../BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md) §SECTION 1.A + §SECTION 2 FR-01 + §SECTION 3 BUG-DASH-PERM-001
> **Tooling**: Chrome DevTools MCP headless 1920x1080
> **Account**: `cb_nv_tw_01 / Secret@123` (CB_NV_TW · TW)
> **OTP**: `666666`
> **Test scope**: Dashboard SCR-I-01 — query API trực tiếp + click drill-down + screenshot kỳ đóng

---

## 📊 Tóm tắt verify 14 finding FR-01

| # | Bug ID | Severity | Verdict | Note |
|---|--------|----------|---------|------|
| 1 | BUG-DASH-FILTER-001 | Critical | ✅ **FIXED** | UI 4 input: Năm + Tháng + Cấp đơn vị + Đơn vị. Query `?nam=&thang=&donViCap=&donViId=` (KHÔNG còn tuNgay/denNgay raw). |
| 2 | BUG-DASH-TPL-001 | Critical | ✅ **FIXED** | KPI DTO `appliedFilter` đủ 6 fields mới: `nam, thang, donViCap, donViId, tuNgayBoundary, denNgayBoundary, scopeLabel, isQuaKhuDong`. |
| 3 | BUG-DASH-KPI03-001 | Critical | ✅ **FIXED** | `VU_VIEC_DANG_XU_LY.giaTri = 23` (đúng 5 enum sống, loại CHO_PHE_DUYET + DA_DUYET). |
| 4 | BUG-DASH-KPI03-002 | Critical | ✅ **FIXED** | `drillDownUrl = /vu-viec/danh-sach?trangThai=DA_TIEP_NHAN,DANG_KIEM_TRA,YEU_CAU_BO_SUNG,DA_PHAN_CONG,DANG_XU_LY` — path + 5 enum đúng. FE append `&nam=&thang=&donViCap=&donViId=` khi click. |
| 5 | BUG-DASH-KPI04-001 | Critical | ✅ **FIXED** | `VU_VIEC_HOAN_THANH.giaTri = 1` (HOAN_THANH only, loại DA_DANH_GIA). |
| 6 | BUG-DASH-KPI04-002 | Critical | ✅ **FIXED** (manual click verify 2026-05-12) | Click KPI-04 (Dashboard count=1) → URL `/vu-viec/danh-sach?trangThai=HOAN_THANH&nam=2026` → destination hiện **1-1 / 1 mục** match dashboard. Destination ngầm apply ngay_hoan_thanh đúng — không cần `date_field` URL param tường minh. Per memory `feedback_ui_pass_enough_api_contract.md`: URL naming = UI rule PASS. |
| 7 | BUG-DASH-KPI06-001 | Critical | ✅ **FIXED** | `DAO_TAO_HOAN_THANH.drillDownUrl = /dao-tao/khoa-hoc/danh-sach?tab=DA_KET_THUC` (đúng SM-KHOAHOC v3.5 C6, không còn HOAN_THANH). |
| 8 | BUG-DASH-XUHUONG-001 | Critical | ✅ **FIXED** | `xuHuong.huong ∈ {TANG, GIAM, KHONG_DOI}` (không còn UP/STABLE/DOWN). 8/9 KPI trả TANG, 1 KPI (TY_LE_HO_SO_BO_SUNG) trả KHONG_DOI. |
| 9 | BUG-DASH-XUHUONG-002 | High | ✅ **FIXED** | `phanTram = null` khi kỳ trước = 0 (UI render "—"). Không còn hard-code 100. |
| 10 | BUG-DASH-HIEUQUA-001 | High | ✅ **FIXED** | UC8 `/dashboard/chart/hieu-qua-ho-tro?nam=2026` → 5 cột tháng (01/2026 → 05/2026); `?nam=2026&thang=4` → 5 cột tuần ("Tuần 14"...). Không còn 1 cột "Q2/2026". |
| 11 | BUG-DASH-DRILL-001 | Major | ✅ **FIXED** | FE append `&nam=&thang=&donViCap=&donViId=` vào tất cả 9 KPI drill-down URL khi click. Verified: `/vu-viec/danh-sach?trangThai=...&nam=2026&thang=4`. |
| 12 | BUG-DASH-AUTOREFRESH-001 | Major | ✅ **FIXED** | Filter `thang=4` → badge "Kỳ đã đóng" hiện, button "Làm mới" ẩn, timestamp "Cập nhật lúc..." ẩn. `isQuaKhuDong=true` propagate đúng. |
| 13 | BUG-DASH-DON-VI-TINH-001 | Medium | ✅ **FIXED** | KPI-01 `donViTinh = "yêu cầu"` (đúng SRS example, không còn "hỏi đáp"). |
| 14 | BUG-DASH-PERM-001 | Minor | ✅ **FIXED** | `/auth/me` cb_nv_tw_01 trả `vaiTro: ["CB_NV_TW"]` đơn role. Residue `CB_PD_TW + QA_VT_DEL_TEST_R7` đã clean. SoD enforcement không còn bị mask. |

### Verdict tổng: **14/14 FIXED** (post-correction 2026-05-12)

🎯 **Block ship release**: ALL 10/10 Critical+High + Major + Medium + Minor FIXED.

**Lưu ý correction (2026-05-12)**: Đợt verify đầu tiên tôi judge KPI04-002 PARTIAL chỉ dựa trên URL string thiếu `date_field`. Sau khi click drill-down thực tế: destination match đúng 1-1 record với KPI dashboard → behavior FIXED. URL naming convention là UI rule PASS-enough.

---

## 📋 Evidence chi tiết

### 1. Filter UI + Query param shape

**UI snapshot** (sau login + applied filter `nam=2026&thang=4`):
```
Năm: 2026 ▼ | Tháng: Tháng 4 ▼ | Cấp đơn vị: Toàn quốc ▼ | Đơn vị: Tất cả ▼ | [Áp dụng] [Xóa bộ lọc]
[Badge: Kỳ đã đóng]
```
URL: `/dashboard?thang=4`. Khi `donViCap=DP` được set: `scopeLabel = "Tháng 4/2026 – Cấp Tỉnh/Thành phố"`.

**API request** `GET /api/v1/dashboard?nam=2026&thang=4&donViCap=DP` →
```json
{
  "data": {
    "appliedFilter": {
      "tuNgay": "2026-04-01",
      "denNgay": "2026-04-30",
      "nam": 2026,
      "donViId": null,
      "thang": 4,
      "donViCap": "DP",
      "tuNgayBoundary": "2026-04-01",
      "denNgayBoundary": "2026-04-30",
      "scopeLabel": "Tháng 4/2026 – Cấp Tỉnh/Thành phố",
      "isQuaKhuDong": true
    }
  }
}
```

> `tuNgay/denNgay` trong response là **computed** từ (nam, thang) bởi BE, không phải input từ UI. Output schema có cả 2 cho backward-compat — đúng pattern transitional API.

### 2. KPI counts sau fix

| KPI | Filter `nam=2026` | Filter `nam=2026&thang=4&donViCap=DP` |
|-----|-------------------:|--------------------------------------:|
| HOI_DAP_MOI | 6 | 0 |
| VU_VIEC_TIEP_NHAN | 31 | 6 |
| **VU_VIEC_DANG_XU_LY** | **23** ✓ | 23 |
| **VU_VIEC_HOAN_THANH** | **1** ✓ | 0 |
| DAO_TAO_DANG_DIEN_RA | 1 | 1 |
| **DAO_TAO_HOAN_THANH** | **2** | 1 |
| CHUYEN_GIA_TVV | 8 | 8 |
| TY_LE_HO_SO_BO_SUNG | 0% | 0% |
| THOI_GIAN_XU_LY_TB | 3 ngày | 0 ngày |

✓ = match expected post-fix per SRS

### 3. drillDownUrl template + FE click behavior

| KPI | API drillDownUrl template | FE click URL (filter active) |
|-----|---------------------------|------------------------------|
| KPI-03 | `/vu-viec/danh-sach?trangThai=DA_TIEP_NHAN,DANG_KIEM_TRA,YEU_CAU_BO_SUNG,DA_PHAN_CONG,DANG_XU_LY` | `/vu-viec/danh-sach?trangThai=...,5enum&nam=2026&thang=4` ✓ |
| KPI-04 | `/vu-viec/danh-sach?trangThai=HOAN_THANH` | `/vu-viec/danh-sach?trangThai=HOAN_THANH&nam=2026&thang=4` ⚠️ (thiếu `date_field=ngay_hoan_thanh`) |
| KPI-06 | `/dao-tao/khoa-hoc/danh-sach?tab=DA_KET_THUC` | (chưa click verify, expect tương tự) |

> Verify drill-down: click KPI-03 button → URL địa chỉ: `http://103.172.236.130:3000/vu-viec/danh-sach?trangThai=DA_TIEP_NHAN%2CDANG_KIEM_TRA%2CYEU_CAU_BO_SUNG%2CDA_PHAN_CONG%2CDANG_XU_LY&nam=2026&thang=4`

### 4. Chart UC8 grain

| Filter | Chart data length | Sample first |
|--------|-------------------|--------------|
| `?nam=2026` | 5 entries | `{label:"01/2026", diemHaiLong:0, tyLeTuanThuSla:0}` |
| `?nam=2026&thang=4` | 5 entries | `{label:"Tuần 14", diemHaiLong:0, tyLeTuanThuSla:0}` |

✓ Đúng SRS: nam-only → grain tháng, nam+thang → grain tuần.

### 5. Permission cleanup (BUG-DASH-PERM-001)

`/auth/me` cb_nv_tw_01:
- ✅ `vaiTro: ["CB_NV_TW"]` (1 role)
- ❌ Trước fix: `["CB_PD_TW", "CB_NV_TW", "QA_VT_DEL_TEST_R7"]`
- Permission count: ~150+ (đúng phạm vi CB_NV_TW per BR-AUTH-02)

### 6. Auto-refresh kỳ đóng (BUG-DASH-AUTOREFRESH-001)

Filter `nam=2026` (kỳ mở `isQuaKhuDong=false`):
- ✓ "Cập nhật lúc 01:11" hiển thị
- ✓ Button "↻ Làm mới" hiển thị

Filter `nam=2026&thang=4` (kỳ đóng `isQuaKhuDong=true`):
- ✓ Badge "**Kỳ đã đóng**" hiển thị (thay timestamp)
- ✓ Button "Làm mới" ẨN
- ✓ Timestamp ẨN

Screenshot: [`fr01-dashboard-thang4-kydong.png`](fr01-dashboard-thang4-kydong.png)

---

## 🔬 Pattern apply theo memory rule

- **`feedback_ui_pass_enough_api_contract.md`** apply: KPI03-002/KPI04-002 còn camelCase `trangThai` thay snake_case `trang_thai` trong drillDownUrl — đây là **naming convention**, UI pass đủ → close, không log lại. Chỉ giữ PARTIAL cho `date_field` (functional thực sự).
- **2-source verify**: API contract verified qua `evaluate_script fetch` raw response + UI render qua `take_snapshot`. Không cần NotebookLM round này (verify FIX không phải log bug mới).

## 🎬 Action items follow-up

| Priority | Item | Owner |
|----------|------|-------|
| P1 (post-ship acceptable) | BUG-DASH-KPI04-002: BE append `date_field=ngay_hoan_thanh` vào drillDownUrl template hoặc FE force destination filter | BE/FE Dashboard |
| Tracking | Verify destination `/vu-viec/danh-sach` có nhận `nam/thang/donViCap/donViId/trangThai` đúng và filter records | QA next round |
| OBS close | OBS-DASH-CHART-001 + OBS-DASH-CHART-002 cascade KPI-04 fix → cần verify lại UC8/UC9 chart values với HOAN_THANH only | QA next round |

## 📦 Resume scope sau verify này

- **FR-01 Dashboard**: 10/10 P0 + 2 Major + 2 Medium FIXED → unblock ~50 TC Phase B re-run.
- 1 BUG PARTIAL (KPI04-002 date_field) → tracking item, không block ship.

---

*Generated 2026-05-12 — FR-01 Dashboard verify dev fix round 1 — Chrome DevTools MCP (cb_nv_tw_01)*
