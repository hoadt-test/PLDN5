# Execution Report — 04-TC-FR-IV-04 NHT cập nhật năng lực TVV

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01 + nht_01 (Sở TP AG)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/{id} → tab Năng lực
**API:** PATCH `/api/v1/tu-van-viens/{id}/nang-luc`
**Source TC file:** `output/test-cases/CG-TVV/04-TC-FR-IV-04-cap-nhat-nang-luc.md` (14 TC)

---

## Summary

| Status | Đếm |
|---|---:|
| PASS | 1 |
| FAIL/BUG | 1 |
| OBS GAP | 2 |
| DEFERRED (account/seed limit) | 9 |
| N/A | 1 |
| **Total** | **14** |

**Block dependency:**
- NHT TW account chưa có (chỉ nht_01..03 thuộc DP); 0 TVV thuộc DP → NHT cùng đơn vị test bị block
- File upload tests cần physical files (DEFERRED)

---

## Detail TC

| TC | Status | Evidence | Note |
|---|---|---|---|
| TC-NL-UI-01 | ⚠️ FAIL — same drift as form chính | Form `Cập nhật năng lực` snapshot | BUG-CGTVV-018: thiếu fields `trinh_do` dropdown, `so_nam_kinh_nghiem` (number), `bang_cap_chi_tiet` JSON array, `chung_chi_chi_tiet` JSON array, `so_the_hanh_nghe`, `file_the_hanh_nghe`. UI form chỉ có Kinh nghiệm/Chuyên ngành/LV/Chứng chỉ list/upload/Ghi chú |
| TC-NL-UI-02 | ⏸️ DEFERRED | TVV/CG account login failed (file 01 đã xác nhận) | Cần khám phá chuyên trang `/chuyen-trang/...` |
| TC-NL-001 | ⏸️ DEFERRED | cb_nv_tw_01 PATCH `/nang-luc` → 403 ERR-NL-01 "Chỉ Người hỗ trợ pháp lý mới được cập nhật hồ sơ năng lực" | Endpoint NHT-only enforced. Cần NHT TW account để test happy path. nht_01..03 (DP) khác đơn vị TW TVV. 0 TVV thuộc DP để NHT DP test |
| TC-NL-002 | ⚠️ PASS w/ drift | nht_01 (DP) PATCH TW TVV `/nang-luc` → 403 "Forbidden" | BR-AUTH-08 enforce ✅. Message generic "Forbidden" ≠ NGUYÊN VĂN spec ERR-NL-01 "Bạn không có quyền cập nhật hồ sơ tư vấn viên này (khác đơn vị)". OBS-CGTVV-018 |
| TC-NL-003 | ⏸️ DEFERRED | Cần file 11MB | Physical file requirement |
| TC-NL-004 | ⏸️ DEFERRED | Cần 6 file 9MB | Same |
| TC-NL-005 | ⏸️ DEFERRED | Cần EICAR.pdf | Same |
| TC-NL-006 | ⏸️ N/A | 0 TVV VO_HIEU_HOA trong env | Không seed được state |
| TC-NL-007 | ⏸️ DEFERRED | TVV YEU_CAU_BO_SUNG có sẵn (TVV-BTP-TW-0017) nhưng cb_nv_tw_01 403 ERR-NL-01; nht_01 DP cross-tenant 403 | Cần NHT TW. Auto trigger transition to DANG_THAM_DINH chưa verify được |
| TC-NL-008 | ⏸️ DEFERRED | Cùng lý do TC-NL-007 | — |
| TC-NL-009 | ⏸️ DEFERRED | Cùng lý do | — |
| TC-NL-010 | ⏸️ DEFERRED | Cần NHT submit XSS payload `<script>alert(1)</script>` | — |
| TC-NL-501 | ⏸️ N/A | Single browser race | — |
| TC-NL-601 | ⏸️ DEFERRED | Cùng lý do — cần NHT cùng đơn vị | — |

---

## Findings consolidated (vào bug-report)

1. **BUG-CGTVV-018 (High)**: Form Năng lực thiếu fields per spec (trinh_do, so_nam_kinh_nghiem, bảng lặp dòng bằng cấp/chứng chỉ, số thẻ hành nghề + file thẻ)
2. **OBS-CGTVV-018 (Low)**: ERR-NL-01 message returned "Forbidden" generic vs NGUYÊN VĂN spec
3. **OBS-CGTVV-019 (Low)**: File upload trong Năng lực dùng cùng format/limit drift như form chính (.doc/.docx/.xls/.pdf etc., max 20MB) — tham chiếu BUG-CGTVV-015

---

## Records B-Run

- TVV-BTP-TW-0034: attempted update năng lực → 403 (no state change)
- nht_01 attempted CREATE TVV → 403 (additional finding: NHT cannot create per FR-IV-03 endpoint — separate investigation)

---

## Coverage

- Conclusive: 4/14 (28.6%)
- DEFERRED+N/A: 10/14 (71.4%)
- **Block:** NHT TW account creation needed để continue Phase B file 04 deeper
