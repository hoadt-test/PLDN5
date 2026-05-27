# Seed Report — 01-TC-bat-dau-lap-bc

## Cần seed nhưng env không có

| Seed | TC ảnh hưởng | Lý do block | Đề xuất |
|---|---|---|---|
| CT TAM_DUNG có đợt BC TAO_DOT | TC-LBC-013 | Env không có CT TAM_DUNG | Dev seed: tạo CT mới → submit → approve → publish → activate → tạo đợt → pause CT. Workaround: bỏ TC này hoặc query NotebookLM/BA xác nhận expected behavior nếu seed effort cao. |
| Đợt BC ở TAO_DOT cho cb_nv_dp_01 / cb_nv_bn_01 | TC-LBC-003 (đa cấp scope) | Hiện chỉ có CT TW có đợt mới tạo session này | Login cb_nv_dp_01, tạo đợt BC trên CT-20260508-0005 (ĐP AG) kỳ SO_BO_NAM hoặc TRON_NAM (chưa có đợt). |
| Login NHT/TVV/CG/DN/GV cùng session để test 403 | TC-LBC-011 + TC-PERM-010 | Session token revoke ngắn → switch role costly | Batch test: với mỗi role, login fresh tab → call API → record response. Đề xuất script tự động. |

## Seed đã thực hiện trong session

- **DOT-1-2:** `ed4ee057-a350-4b70-8a53-a181437da109`, CT-20260507-0001 TW, kỳ SO_BO_NAM, MAU_21A, từ 2026-01-01 đến 2026-06-30, hạn nộp 2026-12-31.
  - Lifecycle đã chạy: TAO_DOT → DANG_LAP_BC → CHO_DUYET_KQ → DA_DUYET_KQ (qua cb_pd_tw_01).
  - BC liên kết: `3040d82f-434d-46e1-9071-b55467f84b3d` (DA_DUYET).
  - Có thể tái sử dụng cho file 05 (Gửi TW negative — TW không được gửi cho TW) ✅ verified.
  - **KHÔNG sử dụng được cho file 05 happy** (cần đợt thuộc ĐP/BN DA_DUYET_KQ).

## State distribution audit trên CT-20260508-0001

| maDot | trangThai | daGuiTw | kỳ | Ghi chú |
|---|---|---|---|---|
| DOT-4-1 | DA_TONG_HOP | false | SO_BO_6_THANG | TW tổng hợp chính BC mình |
| DOT-4-2 | DANG_LAP_BC | false | SO_BO_NAM | Reject path test 2026-05-08, version=4 |
| DOT-4-3 | DA_TONG_HOP | false | TRON_NAM | Verify E2E 2026-05-11 (~5 phút trước session này) |

→ CT-20260508-0001 đã có cả 3 kỳ (SO_BO_6_THANG + SO_BO_NAM + TRON_NAM) → KHÔNG thể tạo thêm đợt trên CT này (ERR-VAL-XI-5a-02 "Đã tồn tại đợt báo cáo cho kỳ này").

## Đề xuất plan re-test khi unblock

1. Dev cleanup seed (xoá đợt cũ DA_TONG_HOP) hoặc tạo CT mới riêng cho QA Phase B test.
2. Login 7-8 role lần lượt để verify Permission Matrix toàn diện.
3. Re-run file 02-06 với fresh seed.

---

*Generated 2026-05-11.*
