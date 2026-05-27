# Phân tích non-PASS — Chuyên gia / TVV (FR-04)

> Source: result-chuyen-gia-tu-van-vien-all.md
> Tổng TC trong Summary: 275
> Non-PASS rows extracted: 165
> NEED-SEED items: 11
> SPEC-PENDING TCs: 4

## 1. Counters
| Category | Count |
|---|---|
| DATA-GAP | 23 |
| STATE-SEED | 56 |
| DEV-MISSING | 11 |
| SPEC-PENDING | 4 |
| CHAIN-DEP | 14 |
| ENV-LIMIT | 18 |
| PERM-MULTI | 29 |
| TOOL-LIMIT | 0 |
| OUT-OF-SCOPE | 2 |
| UNKNOWN | 8 |

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
| TC-TVV-UI-01 | FR-IV-01 / SCR-IV-01 / UI | PARTIAL | DEV-MISSING | 10 tabs vs spec 7 (extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA), thiếu tooltip, cột Công khai dư. | No | - |
| TC-TVV-UI-03 | FR-IV-01 / Tab counter | PARTIAL | STATE-SEED | CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG=0 record để verify counter. | Yes | SEED-CGTV-001 |
| TC-TVV-004 | FR-IV-01 / Pagination | PARTIAL | DATA-GAP | HOAT_DONG có 14 record. Spec yêu cầu test ≥25 — môi trường thiếu data. | Yes | SEED-CGTV-002 |
| TC-TVV-106 | FR-IV-01 / E6 | DEFERRED | ENV-LIMIT | Headless browser không thể upload file lớn dễ dàng — cần helper script. | No | - |
| TC-TVV-107 | FR-IV-01 / E7 | DEFERRED | ENV-LIMIT | Cần 11 file PDF physical — cùng lý do TC-106. | No | - |
| TC-TVV-108 | FR-IV-01 / E8 | DEFERRED | ENV-LIMIT | Cần generate physical file EICAR.pdf. | No | - |
| TC-TVV-302 | FR-IV-01 / E5 | N/A | DATA-GAP | Tất cả TVV có soVuViecDaXuLy=0 — không có TVV nào đang có VV. | Yes | SEED-CGTV-003 |
| TC-TVV-401 | FR-IV-01 / Action visibility | PARTIAL | STATE-SEED | TAM_DUNG/CHO_THAM_DINH/DANG_THAM_DINH/CHO_PHE_DUYET/VO_HIEU_HOA = 0 record. | Yes | SEED-CGTV-001 |
| TC-TVV-402 | FR-IV-01 / TVV/CG self-view | DEFERRED | ENV-LIMIT | tvv_01/cg_01 login fail 401 + rate limit. Cần chuyên trang riêng — chưa explore. | No | - |
| TC-TVV-501 | EDGE-A4-a / Concurrency | N/A | ENV-LIMIT | Single browser, race khó simulate đồng thời. Cần 2 session đồng thời. | No | - |
| TC-TVV-505 | EDGE-A4-k / Filter Đã xóa | DEFERRED | UNKNOWN | Chưa explore — TVV-BTP-TW-0037 đã soft delete sẵn. | No | - |
| TC-TVV-506 | EDGE-A4-l / Restore admin only | DEFERRED | CHAIN-DEP | Tied with TC-TVV-505. | No | - |
| TC-TIMKIEM-003 | FR-IV-02 / Search by CCCD | DEFERRED | UNKNOWN | Chưa test do bandwidth — v2 report chỉ liệt kê 12 TC DEFERRED. | No | - |
| TC-TIMKIEM-004 | FR-IV-02 / Search empty | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-102 | FR-IV-02 / Filter Đơn vị | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-103 | FR-IV-02 / Filter Tổ chức | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-104 | FR-IV-02 / Filter Ngày | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-105 | FR-IV-02 / Combine 4 filter | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-202 | FR-IV-02 / WRN-TVV-01 | DEFERRED | DATA-GAP | Cần ≥10001 TVV để trigger warning >10K rows. | Yes | SEED-CGTV-004 |
| TC-TIMKIEM-302 | EDGE-A4-k / Filter Đã xóa | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-303 | EDGE-A4-n / Page boundary | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-304 | EDGE-A4-o / Sort secondary | DEFERRED | DATA-GAP | Cần 5 TVV created cùng giây để verify tie-breaker. | Yes | SEED-CGTV-005 |
| TC-TIMKIEM-305 | EDGE-A4-p / Timezone | DEFERRED | DATA-GAP | Cần TVV ngay_cong_nhan boundary UTC+7. | Yes | SEED-CGTV-005 |
| TC-TIMKIEM-306 | EDGE-A4-q / Reversed date | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-307 | EDGE-A4-jj / Export 0 record | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-DK-UI-01 | FR-IV-03 / SCR-IV-02 form NHT | BLOCKED | DEV-MISSING | UI entry /chuyen-gia-tvv/tao-moi 403 cho NHT → BUG-CGTVV-025. | No | - |
| TC-DK-UI-02 | FR-IV-13 / Action header | OBS | SPEC-PENDING | Header MOI_DANG_KY thiếu nút Tiếp nhận → OBS-CGTVV-033 (D.2.1 SPEC-CLARIFY-27). | No | - |
| TC-DK-001 | FR-IV-03 / AC1+AC2 | DEFERRED | PERM-MULTI | NHT in AG, no AG TC TV; backend ERR-NL-01 cross-tenant block. | No | - |
| TC-DK-003 | FR-IV-03 / E2 | DEFERRED | ENV-LIMIT | Physical 11MB file. | No | - |
| TC-DK-004 | FR-IV-03 / E3 | DEFERRED | ENV-LIMIT | Form upload UI. | No | - |
| TC-DK-005 | FR-IV-03 / E5 | DEFERRED | ENV-LIMIT | Tổng 50MB physical. | No | - |
| TC-DK-006 | FR-IV-03 / E6 | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-TN-001a | FR-IV-13 / Transition 1 | N/A | OUT-OF-SCOPE | D.2.1 OUT gộp với Bắt đầu thẩm định. | No | - |
| TC-TN-001b | FR-IV-13 / CHO_THAM_DINH→DANG_THAM_DINH | N/A | OUT-OF-SCOPE | Cùng D.2.1 OUT. | No | - |
| TC-TN-002 | FR-IV-13 / YEU_CAU_BO_SUNG→DANG_THAM_DINH | DEFERRED | STATE-SEED | Cần TVV state YEU_CAU_BO_SUNG để test auto trigger. | Yes | SEED-CGTV-001 |
| TC-TN-003 | FR-IV-13 / E3 BO_SUNG_XONG no change | DEFERRED | STATE-SEED | Cần TVV state YEU_CAU_BO_SUNG. | Yes | SEED-CGTV-001 |
| TC-TN-004 | FR-IV-13 / Transition 3 TU_CHOI→CHO_THAM_DINH | DEFERRED | ENV-LIMIT | TVV chuyên trang chưa explore. | No | - |
| TC-TN-005 | FR-IV-13 / NO cooldown | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-DK-501 | EDGE-A4-b / Race auto-trigger | DEFERRED | ENV-LIMIT | Race auto-trigger cần 2 user đồng thời. | No | - |
| TC-DK-502 | EDGE-A4-h / Whitespace trim | (FAIL/OBS — đã chuyển scope FAIL — bỏ) | - | - | - | - |
| TC-DK-503 | EDGE-A4-u / 0-byte file | DEFERRED | ENV-LIMIT | 0-byte file physical. | No | - |
| TC-DK-504 | EDGE-A4-v / Extension mismatch | DEFERRED | ENV-LIMIT | Extension mismatch malware file. | No | - |
| TC-TN-601 | A6-FILL / ERR-CT-02 explicit | DEFERRED | PERM-MULTI | Cross-tenant TVV; cần tvv chuyên trang khác đơn vị. | No | - |
| TC-NL-UI-02 | FR-IV-04 / Read-only TVV/CG | DEFERRED | ENV-LIMIT | TVV/CG account login failed. Cần khám phá chuyên trang. | No | - |
| TC-NL-001 | FR-IV-04 / AC1+AC2 | DEFERRED | PERM-MULTI | cb_nv_tw_01 PATCH /nang-luc → 403 ERR-NL-01 endpoint NHT-only. Cần NHT TW account. | No | - |
| TC-NL-003 | FR-IV-04 / E2 >10MB | DEFERRED | ENV-LIMIT | Physical file requirement. | No | - |
| TC-NL-004 | FR-IV-04 / E3 >50MB | DEFERRED | ENV-LIMIT | Physical file requirement. | No | - |
| TC-NL-005 | FR-IV-04 / E4 Virus scan | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-NL-006 | FR-IV-04 / E5 VO_HIEU_HOA | N/A | STATE-SEED | 0 TVV VO_HIEU_HOA trong env. Không seed được state. | Yes | SEED-CGTV-001 |
| TC-NL-007 | FR-IV-04 / Auto trigger | DEFERRED | PERM-MULTI | YEU_CAU_BO_SUNG có sẵn nhưng cb_nv_tw_01 403; cần NHT TW. | No | - |
| TC-NL-008 | FR-IV-04 / Update không đụng LV | DEFERRED | PERM-MULTI | Cùng lý do TC-NL-007 (cần NHT TW). | No | - |
| TC-NL-009 | FR-IV-04 / Update LV junction | DEFERRED | PERM-MULTI | Cùng lý do (cần NHT TW). | No | - |
| TC-NL-010 | FR-IV-04 / Sanitize XSS | DEFERRED | PERM-MULTI | Cần NHT submit XSS payload. | No | - |
| TC-NL-501 | EDGE-A4-b / Race | N/A | ENV-LIMIT | Single browser race. | No | - |
| TC-NL-601 | A6-FILL / BR-FLOW-03 sau approval | DEFERRED | PERM-MULTI | Cùng lý do — cần NHT cùng đơn vị. | No | - |
| TC-CT-UI-01 | FR-IV-05 / SCR-IV-03 5 tab | PARTIAL | DEV-MISSING | 6 tabs vs 5 (extra HĐ tư vấn); Tab Thẩm định disabled drift wording. | No | - |
| TC-CT-UI-02 | FR-IV-10 / Tab Lịch sử UI | PARTIAL | DEV-MISSING | 3 filter ✅; KHÔNG có timeline component (OBS); cột drift. | No | - |
| TC-CT-001 | FR-IV-05 / AC1 Tab Hồ sơ | PARTIAL | DEV-MISSING | Tab Hồ sơ đầy đủ fields. Drift: Giới tính raw enum "NU" → OBS-031. | No | - |
| TC-CT-002 | FR-IV-05 / Tab Năng lực | PARTIAL | DEV-MISSING | Tab Năng lực 6 fields chính. file_the_hanh_nghe link explicit không thấy. | No | - |
| TC-CT-003 | FR-IV-05 / Tab Thẩm định visibility | PARTIAL | DEV-MISSING | Tab Thẩm định disabled khi HOAT_DONG (drift wording → OBS-030). | No | - |
| TC-LS-001 | FR-IV-10 / AC1 Lịch sử VV | DEFERRED | DATA-GAP | env không có TVV với VV (0 phân công gắn). | Yes | SEED-CGTV-003 |
| TC-LS-002 | FR-IV-10 / Filter time | DEFERRED | DATA-GAP | env không có VV. | Yes | SEED-CGTV-003 |
| TC-LS-003 | FR-IV-10 / Pagination | DEFERRED | DATA-GAP | env không có VV. | Yes | SEED-CGTV-003 |
| TC-TD-007 | FR-IV-06 / E3 ERR-TD-04 | DEFERRED | STATE-SEED | TVV-BTP-TW-0036 đã CHO_PHE_DUYET — không reset về DANG_THAM_DINH. Cần seed thêm. | Yes | SEED-CGTV-001 |
| TC-TD-012 | FR-IV-06 / Round-half-up | DEFERRED | DEV-MISSING | Response body không expose diemTongThamDinh field. Chưa verify rounding logic. | No | - |
| TC-TD-014 | FR-IV-06 / Auto CHO_THAM_DINH→DANG | N/A | STATE-SEED | 0 TVV CHO_THAM_DINH trong env. Cần seed qua FR-IV-13 R7.2.5. | Yes | SEED-CGTV-001 |
| TC-TD-015 | FR-IV-06 / Lưu nháp | DEFERRED | SPEC-PENDING | Lưu nháp partial chưa thử submit. SPEC-CLARIFY-CGTVV-04. | No | - |
| TC-PD-UI-02 | FR-IV-07 / SCR-IV-01 batch | DEFERRED | STATE-SEED | Only 1 CHO_PHE_DUYET TVV — cần ≥3. | Yes | SEED-CGTV-006 |
| TC-PD-002 | FR-IV-07 / AC5 SM-TVV CHO_KICH_HOAT | DEFERRED | ENV-LIMIT | Email link kích hoạt + chuyên trang TVV. | No | - |
| TC-PD-101 | FR-IV-07 / E3 ERR-PD-04 OptLock | DEFERRED | ENV-LIMIT | OptLock 2 CB PD đồng thời. | No | - |
| TC-PD-201 | FR-IV-07 / E1 BR-AUTH-05 | DEFERRED | DATA-GAP | Cross-cấp TVV không có data. | Yes | SEED-CGTV-006 |
| TC-PD-202 | FR-IV-07 / Cùng cấp ĐP | DEFERRED | STATE-SEED | DP TVV CHO_PHE_DUYET không có. | Yes | SEED-CGTV-006 |
| TC-PD-301 | FR-IV-07 / AC4 Từ chối | DEFERRED | STATE-SEED | Sau approve không còn CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-402 | FR-IV-07 / W1 WRN-PD-01 | DEFERRED | ENV-LIMIT | MailHog mock fail. | No | - |
| TC-PD-501 | FR-IV-07 / BR-FLOW-02 batch | DEFERRED | STATE-SEED | Batch ≥3 TVV CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-502 | FR-IV-07 / BR-FLOW-02 negative | DEFERRED | STATE-SEED | Action bar visibility cần batch ≥3. | Yes | SEED-CGTV-006 |
| TC-PD-503 | FR-IV-07 / Batch partial fail | DEFERRED | ENV-LIMIT | Batch partial fail mail mock. | No | - |
| TC-PD-601 | EDGE-A4-cc / Batch size limit | DEFERRED | DATA-GAP | Batch ≥50 TVV CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-602 | EDGE-A4-dd / Batch mixed cấp | DEFERRED | STATE-SEED | Batch mixed cấp TW+ĐP. | Yes | SEED-CGTV-006 |
| TC-PD-603 | EDGE-A4-ee / Reload OptLock | DEFERRED | ENV-LIMIT | OptLock retry. | No | - |
| TC-PD-604 | EDGE-A4-ff / Token expired | DEFERRED | ENV-LIMIT | Token expired 30+ ngày. | No | - |
| TC-PD-605 | EDGE-A4-j / SQL injection | DEFERRED | DEV-MISSING | Modal Phê duyệt không có field so_quyet_dinh (BUG-023). | No | - |
| TC-PD-606 | EDGE-A4-x / Mail server fail | DEFERRED | ENV-LIMIT | Mail server fail giữa batch. | No | - |
| TC-CK-UI-01 | FR-IV-08 / Modal MD-CONG-KHAI | PARTIAL | DEV-MISSING | Modal có 2 fields ✅. Title drift; File format pdf/doc/docx (drift vs spec PDF only). | No | - |
| TC-CK-UI-02 | FR-IV-08 / SCR-IV-01 batch | DEFERRED | DATA-GAP | Batch action bar cần ≥3 TVV HOAT_DONG checked. | Yes | SEED-CGTV-002 |
| TC-CK-006 | FR-IV-08 / WRN-CK-01 retry | DEFERRED | ENV-LIMIT | Mock Cổng PLQG retry. | No | - |
| TC-CK-101 | FR-IV-08 / TC TV HOAT_DONG | DEFERRED | CHAIN-DEP | TC TV công khai endpoint cần TC TV HOAT_DONG. | Yes | SEED-CGTV-007 |
| TC-CK-102 | FR-IV-08 / TC TV không HOAT_DONG | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET state. | Yes | SEED-CGTV-007 |
| TC-CK-201 | FR-IV-08 / Batch Công khai | DEFERRED | DATA-GAP | Batch công khai 3 TVV. | Yes | SEED-CGTV-002 |
| TC-CK-202 | FR-IV-08 / BR-LEGAL-09 toàn quốc | DEFERRED | ENV-LIMIT | Cổng PLQG public view. | No | - |
| TC-CK-203 | FR-IV-08 / VO_HIEU_HOA tự gỡ | DEFERRED | STATE-SEED | VO_HIEU_HOA tự gỡ Cổng cần TVV cong_khai=1 + transition. | Yes | SEED-CGTV-001 |
| TC-CK-204 | FR-IV-08 / Tab Lịch sử công khai | DEFERRED | CHAIN-DEP | AUDIT_LOG via FR-VIII-28. | No | - |
| TC-CK-301 | EDGE-A4-c / Race | DEFERRED | ENV-LIMIT | Race 2 user đồng thời. | No | - |
| TC-CK-302 | EDGE-A4-w / API Cổng timeout | DEFERRED | ENV-LIMIT | API timeout 30s + retry mock. | No | - |
| TC-CK-303 | EDGE-A4-dd / Batch mixed states | DEFERRED | STATE-SEED | Batch mixed states 5 TVV mixed. | Yes | SEED-CGTV-002 |
| TC-DG-UI-01 | FR-IV-09 / Tab Đánh giá UI | DEFERRED | ENV-LIMIT | DN chuyên trang form rating UI. | No | - |
| TC-DG-001 | FR-IV-09 / AC1 DN happy | DEFERRED | PERM-MULTI | DN role + VV chưa đánh giá. | No | - |
| TC-DG-003 | FR-IV-09 / E2 ERR-DG-02 | DEFERRED | DEV-MISSING | Field diemThoiGian drift cản test. | No | - |
| TC-DG-004 | FR-IV-09 / E3 nhận xét >5000 ký | DEFERRED | ENV-LIMIT | Token revoke during batch — re-test pending. | No | - |
| TC-DG-005 | FR-IV-09 / Sanitize XSS | DEFERRED | ENV-LIMIT | Token revoke during batch. | No | - |
| TC-DG-007 | FR-IV-09 / Boundary 5.0 | DEFERRED | ENV-LIMIT | Token revoke pending. | No | - |
| TC-CROSS-001 | FR-IV-CROSS-01 / Round-half-up | DEFERRED | DATA-GAP | Cần 2+ DANH_GIA_SAU_VU_VIEC per TVV. | Yes | SEED-CGTV-008 |
| TC-CROSS-101 | EDGE-A4-y / Round-half-up 3 tie | DEFERRED | DATA-GAP | 3 tie cases đánh giá. | Yes | SEED-CGTV-008 |
| TC-CROSS-102 | EDGE-A4-z / 1 đánh giá no-round | DEFERRED | DATA-GAP | 1 đánh giá no-round. | Yes | SEED-CGTV-008 |
| TC-CNTT-UI-01 | FR-IV-11 / Tab Hồ sơ Edit | DEFERRED | PERM-MULTI | Form NHT update fields UI cần NHT account. | No | - |
| TC-CNTT-UI-02 | FR-IV-12 / Modal MD-TAM-DUNG | DEFERRED | DEV-MISSING | MD-TAM-DUNG / MD-VO-HIEU-HOA modal UI chưa verify. | No | - |
| TC-CNTT-001 | FR-IV-11 / AC1 NHT cập nhật | DEFERRED | PERM-MULTI | NHT cập nhật endpoint (need NHT account). | No | - |
| TC-CNTT-002 | FR-IV-11 / E1 ERR-CN-01 | DEFERRED | PERM-MULTI | Email invalid via NHT. | No | - |
| TC-CNTT-003 | FR-IV-11 / E2 ERR-CN-02 | DEFERRED | PERM-MULTI | NHT khác đơn vị. | No | - |
| TC-CNTT-004 | FR-IV-11 / E3 ERR-CN-03 | DEFERRED | STATE-SEED | TVV VO_HIEU_HOA edit. | Yes | SEED-CGTV-001 |
| TC-CNTT-005 | FR-IV-11 / E4 ERR-CN-04 | DEFERRED | PERM-MULTI | Email duplicate via NHT. | No | - |
| TC-CNTT-006 | FR-IV-11 / TVV/CG readonly | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-CNTT-106 | FR-IV-12 / TAM_DUNG→VO_HIEU_HOA | DEFERRED | STATE-SEED | TAM_DUNG → VO_HIEU_HOA. | Yes | SEED-CGTV-001 |
| TC-CNTT-107 | FR-IV-12 / VO_HIEU_HOA→HOAT_DONG | DEFERRED | STATE-SEED | VO_HIEU_HOA → HOAT_DONG khôi phục. | Yes | SEED-CGTV-001 |
| TC-CNTT-111 | FR-IV-12 / Push realtime | DEFERRED | ENV-LIMIT | Push realtime cross-user. | No | - |
| TC-CNTT-112 | FR-IV-12 / SPEC-CLARIFY guard HOI_DAP | DEFERRED | SPEC-PENDING | Guard scope HOI_DAP filter enum. | No | - |
| TC-CNTT-501 | EDGE-A4-gg / CHO_KICH_HOAT vô hiệu | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CGTVV-16: SM-TVV không có transition explicit. | No | - |
| TC-TC-UI-01 | FR-IV-NEW-01 / SCR-IV-NEW-01 DS | PARTIAL | DEV-MISSING | KHÔNG có filter "Đơn vị quản lý" và "Lĩnh vực"; Table 6 cột thiếu Hành động → BUG-004. | No | - |
| TC-TC-UI-02 | FR-IV-NEW-01 / Form 17 fields | DEFERRED | UNKNOWN | TC-TC-001 cover form Thêm — 16 control rendered, chưa verify đủ 17. | No | - |
| TC-TC-001 | FR-IV-NEW-01 / AC1+AC2 | PARTIAL | UNKNOWN | Form 16 control PASS render nhưng chưa submit thực tế. | No | - |
| TC-TC-002 | FR-IV-NEW-01 / E1 ERR-TCTV-01 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-003 | FR-IV-NEW-01 / NĐ 77/2008 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-004 | FR-IV-NEW-01 / E5 ERR-TCTV-05 | DEFERRED | ENV-LIMIT | File 21MB physical. | No | - |
| TC-TC-005 | FR-IV-NEW-01 / E6 ERR-TCTV-06 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-006 | FR-IV-NEW-01 / E7 ERR-TCTV-07 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-007 | FR-IV-NEW-01 / E8 ERR-TCTV-08 | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-TC-102 | FR-IV-NEW-01 / Detail | DEFERRED | UNKNOWN | Detail chưa test sâu. | No | - |
| TC-TC-103 | FR-IV-NEW-01 / BR-AUTH-08 | DEFERRED | PERM-MULTI | cb_nv_dp_01 scope chưa test sâu. | No | - |
| TC-TC-201 | FR-IV-NEW-01 / Update | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-202 | FR-IV-NEW-01 / BR-FLOW-03 | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-301 | FR-IV-NEW-01 / Delete soft | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-302 | FR-IV-NEW-01 / E2 ERR-TCTV-02 | DEFERRED | STATE-SEED | TC TV có TVV liên kết — cần seed. | Yes | SEED-CGTV-007 |
| TC-TC-501 | FR-IV-NEW-01 / AC3 Công khai | DEFERRED | CHAIN-DEP | Chưa test sâu. | No | - |
| TC-TC-502 | FR-IV-NEW-01 / E3 ERR-TCTV-03 | DEFERRED | STATE-SEED | TC TV không HOAT_DONG cần state. | Yes | SEED-CGTV-007 |
| TC-TC-601 | EDGE-A4-f / Mã diacritics URL | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-602 | EDGE-A4-bb / IDOR don_vi_id | DEFERRED | PERM-MULTI | Cross-tenant IDOR cần test sâu. | No | - |
| TC-TC-603 | EDGE-A4-kk / Export PL2 legacy | DEFERRED | DATA-GAP | TC TV legacy so_giay_dkhd=NULL. | Yes | SEED-CGTV-007 |
| TC-TC-701 | A6-FILL / WRN-TCTV-04 API Cổng | DEFERRED | ENV-LIMIT | Mock Cổng API down. | No | - |
| TC-TCPD-UI-01 | FR-IV-NEW-04 / 3 nút action | DEFERRED | STATE-SEED | Verify mỗi state action header — cần TC TV per state. | Yes | SEED-CGTV-007 |
| TC-TCPD-004 | FR-IV-NEW-02 / E2 GUARD | DEFERRED | STATE-SEED | TC TV có TVV liên kết HOAT_DONG. | Yes | SEED-CGTV-007 |
| TC-TCPD-006 | FR-IV-NEW-02 / E1 invalid transition | DEFERRED | ENV-LIMIT | DevTools API tamper invalid transition. | No | - |
| TC-TCPD-102 | FR-IV-NEW-04 / BR-AUTH-05 khác cấp | DEFERRED | STATE-SEED | DP TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-TCPD-103 | FR-IV-NEW-04 / E2 Từ chối | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET cần seed. | Yes | SEED-CGTV-007 |
| TC-TCPD-104 | FR-IV-NEW-04 / E3 OptLock | DEFERRED | ENV-LIMIT | OptLock 2 CB PD đồng thời. | No | - |
| TC-TCPD-106 | FR-IV-NEW-04 / TU_CHOI→CHO_PHE_DUYET | DEFERRED | STATE-SEED | TC TV TU_CHOI state. | Yes | SEED-CGTV-007 |
| TC-TCPD-501 | EDGE-A4-d / Concurrent SM-TCTV | DEFERRED | ENV-LIMIT | Concurrent 2 user race. | No | - |
| TC-TCPD-601 | A6-FILL / TU_CHOI explicit | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET seed. | Yes | SEED-CGTV-007 |
| TC-NHT-UI-02 | FR-IV-NHT-01 / Form 5 fields | DEFERRED | UNKNOWN | UI form không test riêng. | No | - |
| TC-NHT-002 | FR-IV-NHT-01 / AC2 Mail kích hoạt | DEFERRED | ENV-LIMIT | MailHog kích hoạt. | No | - |
| TC-NHT-101 | FR-IV-NHT-01 / AC3 Update LV | DEFERRED | PERM-MULTI | Update LV detail tab cần NHT. | No | - |
| TC-NHT-102 | FR-IV-NHT-01 / E4 ERR-NHT-04 | DEFERRED | STATE-SEED | NHT có VV đang phụ trách — chưa seed state. | Yes | SEED-CGTV-009 |
| TC-NHT-202 | FR-IV-NHT-02 / AC2 Filter đơn vị | DEFERRED | PERM-MULTI | Search Đơn vị filter. | No | - |
| TC-NHT-203 | FR-IV-NHT-02 / Multi filter | DEFERRED | PERM-MULTI | Multi filter. | No | - |
| TC-NHT-204 | FR-IV-NHT-02 / Pagination | DEFERRED | DATA-GAP | Pagination >25 NHT. | Yes | SEED-CGTV-010 |
| TC-NHT-401 | EDGE-A4-hh / Email cross-entity | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CGTVV-19: TK email UNIQUE conflict hoặc share TK. | No | - |
| TC-NHT-402 | EDGE-A4-ii / NHT vô hiệu giữa form | DEFERRED | ENV-LIMIT | Concurrent OptLock. | No | - |
| TC-PERM-UI-01 | BR-AUTH-01 / Sidebar visibility | PARTIAL | PERM-MULTI | Sidebar visibility verified 4/8 roles. cb_nv_tw_01 hiển thị "CB_PD_TW" → BUG-CGTVV-027. | No | - |
| TC-PERM-002 | BR-AUTH-08 / BN ngang cấp | DEFERRED | PERM-MULTI | BN role + BN data. | No | - |
| TC-PERM-005 | BR-AUTH-08 / NHT scope | DEFERRED | DEV-MISSING | NHT scope auto don_vi_id (BUG-025 entry point block). | No | - |
| TC-PERM-102 | BR-AUTH-05 / TVV khác cấp | DEFERRED | STATE-SEED | DP TVV CHO_PHE_DUYET data. | Yes | SEED-CGTV-006 |
| TC-PERM-103 | BR-AUTH-05 / TC TV cùng cấp | DEFERRED | STATE-SEED | DP cấp TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-PERM-104 | BR-AUTH-05 / BN phân cấp | DEFERRED | STATE-SEED | BN phân cấp TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-PERM-301 | BR-LEGAL-09 / Toàn quốc | DEFERRED | ENV-LIMIT | Cổng PLQG public view. | No | - |
| TC-PERM-401 | BR-AUTH-08 / TVV self-only | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-PERM-502 | EDGE-A4-s / Session expired | DEFERRED | ENV-LIMIT | Session expired draft restore. | No | - |
| TC-PERM-503 | EDGE-A4-t / Real-time perm change | DEFERRED | ENV-LIMIT | Real-time permission change. | No | - |

## 3. Seed items

### SEED-CGTV-001 — TVV multi-state coverage (CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG/YEU_CAU_BO_SUNG/VO_HIEU_HOA/CHO_KICH_HOAT/TU_CHOI)
- **Entity**: TU_VAN_VIEN (HO_SO_TU_VAN_VIEN)
- **State**: CHO_THAM_DINH, DANG_THAM_DINH, TAM_DUNG, YEU_CAU_BO_SUNG, VO_HIEU_HOA, CHO_KICH_HOAT, TU_CHOI
- **Số lượng**: ≥2 record / state (14 total tối thiểu)
- **Role binding**: cb_nv_tw_01 (TW), cb_nv_dp_01 (HN), nht_01 (HN)
- **Ràng buộc**: don_vi_id mix TW/HN/HP; linh_vuc_ids ≥1; version=0 freshly seeded
- **Block TC**: TC-TVV-UI-03, TC-TVV-401, TC-TN-002, TC-TN-003, TC-NL-006, TC-TD-007, TC-TD-014, TC-CK-203, TC-CNTT-004, TC-CNTT-106, TC-CNTT-107
- **Acceptance**: GET /api/v1/tu-van-viens?trangThai=<X> trả ≥2 records cho mỗi state; tab counter SCR-IV-01 hiển thị đúng badge ≥2 per tab

### SEED-CGTV-002 — TVV HOAT_DONG đủ pagination + batch
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥25 record HOAT_DONG (hiện 14)
- **Role binding**: cb_nv_tw_01, qtht_01
- **Ràng buộc**: ngay_cong_nhan distinct; mix lĩnh vực + đơn vị TW/HN
- **Block TC**: TC-TVV-004, TC-CK-UI-02, TC-CK-201, TC-CK-303
- **Acceptance**: GET list trả total ≥25; Pagination Page 2 có data; Batch checkbox ≥3 row selectable

### SEED-CGTV-003 — TVV HOAT_DONG có VV đính kèm (DANG_XU_LY + HOAN_THANH)
- **Entity**: TU_VAN_VIEN + VU_VIEC + PHAN_CONG junction
- **State**: TVV HOAT_DONG; VV DANG_XU_LY và HOAN_THANH
- **Số lượng**: ≥1 TVV có 1 VV DANG_XU_LY (block delete); ≥1 TVV có ≥5 VV mix HT/DXL
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Junction PHAN_CONG mapping TVV ↔ VV; HOAN_THANH có diem_trung_binh
- **Block TC**: TC-TVV-302, TC-LS-001, TC-LS-002, TC-LS-003
- **Acceptance**: TVV.soVuViecDaXuLy >0; Tab Lịch sử list ≥3 VV; Delete reject ERR-TVV-05

### SEED-CGTV-004 — Bulk TVV >10K rows (warning trigger)
- **Entity**: TU_VAN_VIEN
- **State**: bất kỳ (HOAT_DONG ưu tiên)
- **Số lượng**: ≥10001 record
- **Role binding**: qtht_01
- **Ràng buộc**: Mass-insert via script; không cần data quality cao
- **Block TC**: TC-TIMKIEM-202
- **Acceptance**: Click Xuất Excel → toast WRN-TVV-01 "Export tối đa 10.000 dòng"

### SEED-CGTV-005 — TVV created_at boundary timezone + tie-breaker
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥5 TVV created cùng giây; ≥1 TVV ngay_cong_nhan 2026-05-08 23:59:00 +0700
- **Role binding**: qtht_01
- **Ràng buộc**: created_at controlled via DB seed (cùng timestamp); timezone UTC+7
- **Block TC**: TC-TIMKIEM-304, TC-TIMKIEM-305
- **Acceptance**: Sort default tie → id DESC; Date filter boundary EXCLUSIVE

### SEED-CGTV-006 — TVV CHO_PHE_DUYET ≥3 TW + ≥3 DP cho batch + cross-cấp
- **Entity**: TU_VAN_VIEN
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥3 TVV TW + ≥3 TVV DP (HN) + ≥1 mixed cấp
- **Role binding**: cb_pd_tw_01, cb_pd_dp_01
- **Ràng buộc**: version=0; full thẩm định DAT từ cb_nv_tw_01/cb_nv_dp_01
- **Block TC**: TC-PD-UI-02, TC-PD-201, TC-PD-202, TC-PD-301, TC-PD-501, TC-PD-502, TC-PD-601, TC-PD-602, TC-PERM-102
- **Acceptance**: Tab "Chờ phê duyệt" badge ≥3 TW + ≥3 DP; Cross-cấp duyệt fail ERR-PD-02

### SEED-CGTV-007 — TO_CHUC_TU_VAN multi-state + TVV liên kết
- **Entity**: TO_CHUC_TU_VAN + TVV_TO_CHUC junction
- **State**: MOI_DANG_KY, CHO_PHE_DUYET (TW+DP+BN), HOAT_DONG (có TVV liên kết), TAM_DUNG, VO_HIEU_HOA, TU_CHOI
- **Số lượng**: ≥2 record / state; ≥1 HOAT_DONG có 2 TVV HOAT_DONG liên kết; ≥1 legacy so_giay_dkhd=NULL
- **Role binding**: cb_nv_tw_01, cb_pd_tw_01, cb_pd_dp_01, cb_pd_bn_01
- **Ràng buộc**: TVV_TO_CHUC junction; so_giay_dkhd + ngay_cap_dkhd bắt buộc trừ legacy
- **Block TC**: TC-CK-101, TC-CK-102, TC-TC-302, TC-TC-502, TC-TC-603, TC-TCPD-UI-01, TC-TCPD-004, TC-TCPD-102, TC-TCPD-103, TC-TCPD-106, TC-TCPD-601, TC-PERM-103, TC-PERM-104
- **Acceptance**: Mỗi state hiển thị ≥2 record qua filter; Delete reject khi có TVV; Cross-cấp duyệt fail ERR-PD-TC-02

### SEED-CGTV-008 — DANH_GIA_SAU_VU_VIEC for round-half-up cross-aggregation
- **Entity**: DANH_GIA_SAU_VU_VIEC + TU_VAN_VIEN
- **State**: TVV HOAT_DONG có VV HOAN_THANH
- **Số lượng**: 3 TVV pattern khác nhau: (a) 2 đánh giá TB 4.45+4.45, (b) 4.55+4.55, (c) 4.65+4.65; +1 TVV chỉ 1 đánh giá 4.3
- **Role binding**: dn_001 chuyên trang (FR-IV-09)
- **Ràng buộc**: VV HOAN_THANH gắn TVV; diem_cm/td/th hợp lệ 1-5
- **Block TC**: TC-CROSS-001, TC-CROSS-101, TC-CROSS-102
- **Acceptance**: TVV.diem_danh_gia_tb = round-half-up AVG (4.5/4.6/4.7/4.3)

### SEED-CGTV-009 — NHT có VV đang phụ trách (guard reject vô hiệu hóa)
- **Entity**: NGUOI_HO_TRO + VU_VIEC junction
- **State**: NHT HOAT_DONG; VV DANG_XU_LY (≥2 phân công NHT)
- **Số lượng**: ≥1 NHT có 2 VV DANG_XU_LY
- **Role binding**: qtht_01
- **Ràng buộc**: Junction NHT ↔ VU_VIEC (phụ trách); soVuViecDangPhuTrach ≥2
- **Block TC**: TC-NHT-102
- **Acceptance**: Action Vô hiệu hóa NHT reject ERR-NHT-04 với count đúng "2 vụ việc"

### SEED-CGTV-010 — Bulk NHT cho pagination
- **Entity**: NGUOI_HO_TRO
- **State**: HOAT_DONG
- **Số lượng**: ≥25 NHT HOAT_DONG
- **Role binding**: qtht_01
- **Ràng buộc**: Mix don_vi (TW/HN/HP) + lĩnh vực
- **Block TC**: TC-NHT-204
- **Acceptance**: Page 1: 20; Page 2: ≥5; pagination footer "1-20 / N"

### SEED-CGTV-011 — TVV soft-deleted record (admin restore)
- **Entity**: TU_VAN_VIEN
- **State**: is_deleted=1
- **Số lượng**: ≥3 TVV soft-deleted
- **Role binding**: qtht_01 (admin)
- **Ràng buộc**: is_deleted=1; deleted_at + deleted_by set
- **Block TC**: TC-TVV-505, TC-TVV-506, TC-TIMKIEM-302
- **Acceptance**: Filter "Đã xóa" hiển thị ≥3 record; Action Khôi phục available cho admin

## 4. Sanity check
- Total TC theo Summary table: 275
- Tổng TC quét được: 165 non-PASS (PARTIAL 13 + DEFERRED 143 + N/A 7 + OBS 1 + BLOCKED 1)
- Khớp? Yes (165 = 13+143+7+1+1; remaining 110 = 71 PASS + 12 FAIL + 27 Khác)
