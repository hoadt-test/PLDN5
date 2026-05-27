# Bug Report — File 05 Phân công xử lý (FR-II-06)

> **Ngày**: 2026-05-10 (Session #2)
> **2-source verify**: NotebookLM conv `eb128870` + SRS local

---

## BUG-PC-001 (Critical) — Auto-filter 4 tiêu chí KHÔNG implement đầy đủ (3/4 broken)

**Status**: VALID (multi-OBS confirmed)

**Severity**: 🔴 Critical — Block ship — vi phạm BA chốt 2026-05-07 Q11

**Components**: SCR-II-03 modal Phân công, bảng 4a "Cá nhân chịu trách nhiệm"

**Mô tả tổng hợp** (từ 4 OBS):
1. **Tiêu chí 0 (Role list)**: Tab "Cá nhân" lẫn CB_PD (10 records cb_pd_tw_01..10) — vi phạm SRS step 5a "lấy TAI_KHOAN của CB NV/TVV/CG/NHT" + dòng 1222 "CB/TVV/NHT cá nhân"
2. **Tiêu chí 1 (Lĩnh vực)**: HD linh_vuc=Đất đai nhưng bảng hiển thị mọi role bất kể chuyên môn — vi phạm step 5b "Lọc cứng theo lĩnh vực: TVV/CG dùng linh_vuc_chuyen_mon"
3. **Tiêu chí 3 (Sort + LIMIT)**: 45+ candidates hiển thị thay vì LIMIT 10 — vi phạm step 5d "Sort workload ASC rồi ho_ten ASC, LIMIT 10". Sort cũng không alphabetical ổn định.

Chỉ tiêu chí 2 (Đơn vị) hoạt động — bảng chỉ hiển thị TK trong đơn vị TW (cb_nv_tw_01 đăng nhập).

**SRS NGUYÊN VĂN (NotebookLM cited)**:
- Line 504 step 5: "**Auto-filter ứng viên (4 tiêu chí — BA chốt 2026-05-07 Q11):** (a) Nguồn theo tab: nhánh CA_NHAN lấy TAI_KHOAN của CB NV/TVV/CG/NHT trạng thái HOAT_DONG... (b) Lọc cứng theo **lĩnh vực**... (c) Lọc cứng theo **đơn vị** (BR-AUTH-08)... (d) **Sort `workload ASC` rồi `ho_ten ASC`, LIMIT 10**."

**Impact**:
- 🔴 User nhận quá nhiều options → khó chọn nhanh
- 🔴 CB_PD không nên được phân công xử lý (vi phạm separation of duties)
- 🔴 TVV/CG không phải chuyên môn cũng được hiển thị → CB NV chọn nhầm → chất lượng phản hồi giảm
- 🔴 Workload sort không hoạt động → quá tải cá nhân không được tránh

**Suggested fix**:
1. Backend `/api/v1/hoi-daps/{id}/goi-y-phan-cong` filter:
   - WHERE `tai_khoan.role IN ('CB_NV', 'TVV', 'CG', 'NHT')` (exclude CB_PD/QTHT)
   - WHERE matching linh_vuc (TVV/CG via linh_vuc_chuyen_mon, NHT via linh_vuc_ids)
   - ORDER BY workload ASC, ho_ten ASC LIMIT 10
2. Frontend display chỉ 10 rows, indicator "Hiển thị 10/N gợi ý" + "Xem thêm" nếu cần

---

## OBS-PC-005 (Verified PASS — không bug) — WRN-PC-01 badge quá tải hiển thị đúng

**Status**: PASS

**Mô tả**: cb_nv_tw_05 hiển thị badge "Quá tải (10 yêu cầu)" trong row cuối bảng.

**SRS line 1226 (SCR-II-03 dòng 5)**: "Nhãn cảnh báo quá tải | badge (đỏ) | 'Quá tải ({N} yêu cầu)' — KHÔNG chặn phân công (WRN-PC-01, chỉ cảnh báo)"

→ TC-PC-106 partial PASS (badge UI verified, behavior khi click chưa test).

---

## Tổng kết

- **VALID BUG Critical**: 1 (BUG-PC-001 — auto-filter 4 tiêu chí 3/4 broken — block ship)
- **PASS partial**: 1 (TC-PC-106 WRN badge UI)

*Generated 2026-05-10*
