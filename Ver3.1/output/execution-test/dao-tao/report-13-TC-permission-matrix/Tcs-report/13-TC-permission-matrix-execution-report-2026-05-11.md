# Execution Report — 13-TC-permission-matrix (B13)

> **Ngày**: 2026-05-11 · **TC file**: 17 TC · **Spec**: Cross BR-AUTH-01/05/08 + IDOR + cron actor

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 8 |
| 🔴 BUG VALID | 1 (BUG-PERM-001 Critical BR-AUTH-08 list leak) |
| 🟡 OBS | 1 |
| ⏸️ DEFERRED | 7 |
| **Total** | **17** |

## Test scenarios

| Scenario | Verdict | Note |
|----------|---------|------|
| cb_nv_tw_01 (TW + multi-role) thấy KH năm | ✅ PASS | 7 records TW+BN+DP descendants (BR-AUTH-04 cascade) |
| cb_nv_dp_01 (DP single-role) LIST KH năm | 🔴 BUG-PERM-001 | LIST trả 7 records TW+BN+DP (leak metadata). Detail/UPDATE/DELETE trả 403 (đúng). **LIST endpoint không enforce BR-AUTH-08** |
| cb_nv_dp_01 LIST CTĐT | ✅ PASS | 0 records (filter đúng) |
| cb_nv_dp_01 LIST KH | ✅ PASS | 0 records (filter đúng) |
| cb_nv_dp_01 READ chi tiết TW CTĐT | ✅ PASS | 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" |
| cb_nv_dp_01 READ chi tiết TW KH năm | ✅ PASS | 403 same |
| cb_nv_dp_01 UPDATE TW KH năm | ✅ PASS | 403 enforce |
| cb_nv_dp_01 DELETE TW KH năm | ✅ PASS | 403 enforce |
| cb_nv_dp_01 DELETE TW CTĐT | ✅ PASS | 403 enforce |
| BR-AUTH-05 self-approve enforce CTĐT | ✅ PASS | ERR-AUTH-III-02-03 |
| BR-AUTH-05 self-approve enforce KH | ✅ PASS | ERR-AUTH-III-15-03 |
| BR-AUTH-05 self-approve enforce KH năm | 🔴 BUG-FR03-AUTH-001 | KHÔNG enforce — đã log trong aggregate |
| BR-AUTH-05 self-reject enforce | 🔴 BUG-KH-003 + BUG-CTDT-001 | KHÔNG enforce trên reject (asymmetric SoD) |
| Withdraw — chỉ creator | ✅ PASS | ERR-AUTH-III-15-04 "Chi nguoi tao moi duoc rut ban nhap" |
| DN role sidebar / public view | ⏸️ DEFERRED | UI test |
| NHT cross-tenant FR-X.X | ⏸️ DEFERRED | role test |
| Cron actor (AT-01/AT-02) | ⏸️ DEFERRED | cần cron job mock |
| QTHT immutable audit | ⏸️ DEFERRED | qtht role test |

## 🔴 BUG-FR03-PERM-001 (Critical) — LIST KH năm leak cross-tenant metadata

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — BR-AUTH-08 violation (information disclosure) |
| **Module** | FR-III-14 GET /api/v1/ke-hoach-dao-taos |
| **Status** | OPEN VALID |
| **2-source** | ✅ srs-v3.5 line 5299 BR-AUTH-08 nguyên văn: "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột don_vi_id. Exception: QTHT — không scoped" |

**Steps**:
1. Login `cb_nv_dp_01` (CB_NV_DP, capDonVi=DP, donViId=...8002-000000000006)
2. GET `/api/v1/ke-hoach-dao-taos?pageSize=100`
3. **Expected**: chỉ records thuộc donViId = AG (cấp DP user). 0 records (env không có KH năm AG).
4. **Actual**: 7 records gồm 3 donVi (TW BTP / BN BTC / DP STP Bắc Giang) — KHÔNG thuộc cấp DP user.

**Cross-validation**: CTĐT + KH list endpoints filter đúng (0 records cho cùng user). KH năm endpoint **bỏ filter**.

**Impact**:
- IDOR-like enumeration: DP user thấy danh sách KH năm các cấp khác (mã, tên, năm, ngân sách, trạng thái)
- Có thể leak chiến lược ngân sách + thời gian KH năm của TW/BN/DP khác
- Detail/UPDATE/DELETE đã enforce 403 → không thao tác trực tiếp được, nhưng metadata vẫn leak

**Suggested fix**: BE thêm filter `WHERE don_vi_id IN (descendants_of_user.don_vi_id)` trên LIST endpoint, đồng bộ với CTĐT/KH list.

---

## 🟡 OBS-PERM-001 — Multi-role residue cb_nv_tw_01 QA_VT_DEL_TEST_R7

cb_nv_tw_01 có role `QA_VT_DEL_TEST_R7` không nằm trong DM Vai trò chính thức. Memory note đã flag từ trước. Có thể grant cross-tenant DELETE đặc biệt (đã verified trong B2 DELETE DP CTĐT thành công). **Re-seed clean DB cần thiết**.

---

## DEFERRED
- DN role test (cần dn_01 login flow + chuyên trang)
- NHT FR-X.X cross-tenant
- Cron AT-01/AT-02 actor audit
- QTHT immutable audit lookup qua FR-10 W1.1
- BR-AUTH-11 DN filter
- BR-AUTH-12 QTHT dual control
- TC permission-test idempotency
