# BUG-BC-EXP-001 — `maxRows: 50000` vi phạm BR-DATA-06 formal §6 (cap 10,000)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Spec violation |
| **Module** | FR-11 (W5.2 Báo cáo Thống kê) — Export config trên TOÀN BỘ 23 BC |
| **TC liên quan** | TC-BC-EXP-004, TC-BC-EXP-005, TC-BC-EXP-006, TC-BC-EXP-013 |
| **Status** | OPEN (NEW Phase B 2026-05-11) — SPEC-CLARIFY-BC-01 verify path RESOLVED |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1270-1274 (BR-DATA-06 formal) + Codex F-01 prior review |

---

## Mô tả

API GET `/api/v1/bao-cao/loai` (200) trả về metadata cho 23 BC, **mỗi BC** đều có `maxRows: 50000`:

```json
{
  "data": [
    {"slug":"hoi-dap", "ucCode":"UC124", ..., "maxRows": 50000},
    {"slug":"vu-viec-tiep-nhan", "ucCode":"UC125", ..., "maxRows": 50000},
    ... (23 entries total, all maxRows=50000) ...
  ]
}
```

Cấu hình `maxRows: 50000` mâu thuẫn với BR-DATA-06 formal §6 (srs-fr-11:1270-1274) cap **10,000 rows**.

---

## SRS NGUYÊN VĂN

**SRS srs-fr-11:1270-1274** (BR-DATA-06 formal):

| ID | Phát biểu quy tắc | Nguồn | Áp dụng | Ngoại lệ | Kiểm chứng |
|----|------------------|-------|---------|----------|------------|
| BR-DATA-06 | **Export Excel max 10,000 rows/file** | PRD, NĐ69/2024 | Toàn bộ FR-IX | — | Test xuất > 10K cảnh báo |

**SRS srs-fr-11:85** (TPL-REPORT-FULL Bước 9 inline — mâu thuẫn): "Max 50.000 dòng xuất; nếu vượt: cảnh báo + xuất 50.000 dòng đầu"

**SPEC-CLARIFY-BC-01 (per Codex F-01 + plan)**: BR formal §6 line 1274 quy định cap **10,000 rows** (authoritative). TPL inline line 85 + 112 nói "50.000 dòng" — mâu thuẫn cần BA xác nhận update TPL về 10K hoặc nâng BR. **Default test: 10K theo BR formal** (rule BR formal §6 authoritative hơn TPL inline). Memory rule "UI vs business → theo business" **KHÔNG áp dụng** đây (đây là TPL inline vs BR formal, không phải UI vs business).

---

## Reproduce

1. Login `cb_nv_tw_01`.
2. DevTools Console: `fetch('/api/v1/bao-cao/loai', {credentials:'include'}).then(r=>r.json()).then(d => console.log(d.data.map(x=>x.maxRows)))`
3. Observe: All 23 entries return `50000`.

---

## Impact

- 🔴 Vi phạm BR-DATA-06 formal — quy tắc nghiệp vụ bắt buộc.
- 🔴 Export file Excel/PDF có thể vượt cap 10K → vi phạm performance / TT17/2025 cap.
- ⚠️ Cần BA chốt: (a) sửa BE config về 10K, hoặc (b) update BR-DATA-06 formal về 50K + update SRS.

---

## Suggested fix

**Option A (BR formal authoritative)**: BE config `maxRows: 10000` cho 23 BC. Update WRN-RPT-01 text về "vượt 10,000 dòng".

**Option B (BA chốt update BR)**: Update srs-fr-11:1274 BR-DATA-06 cap 50K + update srs-v3.md master BR-DATA-06. Đồng thời update TPL line 85,112 confirm 50K.

→ **Pending BA escalation** (SPEC-CLARIFY-BC-01 RE-OPEN).
