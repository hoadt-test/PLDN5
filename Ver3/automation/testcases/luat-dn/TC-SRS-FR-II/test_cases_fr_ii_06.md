# TEST CASES — FR-II-06: Phân công xử lý câu hỏi

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-06 — Phân công xử lý câu hỏi (UC15) |
| **Màn hình chính** | SCR-II-03 — Modal "Phân công xử lý" (overlay trên SCR-II-02) |
| **Actor** | Cán bộ Nghiệp vụ (TW / Bộ Ngành / Địa phương) có quyền "Phân công" |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 58 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + UX spec MH-02.3 |

> ⚠️ **Lưu ý về prototype đính kèm:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` (thực tế là `bao-cao/hoi-dap.html`) — đây là màn **Báo cáo thống kê hỏi đáp pháp lý** (KPI + biểu đồ + bảng thống kê theo đơn vị) thuộc nhóm FR-IX (Báo cáo), **KHÔNG khớp** với FR-II-06 (Modal phân công xử lý).
>
> Bộ TC này bám **SRS (authoritative)** cho FR-II-06 = Modal SCR-II-03 theo UX-Spec MH-02.3. Nếu cần TC cho màn báo cáo `bao-cao/hoi-dap.html`, xin gọi RBT riêng cho FR-IX-0x (Báo cáo hỏi đáp).

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-06 là **điểm chốt workflow** của vòng đời Hỏi đáp — sau khi bản ghi ở `TIEP_NHAN`, CB NV phải phân công người xử lý để chuyển sang `DANG_XU_LY`. Không phân công = câu hỏi treo, SLA tick chạy, ảnh hưởng trực tiếp KPI xử lý. Tính năng này đóng vai trò **cân bằng tải (load balancing)** qua gợi ý tự động dựa trên cấu hình `CAU_HINH_PHAN_CONG` (FR-II-NEW-01) + workload realtime.
- **Mục tiêu MVP:**
  1. Mở modal SCR-II-03 từ SCR-II-02, load đúng gợi ý theo `linh_vuc_id` của hỏi đáp.
  2. Bảng gợi ý sort chuẩn `uu_tien ASC → workload ASC` (BR: cân bằng tải).
  3. Validate đầy đủ: bắt buộc `nguoi_xu_ly_id`, chặn TK đã vô hiệu hóa (ERR-PC-01), chặn trạng thái sai (ERR-PC-02), cảnh báo workload vượt ngưỡng (WRN-PC-01 + C12 confirm) — KHÔNG block.
  4. Transition trạng thái chuẩn `SM-HOIDAP`: `TIEP_NHAN → DANG_XU_LY`; reassign giữ `DANG_XU_LY`.
  5. Gửi thông báo in-app + email cho người được phân công ≤ 5 phút (NFR-NOTIF-01).
  6. Ghi `AUDIT_LOG` bất biến với `hanh_dong='PHAN_CONG'` (BR-DATA-05).
  7. Phân quyền dữ liệu BR-AUTH-08: bảng gợi ý + dropdown chỉ hiển thị CB/TVV thuộc phạm vi đơn vị của user thao tác.
- **Scope test:** Mở modal + header + thông tin tóm tắt + bảng gợi ý (sort, badge quá tải, disabled row) + dropdown searchable + ghi chú + date-picker thời hạn + submit + C12 confirm + state transition + reassign + notification + audit log + exception paths + concurrent edit + phân quyền.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV có quyền Phân công → vào SCR-II-02 → click "Phân công" → modal mở → bảng gợi ý auto-load CB/TVV khớp `linh_vuc_id`, sort `uu_tien ASC → workload ASC` |
| **Happy Path 2** | CB NV tick radio 1 dòng trong bảng gợi ý → hệ thống auto-fill dropdown "Người xử lý" → nhập ghi chú → giữ deadline SLA mặc định → Submit → UPDATE `trang_thai=DANG_XU_LY` + gửi notif + ghi audit |
| **Happy Path 3** | CB NV tự search trong dropdown (không tick bảng gợi ý) → chọn 1 CB khác lĩnh vực → Submit thành công |
| **Happy Path 4** | Hồ sơ đang `DANG_XU_LY` → CB NV mở modal để **phân công lại** → đổi sang người khác → Submit → giữ `DANG_XU_LY`, chỉ update `nguoi_xu_ly_id` |
| **Happy Path 5** | CB NV override `thoi_han` khác deadline SLA (ví dụ ngắn hơn) → Submit thành công |
| **Alternate Path 1** | Hồ sơ `TIEP_NHAN` có lĩnh vực chưa cấu hình mapping → bảng gợi ý trống → CB NV bắt buộc chọn thủ công qua dropdown |
| **Alternate Path 2** | CB NV chọn người có workload vượt ngưỡng → hiển thị badge đỏ "Quá tải (N yêu cầu)" + khi Submit bật C12 xác nhận → CB NV xác nhận → vẫn phân công được |
| **Alternate Path 3** | CB NV chọn người có workload vượt ngưỡng → C12 bấm Hủy → không phân công, modal giữ nguyên |
| **Alternate Path 4** | Click Radio trong bảng gợi ý 2 lần khác nhau → dropdown cập nhật theo lần chọn mới nhất |
| **Alternate Path 5** | Bấm X / Hủy / ESC → đóng modal, không thay đổi dữ liệu, không ghi audit |
| **Exception Path 1** | Submit không chọn `nguoi_xu_ly_id` → validation FE: "Người xử lý là bắt buộc" |
| **Exception Path 2** | Backend race: bản ghi bị đổi trạng thái sang `DA_DUYET`/`HOAN_THANH` giữa lúc modal đang mở → Submit trả ERR-PC-02 |
| **Exception Path 3** | Chọn TK đã khóa qua API trực tiếp (hack dropdown) → backend trả ERR-PC-01 |
| **Exception Path 4** | User không có quyền "Phân công" → nút "Phân công" trên SCR-II-02 disabled/ẩn; gọi API trực tiếp → 403 |
| **Exception Path 5** | User ĐP A cố phân công hỏi đáp của ĐP B qua URL/API → 403 (BR-AUTH-08) |
| **Exception Path 6** | Dropdown search chỉ có CB/TVV thuộc phạm vi đơn vị user; ngang cấp không thấy nhân sự của nhau |
| **Exception Path 7** | SMTP fail / queue delay > 5 phút → hệ thống vẫn phân công thành công (UPDATE commit) nhưng log + alert QTHT |
| **Exception Path 8** | Mất kết nối lúc Submit → giữ form, hiển thị retry, không double-submit (idempotent theo `hoi_dap_id + updated_at`) |
| **Exception Path 9** | `thoi_han` chọn ngày quá khứ → cảnh báo / reject |
| **Exception Path 10** | 2 CB NV cùng phân công 1 bản ghi đồng thời → optimistic lock theo `updated_at` — người sau lỗi "Bản ghi đã được người khác cập nhật" |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa nói rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Ngưỡng `{N}` workload để trigger WRN-PC-01 là bao nhiêu? | **Giả định:** Tham số hệ thống `WORKLOAD_THRESHOLD=10` (đếm số HOI_DAP `trang_thai IN (DANG_XU_LY)` của người đó). ≥10 → hiển thị badge đỏ + C12 khi submit. |
| Q2 | Ghi chú phân công có giới hạn ký tự không? | **Giả định:** Max 1000 ký tự, cho phép rỗng. |
| Q3 | `thoi_han` có được phép set ngày quá khứ không? | **Giả định:** KHÔNG — FE datepicker minDate = today; nếu bypass FE → BE reject "Thời hạn phải ≥ ngày hiện tại". |
| Q4 | Nội dung confirm dialog C12 khi workload quá tải? | **Giả định:** Title "Xác nhận phân công", Body "CB {họ_tên} đang xử lý {N} yêu cầu. Bạn vẫn muốn phân công? Hành động này có thể gây chậm trễ xử lý.", 2 nút [Hủy] / [Xác nhận phân công]. |
| Q5 | Email notification template cụ thể? | **Giả định:** Subject `[PLDN] Bạn vừa được phân công xử lý hỏi đáp {ma_hoi_dap}`; Body HTML có link deep-link đến SCR-II-02, deadline SLA, ghi chú, người phân công. |
| Q6 | In-app notification hiển thị ở đâu? | **Giả định:** Badge chuông trên topbar + entry trong `/notifications` với `noi_dung = "Bạn được phân công xử lý: {ma_hoi_dap}"`, chưa đọc → bold, click → điều hướng SCR-II-02. |
| Q7 | Sort bảng gợi ý có cho user đổi thủ công không? | **Giả định:** Không — chỉ sort mặc định `uu_tien ASC → workload ASC`. Các cột còn lại read-only. |
| Q8 | Bảng gợi ý có phân trang không? | **Giả định:** Không (scroll trong modal), max 50 dòng — nếu cấu hình mapping > 50 người thì cắt 50 dòng đầu và nhắc user search thủ công. |
| Q9 | Reassign về chính người cũ có cho phép không? | **Giả định:** Cho phép nhưng disable nút Submit (nếu `nguoi_xu_ly_id` không đổi) hoặc báo toast info "Không có thay đổi". |
| Q10 | Xử lý race conditions trên workload? | **Giả định:** Workload được tính lại tại backend khi submit — không trust snapshot FE (tránh stale). |
| Q11 | Nếu chọn người cùng đơn vị khác lĩnh vực, có block không? | **Giả định:** KHÔNG block — chỉ block khi TK không HOAT_DONG hoặc ngoài phạm vi đơn vị. |
| Q12 | Toast thành công hiển thị nội dung gì? | **Giả định:** "Phân công thành công cho {họ_tên}" — kèm đóng modal + refresh SCR-II-02, dòng người xử lý mới highlight 3s. |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập Modal & Phân quyền** | Nút "Phân công" trên SCR-II-02, kiểm tra quyền + BR-AUTH-08 | UC115, SCR-II-02 |
| M02 | **Header & Thông tin tóm tắt** | Tiêu đề `Phân công xử lý — #{ma_hoi_dap}`, 4 field read-only (Lĩnh vực, nội dung rút gọn 100 ký tự, trạng thái, deadline SLA) | M01 |
| M03 | **Bảng gợi ý phân công** | Load CB/TVV theo `linh_vuc_id`, sort `uu_tien ASC → workload ASC`, 6 cột (Radio, Họ tên, Đơn vị, Lĩnh vực chuyên môn, Workload, Mức ưu tiên) | FR-II-NEW-01, M01, BR-AUTH-08 |
| M04 | **Badge Workload (cảnh báo)** | Hiển thị badge đỏ "Quá tải (N yêu cầu)" khi workload ≥ ngưỡng | M03 |
| M05 | **Row vô hiệu hóa** | Dòng CB có `trang_thai != HOAT_DONG` → disabled + mờ + tooltip ERR-PC-01 | M03 |
| M06 | **Dropdown Người xử lý (*)** | Searchable, bắt buộc, tìm theo tên, lọc `HOAT_DONG`, auto-fill từ radio | M03, BR-AUTH-08 |
| M07 | **Ghi chú phân công** | Textarea optional, placeholder | M01 |
| M08 | **Thời hạn xử lý** | Date-picker, default `deadline_sla`, cho override, minDate=today | M02 |
| M09 | **Submit Phân công** | Validate → UPDATE `HOI_DAP SET nguoi_xu_ly_id, trang_thai=DANG_XU_LY` | M06, SM-HOIDAP |
| M10 | **Confirm Dialog C12** | Nếu workload vượt ngưỡng → bật C12 xác nhận (KHÔNG block) | M04, M09 |
| M11 | **Phân công lại (Reassign)** | `DANG_XU_LY` → chỉ đổi `nguoi_xu_ly_id`, giữ trạng thái | M09, SM-HOIDAP |
| M12 | **Chưa cấu hình mapping** | Bảng gợi ý trống, buộc search thủ công | FR-II-NEW-01 |
| M13 | **Exception trạng thái không hợp lệ** | ERR-PC-02 khi hồ sơ không trong `(TIEP_NHAN, DA_PHAN_CONG)` | SM-HOIDAP |
| M14 | **Notification (in-app + email)** | Gửi in-app + email cho `nguoi_xu_ly`, SLA ≤ 5 phút | NFR-NOTIF-01, INT-06 |
| M15 | **Audit Log** | Ghi `hanh_dong='PHAN_CONG'`, JSON old→new, immutable | BR-DATA-05 |
| M16 | **Cancel/Close** | X / Hủy / ESC → đóng modal không đổi dữ liệu | M01 |
| M17 | **Concurrent / Race** | Optimistic lock `updated_at`, idempotent submit | M09 |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Error/Warning Code | Risk Level |
|--------|-----------|---------------|--------------------|------------|
| M01 | UC15 Preconditions, UC115 | BR-AUTH-01, BR-AUTH-08 | — | **High** |
| M02 | MH-02.3 #1, #2 | — | — | Low |
| M03 | MH-02.3 #4, FR-II-NEW-01 | BR-AUTH-08 | — | **High** |
| M04 | MH-02.3 #5 | — | WRN-PC-01 | Medium |
| M05 | MH-02.3 #6 | — | ERR-PC-01 | **High** |
| M06 | MH-02.3 #7 | BR-AUTH-08 | ERR-PC-01 | **High** |
| M07 | MH-02.3 #8 | — | — | Low |
| M08 | MH-02.3 #9 | BR-CALC-03 (SLA) | — | Medium |
| M09 | UC15 Processing steps 1–7 | SM-HOIDAP | ERR-PC-02 | **High** |
| M10 | UC15 Processing step 6 | — | WRN-PC-01 | Medium |
| M11 | UC15 Quy tắc tương tác "reassign" | SM-HOIDAP | — | **High** |
| M12 | UC15 Quy tắc "gợi ý trống" | — | — | Medium |
| M13 | UC15 Error E3 | SM-HOIDAP | ERR-PC-02 | **High** |
| M14 | UC15 Processing step 8, INT-06 | NFR-NOTIF-01 | — | **High** |
| M15 | UC15 Processing step 9 | BR-DATA-05 | — | **High** |
| M16 | MH-02.3 #3, #10 | — | — | Low |
| M17 | — (implicit) | — | — | Medium |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) Vào SCR-II-02, nút Phân công enabled với role CB NV; (S02) Ẩn/disabled với role DN/CB PD; (S03) Cross-unit access 403 |
| M02 | Low | (S04) Hiển thị đúng `ma_hoi_dap` ở tiêu đề; (S05) Nội dung rút gọn đúng 100 ký tự; (S06) Read-only không thao tác được |
| M03 | High | (S07) Load gợi ý đúng theo `linh_vuc_id`; (S08) Sort `uu_tien ASC → workload ASC`; (S09) BR-AUTH-08 lọc đúng phạm vi đơn vị |
| M04 | Medium | (S10) Badge đỏ xuất hiện khi workload ≥10; (S11) Không hiển thị badge khi workload <10 |
| M05 | High | (S12) TK vô hiệu hóa disabled + tooltip ERR-PC-01; (S13) Click radio dòng disabled không có tác dụng |
| M06 | High | (S14) Bắt buộc, rỗng → validation; (S15) Search tên; (S16) Auto-fill từ radio; (S17) Lọc HOAT_DONG + phạm vi đơn vị |
| M07 | Low | (S18) Optional; (S19) Max 1000 ký tự; (S20) Placeholder hiển thị |
| M08 | Medium | (S21) Default deadline SLA; (S22) Override được; (S23) MinDate=today, ngày quá khứ reject |
| M09 | High | (S24) Submit thành công → UPDATE + toast; (S25) Validate missing required; (S26) SM-HOIDAP transition |
| M10 | Medium | (S27) C12 bật khi workload≥10; (S28) C12 Hủy → không phân công; (S29) C12 OK → phân công thành công |
| M11 | High | (S30) Reassign giữ DANG_XU_LY; (S31) Reassign về người cũ → không change / toast info |
| M12 | Medium | (S32) Lĩnh vực chưa cấu hình → bảng gợi ý trống; (S33) Search thủ công vẫn hoạt động |
| M13 | High | (S34) Hồ sơ DA_DUYET → ERR-PC-02; (S35) Race: hồ sơ đổi state giữa lúc modal mở → submit ERR-PC-02 |
| M14 | High | (S36) In-app notification gửi tức thì; (S37) Email gửi ≤5 phút; (S38) SMTP fail → UPDATE vẫn thành công + alert QTHT |
| M15 | High | (S39) Audit ghi `PHAN_CONG` với JSON old→new; (S40) Audit immutable |
| M16 | Low | (S41) X đóng modal; (S42) Hủy đóng; (S43) ESC đóng; (S44) Click overlay không đóng (tránh nhầm) |
| M17 | Medium | (S45) 2 CB cùng submit → optimistic lock, người sau lỗi; (S46) Double-click Submit → idempotent |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRII06_TC_<NNN>` (LDN = Luật DN, FRII06 = FR-II-06)
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Transition

### Áp dụng kỹ thuật thiết kế

**1. Decision Table — Có thể phân công theo (trạng thái hồ sơ × role):**

| trạng_thái hồ sơ | CB NV cùng ĐV (có quyền Phân công) | CB NV khác ĐV | CB PD | DN | QTHT |
|------------------|-----------------------------------|---------------|-------|----|----|
| `MOI` | ❌ (phải TIEP_NHAN trước) | ❌ 403 | ❌ | ❌ | ❌ |
| `TIEP_NHAN` | ✅ Phân công | ❌ 403 | ❌ | ❌ | ❌ |
| `DANG_XU_LY` (= DA_PHAN_CONG) | ✅ Phân công lại | ❌ 403 | ❌ | ❌ | ❌ |
| `CHO_PHE_DUYET` | ❌ ERR-PC-02 | ❌ 403 | ❌ | ❌ | ❌ |
| `DA_DUYET` | ❌ ERR-PC-02 | ❌ 403 | ❌ | ❌ | ❌ |
| `CONG_KHAI` | ❌ ERR-PC-02 | ❌ 403 | ❌ | ❌ | ❌ |
| `HOAN_THANH` | ❌ ERR-PC-02 | ❌ 403 | ❌ | ❌ | ❌ |
| `HUY` | ❌ ERR-PC-02 | ❌ 403 | ❌ | ❌ | ❌ |

**2. BVA cho `workload` (ngưỡng cảnh báo = 10):**

| workload | Badge đỏ? | C12 khi Submit? |
|----------|-----------|-----------------|
| 0 | ❌ | ❌ |
| 1 | ❌ | ❌ |
| 9 | ❌ | ❌ |
| 10 | ✅ | ✅ |
| 11 | ✅ | ✅ |

**3. BVA cho `ghi_chu` (max 1000 ký tự):**

| Giá trị | Kết quả |
|---------|---------|
| Rỗng | ✅ Hợp lệ (optional) |
| 1 ký tự | ✅ Hợp lệ |
| 999 ký tự | ✅ Hợp lệ |
| 1000 ký tự | ✅ Hợp lệ (boundary) |
| 1001 ký tự | ❌ Reject |

**4. BVA cho `thoi_han`:**

| Giá trị | Kết quả |
|---------|---------|
| Ngày hôm qua | ❌ Reject "Thời hạn phải ≥ ngày hiện tại" |
| Hôm nay | ✅ Hợp lệ (boundary) |
| Deadline SLA (default) | ✅ Hợp lệ |
| Sau deadline SLA | ✅ Hợp lệ (cho phép nới) |

**5. EP cho trạng thái TK người xử lý:** `HOAT_DONG` hợp lệ; `KHOA / VO_HIEU / XOA` → ERR-PC-01.

**6. State Transition (SM-HOIDAP) cho nút Phân công:**

```
TIEP_NHAN ──phân công──▶ DANG_XU_LY  ✅
DANG_XU_LY ──phân công lại──▶ DANG_XU_LY  ✅ (giữ nguyên)
CHO_PHE_DUYET / DA_DUYET / CONG_KHAI / HOAN_THANH / HUY / MOI ──phân công──▶ reject ERR-PC-02  ❌
```

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII06_TC_001 | M01 | High | Nút Phân công enabled với CB NV có quyền | Đăng nhập `cb_nv_hn_01` có quyền `HOIDAP:PHAN_CONG`, tồn tại HĐ `HD-20260419-001` trạng thái `TIEP_NHAN` thuộc ĐV `DON_VI_HN` | 1. Vào SCR-II-02 của `HD-20260419-001`<br>2. Quan sát nút "Phân công" trên toolbar | 1. Màn chi tiết hiển thị<br>2. Nút "Phân công" enabled, màu primary, click được | Critical | user=`cb_nv_hn_01`, ma_hd=`HD-20260419-001`, trạng_thái=`TIEP_NHAN` |
| LDN_FRII06_TC_002 | M01 | High | Nút Phân công ẩn/disabled với role DN | Đăng nhập DN `dn_abc_01`, có hỏi đáp `HD-20260419-002` DN này đã gửi | 1. Mở trang tra cứu HD của DN<br>2. Vào SCR-II-02 (nếu cho phép) | 1. Nút "Phân công" KHÔNG hiển thị hoặc disabled với tooltip "Bạn không có quyền phân công"<br>2. Gọi trực tiếp API `POST /api/hoi-dap/{id}/phan-cong` → HTTP 403 | High | user=`dn_abc_01`, ma_hd=`HD-20260419-002` |
| LDN_FRII06_TC_003 | M01 | High | Cross-unit: CB NV ĐV A cố phân công hỏi đáp ĐV B | `cb_nv_hn_01` thuộc `DON_VI_HN`; hỏi đáp `HD-20260419-100` thuộc `DON_VI_HCM` | 1. Gõ URL `/hoi-dap/HD-20260419-100` trên trình duyệt<br>2. Gọi API `POST /api/hoi-dap/HD-20260419-100/phan-cong` với body hợp lệ | 1. UI: 403 Forbidden hoặc redirect về danh sách kèm toast lỗi<br>2. API trả HTTP 403 + body `{"code":"AUTH-08", "message":"Không có quyền truy cập bản ghi"}`<br>3. Audit log ghi `ACCESS_DENIED` | Critical | user=`cb_nv_hn_01` (HN), target=`HD-20260419-100` (HCM) |
| LDN_FRII06_TC_004 | M01 | Medium | Mở modal từ SCR-II-02 | `cb_nv_hn_01` đang ở SCR-II-02 của `HD-20260419-001` (`TIEP_NHAN`) | 1. Click nút "Phân công" | 1. Modal SCR-II-03 overlay lên SCR-II-02<br>2. Body khung chính bị tối (scrim)<br>3. Focus tự động vào dropdown "Người xử lý" (a11y)<br>4. ESC đóng được modal | High | ma_hd=`HD-20260419-001` |
| LDN_FRII06_TC_005 | M02 | Low | Tiêu đề modal hiển thị đúng `ma_hoi_dap` | Modal đang mở cho `HD-20260419-001` | 1. Quan sát tiêu đề H2 | 1. Hiển thị chính xác `Phân công xử lý — #HD-20260419-001`<br>2. Font-size H2, không truncate | Medium | ma_hd=`HD-20260419-001` |
| LDN_FRII06_TC_006 | M02 | Low | Thông tin tóm tắt read-only hiển thị đủ 4 field | Modal mở; hỏi đáp có `linh_vuc="Luật Lao động"`, `noi_dung` (300 ký tự), `trang_thai=TIEP_NHAN`, `deadline_sla=2026-04-26` | 1. Quan sát khối thông tin tóm tắt | 1. Hiển thị 4 label: Lĩnh vực PL = "Luật Lao động", Nội dung = 100 ký tự đầu + "..." (rút gọn), Trạng thái badge "Tiếp nhận" xanh lá, Deadline SLA = "26/04/2026"<br>2. Không có input/button trong khối này | Medium | linh_vuc=`Luật Lao động`, noi_dung length=300 |
| LDN_FRII06_TC_007 | M02 | Low | Nội dung tóm tắt truncate tại 100 ký tự | `noi_dung` dài 250 ký tự | 1. Mở modal<br>2. Đếm ký tự trường "Nội dung" tại khối tóm tắt | 1. Hiển thị đúng 100 ký tự đầu + ký tự `…` (ellipsis)<br>2. Hover tooltip hiển thị full `noi_dung` | Low | noi_dung=`Lorem ipsum...` (250 chars) |
| LDN_FRII06_TC_008 | M03 | High | Bảng gợi ý load đúng CB/TVV theo `linh_vuc_id` | Hỏi đáp `linh_vuc_id=LV-LAB` (Luật Lao động); đã cấu hình mapping LV-LAB → 3 CB: `cb_01 (uu_tien=1)`, `cb_02 (uu_tien=2)`, `cb_03 (uu_tien=99)` | 1. Mở modal<br>2. Quan sát bảng gợi ý | 1. Bảng hiển thị đủ 3 dòng<br>2. Cột hiển thị: Radio, Họ tên, Đơn vị, Lĩnh vực chuyên môn, Workload, Mức ưu tiên<br>3. Không hiển thị CB thuộc LV khác | Critical | linh_vuc=`LV-LAB`, mapping có 3 CB |
| LDN_FRII06_TC_009 | M03 | High | Sort bảng gợi ý `uu_tien ASC → workload ASC` | `cb_01 uu_tien=1 workload=5`, `cb_02 uu_tien=1 workload=3`, `cb_03 uu_tien=2 workload=0` | 1. Mở modal<br>2. Quan sát thứ tự dòng | 1. Thứ tự: cb_02 (1/3) → cb_01 (1/5) → cb_03 (2/0)<br>2. Cùng `uu_tien` thì workload nhỏ hơn lên trước | Critical | 3 CB như mô tả |
| LDN_FRII06_TC_010 | M03 | High | BR-AUTH-08: bảng gợi ý chỉ hiển thị CB thuộc phạm vi ĐV user thao tác | User `cb_nv_hn_01` thuộc `DON_VI_HN`; mapping LV-LAB có 5 CB (3 thuộc HN, 2 thuộc HCM) | 1. Mở modal<br>2. Đếm số dòng trong bảng gợi ý | 1. Chỉ hiển thị 3 CB thuộc `DON_VI_HN`<br>2. 2 CB thuộc `DON_VI_HCM` KHÔNG xuất hiện<br>3. Test tương tự với user TW → thấy cả 5 | Critical | user HN, mapping 5 CB (3HN+2HCM) |
| LDN_FRII06_TC_011 | M03 | High | Click radio trong bảng gợi ý auto-fill dropdown | Modal mở, bảng có 3 CB | 1. Click radio dòng `cb_02`<br>2. Quan sát dropdown "Người xử lý" | 1. Dropdown "Người xử lý" tự động điền `Nguyễn Văn B (cb_02)`<br>2. Radio được highlight<br>3. Click radio khác → dropdown cập nhật theo lần chọn mới nhất | High | 3 CB trong bảng |
| LDN_FRII06_TC_012 | M03 | Medium | Bảng gợi ý max 50 dòng, nhắc search thủ công khi vượt | Mapping cho LV-LAB có 53 CB thuộc ĐV user | 1. Mở modal<br>2. Đếm dòng<br>3. Tìm thông báo | 1. Bảng hiển thị 50 dòng đầu (theo sort)<br>2. Hiển thị banner info: "Còn 3 người chưa hiển thị. Vui lòng dùng ô tìm kiếm bên dưới." | Medium | 53 CB mapping |
| LDN_FRII06_TC_013 | M04 | Medium | Badge "Quá tải" xuất hiện khi workload ≥ 10 (BVA: 10) | `cb_01` có workload=10 (ngưỡng WORKLOAD_THRESHOLD=10) | 1. Mở modal<br>2. Quan sát dòng `cb_01` | 1. Hiển thị badge đỏ `Quá tải (10 yêu cầu)` bên cạnh tên/workload<br>2. Dòng vẫn enabled, click radio được | High | cb_01 workload=10 |
| LDN_FRII06_TC_014 | M04 | Medium | Không hiển thị badge khi workload = 9 (BVA dưới ngưỡng) | `cb_01` workload=9 | 1. Mở modal<br>2. Quan sát dòng `cb_01` | 1. KHÔNG có badge đỏ<br>2. Cột Workload hiển thị "9" bình thường | Medium | cb_01 workload=9 |
| LDN_FRII06_TC_015 | M04 | Medium | Badge hiển thị đúng số N động | `cb_01` workload=15 | 1. Mở modal | 1. Badge hiển thị chính xác `Quá tải (15 yêu cầu)` | Medium | cb_01 workload=15 |
| LDN_FRII06_TC_016 | M05 | High | Dòng TK vô hiệu hóa bị disabled + tooltip ERR-PC-01 | `cb_02` trạng_thái=`KHOA`, vẫn nằm trong mapping | 1. Mở modal<br>2. Hover dòng `cb_02` | 1. Dòng mờ (opacity ~0.5), radio disabled<br>2. Tooltip hiển thị "Tài khoản đã bị vô hiệu hóa" | High | cb_02 trạng_thái=`KHOA` |
| LDN_FRII06_TC_017 | M05 | High | Click radio dòng disabled không có tác dụng | Dòng `cb_02` disabled (ERR-PC-01) | 1. Click thẳng vào radio disabled<br>2. Quan sát dropdown | 1. Không thay đổi trạng thái radio<br>2. Dropdown "Người xử lý" giữ nguyên giá trị cũ<br>3. Không gọi API | High | cb_02 trạng_thái=`KHOA` |
| LDN_FRII06_TC_018 | M05 | High | Hack DOM enable radio TK vô hiệu hóa → BE reject ERR-PC-01 | DevTools enable radio `cb_02` (KHOA); Submit form | 1. DevTools bỏ `disabled` trên radio<br>2. Click radio<br>3. Submit | 1. Request đi đến BE<br>2. BE trả HTTP 422 `{"code":"ERR-PC-01","message":"Người được chọn đã bị vô hiệu hóa"}`<br>3. Modal hiển thị toast lỗi, không đóng modal | Critical | cb_02 KHOA, hack DOM |
| LDN_FRII06_TC_019 | M06 | High | Dropdown "Người xử lý" bắt buộc → Submit rỗng → validation | Modal mở, không chọn gì, Ghi chú rỗng | 1. Click Submit | 1. Validation FE: dropdown highlight đỏ + message "Người xử lý là bắt buộc"<br>2. Không gọi API<br>3. Focus trở về dropdown | Critical | Empty form |
| LDN_FRII06_TC_020 | M06 | Medium | Dropdown searchable tìm theo tên | Dropdown có ~100 TK HOAT_DONG thuộc ĐV | 1. Click dropdown<br>2. Gõ "Nguy" | 1. Danh sách filter còn các TK có tên chứa "Nguy" (Nguyễn, Nguyên...)<br>2. Không phân biệt hoa thường + không dấu (Unicode normalize)<br>3. Gõ xoá → danh sách reset | High | search query=`Nguy` |
| LDN_FRII06_TC_021 | M06 | High | Dropdown chỉ hiển thị TK `HOAT_DONG` | 3 TK: `cb_01 HOAT_DONG`, `cb_02 KHOA`, `cb_03 XOA` | 1. Click dropdown, scroll toàn bộ | 1. Chỉ hiện `cb_01`<br>2. `cb_02`, `cb_03` không xuất hiện (không chỉ là disabled) | High | 3 TK với 3 trạng thái |
| LDN_FRII06_TC_022 | M06 | High | Dropdown áp dụng BR-AUTH-08 theo ĐV | User HN gõ tìm "Trần" → có TK Trần HN và Trần HCM cùng HOAT_DONG | 1. Click dropdown, gõ "Trần" | 1. Chỉ hiện Trần thuộc `DON_VI_HN`<br>2. Trần HCM KHÔNG xuất hiện | Critical | user HN, 2 TK Trần (HN, HCM) |
| LDN_FRII06_TC_023 | M07 | Low | Ghi chú rỗng cho phép Submit | Đã chọn `nguoi_xu_ly`; Ghi chú để trống | 1. Submit | 1. Submit thành công, không lỗi validation trên Ghi chú | Medium | ghi_chu="" |
| LDN_FRII06_TC_024 | M07 | Low | Ghi chú BVA 1000 ký tự boundary | Ghi chú = chuỗi 1000 ký tự `a` | 1. Paste ghi chú<br>2. Submit | 1. Chấp nhận, Submit thành công<br>2. Audit log lưu đủ 1000 ký tự | Low | ghi_chu=`"a" × 1000` |
| LDN_FRII06_TC_025 | M07 | Low | Ghi chú 1001 ký tự → reject | Paste 1001 ký tự | 1. Paste<br>2. Submit | 1. FE cắt tại 1000 hoặc hiện error "Ghi chú tối đa 1000 ký tự"<br>2. BE reject nếu bypass FE | Low | ghi_chu=`"a" × 1001` |
| LDN_FRII06_TC_026 | M08 | Medium | Thời hạn default = `deadline_sla` của hỏi đáp | Hỏi đáp `deadline_sla=2026-04-26`, mở modal | 1. Quan sát date-picker | 1. Date-picker pre-fill `26/04/2026`<br>2. Format dd/MM/yyyy | High | deadline_sla=`2026-04-26` |
| LDN_FRII06_TC_027 | M08 | Medium | Cho phép override thời hạn | Modal mở với default `26/04/2026` | 1. Click date-picker<br>2. Chọn `28/04/2026`<br>3. Chọn người xử lý<br>4. Submit | 1. Value cập nhật `28/04/2026`<br>2. Submit thành công, DB lưu `thoi_han=2026-04-28` | Medium | thoi_han=`2026-04-28` |
| LDN_FRII06_TC_028 | M08 | Medium | Reject ngày quá khứ (BVA: hôm qua) | Today=2026-04-19 | 1. Chọn `18/04/2026`<br>2. Submit | 1. FE: date-picker disable ngày quá khứ (visually greyed)<br>2. Nếu bypass FE (API trực tiếp với `thoi_han=2026-04-18`) → BE trả lỗi "Thời hạn phải ≥ ngày hiện tại" | Medium | thoi_han=`2026-04-18` |
| LDN_FRII06_TC_029 | M08 | Low | Hôm nay là boundary hợp lệ | Today=2026-04-19 | 1. Chọn `19/04/2026`<br>2. Submit | 1. Chấp nhận, Submit thành công | Low | thoi_han=`2026-04-19` |
| LDN_FRII06_TC_030 | M09 | High | Happy path: Submit phân công thành công từ `TIEP_NHAN` | `HD-20260419-001` trạng_thái=`TIEP_NHAN`, `cb_01 HOAT_DONG workload=3` | 1. Mở modal<br>2. Tick radio `cb_01`<br>3. Ghi chú "Xin anh phụ trách gấp"<br>4. Submit | 1. Toast success "Phân công thành công cho Nguyễn Văn A"<br>2. Modal đóng<br>3. SCR-II-02 refresh: `nguoi_xu_ly=cb_01`, `trang_thai=DANG_XU_LY`, badge trạng thái chuyển màu vàng<br>4. DB: `HOI_DAP.updated_at` mới, `nguoi_xu_ly_id=cb_01.id` | Critical | ma_hd=`HD-20260419-001`, `cb_01` |
| LDN_FRII06_TC_031 | M09 | High | State transition đúng `TIEP_NHAN → DANG_XU_LY` | Như TC_030 | 1. Sau khi Submit thành công<br>2. Truy vấn DB `SELECT trang_thai FROM HOI_DAP WHERE id=...` | 1. `trang_thai='DANG_XU_LY'`<br>2. Cột trạng thái trong bảng SCR-II-01 hiển thị "Đang xử lý" màu vàng | Critical | — |
| LDN_FRII06_TC_032 | M09 | High | Submit với user không có quyền Phân công → 403 | User `cb_pd_01` (CB Phê duyệt, không có quyền Phân công) | 1. Hack gọi API `POST /api/hoi-dap/{id}/phan-cong` với token của `cb_pd_01` | 1. HTTP 403 `{"code":"AUTH-01","message":"Không có quyền phân công"}` | High | user=`cb_pd_01` |
| LDN_FRII06_TC_033 | M10 | Medium | C12 bật khi workload ≥ ngưỡng, Submit nút Xác nhận | `cb_03 workload=12`; tick `cb_03`, Submit | 1. Mở modal<br>2. Tick `cb_03` (badge đỏ đang hiển thị)<br>3. Bấm Submit | 1. Modal C12 xuất hiện: title "Xác nhận phân công", body "CB Nguyễn Văn C đang xử lý 12 yêu cầu. Bạn vẫn muốn phân công?..."<br>2. 2 nút [Hủy] / [Xác nhận phân công] | High | cb_03 workload=12 |
| LDN_FRII06_TC_034 | M10 | Medium | C12 — Hủy → không phân công | Như TC_033, C12 đang mở | 1. Bấm [Hủy] trên C12 | 1. C12 đóng<br>2. Quay lại modal phân công với data giữ nguyên<br>3. DB không thay đổi | Medium | — |
| LDN_FRII06_TC_035 | M10 | Medium | C12 — Xác nhận → phân công thành công | Như TC_033 | 1. Bấm [Xác nhận phân công] | 1. C12 đóng<br>2. Modal phân công đóng<br>3. Toast success<br>4. `HOI_DAP.nguoi_xu_ly_id=cb_03`, `trang_thai=DANG_XU_LY` | High | cb_03 workload=12 |
| LDN_FRII06_TC_036 | M10 | Medium | Workload tính lại ở BE — snapshot FE stale | FE load bảng thấy `cb_01 workload=5`; sau đó có 6 HĐ khác phân công cho `cb_01` (workload thực =11); user chưa refresh, tick `cb_01`, Submit | 1. Submit | 1. BE re-check workload = 11 → trả về flag `requires_confirm=true` + N=11<br>2. FE hiển thị C12 với `N=11` (không phải 5) | High | race condition |
| LDN_FRII06_TC_037 | M11 | High | Reassign từ `DANG_XU_LY`: giữ nguyên trạng thái | `HD-X` `trang_thai=DANG_XU_LY nguoi_xu_ly=cb_01`; phân công lại cho `cb_02` | 1. Vào SCR-II-02<br>2. Click "Phân công" (vẫn hiển thị vì DANG_XU_LY)<br>3. Tick `cb_02`, Submit | 1. Submit thành công<br>2. DB: `nguoi_xu_ly_id=cb_02`, `trang_thai` VẪN là `DANG_XU_LY` (không transition)<br>3. Audit log 1 bản ghi `PHAN_CONG` với old=`cb_01`, new=`cb_02` | Critical | ma_hd `HD-X`, cb_01→cb_02 |
| LDN_FRII06_TC_038 | M11 | Medium | Reassign về chính người cũ | `HD-X` `nguoi_xu_ly=cb_01`; chọn lại `cb_01`, Submit | 1. Click "Phân công"<br>2. Giữ nguyên dropdown `cb_01`<br>3. Bấm Submit | 1. Nút Submit disabled (do không đổi) HOẶC Toast info "Không có thay đổi", modal không đóng<br>2. Không ghi audit log<br>3. Không gửi notification mới | Low | no change |
| LDN_FRII06_TC_039 | M11 | High | Reassign gửi notification cho người mới (không gửi người cũ) | Reassign cb_01→cb_02 | 1. Submit phân công lại | 1. `cb_02` nhận in-app + email<br>2. `cb_01` KHÔNG nhận thông báo mới (có thể nhận thông báo "Bạn đã bị thay thế" nếu có policy — mặc định MVP: không) | High | cb_01→cb_02 |
| LDN_FRII06_TC_040 | M12 | Medium | Lĩnh vực chưa cấu hình mapping → bảng gợi ý trống | Hỏi đáp có `linh_vuc_id=LV-NEW`; chưa có row nào trong `CAU_HINH_PHAN_CONG` cho LV-NEW thuộc ĐV user | 1. Mở modal | 1. Bảng gợi ý hiển thị empty state: "Chưa có cấu hình phân công cho lĩnh vực này. Vui lòng tìm kiếm thủ công bên dưới."<br>2. Dropdown "Người xử lý" vẫn dùng được bình thường | High | linh_vuc=`LV-NEW` không mapping |
| LDN_FRII06_TC_041 | M12 | Medium | Search thủ công vẫn hoạt động khi bảng gợi ý trống | Như TC_040 | 1. Click dropdown<br>2. Search "Trần"<br>3. Chọn 1 CB<br>4. Submit | 1. Dropdown trả về danh sách đầy đủ (không phụ thuộc mapping)<br>2. Submit thành công | Medium | search + submit |
| LDN_FRII06_TC_042 | M13 | High | Trạng thái `DA_DUYET` → ERR-PC-02 | `HD-Y` `trang_thai=DA_DUYET`; CB NV cố phân công qua API | 1. Gọi API `POST /api/hoi-dap/HD-Y/phan-cong` với body hợp lệ | 1. HTTP 422 `{"code":"ERR-PC-02","message":"Hỏi đáp ở trạng thái 'Đã duyệt' không thể phân công"}`<br>2. DB không đổi | Critical | `HD-Y` DA_DUYET |
| LDN_FRII06_TC_043 | M13 | High | Race: hồ sơ bị đổi state giữa lúc modal mở | User A mở modal (`TIEP_NHAN`); User B (QTHT) đổi state sang `HUY`; User A Submit | 1. User B: `UPDATE HOI_DAP SET trang_thai='HUY' WHERE id=X`<br>2. User A: Submit modal đã mở từ trước | 1. BE trả HTTP 409 hoặc 422 với `code=ERR-PC-02`<br>2. Toast lỗi "Trạng thái hồ sơ đã thay đổi. Vui lòng tải lại."<br>3. Modal không đóng tự động | Critical | race A/B |
| LDN_FRII06_TC_044 | M13 | High | Trạng thái `HOAN_THANH` → ERR-PC-02 | `HD-Z` `HOAN_THANH` | 1. API call | 1. ERR-PC-02 | High | `HD-Z` HOAN_THANH |
| LDN_FRII06_TC_045 | M13 | Medium | Trạng thái `MOI` (chưa TIEP_NHAN) → ERR-PC-02 | `HD-W` `MOI` (chưa ai tiếp nhận) | 1. API call | 1. ERR-PC-02 (SRS quy định phải ở `TIEP_NHAN` hoặc `DA_PHAN_CONG` mới phân công) | Medium | `HD-W` MOI |
| LDN_FRII06_TC_046 | M14 | High | In-app notification gửi tức thì cho người được phân công | Phân công `HD-X` cho `cb_02` | 1. Submit thành công<br>2. Login `cb_02` trong tab khác, F5 | 1. Badge chuông trên topbar +1<br>2. Vào `/notifications` thấy mục "Bạn được phân công xử lý: HD-X" chưa đọc (in đậm)<br>3. Click → điều hướng SCR-II-02 của `HD-X` | Critical | cb_02 inbox |
| LDN_FRII06_TC_047 | M14 | High | Email gửi đến ≤ 5 phút (NFR-NOTIF-01) | SMTP hoạt động bình thường, `cb_02.email=cb02@luatdn.vn` | 1. Submit phân công `T0`<br>2. Check mailbox `cb02@luatdn.vn` | 1. Trong vòng 5 phút kể từ `T0`, email đến<br>2. Subject `[PLDN] Bạn vừa được phân công xử lý hỏi đáp HD-X`<br>3. Body chứa: mã HD, tóm tắt, deadline, ghi chú, link deep-link<br>4. Log hệ thống: `email_sent_at - event_at <= 300s` | Critical | SMTP live |
| LDN_FRII06_TC_048 | M14 | Medium | SMTP fail → UPDATE vẫn thành công + alert QTHT | Tắt SMTP server / queue delay > 5 phút; phân công | 1. Submit | 1. Modal: toast success (UPDATE commit thành công, in-app notif đi)<br>2. Email không đến trong 5 phút<br>3. Monitoring/log ghi nhận queue_delay>300s → alert QTHT qua kênh riêng (in-app cho role QTHT)<br>4. DB state đúng: `trang_thai=DANG_XU_LY` | High | SMTP down |
| LDN_FRII06_TC_049 | M15 | High | Audit log ghi `PHAN_CONG` với JSON old→new | Reassign `cb_01 → cb_02` | 1. Submit<br>2. Query `SELECT * FROM AUDIT_LOG WHERE entity_type='HOI_DAP' AND entity_id='HD-X' ORDER BY thoi_gian DESC LIMIT 1` | 1. 1 row với `hanh_dong='PHAN_CONG'`, `nguoi_thao_tac=cb_nv_hn_01`, `module='HOI_DAP'`<br>2. `chi_tiet` JSON gồm: `[{"field":"nguoi_xu_ly_id","old":"cb_01","new":"cb_02"}, {"field":"trang_thai","old":"DANG_XU_LY","new":"DANG_XU_LY"}]` (hoặc tương đương) | Critical | cb_01→cb_02 |
| LDN_FRII06_TC_050 | M15 | High | Audit log immutable — UPDATE/DELETE bị chặn | Row audit log của TC_049 | 1. Thử `UPDATE AUDIT_LOG SET chi_tiet='...' WHERE id=...`<br>2. Thử `DELETE FROM AUDIT_LOG WHERE id=...`<br>3. Kể cả với user QTHT | 1. Cả UPDATE/DELETE fail (DB trigger BEFORE UPDATE/DELETE raise exception hoặc thiếu quyền)<br>2. Row audit không thay đổi | Critical | DB direct |
| LDN_FRII06_TC_051 | M15 | High | Audit log ghi khi phân công lần đầu (không reassign) | `HD-W TIEP_NHAN` → phân công `cb_01` lần đầu | 1. Submit<br>2. Query AUDIT_LOG | 1. 1 row `PHAN_CONG`, `chi_tiet` có `[{"field":"nguoi_xu_ly_id","old":null,"new":"cb_01"}, {"field":"trang_thai","old":"TIEP_NHAN","new":"DANG_XU_LY"}]` | High | first assignment |
| LDN_FRII06_TC_052 | M16 | Low | Nút X đóng modal | Modal đang mở, đã nhập ghi chú | 1. Click icon X | 1. Modal đóng<br>2. Dữ liệu đã nhập bị xoá (không persist)<br>3. DB không đổi, không audit log | Low | — |
| LDN_FRII06_TC_053 | M16 | Low | Nút Hủy đóng modal | Modal đang mở | 1. Click "Hủy" | 1. Modal đóng<br>2. Y hệt TC_052 | Low | — |
| LDN_FRII06_TC_054 | M16 | Low | Phím ESC đóng modal | Modal đang mở, focus trong modal | 1. Nhấn ESC | 1. Modal đóng (a11y)<br>2. Không cần confirm dù đã nhập dữ liệu (MVP) | Low | — |
| LDN_FRII06_TC_055 | M16 | Low | Click overlay (scrim) KHÔNG đóng modal | Modal đang mở | 1. Click vùng tối ngoài modal | 1. Modal vẫn mở (tránh user mất dữ liệu do nhầm) | Low | — |
| LDN_FRII06_TC_056 | M17 | Medium | Optimistic lock: 2 CB cùng submit 1 hồ sơ | User X và Y cùng mở modal cho `HD-A`, X submit trước (cb_01); sau 2s Y submit (cb_02) | 1. X Submit `T0`<br>2. Y Submit `T0+2s` | 1. X: thành công, `updated_at` mới<br>2. Y: HTTP 409 `{"code":"CONFLICT","message":"Bản ghi đã được người khác cập nhật, vui lòng tải lại"}`<br>3. Y thấy toast lỗi, modal giữ mở | High | concurrent X/Y |
| LDN_FRII06_TC_057 | M17 | Medium | Double-click Submit → idempotent (không tạo 2 audit log) | Click Submit 2 lần liên tiếp trong <200ms | 1. User spam click Submit 3 lần | 1. BE chỉ xử lý 1 request (frontend disable nút sau click đầu HOẶC BE idempotent key)<br>2. AUDIT_LOG chỉ có 1 row<br>3. Email chỉ gửi 1 lần | Medium | spam click |
| LDN_FRII06_TC_058 | M17 | Medium | Mất kết nối trong lúc Submit → retry an toàn | Submit → ngắt mạng (devtools offline) trước khi nhận response | 1. Submit<br>2. Chặn response (offline)<br>3. Bật mạng, Submit lại | 1. Nếu request đầu đã commit ở BE → lần 2 detect idempotent key → trả 200 với cùng kết quả (hoặc 409)<br>2. Nếu request đầu chưa commit → lần 2 commit bình thường<br>3. Không bao giờ có 2 bản ghi audit log cho cùng phân công | Medium | offline/retry |

---

## Tổng kết & Traceability ngược

| TC range | Module bao phủ | Risk | Số TC |
|----------|----------------|------|-------|
| TC_001 – TC_004 | M01 Truy cập & phân quyền | High | 4 |
| TC_005 – TC_007 | M02 Header + thông tin tóm tắt | Low | 3 |
| TC_008 – TC_012 | M03 Bảng gợi ý | High | 5 |
| TC_013 – TC_015 | M04 Badge workload | Medium | 3 |
| TC_016 – TC_018 | M05 Row vô hiệu hóa | High | 3 |
| TC_019 – TC_022 | M06 Dropdown Người xử lý | High | 4 |
| TC_023 – TC_025 | M07 Ghi chú | Low | 3 |
| TC_026 – TC_029 | M08 Thời hạn xử lý | Medium | 4 |
| TC_030 – TC_032 | M09 Submit | High | 3 |
| TC_033 – TC_036 | M10 C12 confirm workload | Medium | 4 |
| TC_037 – TC_039 | M11 Reassign | High | 3 |
| TC_040 – TC_041 | M12 Chưa cấu hình mapping | Medium | 2 |
| TC_042 – TC_045 | M13 Exception trạng thái | High | 4 |
| TC_046 – TC_048 | M14 Notification | High | 3 |
| TC_049 – TC_051 | M15 Audit Log | High | 3 |
| TC_052 – TC_055 | M16 Cancel/Close | Low | 4 |
| TC_056 – TC_058 | M17 Concurrent/Race | Medium | 3 |
| **Tổng** | **17 Modules** | — | **58** |

**Ambiguities đã giải quyết (áp dụng assumption):** Q1–Q12 (xem Bước 2). Khi CĐT chốt giá trị thực tế khác (ví dụ `WORKLOAD_THRESHOLD` ≠ 10, max `ghi_chu` ≠ 1000), cập nhật test data ở các TC liên quan mà không cần thay đổi cấu trúc.

**Nguồn trích dẫn:** SRS `FR-II-06 (UC15)`, UX-Spec `MH-02.3 / SCR-II-03`, `FR-II-NEW-01`, `SM-HOIDAP`, `BR-AUTH-01`, `BR-AUTH-08`, `BR-DATA-05`, `NFR-NOTIF-01`, `INT-06` — đã query từ NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` ngày 2026-04-19.
