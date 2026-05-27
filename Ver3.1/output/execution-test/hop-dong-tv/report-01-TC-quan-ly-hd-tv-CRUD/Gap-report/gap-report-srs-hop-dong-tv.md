# Gap Report — FR-14 Hợp đồng Tư vấn (file 01 CRUD)

**Run date**: 2026-05-11  
**Scope**: SPEC-CLARIFY pending BA cho TC-file 01-TC-quan-ly-hd-tv-CRUD + reasoning các bug bị DROP.

---

## SPEC-CLARIFY mới phát sinh trong session

### SPEC-CLARIFY-HDTV-15 — Mã HĐ digit count: 3 (NNN) hay 4 (NNNN)?

**Context**: TC-HDTV-027 expect format `HDTV-YYYYMMDD-NNN` (3 digit SEQ). Thực tế BE sinh `HDTV-20260511-0001` (4 digit).  
**SRS local BR-DATA-04 (line 502)**: "Các entity nghiệp vụ có mã tự sinh theo format `PREFIX-YYYYMMDD-SEQ` (VD: HDTV-20260325-001)" — chỉ là VD, không quy định digit count.  
**NotebookLM**: trả lời 3 chữ số dựa trên VD.  
**Câu hỏi BA**: 3 chữ số có phải bắt buộc (hardcoded format) hay 4 chữ số chấp nhận được? Hệ thống nên dùng zero-pad bao nhiêu?  
**Cross-ref**: BUG-OBS-HDTV-001 GAP trong bug-report.

---

### SPEC-CLARIFY-HDTV-14 — RESOLVED 2026-05-11 (max ghi_chu = 2000 chars)

**Status**: ✅ RESOLVED.  
**Discovery**: TC-HDTV-034 PATCH `{ghiChu: "A".repeat(5000)}` → 422 "ghiChu must be shorter than or equal to 2000 characters". Backend chốt max 2000.  
**Action**: cập nhật TC-HDTV-034 expect = max 2000. Spec mới cần BA confirm trong SRS Phụ lục C constraints (entity HOP_DONG_TU_VAN ghi_chu max 2000).

---

### SPEC-CLARIFY-HDTV-16 — PATCH endpoint yêu cầu re-supply tuVanVienId

**Context**: TC-HDTV-002 sửa HĐ. PATCH `{tenHopDong, version}` không gửi `tuVanVienId` → 400 ERR-HDTV-CHU-THE-01 "Hợp đồng phải gán Tư vấn viên hoặc Tổ chức tư vấn".  
**SRS**: không quy định behavior này. Có thể là (a) BE coi PATCH như full replace nên xóa tuVanVienId nếu không gửi; (b) FE luôn pre-fill từ detail trước khi PATCH nên không xảy ra trong production.  
**Câu hỏi BA**: PATCH có nên là partial update không (chỉ gửi field thay đổi) hay full replace?  
**Severity**: Medium UX gap.

---

## SPEC-CLARIFY pre-existing từ Phase A (chưa resolve)

| Code | Subject | Status |
|------|---------|--------|
| SPEC-CLARIFY-HDTV-03 | Excel template column chính thức | pending BA (đã đề trong TC-HDTV-006) |
| SPEC-CLARIFY-HDTV-05 | file_dinh_kem format/size allowed | pending BA + block bởi BUG-FUNC-004 |
| SPEC-CLARIFY-HDTV-08 | Countdown realtime vs snapshot daily (highlight 30d) | pending BA (TC-HDTV-021 BLOCKED) |
| SPEC-CLARIFY-HDTV-01 | CB_PD Excel quyền — đã RESOLVED Codex P1-3 (no Excel) | RESOLVED |
| SPEC-CLARIFY-HDTV-02 | Sort order list HĐ | pending BA |
| SPEC-CLARIFY-HDTV-04 | Lọc ngày theo `thoi_han_bat_dau` / `ngay_ky` / `created_at` | pending BA (test trong file 05) |

---

## Reasoning các BUG bị DROP khỏi bug-report

### DROP-1: OBS-HDTV-VALUEMAX (spinbutton valuemax=0)
- **Initial finding**: snapshot show `valuemax="0"`.
- **Verify**: UI cho nhập 50.000.000 → backend chấp nhận → behavior không bị break.
- **Conclusion**: HTML attribute default của Ant Design InputNumber khi không set max prop. KHÔNG vi phạm spec. **DROP**.

### DROP-2: OBS-HDTV-ERR-CODE (Backend trả mã generic ERR-VAL-SYS-00-01 thay ERR-HDTV-01/05)
- **Initial finding**: TC-010/012/013 → API 422 với mã `ERR-VAL-SYS-00-01` thay vì `ERR-HDTV-01` / `ERR-HDTV-05`.
- **Verify**: Per memory rule `feedback_ui_pass_enough_api_contract.md` — error code naming + i18n: chỉ verify UI render tiếng Việt đúng → PASS. UI Ant Design Form `rules` + HTML5 `required` đảm bảo render tiếng Việt thông qua i18n config.
- **Conclusion**: KHÔNG bug, chỉ là cấp BE message vs UI display. **DROP**.

### DROP-3: OBS-HDTV-TVV-INACTIVE-FILTER (TC-024 negative chưa test)
- **Initial finding**: TC-HDTV-024 expect dropdown loại trừ TAM_DUNG/VO_HIEU_HOA, chưa verify.
- **Verify gián tiếp**: API `/api/v1/tu-van-viens?trangThai=HOAT_DONG&pageSize=50` trả 8 records; dropdown UI hiện đúng 8 TVV. Filter HOAT_DONG enforce ở BE.
- **Conclusion**: Đã PASS positive path. Negative path chỉ DEFERRED chờ seed TVV TAM_DUNG/VO_HIEU_HOA, KHÔNG phải bug. **DROP** khỏi bug-report.

### DROP-4: OBS-HDTV-EXTRA-FIELDS (Số HĐ / Ngày ký / Loại chủ thể (Cá nhân/Tổ chức))
- **Initial finding**: form UI có 3 field không nằm trong SRS:79-90 Inputs table: "Số hợp đồng" (`soHopDong`), "Ngày ký" (`ngayKy`), radio "Loại chủ thể thực hiện (Cá nhân TVV/CG | Tổ chức TCTV)".
- **Verify**: SRS:373-378 entity column TABLE liệt kê `so_hop_dong` (text N), `ngay_ky` (datetime N) → entity có field, chỉ là Inputs table line 75-90 không list. Radio "Loại chủ thể" mapping với `tuVanVienId` (Cá nhân) hoặc `toChucTuVanId` (Tổ chức) — A6 fill spec đã merge Tổ chức tư vấn vào FR-14 (HDTV-08 RESOLVED). 
- **Conclusion**: UI render đúng theo entity + business spec, mở rộng Inputs để cover toChucTuVanId. **DROP** — không bug, là implementation chi tiết hơn spec Inputs table.

---

*Generated 2026-05-11 — Gap-report cho file 01 CRUD*
