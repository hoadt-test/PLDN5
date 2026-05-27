# Gap Report — B2 FR-X1-02 Tìm kiếm TVCS

**Ngày:** 2026-05-11

## SPEC-CLARIFY (4)

- **SPEC-CLARIFY-TVCS-TK-01:** Whitespace handling (search="     " trim policy). UI hiện trim → empty → trả full list. SRS không quote explicit. Pending BA.
- **SPEC-CLARIFY-TVCS-TK-02:** Deep page beyond range (page=99999) auto-clamp last page hay return empty array. UI hiện return empty []. SRS không quote.
- **SPEC-CLARIFY-TVCS-TK-03:** Filter persist across tab switches. SRS không quote. UI behavior chưa verify.
- **SPEC-CLARIFY-TVCS-TK-04:** Empty result UI message khác empty list initial. Cần UI verify nguyên văn "Không tìm thấy nội dung tư vấn phù hợp" (INF-TVCS-TK-01).

## DEFERRED (3 UI-required)

- TK-011: date inverse inline error wording
- TK-015: Export Excel 10k cap behavior
- TK-019: filter state persistence across tab

## BLOCKED (1)

- TK-014: BR-AUTH-08 cross-unit isolation — cần switch login cb_nv_dp_01 (role test). Defer for future session với role rotation.

## API contract differences (per memory `feedback_ui_pass_enough_api_contract.md`)

UI uses different param names than SRS:
| SRS quote | API actual |
|---|---|
| tu_khoa | search |
| chuyen_gia_id | chuyenGiaId |
| linh_vuc_id | linhVucId |
| trang_thai | trangThai |
| tu_ngay/den_ngay | tuNgay/denNgay |
| page_size | pageSize |

Naming convention diff acceptable per memory rule (UI tiếng Việt + functional working → PASS).

## ERR codes

SRS quote ERR-TVCS-TK-01 cho tu_ngay > den_ngay. UI thực tế dùng ERR-VAL-SYS-00-01 generic validation code. Per `feedback_ui_pass_enough_api_contract.md` — error code naming diff acceptable.
