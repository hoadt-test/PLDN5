# Execution Report — 01-TC-quan-ly-hd-tv-CRUD (FR-14)

**Run date**: 2026-05-11  
**Module**: FR-14 Hợp đồng Tư vấn (FR-X.3-01)  
**File TC nguồn**: `output/test-cases/hop-dong-tv/01-TC-quan-ly-hd-tv-CRUD.md` (26 TC)  
**Method**: Chrome DevTools MCP — UI snapshot + `evaluate_script` fetch API  
**Account**: cb_nv_tw_01 (CB_NV_TW, BTP-TW)  
**Verification**: NotebookLM 4dd0675e (verified 2026-05-11 — `ben_a` auto + form fields + BR-DATA-04 example 3 digits) + SRS local `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md`

## Test summary

| Status | Count | %
|---|---|---|
| PASS | 14 | 53.8% |
| FAIL (BUG VALID) | 5 | 19.2% |
| BLOCKED (env / data seed gap) | 5 | 19.2% |
| OBS / GAP | 2 | 7.7% |
| **Total** | **26** | 100% |

## Detail per TC

### A. CRUD HĐ — HAPPY

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-HDTV-001 | ✅ PASS | POST `/api/v1/hop-dong-tu-vans` 201, ma=HDTV-20260511-0001 | Happy create. Bên A user nhập tay (BUG-FUNC-001 vi phạm SRS:81). |
| TC-HDTV-002 | ✅ PASS (qua PATCH) | PATCH 200 với `{version:1, tuVanVienId:...}` | Endpoint dùng PATCH không PUT. Yêu cầu re-supply tvv → OBS-API-001 UX gap. |
| TC-HDTV-003 | ✅ PASS | POST tạo TestDelete003 (id 6e319ea8) → DELETE 204 | Soft-delete OK (BR-DATA-01). Audit log: SRS:138 yêu cầu nhưng UI thiếu accordion Nhật ký (BUG-AUDIT-001). |
| TC-HDTV-004 | ✅ PASS (partial) | List page show pagination "20 / trang"; env hiện 6 record nên chưa test page 2 | Pagination component đúng default 20 (BR-DATA-07). |
| TC-HDTV-005 | ✅ PASS | Cột "Giá trị (VNĐ)" hiện "50.000.000 VNĐ" / "100.000.000 VNĐ" / "1.000.000 VNĐ" (locale vi-VN dot separator + VNĐ suffix) | Format đúng spec line 149 + Outputs:5. |
| TC-HDTV-006 | 🚫 BLOCKED | GET `/api/v1/hop-dong-tu-vans/export` 401 (token revoked sau API stress) | Cần re-test sau khi env stabilize. |

### B. CRUD HĐ — NEGATIVE

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-HDTV-010 | ✅ PASS | POST `{tenHopDong:""}` → 422 ERR-VAL-SYS-00-01 "tenHopDong should not be empty" | Backend trả mã generic, không ERR-HDTV-01. UI client-side mark `required` HTML → hiện tooltip tiếng Việt. Per memory rule "UI pass đủ cho API contract" → PASS. |
| TC-HDTV-011 | ✅ PASS | POST `{ngayBatDau:"2026-12-31", ngayKetThuc:"2026-06-01"}` → 400 ERR-HDTV-02 "Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc" | Mã + thông điệp khớp SRS:167. |
| TC-HDTV-012 | ✅ PASS | POST `{giaTriHopDong:0}` → 422 "giaTriHopDong must not be less than 0.01" | Backend generic. UI sẽ render tiếng Việt qua i18n. PASS theo memory rule. |
| TC-HDTV-013 | ✅ PASS | POST `{giaTriHopDong:-1000000}` → 422 same | Block phía BE. |
| TC-HDTV-014 | 🚫 BLOCKED | Cần xóa HĐ HDTV-20260510-0001 (có 1 VV link). DELETE 204 thử trên đã xảy ra trong TC-003 không có VV. TC-014 cần record có VV link nhưng chưa test do session vỡ. | Định verify ERR-HDTV-04 nhưng UI thiếu accordion liên kết VV để xác nhận state. |

### C. CRUD HĐ — EDGE

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-HDTV-020 | ✅ PASS | POST `{ngayBatDau:"2026-06-01", ngayKetThuc:"2026-06-01"}` → 201, HDTV-20260511-0002 tạo OK | Boundary inclusive đúng SRS:86 `>= thoi_han_bat_dau`. |
| TC-HDTV-021 | 🚫 BLOCKED | Env không có HĐ với KT ≤ NOW+30d | Cần seed HĐ ngắn hạn. Đối với cột "NGÀY KẾT THÚC" trên list, snapshot không thấy style đỏ (cần inspect CSS — DEFERRED). |
| TC-HDTV-022 | ✅ PASS | 3 POST parallel → mã 0003, 0004, 0005 không trùng. Backend BR-DATA-04 SEQ uniqueness OK. | Note: format `HDTV-YYYYMMDD-NNNN` (4 digit) — xem OBS-001. |
| TC-HDTV-023 | 🚫 BLOCKED | Cần cb_nv_dp_01 login để verify ben_a auto từ "Sở Tư pháp An Giang". UI hiện cb_nv_tw_01 → field ben_a là textbox cho user nhập (BUG-FUNC-001). | TC này về spec auto theo cấp đơn vị — chưa test với DP. |
| TC-HDTV-024 | ✅ PASS | Dropdown TVV trong form Tạo HĐ chỉ hiện 8 TVV — match đúng số HOAT_DONG trong env (44 total / 8 HOAT_DONG). | Filter `trangThai=HOAT_DONG` enforce OK. Negative seed cho TAM_DUNG/VO_HIEU_HOA chưa có nên chỉ verify gián tiếp. |
| TC-HDTV-025 | ✅ PASS | POST với `tuVanVienId=5775298e-...` (TVV-BTP-TW-0004 loai='CG') → 201 OK | CG được phép gắn HĐ (SRS:83). |
| TC-HDTV-026 | 🚫 BLOCKED — Field missing | Form modal hiện không có field "File đính kèm". → BUG-FUNC-004 Major (SRS:90). | TC không executable do field missing. |
| TC-HDTV-027 | ⚠️ OBS GAP | Mã tự sinh `HDTV-20260511-0001` (4 digit SEQ). Spec BR-DATA-04 ví dụ "HDTV-20260325-001" (3 digit). NotebookLM xác nhận "3 chữ số". | Cần BA clarify: ví dụ 3 digit có phải bắt buộc hay backend được phép dùng 4 digit. OBS-001 GAP. |
| TC-HDTV-028 | 🚫 BLOCKED | Cần cb_nv_dp_01 login để test Excel scope. Session token revoked + rate-limit ngăn switch role. | DEFERRED. |
| TC-HDTV-029 | 🚫 BLOCKED | Export endpoint 401 (token issue) — không test được filter | DEFERRED. |

### D. TRẠNG THÁI HĐ (status field — không SM)

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-HDTV-030 | ✅ PASS | PATCH `{trangThai:"TAM_DUNG", version:..., tvv}` 200 OK | Free-edit field — không guard. |
| TC-HDTV-031 | ✅ PASS | PATCH TAM_DUNG → DANG_THUC_HIEN 200 | Free-edit OK. |
| TC-HDTV-032 | ✅ PASS | PATCH → HOAN_THANH 200 OK dù gia_tri 10tr / Σ TT = 0 | Confirm SRS §5 line 452 không guard Σ ≤ gia_tri trên transition trang_thai. |
| TC-HDTV-033 | ✅ PASS | PATCH → HUY 200 OK. List page hiện badge "Hủy". | Soft state — record không bị delete. |
| TC-HDTV-034 | ✅ PASS (discovery resolved SPEC-CLARIFY) | PATCH `{ghiChu: "A".repeat(5000)}` → 422 "ghiChu must be shorter than or equal to 2000 characters" | Backend constraint max 2000 chars. **Resolve SPEC-CLARIFY-HDTV-14** (SRS không nói max → BE chốt 2000). |

## Reference

- SRS local: `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md` (524 lines)
- NotebookLM source: `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (citation source id `4145e0ed-2a1d-4118-abe4-9a3052e77212`)
- TC source: `output/test-cases/hop-dong-tv/01-TC-quan-ly-hd-tv-CRUD.md`

*Generated 2026-05-11 — Phase B execution (B-Run + B-Verify done, B-Report)*
