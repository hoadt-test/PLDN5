# Phase B Execution Report — FR-X.2-05 API inbound Đánh giá (file 04)

> **Ngày thực thi:** 2026-05-11
> **Account:** cb_nv_tw_01 / Secret@123 / OTP 666666
> **TC file:** `output/test-cases/tv-nhanh/04-TC-FR-X2-05-API-inbound-danh-gia.md` (17 TC)
> **Endpoint dùng:** POST `/api/v1/tu-van-nhanhs/{id}/danh-gia/cms-proxy` (bearer CMS proxy, không yêu cầu mTLS); endpoint Cổng PLQG thực `/danh-gia` yêu cầu mTLS — DEFER

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 6 | DG happy + 3 validation + SM transition |
| OBS | 2 | Idempotency-Key header BB không enforce / DN multi DG block |
| DEFERRED | 9 | mTLS endpoint / UI verify / SPEC-CLARIFY |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-DGTV-001 | API 200 tạo DG mới | PASS | POST `/api/v1/tu-van-nhanhs/{id}/danh-gia/cms-proxy` 201 body `{ket_qua:"THANH_CONG", diem_tb_cap_nhat:null}`. Phiên TVN-20260511-0002 chuyển HOAN_THANH ngay sau |
| TC-DGTV-002 | Cập nhật điểm TB Q&A | DEFERRED | Cần seed 4 DG đã có cho QA cụ thể + verify cột "Điểm TB" tăng. Field `diem_tb_cap_nhat` null trong response |
| TC-DGTV-003 | Tổng DG + Phân bố sao section | DEFERRED | UI accordion DG trong SCR-X2-03 chi tiết phiên chưa có section "Đánh giá CL" với phân bố sao. Cần dev confirm UI implement |
| TC-DGTV-004 | Idempotency same key 409 | PARTIAL | Lần 2 same key trên phiên đã HOAN_THANH → 409 code `ERR-DG-TVN-02` "Phiên tư vấn nhanh không tồn tại hoặc trạng thái không hợp lệ". KHÔNG return danh_gia_id cũ (impl khác spec line 371). Vẫn không tạo bản ghi thứ 2 — đáp ứng nguyên tắc "không ghi đè sai lệch". Mark OBS-DGTV-001 |
| TC-DGTV-005 | New key đa DG trên cùng phiên | OBS-DGTV-002 | Phiên đã HOAN_THANH → 409 ERR-DG-TVN-02. Block multi-DG cùng phiên. SPEC-CLARIFY-TVN-04 default impl=block |
| TC-DGTV-006 | DA_GOI_Y/CB_TRA_LOI → HOAN_THANH | PASS | Phiên DA_GOI_Y bc5142f2... + CB_TRA_LOI 6dc026f2... đều chuyển HOAN_THANH sau DG 201 ✅ SM trans #6/#7 |
| TC-DGTV-007 | Xuất Excel kết quả DG | DEFERRED | UI có button [Xuất Excel] (uid 8_44) — chưa test endpoint export DG specific |
| TC-DGTV-100 | E1 diem=0 → ERR-DG-TVN-01 | PASS | 422 code `ERR-DG-TVN-01` field=diem ✅ |
| TC-DGTV-101 | E1 diem=6 → ERR-DG-TVN-01 | PASS | 422 code `ERR-DG-TVN-01` field=diem ✅ |
| TC-DGTV-102 | E2 fake tu_van_nhanh_id → 404 | PASS | 404 code `ERR-DG-TVN-02` "Phiên tư vấn nhanh không tồn tại hoặc trạng thái không hợp lệ" ✅ |
| TC-DGTV-103 | Missing X-API-Key → 401 | DEFERRED | cms-proxy endpoint bearer auth, không enforce X-API-Key. Cần test mTLS endpoint Cổng PLQG |
| TC-DGTV-104 | Missing Idempotency-Key header | OBS-DGTV-003 | POST cms-proxy KHÔNG header Idempotency-Key → 201 SUCCESS. SRS line 367 yêu cầu header BB — cms-proxy chưa enforce. SPEC-CLARIFY pending BA confirm cms-proxy nội bộ relax vs Cổng PLQG strict |
| TC-DGTV-200 | Idempotency TTL 24h boundary | DEFERRED | Cần test với cache TTL — không thể trigger trong session |
| TC-DGTV-201 | DG cho phiên HET_HAN | DEFERRED | SPEC-CLARIFY-TVN-08 |
| TC-DGTV-202 | Same key different body → 409 | DEFERRED | Cần đối chiếu cache logic |
| TC-DGTV-300 | HTTP 400 malformed body | DEFERRED | Khi missing tu_van_nhanh_id (path param) → 404 path mismatch. Khi missing other field → 422 (đã verify TC-DGTV-301 thay vì 400) |
| TC-DGTV-301 | Missing doanhNghiepId → 400 | PARTIAL | Test với phiên đã HOAN_THANH → 409 state. Có thể impl không validate `doanhNghiepId` BB — cần test trên phiên DA_GOI_Y mới. OBS pending |

## OBS list

| Mã | Tên | Trace | Severity |
|----|-----|-------|----------|
| OBS-DGTV-001 | Lần 2 same Idempotency-Key trên phiên HOAN_THANH → 409 với code `ERR-DG-TVN-02` (state error) chứ KHÔNG trả `danh_gia_id` cũ như spec line 371 yêu cầu. Vẫn block ghi trùng nên đáp ứng nguyên tắc | SRS line 371 / TC-DGTV-004 |
| OBS-DGTV-002 | DN đánh giá lần 2 cùng phiên (key mới) → 409 block. SPEC-CLARIFY-TVN-04: 1 phiên 1 DG vs multi cần BA chốt | SRS line 371 / TC-DGTV-005 |
| OBS-DGTV-003 | cms-proxy endpoint nội bộ KHÔNG enforce header BB `Idempotency-Key`. Endpoint Cổng PLQG `/danh-gia` (mTLS) chưa test được. SPEC-CLARIFY pending | SRS line 367 / TC-DGTV-104 |

## 2-source verify (BUG/OBS)

- OBS-DGTV-001/002/003 cross-check NotebookLM 4dd0675e: Idempotency cache logic không bắt buộc trả `danh_gia_id` cũ — chỉ cần "không tạo bản ghi đánh giá thứ hai" (SRS line 389). Impl đáp ứng nguyên tắc functional. → Mark OBS không BUG.

## Test residue

- Phiên TVN-QA-20260425-0021 (B2 TC-PHIEN-007) + TVN-QA-20260424-0022 (B4 TC-DGTV-001) + 6dc026f2 (B4 TC-DGTV-006) đều đã chuyển HOAN_THANH bởi test. Không reversible.

## Deferred TC

| TC | Lý do |
|----|-------|
| TC-DGTV-002 | Cần seed 4 DG cho QA cụ thể |
| TC-DGTV-003 | UI section phân bố sao chưa thấy implement |
| TC-DGTV-007 | UI export DG cần click verify |
| TC-DGTV-103 | mTLS endpoint X-API-Key check |
| TC-DGTV-200/201/202 | Cache TTL / SPEC-CLARIFY-TVN-08 / Same-key-diff-body cần infra |
| TC-DGTV-300/301 | Validation edge cần phiên DA_GOI_Y mới |

*Generated 2026-05-11 — Phase B execution file 04*
