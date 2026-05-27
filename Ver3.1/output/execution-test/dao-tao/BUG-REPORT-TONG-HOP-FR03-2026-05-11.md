# BUG REPORT TỔNG HỢP — FR-III Đào tạo, Tập huấn (W3.4)

> **Ngày**: 2026-05-11
> **Module**: FR-III Quản lý Đào tạo, Tập huấn (W3.4)
> **Session**: Phase B1-B13 cumulative (13 TC files / 263 TC)
> **Tester**: cb_nv_tw_01 (multi-role CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7) + cb_nv_dp_01 (CB_NV_DP cấp DP, scope test)
> **Tool**: Chrome DevTools MCP + API direct fetch
>
> **2-source verify**:
> - SRS local: `input/Srs-update-05-05-2026/srs-fr-03-dao-tao.md` (FR-III) + `input/srs-v3/srs-v3.5.md` (BR/SM Phụ lục B+C)
> - NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` — try via WebFetch (login wall, fallback SRS local)

---

## TÓM TẮT QUẢN LÝ

| Phân loại | Critical | Major | Medium | Minor | Info/OBS | SPEC-CLARIFY |
|-----------|:---:|:---:|:---:|:---:|:---:|:---:|
| **VALID** | **4** | **6** | **2** | **0** | **8** | **12** |
| FIXED | 0 | 0 | 0 | 0 | — | — |
| BLOCKED test (env) | — | — | — | — | — | — |

**Block ship**: 4 Critical
1. **BUG-FR03-PERM-001** — DP/BN user list KH năm trả cross-tenant metadata (BR-AUTH-08 violation) — 2-source verified với cb_nv_dp_01 + cb_pd_bn_01
2. **BUG-KH-005** — DELETE KH DU_THAO trả 500 server error
3. **BUG-EXP-001+002** — Xuất tài liệu CTĐT DOCX trả 501 / PDF trả 500 (FR-III-20 chưa implement)
4. **BUG-FR03-PUBLIC-001** — Public endpoints (/public/khoa-hocs, /public/chuong-trinh-dao-taos, /public/bai-giangs) trả 401 cả khi không login (cần verify DN/NHT Cổng PLQG truy cập như thế nào)

---

## 🔄 Coverage cross-session

| TC file | Tổng | PASS | BUG | OBS | DEFER | N/A |
|---------|-----:|-----:|----:|----:|------:|----:|
| 01-KH-nam-dao-tao | 27 | 17 | 2 | 1 | 5 | 2 |
| 02-CTDT-quan-ly | 30 | 20 | 1 | 3 | 5 | 1 |
| 03-de-xuat-dao-tao | 14 | 5 | 0 | 1 | 8 | 0 |
| 04-lich-hoc | 16 | 6 | 0 | 1 | 9 | 0 |
| 05-khoa-hoc-quan-ly | 31 | 18 | 4 | 2 | 6 | 1 |
| 06-dang-ky-dao-tao | 18 | 4 | 0 | 1 | 13 | 0 |
| 07-diem-danh-ket-qua | 27 | 5 | 0 | 1 | 21 | 0 |
| 08-cong-bo-ket-qua | 19 | 3 | 0 | 1 | 15 | 0 |
| 09-bai-giang-kho-tai-lieu | 17 | 4 | 0 | 1 | 12 | 0 |
| 10-NHCH-de-kiem-tra | 26 | 8 | 1 (doc) | 0 | 17 | 0 |
| 11-giang-vien | 13 | 7 | 0 | 0 | 6 | 0 |
| 12-xuat-tai-lieu-ky-so | 7 | 0 | 2 | 0 | 5 | 0 |
| 13-permission-matrix | 17 | 8 | 1 | 1 | 7 | 0 |
| **TOTAL** | **262** | **115 (44%)** | **12 BUG + 2 doc/feature** | **17 OBS** | **115 DEFER** | **4 N/A** |

## 🔄 Post Phase B follow-up wave (2026-05-11 PM)

| Wave | Scope | Result |
|------|-------|--------|
| 2-user happy approve | cb_pd_tw_02 approve CTĐT-0007 submitted by cb_nv_tw_01 | ✅ PASS — state DU_THAO → CHO_DUYET → DA_DUYET. Lich-su: GUI_DUYET (cb_nv_tw_01) → DUYET (cb_pd_tw_02) — BR-AUTH-05 same-cấp + SoD same-person both correct on CTĐT |
| Cross-tenant verify (cb_pd_bn_01 + cb_nv_dp_01) | BR-AUTH-08 enforce check | ✅ PASS detail/CRUD 403. ❌ **CONFIRM BUG LIST KH năm leak** với cả 2 user khác cấp |
| Role permission (cb_pd_tw_02) | create_ctdt + submit_kh → expect 403 | ✅ PASS 403 Forbidden — CB_PD chỉ approve, không CRUD |
| NHT permission (nht_01) | view KH năm + tạo đề xuất | ⚠️ NHT 403 KH năm (BUG-NHT-001) + ✅ tạo đề xuất OK |
| DN login | dn_01 / Secret@123 | 🚫 BLOCKED ERR-AUTH-LOGIN-01 "Tên đăng nhập hoặc mật khẩu không đúng" — DN account credentials mismatch hoặc không active. Cần verify users.csv |
| Public endpoints | /public/khoa-hocs etc | 🔴 BUG-FR03-PUBLIC-001 — trả 401 ngay cả no-auth → DN/NHT Cổng PLQG external chưa rõ pattern |
| UI verification SCR-III-01 + SCR-III-02 | List + detail view | ⚠️ 5 OBS UI (raw enum DA_HUY, action col, stepper missing DA_CONG_KHAI, tabs missing Chứng nhận, no Xuất Excel cho KH) |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCK SHIP

### BUG-FR03-PERM-001 (Critical) — LIST KH năm leak cross-tenant metadata

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — BR-AUTH-08 violation, information disclosure |
| **Module** | FR-III-14 (UC33) GET `/api/v1/ke-hoach-dao-taos` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-NAM-H-004 + TC-PERM-* (file 13) |
| **2-source** | ✅ SRS srs-v3.5 line 5299 BR-AUTH-08 nguyên văn: "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột `don_vi_id`. Exception: (1) QTHT — không scoped theo đơn vị" |
| **Detail file** | [`report-13-TC-permission-matrix/Tcs-report/...`](report-13-TC-permission-matrix/Tcs-report/13-TC-permission-matrix-execution-report-2026-05-11.md) |

**Steps**:
1. Login `cb_nv_dp_01` (CB_NV_DP, donViId=00000000-0000-4000-8002-000000000006)
2. GET `/api/v1/ke-hoach-dao-taos?pageSize=100`
3. **Expected**: 0 records (DP user, env không có KH năm AG)
4. **Actual**: 7 records gồm TW BTP + BN BTC + DP STP Bắc Giang — vi phạm BR-AUTH-08

**Cross-validation**:
- LIST CTĐT (cùng user): 0 records ✅
- LIST KH (cùng user): 0 records ✅
- LIST KH năm: 7 records ❌
- READ chi tiết TW KH năm: 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" ✅
- UPDATE/DELETE TW KH năm: 403 ✅

**Impact**: IDOR-like enumeration. DP user thấy metadata (mã, tên, năm, ngân sách, trạng thái) KH năm của TW/BN/DP khác. Detail không lộ nhưng list đã leak chiến lược ngân sách + thời gian.

**Suggested fix**: BE thêm filter `WHERE don_vi_id IN (descendants_of_user.don_vi_id)` trên LIST endpoint KH năm, đồng bộ với CTĐT/KH.

---

### BUG-KH-005 (Critical) — DELETE Khóa học DU_THAO trả 500 server error

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Unhandled exception |
| **Module** | FR-III-05 (UC24) DELETE `/api/v1/khoa-hocs/{id}` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-E-031 |
| **2-source** | ✅ FR-III-05 Processing Xóa: soft-delete DU_THAO allowed (BR-DATA-01). BE phải trả 204, không 500. |
| **Detail file** | [`report-05-TC-khoa-hoc-quan-ly/bug-report/...`](report-05-TC-khoa-hoc-quan-ly/bug-report/bug-report-functional-dao-tao.md) |

**Steps**: CREATE KH DU_THAO → DELETE `/api/v1/khoa-hocs/{id}` body `{version}` → 500 ERR-SYS-00-00-01.
**RequestId**: `87b06b04-3cc4-4ac3-a81f-2fbb195b97cd` (trace).

**Impact**: KH DU_THAO không xóa được. Kết hợp với BUG-KH-004 (cancel block trên DU_THAO) → KH test/sai sót stuck mãi. Test residue trong env.

**Suggested fix**: BE check stack trace cho endpoint. Có thể FK constraint vi phạm (junction giảng_vien) hoặc cascade chưa handled.

---

### BUG-EXP-001 + BUG-EXP-002 (Critical) — Xuất tài liệu CTĐT chưa implement / lỗi

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — FR-III-20 feature broken/missing |
| **Module** | FR-III-20 POST `/api/v1/chuong-trinh-dao-taos/{id}/export-doc` |
| **Status** | OPEN — VALID |
| **TC** | File 12 toàn bộ TC |
| **2-source** | ✅ SRS FR-III-20 yêu cầu Xuất docx/PDF CTĐT có chữ ký số (BHXH/CA service) |
| **Detail file** | [`report-12-TC-xuat-tai-lieu-ky-so/Tcs-report/...`](report-12-TC-xuat-tai-lieu-ky-so/Tcs-report/12-TC-xuat-tai-lieu-ky-so-execution-report-2026-05-11.md) |

**Steps**:
- POST `/{id}/export-doc` `{dinhDang: "DOCX"}` → 501 (Not Implemented)
- POST same `{dinhDang: "PDF"}` → 500 (Server Error)

**Impact**: CB NV không thể xuất CTĐT để ký số/ban hành. FR-III-20 toàn bộ scope không sử dụng được.

**Suggested fix**: Implement endpoint generation DOCX/PDF; tích hợp service ký số BHXH/CA.

---

## 🟡 SECTION 2 — BUGS MAJOR

### BUG-KH-NAM-001 (Major) — Backend accept `tenKeHoach=""` rỗng

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Data integrity (KH năm tên rỗng) |
| **Module** | FR-III-14 (UC33) POST /ke-hoach-dao-taos |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-NAM-N-007 |
| **2-source** | ✅ SRS srs-fr-03 line 989: `ten_ke_hoach | text | Y | **Không rỗng**, ≤ 500 ký tự` |
| **Detail** | [`report-01-TC-KH-nam-dao-tao/bug-report/...`](report-01-TC-KH-nam-dao-tao/bug-report/bug-report-functional-dao-tao.md) |

**Mô tả**: POST `tenKeHoach=""` → 200 OK INSERT thành công. BE chỉ có `@IsString()` + `@MaxLength(500)`, thiếu `@IsNotEmpty()`.

**Comparison**: CTĐT POST `tenChuongTrinh=""` → 422 "should not be empty" ✅ (BE enforce). **KH năm BE thiếu validator** → inconsistent.

**Suggested fix**: BE thêm `@IsNotEmpty()` cho `tenKeHoach`.

---

### BUG-KH-NAM-002 (Major) — Form Lập KH năm thiếu field `file_dinh_kem`

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Spec field missing in UI |
| **Module** | FR-III-14 (UC33) SCR-III-00 form |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-NAM-H-002 |
| **2-source** | ✅ SRS srs-fr-03 line 997: `file_dinh_kem | structured | N | Multi-file PDF/DOC/DOCX/XLS/XLSX, max 20MB/file (Yêu cầu đối tác mục 07)` |

**Mô tả**: Modal "Tạo kế hoạch đào tạo" có 7 visible fields: Tên / Năm / Thời gian / Ngân sách / Nội dung / Nguồn lực / Ghi chú. **THIẾU field Upload `file_dinh_kem`**. Backend entity có column `fileDinhKem` (test verified `fileDinhKem: null` trong GET response). UI chỉ thiếu component upload.

**Suggested fix**: FE thêm `<Upload multiple accept=".pdf,.doc,.docx,.xls,.xlsx" maxSize={20MB}>` vào form, bind `fileDinhKem` field.

---

### BUG-FR03-AUTH-001 (Critical-Major) — KH năm KHÔNG enforce SoD BR-AUTH-05 self-approve

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical (Audit/Workflow integrity) — Block compliance |
| **Module** | FR-III-15 (UC34) POST `/ke-hoach-dao-taos/{id}/approve` |
| **Status** | OPEN — VALID (inconsistency vs CTĐT + KH) |
| **TC** | TC-KH-NAM-S-018 |
| **2-source** | ⚠️ GAP — SRS srs-v3.5 line 5296 BR-AUTH-05: "CB NV cấp nào tạo → CB PD cùng cấp duyệt". Kiểm chứng implies "different person". CTĐT (ERR-AUTH-III-02-03) + KH (ERR-AUTH-III-15-03) BE đã enforce SoD self-approve. **KH năm KHÔNG enforce** → inconsistent. |

**Steps**:
1. cb_nv_tw_01 (multi-role CB_NV_TW + CB_PD_TW) tạo KH năm
2. Cùng cb_nv_tw_01 submit → CHO_DUYET (`nguoiGuiDuyetId = cb_nv_tw_01`)
3. Cùng cb_nv_tw_01 approve → **200 OK** state DA_DUYET (SoD vi phạm)
4. So sánh: CTĐT cùng kịch bản → 403 ERR-AUTH-III-02-03 "Người gửi duyệt không được tự phê duyệt (BR-AUTH-05)"

**Impact**: Có 1 user multi-role có thể tự duyệt KH năm + ngân sách → workflow integrity broken.

**Suggested fix**: BE thêm check `nguoi_gui_duyet_id != current_user_id` trong endpoint `/ke-hoach-dao-taos/{id}/approve`, đồng bộ với CTĐT + KH.

---

### BUG-KH-001 (Major) — Submit KH không enforce guard "≥1 bài giảng"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow guard missing |
| **Module** | FR-III-05 (UC24) POST `/khoa-hocs/{id}/submit` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-S-017 |
| **2-source** | ✅ SRS srs-fr-03 line 71 + Plan overview §2.2 line 96-97: "DU_THAO → CHO_DUYET (guard: ≥1 bài giảng)". ERR-KH-05 "Trình duyệt KH không có bài giảng" |

**Steps**: CREATE KH với 0 bài giảng → POST submit → 200 OK CHO_DUYET.
**Expected**: 422 ERR-KH-05.

**Suggested fix**: BE submit endpoint thêm guard `COUNT(BAI_GIANG WHERE khoa_hoc_id) ≥ 1`.

---

### BUG-KH-003 (Major) — KH `/reject` cho phép self-reject (SoD asymmetric)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — SoD asymmetric (KH `/approve` enforce, `/reject` không enforce) |
| **Module** | FR-III-05 (UC24) POST `/khoa-hocs/{id}/reject` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-S-019 |
| **2-source** | ⚠️ GAP — Same BR-AUTH-05 ambiguity (SPEC-CLARIFY). BE inconsistent: approve enforce SoD, reject không. |

**Steps**: cb_nv_tw_01 submit + cb_nv_tw_01 reject → 200 OK DU_THAO.

Tương tự **BUG-CTDT-001** trên CTĐT `/reject`.

**Suggested fix**: BE `/reject` cũng check `nguoi_gui_duyet_id != current_user_id`.

---

### BUG-KH-004 (Major) — Cancel/HUY KH trên DU_THAO/CHO_DUYET → 409

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow gap |
| **Module** | FR-III-05 (UC24) POST `/khoa-hocs/{id}/cancel` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-H-015 + TC-KH-S-026 |
| **2-source** | ✅ Plan overview §2.2 line 105 + SRS Phụ lục C.2: `DU_THAO\|CHO_DUYET\|DA_DUYET → HUY` |

**Steps**: KH DU_THAO → POST /cancel → 409 ERR-STATE-III-15-01 "Transition CANCEL is not valid for current state DU_THAO".
Same with CHO_DUYET.

**Workaround stuck**: BUG-KH-005 (DELETE 500) + BUG-KH-004 (cancel block) khiến KH DU_THAO không cleanup được.

**Suggested fix**: BE bổ sung CANCEL transition cho DU_THAO/CHO_DUYET.

---

### BUG-FR03-NHT-001 (Major) — NHT 403 trên LIST KH năm

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow gap |
| **Module** | FR-III-14 GET /api/v1/ke-hoach-dao-taos cho NHT role |
| **Status** | OPEN — VALID |
| **2-source** | ⚠️ GAP — Permission Matrix line 168 (test plan) cho NHT public; SRS FR-III-14 không quote NHT permission rõ |

**Steps**: Login `nht_01` → GET `/api/v1/ke-hoach-dao-taos` → 403 Forbidden.

**Expected**: NHT thấy KH năm DA_CONG_KHAI (public) hoặc xem qua Cổng PLQG.

**Actual**: Backend reject all access. NHT chỉ tạo được đề xuất đào tạo qua /de-xuat-dao-taos (verified working).

**Suggested fix**: BE cho NHT GET KH năm DA_CONG_KHAI; hoặc clarify NHT chỉ truy cập qua Cổng PLQG external.

---

### BUG-CTDT-UI-001 (Medium) — UI state `DA_HUY` raw enum không map nhãn Việt

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — UI consistency |
| **Module** | FR-III-01 SCR-III-01 cột Trạng thái |
| **Status** | OPEN — VALID |
| **TC** | TC-CTDT-H-001 |

**Mô tả**: CTDT-BTP-TW-2026-0006 trạng thái DA_HUY hiển thị raw enum "DA_HUY" thay vì "Đã hủy". Các state khác hiển thị nhãn Việt ("Đã duyệt", "Dự thảo"). Inconsistent.

**Suggested fix**: FE bổ sung mapping `DA_HUY → "Đã hủy"` trong status badge component.

---

### BUG-NHCH-001 (Major) — OpenAPI schema lệch backend impl

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Documentation broken |
| **Module** | FR-III-09 (UC28) POST `/ngan-hang-cau-hois` |
| **Status** | OPEN — VALID |
| **TC** | TC-NHCH-* file 10 |
| **2-source** | ✅ OpenAPI schema CreateKhoCauHoiDto vs actual BE response |

**Mô tả**: OpenAPI `/api/docs-json` schema cho CreateKhoCauHoiDto khai báo field `cauHoi` + `cauTraLoi`. **BE actual yêu cầu `noiDung` + `cacLuaChon` + `dapAnDung` + `loaiCauHoi` + `mucDo`**. API consumer dùng docs sẽ fail tất cả call.

**Suggested fix**: Update OpenAPI annotations cho NHCH controller DTO.

---

## 🟢 SECTION 3 — OBSERVATIONS (Info)

### OBS-KH-NAM-001 — UI list KH năm thiếu cột "Số CTDT"

SRS srs-fr-03 line 1075 Output số 6 yêu cầu cột `so_ctdt = COUNT CTDT thuộc KH năm`. UI không hiển thị. → User phải click detail mới biết KH năm có bao nhiêu CTDT con.

### OBS-CTDT-001 — XSS payload stored as-is trong tên CTĐT

Backend KHÔNG sanitize HTML. FE phải escape khi render. Cần UI verify.

### OBS-CTDT-002 — TC file thiếu state DA_HUY

Backend có `/huy` endpoint → state `DA_HUY`. SM Plan overview chỉ liệt kê 4 state. TC file gap.

### OBS-CTDT-003 — DELETE chỉ DU_THAO conflicts EC-04 resubmit

Sau resubmit TU_CHOI thì delete bị block. Workflow gap với /huy fallback (chỉ work CHO_DUYET state).

### OBS-KH-001 — publish/unpublish KHÔNG ghi `lich-su-phe-duyet`

BR-DATA-05 yêu cầu audit mọi action. publish/unpublish toggle congKhai flag không audit. Missing audit entries.

### OBS-KH-002 — `dang-ky-dao-taos` aggregate item sample có id="" + ngayDiemDanh=""

Response schema có placeholder fields. Cần BE check.

### OBS-DK-001 — Counter `soHocVienDaDangKy` desync với list

KH-20260509-003: counter=5 nhưng list trả 0. Soft-delete hoặc cache desync.

### OBS-DX-001 — `/receive` phanHoi field không persist

POST /de-xuat-dao-taos/{id}/receive `{phanHoi: "..."}` returns 200 nhưng response `phanHoi: null`. Field name có thể khác (ghiChu?).

### OBS-LICH-001 — TC file dùng `/api/v1/lich-hocs` POST (top-level)

BE chỉ POST nested `/khoa-hocs/{id}/lich-hocs`. TC outdated.

### OBS-BG-001 — TC file enum PPTX/PDF/YouTube vs BE SLIDE/PDF/VIDEO

TC outdated, không phải bug.

### OBS-KQ-001 — KH-001 KQ verified end-to-end happy path

BR-KQ-01/02 + xếp loại GIOI + congBo=true verified qua seed.

### OBS-PERM-001 — Multi-role residue cb_nv_tw_01 QA_VT_DEL_TEST_R7

Memory đã flag. Có thể grant cross-tenant DELETE. Re-seed clean DB cần thiết.

### OBS-KH-UI-001 — KH list KHÔNG có cột "Hành động" + nút Xuất Excel (vs CTĐT có)

UI SCR `/dao-tao/khoa-hoc/danh-sach` columns: MÃ KH / TÊN / HÌNH THỨC / NGÀY BĐ (sortable) / NGÀY KT / SĨ SỐ / TRẠNG THÁI (7 cột, không có Hành động). Action-bar chỉ có [Thêm mới] + [Làm mới], **THIẾU [Xuất Excel]** (CTĐT có). User click vào row để xem detail. Có thể intentional (Mô hình A nhúng KH trong CTĐT) hoặc design gap.

### OBS-KH-UI-002 — KH-20260509-003 sĩ số "5/3" over-cap data

UI hiển thị `soHocVienDaDangKy=5 / soLuongToiDa=3` (5 vượt 3). Data seed corrupt hoặc soLuongToiDa giảm sau khi đã có 5 đăng ký. BE chưa enforce constraint `soHocVienDaDangKy ≤ soLuongToiDa` khi update.

### OBS-KH-UI-003 — KH detail stepper thiếu DA_CONG_KHAI state

SCR-III-02 detail stepper hiển thị 7 states: Dự thảo / Chờ duyệt / Đã duyệt / Đang diễn ra / Đã kết thúc / Chờ duyệt KQ / Hoàn thành. **Thiếu DA_CONG_KHAI** (vì BE dùng flag `congKhai` không state riêng). Trên KH-001 (đã congKhai=true), stepper không có node "Đã công khai". Toggle "Gỡ công khai" có ở action-bar.

### OBS-KH-UI-004 — KH detail tabs thiếu "Chứng nhận"

SCR-III-02 detail có 6 tabs: Thông tin / Học viên / Lịch học / Điểm danh / Kết quả / Bài giảng đã gán. TC-KH-H-001 expected tab "Chứng nhận" (FR-III-19 UC38). Tab không có → CB NV không có UI xem CHUNG_NHAN đã cấp. Có thể merge vào tab "Kết quả".

### OBS-CTDT-UI-005 — CTĐT detail action chỉ có "Xem", thiếu "Sửa/Xóa/Trình duyệt"

SCR-III-01 list cột Hành động chỉ render link "Xem". Spec TC-CTDT-H-001 expected icon Xem/Sửa/Xóa per row state. Workflow buttons (Trình duyệt / Duyệt / Hủy) cần check trong detail page.

---

## 📋 SPEC-CLARIFY active (chờ BA review)

| ID | Câu hỏi |
|----|--------|
| SPEC-CLARIFY-DT-NAM-01 | UI list KH năm cần cột `so_ctdt`? |
| SPEC-CLARIFY-DT-NAM-02 | Spinbutton "Ngân sách" valuemax=0 valuemin=0 (invalid attrs)? |
| SPEC-CLARIFY-DT-NAM-03 | Toast message thành công CRUD KH năm — SRS không có nguyên văn |
| SPEC-CLARIFY-DT-CTDT-01 | ERR-CTDT-03 "có khóa học" — chỉ active hay all? |
| SPEC-CLARIFY-DT-CTDT-02 | DA_HUY state là 1 final state thực sự? |
| SPEC-CLARIFY-DT-CTDT-03 | XSS BE sanitize hay FE escape only? |
| SPEC-CLARIFY-DT-CTDT-04 | Backend ERR codes scheme khác TC ref — thống nhất naming? |
| SPEC-CLARIFY-DT-KH-01 | DA_CONG_KHAI là state hay flag congKhai derived? |
| SPEC-CLARIFY-DT-KH-02 | BR-AUTH-05 SoD: enforce reject không? |
| SPEC-CLARIFY-DT-KH-03 | Cancel transitions: DU_THAO/CHO_DUYET cho phép HUY? |
| SPEC-CLARIFY-DT-KH-04 | Lịch học manual create hay AT auto từ ngày BĐ/KT KH? |
| SPEC-CLARIFY-DT-DX-01 | CB NV tạo đề xuất trực tiếp có intentional không (TC viết DN/NHT only)? |

---

## 🔧 RECOMMENDATIONS

### Priority 1 (Block ship — phải fix trước UAT)
1. **BUG-FR03-PERM-001**: Filter LIST KH năm theo `don_vi_id` user (verified với 2 user DP + BN)
2. **BUG-FR03-AUTH-001**: KH năm /approve enforce SoD (đồng bộ CTĐT + KH)
3. **BUG-KH-005**: Fix DELETE KH 500 error
4. **BUG-EXP-001+002**: Implement FR-III-20 export DOCX/PDF + ký số
5. **BUG-FR03-PUBLIC-001**: Implement public endpoints 401 → DN/NHT Cổng PLQG access

### Priority 2 (Major workflow gaps)
6. **BUG-KH-NAM-001**: `@IsNotEmpty()` cho tenKeHoach
7. **BUG-KH-001**: Submit KH guard ≥1 bài giảng
8. **BUG-KH-NAM-002**: Form thêm field file_dinh_kem upload
9. **BUG-KH-003 + BUG-CTDT-001**: SoD enforce trên /reject endpoint
10. **BUG-KH-004**: Cancel allow DU_THAO/CHO_DUYET
11. **BUG-FR03-NHT-001**: NHT read public KH năm DA_CONG_KHAI
12. **BUG-CTDT-UI-001**: Map DA_HUY → "Đã hủy" trong UI badge

### Priority 3 (Doc/UX cleanup)
13. **BUG-NHCH-001**: Update OpenAPI schema NHCH
14. OBS-KH-001: Audit log cho publish/unpublish/start/finish
15. OBS-PERM-001: Re-seed DB clean QA_VT_DEL_TEST_R7 residue
16. OBS-KH-UI-002: Enforce constraint soHocVienDaDangKy ≤ soLuongToiDa
17. OBS-KH-UI-001/003/004 + OBS-CTDT-UI-005: UI polish — Hành động column, Xuất Excel, Chứng nhận tab, stepper DA_CONG_KHAI

---

## 📂 File output structure

```
output/execution-test/dao-tao/
├── BUG-REPORT-TONG-HOP-FR03-2026-05-11.md  (file này)
├── _recon/recon-2026-05-11.md
├── report-01-TC-KH-nam-dao-tao/{Tcs,bug,seed,Gap}-report/
├── report-02-TC-CTDT-quan-ly/...
├── report-03-TC-de-xuat-dao-tao/...
├── report-04-TC-lich-hoc/...
├── report-05-TC-khoa-hoc-quan-ly/...
├── report-06-TC-dang-ky-dao-tao/...
├── report-07-TC-diem-danh-ket-qua/...
├── report-08-TC-cong-bo-ket-qua/...
├── report-09-TC-bai-giang-kho-tai-lieu/...
├── report-10-TC-NHCH-de-kiem-tra/...
├── report-11-TC-giang-vien/...
├── report-12-TC-xuat-tai-lieu-ky-so/...
└── report-13-TC-permission-matrix/...
```

---

## TC bị loại khỏi báo cáo (LOẠI vì lệch spec v3.5 / TC file outdated)

| TC | Lý do |
|----|-------|
| TC-KH-NAM-N-009 ctdt_id FK invalid | Mô hình A đảo chiều — KH năm KHÔNG có FK ctdt_id (SRS line 999) |
| TC-KH-NAM-H-001 filter CTĐT | Mô hình A — KH năm không link CTĐT từ phía cha |
| TC-CTDT-X-013 Hình thức enum trên CTĐT | Hình thức là field của KHOA_HOC con, không phải CTĐT |
| TC-KH-* spec PUT update | BE dùng PATCH; TC file ref PUT — không phải bug |
| TC-LICH-H-001 POST top-level /lich-hocs | BE chỉ POST nested; TC outdated |
| TC-BG-* enum PPTX/YouTube | BE dùng SLIDE/VIDEO; TC outdated |

> Note: 4 TC marked LOẠI cumulative. Ghi reasoning trong từng `Gap-report/*.md` của TC file tương ứng.
