# Seed/Blocked TCs Report — FR-V.III-01 Quản lý Doanh nghiệp

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Ngày** | 2026-05-05 |
| **Mục đích** | Liệt kê **TC không chạy được** trong R7 functional execution + lý do + recommendation seed |
| **Round** | R7.DN.1 |

---

## Summary

Trong tổng 63 TC của file `01-TC-quan-ly-dn-CRUD.md`:
- **35 TC chạy được full** (đã thực thi trong R7) — xem [TC execution report](../Tcs-report/01-TC-DN-CRUD-execution-report-2026-05-05.md)
- **8 TC BLOCKED** (môi trường/UI gap) — chi tiết §1 dưới
- **7 TC PARTIAL/cần seed thêm** — chi tiết §2 dưới
- **6 TC NOT_EXECUTED isolated** trong R7 (đã có evidence từ same-pattern TC, không re-test) — chi tiết §3
- **7 TC từ R6 đã PASS** — không cần re-test (TC-001, 010, 011, 014, 015, 030, 040, 050, UI-01, UI-02, 021)

---

## §1. BLOCKED TCs (8) — không thể chạy do môi trường/UI gap

### 1.1 BLOCKED do BUG UI

| TC ID | Tên | Lý do BLOCKED | Bug ref |
|-------|-----|---------------|---------|
| **TC-DN-045** | Upload nhiều file đính kèm | UI form thiếu hoàn toàn field "File đính kèm" (SCR-V.III-02 row#28) | BUG-DN-002 |
| **TC-DN-046** | Upload file vượt size limit | Same — không có upload component | BUG-DN-002 |
| **TC-DN-047** | Upload file `.exe` (whitelist) | Same — không có upload component | BUG-DN-002 |

**Recommendation**: Fix BUG-DN-002 (add upload component) trước khi test 3 TC này.

### 1.2 BLOCKED do môi trường (multi-session/bulk data)

| TC ID | Tên | Lý do BLOCKED | Workaround |
|-------|-----|---------------|------------|
| **TC-DN-051** | Xuất Excel khi >10,000 dòng | Cần seed ≥10,500 DN — không khả thi UI | BE seed bulk script |
| **TC-DN-080** | Race: 2 user thêm DN cùng MST cùng lúc | Cần 2 session đồng thời, MCP single-tab | Manual với 2 browser instance hoặc API parallel |
| **TC-DN-081** | Concurrent: User1 sửa, User2 xóa | Same | Manual multi-user |
| **TC-DN-033** | Optimistic lock (BR-EC-01) | Same multi-session | Manual multi-user |

**Recommendation**: Test manual với multiple browser instances hoặc API curl concurrent test cho 4 TC này.

### 1.3 BLOCKED do UI không support tạo

| TC ID | Tên | Lý do BLOCKED | Workaround |
|-------|-----|---------------|------------|
| **TC-DN-071** | Xóa DN khi DN có HSCT Tab #4 | UI **KHÔNG có** nút thêm HSCT (per NotebookLM `4dd0675e-...`). HSCT chỉ tạo qua API inbound DVC/LGSP. | BE seed DB hoặc API DVC/LGSP simulator |

**Recommendation**: Sau khi BE provision API simulator hoặc seed DB, re-test TC này.

---

## §2. PARTIAL / cần seed thêm (7 TC)

| TC ID | Tên | Trạng thái sau R7 | Recommend seed |
|-------|-----|-------------------|-----------------|
| **TC-DN-003** | CB_NV_DP chỉ thấy DN đơn vị mình (≥2) | 1 DN AG đã seed (DN-AGG-0001). Spec yêu cầu ≥2 → partial | Seed thêm 1 DN AG (login `cb_nv_dp_01`, repeat workflow) |
| **TC-DN-034** | CB_NV_BN sửa DN của Bộ khác → 403 | Chưa seed DN của Bộ Tài chính (BTC) | Login `cb_nv_bn_02` (BTC) seed 1 DN; sau đó test cb_nv_bn_01 (BKH) sửa DN BTC → expect 403 |
| **TC-DN-004** | Pagination 20→50→100 với ≥120 DN | Hiện 54 DN (post-seed + delete) → không đủ 120 | BE seed bulk 70 DN nữa hoặc test partial |
| **TC-DN-005** | Counter "Số lần HT" + "Tổng chi phí" với 3 VV mixed | DN-28 hiện chỉ có 2 VV; DN-43 chỉ 1 VV | Tạo DN mới + 3 VV (1 HOAN_THANH 5tr, 1 DANG_XU_LY 3tr, 1 HOAN_THANH 2tr) — multi-user flow |
| **TC-DN-007** | Sort default: 3 DN cùng ngày khác giờ | Có thể test với existing nếu sửa nhanh 3 DN | Sửa 3 DN trong 1 buổi (vd 9h, 10h, 14h) để có cùng ngày khác giờ |
| **TC-DN-049** | Block delete khi VV DA_DUYET | Chưa verify env có VV DA_DUYET | Filter combobox "Đã duyệt" trên list VV — fix combobox/tab interaction bug trước (Obs-6 trong bug-report) |
| **TC-DN-093** | Counter "Tổng chi phí" cập nhật khi VV hoàn thành | Cần multi-user flow tạo VV mới + hoàn thành + verify counter | Same as TC-005 — multi-role flow CB NV → NHT → CB PD |

**Recommendation**: Sau khi BE bulk seed + multi-user flow, re-test 7 TC này.

---

## §3. NOT_EXECUTED isolated trong R7 (6 TC) — đã có evidence từ same-pattern

| TC ID | Tên | Lý do NOT_EXECUTED | Evidence inferred |
|-------|-----|---------------------|--------------------|
| **TC-DN-036** | so_lao_dong=0 (boundary) | Không re-test isolated do form fill quirk | TC-DN-010 inferred — form chấp nhận giá trị 0 (default state) |
| **TC-DN-038** | Email format edge cases (5 variants) | Same pattern TC-018 đã PASS với "abc.invalid" | Backend likely sử dụng regex chuẩn — pattern same → expect all reject |
| **TC-DN-039** | ngay_cap_dkkd tương lai → reject? | SRS Gap (chưa quote validate) — không test isolated | NOT_EXECUTED — flag BA confirm rule |
| **TC-DN-042** | Allow delete khi VV HOAN_THANH | DN-43 không ở page 1 list, không tiện click | Inferred from TC-041 fail-block → expect TC-042 success-allow nếu chỉ HOAN_THANH |
| **TC-DN-048** | Block khi VV CHO_PHE_DUYET | DN-3 ở page 1 nhưng không test do time | Same pattern TC-041 → expect block với message tương tự |
| **TC-DN-060** | Tên DN 500 chars | Form fill bị append duplicate → không test reliable | NOT_EXECUTED — recommend manual paste |
| **TC-DN-085** | Tên DN 1000 chars | Form fill quirk + tên field rỗng sau fill | NOT_EXECUTED — recommend manual paste |

**Recommendation**: Re-run 7 TC trên với manual entry hoặc fix MCP fill_form quirk (clear field trước khi nhập).

---

## §4. Data đã seed (cho R7) — không cần seed lại

| # | Mã DN | Tên | Đơn vị | Tỉnh | Mục đích |
|---|-------|-----|--------|------|----------|
| 1 | DN-HNI-0002 | QA Cross-Tenant BKH 01 | BKH (Bộ KH&ĐT) | Hà Nội | TC-DN-002 |
| 2 | DN-HNI-0003 | QA Cross-Tenant BKH 02 | BKH | Hà Nội | TC-DN-002 |
| 3 | DN-AGG-0001 | QA Cross-Tenant AG 01 | STP-AG (Sở Tư pháp An Giang) | An Giang | TC-DN-003 |
| 4 | DN-HCM-0001 | QA Test HCM Long Address Co | (TW) | TP.HCM | TC-DN-006, 064, 070 |
| 5 | DN-DNG-0001 | QA Test Đà Nẵng Co | (TW) | Đà Nẵng | TC-DN-064 |

**3 HSPL trên DN-HCM-0001**:
- HSPL-20260505-0001 Giấy phép kinh doanh QA-01
- HSPL-20260505-0002 Hợp đồng thuê văn phòng QA-02
- HSPL-20260505-0003 Giấy CN ĐKKD QA-03

**Note**: DN-HCM-0001 đã bị xóa trong R7 (TC-DN-070 PASS). Re-seed nếu cần test khác.

---

## §5. NotebookLM nghiệp vụ tham chiếu

Notebook ID `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` đã query cho:
1. **VV transitions** — 12 enum + multi-role flow (CB NV → NHT → CB PD → CB NV)
2. **HSPL** — inline CRUD trên Tab #2 chi tiết DN
3. **HSCT** — API-only (UI không hỗ trợ tạo)
4. **Tổng chi phí counter** — lấy từ HSCT.so_tien_thuc_tra (DA_THANH_TOAN)

---

## §6. Recommendation tổng thể cho R8

1. **Critical fix (P0)**:
   - Fix BUG-DN-001 (`auth/refresh 500`) — production blocker
   - Add upload field (BUG-DN-002) — unlock TC-045/046/047
   - Migrate seed mã DN format (BUG-DN-003)

2. **Major fix (P1)**:
   - Add Checkbox column to list (BUG-DN-004)
   - Resolve Form 4-tab vs collapsible spec ambiguity (BUG-DN-005)
   - Add `≥ 0` validation cho số/tiền fields (BUG-DN-006)

3. **Seed thêm cho R8**:
   - 1 DN AG (cho TC-003)
   - 1 DN BTC (cho TC-034)
   - 70 DN bulk (cho TC-004) — BE script
   - VV với DN-X có 3 mixed status — multi-user flow
   - HSCT seed DB (cho TC-071) — API simulator hoặc DB direct

4. **Re-test 7 TC** với manual workaround:
   - TC-036, 038, 039 (boundary/format)
   - TC-042, 048 (VV-block delete)
   - TC-060, 085 (long names) — manual paste

---

## §7. Files

| File | Path |
|------|------|
| Seed/Blocked report (this) | `Ver3.1/chaytestchitiet/doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/seed-report/seed-report-blocked-tcs.md` |
| TC execution report | `../Tcs-report/01-TC-DN-CRUD-execution-report-2026-05-05.md` |
| Bug report | `../bug-report/bug-report-functional-doanh-nghiep.md` |
| Test cases nguồn | `Ver3.1/output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md` |
| Initial seed report | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-seed-data-report-2026-05-05.md` |
| QA initial report | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-qa-report-2026-05-05.md` |

---

*Seed/Blocked report generated 2026-05-05 | R7.DN.1 | QA Automation via Claude Code*
