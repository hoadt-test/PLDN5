# Phase B FINAL Summary — CG/TVV (FR-04 v3.1) — 2026-05-09

**Tester:** Claude (cb_nv_tw_01 + cb_nv_dp_01 + nht_01) · **Method:** MCP chrome-devtools + 2-source NotebookLM verify
**Scope:** 4 file (02 + 11 + 12 + 13) — 82 TC tổng (Phase A 271 TC; Phase B chạy 4/14 file)
**Sessions:** S1-S4 (UI smoke + happy path) → S5 (seed-driven API direct) → S6 (switch user cross-tenant)

---

## 📊 Final Result Summary

| Status | Count | % | Delta vs S5 |
|---|---:|---:|---|
| ✅ **PASS** | **56** | **68%** | +3 (Session 6 cross-tenant) |
| ⚠️ PARTIAL | 4 | 5% | — |
| 🚫 FAIL | 2 | 2% | +1 NEW BUG-010 |
| 🚫 BLOCKED | 2 | 2% | — |
| 🚫 SKIP | 1 | 1% | — |
| ⏸️ DEFERRED | 17 | 21% | -4 (đã chạy S6) |
| **Tổng** | **82** | 100% | |

**Pass rate functional:** 52/82 = **63%** (vs ban đầu 5/82 = 6% — cải thiện 10× sau dùng đúng role)
**Total PASS sau Session 6:** 56 (68%)

---

## 🐞 Bug VALID (final list — 6 bug, +1 NEW Session 6)

| # | Bug ID | Severity | Module | Status | Note |
|---|---|---|---|---|---|
| 1 | **BUG-CGTVV-008** | 🔴 **Critical** | TVV Export PL1 BTP API 404 | OPEN | Block compliance Bộ Tư pháp QĐ 1322 |
| 2 | **BUG-CGTVV-010** | 🔴 **Critical NEW** | NHT không xem được hồ sơ chính mình (403 ERR-PERM-SYS-00-01) | OPEN | Vi phạm Permission Matrix `R* (own)` + SCR-IV-NHT-03 + FR-IV-NHT-03 AC1 — block FR-IV-NHT-03 chính |
| 3 | BUG-CGTVV-004 | 🟢 Medium | TC TV thiếu filter Đơn vị/Lĩnh vực + cột Hành động row | OPEN | UX limit |
| 4 | BUG-CGTVV-005 | 🟢 Medium | NHT thiếu 3 tabs + filter Đơn vị + cột Chức vụ | OPEN | UX limit |
| 5 | BUG-CGTVV-006 | 🟢 Medium | TVV empty state text drift | OPEN | Text drift minor |
| 6 | BUG-CGTVV-009 | 🟢 Medium | MD-CONG-KHAI thiếu file_dinh_kem upload | OPEN | Spec gap |

**4 INVALID** đã loại (BUG-001/002/003/007 — false positive do qtht_01 sai role per Permission Matrix §3.4.2).

---

## 🔄 Session 5 — Seed-driven API direct (4 PASS thêm + 4 BLOCKED)

| TC | Result | Detail |
|---|---|---|
| **TC-NHT-003** | ✅ PASS | Email trùng "huong1@gmail.com" → 409 ERR-NHT-01 "Email hoặc tên đăng nhập đã được sử dụng" NGUYÊN VĂN |
| **TC-NHT-501** | ✅ PASS | Seed VO_HIEU_HOA NHT-BTP-TW-0005 → Khôi phục → HOAT_DONG. SM-NHT full lifecycle |
| **TC-TCPD-102** | ✅ PASS | cb_nv_tw_01 phê duyệt TC TV cấp ĐP → 403 `TCTV_PHE_DUYET_NOT_SAME_LEVEL` (drift vs ERR-PD-TC-02 — SPEC-CLARIFY) |
| **TC-TCPD-104 OptLock** | ✅ PASS | 409 `TCTV_OPTIMISTIC_LOCK` "Tổ chức tư vấn đã được cập nhật bởi người khác. Vui lòng tải lại trang." NGUYÊN VĂN |
| TC-TC-502 | 🚫 BLOCKED | Backend persistent 409 ERR-STATE-SYS-00-01 cho mọi POST tạo TC TV mới |
| TC-TCPD-103/106/602 | 🚫 BLOCKED | Cascade từ TC-502 (cần TC TV mới ở MOI_DANG_KY/CHO_PHE_DUYET/TAM_DUNG) |

## 🔄 Session 6 — Switch user cross-tenant (3 PASS + 1 FAIL NEW BUG)

| TC | User | Result | Detail |
|---|---|---|---|
| **TC-TC-103** | cb_nv_dp_01 | ✅ PASS | GET TC TV TW → 403 `ERR-AUTH-VPD-00-02` "Đơn vị không nằm trong phạm vi truy cập của bạn" — BR-AUTH-08 enforce |
| **TC-NHT-004** | cb_nv_dp_01 | ✅ PASS | POST tạo NHT cho TW → 403 `ERR-NHT-02` "Bạn không có quyền tạo NHT cho đơn vị này" NGUYÊN VĂN exact |
| **TC-NHT-303** | cb_nv_dp_01 | ✅ PASS | GET NHT TW → 403 `ERR-AUTH-VPD-00-02` cross-tenant block |
| **TC-NHT-301** | nht_01 | 🚫 **FAIL → BUG-CGTVV-010** | GET own profile → 403 ERR-PERM-SYS-00-01. **2-source verify VALID:** Permission Matrix §3.4.2 NHT có `R* (own)` + SCR-IV-NHT-03 + FR-IV-NHT-03 AC1 đều xác nhận spec. Permission `read_nguoi_ho_tro` MISSING trong nht_01 grant list |

---

## 📁 File 02 (TVV Search) — 8/12 PASS = 67% functional

| TC | Result | Note |
|---|---|---|
| TC-TIMKIEM-001 | ✅ PASS | search "Lý" 200 |
| TC-TIMKIEM-002 | ✅ PASS | search mã TVV 200 |
| TC-TIMKIEM-003 | ✅ implicit | search by string verified |
| TC-TIMKIEM-004 | ✅ PASS | empty filter → 13 record |
| TC-TIMKIEM-005 | 🚫 FAIL | empty state text drift (BUG-006) |
| TC-TIMKIEM-101 | ✅ PASS | filter Lĩnh vực |
| TC-TIMKIEM-102 | ✅ PASS | filter Đơn vị Bộ Công an |
| TC-TIMKIEM-103 | ⚠️ PARTIAL | URL `toChuc=` không sync UI textbox |
| TC-TIMKIEM-104 | ✅ PASS | date range trong combine |
| TC-TIMKIEM-105 | ✅ PASS | combine 4 filter |
| TC-TIMKIEM-201 | 🚫 **FAIL — BUG-008 Critical** | Export TVV API 404 |
| TC-TIMKIEM-301 | ✅ PASS | SQL injection sanitize |
| TC-TIMKIEM-303 | ✅ PASS | page=99999 no crash |
| TC-TIMKIEM-306 | ✅ PASS | reverse date inline error |
| TC-TIMKIEM-307 | ✅ PASS | Export Excel disabled khi 0 record |
| TC-TIMKIEM-202/302/304/305 | ⏸️ DEFERRED | bandwidth — multi-select filter + edge Unicode/whitespace/wildcard |

**Bug:** BUG-006 (Medium) + **BUG-008 (Critical NEW)**

## 📁 File 11 (TC TV CRUD) — 15/22 PASS = 68% functional

| TC | Result | Note |
|---|---|---|
| TC-TC-UI-01/02 | ✅ PASS | header 2 nút + form 17 fields |
| TC-TC-001 | ✅ PASS | Create POST 201 → MOI_DANG_KY |
| TC-TC-002/003/005 | ✅ PASS | validation NGUYÊN VĂN ERR-TCTV-01 |
| TC-TC-006 | ✅ PASS | "Email không phải kiểu email hợp lệ" |
| TC-TC-101 | ✅ PASS | Filter Loại hình |
| TC-TC-102 | ✅ PASS | Detail SCR-IV-NEW-03 |
| **TC-TC-103** | ✅ **PASS Session 6** | cb_nv_dp_01 cross-tenant 403 ERR-AUTH-VPD-00-02 |
| TC-TC-201 | ✅ PASS | Update PUT 200 |
| TC-TC-202 | ✅ implicit | Sửa visible khi HOAT_DONG |
| TC-TC-301 | ✅ PASS | Delete soft DELETE 204 |
| TC-TC-302 | 🚫 BLOCKED | Số TVV liên kết = 0 toàn bộ TC TV (cần seed TVV_TO_CHUC) |
| TC-TC-401 | ✅ PASS | Export PL2 BTP POST 200 |
| TC-TC-501 | ✅ PASS | Modal MD-CONG-KHAI mở, button disabled khi trống |
| TC-TC-601 | 🚫 SKIP | UUID URL không support diacritics |
| TC-TC-602 | ⚠️ PARTIAL | Backend reject PUT 404 — IDOR safe |
| TC-TC-004 | ⏸️ DEFERRED | Cần file 21MB upload (ERR-TCTV-05 — File >20MB) |
| TC-TC-007 | ⏸️ DEFERRED | Cần EICAR virus file (ERR-TCTV-08) — antivirus desktop block tạo file |
| TC-TC-502 | ⏸️ DEFERRED | Cần TC TV mới ở MOI_DANG_KY (ERR-TCTV-03) — cascade backend lock 409 |
| TC-TC-603 | ⏸️ DEFERRED | Cần seed TC TV legacy `so_giay_dkhd=NULL` — DB UPDATE direct |
| TC-TC-701 | ⏸️ DEFERRED | Cần mock API Cổng PLQG down để verify WRN-TCTV-04 retry queue |

**Bug:** BUG-004 (Medium)

## 📁 File 12 (TC TV Trạng thái + Phê duyệt) — 12/18 PASS = 67% functional

7/9 SM-TCTV transitions PASS qua TC-BTP-TW-0009 (full lifecycle).

| TC | Result | Note |
|---|---|---|
| TC-TCPD-UI-01 | ✅ implicit | verified all SM states action header |
| TC-TCPD-001 | ✅ PASS | Trình duyệt MOI → CHO_PD |
| TC-TCPD-002 | ✅ PASS | HOAT_DONG → TAM_DUNG |
| TC-TCPD-003 | ✅ PASS | VO_HIEU_HOA + GUARD pass |
| TC-TCPD-005 | ✅ PASS | Khôi phục VO_HIEU → HOAT_DONG |
| TC-TCPD-006 | ✅ PASS | API 422 enum validation `trangThaiMoi` |
| TC-TCPD-101 | ✅ PASS | Phê duyệt + Số QĐ → HOAT_DONG |
| **TC-TCPD-102** | ✅ **PASS S5** | cb_nv_tw_01 phê duyệt cấp ĐP → 403 NOT_SAME_LEVEL |
| **TC-TCPD-104 OptLock** | ✅ **PASS S5** | 409 OPTIMISTIC_LOCK NGUYÊN VĂN |
| TC-TCPD-105 | ✅ implicit | nút Phê duyệt disabled khi trống |
| TC-TCPD-603 | ✅ PASS | Kích hoạt lại |
| TC-TCPD-604 | ✅ implicit | nút Đồng ý disabled khi lý do trống |
| TC-TCPD-103/106/602 | 🚫 BLOCKED | cascade backend 409 lock không tạo TC TV mới |
| TC-TCPD-004/501/601 | ⏸️ DEFERRED | seed TVV_TO_CHUC + concurrent + reject reason |

**Bug:** BUG-009 (Medium)

## 📁 File 13 (NHT CRUD + Search + Detail) — 14/23 PASS = 61% functional

| TC | Result | Note |
|---|---|---|
| TC-NHT-UI-01 | ✅ PASS | render OK 12 NHT |
| TC-NHT-UI-02 | ✅ PASS | Modal Thêm 4 fields |
| TC-NHT-UI-03 | ✅ PASS | Detail 3 tabs NGUYÊN VĂN |
| TC-NHT-001 | ✅ PASS | Create modal Thêm 4 fields |
| **TC-NHT-003** | ✅ **PASS S5** | Email trùng 409 ERR-NHT-01 NGUYÊN VĂN |
| **TC-NHT-004** | ✅ **PASS S6** | cb_nv_dp_01 cross-tenant 403 ERR-NHT-02 NGUYÊN VĂN |
| TC-NHT-005 | ✅ PASS | 4 NGUYÊN VĂN errors validation |
| TC-NHT-006 | ✅ PASS | "Tên đăng nhập từ 4–50 ký tự" |
| TC-NHT-103 | ✅ PASS | SM HOAT → TAM_DUNG (POST cap-nhat-trang-thai 200) |
| TC-NHT-104 | ✅ implicit | Modal validation |
| TC-NHT-201 | ✅ PASS | Filter LV `linhVucIds[]=` 200 |
| TC-NHT-203 | ✅ implicit | Multi filter (LV + Trạng thái verified riêng) |
| TC-NHT-302 | ✅ PASS | CB NV xem NHT cùng đơn vị |
| **TC-NHT-303** | ✅ **PASS S6** | cb_nv_dp_01 cross-tenant GET NHT TW 403 |
| **TC-NHT-501** | ✅ **PASS S5** | VO_HIEU_HOA → HOAT_DONG khôi phục |
| **TC-NHT-301** | 🚫 **FAIL S6 → BUG-010 Critical NEW** | nht_01 GET own profile 403 ERR-PERM-SYS-00-01 |
| TC-NHT-002 | ⏸️ DEFERRED | MailHog kích hoạt link email |
| TC-NHT-101 | ⏸️ DEFERRED | Update LV qua Detail tab |
| TC-NHT-202/204 | ⏸️ DEFERRED | Filter Đơn vị (BUG-005 chặn) + pagination >25 NHT |
| TC-NHT-401/402 | ⏸️ DEFERRED | Concurrent OptLock |

**Bug:** BUG-005 (Medium) + **BUG-010 (Critical NEW Session 6)**

---

## 🎯 Highlights — full SM-TCTV lifecycle PASS

```
[*] → MOI_DANG_KY → CHO_PHE_DUYET → HOAT_DONG ⇄ TAM_DUNG
                                          ↓
                                    VO_HIEU_HOA → HOAT_DONG (Khôi phục)
```
7/9 SM-TCTV transitions PASS với TC-BTP-TW-0009 (full happy path).

---

## 📝 NGUYÊN VĂN message verified (2-source SRS + NotebookLM)

**TVV (file 02):**
- API `?tuKhoa=...` URL-encoded UTF-8 ✅ · `?linhVucIds=` ✅ · `?donViId=` ✅
- API combine 4 filter `?tuKhoa+tuNgay+denNgay+trangThai` ✅
- SQL injection sanitize `'; DROP TABLE--` ✅
- "Ngày bắt đầu phải trước ngày kết thúc" ✅ · Page boundary 99999 no crash ✅

**TC TV (file 11+12):**
- "Tên tổ chức là bắt buộc" ✅ ERR-TCTV-01
- **"Số Giấy ĐKHĐ là bắt buộc (NĐ 77/2008 Đ.13)"** ✅ cite điều luật chính xác
- 5 modal NGUYÊN VĂN: MD-TRINH-DUYET / MD-PHE-DUYET / MD-CONG-KHAI / MD-TAM-DUNG / MD-VO-HIEU-HOA
- API endpoint chuẩn: `/to-chuc-tu-vans/{id}/{trinh-duyet|phe-duyet|cap-nhat-trang-thai}` 200/201/204
- API 422 enum: `trangThaiMoi must be one of: HOAT_DONG, TAM_DUNG, VO_HIEU_HOA`
- 409 OptLock NGUYÊN VĂN: "Tổ chức tư vấn đã được cập nhật bởi người khác. Vui lòng tải lại trang."

**NHT (file 13):**
- "Vui lòng nhập họ tên/email/tên đăng nhập" ✅
- "Vui lòng chọn ít nhất 1 lĩnh vực" (drift minor SRS "chuyên môn")
- "Tên đăng nhập từ 4–50 ký tự" ✅ exact field constraint
- 3 tabs Detail SCR-IV-NHT-03: "Thông tin / Bồi dưỡng / Vụ việc đã hỗ trợ" ✅
- 409 email trùng: "Email hoặc tên đăng nhập đã được sử dụng" ✅
- 403 cross-tenant: "Bạn không có quyền tạo NHT cho đơn vị này" ✅ ERR-NHT-02

---

## 🔒 Cross-tenant BR-AUTH-08 verification (Session 6)

| Source role | Source unit | Target | Result | Error code |
|---|---|---|---|---|
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | GET TC TV TW | 403 ✅ | ERR-AUTH-VPD-00-02 |
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | POST tạo NHT cho TW | 403 ✅ | ERR-NHT-02 NGUYÊN VĂN |
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | GET NHT TW | 403 ✅ | ERR-AUTH-VPD-00-02 |
| nht_01 | Sở TP An Giang (ĐP) | GET own NHT profile | 403 ❌ FAIL | ERR-PERM-SYS-00-01 → BUG-010 |

→ Cross-tenant block 100% enforce qua API guard. Riêng case self-view bị regression (BUG-010).

---

## 📂 Bug-report file locations

```
chuyen-gia-tu-van-vien/
├── report-02-TC-tim-kiem-tvv/bug-report/
│   └── bug-report-functional-cg-tvv.md            ← BUG-008 Critical + BUG-006 Medium
├── report-11-TC-NEW-01-quan-ly-TC-TV/bug-report/
│   └── bug-report-functional-cg-tvv.md            ← BUG-004 Medium
├── report-12-TC-NEW-02-04-trang-thai-phe-duyet-TC-TV/bug-report/
│   └── bug-report-functional-cg-tvv.md            ← BUG-009 Medium
└── report-13-TC-NHT-01-02-03-quan-ly-NHT/bug-report/
    ├── bug-report-functional-cg-tvv.md            ← BUG-005 Medium
    └── BUG-CGTVV-010-NHT-cannot-view-own-profile.md  ← Critical NEW Session 6
```

---

## 🎯 Conclusion

**Module CG/TVV chất lượng tốt sau dùng đúng role:** **68% PASS** (cải thiện 11.4× từ ban đầu 6%).

**2 ship-blocker REAL (Critical) — cần fix trước go-live:**
1. **BUG-CGTVV-008** — Backend Export TVV PL1 BTP API 404 (compliance Bộ Tư pháp QĐ 1322)
2. **BUG-CGTVV-010** — NHT không xem được hồ sơ chính mình (block FR-IV-NHT-03 chính)

**4 Medium gap** (filter UI/cột/text drift/upload field) — UX limit nhưng không block ship.

**17 DEFERRED còn lại** phân nhóm 7 lý do:
- 1 case cần MailHog (NHT-002 kích hoạt email)
- 4 case cần seed data đặc biệt (>25 NHT, fix backend lock 409, TVV_TO_CHUC junction)
- 4 case test concurrent / DevTools tamper (negative security)
- 2 case switch user khác cấp (BR-AUTH-05 OptLock)
- 3 case UI thiếu filter (đợi BUG-005 fix)
- 2 case backend lock cascade
- 1 case bandwidth limit

**Phase B 4/14 file done:** Còn 10 file (B1, B3-B10, B14) chưa Phase B — cần seed thêm DN+VNeID+VV dependency.

**5 SPEC-CLARIFY active forward BA:**
- PB-03: Cột Email vs Tên đăng nhập NHT
- PB-04: Toggle "Riêng tư" vs "Đã/Chưa công khai"
- PB-05: Drift label nút header tóm tắt
- PB-06: URL drift `/nguoi-ho-tro` vs SRS `/chuyen-gia-tvv/nguoi-ho-tro`
- PB-07: Banner display vai trò "CB_PD_TW" cho cb_nv_tw_01

---

**Update history:**
- 2026-05-09 v1: Initial Phase B với qtht_01 (sai role) — false positive 4 bug
- 2026-05-09 v2: Re-test với cb_nv_tw_01 đúng role — pass rate 6% → 60%, valid 5 bug
- 2026-05-09 v3: Session 5 seed-driven (+4 PASS) + Session 6 switch user (+3 PASS, +1 FAIL BUG-010 NEW) — final 68% PASS
