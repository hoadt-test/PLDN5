# Seed Report — `01-TC-nhat-ky-he-thong.md`

> **Phase B Seed** · **Date:** 2026-05-07 · **Module:** QTHT — Nhật ký HT · **Tester role:** QTHT (qtht_01)

## 1. Data check trước Run

**Verify env state — KHÔNG cần seed thêm:**

| Resource | Yêu cầu cho TC | Env state | Action |
|---|---|---|---|
| Bảng AUDIT_LOG | ≥1 record để verify list | **593 records** (đa dạng module + entity + action) | ✅ skip seed |
| Module values | 12 module spec (Hỏi đáp, Đào tạo, CG-TVV, Vụ việc, Chi trả, DN, Đánh giá, Biểu mẫu, Quản trị, Báo cáo, Tư vấn, CT HTPLDN) | Quan sát thấy: BIEU_MAU, CHUYEN_GIA_TVV, HO_SO_CHI_TRA, "—" (NULL); cần verify dropdown để confirm 12 | ⏳ verify trong B-Run |
| Hành động values | 7 spec (Tạo, Sửa, Xóa, Phê duyệt, Từ chối, Đăng nhập, Đăng xuất) | Quan sát thấy: Tạo mới, Cập nhật, Xóa, PHE_DUYET, TU_CHOI, THAM_DINH, Đăng nhập, Đăng xuất, DOWNLOAD, Bỏ công khai, Công khai, Xuất dữ liệu, Chờ xác minh OTP, UNKNOWN | ⏳ verify dropdown trong B-Run |
| User accounts | qtht_01 (QTHT) + cb_pd_tw_01 (CB_PD) + cb_nv_tw_01 (CB_NV) cho test phân quyền | Login qtht_01 PASS; cb_pd_tw_01/cb_nv_tw_01 sẽ login khi Section F | ✅ ready |
| Total records ≥50 | Để test pagination + sticky header | 593 records / 50 = 12 trang | ✅ |
| Records ≥100 | TC-NKHT-021 next/prev | 593 > 100 | ✅ |
| Records ≥10.000 | TC-NK-V31-03 export 10K limit | Chưa đủ — 593 < 10K | ⚠️ skip TC-NK-V31-03 (data gap) |
| Records ≥50.000 | TC-NKHT-028 truncate 50K | Chưa đủ | ⚠️ skip TC-NKHT-028 (data gap) |
| Records ≥100.000 | TC-NKHT-044 PERF-04 < 3s | Chưa đủ | ⚠️ skip TC-NKHT-044 (data gap) |
| Tài khoản đã VO_HIEU_HOA | TC-NKHT-017 dropdown vẫn show | Pending verify in B-Run | ⏳ |
| Log PUBLISH/UNPUBLISH | TC-NKHT-018 verify không có trong dropdown | Quan sát thấy "Công khai"/"Bỏ công khai" trong data | ✅ verify trong B-Run |

## 2. Login session

| Account | Role | Login state |
|---|---|---|
| `qtht_01` (Secret@123, OTP=666666) | QTHT | ✅ logged in 2026-05-07 18:52 |
| `cb_pd_tw_01` | CB Phê duyệt TW | Pending — sẽ login Section F TC-037 |
| `cb_nv_tw_01` | CB Nghiệp vụ TW | Pending — sẽ login Section F TC-038 |

## 3. App URL & Routing

- **Spec mô tả URL:** `/quan-tri/nhat-ky-he-thong`
- **App thực tế:** `/quan-tri/audit-log`
- **Route truy cập:** click sidebar "Quản trị hệ thống" → "Nhật ký hệ thống" PASS
- **OBS-NK-URL-01:** URL khác spec naming convention — không phải bug nghiêm trọng nếu route OK; impact TC-NKHT-037/038/039 (test direct URL)

## 4. Layout observation (initial)

App đã load với:
- 1 breadcrumb: Trang chủ > Quản trị hệ thống > Nhật ký hệ thống ✅
- 7 filter (Endpoint/IP, Module, Entity type, Hành động, Người dùng, Từ ngày, Đến ngày) — **spec v3.1 chỉ 5**
- 4 nút toolbar: Tìm kiếm, Xóa bộ lọc, Làm mới, Xuất Excel — **spec ghi "KHÔNG có nút Làm mới"** → potential bug
- 11 cột bảng: Thời gian, Module, Entity type, Entity ID, Hành động, Người thực hiện, Đơn vị, IP, Endpoint, Code, Thao tác — **spec 8 cột**
- Mỗi row có button "Xem chi tiết" (modal?) thay vì expandable JSON diff inline
- Pagination "1-50 / 593 mục", 12 trang, page size dropdown 50/trang
- Thời gian format: `dd/MM/yyyy HH:mm` (KHÔNG có giây)

## 5. Khác biệt vs spec — sẽ verify trong B-Run

5 mismatch sơ bộ — chuyển vào bug-report nếu confirm:
1. **Filter count:** 7 thực tế vs 5 spec (+Endpoint/IP, +Entity type rời) — Severity TBD
2. **Toolbar [Làm mới] tồn tại** — TC-NKHT-001 spec "KHÔNG có"
3. **Cột bảng:** 11 vs 8, thêm IP/Endpoint/Code, thay "Chi tiết thay đổi" expandable bằng button modal — TC-NKHT-001/-031..035
4. **Thời gian format:** `HH:mm` thiếu giây — TC-NKHT-046 spec `HH:mm:ss`
5. **Default Từ/Đến ngày:** placeholder "Chọn..." trống thay vì today-7/today — TC-NK-V31-01 v3.1

## 6. Acceptance B-Seed

✅ **PASS** — env có 593 records audit log đa dạng đủ chạy 39/52 TC; 13 TC data-gap (≥10K records / ≥100K perf / specific user state) sẽ mark fixme với lý do unblock.

**Skip with reason:**
- TC-NKHT-028 (truncate 50K) — env 593 records, không thể tạo >50K trong scope test
- TC-NKHT-044 (PERF-04 100K records) — env không đủ data
- TC-NK-V31-03 (export 10K rows) — env 593 records < 10K threshold
- TC-NKHT-040 (session 30 phút idle) — clock-mock cần infra

**Run được:** 48/52 TC (~92%).
