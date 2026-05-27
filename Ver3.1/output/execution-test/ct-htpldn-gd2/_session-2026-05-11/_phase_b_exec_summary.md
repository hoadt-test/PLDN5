# Phase B — W5.1 CT HTPLDN GĐ2 (FR-15) — Execution Summary 2026-05-11

## Tổng quan

- **Module:** FR-15 CT HTPLDN Giai đoạn 2 (UC165 cont + UC166..170)
- **Plan:** 74 TC (7 file UC: 01-bắt-đầu-lập-bc, 02-lập-bc, 03-trình-pd, 04-phê-duyệt, 05-gửi-tw, 06-tổng-hợp, 07-permission)
- **Strategy:** API-driven E2E + UI verify selective (Chrome DevTools MCP). UI Tab "Đợt báo cáo" gây logout (cookie revoke) → fallback API.
- **Session:** 2026-05-11, account chính `cb_nv_tw_01` + `cb_pd_tw_01`.
- **2-source verify:** NotebookLM 4dd0675e MCP fail (Chrome conflict với chrome-devtools MCP) → fallback grep SRS local `srs-fr-15-ct-htpldn-v3.1.md`.

## Recon ENV

- **CT DANG_THUC_HIEN:** 4 CT (CT-20260508-0001 TW / 0004 BN / 0005 ĐP / CT-20260507-0001 TW).
- **Đợt BC tồn tại (trước session):** 6 đợt
  - DOT-9-1 (ĐP AG / CT-0005, SO_BO_6_THANG): DA_TONG_HOP, daGuiTw=true
  - DOT-8-1 (BN BKH / CT-0004, SO_BO_6_THANG): DA_TONG_HOP, daGuiTw=true
  - DOT-4-1 (TW / CT-0001, SO_BO_6_THANG): DA_TONG_HOP, daGuiTw=false
  - DOT-4-2 (TW / CT-0001, SO_BO_NAM): **DANG_LAP_BC** (TC reject path 2026-05-08)
  - DOT-4-3 (TW / CT-0001, TRON_NAM): DA_TONG_HOP, daGuiTw=false
  - DOT-1-1 (TW / CT-20260507-0001, SO_BO_6_THANG): DA_TONG_HOP, daGuiTw=false
- **Đợt mới session 2026-05-11:** DOT-1-2 trên CT-20260507-0001, kỳ SO_BO_NAM (seed dùng test).
- **State distribution:** 5/6 đợt cũ ở DA_TONG_HOP cuối lifecycle; chỉ 1 đợt DANG_LAP_BC, 0 đợt ở TAO_DOT/CHO_DUYET_KQ/DA_DUYET_KQ/DA_GUI_TW.

## API endpoints (verified)

| Endpoint | Method | Mục đích | TC liên quan |
|---|---|---|---|
| `/api/v1/dot-bao-caos` | POST | Tạo đợt BC mới (TAO_DOT) | TC-LBC seed |
| `/api/v1/dot-bao-caos?chuongTrinhId={ctId}` | GET | List đợt BC | TC-PERM-001 |
| `/api/v1/dot-bao-caos/{id}` | GET/PATCH/DELETE | Detail/Update/Delete | All |
| `/api/v1/dot-bao-caos/{id}/start` | POST | TAO_DOT → DANG_LAP_BC | TC-LBC-001 |
| `/api/v1/dot-bao-caos/{id}/bao-cao` | PATCH | Cập nhật số liệu BC | TC-BC-001..016 |
| `/api/v1/dot-bao-caos/{id}/submit-bc` | POST | DANG_LAP_BC → CHO_DUYET_KQ | TC-TPD-001..014 |
| `/api/v1/dot-bao-caos/{id}/approve-bc` | POST | Duyệt/Từ chối (DUYET/TU_CHOI) | TC-PD-BC-001..016 |
| `/api/v1/dot-bao-caos/{id}/gui-tw` | POST | DA_DUYET_KQ → DA_GUI_TW | TC-GTW-001..014 |
| `/api/v1/dot-bao-caos/{id}/tong-hop` | POST | DA_GUI_TW → DA_TONG_HOP (đợt) | TC-TH-016 |
| `/api/v1/dot-bao-caos/tong-hop` | GET/POST | List BC cho tổng hợp + batch tổng hợp TW | TC-TH-001..018 |
| `/api/v1/dot-bao-caos/tong-hop/export` | POST | Xuất Excel/Word TT17 | TC-TH-005, 006 |
| `/api/v1/bao-cao-ct-htpl/{id}/chinh-sua-tong-hop` | PATCH | Sửa BC tổng hợp | TC-TH-004 |
| `/api/v1/bao-cao-ct-htpl/{id}/hoan-thanh-tong-hop` | POST | Đóng BC tổng hợp | TC-TH-001 |

## Lifecycle verify (E2E happy 1 lượt)

Trên đợt DOT-1-2 (`ed4ee057-a350-4b70-8a53-a181437da109`), seed cb_nv_tw_01:

| Step | API | Status | State sau | TC PASS |
|---|---|---|---|---|
| 1 | POST `/dot-bao-caos` (tạo đợt SO_BO_NAM, MAU_21A) | **201** | TAO_DOT | TC seed |
| 2a | POST `/start` với `soLieuTongHop: {}` | **422 ERR-VAL-XI-06-02** | TAO_DOT | ⚠️ BUG/Gap (xem BUG-CT-GD2-001) |
| 2b | POST `/start` với `soLieuTongHop: {mau21a:[...]}` | **200** | DANG_LAP_BC | TC-LBC-001 PASS (workaround) |
| 3 | PATCH `/bao-cao` (cập nhật số liệu) | **200** | DANG_LAP_BC | TC-BC-001 PASS |
| 4 | POST `/submit-bc` | **200** | CHO_DUYET_KQ | TC-TPD-001 PASS |
| 5a | POST `/approve-bc` quyetDinh=DUYET (bởi `cb_nv_tw_01` chính người tạo) | **403 ERR-PERM-XI-07a-04** | CHO_DUYET_KQ | ⚠️ Gap (xem GAP-CT-GD2-002) |
| 5b | POST `/approve-bc` quyetDinh=DUYET (bởi `cb_pd_tw_01` khác user) | **200** | DA_DUYET_KQ | TC-PD-BC-001 PASS |
| 6 | POST `/gui-tw` (bởi `cb_pd_tw_01` không phải CB NV BN/ĐP) | **403 ERR-PERM-SYS-00-01** | DA_DUYET_KQ | TC-GTW-011 PASS (negative) |

## Negative TC verified

- **TC-LBC-010 (Restart trên đợt ≠ TAO_DOT):** POST `/start` lại đợt đang DANG_LAP_BC → 409 ERR-STATE-XI-06-01 "Đợt BC không ở trạng thái cho phép bắt đầu lập BC" ✅
- **TC-LBC-NEG (Missing version):** POST `/submit-bc` thiếu `version` → 422 ERR-VAL-SYS-00-01 ✅
- **TC-CONFLICT (Tạo đợt trùng kỳ):** POST `/dot-bao-caos` cho CT đã có đợt cùng kỳ → 409 ERR-VAL-XI-5a-02 "Đã tồn tại đợt báo cáo cho kỳ này" ✅

## Status counts (estimate)

| File | Total | PASS | FAIL/BUG | BLOCKED (seed) | DEFERRED | N/A |
|---|---:|---:|---:|---:|---:|---:|
| 01 | 7 | 3 (LBC-001 workaround, 010, NEG) | 1 (BUG-001 conflate /start) | 2 (LBC-002 SPEC, LBC-003 auto-fill) | 1 (LBC-013 TAM_DUNG) | 0 |
| 02 | 12 | 1 (BC-001) | 0 | 8 (cần seed nhiều state) | 3 (BC-013/014/016 edge) | 0 |
| 03 | 8 | 2 (TPD-001, NEG version) | 0 | 5 (cần CHO_DUYET_KQ + notification capture) | 1 (TPD-014 network mock) | 0 |
| 04 | 12 | 1 (PD-BC-001 by cb_pd_tw_01) | 0 | 8 (cần CHO_DUYET_KQ cross-test) | 2 (PD-BC-013 SPEC, PD-BC-014 XSS) | 1 (PD-BC-016 audit UI) |
| 05 | 8 | 1 (GTW-011 negative) | 0 | 6 (cần đợt ĐP/BN DA_DUYET_KQ + login switch) | 1 (GTW-013 network mock) | 0 |
| 06 | 16 | 0 | 0 | 14 (cần BC từ ĐP/BN DA_GUI_TW) | 2 (TH-012 SPEC schema versioning, TH-013 batch >100) | 0 |
| 07 | 11 | 2 (PERM-011 TW không gửi-tw cb_pd_tw_01, PERM-003 partial QTHT) | 0 | 6 (cần multi-role + cross-đơn vị state) | 3 (PERM-014/015 session mock, PERM-013 GV) | 0 |
| **TỔNG** | **74** | **10** | **1** | **49** | **13** | **1** |

**Conclusive ratio:** 11/74 = 14.9% (PASS + BUG/FAIL).
**Block ship?** Chỉ BUG-CT-GD2-001 (conflate `/start` validation) — workaround feasible (UI có thể fill placeholder soLieu).

## Findings tóm tắt

### Bug VALID (1)

| ID | Severity | Description | 2-source verify |
|---|---|---|---|
| BUG-CT-GD2-001 | Medium | POST `/api/v1/dot-bao-caos/{id}/start` (FR-XI-05a → DANG_LAP_BC) reject với `soLieuTongHop: {}` (empty) bằng ERR-VAL-XI-06-02 "Số liệu báo cáo chưa đầy đủ" — conflate validation FR-XI-06 (lưu số liệu) vào transition FR-XI-05a/06 step 1 | SRS srs-fr-15:1392 nói guard "Đợt đã hoàn chỉnh thông tin" về ĐỢT (TAO_DOT), không phải số liệu. SRS srs-fr-15:748 ERR-XI-06-01 fires tại bước 5 (lưu BC), không tại /start. **BE conflate 2 step.** |

### Gap / SPEC-CLARIFY phát sinh (2)

| ID | Description | Spec ref |
|---|---|---|
| GAP-CT-GD2-001 | Backend reject `soLieuTongHop: {}` empty với ERR-VAL-XI-06-02. Spec (SRS line 1392) chỉ nói guard "Đợt đã hoàn chỉnh thông tin" — không định nghĩa minimum số liệu cho /start. → Question: BE check non-empty object (any prop) hay validate schema chuẩn (cột bắt buộc 21a/21b)? | srs-fr-15:1392, 748 |
| GAP-CT-GD2-002 | Backend enforce **author-self-approve restriction** với ERR-PERM-XI-07a-04 "Người tạo không được phê duyệt chính bản ghi của mình" — KHÔNG có trong danh sách ERR FR-XI-07a (chỉ XI-07a-01/02/03). Đây là implicit SoD rule. → Question: BR/SRS có quy định SoD chính thức không? Nếu có, bổ sung ERR code list. | srs-fr-15:878-880 |

## Reports xuất

- `report-01-bat-dau-lap-bc/{Tcs,bug,seed,Gap}-report/` — 7 TC FR-XI-05a/06 step 1
- `report-02-lap-bao-cao-kq/`, `report-03..07/` — pending breakdown per-file
- `_session-2026-05-11/_phase_b_exec_summary.md` (file này)

## Ghi chú env

- **Session timeout:** ~1-2 phút (token revoke). Cần login lại liên tục — UI manual test phi hiệu quả.
- **Tab "Đợt báo cáo" UI:** Click tab thường xuyên trigger logout (auth-store clear) — chưa xác định root cause; nghi 1 API call trong tab response 401 → FE auto-logout. **→ OBS-CT-GD2-UI-001** chờ điều tra.
- **NotebookLM MCP:** Conflict launch với chrome-devtools MCP (Chrome instance shared). 2-source fallback grep SRS local.

---

*Generated 2026-05-11 14:25 (Asia/Bangkok), Phase B partial-execution due to env seed gap + session friction.*
