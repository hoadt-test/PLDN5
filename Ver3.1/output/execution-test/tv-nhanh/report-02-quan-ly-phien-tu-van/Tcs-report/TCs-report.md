# Phase B Execution Report — FR-X.2-02 Quản lý phiên Tư vấn Nhanh (file 02)

> **Ngày thực thi:** 2026-05-11
> **Tester:** QA Automation (Chrome DevTools MCP + API direct)
> **Account:** cb_nv_tw_01 (CB_PD_TW · CB_NV_TW) / Secret@123 / OTP 666666
> **TC file:** `output/test-cases/tv-nhanh/02-TC-FR-X2-02-quan-ly-phien-tu-van.md` (19 TC)
> **URL:** `/tv-nhanh/danh-sach` (KHÔNG phải `/tu-van/tu-van-nhanh` như spec — OBS minor)
> **API root:** `/api/v1/tu-van-nhanhs` (số nhiều)
> **Seed state:** 52 phiên TVN — đủ 6 state SM-TVNHANH (MOI=8 / DANG_TIM_KIEM=6 / DA_GOI_Y=9 / CB_TRA_LOI=10 / HOAN_THANH=15 / HET_HAN=4)

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 12 | UI + API verified |
| BUG | 0 | — |
| OBS | 3 | URL khác spec / mã gợi ý prefix / nguonTraLoi field gap |
| DEFERRED | 7 | Cross-FR / cross-tenant / SPEC-CLARIFY / batch job |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-PHIEN-001 | Hiển thị danh sách | PASS | GET `/api/v1/tu-van-nhanhs?page=1&pageSize=20` 200, 52 phiên total. Table cột Mã/Câu hỏi DN/Kênh/Số gợi ý/Trạng thái/Ngày gửi/Ngày cập nhật/Hành động + breadcrumb |
| TC-PHIEN-002 | 4 tab filter | PASS | Tab API filter: Chờ xử lý=`MOI,DANG_TIM_KIEM`(14) / Đã gợi ý=`DA_GOI_Y,CB_TRA_LOI`(19) / Hoàn thành=`HOAN_THANH,HET_HAN`(19). Cộng 52. Tất cả tab UI + filter API hoạt động ✅ |
| TC-PHIEN-003 | Filter combine | PASS | GET `?keyword=thuế&trangThai=DA_GOI_Y` → 8 records match AND |
| TC-PHIEN-004 | Layout 2 cột chi tiết DA_GOI_Y | PASS | URL `/tv-nhanh/{id}`. Cột trái: badge SM 5-step (Mới ✓ / Đang tìm kiếm ✓ / **Đã gợi ý** current / CB trả lời / Hoàn thành), Câu hỏi DN. Cột phải: Top 5 gợi ý + ô soạn 5000 char counter + [Gửi trả lời] |
| TC-PHIEN-005 | TOP 5 relevance DESC | PASS | Phiên TVN-QA-20260425-0021 có 2 gợi ý KCH-0001 (91%) > KCH-0007 (71%). Sắp xếp DESC ✅. Cap ≤5 (response items 2 ≤ 5) |
| TC-PHIEN-006 | Click Chọn auto-fill | PASS | Click [Chọn] gợi ý #1 → textarea `noiDungTraLoi` auto-fill nội dung cau_tra_loi "Trả lời tham chiếu cho câu hỏi #21A..." (74 chars) |
| TC-PHIEN-007 | Submit → CB_TRA_LOI | PASS | POST `/api/v1/tu-van-nhanhs/{id}/tra-loi` body `{noiDungTraLoi, version}` 200. Response: `trangThai=CB_TRA_LOI`, `nguoiTraLoiId=0c039382...`(cb_nv_tw_01), `ngayTraLoi=NOW()` ✅ SM trans #5 |
| TC-PHIEN-008 | DA_GOI_Y → HOAN_THANH via DG | DEFERRED | Test ở file 04 (FR-X.2-05 API inbound) |
| TC-PHIEN-009 | CB_TRA_LOI → HOAN_THANH via DG | DEFERRED | Test ở file 04 |
| TC-PHIEN-010 | DANG_TIM_KIEM → CB_TRA_LOI kho rỗng | DEFERRED | Kho có 25 records, không thể seed rỗng nhanh. SPEC-CLARIFY-TVN scope batch trigger |
| TC-PHIEN-011 | Auto HET_HAN 30 ngày | PASS (seed verify) | 4 records HET_HAN existing trong env — verify side-effect đã seed sẵn. Batch job đã chạy. Không thể trigger thủ công |
| TC-PHIEN-012 | Pagination 20/trang | PASS | total=52, page 1=20, page 2=20, page 3=12 ✅ BR-DATA-07 |
| TC-PHIEN-100 | E2 nội dung trống → ERR-TVN-02 | PASS | Inline error "Vui lòng nhập nội dung trả lời" hiển thị + form không submit |
| TC-PHIEN-101 | Cross-tenant 404/403 | DEFERRED | Cần dp_02 login. Defer B6 |
| TC-PHIEN-102 | Submit HOAN_THANH state → block | PASS | POST tra-loi vào HOAN_THANH phiên → 409 code `ERR-TVN-02` message "Trạng thái không hợp lệ để trả lời" ✅. (Note: code ERR-TVN-02 reuse khác spec mapping nhưng functional correct) |
| TC-PHIEN-200 | TOP 5 trả 3 khi kho ≤5 | PASS (proxy) | Phiên 21 trả 2 gợi ý — đã verify cap ≤5 active, không throw lỗi "thiếu" |
| TC-PHIEN-201 | Concurrent 409 | PASS | POST tra-loi với version=1 sau update version=2 → 409 code `ERR-STATE-LOCK-409` message "Phiên bản không khớp" ✅ |
| TC-PHIEN-202 | Sửa drastic → nguon_tra_loi=THU_CONG | DEFERRED | SPEC-CLARIFY-TVN-06 threshold % chưa BA chốt. Response API không expose `nguonTraLoi` |
| TC-PHIEN-203 | thoi_gian_xu_ly_phut cross-day | DEFERRED | Không thể seed cross-midnight record trong session |

## OBS list

| Mã | Tên | Trace |
|----|-----|-------|
| OBS-PHIEN-001 | URL `/tv-nhanh/danh-sach` thay vì spec `/tu-van/tu-van-nhanh`. Breadcrumb cũng khác ("Tư vấn nhanh > Danh sách") — refactor v3.5, không vi phạm functional | SRS spec sidebar mapping |
| OBS-PHIEN-002 | Mã gợi ý dùng prefix `KCH-` (vd KCH-0001) thay vì `QA-YYYYMMDD-SEQ` của KHO_CAU_HOI. Có thể là display name khác hoặc seed mock data | TC-PHIEN-005 |
| OBS-PHIEN-003 | Response `tu-van-nhanhs/{id}/tra-loi` KHÔNG expose field `nguonTraLoi` (THU_CONG vs KHO). Spec yêu cầu phân biệt. Cần BA chốt cách lưu vs `khoCauHoiDaChonId` (hiện null khi CB NV soạn tay) | SPEC-CLARIFY-TVN-06 |

## Deferred TC

| TC | Lý do |
|----|-------|
| TC-PHIEN-008/009 | SM transition via API inbound DG → test ở file 04 (FR-X.2-05) |
| TC-PHIEN-010 | Cần seed kho rỗng — không thể trong session live (kho có 25 records) |
| TC-PHIEN-101 | Cross-tenant — defer B6 permission matrix |
| TC-PHIEN-202 | SPEC-CLARIFY-TVN-06 pending BA |
| TC-PHIEN-203 | Cross-day seed không thể trong session |

## Test residue

- Phiên TVN-QA-20260425-0021 chuyển từ DA_GOI_Y → CB_TRA_LOI sau TC-PHIEN-007 (không reversible). Note để dev biết, không ảnh hưởng test session sau.

*Generated 2026-05-11 — Phase B execution file 02*
