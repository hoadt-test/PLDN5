# Audit Findings — Test Plans vs SRS (2026-04-21)

> **Ngữ cảnh:** Sau khi phát hiện BUG-DM-001 là do QA tự suy luận trái SRS, audit 5 test plan hiện có để xác định có test plan nào tương tự (QA tự thêm "KHÔNG áp dụng BR-X" hoặc bỏ sót BR cross-cutting so với [SRS Phụ lục B](../../../../../input/srs-v3/srs-v3.md) line 3939-4088).
>
> **Phương pháp:** Grep pattern `BR-DATA-06|Xuất Excel|KHÔNG áp dụng|KHÔNG có|Ngoại lệ` trên toàn bộ `00-test-plan-overview.md`, đối chiếu §2.1 BR table + §2.4 UI Layout.
>
> **Ngày audit:** 2026-04-21
> **Người audit:** QA Automation (Claude Code) + review

---

## Tóm tắt kết quả

| # | Test plan | Verdict | Action |
|---|-----------|---------|--------|
| 1 | [QTHT/DM_dung-chung](../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) | ❌ CONFIRMED SAI | ✅ **Đã fix** line 48 + 78 (2026-04-21) |
| 2 | [QTHT/Tai-khoan-phan-quyen](../test-cases/QTHT/Tai-khoan-phan-quyen/00-test-plan-overview.md) | ⚠️ Gap traceability | ☐ Thêm BR-DATA-06 vào §2.1 |
| 3 | [QTHT/Cau-hinh-he-thong](../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md) | ⚠️ Cần BA confirm | ☐ BA confirm module có phải list-CRUD không |
| 4 | [QTHT/Nhat-ky-he-thong](../test-cases/QTHT/Nhat-ky-he-thong/00-test-plan-overview.md) | ✅ OK | — |
| 5 | [hoi-dap](../test-cases/hoi-dap/00-test-plan-overview.md) | ✅ OK | — |

---

## Chi tiết

### ⚠️ #1 — DM_dung-chung (đã fix)

**Phát hiện trước fix:**

| Dòng | Claim | Vấn đề |
|------|-------|--------|
| [line 48](../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md#L48) | `BR-DATA-06 (KHÔNG áp dụng cho SCR-VIII-01)` | Annotation không có trong SRS |
| [line 78](../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md#L78) | `**KHÔNG có**: Import/Export trên UI` | Tự suy luận từ SCR-VIII-01 UI spec thiếu component |

**Hậu quả:** BUG-DM-001 (Major/P1) được log trong session 2026-04-20 về nút [Xuất Excel]. Dev feedback 2026-04-21 reject — SRS BR-DATA-06 (§3977) áp dụng SCR-VIII-01.

**Fix đã thực hiện 2026-04-21:**
- Line 48: thay annotation sai bằng quote SRS chính thức
- Line 78: xóa claim "KHÔNG có Export", thêm nút [Xuất Excel] + note fix reason
- Pending: bổ sung 5 TC Export (happy/permission/10k boundary/filter-aware/security) vào [01-TC-TPL-CRUD-chung.md](../test-cases/QTHT/DM_dung-chung/01-TC-TPL-CRUD-chung.md)

---

### ⚠️ #2 — Tai-khoan-phan-quyen (gap traceability)

**Phát hiện:**

- §2.1 BR table (line 46-49) liệt kê BR-DATA-01, BR-DATA-05, BR-EC-01 — **KHÔNG có BR-DATA-06**.
- Nhưng [02-TC-quan-ly-tai-khoan.md TC-TK-038](../test-cases/QTHT/Tai-khoan-phan-quyen/02-TC-quan-ly-tai-khoan.md) có TC "Xuất danh sách tài khoản ra Excel" với `BR-DATA-06` ref.

**Verdict:** Không sai về functional (TC có), chỉ là **gap traceability** — BR-DATA-06 không list trong §2.1 làm QA khác khó tra.

**Recommended fix:** Thêm dòng vào §2.1 BR table:

```markdown
| BR-DATA-06 | Mọi danh sách có xuất Excel. Max 10,000 rows/file | srs-v3.md:3977 — áp dụng SCR-VIII-03 (danh sách tài khoản). Không có ngoại lệ SRS cho module này | TC-TK-038 |
```

**Severity:** Low — không gây hậu quả execution, chỉ cosmetic / consistency.

---

### ⚠️ #3 — Cau-hinh-he-thong (cần BA confirm)

**Phát hiện:**

- §2.1 BR table (line 35-43) KHÔNG mention BR-DATA-06 và BR-DATA-01.
- Module gồm 4 tab CRUD: CAU_HINH_SLA, CAU_HINH_PHAN_CONG, MAU_PHAN_HOI, QUY_TRINH_HO_TRO.
- [line 48](../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md#L48): "KHÔNG có modal confirm khi lưu thay đổi SLA/Quy trình" — là UX pattern description, không phải BR exception, **có thể OK**.
- Line 80-82: "Không có cảnh báo unsaved changes / auto-save / nút Hủy-Reset trên Tab 1, 2" — UX behavior, cần SRS backing.

**Câu hỏi cần BA trả lời:**

1. BR-DATA-06 Export Excel: có áp dụng cho các tab cấu hình không? (tab dạng list cấu hình SLA có thể cần export)
2. BR-DATA-01 Soft delete: các entity CAU_HINH_* có soft delete không? (thường config có soft delete để history)
3. UX claim "không có cảnh báo unsaved changes" có SRS line backup không?

**Severity:** Medium — nếu tester theo test plan này mà dev thực tế có các feature trên → tương tự BUG-DM-001 có thể lặp lại.

**Recommended fix:** QA mở 3 SPEC-CLARIFY ticket gửi BA. Tạm hold execution tests liên quan cho đến khi BA confirm.

---

### ✅ #4 — Nhat-ky-he-thong

**Audit kết quả:**

- §2.1 BR: có BR-DATA-05 (audit immutable), **BR-DATA-06** (Excel 50k), BR-AUTH-08 (permission QTHT only).
- §2.4 UI: có nút [Xuất Excel] đúng spec.
- Line 163 "Read-only: KHÔNG có CRUD" — đúng SRS vì AUDIT_LOG là immutable theo BR-DATA-05 + entity spec §3.4.

**Verdict:** OK, không có gap.

---

### ✅ #5 — hoi-dap

**Audit kết quả:**

- §2.4 UI [line 40](../test-cases/hoi-dap/00-test-plan-overview.md#L40): có `[Xuất Excel]` trong Toolbar.
- §2.1 BR table (77-88): có BR-DATA-01 (soft delete), BR-DATA-05 (audit), BR-EC-01 (optimistic).
- Line 225 "KHÔNG có Từ chối hàng loạt" — đúng SRS: BR-FLOW-02 ghi "Từ chối phải từng bản ghi (yêu cầu lý do)" là ngoại lệ chính thức.

**Verdict:** OK.

---

## Pattern phát hiện

### Good patterns (3/5)
- hoi-dap + Nhat-ky + DM_dung-chung (2 đầu): §2.4 UI Layout explicit list nút [Xuất Excel]
- Nhat-ky: audit §2.1 có ngoại lệ BR-DATA-05 đúng quote SRS cho module AUDIT_LOG

### Anti-patterns (2/5)
- **DM_dung-chung**: Tự thêm "KHÔNG áp dụng" không có SRS backing → đã fix
- **Tai-khoan + Cau-hinh**: Bỏ sót BR cross-cutting khỏi §2.1 (gap traceability) → cần bổ sung

---

## Recommendations

### Ngắn hạn (1-2 ngày)
1. ✅ DM_dung-chung: đã fix (done)
2. ☐ Tai-khoan: thêm BR-DATA-06 vào §2.1 (1 dòng, ~5 phút)
3. ☐ Cau-hinh: gửi 3 SPEC-CLARIFY ticket BA
4. ☐ Bổ sung 5 TC Export cho DM_dung-chung (1 giờ)

### Dài hạn (áp dụng cho 11 module sắp viết)
- Dùng template [output/template/test-plan-overview-template.md](../template/test-plan-overview-template.md) — đã có section §2.1 với cột "Ngoại lệ SRS-quoted" ép structure đúng
- Follow [scaling-test-strategy.md §4.1 Bước 3](../../../../scaling-test-strategy.md) + BA sign-off trước khi finalize mỗi test plan
- Re-run audit này định kỳ (mỗi khi add module mới) để phát hiện drift

---

## Next audit

Khi SRS có update major (vd srs-v4.md), hoặc sau 6 tháng (whichever đến trước), chạy lại audit này để check:
- BR mới trong SRS có được reflect vào các test plan liên quan không?
- BR cũ có deprecated không?
- Có test plan nào drift khỏi checklist không?

---

*Audit generated: 2026-04-21 | Tool: Grep + manual review | Based on lessons từ BUG-DM-001*
