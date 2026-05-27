# Bug Report — 06-TC-tw-tong-hop-bc

Không có bug VALID. Đa số TC blocked do seed gap (BC DA_GUI_TW khả dụng).

## OBS-CT-GD2-TONG-HOP-001 — GET /dot-bao-caos/tong-hop scope chưa filter daGuiTw

Endpoint trả về DOT-1-2 (state DA_DUYET_KQ, daGuiTw=false) trong danh sách "tổng hợp" cho cb_pd_tw_01. Trong khi SRS srs-fr-15:1104 nói "DS BC từ BN/ĐP đã gửi (`da_gui_tw=1`)".

Có thể UC170 input filter cần `daGuiTw=true` mặc định. Đã verify gián tiếp — chưa log bug; chờ trải nghiệm UI để xác nhận intent vs implementation.

*Generated 2026-05-11.*
