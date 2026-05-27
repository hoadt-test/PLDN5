# Bug Report — FR-IV-10 (Xem lịch sử hỗ trợ TVV)

**Ngày baseline:** 2026-04-21
**Tổng số bug app phát hiện:** **0**
**TC FAIL nhưng KHÔNG phải app bug (đã verify qua Rule BR):** 2 → đã heal trong test code.

## Tổng hợp

FR-IV-10 thuần read-only. Sau khi chạy 38 TC và áp Rule BR Decision Tree cho mỗi FAIL, **không phát hiện app bug thật**. App hoạt động đúng 3 điểm quan trọng:

1. **Phân quyền (BR-AUTH-08):** CB NV BN bypass URL TVV ĐP → bị chặn/redirect.
2. **Chặn DN:** CMS trả thông điệp *"Tài khoản Doanh nghiệp tương tác qua API chuyên trang, không đăng nhập CMS. Vui lòng sử dụng Cổng PLQG."* ngay tại `/login` — hàng rào đúng spec.
3. **Read-only enforced:** Tab Lịch sử không có bất kỳ nút C/U/D nào; bypass API test (TC_035 — không nút Phân công) cũng xác nhận.

## Test-infra issues đã heal

| # | TC | Triệu chứng | Root cause | Đánh giá Rule BR | Fix |
|---|---|---|---|---|---|
| I-1 | TC_004 | Assertion `/Lịch sử/i` không match tab names | Race: `openFirstRow()` return trước khi tabs SCR-IV-03 mount, tab names đọc trúng SCR-IV-01 (các status tab) | Decision Tree: "Element not found → DOM có? → có" → fix POM, KHÔNG phải app bug | `TvvListNav.openFirstRow()` chờ tab "Hồ sơ" visible trước khi return |
| I-2 | TC_040 | OTP input timeout + ENOENT trace file | Fixture `loggedInAs('dn_user')` không phù hợp (DN bị chặn tại login) + Playwright trace race trong `context.close()` | Decision Tree: "Page navigation / login fail → API/fixture broken → fix infra" | Refactor TC: không dùng fixture, login thủ công, assert thông điệp chặn; đóng context trước assertion để flush trace |

## Ambiguity cần BA/PO xác nhận

| ID | Điểm mờ | Gợi ý assumption đang dùng | Rủi ro nếu assumption sai |
|---|---|---|---|
| Q-01 | Timeline tổng hợp (SRS Processing Bước 3) app KHÔNG render trong tab Lịch sử. Đã implement hay spec thừa? | Assumption: timeline sẽ render khi có data (đã SKIP TC_039 khi 0 data) | Nếu BA xác nhận "Bắt buộc có" → phát hiện app thiếu feature (Low severity) |
| Q-02 | Cột "Đánh giá" chấp nhận "—" khi VV chưa hoàn thành? | Có (theo chuẩn UI) | Nếu spec nói phải "0" hoặc "Chưa đánh giá" → verbiage nhỏ |
| Q-03 | Sort mặc định `ngay_phan_cong DESC`? | Đang giả định DESC | Nếu ASC sẽ fail khi TC_018 có data |
| Q-04 | Điểm TB lấy từ `LICH_SU_HO_TRO_TVV.diem_danh_gia` hay `DANH_GIA_TU_VAN_VIEN.diem`? | `LICH_SU_HO_TRO_TVV` | Có thể ảnh hưởng KPI khi data xuất hiện |

## Evidence nếu cần (MCP snapshot)

- Không có bug severity High/Critical → **không cần snapshot evidence**.
- Artifacts test-infra fail đã có trong `test-results/` (screenshot + trace) — chỉ dùng nội bộ để debug POM.
- Recon screenshots: `_recon/01-detail-default.png`, `_recon/03-tab-lichsu.png` — dùng để reference UI khi viết POM.
