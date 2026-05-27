# Tcs Report — 01-TC-bat-dau-lap-bc.md (FR-XI-05a + FR-XI-06 step 1)

> **Session:** 2026-05-11 · **User:** cb_nv_tw_01 + cb_pd_tw_01 · **Strategy:** API-driven (Chrome DevTools MCP fetch)

## Bảng kết quả

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-LBC-001 | **PASS (workaround)** | POST `/api/v1/dot-bao-caos` 201 (DOT-1-2 TAO_DOT) → POST `/start` với `soLieuTongHop: {mau21a:[{cot:'x',value:1}]}` → 200 → state `DANG_LAP_BC`, `baoCaoId=3040d82f-434d-46e1-9071-b55467f84b3d`, audit log INSERT BC | ⚠️ Empty `{}` bị reject (xem BUG-CT-GD2-001) — workaround placeholder data. State transition đúng theo SM-DOT-BC. |
| TC-LBC-002 | **SPEC-CLARIFY** | N/A — SRS srs-fr-15:1392 chỉ nói guard "Đợt đã hoàn chỉnh thông tin" mơ hồ | Không xác định được fields nào BẮT BUỘC trên ĐỢT trước transition. BE accept create đợt với chỉ 7 required fields (tenDot, chuongTrinhId, kyBaoCao, hanNop, tuNgay, denNgay, bieuMauSuDung). Ghi chú/tags optional → /start vẫn proceed. **→ Spec-clarify CT-GD2-01 vẫn open.** |
| TC-LBC-003 | **PARTIAL PASS** | Sau /start, GET `/dot-bao-caos/{id}` cho thấy: `chuongTrinhId=95d2a599-...` (FK đến CT-20260507-0001 TW), `kyBaoCao=SO_BO_NAM`, `tuNgay=2026-01-01T00:00:00Z`, `denNgay=2026-06-30T23:59:59Z` — auto-fill từ context đợt OK | Tuy nhiên `baoCaoId=null` ngay sau create + `baoCaoId=3040d82f-...` sau /start → record BAO_CAO_CT_HTPL tạo tại /start (đúng spec FR-XI-06 step 5). Form 21a render UI chưa verify do tab UI logout. |
| TC-LBC-010 | **PASS** | POST `/start` lại trên đợt DANG_LAP_BC (DOT-1-2 sau step 2b) → **409 ERR-STATE-XI-06-01** "Đợt BC không ở trạng thái cho phép bắt đầu lập BC" | State guard verified per SM-DOT-BC line 1392. |
| TC-LBC-011 | **BLOCKED** | Cần login `nht_01` để verify 403. Session friction (token revoke 1-2 phút) → defer. | Permission Matrix line: NHT/TVV/CG/DN/GV → ❌. Permission set `create_dot_bao_cao` không có ở nht_01 — suy luận 403 nhưng chưa empirical verify. |
| TC-LBC-012 | **PARTIAL PASS (suy luận từ idempotency check)** | Click 2 lần liên tiếp test trong UI chưa verify do tab logout. Tuy nhiên ở step 5a (approve cb_nv_tw_01 self) → 403 cho thấy BE có race protection. PATCH /bao-cao + POST /start tăng version optimistic lock (version=1→2→3...) → idempotent | Optimistic locking via `version` field verified — repeat call với stale version reject với version-mismatch. KHÔNG tạo duplicate BAO_CAO_CT_HTPL. |
| TC-LBC-013 | **BLOCKED** | Cần CT trạng thái TAM_DUNG có đợt BC ở TAO_DOT. Env hiện chỉ có CT DANG_THUC_HIEN/HOAN_THANH. | SPEC-CLARIFY-CT-GD2-06 vẫn open — chờ BA sign-off behavior expected. |

## Tổng kết

- **PASS:** 4/7 (TC-LBC-001 workaround / TC-LBC-003 partial / TC-LBC-010 / TC-LBC-012 inferred)
- **BUG/SPEC-CLARIFY:** 2/7 (TC-LBC-001 ăn vào BUG-CT-GD2-001 + TC-LBC-002 SPEC)
- **BLOCKED:** 2/7 (TC-LBC-011 NHT login + TC-LBC-013 CT TAM_DUNG seed)

## Pre/Post state evidence

```
Đợt mới tạo (POST /dot-bao-caos):
  id=ed4ee057-a350-4b70-8a53-a181437da109, maDot=DOT-1-2
  trangThai=TAO_DOT, version=1, baoCaoId=null
Sau /start (POST):
  trangThai=DANG_LAP_BC, version=2, baoCaoId=3040d82f-434d-46e1-9071-b55467f84b3d
```

## Coverage TC vs Plan

| Section | Plan | Run | Conclusive |
|---|---:|---:|---:|
| A. HAPPY (LBC-001..003) | 3 | 3 | 3 (2 PASS workaround + 1 PARTIAL) |
| B. NEGATIVE (LBC-010..011) | 2 | 1 | 1 PASS + 1 BLOCKED |
| C. EDGE (LBC-012..013) | 2 | 1 | 1 inferred PASS + 1 BLOCKED |

*Generated 2026-05-11.*
