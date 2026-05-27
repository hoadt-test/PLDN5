# Gap Report — 02-TC-lap-bao-cao-kq

## GAP-CT-GD2-004 — Gợi ý số liệu mapping chưa định nghĩa

| | |
|---|---|
| **TC liên quan** | TC-BC-005 |
| **Spec ref** | srs-fr-15:728 "Gợi ý số liệu từ dữ liệu hệ thống (đếm VV, tổng chi phí...)" |

**Câu hỏi BA:** Cột nào lấy từ entity nào?
- Cột "Số DN tham gia tư vấn" = COUNT distinct DN trong VV_HSPL/CT? Hay từ HSPL?
- Cột "Tổng chi phí" = SUM(HSCT.tong_chi_phi WHERE state=DA_DUYET)? Phạm vi theo CT hay đơn vị?

Hiện endpoint PATCH `/bao-cao` không return gợi ý — chỉ accept số liệu CB NV nhập. UI có endpoint riêng `/dot-bao-caos/{id}/goi-y-so-lieu` hay không?

→ SPEC-CLARIFY-CT-GD2-03 vẫn open.

---

## GAP-CT-GD2-005 — Max length nhanXet không enforce ở schema

| | |
|---|---|
| **TC liên quan** | TC-BC-012 |
| **Spec ref** | srs-fr-15:720 (Input field `nhan_xet` "Max 5000 ký tự") |

OpenAPI schema `UpdateSoLieuDto.nhanXet` chỉ định `type: string` — KHÔNG có maxLength constraint. Test với 5001 ký tự cần chạy để verify BE truncate / reject / silent persist.

---

*Generated 2026-05-11.*
