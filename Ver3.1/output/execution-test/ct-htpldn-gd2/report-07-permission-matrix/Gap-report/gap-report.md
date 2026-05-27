# Gap Report — 07-TC-permission-matrix

## Cross-ref các GAP đã log

- GAP-CT-GD2-002 (author self-approve) — file 01
- GAP-CT-GD2-003 (Tab UI logout) — file 01
- GAP-CT-GD2-008 (BR-AUTH-05 cross-đơn vị ĐP) — file 04
- GAP-CT-GD2-009 (Error code mapping generic) — file 05

## GAP-CT-GD2-012 — TW scope reading ĐP đợt 

cb_pd_tw_01 (TW) thấy DOT-9-1 của ĐP AG (1 record qua GET /dot-bao-caos?chuongTrinhId=...). Đúng theo BR-AUTH-08 cho TW oversight, NHƯNG mẫu test PERM-001 ban đầu chỉ verify cho CB NV ĐP cùng đơn vị. Cần xác nhận:

- TW xem được tất cả đợt ĐP/BN (toàn diện cấp quốc gia)?
- Hay TW chỉ xem khi đợt đã DA_GUI_TW?

Hiện đợt DOT-9-1 đã `daGuiTw=true` nên không phân biệt được.

*Generated 2026-05-11.*
