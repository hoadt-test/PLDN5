# Gap Report — 06-TC-tw-tong-hop-bc

## GAP-CT-GD2-010 — SPEC-CLARIFY cluster cho FR-XI-09

Cross-ref các SPEC-CLARIFY từ Phase A 06-TC-tw-tong-hop-bc.md vẫn open:

| ID | Câu hỏi |
|---|---|
| SPEC-CLARIFY-CT-GD2-04 | Schema versioning BC (WRN-XI-09-01) — định nghĩa "mẫu cũ" + cơ chế nhận diện |
| SPEC-CLARIFY-CT-GD2-05 | Auto-SUM tổng hợp TW — danh sách cột cần SUM + xử lý BC trùng kỳ + xử lý BC schema khác |
| SPEC-CLARIFY-CT-GD2-08 | Tổng hợp BC cross-kỳ — block hay cho phép |
| SPEC-CLARIFY-CT-GD2-09 | `loai` field gap entity BAO_CAO_CT_HTPL — SRS line 998 vs entity 1293-1300 |

→ Phase B re-run sau khi BA sign-off.

## GAP-CT-GD2-011 — Endpoint GET /dot-bao-caos/tong-hop response shape

Schema response (qua sample) trả flat array, không có meta.pagination → khó test BR-DATA-07 (pagination 20 default).

*Generated 2026-05-11.*
