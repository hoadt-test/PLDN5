# Seed Report — 04-TC-FR-IV-04 NHT cập nhật năng lực TVV

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01 (acting in place of nht_TW — NHT TW account chưa có; CB NV cùng đơn vị có quyền tương đương per SCR-IV-02)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/{id} → tab Năng lực
**Source TC file:** `output/test-cases/CG-TVV/04-TC-FR-IV-04-cap-nhat-nang-luc.md` (14 TC)

---

## A. Reconnaissance

| TC | Data needed | Status |
|---|---|---|
| TC-NL-UI-01 | nht_01 + TVV cùng đơn vị HOAT_DONG | ⚠️ NHT TW account không có; nht_01/02/03 thuộc DP — không cùng đơn vị TW. Sử dụng cb_nv_tw_01 (CB NV TW có quyền tương đương sửa năng lực qua FR-IV-04 step 2 — cùng phạm vi NHT/CB NV) |
| TC-NL-UI-02 | tvv_01 chuyên trang | ⏸️ DEFERRED — TVV/CG account login thường thất bại (file 01 đã xác nhận) |
| TC-NL-001 | nht_01 + TVV cùng đơn vị | ⚠️ Use cb_nv_tw_01 + TVV-BTP-TW-0035 (HOAT_DONG) — substitute |
| TC-NL-002 | nht_HP_01 + TVV TW (cross-unit) | ⚠️ Use cb_nv_dp_01 (Sở TP AG) + TVV-BTP-TW-* (cross-tenant test) |
| TC-NL-003/004/005 | File >10MB / 50MB / EICAR | ⏸️ DEFERRED — physical file requirement |
| TC-NL-006 | TVV VO_HIEU_HOA | ❌ N/A — 0 TVV VO_HIEU_HOA, không seed được |
| TC-NL-007 | TVV YEU_CAU_BO_SUNG | ✅ TVV-BTP-TW-0017 (Nguyễn Văn Tư Vấn 15) |
| TC-NL-008 | TVV HOAT_DONG | ✅ TVV-BTP-TW-0034 |
| TC-NL-009 | TVV với LV ban đầu, sửa thêm LV | ✅ Use TVV-BTP-TW-0034 (LV "Doanh nghiệp") |
| TC-NL-010 | XSS sanitize | ✅ |
| TC-NL-501 | Race NHT + CB NV | ⏸️ N/A — single browser |
| TC-NL-601 | TVV HOAT_DONG sửa năng lực | ✅ TVV-BTP-TW-0034 |

---

## B. Records sẽ touch

- TVV-BTP-TW-0035 (HOAT_DONG): used cho TC-NL-001 happy path update
- TVV-BTP-TW-0034 (HOAT_DONG): used cho TC-NL-008/009/601
- TVV-BTP-TW-0017 (YEU_CAU_BO_SUNG): used cho TC-NL-007 auto transition

**Note:** FR-IV-04 endpoint thường là PATCH `/api/v1/tu-van-viens/{id}/ho-so` hoặc PATCH HO_SO_TU_VAN_VIEN — sẽ probe API thực tế.
