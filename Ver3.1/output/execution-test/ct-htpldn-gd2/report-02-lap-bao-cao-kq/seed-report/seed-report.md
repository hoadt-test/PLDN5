# Seed Report — 02-TC-lap-bao-cao-kq

## Cần seed

| Seed | TC ảnh hưởng | Đề xuất |
|---|---|---|
| Đợt BC `bieuMauSuDung=MAU_21B` ở DANG_LAP_BC | TC-BC-002 | Tạo đợt mới trên CT bất kỳ với MAU_21B (chưa được test trong env). |
| Đợt BC `bieuMauSuDung=CA_HAI` ở DANG_LAP_BC | TC-BC-003 | Tạo đợt mới với bieuMauSuDung=CA_HAI. |
| Đợt BC ở CHO_PHE_DUYET (form read-only) | TC-BC-011 | Submit-bc 1 đợt mới + KHÔNG approve để giữ ở CHO_PHE_DUYET. |
| Pre-seed VV HOAN_THANH cùng kỳ + Chi trả DA_DUYET | TC-BC-005 cascade | Cần W3.2 + W4.2 cascade (todo.md note line 493). |
| BC empty `soLieuTongHop=null` để test ERR-XI-06-01 | TC-BC-010 | **Phụ thuộc BUG-CT-GD2-001 fix** — sau khi /start chấp nhận empty, đẩy submit-bc với null soLieu. |

## Seed reusable

- **DOT-1-2** đã transition DANG_LAP_BC → CHO_DUYET_KQ → DA_DUYET_KQ. Không sử dụng cho file 02 tiếp được.
- **DOT-4-2** (CT-20260508-0001) còn ở DANG_LAP_BC — reusable cho test PATCH /bao-cao thêm.

*Generated 2026-05-11.*
