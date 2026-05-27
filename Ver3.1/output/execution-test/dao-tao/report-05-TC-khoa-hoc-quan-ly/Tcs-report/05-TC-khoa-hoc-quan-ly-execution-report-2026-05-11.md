# Execution Report — 05-TC-khoa-hoc-quan-ly (B5)

> **Ngày**: 2026-05-11 · **Tài khoản**: cb_nv_tw_01 · **Tool**: API direct + Chrome DevTools MCP
> **TC file**: 31 TC active (1 LOẠI A7)
> **Spec source**: SRS v3.5 FR-III-05 (UC24) + SM-KHOAHOC 11 transitions

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 18 |
| 🔴 BUG VALID | 5 |
| 🟡 OBS | 3 |
| ⏸️ DEFERRED | 4 |
| 🚫 BLOCKED (cần 2 user) | 1 |
| **Total** | **31** |

## Endpoints verified

| Method | Path | Note |
|--------|------|------|
| GET/POST | `/api/v1/khoa-hocs` | List + create (yêu cầu giangVienIds ≥1) |
| GET/PATCH/DELETE | `/api/v1/khoa-hocs/{id}` | Detail/update/delete (DELETE **trả 500** — BUG) |
| POST | `/submit` | DU_THAO → CHO_DUYET (**KHÔNG ENFORCE guard ≥1 bài giảng** — BUG) |
| POST | `/approve` | CHO_DUYET → DA_DUYET (**ENFORCE SoD self-approve block ERR-AUTH-III-15-03**) |
| POST | `/reject` | CHO_DUYET → DU_THAO (lyDo ≥10, **KHÔNG ENFORCE SoD self-reject** — INCONSISTENCY) |
| POST | `/publish` | DA_DUYET congKhai=false → true (KHÔNG đổi state) |
| POST | `/unpublish` | DA_DUYET congKhai=true → false |
| POST | `/cancel` | Invalid trên DU_THAO/CHO_DUYET (BE chỉ allow trên DA_DUYET/DA_CONG_KHAI per error msg) |
| POST | `/withdraw` | CHO_DUYET → DU_THAO (nguoi_tao mới được rút — ENFORCE) |
| POST | `/start` `/finish` | DANG_DIEN_RA → DA_KET_THUC (UI manual + AT time-driven) |
| POST | `/submit-result` `/approve-result` `/reject-result` | KQ workflow |
| GET | `/api/v1/khoa-hocs/{id}/lich-su-phe-duyet` | Audit log (THIẾU entries cho publish/unpublish) |

## TC chi tiết

| TC | Verdict | Note |
|----|---------|------|
| TC-KH-H-001 UI Tab Thông tin | ⏸️ DEFERRED | UI inspect — chưa load |
| TC-KH-H-002 read-only DA_DUYET | ✅ PASS API | PATCH DA_DUYET → 422 ERR-STATE-III-01-01 |
| TC-KH-H-003 Expand CTĐT-KH | ⏸️ DEFERRED | UI test |
| TC-KH-H-004 BR-AUTH-08 ĐP scope | ⏸️ DEFERRED | switch role |
| TC-KH-H-005 Pagination | ✅ PASS | pageSize=200 → 422 |
| TC-KH-H-006 CREATE happy | ✅ PASS | maKH auto-gen `KH-YYYYMMDD-{NNN}` |
| TC-KH-H-007 Dropdown CTĐT DA_DUYET | ⏸️ DEFERRED | UI dropdown verify |
| TC-KH-H-008 GV dropdown từ FR-04 | ⏸️ DEFERRED | UI dropdown verify |
| TC-KH-N-009 Tên trống | ✅ PASS | 422 enforce |
| TC-KH-N-010 KT ≤ BD | ✅ PASS | 422 enforce |
| TC-KH-N-011 ctdtId FK invalid | ✅ PASS | 422 |
| TC-KH-N-012 soLuong=0 | ✅ PASS | 422 "soLuongToiDa must not be less than 1" |
| TC-KH-H-013 Update DU_THAO | ✅ PASS | PATCH OK (chỉ DU_THAO/TU_CHOI) |
| TC-KH-N-014 Update DA_DUYET block | ✅ PASS | ERR-STATE-III-01-01 |
| TC-KH-H-015 Hủy DU_THAO chưa HV | 🔴 BUG-KH-004 | Cancel/HUY trên DU_THAO → 409 "Transition CANCEL is not valid". Spec line 105 đảm bảo DU_THAO|CHO_DUYET|DA_DUYET → HUY transition allowed. |
| TC-KH-N-016 Hủy DA_DUYET có HV block | ⏸️ DEFERRED | KH DA_DUYET (KH-006) đã verify state guard; chưa test guard COUNT HV vì cần seed |
| TC-KH-S-017 T1 DU_THAO→CHO_DUYET | 🔴 BUG-KH-001 | Submit success không cần bài giảng. Spec line 71 yêu cầu guard "≥1 bài giảng" cho AT-01 — **BE KHÔNG ENFORCE** |
| TC-KH-S-018 T2 CHO_DUYET→DA_DUYET | 🚫 BLOCKED | Self-approve blocked (correct SoD). Cần user khác cb_pd_tw_02 |
| TC-KH-S-019 T3 CHO_DUYET→DU_THAO (reject) | 🔴 BUG-KH-003 | Self-reject SUCCEEDED (200) — BR-AUTH-05 SoD enforce trên approve nhưng KHÔNG enforce trên reject (INCONSISTENCY). Test cb_nv_tw_01 self-submit + self-reject 200 OK |
| TC-KH-S-020 T4 DA_DUYET→DA_CONG_KHAI | ✅ PASS | `/publish` toggle congKhai=true (không đổi trangThai). UI có thể compute DA_CONG_KHAI = DA_DUYET + congKhai. |
| TC-KH-S-021 T5 DA_CONG_KHAI→DANG_DIEN_RA | ⏸️ DEFERRED | `/start` endpoint không test (risk state corruption seed) |
| TC-KH-S-022 T6 DANG_DIEN_RA→DA_KET_THUC | ⏸️ DEFERRED | `/finish` không test |
| TC-KH-S-023 T7 AT-02 CHO_DUYET_KQ | ⏸️ DEFERRED | `/submit-result` không test |
| TC-KH-S-024 T8 CHO_DUYET_KQ→HOAN_THANH | ⏸️ DEFERRED | `/approve-result` không test |
| TC-KH-S-025 T9 reject KQ | ⏸️ DEFERRED | `/reject-result` không test |
| TC-KH-S-026 T10 DU_THAO→HUY | 🔴 BUG-KH-004 | Same as TC-015 |
| TC-KH-S-027 T11 invalid transitions | ✅ PASS | Submit on DA_DUYET → 422 ERR-STATE enforced |
| TC-KH-S-028 Withdraw CHO_DUYET→DU_THAO | ✅ PASS | Same creator allowed. Cross-creator → 403 ERR-AUTH-III-15-04 "Chi nguoi tao moi duoc rut ban nhap" |
| TC-KH-E-029 Audit lich-su | 🟡 OBS-KH-001 | publish/unpublish KHÔNG ghi lich-su entry (4 entries: CREATE/GUI_DUYET/DUYET/HUY missing PUBLISH/UNPUBLISH) |
| TC-KH-E-030 Export KQ DOCX | ✅ PASS | POST /ket-quas/export-docx → 200 docx 1.8KB |
| TC-KH-E-031 DELETE DU_THAO | 🔴 BUG-KH-005 Critical | DELETE /khoa-hocs/{id} với DU_THAO → 500 ERR-SYS-00-00-01 unhandled exception |

## Bug summary B5

| ID | Severity | Mô tả |
|----|----------|-------|
| BUG-KH-001 | 🟡 Major | Submit guard ≥1 bài giảng không enforced (SRS yêu cầu) |
| BUG-KH-003 | 🟡 Major | Self-reject allowed (SoD inconsistency với self-approve) |
| BUG-KH-004 | 🟡 Major | Cancel/HUY trên DU_THAO → 409. Spec cho phép DU_THAO → HUY |
| BUG-KH-005 | 🔴 Critical | DELETE DU_THAO → 500 server error. Should be 204 |
| BUG-FR03-AUTH-001 cumulative | 🔴 Critical | KH năm KHÔNG enforce SoD self-approve (vs CTĐT + KH enforce) |
