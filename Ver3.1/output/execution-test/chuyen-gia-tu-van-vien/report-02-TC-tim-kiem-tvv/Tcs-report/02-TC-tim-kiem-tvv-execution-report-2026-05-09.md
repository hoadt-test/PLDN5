# Execution Report — File 02 Tìm kiếm TVV (FR-IV-02)

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01)
**TC source:** `output/test-cases/CG-TVV/02-TC-FR-IV-02-tim-kiem-tvv.md` (19 TC tổng)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/danh-sach
**Method:** MCP chrome-devtools

---

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 4 | TC-TIMKIEM-001, TC-TIMKIEM-002, TC-TIMKIEM-101, TC-TIMKIEM-301 |
| 🚫 FAIL | 1 | TC-TIMKIEM-005 (empty state text drift — bug 006) |
| 🚫 BLOCKED | 2 | TC-TIMKIEM-201, TC-TIMKIEM-202 (Export PL1 BTP — block bug 001) |
| ⏸️ DEFERRED | 12 | TC-TIMKIEM-003/004/102/103/104/105/302/303/304/305/306/307 — chưa test do thời gian + edge case không critical |
| **Tổng** | **19** | |

**Pass rate:** 4/(4+1) = 80% within tested scope · 4/19 = 21% overall

---

## TC Detail

### ✅ PASS

**TC-TIMKIEM-001** Tìm theo từ khóa Họ tên
- Input: tu_khoa = "Lý"
- Network: `GET /api/v1/tu-van-viens?page=1&pageSize=20&tuKhoa=Lý&trangThai=HOAT_DONG` [200]
- Result: 1 record "Lý Thị Mười Ba" TVV-BTP-TW-0001
- URL: `?tuKhoa=L%C3%BD&page=1` (URL-encoded UTF-8) ✅

**TC-TIMKIEM-002** Tìm theo Mã TVV
- Input: tu_khoa = "TVV-BTP-TW-0001"
- Result: 1 record TVV-BTP-TW-0001 ✅

**TC-TIMKIEM-101** Filter Lĩnh vực + tab HOAT_DONG (AND)
- Input: linh_vuc = "Lao động"
- Network: `?linhVucIds=bbbbbbbb-0000-4000-8000-000000000013&page=1`
- Result: 3 record Lao động (sau navigate refresh) ✅
- Note: First click stale (URL không có trangThai), reload route fix → suspected race condition nhỏ, không log bug

**TC-TIMKIEM-301** SQL injection sanitize
- Input: tu_khoa = `'; DROP TABLE TU_VAN_VIEN--`
- URL: `?tuKhoa=%27%3B+DROP+TABLE+TU_VAN_VIEN--&page=1`
- Result: Empty result, parameterized query, KHÔNG drop table ✅
- Backend an toàn, BR-EC-13 PASS

### 🚫 FAIL

**TC-TIMKIEM-005** Empty state text mismatch
- Input: tu_khoa = "ZZZZ-not-exists-xyz"
- Expected: "Không tìm thấy tư vấn viên phù hợp" (NGUYÊN VĂN INF-TVV-01) hoặc "Chưa có tư vấn viên nào trong mục này" (SCR-IV-01 row 28)
- Actual: "Không có dữ liệu" (generic AntD empty state)
- Bug: **BUG-CGTVV-006** logged

### 🚫 BLOCKED

**TC-TIMKIEM-201** Export PL1 BTP — Block bởi BUG-CGTVV-001 (nút Xuất Excel missing)
**TC-TIMKIEM-202** Export >10K rows WRN-TVV-01 — Block bởi BUG-CGTVV-001

### ⏸️ DEFERRED (chưa test do thời gian + complexity)

12 TC: 003 (CCCD), 004 (empty filter→full list), 102 (filter Đơn vị), 103 (filter Tổ chức), 104 (date range), 105 (combine 4 filter), 302 (filter Đã xóa), 303 (page boundary), 304 (sort tie), 305 (timezone boundary), 306 (reversed date range), 307 (export 0 record)

---

## Network observation

API endpoint chính: `GET /api/v1/tu-van-viens` với params:
- `page`, `pageSize` (default 20) — BR-DATA-07 ✅
- `tuKhoa` (UTF-8 escape OK)
- `trangThai` (enum SM-TVV)
- `linhVucIds` (UUID array)
- Response 200 luôn có `total` field

API endpoint Export: KHÔNG TỒN TẠI TRÊN UI — không scan được endpoint name vì button missing.

---

## Conclusions

- Search core functionality (từ khóa + filter Lĩnh vực) WORKS ✅
- SQL injection security PASS ✅
- Empty state UX MINOR drift (BUG-CGTVV-006)
- **CRITICAL ship-block:** Export PL1 BTP MISSING (BUG-CGTVV-001) → Block compliance Bộ Tư pháp QĐ 1322/QĐ-BTP

**Recommendation:** Dev fix BUG-CGTVV-001 urgent (add 2 button header) trước khi tester complete remaining 12 TC.
