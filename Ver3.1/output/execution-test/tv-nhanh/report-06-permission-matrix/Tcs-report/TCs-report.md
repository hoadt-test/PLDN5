# Phase B Execution Report — Permission Matrix Cross-FR-13 (file 06)

> **Ngày thực thi:** 2026-05-11
> **TC file:** `output/test-cases/tv-nhanh/06-TC-permission-matrix.md` (6 TC)
> **Note:** Login `/auth/login` endpoint có rate limit nghiêm (~5 login/15min). Test multi-role bị block 429 sau 5 lần thử khác nhau

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 1 | TC-PERM-002 (TVV/CG/NHT block xác minh) |
| DEFERRED | 5 | Rate limit `/auth/login` 429 — không thể test multi-role trong session |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-PERM-001 | QTHT chỉ READ Kho + TVN | DEFERRED | Login qtht_01 bị 429 sau 3 lần wait. Cần test riêng hoặc bypass rate limit |
| TC-PERM-002 | TVV/CG/NHT 403 module | PASS | (a) `tvv_01`/`cg_01` login 401 (Tier 2 SSO VNeID required, không U/P) ✅ chuẩn BR-AUTH-01 Tier 2. (b) `nht_01` login 200, GET `/api/v1/kho-cau-hois` → **403 ERR-PERM-SYS-00-01 "Forbidden"** ✅. GET `/api/v1/tu-van-nhanhs` → **403** ✅ — block đúng |
| TC-PERM-003 | DN không truy cập CMS | DEFERRED | dn_01 login 429 rate limit. Dự đoán DN cũng yêu cầu SSO VNeID (Tier 2) — không U/P login |
| TC-PERM-004 | Cross-tenant DP cross-unit | DEFERRED | cb_nv_dp_02 login 429 rate limit. Test ở session khác |
| TC-PERM-005 | PD_TW phê duyệt Kho ĐP block | DEFERRED | cb_pd_tw_01 login 429 (re-login). Test ở session khác. Phỏng đoán BR-AUTH-08 đã enforce qua filter `donViId` |
| TC-PERM-006 | PD_DP phê duyệt Kho TW block | DEFERRED | Same rate limit |

## 2-source verify

- TC-PERM-002: NotebookLM 4dd0675e + SRS line 853-862 BR-AUTH-01 Tier 1 (CB nội bộ U/P + 2FA) / Tier 2 (DN/TVV/CG/NHT SSO VNeID). Login 401 cho TVV/CG = đúng SSO requirement. NHT login OK qua Tier 1 (vì vai_tro NHT trong test env có U/P) nhưng API trả 403 đúng Permission Matrix.

## Rate limit observation

Login endpoint `/api/v1/auth/login` rate limit ERR-SYS-00-29-01 "Bạn đã thử quá nhiều lần. Vui lòng đợi khoảng 1 phút rồi thử lại." Thực tế phải wait >3 phút. Note: tài khoản test (qtht_01, dn_01, cb_nv_dp_02, cb_pd_tw_01) bị lock sau thử nghiệm test multi-role trong cùng session.

## Deferred TC

Tất cả 5 TC remaining DEFERRED do rate limit `/auth/login`. Đề xuất test ở session riêng cho từng role, hoặc cấu hình test env relax rate limit.

*Generated 2026-05-11 — Phase B execution file 06*
