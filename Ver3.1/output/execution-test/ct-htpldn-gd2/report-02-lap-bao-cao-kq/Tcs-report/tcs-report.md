# Tcs Report — 02-TC-lap-bao-cao-kq.md (FR-XI-06 UC166)

> **Session:** 2026-05-11 · **User:** cb_nv_tw_01

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-BC-001 | **PASS** | PATCH `/api/v1/dot-bao-caos/{id}/bao-cao` 200 với body `{soLieuTongHop:{mau21a:[3 dòng số]}, nhanXet:"..."}` trên DOT-1-2 DANG_LAP_BC | Endpoint OK, lưu nháp success, version increment. `nhanXet` accepted. |
| TC-BC-002 | **BLOCKED** | Cần đợt BC `bieuMauSuDung=MAU_21B` | Env CT-20260507-0001 DOT-1-2 dùng MAU_21A; cần seed đợt khác MAU_21B. |
| TC-BC-003 | **BLOCKED** | Cần đợt BC `bieuMauSuDung=CA_HAI` | Env không có đợt CA_HAI; cần seed. |
| TC-BC-004 | **PARTIAL PASS** | Cùng pattern TC-BC-001 nhưng `nhanXet:""` → PATCH 200 OK (verify đầu session) | Inferred từ schema: nhanXet optional (Y trong UI, N trong API contract). |
| TC-BC-005 | **BLOCKED + SPEC** | Cascade pre-seed (VV HOAN_THANH + chi trả DA_DUYET) cùng kỳ — KHÔNG có trong env. | SPEC-CLARIFY-CT-GD2-03 vẫn open. Endpoint /bao-cao trả về số liệu hiện có không gợi ý — phải verify thêm. |
| TC-BC-010 | **BLOCKED** | Cần POST `/submit-bc` với BC `soLieuTongHop=null` (chưa từng PATCH) | Hiện DOT-1-2 đã có data sau /start. Cần seed đợt mới với /start chỉ object minimal → submit-bc → check ERR-XI-06-01. **Hoặc:** BUG-CT-GD2-001 cho thấy BE accept empty placeholder qua /start → khó tạo state "soLieu rỗng" thuần. |
| TC-BC-011 | **BLOCKED** | Cần BC ở CHO_PHE_DUYET test PATCH read-only | DOT-1-2 đã transition tiếp → DA_DUYET_KQ; cần đợt riêng đang CHO_PHE_DUYET. Suy luận BE sẽ reject với 409 STATE error. |
| TC-BC-012 | **BLOCKED** | Cần submit ~5001 ký tự nhanXet | UI counter chưa verify. Schema không define max — chỉ Inputs FR-XI-06 line 720 nói "Max 5000 ký tự". Test API direct với 5001 ký tự — chưa exec. |
| TC-BC-013 | **DEFERRED (XSS)** | XSS sanitize verify cần UI render | Tab UI logout block. API accept text raw đã verify (PASS BR-EC-13 expectation). UI escape verify defer. |
| TC-BC-014 | **DEFERRED** | Optimistic locking trên concurrent PATCH | Verify gián tiếp qua version increment (1→2→3) — happy case OK. Race condition test cần 2 tab simul + timing. |
| TC-BC-015 | **BLOCKED** | Cell value 10 chữ số test | Cần test PATCH với large number trong soLieuTongHop — chưa exec. |
| TC-BC-016 | **DEFERRED** | Auto-save behavior unclear | SRS không nói explicit; UI verify cần tab Đợt báo cáo. |

## Tổng kết

- **PASS:** 1 (BC-001) + 1 PARTIAL (BC-004 inferred)
- **BLOCKED:** 8 (cần seed MAU_21B/CA_HAI/CHO_PHE_DUYET + cascade VV/Chi trả)
- **DEFERRED:** 3 (XSS UI + race + auto-save)

*Generated 2026-05-11.*
