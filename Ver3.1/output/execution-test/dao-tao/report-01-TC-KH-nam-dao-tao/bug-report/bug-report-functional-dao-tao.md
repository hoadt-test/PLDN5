# Bug Report — Phase B1 (01-TC-KH-nam-dao-tao)

> **2-source verify**: SRS local `Srs-update-05-05-2026/srs-fr-03-dao-tao.md` + NotebookLM `4dd0675e` (consulted khi spec mơ hồ)

## BUG-KH-NAM-001 (Major) — Backend accept `tenKeHoach=""` vi phạm "Không rỗng"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — data integrity (KH năm có thể có tên rỗng) |
| **Module** | FR-III-14 (UC33) Tạo KH năm |
| **Status** | OPEN — VALID |
| **TC liên quan** | TC-KH-NAM-N-007 |
| **2-source verified** | ✅ SRS line 989 (FR-III-14 Inputs row 1): `ten_ke_hoach | text | Y | **Không rỗng**, ≤ 500 ký tự` |

**Steps**:
1. Login cb_nv_tw_01
2. `POST /api/v1/ke-hoach-dao-taos` body `{ tenKeHoach: "", nam: 2026, thoiGianBatDau: "2026-01-01", thoiGianKetThuc: "2026-12-31", nganSachDuKien: 100000000 }`
3. **Expected**: 422 ERR-VAL-III-14-NAME-EMPTY hoặc "tenKeHoach must not be empty"
4. **Actual**: 200 OK — created record `maKeHoach=KH-20260511-0001` `tenKeHoach=""` `trangThai=NHAP`

**Test residue cleanup**: deleted `da2528d7-dd0c-4810-adfe-927c554da22e` (204).

**Suggested fix**: Backend DTO `tenKeHoach` thêm `@IsNotEmpty()` validator. Hiện chỉ có `@IsString()` + `@MaxLength(500)`.

**Impact**: KH năm có thể tồn tại với tên rỗng → UI list hiển thị dòng trống → audit/báo cáo lỗi.

---

## BUG-KH-NAM-002 (Major) — Form Lập KH năm thiếu field `file_dinh_kem` upload

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Missing functional spec field |
| **Module** | FR-III-14 (UC33) SCR-III-00 form Lập/Sửa KH năm |
| **Status** | OPEN — VALID |
| **TC liên quan** | TC-KH-NAM-H-002 |
| **2-source verified** | ✅ SRS line 997 (FR-III-14 Inputs row 9): `file_dinh_kem | structured | N | Multi-file PDF/DOC/DOCX/XLS/XLSX, max 20MB/file (Yêu cầu đối tác mục 07)` |

**Steps**:
1. Login cb_nv_tw_01 → `/dao-tao/ke-hoach/danh-sach`
2. Click [+ Tạo kế hoạch]
3. Quan sát các field trong modal

**Expected**: 9 fields per SRS line 988-997 — tên, năm, thoi_gian_bat_dau, thoi_gian_ket_thuc, ngan_sach_du_kien, **noi_dung**, nguon_luc, ghi_chu, **file_dinh_kem** (multi-file upload).

**Actual**: Modal có 7 visible fields:
- Tên kế hoạch *, Năm kế hoạch *, Thời gian thực hiện * (date range gộp), Ngân sách dự kiến, Nội dung kế hoạch, Nguồn lực, Ghi chú
- **THIẾU**: Field upload `file_dinh_kem` (multi-file PDF/DOC/DOCX/XLS/XLSX, 20MB)

**Backend support**: Entity có column `fileDinhKem`. GET KH năm trả về `fileDinhKem: null`. → Backend đã sẵn sàng; chỉ thiếu UI form upload.

**Suggested fix**: FE thêm Upload component `<Upload multiple accept=".pdf,.doc,.docx,.xls,.xlsx" maxSize={20*1024*1024}>` vào form, bind `fileDinhKem` field.

**Impact**: CB NV không thể đính kèm tài liệu (yêu cầu đối tác mục 07). KH năm DA_CONG_KHAI thiếu tệp kèm theo trên chuyên trang.

---

## OBS-KH-NAM-001 (Investigate) — UI list thiếu cột "Số CTDT" (so_ctdt)

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Investigate (Low priority) |
| **Module** | FR-III-14 SCR-III-00 list KH năm |
| **Status** | OBSERVED |
| **TC liên quan** | TC-KH-NAM-H-001 |
| **2-source verified** | ✅ SRS line 1075 (FR-III-14 Outputs row 6): `so_ctdt | number | COUNT CTDT thuộc kế hoạch năm` |

**Mô tả**: UI list 7 cột: MÃ / TÊN / NĂM / TỪ NGÀY / ĐẾN NGÀY / NGÂN SÁCH / TRẠNG THÁI. SRS yêu cầu Output thêm cột `so_ctdt` (COUNT CTDT thuộc KH năm này). UI hiện không hiển thị → CB NV phải click vào detail để biết KH năm có bao nhiêu CTDT con.

**Recommendation**: BA xác nhận có cần `so_ctdt` trên list không, hay chỉ trên detail.

---

## TC bị loại khỏi báo cáo (LOẠI vì lệch spec v3.5)

| TC | Lý do loại |
|----|-----------|
| TC-KH-NAM-N-009 ctdt_id FK invalid | TC file viết: "ctdt_id="CTDT-INVALID-999" → FK fail". **SRS v3.5 line 999 (Mô hình A đảo chiều)**: "Kế hoạch năm KHÔNG có FK `ctdt_id`". TC outdated v3 (Mô hình A trước đảo chiều). |
| TC-KH-NAM-H-001 phần filter CTĐT | TC file expect filter "CTĐT (select FK)". Mô hình A đảo chiều SRS v3.5 — KH năm không liên kết CTĐT từ phía cha. Filter này không cần. UI thiếu KHÔNG phải bug. |

> Ghi vào Gap-report để track reasoning.
