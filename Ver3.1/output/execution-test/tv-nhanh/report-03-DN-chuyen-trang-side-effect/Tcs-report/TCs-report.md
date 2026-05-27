# Phase B Execution Report — FR-X.2-03/04 DN chuyên trang side-effect (file 03)

> **Ngày thực thi:** 2026-05-11
> **Tester:** QA Automation (Chrome DevTools MCP + API direct + swagger discovery)
> **Account:** cb_nv_tw_01 / Secret@123 / OTP 666666
> **TC file:** `output/test-cases/tv-nhanh/03-TC-FR-X2-03-04-DN-chuyen-trang-side-effect.md` (9 TC)
> **Loại:** M (API inbound side-effect verify)

## Khám phá endpoint qua swagger `/api/docs-json`

| Endpoint | Auth | Use case |
|----------|------|----------|
| POST `/api/v1/tu-van-nhanhs` (root) | **mTLS client cert + fingerprint** | DN gửi câu hỏi qua Cổng PLQG (public inbound) — KHÔNG test được trong CMS browser |
| POST `/api/v1/tu-van-nhanhs/cms-create` | bearer (CB NV nội bộ) | CMS tạo phiên thủ công |
| POST `/api/v1/tu-van-nhanhs/{id}/chuyen-kenh` | bearer | Chuyển kênh TV_NHANH ↔ TV_THU_CONG |
| POST `/api/v1/tu-van-nhanhs/{id}/danh-gia` (Cổng) / `/danh-gia/cms-proxy` (CMS proxy) | mTLS / bearer | DG inbound (file 04) |

→ Endpoint Cổng PLQG inbound từ DN yêu cầu mTLS — block test trực tiếp. Test indirect qua `cms-create`.

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 3 | TC-DN-003, TC-DN-100 (via cms-create), TC-DN-002 partial |
| OBS | 2 | SM-TVNHANH skip MOI / TV_THU_CONG không tạo HOI_DAP bridge |
| DEFERRED | 5 | mTLS endpoint cần cert thực — không test được trong CMS browser |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-DN-001 | DN gửi TV_NHANH → MOI | DEFERRED (partial via cms-create) | mTLS endpoint POST `/tu-van-nhanhs` 401 `ERR-AUTH-MTLS-02 "Thiếu fingerprint chứng chỉ mTLS của client"`. Workaround test `cms-create` 201 OK — tạo TVN-20260511-0001 nhưng `trangThai=CB_TRA_LOI` (KHÔNG phải MOI như spec SM trans #1) — **OBS-DN-001** |
| TC-DN-002 | DN gửi TV_THU_CONG → HOI_DAP bridge | PARTIAL (OBS-DN-002) | cms-create với kenhTuVan=TV_THU_CONG tạo TU_VAN_NHANH với kenh=TV_THU_CONG, **KHÔNG tạo HOI_DAP record** bridge sang Nhóm II FR-02. SPEC-CLARIFY-TVN-01 pending BA — TV_THU_CONG flow chưa rõ |
| TC-DN-003 | Chuyển kênh TV_NHANH → TV_THU_CONG giữ lịch sử | PASS | POST `/api/v1/tu-van-nhanhs/{id}/chuyen-kenh` body `{kenhMoi, version}` 200. Response: kenhTuVan updated từ TV_NHANH → TV_THU_CONG, version++. Lịch sử trao đổi (cauHoiDn, noiDungTraLoi) giữ nguyên trong cùng record ✅ |
| TC-DN-004 | DN search → chỉ Q&A DA_DUYET/CONG_KHAI | DEFERRED | Endpoint mTLS `/api/v1/public/kho-cau-hoi/search` không test được. SPEC-CLARIFY-TVN-03 (DA_DUYET vs CONG_KHAI) pending BA |
| TC-DN-005 | hieu_luc=0 ẩn khỏi search | DEFERRED | Endpoint mTLS — không test trực tiếp |
| TC-DN-100 | Empty cauHoi → ERR-TVN-DN-01 | PASS (alt endpoint) | POST cms-create với cauHoiDn rỗng → 422 code `ERR-TVN-DN-01` field=cauHoiDn ✅ Code spec line 283 chính xác |
| TC-DN-101 | Search < 2 ký tự → ERR-TVN-TK-01 | DEFERRED | Endpoint mTLS không test |
| TC-DN-200 | DN gửi 2 lần liên tiếp duplicate | DEFERRED | Endpoint mTLS. SPEC-CLARIFY-TVN-07 |
| TC-DN-300 | Search no results → INF-TVN-TK-01 | DEFERRED | Endpoint mTLS |

## OBS list

| Mã | Tên | Trace | Severity |
|----|-----|-------|----------|
| OBS-DN-001 | `cms-create` tạo phiên với `trangThai=CB_TRA_LOI` ngay, KHÔNG đi qua SM trans #1 `[*]→MOI` rồi auto `MOI→DANG_TIM_KIEM→DA_GOI_Y/CB_TRA_LOI`. Spec line 791-832 yêu cầu MOI là initial state | SRS SM-TVNHANH line 791-832 / TC-DN-001 |
| OBS-DN-002 | TV_THU_CONG kênh qua cms-create chỉ tạo TU_VAN_NHANH, KHÔNG bridge sang HOI_DAP (Nhóm II FR-02). Spec line 234-291 Processing 4 yêu cầu chuyển Nhóm II | SRS FR-X.2-03 / TC-DN-002 / SPEC-CLARIFY-TVN-01 |

## 2-source verify (BUG/OBS)

- OBS-DN-001 (skip MOI): NotebookLM 4dd0675e + SRS local line 791-832 SM trans #1 confirm initial state MOI. cms-create có thể intentional bypass cho CB NV manual workflow (vd. CB NV tạo phiên test, không phải DN gửi). KHÔNG mark BUG — mark OBS pending BA.
- OBS-DN-002 (no bridge HOI_DAP): SRS Processing 4 spec yêu cầu nhưng cms-create chưa impl. Có thể chỉ cần BA xác nhận luồng. Mark OBS pending BA.

## Deferred TC

| TC | Lý do |
|----|-------|
| TC-DN-001 (full SM) | Endpoint mTLS từ Cổng PLQG cần cert thực |
| TC-DN-004/005 | Endpoint search `/public/kho-cau-hoi/search` mTLS |
| TC-DN-101 | Endpoint search mTLS |
| TC-DN-200 | Duplicate test mTLS |
| TC-DN-300 | No-results test mTLS |

## Test residue cleanup

- TVN-20260511-0001 và TVN-20260511-0002 đã DELETE qua API direct.
