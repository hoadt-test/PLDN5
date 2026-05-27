# Gap Report — FR-14 / Tìm kiếm HĐ (file 05)

**Run date**: 2026-05-11

## SPEC-CLARIFY active

| Code | Subject | Status |
|------|---------|--------|
| SPEC-CLARIFY-HDTV-04 | Lọc khoảng ngày theo field nào (`thoi_han_bat_dau` / `ngay_ky` / `created_at`)? Quote `[GAP-X.3-03]` SRS line 246. | pending BA |
| SPEC-CLARIFY-HDTV-collation | Keyword Unicode (tiếng Việt dấu) — full-text strict vs collation tiếng Việt? | pending BA |

## DROPPED

- **DROP-HDTK-EMPTY-MSG**: wording UI "Không có hợp đồng tư vấn nào phù hợp." vs TC "Không tìm thấy hợp đồng phù hợp" — nghĩa tương đương, PASS per memory rule i18n.

## Pending re-test scope

- TC-HDTK-002, 021 sau khi BUG-HDTK-001 (TVV filter missing) được fix.
- TC-HDTK-003, 010, 020, 022, 025 sau khi seed đủ data + switch role được.

*Generated 2026-05-11*
