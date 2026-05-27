# Tcs Report — File 07 (Phê duyệt) — 2026-05-10

**Tester:** cb_pd_tw_01 · **Total TC:** 24 · **Pass clean:** 0 / **Pass w/ drift:** 3 / **Fail/BUG:** 2 / **Deferred:** 19

| TC | Result | Note |
|---|---|---|
| **TC-PD-UI-01** | 🚫 **FAIL → BUG-023 Critical** | Modal "Xác nhận phê duyệt" MISSING so_quyet_dinh + y_kien_phe_duyet inputs |
| TC-PD-UI-02 | ⏸️ DEFERRED | Only 1 CHO_PHE_DUYET TVV |
| **TC-PD-001** | ⚠️ PASS w/ drift | POST `/phe-duyet` body chỉ `{version}` → 200 transition OK + auto cấp TK + nguoiDuyetId set ✅. soQuyetDinh = **NULL** (BUG-023) |
| TC-PD-002 | ⏸️ DEFERRED | Email link kích hoạt + chuyên trang TVV |
| TC-PD-101 | ⏸️ DEFERRED | OptLock 2 CB PD |
| TC-PD-201 | ⏸️ DEFERRED | Cross-cấp TVV không có data |
| TC-PD-202 | ⏸️ DEFERRED | DP TVV CHO_PHE_DUYET không có |
| TC-PD-301 | ⏸️ DEFERRED | Sau approve không còn CHO_PHE_DUYET |
| TC-PD-302 | ⚠️ PASS w/ drift | Empty lyDo → 422 "Lý do phải có ít nhất 10 ký tự" (drift NGUYÊN VĂN ERR-PD-03) |
| TC-PD-303 | ⚠️ PASS w/ drift | Same as 302 |
| **TC-PD-401** | 🚫 **FAIL → BUG-023** | Backend không enforce so_quyet_dinh required (vi phạm ERR-PD-05) |
| TC-PD-402 | ⏸️ DEFERRED | MailHog mock fail |
| TC-PD-501 | ⏸️ DEFERRED | Batch ≥3 |
| TC-PD-502 | ⏸️ DEFERRED | Action bar visibility |
| TC-PD-503 | ⏸️ DEFERRED | Batch partial fail |
| TC-PD-601 | ⏸️ DEFERRED | Batch ≥50 |
| TC-PD-602 | ⏸️ DEFERRED | Batch mixed cấp |
| TC-PD-603 | ⏸️ DEFERRED | OptLock retry |
| TC-PD-604 | ⏸️ DEFERRED | Token expired |
| TC-PD-605 | ⏸️ DEFERRED | SQL injection so_quyet_dinh — modal không có field |
| TC-PD-606 | ⏸️ DEFERRED | Mail server fail giữa batch |

**Bugs:** BUG-CGTVV-023 Critical (MISSING fields modal + backend non-enforce ERR-PD-05) — block ship

**Test data:**
- TVV-BTP-TW-0019 (Lê Văn Chuyên Gia 17): CHO_PHE_DUYET → CHO_KICH_HOAT (TC-PD-001 happy path)
- soQuyetDinh = NULL trên TVV này — cần BA backfill khi BUG-023 fix

**OBS GAP:**
- OBS-034: Modal title drift "Xác nhận phê duyệt" vs spec "...và công bố?"
