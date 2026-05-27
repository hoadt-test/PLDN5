# Seed Data Blocker — W3.2 Vụ việc Round 2 — 2026-05-10

## Mục tiêu
Seed multi-state VV để unblock 150 TC bị BLOCKED do thiếu data state DANG_XU_LY/CHO_PHE_DUYET/DA_DUYET/HOAN_THANH (thêm).

## Workflow theo SRS (NotebookLM verify 2026-05-10)

| # | From → To | Role | Button UI |
|---|---|---|---|
| 1 | `CHO_TIEP_NHAN → DA_TIEP_NHAN` | CB NV | [Tiếp nhận] |
| 2 | `DA_TIEP_NHAN → DANG_KIEM_TRA` | CB NV | [Kiểm tra Hồ sơ] |
| 3 | `DANG_KIEM_TRA → DA_PHAN_CONG` | CB NV | [Hoàn tất Kiểm tra] (Đạt) |
| 4 | **`DA_PHAN_CONG → DANG_XU_LY`** | **NHT** | [Chấp nhận] ⚠️ |
| 5 | `DANG_XU_LY → CHO_PHE_DUYET` | CB NV | [Trình Phê duyệt] |
| 6 | `CHO_PHE_DUYET → DA_DUYET` | CB PD cùng cấp | [Phê duyệt] |
| 7 | `DA_DUYET → HOAN_THANH` | CB NV | [Cập nhật KQ cuối] |
| 8 | `HOAN_THANH → DA_DANH_GIA` | CB NV/DN | [Đánh giá] |

**Điểm chặn:** Bước #4 yêu cầu NHT login.

## Env state hiện tại

- 17 VV total
- 1 DANG_KIEM_TRA / 9 DA_PHAN_CONG / 3 DA_TIEP_NHAN / 1 HOAN_THANH / 1 DA_DANH_GIA / 1 YEU_CAU_BO_SUNG / 1 TU_CHOI
- 8 CG/TVV active được phân công cho 9 VV DA_PHAN_CONG

## NHT/CG accounts trong DB (qtht_01 query qua `/api/v1/tai-khoan` page 1-8 = 149 accounts)

| Username | hoTen | Vai trò | Trạng thái | Gán cho VV |
|---|---|---|---|---|
| `tvv_r11_a16` | TVV R11 A16 Gate Test | TVV | HOAT_DONG | VV-510-001 |
| `tvv_r11_mailfix` | TVV R11 Verify Mail Fix | TVV | HOAT_DONG | VV-509-008 |
| `nht_tc001_btp_tw` | NHT TC001 Test BTP TW | NHT | HOAT_DONG | VV-509-009 |
| `ly_13` | Lý Thị Mười Ba | CG | HOAT_DONG | VV-509-006, VV-507-006 |
| `ngo_15` | Ngô Thị Mười Lăm | CG | HOAT_DONG | VV-509-001, VV-507-001 |
| `truong_16` | Trương Văn Mười Sáu | CG | HOAT_DONG | VV-507-002 |
| `mai_17` | Mai Thị Mười Bảy | CG | HOAT_DONG | VV-509-004 |
| `vu_sau_06` | Vũ Văn Sáu | TVV | HOAT_DONG | VV-507-005 |
| `nht_03` | Đào Thị NHT Hải Phòng | NHT | HOAT_DONG | VV-509-005 |
| `nguyen_tuvan_01` | Nguyễn Văn Tư Vấn | TVV | TAM_KHOA | — |
| `dinh_14` | Đinh Văn Mười Bốn | CG | HOAT_DONG | — |
| `ho_18` | Hồ Văn Mười Tám | CG | HOAT_DONG | — |

## Login attempts với `Secret@123` (default password)

| Username | HTTP | Code | Note |
|---|---|---|---|
| `tvv_tw_01` | 401 | — | Account NOT in DB (users.csv outdated) |
| `nht_01` | 401 | — | Per DB account list = "Phùng Thị NHT An Giang" — password ≠ Secret@123 |
| `ngo_15` | 401 | — | Password ≠ Secret@123 |
| `tvv_r11_a16` | 429 | ERR-SYS-00-29-01 | Rate-limited sau 4 fail attempts |

→ **Default `Secret@123` KHÔNG hoạt động cho các account custom-seeded** (TVV/CG/NHT). Password đã được tester trước thay đổi và không tracked trong users.csv.

## Reset password endpoint check

| Endpoint | HTTP |
|---|---|
| `POST /api/v1/tai-khoan/{id}/reset-mat-khau` | 404 |
| `POST /api/v1/tai-khoan/{id}/cap-lai-mat-khau` | 404 |

## UI Quản lý tài khoản (qtht_01)

Action buttons per row:
- `edit` (Sửa thông tin TK)
- `team` (Phân quyền)
- `Khóa TK` / `Vô hiệu hóa`
- `Gửi lại email kích hoạt` (chỉ TK CHO_KICH_HOAT)

**KHÔNG có button "Đặt lại mật khẩu" / "Reset password"** trên UI QTHT.

→ FR-VIII-26 Quên mật khẩu / Kích hoạt là self-service flow của user (qua email link), không phải QTHT reset.

## Cascade từ memory cũ (chưa verify R2)

Per `bug-summary-fr-05-vu-viec-2026-05-07.md` R7.4.A3:
- **BUG-VV-A3-003 Critical (STILL OPEN per R7)**: CG login → `/403`, sidebar không có "Quản lý vụ việc HTPL". Cascade block 100% workflow CG/NHT advance state.

→ Ngay cả khi biết password, CG/NHT có thể vẫn bị `/403` không xử lý được VV.

## Conclusion: 150 TC seed-and-run **KHÔNG khả thi qua UI**

**3 lý do:**
1. **Password unknown** — tester trước đổi password TVV/CG/NHT, không track trong users.csv
2. **No reset endpoint** — UI QTHT thiếu nút reset password, API không có
3. **CG/NHT permission gap** — BUG-VV-A3-003 (R7) chưa fix → ngay cả login OK cũng `/403`

## Yêu cầu unblock thực sự (ngoài tầm tester)

| Action | Chủ động bởi |
|---|---|
| (A) Cung cấp password TVV/CG/NHT đã seed | User / DBA |
| (B) DB direct seed: chạy SQL update state cho ≥3 VV mỗi state thiếu | DBA |
| (C) Implement UI "Reset mật khẩu" cho QTHT trong SCR-VIII-04 (gap mới — log SPEC-CLARIFY) | Dev + BA |
| (D) Fix BUG-VV-A3-003 cấp permission CG/NHT để truy cập module VV | Dev |

## Recommendation

**Ngắn hạn:** Skip seed-and-run, dồn effort fix BUG cũ (5 P0) trong R3 dev cycle. Khi BUG fix xong → workflow walking qua spec-compliant route bằng cb_nv_tw_01 + cb_pd_tw_01 + DN portal.

**Dài hạn:** Add `seed-helper-script.sh` chạy SQL trực tiếp để generate test data đa state, không phụ thuộc UI manual stepping.

## SPEC-CLARIFY mới R2

| ID | Issue | Suggest BA |
|---|---|---|
| **SPEC-CLARIFY-VV-DS-07** | UI Quản lý tài khoản (SCR-VIII-04) thiếu chức năng "Reset mật khẩu" cho QTHT — chỉ có Khóa/VHH. FR-VIII-26 Quên MK chỉ self-service email. Khi account custom-seeded mất password → không recovery được. | BA confirm: thêm UI reset bằng QTHT? Hay self-service email luôn đủ? |

## Files updated

- `seed-blocker-2026-05-10.md` (file này)
- `bug-report-W3.2-round2-2026-05-10.md` (cumulative bug list, không thay đổi)
- `report-W3.2-round2-summary-2026-05-10.md` (summary, không thay đổi)
