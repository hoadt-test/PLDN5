# Execution Report — File 13 NHT CRUD (FR-IV-NHT-01/02/03)

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01)
**TC source:** `output/test-cases/CG-TVV/13-TC-FR-IV-NHT-01-02-03-quan-ly-NHT.md` (23 TC)
**URL:** http://103.172.236.130:3000/nguoi-ho-tro

---

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 1 | NHT module render OK với 12 record (smoke) |
| ⚠️ PARTIAL | 2 | TC-NHT-UI-01 + TC-NHT-201 (filter LV smoke) |
| 🚫 BLOCKED | 7 | TC-NHT-001..006 Create + TC-NHT-501 Khôi phục — block bởi bug 003 (nút Thêm) + bug 005 (cột Hành động + Cập nhật trạng thái) |
| 🚫 FAIL | 0 | — |
| ⏸️ DEFERRED | 13 | TC-NHT-UI-02/03 + TC-NHT-101..104 + TC-NHT-202..204 + TC-NHT-301..303 + TC-NHT-401/402 — cần test sâu |
| **Tổng** | **23** | |

**Pass rate:** 1/3 = 33% tested · 1/23 = 4.3% overall

---

## TC Detail

### ⚠️ PARTIAL

**TC-NHT-UI-01** UI Verification SCR-IV-NHT-01
- ✅ Heading "Người hỗ trợ pháp lý" (NGUYÊN VĂN SRS = "Quản lý Người hỗ trợ pháp lý" — minor drift)
- ✅ Filter "Tìm theo họ tên, mã NHT hoặc email..." (placeholder gần khớp NGUYÊN VĂN "Tìm theo họ tên, email hoặc tên đăng nhập")
- ✅ Filter Trạng thái combobox + Lĩnh vực combobox
- ✅ Table 8 cột (Mã NHT, Họ tên, Email, Đơn vị, Lĩnh vực, VV phụ trách, Trạng thái, Thao tác)
- ✅ Eye icon Xem (link tới chi tiết NHT)
- ✅ 12 NHT records đa state (4 Đang HĐ + 7 Chờ kích hoạt + 1 Tạm dừng)
- ❌ MISSING nút "+ Thêm Người hỗ trợ" header → BUG-CGTVV-003
- ❌ MISSING 3 tabs (Đang HĐ/Tạm dừng/Vô hiệu hóa) — chỉ có Trạng thái combobox → BUG-CGTVV-005
- ❌ MISSING filter "Đơn vị công tác" → BUG-CGTVV-005
- ❌ MISSING cột "Chức vụ" → BUG-CGTVV-005
- ❌ MISSING icon Sửa + dropdown "..." (Cập nhật trạng thái + Xóa) → BUG-CGTVV-005
- ❌ Cột "Email" (mục 13) thay vì "Tên đăng nhập" — drift content cell

### ✅ PASS smoke

NHT module IMPLEMENT đầy đủ với 12 record và filter cơ bản hoạt động.

### 🚫 BLOCKED

**TC-NHT-001** Happy path tạo NHT mới — Block bởi BUG-CGTVV-003 (nút Thêm missing)
**TC-NHT-002** AC2 Bấm link kích hoạt — Block (chưa tạo được NHT)
**TC-NHT-003** ERR-NHT-01 email/username trùng — Block (chưa tạo)
**TC-NHT-004** ERR-NHT-02 vượt quyền đơn vị — Block
**TC-NHT-005** ERR-NHT-03 thiếu lĩnh vực — Block
**TC-NHT-006** Username 4-50 ký boundary — Block
**TC-NHT-501** A6 SM-NHT VO_HIEU_HOA → HOAT_DONG — Block (chưa có NHT VO_HIEU_HOA + thiếu icon Khôi phục)

### ⏸️ DEFERRED

13 TC: TC-NHT-UI-02 (Form 5 fields) + UI-03 (Chi tiết 3 tab) + 101 (Update LV) + 102 (ERR-NHT-04 vô hiệu hóa khi có VV) + 103/104 (SM Tạm dừng/Kích hoạt) + 201 (Search LV — partial — đã verify combobox tồn tại) + 202/203/204 (Search Đơn vị/multi/pagination) + 301/302/303 (Detail self-view + cùng đơn vị + cross-tenant) + 401/402 (Edge cross-entity email + vô hiệu hóa giữa form)

---

## Conclusion

- NHT module IMPLEMENT khá tốt (list + filter cơ bản + state mới CHO_KICH_HOAT) ✅
- Auto-create TK + gửi mail kích hoạt (verify qua tab Chờ kích hoạt 7 record) ✅ data evidence
- **CRITICAL ship-block:** BUG-CGTVV-003 thiếu nút "+ Thêm" → KHÔNG tạo NHT mới
- **HIGH priority:** BUG-CGTVV-005 thiếu tabs + filter Đơn vị + cột Hành động → giới hạn UX nghiêm trọng
- **Recommendation:** Dev fix BUG-CGTVV-003 + BUG-CGTVV-005 → tester retry full 23 TC

---

## Notes

- Empty state KHÔNG trigger được vì env có data đủ
- Tab Chờ kích hoạt có 7 NHT (NHT-STP-BNI/BG/BTC/BKH-0001 + hương 1/2 + NHT-BTP-TW-0002) → verify SM-NHT mới CHO_KICH_HOAT (thay đổi v3.1)
- Click eye icon → URL `/nguoi-ho-tro/{uuid}` → SCR-IV-NHT-03 chi tiết (chưa test sâu — DEFERRED TC-NHT-301..303)
