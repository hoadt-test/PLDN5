# Tcs Report — File 03 (NHT đăng ký + FR-IV-13 transitions) — 2026-05-10

**Tester:** nht_01 (UI blocked) + cb_nv_tw_01 fallback API · **Total TC:** 26 · **Pass:** 5 / **Fail/BUG:** 4 / **OBS:** 1 / **Deferred:** 14 / **N/A:** 2

## Result table

| TC | Result | Note |
|---|---|---|
| TC-DK-UI-01 | 🚫 BLOCKED | UI entry `/chuyen-gia-tvv/tao-moi` 403 cho NHT → BUG-CGTVV-025 |
| TC-DK-UI-02 | ⚠️ OBS | Header MOI_DANG_KY thiếu nút Tiếp nhận → OBS-CGTVV-033 (D.2.1 SPEC-CLARIFY-27) |
| TC-DK-001 | ⏸️ DEFERRED | NHT in AG, no AG TC TV; backend ERR-NL-01 cross-tenant block |
| TC-DK-002 | ⚠️ PASS w/ drift | CCCD trùng → 409 "Số CCCD đã tồn tại" code ERR-VAL-IV-03-02 (drift NGUYÊN VĂN ERR-DK-04) |
| TC-DK-003 | ⏸️ DEFERRED | Physical 11MB file |
| TC-DK-004 | ⏸️ DEFERRED | Form upload UI |
| TC-DK-005 | ⏸️ DEFERRED | Tổng 50MB physical |
| TC-DK-006 | ⏸️ DEFERRED | EICAR file |
| TC-DK-007 | ⚠️ PASS w/ drift | Email invalid → 422 "Email không hợp lệ" (drift NGUYÊN VĂN ERR-DK-07) |
| TC-DK-008 | ⚠️ PASS w/ drift | linhVucIds empty → 422 generic class-validator msg |
| **TC-DK-009** | 🚫 **FAIL → BUG-CGTVV-022 Critical** | Email duplicate KHÔNG enforce: 2 TVV cùng email cả 2 đều 201 |
| TC-DK-010 | ⚠️ FAIL/SPEC-CLARIFY | TVV without file_the_hanh_nghe → 201 OK (spec yêu cầu reject NĐ 77/2008 Đ.20) |
| TC-DK-011 | ✅ PASS | CG bypass file thẻ → 201 OK |
| TC-DK-012 | ✅ PASS | don_vi_id auto-set: backend ignore tampered client value |
| TC-TN-001a | 🚫 N/A | D.2.1 OUT gộp với Bắt đầu thẩm định |
| TC-TN-001b | 🚫 N/A | Cùng D.2.1 OUT |
| TC-TN-002 | ⏸️ DEFERRED | YEU_CAU_BO_SUNG state seed |
| TC-TN-003 | ⏸️ DEFERRED | YEU_CAU_BO_SUNG state seed |
| TC-TN-004 | ⏸️ DEFERRED | TVV chuyên trang |
| TC-TN-005 | ⏸️ DEFERRED | TVV chuyên trang |
| **TC-TN-006** | ✅ PASS | HOAT_DONG → CHO_THAM_DINH 422 ERR-STATE-IV-TT-01 NGUYÊN VĂN MATCH ERR-CT-01 |
| TC-TN-601 | ⏸️ DEFERRED | Cross-tenant TVV |
| TC-DK-501 | ⏸️ DEFERRED | Race auto-trigger |
| TC-DK-502 | ⚠️ FAIL/OBS | Whitespace email backend không trim → reject 422 |
| TC-DK-503 | ⏸️ DEFERRED | 0-byte file |
| TC-DK-504 | ⏸️ DEFERRED | Extension mismatch |

**Bugs:** BUG-CGTVV-022 Critical + BUG-CGTVV-025 High (cascade BLOCKED) + BUG-CGTVV-026 Medium (cascade)

**Endpoints verified:**
- POST `/api/v1/tu-van-viens` (Create) — backend permits all NV/PD/NHT roles (404→200/422/409)
- POST `/api/v1/tu-van-viens/{id}/cap-nhat-trang-thai` — transition guard works (ERR-CT-01)

**Test data created (cleanup pending):**
- Multiple test TVV TVV-BTP-TW-0036..0046+ with various edge cases (CCCD/email negative)
- 2 duplicates BUG-022: TVV-BTP-TW-0045 + TVV-BTP-TW-0046 cùng `confirm.dup.1778352788079@x.com`
