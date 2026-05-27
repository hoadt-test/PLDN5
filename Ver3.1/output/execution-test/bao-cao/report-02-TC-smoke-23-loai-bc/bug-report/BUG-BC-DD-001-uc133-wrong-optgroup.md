# BUG-BC-DD-001 — UC133 BC Chất lượng đào tạo sai optgroup ("Đào tạo" thay vì "Đánh giá")

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — Spec mismatch — UX clarity |
| **Module** | FR-11 (W5.2 Báo cáo Thống kê) — SCR-IX-01 dropdown grouped |
| **TC liên quan** | TC-BC-SM-XC-01 |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1066-1067 (Mapping table) |

---

## Mô tả

Dropdown "Loại báo cáo" trên SCR-IX-01 phân loại UC133 BC Chất lượng đào tạo vào optgroup "**Đào tạo**". Per SRS srs-fr-11:1066-1067, UC133 phải thuộc optgroup "**Đánh giá**" (cùng với UC132 BC Đánh giá hiệu quả HTPL).

API `/api/v1/bao-cao/loai` returns:
```json
{"slug":"chat-luong-dao-tao","ucCode":"UC133","tenHienThi":"BC Chất lượng đào tạo","nhom":"Đào tạo", ...}
```

Per SRS Mapping table line 1066-1067:
| Optgroup | UC | Tên hiển thị |
|----------|-----|-------------|
| Đánh giá | UC132 | BC Đánh giá hiệu quả HTPL |
|  | UC133 | BC Chất lượng đào tạo |

→ UC133 thuộc nhóm "Đánh giá", không phải "Đào tạo".

---

## SRS NGUYÊN VĂN

**srs-fr-11:1066**: `**Đánh giá**` (header optgroup) `| UC132 | BC Đánh giá hiệu quả HTPL`

**srs-fr-11:1067**: `| | UC133 | BC Chất lượng đào tạo` (kế thừa optgroup "Đánh giá" ở dòng trên)

**NotebookLM verification**: Confirmed UC133 belongs to "Đánh giá" optgroup per SRS Mapping table.

---

## Reproduce

1. Login `cb_nv_tw_01`.
2. `/bao-cao` → click dropdown "Loại báo cáo" → scroll.
3. Observe: "Đào tạo" group contains 3 options:
   - BC Lớp đào tạo đang diễn ra (UC129)
   - BC Lớp đào tạo đã diễn ra (UC130)
   - **BC Chất lượng đào tạo (UC133)** ❌ should be in "Đánh giá"
4. "Đánh giá" group chỉ có 1 option (UC132), should have 2.

---

## Impact

- 🟡 UX: User tìm BC Chất lượng đào tạo trong "Đánh giá" theo SRS, không tìm thấy → cần scroll qua "Đào tạo".
- 🟡 Spec drift giữa BE config (`nhom: "Đào tạo"`) và SRS authoritative (Mapping table "Đánh giá").

---

## Suggested fix

BE config table `bao_cao_loai`: update record UC133 → `nhom: "Đánh giá"`. Verify dropdown re-render sau update.
