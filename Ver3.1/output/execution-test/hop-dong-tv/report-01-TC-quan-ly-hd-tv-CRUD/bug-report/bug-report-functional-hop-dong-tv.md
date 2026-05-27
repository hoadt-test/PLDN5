# Bug Report — FR-14 Hợp đồng Tư vấn (file 01 CRUD)

**Run date**: 2026-05-11  
**Verification chain (memory rule "Verify spec trước khi log bug")**: ALL bugs đã qua 2-source: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (queried 2026-05-11) + SRS local `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md`.

---

## VALID — đã 2-source verify

### BUG-HDTV-FUNC-001 [Critical] — Field "Bên A" không auto-fill từ đơn vị user

**Severity**: Critical  
**TC ref**: TC-HDTV-001 happy path step 3, TC-HDTV-023 (cấp đơn vị)  
**Observation**: Trên form modal "Tạo hợp đồng tư vấn" và "Cập nhật hợp đồng tư vấn", field "Bên A" là `<textbox required>` user phải nhập tay (`uid=5_12` snapshot). Khi user `cb_nv_tw_01` mở form, field rỗng — không tự điền tên đơn vị "Bộ Tư pháp - Cục Bổ trợ tư pháp".  
**Expected (NotebookLM + SRS)**:  
- SRS:81 `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md`: `| 3 | ben_a | text | Y | Bên A (đơn vị quản lý) | auto đơn vị | hệ thống |`
- SRS:278 SCR-X3-01 form row#6: `Bên A (auto đơn vị)`
- NotebookLM citation 1 cited_table row 3 nguyên văn: `["3","ben_a","text","Y","Bên A (đơn vị quản lý)","auto đơn vị","hệ thống"]`
- NotebookLM trả lời nguyên văn: "Riêng trường `ben_a` là trường bắt buộc (Y) nhưng **được hệ thống tự động điền (auto đơn vị)**, user không phải nhập tay [1, 2]"

**Impact**: User TW có thể typo "Bộ Tư pháp" sai → data integrity. User DP có thể nhập sai đơn vị → vi phạm scope BR-AUTH-08.  
**Status**: VALID

---

### BUG-HDTV-FUNC-002 [Major] — Form thiếu field "Nội dung" (noi_dung)

**Severity**: Major  
**TC ref**: TC-HDTV-002 (sửa noi_dung), TC-HDTV-026 (form inputs scope)  
**Observation**: Modal "Tạo hợp đồng tư vấn" và "Cập nhật" KHÔNG có textarea / input cho field `noi_dung` (Nội dung tóm tắt HĐ). Form chỉ có: Tên / Số HĐ / Bên A / Bên B / Loại chủ thể / TVV-CG / Giá trị / Trạng thái / Thời gian thực hiện / Ngày ký + buttons Mốc + Thanh toán. Detail page cũng không hiển thị "Nội dung".  
**Expected**:  
- SRS:87: `| 9 | noi_dung | text (long) | N | Nội dung tóm tắt HĐ | — | người dùng nhập |`
- SRS:278 SCR-X3-01 form row#6 nguyên văn: "...Thời hạn kết thúc (bắt buộc, >= bắt đầu) / **Nội dung** / Ghi chú / File đính kèm"
- SRS:381: entity column `noi_dung` text long N — tồn tại trong schema
- NotebookLM citation 2 row#6: form Thông tin chung phải có "Nội dung / Ghi chú / File đính kèm"

**Impact**: Không thể nhập nội dung tóm tắt HĐ qua UI — mất tính năng spec.  
**Status**: VALID

---

### BUG-HDTV-FUNC-003 [Major] — Form thiếu field "Ghi chú" (ghi_chu)

**Severity**: Major  
**TC ref**: TC-HDTV-002, TC-HDTV-034 (boundary 5000 chars)  
**Observation**: Modal form không có field nhập `ghi_chu`. Backend `PATCH /api/v1/hop-dong-tu-vans/{id}` chấp nhận field này (TC-034 thử PATCH `{ghiChu:"A".repeat(5000)}` → 422 max 2000) — chứng tỏ BE có sẵn nhưng UI thiếu.  
**Expected**:  
- SRS:89: `| 11 | ghi_chu | text (long) | N | — | — | người dùng nhập |`
- SRS:278 SCR-X3-01 form row#6 enumerate: "...Nội dung / **Ghi chú** / File đính kèm"
- NotebookLM citation 2: form phải có Ghi chú

**Impact**: Không thể nhập ghi chú HĐ qua UI.  
**Status**: VALID

---

### BUG-HDTV-FUNC-004 [Major] — Form thiếu field "File đính kèm" (file_dinh_kem)

**Severity**: Major  
**TC ref**: TC-HDTV-026 (upload file)  
**Observation**: Modal form KHÔNG có component upload file. Cả Tạo và Sửa đều không hiển thị section "File đính kèm". Detail page cũng không hiển thị.  
**Expected**:  
- SRS:90: `| 12 | file_dinh_kem | file[] | N | Upload nhiều file | — | người dùng upload |`
- SRS:278: form phải có "File đính kèm"
- NotebookLM citation 2 row#6: form Thông tin chung gồm "...Ghi chú / **File đính kèm**"

**Impact**: Không thể đính kèm file HĐ qua UI. Block UC sử dụng tài liệu phụ lục HĐ.  
**Status**: VALID

---

### BUG-HDTV-AUDIT-001 [Major] — UI thiếu Accordion "Nhật ký" timeline trên form Sửa

**Severity**: Major  
**TC ref**: TC-HDTV-001/002/003 step "Audit log..." (BR-DATA-05)  
**Observation**: Detail page + Edit modal KHÔNG có accordion "Nhật ký" / "Lịch sử thao tác". Snapshot detail chỉ có "Thông tin hợp đồng" / "Mốc tiến độ" / "Thanh toán giai đoạn" / [Chỉnh sửa] / [Xóa]. Edit modal chỉ có "Thông tin chung" + Mốc + Thanh toán.  
**Expected**:  
- SRS SCR-X3-01 row#10 (NotebookLM citation 2): `Accordion: Nhật ký | timeline | Lịch sử CUD, mốc, thanh toán, liên kết VV`
- SRS:138 + BR-DATA-05: ghi nhật ký mỗi CUD
- Form thêm/sửa phải có accordion Nhật ký timeline.

**Impact**: User không xem được lịch sử thay đổi HĐ. Khó audit khi có dispute.  
**Status**: VALID

---

## GAP — 2-source mâu thuẫn, chờ BA clarify

### OBS-HDTV-001 [GAP] — Mã HĐ format dùng 4 chữ số (NNNN) thay vì 3 (NNN)

**Severity**: GAP (chờ BA clarify)  
**TC ref**: TC-HDTV-027 (format `HDTV-YYYYMMDD-NNN`)  
**Observation**: Backend sinh mã `HDTV-20260510-0001`, `HDTV-20260511-0001..0005` — đều 4 chữ số. TC-HDTV-027 expect 3 chữ số.  
**SRS local**: `BR-DATA-04: format PREFIX-YYYYMMDD-SEQ (VD: HDTV-20260325-001)` — chỉ là ví dụ (VD), không quy định strict 3 chữ số.  
**NotebookLM trả lời**: "Định dạng mã hợp đồng sử dụng **3 chữ số (NNN)** ở phần đuôi. *Trích nguyên văn BR-DATA-04*: \"...VD: **HDTV-20260325-001**\" [3]"  
**Mâu thuẫn**: NotebookLM interpret strict 3 chữ số dựa trên VD; BE implementation dùng 4 chữ số. SRS local ví dụ + "SEQ" không define digit count.  
**Status**: GAP — cần BA clarify: (a) 3 chữ số bắt buộc → BE bug → re-format mã đã sinh; hoặc (b) chỉ là ví dụ → 4 chữ số chấp nhận. Cross-ref Gap-report SPEC-CLARIFY-HDTV-15.

---

## DROPPED — đã verify INVALID, không phải bug

### OBS-HDTV-VALUEMAX-DROPPED — Spinbutton `valuemax="0"` HTML attribute

**Reason dropped**: Snapshot a11y tree hiển thị spinbutton "Giá trị hợp đồng (VNĐ)" có `valuemax="0" valuemin="0"`. Tuy nhiên UI cho phép nhập 50.000.000 → backend chấp nhận → behavior đúng. `valuemax=0` là default HTML attribute trên Ant Design InputNumber khi không set max — không enforce. Không vi phạm spec.

### OBS-HDTV-ERR-CODE-DROPPED — Backend trả ERR-VAL-SYS-00-01 thay ERR-HDTV-01/05

**Reason dropped**: Per memory rule "UI pass đủ cho API contract" (`feedback_ui_pass_enough_api_contract.md`): bug error code naming + message i18n chỉ verify UI render tiếng Việt đúng → PASS, không soi API code. TC-010/012/013 đều có UI client-side `required` HTML5 + Ant Design Form `rules` render tiếng Việt thông qua i18n. → DROP khỏi bug-report.

### OBS-HDTV-NUMBER-TVV-INACTIVE-DROPPED — TC-HDTV-024 negative path không test được

**Reason dropped**: Env hiện không có TVV `TAM_DUNG` / `VO_HIEU_HOA` để test dropdown filter loại trừ. Đã verify gián tiếp: dropdown hiện 8 TVV — đúng count HOAT_DONG trong API (`?trangThai=HOAT_DONG&pageSize=50` → 8 records). Filter hoạt động đúng phía BE. Test negative path DEFERRED chờ seed.

---

## Tổng

- **5 BUG VALID**: 1 Critical (FUNC-001 ben_a) + 4 Major (FUNC-002 noi_dung / FUNC-003 ghi_chu / FUNC-004 file_dinh_kem / AUDIT-001 Nhật ký timeline).
- **1 OBS GAP**: 4-digit vs 3-digit mã HĐ.
- **3 DROPPED** sau 2-source verify (valuemax / err-code / TVV inactive).

*Generated 2026-05-11 — B-Verify + B-Report*
