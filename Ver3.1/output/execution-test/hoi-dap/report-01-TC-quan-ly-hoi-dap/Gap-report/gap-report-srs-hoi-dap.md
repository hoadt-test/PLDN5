# Gap Report — File 01 Quản lý Hỏi đáp (FR-II-01)

> **Ngày**: 2026-05-10

---

## 1. SPEC-CLARIFY mới phát sinh từ Phase B

| ID | Question to BA | Source |
|----|----------------|--------|
| SPEC-CLARIFY-HD-12 | UI form upload accept ".doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif" — SRS line 106 chỉ "doc/docx/xls/xlsx/pdf". BA confirm: UI có cho phép image formats? | OBS-HD-001 |
| SPEC-CLARIFY-HD-13 | Form drawer có thêm field "Ghi chú" (textarea 0/2000) không có trong SRS Inputs FR-II-01 — thuộc field nào trong entity HOI_DAP? | UI vs SRS gap |

## 2. Reasoning — Bug bị loại sau 2-source check

(Không có — toàn bộ findings đều VALID hoặc GAP cần BA clarify.)

## 3. Test execution gaps (env constraints)

| Constraint | Impact | Workaround |
|------------|--------|------------|
| Env không có CONG_KHAI record | Block TC-HD-104 (xóa cấm) + TC-PD-022/023 (hủy CK) | Mock API Cổng PLQG hoặc seed manual qua test endpoint |
| Env không có CHO_PHE_DUYET record | Block TC-PD-001/010/011 (phê duyệt/từ chối) | Run TC-PH-005 trước (auto-transition CHO_PHE_DUYET) |
| Env chỉ 19 records, không 10K | Block TC-HD-105 (export warning) + TC-HD-211 (Excel structure verify) | Bulk SQL seed |
| MCP combobox click không reliable (cần evaluate_script wrapper) | Slow MCP execution 5x slower | Document trong memory cho future sessions |
| Session expiry sau ~10 phút idle | Phải re-login + OTP 666666 lặp lại | Auto-relogin script |

## 4. Cross-FR test gaps

| Gap | TC blocked | Cách unblock |
|-----|------------|--------------|
| TVN_BRIDGE escalate (cần FR-13 record với TU_VAN_NHANH gốc) | TC-HDTK-003 verify badge "Từ Tư vấn nhanh" | Tested ở W3.4 KH (Khảo sát) hoặc cần FR-13 Phase B chạy trước |
| MAU_PHAN_HOI dropdown 2-tầng Mô hình B | TC-PH-007 (FR-II-07) — cần seed 3 mẫu TW + 2 mẫu DP_RIENG (Sở TP AG) + 1 BN | Cần seed qua FR-10 QTHT MH-10.7 trước |

---

*Generated 2026-05-10 — Gap report file 01*
