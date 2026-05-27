# Execution Report — `01-TC-SLA.md` (FR-VIII-10)

> **Date:** 2026-05-07 · **TC count:** ~12 · **TC version:** v1.1 (SRS v3.1 sync)
> **App URL:** `/quan-tri/cau-hinh` Tab SLA

## Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-SLA-001 | ✅ PASS | Tab SLA load, 4 records (HOI_DAP/HO_SO_HT/HO_SO_TT/VU_VIEC) |
| TC-SLA-002 | ✅ PASS | Slider 3 vùng cảnh báo + hệ số quá hạn |
| TC-SLA-V31-01 | ❌ FAIL | **v3.1 BR-SLA-02:** Label "Bình thường" chưa đổi "Trong hạn" — BUG-SLA-001 |
| TC-SLA-INT-01 | 📭 SKIP | Cần seed NGAY_LE + tạo HSCT verify deadline calc |
| TC-SLA-Save | 📭 SKIP | Mutation save config |
| Other ~7 TC | 📭 SKIP | Mutation/snapshot rule/role permission |

## Bug

**BUG-SLA-001 (Medium VALID):** App SLA tab vẫn hiển thị label "Bình thường" cho vùng 0-50%. SRS v3.1 BR-SLA-02 đổi nhãn FE thành "Trong hạn" theo BA chốt 2026-05-04.
- **Status:** VALID per spec quote.
