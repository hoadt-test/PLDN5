# Execution Report — 07-TC-permission-matrix

**Date:** 2026-05-11
**Module:** FR-08 — Cross BR-AUTH-01/05/08 + BR-FLOW-04 + BR-NOTIF-01 + audit immutability
**Total TC source:** 16

## Summary

| Status | Count |
|---|---|
| ⏸️ DEFERRED ALL | 16 |

## DEFERRED — multi-role chain

16 TC permission matrix yêu cầu chain test với 11 role × scope (TW/BN/ĐP) — không khả thi trong session này do:
1. **Rate limit 429** chặn re-login đa role (đã ghi env issue session B1)
2. **Auto-logout 5-7 phút** giới hạn span test multi-role
3. Cần đợt state khác nhau (LAP_KE_HOACH, PHAN_CONG, CHO_DUYET_PC, THUC_HIEN, BAO_CAO, CHO_PHE_DUYET, HOAN_THANH) — phụ thuộc B1→B5 chain

## Account matrix needed (Round 2)

| Test | Account |
|---|---|
| BR-AUTH-08 scope filter | cb_nv_tw_01, cb_nv_bn_01, cb_nv_dp_01 — verify đợt scope khác không hiển thị |
| BR-AUTH-05 same-level approval | cb_pd_tw_01 duyệt PC TW / cb_pd_bn_01 duyệt PC BN — cross block |
| BR-NOTIF-01 notification | cg_01..cg_03 (CG inbox sau phân công) |
| Audit immutability | All — verify audit log không cho edit/delete |
| QTHT read-all | qtht_01 — verify chỉ READ không CRUD |

## Findings từ session B1

Đã observe BUG-DG-KH-001 + 002 + 003 + 004 trong B1 affect permission matrix (form thiếu field block scope test). Permission test riêng chưa thực hiện được trong session do role chain dependency.

## Round 2 plan

1. Hoàn thành chain B1→B5 trước
2. Multi-role test theo Permission Matrix 16 cells trong file 07
3. Verify per cell: VIEW (own/cross) / CREATE / UPDATE / DELETE / DUYET / TU_CHOI / TRINH theo BR-AUTH-01/05/08
