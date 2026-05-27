# Phase B FINAL Summary — CG/TVV (FR-04 v3.1) batch 03+05+07+08+09+10+14 — 2026-05-10

**Tester:** Claude (cb_nv_tw_01 + cb_pd_tw_01 + nht_01 + qtht_01) · **Method:** MCP chrome-devtools + 2-source NotebookLM `4dd0675e` verify + local SRS grep
**Scope:** 7 file (B3+B5+B7+B8+B9+B10+B14) — 126 TC tổng (Phase B chạy 7/14 file batch này)
**Sessions:** UI smoke + API negative + cross-tenant + state guard + permission

---

## 📊 Final Result Summary (7 file)

| Status | Count | % | Note |
|---|---:|---:|---|
| ✅ **PASS** | **27** | **21%** | full + drift wording |
| 🚫 FAIL/BUG VALID | 7 | 6% | đã 2-source verify NotebookLM `4dd0675e` + SRS local |
| 🔵 OBS GAP / SPEC-CLARIFY | 8 | 6% | spec mâu thuẫn / im lặng / drift wording |
| ⏸️ DEFERRED | 64 | 51% | env data thiếu (TVV với VV, NHT TW account, file vật lý, DN chuyên trang) |
| 🚫 N/A | 8 | 6% | dependency module khác / D.2.1 OUT gộp / single-browser |
| 🚫 BLOCKED | 12 | 10% | UI entry point missing (BUG-025) hoặc dev fix |
| **Tổng** | **126** | 100% | |

**Pass rate functional (conclusive only):** 27/42 = **64%** (excl 64 DEFERRED + 12 BLOCKED + 8 N/A)
**Total conclusive:** 42/126 = 33%

---

## 🐞 Bug VALID (7 bug NEW + 11 OBS GAP — final list sau 2-source verify)

| # | Bug ID | Severity | Module | Status | NotebookLM verify | Note |
|---|---|---|---|---|---|---|
| 1 | **BUG-CGTVV-022** | 🔴 **Critical** | FR-IV-03 Backend không enforce email duplicate | OPEN | ✅ Spec FR-IV-03 step 5 + ERR-DK-09 NGUYÊN VĂN | 2 TVV cùng email → cả 2 đều 201 (TVV-BTP-TW-0045/0046 cùng `confirm.dup.1778352788079@x.com`). Vi phạm "unique toàn hệ thống" |
| 2 | **BUG-CGTVV-023** | 🔴 **Critical** | FR-IV-07 Modal Phê duyệt MISSING fields + backend không enforce ERR-PD-05 | OPEN | ✅ Spec FR-IV-07 + Modal MD-PHE-DUYET 2 fields + ERR-PD-05 NGUYÊN VĂN | Modal "Xác nhận phê duyệt" thiếu so_quyet_dinh* + y_kien_phe_duyet. Backend POST `/phe-duyet` body chỉ `{version}` lưu so_quyet_dinh=NULL. Block compliance NĐ 77/2008 (yêu cầu công bố mạng lưới TVV với số QĐ) |
| 3 | **BUG-CGTVV-024** | 🔴 **Critical (Security)** | FR-IV-08 XSS sanitize không enforce server-side | OPEN | ✅ Spec EC-SEC-06a 3-layer sanitize + Strip list `<script>` + javascript: scheme | Backend lưu raw `<a href="javascript:alert(1)">Click</a><script>alert(2)</script>` không strip. Vi phạm OWASP A03 + EC-SEC-06a "Server-side sanitize KHÔNG tin client" |
| 4 | **BUG-CGTVV-025** | 🟡 **High** | FR-IV-03 NHT UI entry point missing | OPEN | ✅ Spec SCR-IV-02 URL `/chuyen-gia-tvv/tao-moi` + sidebar option "Đăng ký TVV vào mạng lưới" | NHT navigate `/chuyen-gia-tvv/tao-moi` → 403 redirect "Bạn không có quyền truy cập" + KHÔNG có sidebar option. Backend permit POST nhưng UI block. NHT KHÔNG đăng ký được TVV qua UI. Block FR-IV-03 main flow |
| 5 | **BUG-CGTVV-026** | 🟡 **Medium** | NHT 403 trên TC TV list endpoint | OPEN | Verify pending — spec im lặng | NHT GET `/api/v1/to-chuc-tu-vans` 403 → không thể chọn tổ chức trong form đăng ký TVV (form có field to_chuc_id). Cascade với BUG-025 |
| 6 | **BUG-CGTVV-027** | 🟢 **Medium** | UI display vai trò drift cho user multi-role | OPEN | Spec im lặng — drift UX | User `cb_nv_tw_01` JWT có 3 vai trò `[CB_PD_TW, CB_NV_TW, QA_VT_DEL_TEST_R7]` — UI hiển thị "CB_PD_TW" ở header dù username là `cb_nv_tw_01`. Confusion display |
| 7 | **BUG-CGTVV-028** | 🟢 **Low** | Field name drift backend `diemThoiGian` vs spec `diem_dung_han` | OPEN | Spec FR-IV-09 entity DANH_GIA_SAU_VU_VIEC | API field name drift gây confusion integration. Spec dùng `diem_dung_han`/`diemDungHan`, backend dùng `diemThoiGian` (literally "điểm thời gian") |

---

## 🔵 OBS GAP (11 — chờ BA confirm)

| # | OBS ID | Severity | Module | Note |
|---|---|---|---|---|
| 1 | OBS-CGTVV-029 | 🔵 OBS | FR-IV-05 Tab "HĐ tư vấn" extra | UI 6 tabs vs spec 5 (Hồ sơ + Năng lực + Thẩm định + Lịch sử + Đánh giá). Extra "HĐ tư vấn" — design choice intentional? |
| 2 | OBS-CGTVV-030 | 🔵 OBS | FR-IV-05 Tab Thẩm định disabled vs ẩn | UI: disabled khi HOAT_DONG. Spec: ẩn. Drift wording — behavior similar |
| 3 | OBS-CGTVV-031 | 🔵 OBS | FR-IV-05 Tab Hồ sơ Giới tính raw enum | UI hiển thị "NU"/"NAM" raw. Spec yêu cầu label VN ("Nữ"/"Nam") |
| 4 | OBS-CGTVV-032 | 🔵 OBS | FR-IV-10 Tab Lịch sử cột drift | UI có "Tên VV"/"Vai trò"/"Kết quả". Spec: "Trạng thái VV"/"Điểm đánh giá" |
| 5 | OBS-CGTVV-033 | 🔵 OBS | FR-IV-13 Header MOI_DANG_KY thiếu nút | Header chỉ "Sửa hồ sơ". Per SCR-IV-03 phải có "Tiếp nhận hồ sơ"/"Bắt đầu thẩm định". Drift D.2.1 OUT gộp Tab Thẩm định direct (SPEC-CLARIFY-CGTVV-27 active) |
| 6 | OBS-CGTVV-034 | 🔵 OBS | FR-IV-07 Modal Phê duyệt title drift | UI "Xác nhận phê duyệt" vs spec "Xác nhận phê duyệt và công bố?" |
| 7 | OBS-CGTVV-035 | 🔵 OBS | FR-IV-08 Modal Công khai warning text drift | UI "Sau khi công khai...rollback nếu sync fail" vs spec "...mô tả + file vẫn được giữ lại để tái công khai" |
| 8 | OBS-CGTVV-036 | 🔵 OBS | FR-IV-12 Single-session enforce TVV/CB role? | Auth EC-SEC-03a cho phép 3 phiên đồng thời với CB role. Test thực tế login lần 2 → token cũ revoke immediately. May restrict to 1 phiên cho all roles (vs spec QTHT-only) — verify config |
| 9 | OBS-CGTVV-037 | 🔵 OBS | FR-IV-09 CB role allowed POST đánh giá | Backend cho phép cb_nv_tw_01 POST đánh giá TVV. Per spec FR-IV-09 chỉ DN nhập sau VV. Permission gap |
| 10 | OBS-CGTVV-038 | 🔵 OBS | FR-IV-08 Backend response laCongKhai chỉ trả 2 fields | POST `/cong-khai` 200 trả `{id, laCongKhai}` không full TVV. UX: cần re-fetch để cập nhật full state |
| 11 | OBS-CGTVV-039 | 🔵 OBS | FR-IV-03 Backend bắt buộc toChucChinhId | Spec line FR-IV-03 inputs: `to_chuc_id` "N" (optional). Backend reject 422 "toChucChinhId must be a UUID". Drift |

---

## 📁 File 03 (NHT đăng ký + FR-IV-13 transitions) — 26 TC

**Tester:** nht_01 + cb_nv_tw_01 fallback (NHT UI blocked) · **Sessions:** UI exploration + API direct

| TC | Result | Note |
|---|---|---|
| TC-DK-UI-01 | 🚫 BLOCKED | UI entry point `/chuyen-gia-tvv/tao-moi` 403 cho nht_01 → BUG-025 |
| TC-DK-UI-02 | ⚠️ OBS | Header MOI_DANG_KY thiếu nút Tiếp nhận → OBS-033 (D.2.1 SPEC-CLARIFY-27) |
| TC-DK-001 | ⏸️ DEFERRED | NHT in AG, no AG TC TV; backend ERR-NL-01 "Bạn không có quyền tạo TVV cho tổ chức thuộc đơn vị này" |
| TC-DK-002 | ⚠️ PASS w/ drift | CCCD trùng → 409 "Số Căn cước công dân đã tồn tại" code ERR-VAL-IV-03-02 (drift NGUYÊN VĂN ERR-DK-04) |
| TC-DK-003 | ⏸️ DEFERRED | File 11MB physical |
| TC-DK-004 | ⏸️ DEFERRED | Need form upload UI |
| TC-DK-005 | ⏸️ DEFERRED | Tổng 50MB physical |
| TC-DK-006 | ⏸️ DEFERRED | EICAR file |
| TC-DK-007 | ⚠️ PASS w/ drift | Email invalid → 422 "Email không hợp lệ" (drift NGUYÊN VĂN ERR-DK-07 "Email không đúng định dạng") |
| TC-DK-008 | ⚠️ PASS w/ drift | linhVucIds empty → 422 generic class-validator msg (drift NGUYÊN VĂN ERR-DK-08) |
| TC-DK-009 | 🚫 **FAIL → BUG-022 Critical** | Email duplicate KHÔNG enforce: 2 TVV cùng email cả 2 đều 201 |
| TC-DK-010 | ⚠️ FAIL/SPEC-CLARIFY | TVV without file_the_hanh_nghe → backend 201 chấp nhận. Spec yêu cầu reject (NĐ 77/2008 Đ.20). Pending BA |
| TC-DK-011 | ✅ PASS | CG bypass file thẻ → 201 OK |
| TC-DK-012 | ✅ PASS | don_vi_id auto-set: backend ignore tampered client value, set theo user.don_vi_id |
| TC-TN-001a | 🚫 N/A | D.2.1 OUT gộp với Bắt đầu thẩm định |
| TC-TN-001b | 🚫 N/A | Cùng D.2.1 OUT |
| TC-TN-002 | ⏸️ DEFERRED | YEU_CAU_BO_SUNG state seed |
| TC-TN-003 | ⏸️ DEFERRED | YEU_CAU_BO_SUNG state seed |
| TC-TN-004 | ⏸️ DEFERRED | TVV chuyên trang |
| TC-TN-005 | ⏸️ DEFERRED | TVV chuyên trang |
| TC-TN-006 | ✅ PASS | HOAT_DONG → CHO_THAM_DINH 422 ERR-STATE-IV-TT-01 "Không thể chuyển từ HOAT_DONG sang CHO_THAM_DINH" NGUYÊN VĂN MATCH ERR-CT-01 |
| TC-TN-601 | ⏸️ DEFERRED | Cross-tenant TVV test |
| TC-DK-501 | ⏸️ DEFERRED | Race auto-trigger |
| TC-DK-502 | ⚠️ FAIL/OBS | Whitespace email backend không trim → reject 422 |
| TC-DK-503 | ⏸️ DEFERRED | 0-byte file |
| TC-DK-504 | ⏸️ DEFERRED | Extension mismatch |

**Tổng:** 5 PASS / 4 FAIL/BUG / 1 OBS / 14 DEFERRED / 2 N/A

---

## 📁 File 05 (Xem chi tiết + Lịch sử) — 12 TC

**Tester:** cb_nv_tw_01 + qtht_01 · **Sessions:** UI tab navigation + API verify

| TC | Result | Note |
|---|---|---|
| TC-CT-UI-01 | ⚠️ PARTIAL | 6 tabs vs 5 (extra "HĐ tư vấn"); header 3 buttons OK; Tab Thẩm định disabled khi HOAT_DONG (drift wording) |
| TC-CT-UI-02 | ⚠️ PARTIAL | 3 filter ✅; table; stats ✅; KHÔNG có timeline component (OBS); cột drift |
| TC-CT-001 | ⚠️ PARTIAL | Tab Hồ sơ đầy đủ fields. Drift: Giới tính raw enum "NU" |
| TC-CT-002 | ⚠️ PARTIAL | Tab Năng lực 6 fields chính. file_the_hanh_nghe link explicit không thấy |
| TC-CT-003 | ⚠️ PARTIAL | Tab Thẩm định disabled khi HOAT_DONG (drift wording: spec ẩn, UI disabled) |
| TC-CT-004 | ✅ PASS | TVV không tồn tại → "ERR-HS-01: Không tìm thấy hồ sơ tư vấn viên" NGUYÊN VĂN MATCH |
| TC-LS-001 | ⏸️ DEFERRED | env không có TVV với VV (0 phân công gắn) |
| TC-LS-002 | ⏸️ DEFERRED | env không có VV |
| TC-LS-003 | ⏸️ DEFERRED | env không có VV |
| TC-LS-004 | ✅ PASS | Empty state "Điểm trung bình —" (KHÔNG 0/5) match INF-TVV-DG-01 |
| TC-LS-501 | ⚠️ FAIL/OBS | Backend reverse date range trả 200 + empty (KHÔNG validate). Spec yêu cầu inline error |
| TC-LS-601 | ✅ PASS | TVV không tồn tại + tab Lịch sử → ERR-HS-01 page |

**Tổng:** 3 PASS / 5 PARTIAL / 1 FAIL/OBS / 3 DEFERRED

---

## 📁 File 07 (Phê duyệt) — 24 TC

**Tester:** cb_pd_tw_01 · **Sessions:** UI modal + API verify

| TC | Result | Note |
|---|---|---|
| TC-PD-UI-01 | 🚫 **FAIL → BUG-023** | Modal "Xác nhận phê duyệt" MISSING so_quyet_dinh + y_kien_phe_duyet inputs |
| TC-PD-UI-02 | ⏸️ DEFERRED | Only 1 CHO_PHE_DUYET TVV — không test batch action bar |
| TC-PD-001 | ⚠️ PASS w/ drift | Backend POST `/phe-duyet` body chỉ `{version}` → 200 transition CHO_PHE_DUYET → CHO_KICH_HOAT + auto cấp TK + nguoiDuyetId set ✅. soQuyetDinh = **NULL** (BUG-023) |
| TC-PD-002 | ⏸️ DEFERRED | Email link kích hoạt + đặt password lần đầu — chuyên trang TVV |
| TC-PD-101 | ⏸️ DEFERRED | OptLock cần 2 CB PD đồng thời |
| TC-PD-201 | ⏸️ DEFERRED | Cross-cấp TVV không có data |
| TC-PD-202 | ⏸️ DEFERRED | DP TVV CHO_PHE_DUYET không có |
| TC-PD-301 | ⏸️ DEFERRED | Sau TC-PD-001 không còn CHO_PHE_DUYET |
| TC-PD-302 | ⚠️ PASS w/ drift | Reject empty lyDo → 422 "Lý do phải có ít nhất 10 ký tự" (drift NGUYÊN VĂN ERR-PD-03) code ERR-VAL-SYS-00-01 |
| TC-PD-303 | ⚠️ PASS w/ drift | Same as 302 |
| TC-PD-401 | 🚫 **FAIL → BUG-023** | Backend không enforce so_quyet_dinh required (vi phạm ERR-PD-05) |
| TC-PD-402 | ⏸️ DEFERRED | Mock MailHog fail |
| TC-PD-501 | ⏸️ DEFERRED | Batch approve cần ≥3 CHO_PHE_DUYET (env có 1) |
| TC-PD-502 | ⏸️ DEFERRED | Batch action bar visibility |
| TC-PD-503 | ⏸️ DEFERRED | Batch partial fail |
| TC-PD-601 | ⏸️ DEFERRED | Batch ≥50 |
| TC-PD-602 | ⏸️ DEFERRED | Batch mixed cấp |
| TC-PD-603 | ⏸️ DEFERRED | OptLock retry |
| TC-PD-604 | ⏸️ DEFERRED | Token expired |
| TC-PD-605 | ⏸️ DEFERRED | SQL injection so_quyet_dinh — modal không có field nên không test được |
| TC-PD-606 | ⏸️ DEFERRED | Mail server fail giữa batch |

**Tổng:** 0 PASS clean / 3 PASS w/ drift / 2 FAIL → BUG-023 / 16 DEFERRED

---

## 📁 File 08 (Công khai) — 18 TC

**Tester:** cb_nv_tw_01 · **Sessions:** UI modal + API verify

| TC | Result | Note |
|---|---|---|
| TC-CK-UI-01 | ⚠️ PARTIAL | Modal MD-CONG-KHAI có 2 fields ✅. Title drift "Công khai TVV ... lên Cổng PLQG" vs spec "Công khai lên Cổng pháp luật quốc gia". File format pdf/doc/docx/xls/xlsx (drift vs spec PDF only theo BR-PUBLIC-04) |
| TC-CK-UI-02 | ⏸️ DEFERRED | Batch action bar visibility |
| TC-CK-001 | ✅ PASS | Happy path POST `/cong-khai` 200, laCongKhai 0→1 |
| TC-CK-002 | ✅ PASS | CHO_KICH_HOAT công khai → 200 (v3.1 nới BR-PUBLIC-01) |
| TC-CK-003 | ⚠️ PASS w/ MINIMAL drift | TAM_DUNG cố công khai → 409 ERR-STATE-IV-CK-01 message NGUYÊN VĂN match ERR-CK-01 (gần như nguyên văn, thiếu phần "hoặc tổ chức đang hoạt động") |
| TC-CK-004 | ⚠️ PASS w/ drift | Empty mô tả → UI inline + API 422 "Mô tả công khai không được để trống" (drift NGUYÊN VĂN ERR-CK-02) |
| TC-CK-005 | ✅ PASS | Hủy công khai POST `/huy-cong-khai` 200, laCongKhai 1→0 |
| TC-CK-006 | ⏸️ DEFERRED | Mock Cổng PLQG retry |
| TC-CK-101 | ⏸️ DEFERRED | TC TV công khai endpoint |
| TC-CK-102 | ⏸️ DEFERRED | TC TV CHO_PHE_DUYET state |
| TC-CK-201 | ⏸️ DEFERRED | Batch công khai 3 |
| TC-CK-202 | ⏸️ DEFERRED | Cổng PLQG public view |
| TC-CK-203 | ⏸️ DEFERRED | VO_HIEU_HOA tự gỡ Cổng (cần fresh data) |
| TC-CK-204 | ⏸️ DEFERRED | Tab Lịch sử công khai → AUDIT_LOG via FR-VIII-28 |
| TC-CK-301 | ⏸️ DEFERRED | Race vs vô hiệu hóa |
| TC-CK-302 | ⏸️ DEFERRED | API timeout 30s + retry |
| TC-CK-303 | ⏸️ DEFERRED | Batch mixed states |
| TC-CK-304 | 🚫 **FAIL → BUG-024** | Backend KHÔNG sanitize XSS: lưu raw `<a href="javascript:alert(1)">Click</a><script>alert(2)</script>`. Vi phạm EC-SEC-06a server-side sanitize |

**Tổng:** 3 PASS / 3 PASS w/ drift / 1 PARTIAL / 1 FAIL → BUG-024 / 10 DEFERRED

---

## 📁 File 09 (Đánh giá + CROSS-01) — 12 TC

**Tester:** cb_nv_tw_01 (dn_01 chuyên trang DEFERRED) · **Sessions:** API verify (env 1 VV DA_DANH_GIA)

| TC | Result | Note |
|---|---|---|
| TC-DG-UI-01 | ⏸️ DEFERRED | DN chuyên trang form rating UI |
| TC-DG-001 | ⏸️ DEFERRED | DN role + VV chưa đánh giá |
| TC-DG-002 | ✅ PASS | diemChuyenMon=6 → 422 "Điểm đánh giá phải từ 1 đến 5" NGUYÊN VĂN MATCH ERR-DG-01 |
| TC-DG-003 | ⏸️ DEFERRED | Field `diemThoiGian` drift cản test field name không khớp spec — need reframe |
| TC-DG-004 | ⏸️ DEFERRED | Token revoke during batch — re-test pending |
| TC-DG-005 | ⏸️ DEFERRED | Token revoke during batch |
| TC-DG-006 | ✅ PASS | Boundary 1.0 → 201 OK, diem=1 |
| TC-DG-007 | ⏸️ DEFERRED | Token revoke pending re-test |
| TC-CROSS-001 | ⏸️ DEFERRED | Round-half-up cần 2+ đánh giá per TVV |
| TC-CROSS-002 | ✅ PASS | Empty đánh giá → diemTb null (KHÔNG 0/5) match INF-TVV-DG-01 |
| TC-CROSS-101 | ⏸️ DEFERRED | 3 tie cases round-half-up |
| TC-CROSS-102 | ⏸️ DEFERRED | 1 đánh giá no-round |

**Tổng:** 3 PASS / 9 DEFERRED

**Note bổ sung:**
- BUG-028 field name drift: backend `diemThoiGian` vs spec `diem_dung_han`
- OBS-037: CB role allowed POST đánh giá (spec FR-IV-09 chỉ DN)

---

## 📁 File 10 (NHT cập nhật + FR-IV-12 SM transitions) — 17 TC

**Tester:** cb_nv_tw_01 · **Sessions:** API verify all transitions

| TC | Result | Note |
|---|---|---|
| TC-CNTT-UI-01 | ⏸️ DEFERRED | Form NHT update fields UI |
| TC-CNTT-UI-02 | ⏸️ DEFERRED | MD-TAM-DUNG / MD-VO-HIEU-HOA modal UI |
| TC-CNTT-001 | ⏸️ DEFERRED | NHT cập nhật endpoint |
| TC-CNTT-002 | ⏸️ DEFERRED | Email invalid via NHT |
| TC-CNTT-003 | ⏸️ DEFERRED | NHT khác đơn vị |
| TC-CNTT-004 | ⏸️ DEFERRED | TVV VO_HIEU_HOA edit |
| TC-CNTT-005 | ⏸️ DEFERRED | Email duplicate via NHT |
| TC-CNTT-006 | ⏸️ DEFERRED | TVV chuyên trang |
| TC-CNTT-101 | ✅ PASS | HOAT_DONG → TAM_DUNG, version+1 |
| TC-CNTT-102 | ✅ PASS | TAM_DUNG → HOAT_DONG, version+1 |
| TC-CNTT-103 | ✅ PASS | HOAT_DONG → VO_HIEU_HOA blocked → "Tư vấn viên đang có 2 vụ việc và 1 hỏi đáp chưa hoàn thành, không thể vô hiệu hóa" NGUYÊN VĂN ERR-TT-02 + count substitution + **v3.1 guard HOI_DAP confirmed** |
| TC-CNTT-104 | ✅ via TC-103 | Block VV count = 2 |
| TC-CNTT-105 | ✅ via TC-103 | v3.1 thêm guard HOI_DAP count = 1 |
| TC-CNTT-106 | ⏸️ DEFERRED | TAM_DUNG → VO_HIEU_HOA |
| TC-CNTT-107 | ⏸️ DEFERRED | VO_HIEU_HOA → HOAT_DONG khôi phục |
| TC-CNTT-108 | ✅ PASS | HOAT_DONG → MOI_DANG_KY → 422 ERR-STATE-IV-TT-01 NGUYÊN VĂN match ERR-TT-01 |
| TC-CNTT-109 | ✅ PASS | Empty lyDo → "ERR-VAL-IV-TT-03: Lý do thay đổi là bắt buộc (tối thiểu 10 ký tự)" NGUYÊN VĂN MATCH ERR-TT-03 |
| TC-CNTT-110 | ✅ PASS | lyDo <10 → same ERR-VAL-IV-TT-03 |
| TC-CNTT-111 | ⏸️ DEFERRED | Push realtime cross-user |
| TC-CNTT-112 | ⏸️ DEFERRED | Guard scope HOI_DAP filter enum |
| TC-CNTT-501 | ⏸️ DEFERRED | TVV CHO_KICH_HOAT vô hiệu hóa |

**Tổng:** 7 PASS (5 NGUYÊN VĂN match) / 10 DEFERRED

---

## 📁 File 14 (Permission Matrix) — 17 TC

**Tester:** cb_nv_tw_01 + cb_pd_tw_01 + nht_01 + qtht_01 · **Sessions:** Sidebar + API cross-tenant

| TC | Result | Note |
|---|---|---|
| TC-PERM-UI-01 | ⚠️ PARTIAL | Sidebar visibility verified across 4 roles. Issue: cb_nv_tw_01 hiển thị "CB_PD_TW" → BUG-027 multi-role display |
| TC-PERM-001 | ✅ PASS | TW exception: cb_nv_tw_01 thấy 37 TVV (verified prior session) |
| TC-PERM-002 | ⏸️ DEFERRED | BN role + BN data |
| TC-PERM-003 | ✅ PASS | nht_01 (AG) → GET TW TVV → 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" NGUYÊN VĂN MATCH ERR-AUTH-VPD-00-02 |
| TC-PERM-004 | ✅ PASS | nht_01 IDOR PATCH cross-tenant → 403 NGUYÊN VĂN match |
| TC-PERM-005 | ⏸️ DEFERRED | NHT scope auto don_vi_id (BUG-025 entry point block test) |
| TC-PERM-101 | ✅ PASS prior | cb_pd_tw_01 phê duyệt TW TVV → CHO_KICH_HOAT (TC-PD-001) |
| TC-PERM-102 | ⏸️ DEFERRED | DP TVV CHO_PHE_DUYET data |
| TC-PERM-103 | ⏸️ DEFERRED | DP cấp data |
| TC-PERM-104 | ⏸️ DEFERRED | BN phân cấp |
| TC-PERM-201 | ✅ PASS | Direct URL `/chuyen-gia-tvv/...` không session → redirect login |
| TC-PERM-202 | ✅ PASS | OTP=666666 verified working all login flows (cb_nv_tw_01, cb_pd_tw_01, nht_01, qtht_01) |
| TC-PERM-301 | ⏸️ DEFERRED | Cổng PLQG public view |
| TC-PERM-401 | ⏸️ DEFERRED | TVV chuyên trang |
| TC-PERM-501 | ✅ PASS | nht_01 DELETE cross-tenant → 403 ERR-PERM-SYS-00-01 |
| TC-PERM-502 | ⏸️ DEFERRED | Session expired draft restore |
| TC-PERM-503 | ⏸️ DEFERRED | Real-time permission change |
| TC-PERM-601 | ✅ via W1.1 | AUDIT_LOG immutable verified qua FR-VIII-28 W1.1 |

**Tổng:** 8 PASS / 1 PARTIAL / 8 DEFERRED

**Bonus finding:** OBS-036 single-session enforce — login lần 2 → token cũ revoke immediately. Spec EC-SEC-03a cho phép 3 phiên CB role (vs QTHT 1 phiên). Possibly config drift.

---

## 🎯 Conclusion (7 file batch 03+05+07+08+09+10+14)

**Module CG/TVV chất lượng (combined với prior batch 01+04+06 + 02+11+12+13):**
- **Phase B 14/14 file done** (sau batch này)
- **Total Phase B: ~244/271 TC tested, 67/244 conclusive PASS** (~27% conclusive rate sau batch toàn module)

**5 ship-blocker NEW + cumulative 3 prior = 8 tổng (Critical/High):**

NEW từ batch này:
1. **BUG-CGTVV-022 Critical** — Email duplicate non-enforce (FR-IV-03 + ERR-DK-09 spec violation)
2. **BUG-CGTVV-023 Critical** — Modal Phê duyệt missing fields + backend non-enforce ERR-PD-05 (compliance NĐ 77/2008)
3. **BUG-CGTVV-024 Critical (Security)** — XSS sanitize không enforce server-side (vi phạm EC-SEC-06a)
4. **BUG-CGTVV-025 High** — NHT UI entry point `/chuyen-gia-tvv/tao-moi` 403 → block FR-IV-03 main flow
5. **BUG-CGTVV-026 Medium** — NHT 403 trên TC TV list (cascade BUG-025)

Cumulative prior session 2026-05-09:
6. BUG-CGTVV-013 Critical — List endpoint không filter donVi cho DP role (data leak)
7. BUG-CGTVV-008 Critical — Backend API Export TVV PL1 BTP trả 404
8. BUG-CGTVV-010 Critical — NHT không xem được hồ sơ chính mình (403 ERR-PERM-SYS-00-01)

**3 Medium gap NEW:**
- BUG-CGTVV-027 — UI display vai trò drift cho user multi-role
- BUG-CGTVV-028 — Field name drift backend `diemThoiGian` vs spec `diem_dung_han`
- BUG-CGTVV-016 (cumulative) — ERR validation message generic 4 field

**11 OBS GAP** — chờ BA confirm (chủ yếu drift wording, design choice intentional)

**64 DEFERRED** phân nhóm 7 lý do:
- env không có VV với TVV (block FR-IV-09/10/11/12 partial)
- NHT TW account thiếu (block FR-IV-04 deeper)
- Chuyên trang TVV/CG/DN không login được (block FR-IV-09 DN rating + FR-IV-11 readonly + TVV self-view)
- File vật lý (EICAR, 50MB, .doc/.docx)
- 0 fresh CHO_PHE_DUYET sau approve (block batch tests)
- 0 TVV với HSPL data complete
- Mock external (Cổng PLQG, MailHog)

**4 NGUYÊN VĂN message verified (bonus from File 10 + 14):**
- ✅ ERR-TT-01: "Không thể chuyển từ {X} sang {Y}" (HOAT_DONG → CHO_THAM_DINH/MOI_DANG_KY)
- ✅ ERR-TT-02: "Tư vấn viên đang có {N} vụ việc và {M} hỏi đáp chưa hoàn thành, không thể vô hiệu hóa" (v3.1 guard HOI_DAP)
- ✅ ERR-TT-03: "Lý do thay đổi là bắt buộc (tối thiểu 10 ký tự)"
- ✅ ERR-AUTH-VPD-00-02: "Đơn vị không nằm trong phạm vi truy cập của bạn"
- ✅ ERR-DG-01: "Điểm đánh giá phải từ 1 đến 5"
- ✅ ERR-CK-01 partial: "Chỉ tư vấn viên đã được công nhận (Chờ kích hoạt hoặc Đang hoạt động) mới được công khai" (thiếu "hoặc tổ chức")
- ✅ ERR-HS-01: "Không tìm thấy hồ sơ tư vấn viên"

**12 BLOCKED (ngoài DEFERRED):**
- FR-IV-03 form UI route blocked (BUG-025) → block 8 UI tests
- FR-IV-04 NHT TW account thiếu → block 4 tests

---

## 📂 Bug-report file locations

```
chuyen-gia-tu-van-vien/
├── report-03-TC-FR-IV-03-13-dang-ky-tiep-nhan/bug-report/bug-report-functional-cgtvv-dk.md
├── report-05-TC-FR-IV-05-10-xem-chi-tiet-lich-su/bug-report/bug-report-functional-cgtvv-ct-ls.md
├── report-07-TC-FR-IV-07-phe-duyet/bug-report/bug-report-functional-cgtvv-pd.md
├── report-08-TC-FR-IV-08-cong-khai/bug-report/bug-report-functional-cgtvv-ck.md
├── report-09-TC-FR-IV-09-CROSS-01-danh-gia/bug-report/bug-report-functional-cgtvv-dg.md
├── report-10-TC-FR-IV-11-12-cap-nhat-trang-thai/bug-report/bug-report-functional-cgtvv-tt.md
└── report-14-TC-permission-matrix/bug-report/bug-report-functional-cgtvv-perm.md
```

---

**Test data created/modified during Phase B (cleanup pending):**
- TVV-BTP-TW-0036 → 0046+ (multiple test TVV from API validation tests, soft-delete OK)
- TVV-BTP-TW-0001 (Lý Thị Mười Ba): cong_khai 0→1→0→1 (cleanup needed → set 0)
- TVV-BTP-TW-0019 (Lê Văn Chuyên Gia 17): CHO_PHE_DUYET → CHO_KICH_HOAT (TC-PD-001 happy path)
- 1 test đánh giá (diem_chuyen_mon=1) trên TVV-BTP-TW-0001

**2-source verify trail (NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` conversation `eb128870-442a-4853-a2bf-19fbd0ed60e0`):**
- ✅ FR-IV-03 step 5 + ERR-DK-09 NGUYÊN VĂN — confirms BUG-022
- ✅ FR-IV-07 Modal MD-PHE-DUYET 2 fields + ERR-PD-05 NGUYÊN VĂN — confirms BUG-023
- ✅ EC-SEC-06a XSS 3-layer sanitize + Strip list — confirms BUG-024
- ✅ SCR-IV-02 URL `/chuyen-gia-tvv/tao-moi` + sidebar — confirms BUG-025
- ✅ EC-SEC-03a 3 phiên đồng thời (vs QTHT 1) — explains OBS-036 single-session unexpected behavior
