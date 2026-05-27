# FR-14 Hợp đồng TV — Phase B Summary 2026-05-11

**Run date**: 2026-05-11  
**Module**: FR-14 / FR-X.3-01 + FR-X.3-02  
**Total TC scope**: 85 TC × 6 file (01 CRUD 26 / 02 Mốc 9 / 03 Thanh toán 11 / 04 Liên kết VV 11 / 05 Tìm kiếm 12 / 06 Permission 16)  
**Account chính**: cb_nv_tw_01  
**Method**: Chrome DevTools MCP — UI snapshot + API fetch qua `evaluate_script`  
**Verification (memory rule)**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (queried 2026-05-11, source `4145e0ed-...`) + SRS local `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md`

## Aggregate results

| File | TC | PASS | BUG | OBS GAP | BLOCKED | Conclusive % |
|------|---:|-----:|----:|--------:|--------:|--------:|
| 01 CRUD | 26 | 14 | 5 (5 form gaps + audit) | 1 (mã 4 digit) | 5 | 76.9% (20/26) |
| 02 Mốc tiến độ | 9 | 1 (UI surface) | 0 (block trước log) | 0 | 8 | 11.1% |
| 03 Thanh toán | 11 | 2 (UI surface + progress) | 0 | 0 | 9 | 18.2% |
| 04 Liên kết VV | 11 | 1 (count badge) | 1 Critical (BUG-LVV-001 accordion missing) | 0 | 10 | 18.2% |
| 05 Tìm kiếm | 12 | 6 | 1 Major (BUG-HDTK-001 TVV filter missing) | 0 | 5 | 58.3% |
| 06 Permission | 16 | 1 (CB_NV_TW happy) | 0 | 0 | 15 | 6.3% |
| **Tổng** | **85** | **25** | **7** | **1** | **52** | **38.8%** |

## BUG VALID 7 cái (đã 2-source verify NotebookLM + SRS local)

| ID | Severity | Subject | SRS ref | NotebookLM ref |
|----|----------|---------|---------|----------------|
| BUG-HDTV-FUNC-001 | Critical | Field "Bên A" không auto-fill từ đơn vị user (textbox user nhập tay) | SRS:81, SRS:278 row#6 | cited_table row#3 nguyên văn "auto đơn vị" |
| BUG-HDTV-FUNC-002 | Major | Form thiếu field "Nội dung" (`noi_dung`) | SRS:87, SRS:278 | cited_table row#9 |
| BUG-HDTV-FUNC-003 | Major | Form thiếu field "Ghi chú" (`ghi_chu`) | SRS:89, SRS:278 | cited_table row#11 |
| BUG-HDTV-FUNC-004 | Major | Form thiếu field "File đính kèm" (`file_dinh_kem`) | SRS:90, SRS:278 | cited_table row#12 |
| BUG-HDTV-AUDIT-001 | Major | Form Sửa thiếu Accordion "Nhật ký" timeline | SRS SCR-X3-01 row#10, BR-DATA-05 | citation 2 row#10 |
| BUG-LVV-001 | Critical | Form Sửa thiếu Accordion "Vụ việc liên kết" + nút [+ Liên kết VV] | SRS:88, SRS:280 row#7 | citation 2 row#7 |
| BUG-HDTK-001 | Major | Thanh lọc list page thiếu dropdown TVV searchable | SRS:74, SRS line 243-260 | citation 2 row#3 |

## OBS GAP 1 cái

| ID | Subject | Status |
|----|---------|--------|
| OBS-HDTV-001 | Mã HĐ format 4 chữ số (`HDTV-YYYYMMDD-NNNN`) thay vì 3 (`NNN`). BR-DATA-04 VD 3 chữ số, NotebookLM xác nhận 3 chữ số, BE implementation dùng 4 | GAP — chờ BA clarify (cần update SPEC-CLARIFY-HDTV-15) |

## DROPPED không log bug (đã 2-source verify INVALID)

| ID | Reason |
|----|--------|
| DROP-OBS-VALUEMAX-0 | HTML attribute default Ant Design InputNumber, không vi phạm spec |
| DROP-OBS-ERR-CODE-GENERIC | Per memory rule "UI pass đủ cho API contract": UI hiện i18n tiếng Việt là PASS, không soi raw API code |
| DROP-OBS-TVV-INACTIVE-FILTER | Verified gián tiếp — env không có TVV TAM_DUNG/VO_HIEU_HOA, không phải bug |
| DROP-OBS-EXTRA-FIELDS-FORM | Field "Số HĐ" / "Ngày ký" / "Loại chủ thể" — entity có sẵn (SRS:373-378), form mở rộng cover hợp lý |
| DROP-OBS-HDTK-EMPTY-MSG | Wording UI "Không có hợp đồng tư vấn nào phù hợp." vs TC text — nghĩa tương đương, per memory rule i18n |

## ENV BLOCKER (cross-cut, không thuộc FR-14)

**BUG-ENV-001 [Critical, cross-cut]** — Token revoke + rate-limit  
- Token revoke `ERR-AUTH-SYS-00-03` sau khi gọi nhiều API `fetch` qua DevTools console hoặc sau click `[+ Thêm mốc/thanh toán]` trên modal Edit.
- Rate-limit 429 trên `/api/v1/auth/login` + `/api/v1/auth/verify-otp` sau ~5 lần switch role/relogin trong 1h.
- **Impact**: block 52/85 TC (61%). Cần Dev/Ops review session token policy + rate-limit threshold cho test env.

## Status flip (sau Phase B 2026-05-11)

- W4.1 Phase B status: **⚠️ partial-blocked** (38.8% conclusive). Ship-blocker: BUG-HDTV-FUNC-001 + BUG-LVV-001 (2 Critical) + 5 Major.
- Plan: chờ Dev fix 7 bug + env stabilize → re-run scope 100% 85 TC.

## Re-test priority khi fix

1. BUG-HDTV-FUNC-001 ben_a auto → unblock TC-HDTV-001/023.
2. BUG-LVV-001 accordion VV → unblock 11 TC file 04.
3. BUG-HDTV-AUDIT-001 Nhật ký → unblock TC-LVV-021.
4. BUG-HDTV-FUNC-002/003/004 form fields → unblock TC-HDTV-026 + cải thiện coverage.
5. BUG-HDTK-001 TVV filter → unblock TC-HDTK-002/021.
6. BUG-ENV-001 env → unblock 52 TC.

## Reference files

- Reports: `output/execution-test/hop-dong-tv/report-{01..06}-TC-*/`
  - Mỗi folder gồm 4 sub: `Tcs-report/`, `bug-report/`, `seed-report/`, `Gap-report/`.

*Generated 2026-05-11 — Phase B execution complete (partial-blocked)*
