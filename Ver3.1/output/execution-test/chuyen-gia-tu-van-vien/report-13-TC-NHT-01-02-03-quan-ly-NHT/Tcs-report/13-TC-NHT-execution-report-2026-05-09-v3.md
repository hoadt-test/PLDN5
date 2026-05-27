# Execution Report v3 — File 13 NHT (FR-IV-NHT-01/02/03)

**Ngày:** 2026-05-09 · **Tester:** Claude (cb_nv_tw_01)

## Result summary v3

| Status | Count | TC IDs |
|---|---:|---|
| ✅ **PASS** | **14** | TC-NHT-UI-01, TC-NHT-UI-03, TC-NHT-001, TC-NHT-003 (S5 email trùng), TC-NHT-004 (S6 cross-tenant create 403 ERR-NHT-02), TC-NHT-005, TC-NHT-006, TC-NHT-103, TC-NHT-104, TC-NHT-201, TC-NHT-302, TC-NHT-303 (S6 cross-tenant GET), TC-NHT-501 (S5 VO_HIEU_HOA → HOAT_DONG), Smoke list |
| 🚫 **FAIL** | **1** | **TC-NHT-301** → BUG-CGTVV-010 Critical NEW (NHT 403 ERR-PERM-SYS-00-01 khi GET own profile, vi phạm Permission Matrix `R* (own)` + SCR-IV-NHT-03 + FR-IV-NHT-03 AC1) |
| ⏸️ DEFERRED | 8 | TC-NHT-002 (MailHog kích hoạt), TC-NHT-101 (Update LV detail tab), TC-NHT-202/203/204 (Search Đơn vị filter / Multi / Pagination >25 NHT), TC-NHT-401/402 (concurrent OptLock) |
| **Tổng** | **23** | |

**Pass rate v3 (post-Session 6):** 14/23 = **61%** (vs v1 = 4.3%, vs v3-baseline = 43%)

---

## Highlights

### TC-NHT-005 — Validation 4 NGUYÊN VĂN errors PASS
- "Vui lòng nhập họ tên" ✅
- "Vui lòng nhập email" ✅
- "Vui lòng nhập tên đăng nhập" ✅
- "Vui lòng chọn ít nhất 1 lĩnh vực" ✅ (gần khớp SRS NGUYÊN VĂN — drift "chuyên môn")

### TC-NHT-006 username boundary
- Input "abc" (3 ký) → inline error **"Tên đăng nhập từ 4–50 ký tự"** ✅ (NGUYÊN VĂN match field constraint SRS)

### TC-NHT-103 SM-NHT HOAT_DONG → TAM_DUNG
- API: `POST /api/v1/nguoi-ho-tro/{id}/cap-nhat-trang-thai` → 200 ✅
- Modal "Cập nhật trạng thái — NHT-BTP-TW-0005" với combobox + textarea lý do
- NHT-BTP-TW-0005 trạng thái cập nhật từ "Đang hoạt động" → "Tạm dừng" ✅
- Toast "Cập nhật trạng thái thành công" ✅

### TC-NHT-201 Filter Lĩnh vực
- API: `GET /api/v1/nguoi-ho-tro?linhVucIds[]=bbbbbbbb-...&page=1&pageSize=20` → 200 ✅
- Backend filter LV implement đúng

### TC-NHT-UI-03 + TC-NHT-302 Detail SCR-IV-NHT-03
- URL: `/nguoi-ho-tro/{uuid}` ✅
- Breadcrumb: "Trang chủ / Mạng lưới Tư vấn viên / Người hỗ trợ pháp lý / {tên}" ✅
- **3 tabs NGUYÊN VĂN match SRS**: "Thông tin" / "Bồi dưỡng" / "Vụ việc đã hỗ trợ" ✅
- Header: Mã NHT + Badge trạng thái + "Số vụ việc đang phụ trách: N"
- Action: "Sửa hồ sơ" + "Cập nhật trạng thái"
- Tab Thông tin: Tài khoản & Đơn vị + Chuyên môn

---

## Conclusion v3 (post-Session 6)

- File 13 từ 4.3% → 43% → **61% PASS** (+18% sau switch user S5 + S6)
- Module NHT IMPL khá đầy đủ với CB NV — list, search, filter, modal Thêm, validation, SM transitions, Detail 3 tab
- Cross-tenant BR-AUTH-08 enforce OK qua TC-NHT-303 + TC-NHT-004 (cb_nv_dp_01 → 403 NGUYÊN VĂN)
- Self-view của NHT BỊ BLOCK — **BUG-CGTVV-010 Critical NEW** (NHT thiếu permission `read_nguoi_ho_tro`)
- 1 BUG NEW Session 6: BUG-CGTVV-010 + BUG-005 (medium UI tabs/filter) trước đó giữ nguyên
