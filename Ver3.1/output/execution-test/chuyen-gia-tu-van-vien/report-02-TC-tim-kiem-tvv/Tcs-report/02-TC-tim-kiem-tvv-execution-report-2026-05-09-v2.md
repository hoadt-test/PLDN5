# Execution Report — File 02 Tìm kiếm TVV (FR-IV-02) — RE-TEST v2

**Ngày:** 2026-05-09 · **Tester:** Claude (cb_nv_tw_01 — đúng role per Permission Matrix)
**TC source:** `output/test-cases/CG-TVV/02-TC-FR-IV-02-tim-kiem-tvv.md` (19 TC tổng)

---

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 5 | TC-TIMKIEM-001, TC-TIMKIEM-002, TC-TIMKIEM-101, TC-TIMKIEM-301, TC-TIMKIEM-UI-01 (sau revise) |
| 🚫 FAIL | 2 | TC-TIMKIEM-005 (empty state text — BUG-006) + **TC-TIMKIEM-201 (Export API 404 — BUG-008 NEW REAL CRITICAL)** |
| ⏸️ DEFERRED | 12 | TC-003/004/102/103/104/105/202/302..307 — chưa test do bandwidth |
| **Tổng** | **19** | |

---

## Findings

### ✅ PASS new
**TC-TIMKIEM-UI-01 — REVISED PASS:** Với cb_nv_tw_01:
- Heading "Quản lý Tư vấn viên" ✅
- Nút "Thêm TVV" ✅
- Nút "Xuất Excel" ✅
- 10 tabs đúng SM-TVV (Đang HĐ default, Tạm dừng, Mới đăng ký 1, Chờ thẩm định, Yêu cầu bổ sung 2, Đang thẩm định, Chờ phê duyệt, Chờ kích hoạt tài khoản, Từ chối, Vô hiệu hóa)
- 6 filter ✅
- Table 11 cột (Ảnh, Mã TVV, Họ tên, Loại, Lĩnh vực, Tổ chức, Điểm ĐG, Trạng thái, Ngày công nhận, Công khai, Hành động)
- Action row: Xem (link `/{id}`) + Sửa (link `/{id}/chinh-sua`) + Xóa ✅

### 🚫 FAIL new
**TC-TIMKIEM-201 — Export PL1 BTP** — **REAL BUG-CGTVV-008 Critical**
- Click nút "Xuất Excel" → Network call `GET /api/v1/tu-van-viens/export?trangThai=HOAT_DONG` → **404 Not Found**
- Console error logged
- KHÔNG file download, KHÔNG toast user notification
- Backend chưa implement endpoint export TVV
- **Comparison**: TC TV Export endpoint `POST /api/v1/to-chuc-tu-vans/export` PASS 200 — chỉ TVV API thiếu

---

## Conclusions

- Search core + filter + Sửa link đều PASS với cb_nv_tw_01
- **CRITICAL ship-block**: BUG-CGTVV-008 backend Export TVV API 404 → block compliance Phụ lục 1 BTP
- Recommendation: Backend dev implement endpoint `GET /api/v1/tu-van-viens/export` với tham số filter + return file Excel theo mẫu QĐ 1322/QĐ-BTP
