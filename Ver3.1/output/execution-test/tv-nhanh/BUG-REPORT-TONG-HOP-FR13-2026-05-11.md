# BUG REPORT TỔNG HỢP — FR-X.2 Tư vấn Nhanh (Phase B execution)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-13 / Nhóm X.2 Tư vấn Nhanh (W4.3)
> **Session executed**: Phase B 2026-05-11 — 6 file/100 TC
> **Reports nguồn**:
> - `report-01-quan-ly-kho-cau-hoi/` (33 TC) — 2 BUG + 5 OBS
> - `report-02-quan-ly-phien-tu-van/` (19 TC) — 0 BUG + 3 OBS
> - `report-03-DN-chuyen-trang-side-effect/` (9 TC) — 0 BUG + 2 OBS
> - `report-04-API-inbound-danh-gia/` (17 TC) — 0 BUG + 3 OBS
> - `report-05-cong-khai-kho/` (16 TC) — 0 BUG + 0 OBS
> - `report-06-permission-matrix/` (6 TC) — 0 BUG + 0 OBS (5 DEFER rate limit)
> - Summary: `W4.3-PHASE-B-SUMMARY.md`
>
> **Total TC executed**: 47/100 PASS (47%) + 44 DEFERRED + 9 PARTIAL/state-test
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + SRS local `srs-fr-13-tv-nhanh-v3.1.md` + `srs-v3.md` Phụ lục B/C
> **Account chính**: cb_nv_tw_01 (CB_PD_TW + CB_NV_TW đa vai trò) / Secret@123 / OTP 666666

---

## 🔄 Session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Smoke 2026-05-03 (memory `fr13_smoke_findings.md`) | 1 Critical (SCR-X2-01 UI chưa impl) + OBS-SCR-X2-03 breadcrumb | 0 | **1 FIXED** (SCR-X2-01 đã render đầy đủ) + 1 FIXED (breadcrumb có) | 0 |
| Phase B 2026-05-11 (cumulative 6 file) | 2 BUG + 13 OBS | 2 BUG VALID + 13 OBS | 0 | 0 |
| **Verify Fix 2026-05-11 (post dev fix)** | — | **0 BUG VALID** + 13 OBS | **2 BUG FIXED** (BUG-KHO-001 + BUG-KHO-002) | 0 |
| **CUMULATIVE** | **3 BUG + 13 OBS** | **0 BUG VALID + 13 OBS** | **4 FIXED total** (2 smoke + 2 Phase B) | **0** |

→ **Verify report**: [`VERIFY-FIX-2026-05-11.md`](VERIFY-FIX-2026-05-11.md)

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Smoke 2026-05-03 | Phase B 2026-05-11 | Cumulative VALID | Block ship |
|-----------|------------------|---------------------|------------------|------------|
| 🔴 BUG Blocker / Critical | 1 (SCR-X2-01 UI not impl) | 0 | 0 (FIXED) | — |
| 🟠 BUG High | 0 | 0 | 0 | — |
| 🟡 BUG Major | 0 | 1 (BUG-KHO-001) | **1** | YES |
| 🟢 BUG Medium | 0 | 1 (BUG-KHO-002) | **1** | NO |
| 🟡 OBS Major | 1 (breadcrumb missing) | 0 | 0 (FIXED breadcrumb) | — |
| 🟡 OBS Investigate | 0 | 5 (B1 endpoint naming / SM cms-create / TVN fields / Idempotency / multi DG) | **5** | NO (chờ BA) |
| 🟢 OBS Low / SPEC-CLARIFY | 0 | 8 (boundary cap / labels / URL paths / mã prefix / response field gap) | **8** | NO |
| ❌ Endpoint MISSING / mTLS | 0 | 5 (Cổng PLQG inbound + AUDIT_LOG QTHT) | **5** | NO (DEFER) |
| 📋 SPEC-CLARIFY active | 0 | 11 (TVN-01..11) | **11** | BA review |
| **Tổng VALID** | — | — | **2 BUG + 13 OBS + 11 SPEC** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### ~~Smoke Critical 2026-05-03~~ — SCR-X2-01 Kho câu hỏi UI chưa implemented

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical (was) |
| **Status** | ✅ **FIXED** (Phase B 2026-05-11 verified) |
| **Reporter** | Smoke 2026-05-03 (memory `fr13_smoke_findings.md`) |

**Phase B verify**: URL `/tv-nhanh/kho-cau-hoi` render đầy đủ:
- Header `[+ Thêm câu hỏi] [Nhập Excel] [Xuất Excel] [Làm mới]` ✅
- 3 tabs Tất cả / Đã duyệt / Chờ duyệt ✅
- Filter bar (Tìm kiếm + Lĩnh vực + Nguồn + Trạng thái + Khoảng ngày) ✅
- Table 11 cột + pagination 20/trang ✅
- API GET `/api/v1/kho-cau-hois` 200 OK ✅
- 24 records active sẵn

**Action**: Remove from open bug list. Memory `fr13_smoke_findings.md` outdated — backend full + UI full.

---

## 🟡 SECTION 2 — BUGS MAJOR (NEED FIX BEFORE SHIP)

### ~~BUG-KHO-001~~ (Major, Phase B 2026-05-11) — Modal "Thêm câu hỏi" MISSING 3 field upload

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major (was) |
| **Module** | FR-X.2-01 (UC154) Kho câu hỏi — Modal Thêm Q&A |
| **Status** | ✅ **FIXED** (Verify 2026-05-11 sau dev fix) — Modal có đủ 3 field: Ảnh đại diện công khai + Mô tả công khai + Tệp đính kèm công khai. Match SRS line 109-111. Xem [`VERIFY-FIX-2026-05-11.md`](VERIFY-FIX-2026-05-11.md). |
| **Status (history)** | OPEN (NEW Phase B 2026-05-11) → CLOSED |
| **TC liên quan** | TC-KHO-004 + TC-KHO-201/202/203 (BLOCKED) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` UC154 Inputs + SRS srs-fr-13-tv-nhanh-v3.1.md line 109-111 |
| **Detail file** | [`report-01-quan-ly-kho-cau-hoi/bug-report/BUG-KHO-001-modal-missing-fields.md`](report-01-quan-ly-kho-cau-hoi/bug-report/BUG-KHO-001-modal-missing-fields.md) |

**Mô tả**: Modal "Thêm câu hỏi" hiện chỉ render 4/7 field theo SRS Inputs list:

| # | Field | SRS line | Trong modal? |
|---|-------|----------|--------------|
| 2 | cau_hoi | 103 | ✅ |
| 3 | cau_tra_loi | 104 | ✅ |
| 4 | linh_vuc_id | 105 | ✅ |
| 5 | tu_khoa | 106 | ✅ |
| 9 | **anh_dai_dien** (jpg/png/gif, max 5MB) | 109 | ❌ MISSING |
| 10 | **mo_ta_cong_khai** (text long) | 110 | ❌ MISSING |
| 11 | **file_dinh_kem_cong_khai** (PDF/DOC/DOCX/XLS/XLSX, max 20MB/file, multi) | 111 | ❌ MISSING |

**Steps tái hiện**:
1. Login `cb_nv_tw_01` / Secret@123 / OTP 666666.
2. Navigate `/tv-nhanh/kho-cau-hoi`.
3. Click `[+ Thêm câu hỏi]`.
4. Modal mở.
5. Quan sát form: chỉ thấy 4 control (cau_hoi/cau_tra_loi/linh_vuc/tu_khoa) + button [Hủy] [Lưu]. KHÔNG có UI upload ảnh / mô tả công khai / tệp đính kèm.

**SRS NGUYÊN VĂN (srs-fr-13-tv-nhanh-v3.1.md line 109-111)**:
```
| 9 | anh_dai_dien | file (ảnh) | N | jpg/png/gif, max 5MB; mặc định ảnh hệ thống | ảnh hệ thống | người dùng upload (cho trường hợp Q&A sẽ công khai) |
| 10 | mo_ta_cong_khai | text (long) | N | — | — | người dùng nhập (mô tả hiển thị trên Cổng PLQG, khác cau_hoi/cau_tra_loi nội bộ) |
| 11 | file_dinh_kem_cong_khai | file[] | N | PDF/DOC/DOCX/XLS/XLSX, max 20MB/file, nhiều file | — | người dùng upload (file đính kèm khi công khai) |
```

**Impact**:
- 🟡 Block TC-KHO-004, 201, 202, 203 (boundary upload).
- 🔴 Block luồng Công khai UC156 (FR-X.2-06) đầy đủ payload — Cổng PLQG nhận thiếu ảnh + mô tả + tệp đính kèm.
- Buộc CB NV phải gọi API trực tiếp hoặc PATCH sau khi tạo — workaround thiếu UX.

**Suggested fix**:
- FE modal Thêm Q&A bổ sung 3 control:
  1. Upload `Ảnh đại diện` (single image, jpg/png/gif, max 5MB) — thumb preview
  2. `Mô tả công khai` (textarea long)
  3. Upload `Tệp đính kèm công khai` (multi PDF/DOC/DOCX/XLS/XLSX, max 20MB/file) — preview list
- API contract `POST /api/v1/kho-cau-hois` cần mở rộng multipart hoặc 2-step (create + upload).

**Ship-blocker**: YES — block file 05 (UC156 Công khai) workflow đầy đủ.

---

## 🟢 SECTION 3 — BUGS MEDIUM

### ~~BUG-KHO-002~~ (Medium, Phase B 2026-05-11) — 3 tab Tất cả/Đã duyệt/Chờ duyệt thiếu badge số đếm

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium (was) |
| **Module** | FR-X.2-01 / SCR-X2-01 |
| **Status** | ✅ **FIXED** (Verify 2026-05-11 sau dev fix) — 3 tab có badge: `Tất cả 25` / `Đã duyệt 21` / `Chờ duyệt 3`. Cross-check với pagination footer khớp. Xem [`VERIFY-FIX-2026-05-11.md`](VERIFY-FIX-2026-05-11.md). |
| **Status (history)** | OPEN (NEW Phase B 2026-05-11) → CLOSED |
| **TC liên quan** | TC-KHO-002 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` SCR-X2-01 spec + SRS srs-fr-13:527 |
| **Detail file** | [`report-01-quan-ly-kho-cau-hoi/bug-report/BUG-KHO-002-tab-no-badge.md`](report-01-quan-ly-kho-cau-hoi/bug-report/BUG-KHO-002-tab-no-badge.md) |

**Mô tả**: UI render 3 tab nhãn thuần text (`Tất cả` / `Đã duyệt` / `Chờ duyệt`) — KHÔNG có badge số đếm bên cạnh nhãn.

**Steps tái hiện**:
1. Login `cb_nv_tw_01`. Navigate `/tv-nhanh/kho-cau-hoi`.
2. Quan sát 3 tab.

**SRS NGUYÊN VĂN (srs-fr-13:527)**:
```
| 3 | filter-bar | Tab phan loai | tab | 3 tab: Tat ca / Da duyet (DA_DUYET + hieu_luc=1) / Cho duyet (CHO_DUYET). Badge so dem | click -> filter | luon hien thi |
```

**Kỳ vọng**: `[Tất cả 25] [Đã duyệt 15] [Chờ duyệt 8]` hoặc badge pill bên phải nhãn.

**Impact**: CB PD phải click vào tab "Chờ duyệt" mới biết có 8 record cần xử lý. Giảm productivity bộ phận duyệt.

**Suggested fix**: FE thêm count badge bên cạnh nhãn tab (call meta `total` từ filter API).

**Ship-blocker**: NO (UX gap, có thể ship + fix sau).

---

## 🟡 SECTION 4 — OBS INVESTIGATE (Phase B 2026-05-11)

### OBS-KHO-001 (Investigate, B1) — Modal Thêm Q&A chỉ có [Lưu] không tách [Lưu nháp]/[Gửi duyệt]

**Mô tả**: Modal có button [Hủy] [Lưu]. Click [Lưu] → trực tiếp CHO_DUYET (đúng SRS field default line 108). Spec TC-KHO-005 yêu cầu state NHAP có button [Lưu nháp] riêng.

**Conflict**: SRS field `trang_thai` default=CHO_DUYET. NHAP state chỉ là kết quả khi Từ chối (SRS line 534). TC-KHO-005 viết test [Lưu nháp] không khớp default.

**SPEC-CLARIFY-TVN-01-NHAP**: BA chốt — có cần button [Lưu nháp] tách biệt cho draft pre-submit không, hay default impl đủ?

---

### OBS-KHO-002 (Investigate, B1) — Boundary cau_hoi 5001 ký tự NOT rejected

**Mô tả**: POST với cau_hoi=5001 chars → 201 SUCCESS. Spec không cap rõ ràng — mọi chuỗi đều accept.

**SPEC-CLARIFY-TVN-02-CAP**: SRS không khai báo cap cho cau_hoi/cau_tra_loi. Default impl no cap. Cần BA chốt 5000 (sibling FR-II ERR-HD-02) hay khác.

---

### OBS-KHO-003 (Investigate, B1) — tu_khoa cap impl = 20 tags

**Mô tả**: POST với 30/50/100 tag → 422 "tuKhoa must contain no more than 20 elements". 20 tag thì PASS.

**SPEC-CLARIFY-TVN-03-TAGS**: SRS line 106 không cap. Default impl=20. BA confirm hoặc thay đổi.

---

### OBS-KHO-004 (Investigate, B1) — Tab "Chờ duyệt" gộp NHAP rejected (label "Bị từ chối")

**Mô tả**: API filter tab "Chờ duyệt" = `trangThai=CHO_DUYET,NHAP`. UI label NHAP-rejected records hiển thị "Bị từ chối" (UI label mapping). Spec TC-KHO-002 expect chỉ CHO_DUYET.

**Verify với SRS**: TC-KHO-011 reject → trang_thai=NHAP. UI gộp NHAP-rejected vào tab Chờ duyệt giúp CB NV biết record cần biên tập lại — UX enhancement.

**SPEC-CLARIFY-TVN-04-TAB**: BA confirm UX gộp đúng spec hay tách tab "Bị từ chối" riêng.

---

### OBS-KHO-005 (Investigate, B1) — Endpoint naming khác spec

**Mô tả**: Endpoint impl khác naming spec:
- Spec `PATCH /hieu-luc` → impl `POST /het-hieu-luc` + `POST /kich-hoat`
- Spec `POST /bulk-approve` → impl `POST /approve-bulk` (schema `items[]` thay vì `ids[]`)
- Spec error codes ERR-KHO-* → impl ERR-VAL-KCH-* / ERR-STATE-LOCK-409 / ERR-VAL-SYS-00-01

**Memory feedback_ui_pass_enough_api_contract**: UI tiếng Việt PASS, không soi raw API. → Mark OBS pending BA confirm naming convention.

---

### OBS-PHIEN-001 (Investigate, B2) — URL khác spec

**Mô tả**: SCR-X2-03 dùng URL `/tv-nhanh/danh-sach`. Spec line 43 viết `/tu-van/tu-van-nhanh`.

Sidebar mapping: "Quản lý tư vấn" parent → child "Tư vấn nhanh" (SCR-X2-03). Breadcrumb "Trang chủ > Tư vấn nhanh > Danh sách".

**Impact**: Không vi phạm functional. Memory rule UI vs business → theo business — URL refactor v3.5.

---

### OBS-PHIEN-002 (Investigate, B2) — Mã gợi ý dùng prefix `KCH-` không phải `QA-YYYYMMDD-SEQ`

**Mô tả**: TOP 5 gợi ý trên SCR-X2-03 hiển thị mã `KCH-0001`, `KCH-0007` (relevance 91% / 71%). KHO_CAU_HOI records thực tế có `maCauHoi=QA-YYYYMMDD-SEQ` format.

**Suspect**: Gợi ý seed mock data hoặc display name khác. Cần dev confirm impl logic gợi ý từ KHO_CAU_HOI thực.

---

### OBS-PHIEN-003 (Investigate, B2) — Response `tra-loi` không expose `nguonTraLoi`

**Mô tả**: POST `/tu-van-nhanhs/{id}/tra-loi` response không có field `nguonTraLoi` (THU_CONG vs KHO). Có `khoCauHoiDaChonId` (null khi CB NV soạn tay).

**SPEC-CLARIFY-TVN-06**: BA chốt — phân biệt nguồn trả lời qua `khoCauHoiDaChonId` (null/not null) hay cần field `nguonTraLoi` riêng. Threshold % delta giữa gợi ý gốc vs nội dung CB NV sửa để mark THU_CONG.

---

### OBS-DN-001 (Investigate, B3) — `cms-create` skip MOI → trực tiếp CB_TRA_LOI

**Mô tả**: POST `/api/v1/tu-van-nhanhs/cms-create` body `{cauHoiDn, kenhTuVan=TV_NHANH/TV_THU_CONG}` → 201 với `trangThai=CB_TRA_LOI` (KHÔNG đi qua MOI→DANG_TIM_KIEM→DA_GOI_Y theo SM trans #1-3).

**SRS line 791-832 SM-TVNHANH**: Initial state = MOI, auto chuyển DANG_TIM_KIEM, etc.

**Likely intentional**: cms-create là endpoint CB NV nội bộ tạo phiên manual (vd. test, support DN). Endpoint Cổng PLQG (mTLS) cho DN gửi qua `/tu-van-nhanhs` root chưa test được — có thể đi qua SM đúng.

**SPEC-CLARIFY-TVN-07**: BA confirm cms-create skip SM intentional hay BUG.

---

### OBS-DN-002 (Investigate, B3) — TV_THU_CONG cms-create không bridge sang HOI_DAP

**Mô tả**: POST cms-create với `kenhTuVan=TV_THU_CONG` → tạo TU_VAN_NHANH với kenh=TV_THU_CONG, KHÔNG tạo HOI_DAP record bridge sang Nhóm II FR-02.

**SRS Processing 4 line 287-291**: Spec yêu cầu TV_THU_CONG chuyển Nhóm II.

**SPEC-CLARIFY-TVN-01-BRIDGE**: BA chốt luồng TV_THU_CONG.

---

### OBS-DGTV-001 (Investigate, B4) — Idempotency same key trả 409 state error thay vì danh_gia_id cũ

**Mô tả**: Lần 2 cùng `Idempotency-Key` trên phiên đã HOAN_THANH → 409 code `ERR-DG-TVN-02` "Phiên tư vấn nhanh không tồn tại hoặc trạng thái không hợp lệ". Spec line 371 yêu cầu trả `danh_gia_id` cũ + không tạo bản ghi mới.

**Verify functional**: Vẫn block ghi trùng — đáp ứng nguyên tắc SRS line 389 "không ghi đè sai lệch". Chỉ là response format khác.

**SPEC-CLARIFY-TVN-08-IDEMP**: BA confirm response format khi same key + state đã HOAN_THANH.

---

### OBS-DGTV-002 (Investigate, B4) — DN multi DG cùng phiên block 409

**Mô tả**: Phiên đã HOAN_THANH (lần 1 DG OK). Gửi DG lần 2 (key mới) → 409 ERR-DG-TVN-02. Block multi DG.

**SPEC-CLARIFY-TVN-04**: BA chốt — 1 phiên 1 DG vs multi cho phép sửa DG.

---

### OBS-DGTV-003 (Investigate, B4) — cms-proxy endpoint không enforce header BB `Idempotency-Key`

**Mô tả**: POST cms-proxy KHÔNG header `Idempotency-Key` → 201 SUCCESS. SRS line 367 yêu cầu Headers BB gồm `Idempotency-Key`.

**Suspect**: cms-proxy là CMS-side proxy cho test/internal — relax enforcement. Endpoint Cổng PLQG (mTLS) `/danh-gia` chưa test được — có thể strict.

**SPEC-CLARIFY-TVN-09-IDEMP-HEADER**: BA confirm cms-proxy nội bộ relax vs Cổng PLQG strict.

---

## 🟢 SECTION 5 — SPEC-CLARIFY ACTIVE (chờ BA)

| # | ID | Câu hỏi | TC |
|---|-----|---------|----|
| 1 | **SPEC-CLARIFY-TVN-01-BRIDGE** | TV_THU_CONG cms-create có cần tạo HOI_DAP record bridge sang Nhóm II không? | OBS-DN-002 |
| 2 | **SPEC-CLARIFY-TVN-01-NHAP** | Có cần button [Lưu nháp] tách biệt trên modal Thêm Q&A không? | OBS-KHO-001 |
| 3 | **SPEC-CLARIFY-TVN-02-CAP** | Cap chars cho cau_hoi/cau_tra_loi (5000 hay khác)? | OBS-KHO-002 |
| 4 | **SPEC-CLARIFY-TVN-03-TAGS** | Cap số tu_khoa tags (20 hay khác)? | OBS-KHO-003 |
| 5 | **SPEC-CLARIFY-TVN-04** | DN multi DG cùng phiên cho phép hay block? | OBS-DGTV-002 |
| 6 | **SPEC-CLARIFY-TVN-04-TAB** | Tab "Chờ duyệt" gộp NHAP-rejected hay tách tab "Bị từ chối"? | OBS-KHO-004 |
| 7 | **SPEC-CLARIFY-TVN-06** | Phân biệt `nguonTraLoi` THU_CONG vs KHO threshold? | OBS-PHIEN-003 |
| 8 | **SPEC-CLARIFY-TVN-07** | cms-create skip MOI intentional? | OBS-DN-001 |
| 9 | **SPEC-CLARIFY-TVN-08-IDEMP** | Response format idempotency-hit (return danh_gia_id cũ vs 409 state)? | OBS-DGTV-001 |
| 10 | **SPEC-CLARIFY-TVN-09-IDEMP-HEADER** | cms-proxy relax Idempotency-Key header vs Cổng PLQG strict? | OBS-DGTV-003 |
| 11 | **SPEC-CLARIFY-TVN-10-RE-ENABLE** | Toggle hieu_luc ON khi state=HET_HIEU_LUC chuyển về DA_DUYET hay CONG_KHAI? | TC-KHO-300 |

### SPEC-CLARIFY RESOLVED qua test

| # | ID | Cách resolve |
|---|-----|--------------|
| 1 | **SPEC-CLARIFY-TVN-SCR-IMPL** | SCR-X2-01 Kho câu hỏi UI đã implement full (memory smoke 2026-05-03 outdated) |
| 2 | **SPEC-CLARIFY-TVN-BREADCRUMB** | Breadcrumb "Trang chủ > Tư vấn nhanh > Kho câu hỏi" đã có (memory outdated) |

---

