# TC Execution Report — 03-TC-cong-khai-thu-muc.md (FR-VII-03)

> **Phase B / W2.3 — File 03 (Công khai Thư mục)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS (functional) | 6 | 301, 302, 303, 304, 306, 308 |
| ❌ BUG | 2 | BUG-BM-FUNC-002 (ERR-CK-01 msg drift) · BUG-BM-FUNC-003 (WRN-CK-01 code drift) |
| ⏭️ DEFER | 3 | 305, 309 (cần mock Cổng PLQG fail/timeout), 307 (cần seed 105 record) |

**Conclusive: 6/9 (67%)** — Functional path 100% PASS. 2 BUG message/code drift.

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-301 | ✅ PASS | `POST /api/v1/thu-muc-bieu-maus/{id}/cong-khai` → 200. State NHAP→CONG_KHAI, syncStatus=SYNCED, lanSyncCuoi populated. BR-FLOW-07 (no PD) confirmed. |
| TC-BM-302 | ✅ PASS | `POST /{id}/an` → 200. State CONG_KHAI→AN, syncStatus=SYNCED. |
| TC-BM-303 | ✅ PASS | `?trangThai=CONG_KHAI` → returns only CONG_KHAI records. |
| TC-BM-304 | ⚠️ PARTIAL (functional PASS, message drift) | POST publish empty TM → 409, code `ERR-CK-01` ✅, msg **"Thư mục rỗng — không thể công khai khi chưa có biểu mẫu"**. SRS expects nguyên văn **"Thư mục chưa có biểu mẫu, không thể công khai"** → **BUG-BM-FUNC-002** (Low — drift wording). |
| TC-BM-305 | ⏭️ DEFER | Cần mock Cổng PLQG endpoint fail. KHÔNG test được trên staging — không có toggle network throttle ở backend. SPEC-CLARIFY-BM-15 vẫn pending BA verify rollback policy. |
| TC-BM-306 | ⚠️ PARTIAL (BUG code drift) | POST `/cong-khai` trên TM đã CONG_KHAI → 200 (idempotent), msg "Thư mục đã được công khai trước đó", warning code **`WRN-STATE-VII-94-04`**, warning msg **"Thư mục đã ở trạng thái công khai"** ✅ match SRS. SRS expects code **`WRN-CK-01`** → **BUG-BM-FUNC-003** (Medium — code naming convention drift, không phải business code SRS). |
| TC-BM-307 | ⏭️ DEFER | Cần seed 105 TM cùng đơn vị có ≥1 BM. Env hiện chỉ 13 TM. |
| TC-BM-308 | ✅ PASS | `POST /{id}/cong-khai` trên TM AN → 200, state AN→CONG_KHAI. SM-BIEUMAU transition verified. |
| TC-BM-309 | ⏭️ DEFER | Network timeout không thể test với client throttle (BE call outbound). SPEC-CLARIFY-BM-13. |

---

## BUG

### BUG-BM-FUNC-002 — ERR-CK-01 message drift (Low)
- **TC**: TC-BM-304
- **Spec (NotebookLM 2026-05-10 verified)**: SRS FR-VII-03 Error Handling row E1 — code `ERR-CK-01`, msg `"Thư mục chưa có biểu mẫu, không thể công khai"`.
- **Actual**: code `ERR-CK-01` ✅, msg `"Thư mục rỗng — không thể công khai khi chưa có biểu mẫu"`.
- **Severity**: Low (semantic equivalent, wording drift).
- **Repro**: `POST /api/v1/thu-muc-bieu-maus/{id_empty}/cong-khai` body `{}`.

### BUG-BM-FUNC-003 — WRN-CK-01 code drift (Medium)
- **TC**: TC-BM-306
- **Spec (NotebookLM verified)**: SRS FR-VII-03 Error Handling row E3 — code `WRN-CK-01`, msg `"Thư mục đã ở trạng thái công khai"`.
- **Actual**: code **`WRN-STATE-VII-94-04`**, msg `"Thư mục đã ở trạng thái công khai"` ✅ exact.
- **Severity**: Medium (business code mismatch — frontend test/i18n có thể không nhận diện code, dẫn tới UX khác expected).
- **Repro**: `POST /api/v1/thu-muc-bieu-maus/{id_already_cong_khai}/cong-khai` body `{}` → response trả `warning: "WRN-STATE-VII-94-04: ..."`.

---

## Coverage

- **BR**: BR-FLOW-05 (Cổng PLQG sync — verified syncStatus=SYNCED), BR-FLOW-07 (no PD step) ✅, BR-EC-19 (batch 100 boundary) — defer.
- **Error codes**: ERR-CK-01 ✅ (drift wording), ERR-CK-02 — defer (need mock), WRN-CK-01 ✅ functional, drift code.
- **SM-BIEUMAU**: NHAP→CONG_KHAI ✅, CONG_KHAI→AN ✅, AN→CONG_KHAI ✅. 3/3 transitions covered.
- **AC SRS**: 4/4 verified.
