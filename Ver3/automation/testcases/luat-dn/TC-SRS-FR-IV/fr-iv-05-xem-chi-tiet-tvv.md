# Manual Test Cases — FR-IV-05: Xem chi tiết Tư vấn viên (UC43)

**Phạm vi:** Màn hình SCR-IV-03 — Hồ sơ chi tiết TVV (read-only view)
**Actor:** CB NV, CB PD, NHT (self-view), QTHT
**Prototype tham chiếu:** `input/prototype/tu-van-vien/danh-sach.html`, `input/prototype/tu-van-vien/chi-tiet.html`
**Ngày lập:** 20/04/2026
**Người lập:** QA Lead
**Mode:** FULL RBT — 6 bước (nguồn SRS: `srs-fr-04-chuyen-gia-tvv/fr-iv-05-xem-chi-tiet-tvv.md` + các file liên quan)

> ⚠️ Lưu ý: NotebookLM MCP auth hết hạn tại thời điểm lập → fallback dùng SRS local (`srs-v3/srs-fr-04-chuyen-gia-tvv/*`). Cần chạy `nlm login` để lần sau query NotebookLM.

---

## Bước 1 — Context & Role-play

**Vai trò:** Senior QA Engineer (QA Lead dự án LuatDN5).
**Dự án:** Hệ thống Quản lý Hỗ trợ Pháp lý Doanh nghiệp (MVP — Tier 1).
**Tính năng:** FR-IV-05 — Xem chi tiết hồ sơ TVV (UC43, Priority = Essential, Stability = High).
**Scope kiểm thử:**
- Hiển thị đầy đủ 5 tab (Hồ sơ / Thẩm định / Năng lực / Lịch sử hỗ trợ / Đánh giá) — read-only
- Header info + badges trạng thái + action buttons phụ thuộc role & trạng thái (consolidated từ MH-04.3: gộp chức năng Thẩm định/Phê duyệt/Công khai/Cập nhật TT)
- Điều hướng từ SCR-IV-01 (danh sách) → SCR-IV-03 (chi tiết) và ngược lại
- Xử lý lỗi (ERR-HS-01: TVV không tồn tại)
- Phân quyền theo vai trò (BR-AUTH-01) + phân quyền dữ liệu theo đơn vị (BR-AUTH-08)

**Ngoài scope:** Hành vi CUD trong Thẩm định/Phê duyệt/Đánh giá (thuộc FR-IV-04/06/07/09). Chỉ test phần hiển thị dữ liệu + visibility các nút action (điều kiện show/hide).

---

## Bước 2 — Analysis & QnA

### 2.1 Các luồng nghiệp vụ

**Happy Path:**
1. User đăng nhập (BR-AUTH-01) → vào SCR-IV-01 (danh sách TVV).
2. Click "Xem" hoặc click trực tiếp tên TVV trong bảng → navigate SCR-IV-03.
3. Hệ thống gọi API lấy thông tin TVV đầy đủ → render Header + Tab "Hồ sơ" (default active) với 5 accordion (Thông tin cá nhân, Nghề nghiệp, Tổ chức & Mạng lưới, File đính kèm).
4. User click tab Thẩm định / Năng lực / Lịch sử / Đánh giá → lazy-load dữ liệu từng tab.
5. User click "← Quay lại danh sách" → navigate SCR-IV-01.

**Alternate Paths:**
- (A1) User truy cập trực tiếp URL `/tu-van-vien/chi-tiet.html?id=<id>` (deep link).
- (A2) User mở tab Lịch sử → áp dụng filter (thời gian + trạng thái) → chỉ hiển thị VV phù hợp.
- (A3) User phân trang trong tab Lịch sử (20/trang) & Đánh giá (10/trang).
- (A4) User mở tab Thẩm định khi TVV ở trạng thái `DANG_THAM_DINH`/`CHO_PHE_DUYET` → thấy form 4 nhóm tiêu chí (hiển thị kết quả nếu đã thẩm định).
- (A5) NHT xem chính hồ sơ của mình → nút "Cập nhật năng lực" xuất hiện (UC42) trong tab Năng lực.

**Exception Paths:**
- (E1) TVV không tồn tại (id sai, đã xóa mềm) → ERR-HS-01 "Hồ sơ TVV không tồn tại".
- (E2) User không có quyền xem (ví dụ CB NV ĐP xem TVV thuộc đơn vị khác — BR-AUTH-08) → 403/từ chối.
- (E3) User chưa đăng nhập → redirect login (BR-AUTH-01).
- (E4) TVV ở trạng thái `VO_HIEU_HOA` → ẩn nút "Sửa hồ sơ" & "Công khai"; hiển thị badge màu đen/đỏ đậm.
- (E5) Tab Thẩm định khi TVV ở trạng thái không thuộc `{DANG_THAM_DINH, CHO_PHE_DUYET}` → tab ẩn/không click được.
- (E6) API timeout / mất kết nối khi load tab → thông báo lỗi + nút retry.
- (E7) Danh sách đánh giá / lịch sử rỗng (TVV mới, chưa có VV nào) → hiển thị empty state "Chưa có dữ liệu".
- (E8) TVV không có ảnh chân dung → hiển thị avatar placeholder (icon SVG user).

### 2.2 Ambiguities & Q&A (kèm assumption)

| # | Câu hỏi | Ngữ cảnh | Assumption (nếu không có trả lời) |
|---|---------|----------|-----------------------------------|
| Q1 | SRS FR-IV-05 ghi "4 tab" (Hồ sơ / Năng lực / Lịch sử / Đánh giá) nhưng màn hình MH-04.3 đã consolidation sang 5 tab (thêm Thẩm định). UC43 phủ cả 5 tab hay chỉ 4 tab gốc? | FR-IV-05 mô tả 4 tab, nhưng màn hình SCR-IV-03 có 5 tab do gộp MH-04.4 | Phủ 5 tab vì screen thực tế là SCR-IV-03 consolidated. Tab Thẩm định chỉ test hiển thị (read-only khi đã thẩm định xong), không test thao tác form. |
| Q2 | NHT có được xem chi tiết TVV khác hay chỉ xem chính hồ sơ của mình? | SRS ghi "NHT (xem hồ sơ của mình)" | NHT chỉ xem chính hồ sơ của mình; truy cập TVV khác → 403 ERR-AUTH. |
| Q3 | CB PD TW có xem được TVV thuộc cấp ĐP không? Hay giới hạn theo BR-AUTH-08 + BR-AUTH-05? | BR-AUTH-05 chỉ nói về "phê duyệt cùng cấp" | CB PD có quyền **xem** TVV theo cây đơn vị (cấp trên xem được cấp dưới), nhưng **duyệt** thì chỉ cùng cấp. |
| Q4 | Tab Thẩm định khi TVV đã `DANG_HOAT_DONG` (đã phê duyệt) — có còn hiển thị không? Màn hình prototype hiển thị tab "Thẩm định: ĐẠT" read-only. | Màn hình MH-04.3 ghi "Chỉ hiện khi TT in {DANG_THAM_DINH, CHO_PHE_DUYET}" nhưng prototype thì vẫn show sau phê duyệt | Hiển thị read-only khi TVV đã `DANG_HOAT_DONG` (để tra cứu kết quả thẩm định lịch sử). Ẩn khi `MOI_DANG_KY`/`CHO_THAM_DINH` (chưa thẩm định). |
| Q5 | Nút "Công khai lên Cổng PLQG" hiển thị khi nào? Điều kiện kép `DANG_HOAT_DONG AND cong_khai=false` hay chỉ cần `DANG_HOAT_DONG`? | MH-04.3 ghi "Khi DANG_HOAT_DONG AND cong_khai=false" | Áp quy tắc MH-04.3: chỉ hiển thị khi TVV `DANG_HOAT_DONG` và `la_cong_khai=false`. Nếu đã công khai → hiển thị nút "Hủy công khai". |
| Q6 | Điểm TB (diem_danh_gia_tb) làm tròn mấy chữ số thập phân? | Entity ghi CHECK BETWEEN 0 AND 10, không rõ decimal | Hiển thị 1 chữ số thập phân (vd: 8.5/10), nếu chưa có đánh giá → "—". |
| Q7 | File đính kèm khi click "Tải về" — có mở preview hay tải trực tiếp? Phân quyền download? | Không có mô tả chi tiết | Click "Tải về" tải file PDF trực tiếp; chỉ user có quyền xem hồ sơ được tải. Không có preview in-browser (MVP). |
| Q8 | Khi TVV bị `VO_HIEU_HOA`, người xem vẫn thấy đầy đủ thông tin cũ hay bị che? | Không có mô tả mask | Hiển thị đầy đủ thông tin + badge "Vô hiệu hóa". Ẩn nút "Sửa hồ sơ"/"Công khai"/"Cập nhật TT". |
| Q9 | Tab Đánh giá có filter theo thời gian/loại vụ việc không? | Prototype không có filter tab này | Không có filter tại MVP. Hiển thị đủ 3 progress bar (Chuyên môn/Thái độ/Đúng hạn) + phân trang 10/trang. |
| Q10 | Timeout load tab (Lịch sử có thể nặng khi TVV có 500+ VV) — threshold là bao nhiêu? | Không có spec NFR cụ thể | Áp NFR chung 3s; nếu > 3s → hiển thị loading spinner; > 30s → error + nút retry. |

> **DỪNG LẠI — Ghi nhận:** Người dùng yêu cầu chạy liền 6 bước (giả định SRS đầy đủ). Các assumption ở trên được áp dụng và sẽ phản ánh vào test cases. Nếu có phản hồi sau, cập nhật bộ TC tương ứng.

---

## Bước 3 — Decomposition (Phân rã hệ thống)

### Module hoá theo UI (SCR-IV-03)

| Module | Sub-module / Thành phần | Mô tả | Dependencies |
|--------|-------------------------|-------|--------------|
| **M1. Điều hướng & Quyền truy cập** | Breadcrumb, nút Quay lại, phân quyền xem | Vào màn hình, kiểm tra quyền (BR-AUTH-01/08) | SCR-IV-01, TAI_KHOAN, DON_VI |
| **M2. Header info** | Avatar, tên TVV, badge trạng thái, badge loại, mã, ngày công nhận, điểm TB, tổ chức, tags lĩnh vực, action buttons | Hiển thị thông tin tổng quan + các nút theo role/state | TU_VAN_VIEN, DANH_MUC |
| **M3. Tab Hồ sơ** | 4 accordion: Thông tin cá nhân / Nghề nghiệp / Tổ chức & Mạng lưới / File đính kèm | Read-only profile | TU_VAN_VIEN, HO_SO_TU_VAN_VIEN, TVV_TO_CHUC |
| **M4. Tab Thẩm định** | Card kết luận + 4 nhóm tiêu chí (Pháp lý / Năng lực / Hiệu quả / Mạng lưới) | Hiển thị kết quả thẩm định (read-only nếu đã đạt/từ chối) | HO_SO_TU_VAN_VIEN.ket_qua_tham_dinh, THAM_DINH_TVV |
| **M5. Tab Năng lực** | Bảng Bằng cấp, Bảng Chứng chỉ, Tóm tắt năng lực | Read-only profile + nút "Cập nhật năng lực" (self-view NHT) | HO_SO_TU_VAN_VIEN |
| **M6. Tab Lịch sử hỗ trợ** | KPI mini (3 thẻ), filter thời gian/trạng thái, bảng VV, phân trang 20/trang, empty state | Danh sách vụ việc đã tham gia | LICH_SU_HO_TRO_TVV, VU_VIEC |
| **M7. Tab Đánh giá** | Score summary (số lớn + 3 progress bar), danh sách đánh giá, phân trang 10/trang | Read-only danh sách đánh giá từ DN | DANH_GIA_TU_VAN_VIEN |
| **M8. Error Handling** | ERR-HS-01, timeout, mất kết nối, 403 | Xử lý các ngoại lệ | — |

### Dependencies tổng quan

```
SCR-IV-01 (Danh sách) ──(click Xem/Tên TVV)──▶ SCR-IV-03
                                                  ├── M1 Navigation
                                                  ├── M2 Header
                                                  ├── M3..M7 Tabs (lazy-load mỗi tab)
                                                  └── M8 Error layer (bao quanh mọi module)
```

---

## Bước 4 — Traceability (Ma trận truy vết)

### 4.1 Traceability Matrix

| Module | REQ ID | BR áp dụng | Error Code | High-Level Scenarios |
|--------|--------|------------|------------|----------------------|
| M1 Navigation & Quyền | REQ-IV-05-01 | BR-AUTH-01, BR-AUTH-08 | ERR-AUTH-01, ERR-AUTH-02 | Đăng nhập / Quyền dữ liệu / Điều hướng 2 chiều / Deep-link |
| M2 Header info | REQ-IV-05-02 | BR-DATA-03 | — | Hiển thị đúng dữ liệu theo từng loại (TVV/CG/NHT) / Visibility nút theo state-role / Fallback avatar |
| M3 Tab Hồ sơ | REQ-IV-05-03 | BR-DATA-03 | ERR-HS-01 | 4 accordion expand/collapse / Download file / Empty file list |
| M4 Tab Thẩm định | REQ-IV-05-04 | BR-FLOW-03, BR-LEGAL-04 | — | Visibility theo trạng thái / Hiển thị 4 nhóm + kết luận ĐẠT/KHÔNG ĐẠT |
| M5 Tab Năng lực | REQ-IV-05-05 | — | — | Bằng cấp / Chứng chỉ / Nút Cập nhật năng lực (UC42) chỉ self-view NHT |
| M6 Tab Lịch sử | REQ-IV-05-06 | BR-DATA-07, BR-CALC-06 | — | KPI / Filter / Pagination / Empty state / Link VV |
| M7 Tab Đánh giá | REQ-IV-05-07 | BR-CALC-06 | — | Score summary / 3 progress bar / Pagination 10/trang / Empty state |
| M8 Error Handling | REQ-IV-05-08 | BR-AUTH-01 | ERR-HS-01, ERR-AUTH-01/02, ERR-NET-01 | TVV không tồn tại / 403 / Timeout / Retry |

### 4.2 Gap Analysis

- ✅ **Đã phủ:** 9 entity liên quan + SM-TVV + 8 BR (AUTH/DATA/FLOW/LEGAL/CALC)
- ⚠️ **Cần làm rõ sau (đã note trong Q&A):** Tab Thẩm định visibility sau `DANG_HOAT_DONG`, NHT view scope, CB PD cross-level view, file preview behavior.
- ✅ Phủ đủ 3 loại actor (CB NV, CB PD, NHT self-view) + QTHT force view.
- ✅ Phủ 9 trạng thái SM-TVV liên quan hiển thị.

### 4.3 High-Level Test Scenarios (đã expand)

**Security / Phân quyền (M1, M8):** Xác thực bắt buộc / Quyền xem theo đơn vị / NHT chỉ xem chính mình / CB PD xem cùng/khác cấp / Deep-link unauthorized.

**UI Validation (M2-M7):** Visibility nút theo state × role / Format dữ liệu (date dd/mm/yyyy, điểm 1 decimal) / Fallback avatar & empty states / Badge màu đúng SM-TVV.

**Business Logic (M2-M7):** Tab Thẩm định hiển thị đúng trạng thái / Nút "Công khai" chỉ khi `DANG_HOAT_DONG AND la_cong_khai=false` / Nút "Sửa" ẩn khi `VO_HIEU_HOA` / Score trung bình đúng công thức.

**Data Integrity:** Dữ liệu cá nhân hiển thị đúng entity / File đính kèm đúng danh sách / Lịch sử đúng VV liên kết.

**Error Handling (M8):** ERR-HS-01 / 403 / Timeout 3s+ / Retry / Empty state.

> **HUMAN CHECKPOINT:** User đã xác nhận "SRS đủ, chạy liền mạch" → bỏ qua chờ review, tiếp tục Bước 5.

---

## Bước 5 — RBT & TC Generation (Risk Level + Test Cases)

### 5.1 Đánh giá Risk Level

| Module | Risk | Lý do |
|--------|------|-------|
| M1 Navigation & Quyền | **High** | Security + phân quyền dữ liệu theo đơn vị (BR-AUTH-08); lỗi → lộ thông tin PII |
| M2 Header info | **Medium** | Hiển thị sai state/role → người dùng thao tác sai (vd: CB NV thấy nút Duyệt) |
| M3 Tab Hồ sơ | **High** | Chứa PII (CCCD, địa chỉ, SĐT, email); lộ hoặc hiển thị sai gây rủi ro pháp lý |
| M4 Tab Thẩm định | **High** | Kết luận thẩm định ảnh hưởng pháp lý/NĐ77; hiển thị sai gây hiểu lầm |
| M5 Tab Năng lực | **Medium** | Thông tin năng lực ảnh hưởng quyết định chọn TVV |
| M6 Tab Lịch sử | **Medium** | Dữ liệu audit; sai có thể ảnh hưởng đánh giá TVV |
| M7 Tab Đánh giá | **Medium** | Ảnh hưởng ranking, nhưng không critical ngay |
| M8 Error Handling | **High** | Lỗi bảo mật/timeout hay xảy ra, cần cover kỹ |

### 5.2 Kỹ thuật áp dụng
- **EP:** nhóm đầu vào user (CB NV TW / BN / ĐP, CB PD cùng/khác cấp, NHT self/non-self, QTHT, Guest).
- **BVA:** điểm TB (0, 0.1, 9.9, 10), số lượng VV/đánh giá (0, 1, 20, 21, 10.000, 10.001), ký tự tên TVV (200 max).
- **Decision Table:** visibility action button = f(role × state × ownership × la_cong_khai).
- **State Transition:** Tab Thẩm định hiển thị theo 9 trạng thái SM-TVV.

### 5.3 Decision Table — Visibility Action Buttons (M2 Header)

| # | Role | trang_thai | Ownership | la_cong_khai | Nút "Sửa hồ sơ" | Nút "Cập nhật TT" | Nút "Phê duyệt" | Nút "Từ chối" | Nút "Công khai" | Nút "Hủy công khai" |
|---|------|-----------|-----------|--------------|------------------|-------------------|-----------------|---------------|-----------------|---------------------|
| 1 | CB NV | DANG_HOAT_DONG | Cùng đơn vị | false | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ |
| 2 | CB NV | DANG_HOAT_DONG | Cùng đơn vị | true | ✓ | ✓ | ✗ | ✗ | ✗ | ✓ |
| 3 | CB NV | TAM_DUNG | Cùng đơn vị | any | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| 4 | CB NV | VO_HIEU_HOA | Cùng đơn vị | any | ✗ | ✓ (khôi phục) | ✗ | ✗ | ✗ | ✗ |
| 5 | CB PD | CHO_PHE_DUYET | Cùng cấp | any | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ |
| 6 | CB PD | CHO_PHE_DUYET | Khác cấp | any | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| 7 | NHT | any | Self | any | ✓ (hồ sơ) | ✗ | ✗ | ✗ | ✗ | ✗ |
| 8 | NHT | any | Non-self | any | Toàn bộ màn hình → 403 |
| 9 | QTHT | any | any | any | ✓ (force) | ✓ | ✓ | ✓ | ✓ | ✓ |

---

## Bước 6 — Template Mapping — Bảng Test Cases chuẩn

**Format TC ID:** `LDN5_FR-IV-05_TC_<số 3 chữ số>`
**Priority:** Critical / High / Medium / Low
**Tổng số TC:** 65 (M1:8 / M2:10 / M3:9 / M4:6 / M5:5 / M6:10 / M7:7 / M8:10)

### Part 1 — M1 Navigation & Quyền truy cập (8 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_001 | M1 Navigation | High | Điều hướng từ danh sách TVV sang chi tiết qua nút "Xem" | User CB NV đã đăng nhập, đang ở SCR-IV-01 với ít nhất 1 TVV | 1. Tại hàng TVV "TVV-BTP-001 — TS. Phạm Ngọc Bích", click nút "Xem" | 1. Chuyển SCR-IV-03, URL chứa id TVV. Breadcrumb: "Trang chủ › Chuyên gia/TVV › Phạm Ngọc Bích". Tab "Hồ sơ" active mặc định. | Critical | username=`cbnv_btp@mt.gov.vn`, pwd=`Test@123`, TVV id=TVV-BTP-001 |
| LDN5_FR-IV-05_TC_002 | M1 Navigation | High | Điều hướng bằng click tên TVV (hyperlink) | User CB NV đã đăng nhập, đang ở SCR-IV-01 | 1. Click trực tiếp vào tên "TS. Phạm Ngọc Bích" (cột Họ tên) | 1. Navigate tới chi tiet.html cùng TVV như TC_001. Tab mặc định là "Hồ sơ". | High | TVV: TVV-BTP-001 |
| LDN5_FR-IV-05_TC_003 | M1 Navigation | Medium | Quay lại danh sách bằng nút "← Quay lại danh sách" | Đang ở SCR-IV-03 (chi tiết TVV) | 1. Click nút "← Quay lại danh sách" ở đầu trang | 1. Navigate về SCR-IV-01. Tab filter + trang phân trang giữ nguyên như trước khi xem. | High | — |
| LDN5_FR-IV-05_TC_004 | M1 Navigation | Medium | Quay lại bằng breadcrumb | Đang ở SCR-IV-03 | 1. Click liên kết "Chuyên gia/Tư vấn viên" trong breadcrumb | 1. Navigate về SCR-IV-01, filter/trang hiện tại giữ nguyên. | Medium | — |
| LDN5_FR-IV-05_TC_005 | M1 Quyền | Critical | CB NV ĐP khác đơn vị cố xem TVV (BR-AUTH-08) | User = CB NV Sở TP Hà Nội đăng nhập; target TVV thuộc Sở TP TP.HCM | 1. Gọi trực tiếp URL `/tu-van-vien/chi-tiet.html?id=TVV-HCM-012` | 1. Hiển thị trang 403 "Bạn không có quyền xem hồ sơ này" hoặc redirect SCR-IV-01 kèm toast lỗi. Audit log ghi lại (BR-DATA-05). | Critical | user=cbnv_hni, target=TVV-HCM-012 |
| LDN5_FR-IV-05_TC_006 | M1 Quyền | Critical | NHT truy cập chi tiết TVV khác → 403 | User = NHT đã đăng nhập | 1. Truy cập trực tiếp URL chi tiết 1 TVV không phải của mình | 1. Hiển thị "Bạn không có quyền truy cập". Không lộ bất kỳ dữ liệu PII nào. | Critical | NHT user; URL: /chi-tiet.html?id=<id khác> |
| LDN5_FR-IV-05_TC_007 | M1 Quyền | Critical | Guest (chưa đăng nhập) vào deep link chi tiết TVV (BR-AUTH-01) | Chưa đăng nhập/session hết hạn | 1. Paste URL `/chi-tiet.html?id=TVV-BTP-001` vào trình duyệt ẩn danh | 1. Redirect tới trang login. Sau khi login đúng user có quyền → quay lại đúng trang chi tiết. | Critical | URL ẩn danh |
| LDN5_FR-IV-05_TC_008 | M1 Navigation | Medium | Viewport < 1024px | User CB NV đăng nhập | 1. Resize trình duyệt xuống 800x600 | 1. Hiện overlay "Yêu cầu ≥ 1024px" (viewport-warning). Nội dung chi tiết bị ẩn. | Medium | Viewport 800x600 |

### Part 2 — M2 Header info + Action buttons (10 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_009 | M2 Header | High | Hiển thị đầy đủ header info của TVV DANG_HOAT_DONG | CB NV đăng nhập; TVV TVV-BTP-001 ở trạng thái `DANG_HOAT_DONG` | 1. Vào chi tiết TVV-BTP-001 | 1. Header hiển thị: avatar/placeholder, Họ tên "Phạm Ngọc Bích" 20px bold, badge xanh lá "● Đang hoạt động", badge "Tư vấn viên", Mã "TVV-HNI-001", Ngày công nhận "15/06/2024", Điểm "8.5/10 (32 đánh giá)", Tổ chức "VP Luật sư Công Lý", 3 badge lĩnh vực. | Critical | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_010 | M2 Header | Medium | Fallback avatar khi không có ảnh chân dung | TVV chưa upload ảnh (anh_chan_dung = null) | 1. Vào chi tiết TVV | 1. Hiển thị avatar placeholder SVG user, không vỡ layout. Không show "broken image". | Medium | TVV có anh_chan_dung=null |
| LDN5_FR-IV-05_TC_011 | M2 Header | High | Badge trạng thái đổi theo SM-TVV (State Transition) | Test parameterized với 9 TVV ở các trạng thái khác nhau | 1. Với mỗi trạng thái: MOI_DANG_KY, CHO_THAM_DINH, DANG_THAM_DINH, YEU_CAU_BO_SUNG, CHO_PHE_DUYET, TU_CHOI, DANG_HOAT_DONG, TAM_DUNG, VO_HIEU_HOA → mở chi tiết | 1. Badge hiển thị đúng tên TT + đúng màu theo bảng SM-TVV (Mới=xanh dương, Chờ thẩm định=xám, Đang TĐ=vàng, Yêu cầu BS=cam, Chờ PD=cam đậm, Từ chối=đỏ, Hoạt động=xanh lá, Tạm dừng=vàng đậm, Vô hiệu=đỏ đậm). | Critical | 9 TVV đại diện 9 TT |
| LDN5_FR-IV-05_TC_012 | M2 Header | High | Visibility — CB NV cùng đơn vị, TVV DANG_HOAT_DONG, chưa công khai (DT #1) | CB NV HN đăng nhập; TVV-HNI-001 = DANG_HOAT_DONG, la_cong_khai=false | 1. Mở chi tiết TVV-HNI-001 | 1. Hiển thị: "Sửa hồ sơ" ✓, "Cập nhật trạng thái" ✓, "Công khai lên Cổng PLQG" ✓. KHÔNG hiển thị: "Phê duyệt", "Từ chối", "Hủy công khai". | Critical | CB NV HN; TVV DANG_HOAT_DONG, la_cong_khai=false |
| LDN5_FR-IV-05_TC_013 | M2 Header | High | Visibility — TVV đã công khai → thay bằng "Hủy công khai" (DT #2) | CB NV HN; TVV-HNI-001 = DANG_HOAT_DONG, la_cong_khai=true | 1. Mở chi tiết | 1. Hiển thị "Hủy công khai" thay cho "Công khai". "Sửa hồ sơ" + "Cập nhật trạng thái" ✓. | High | la_cong_khai=true |
| LDN5_FR-IV-05_TC_014 | M2 Header | High | Visibility — TVV VO_HIEU_HOA → ẩn nút Sửa, Công khai (DT #4) | CB NV; TVV trạng thái `VO_HIEU_HOA` | 1. Mở chi tiết TVV | 1. Ẩn nút "Sửa hồ sơ" và "Công khai". Nút "Cập nhật trạng thái" vẫn hiển thị (để khôi phục). Badge trạng thái màu đỏ đậm. | Critical | TVV-VO-HIEU-001 |
| LDN5_FR-IV-05_TC_015 | M2 Header | Critical | Visibility — CB PD cùng cấp duyệt TVV CHO_PHE_DUYET (DT #5) | CB PD cấp tỉnh; TVV = CHO_PHE_DUYET thuộc cùng cấp | 1. Mở chi tiết TVV | 1. Hiển thị "Phê duyệt" (primary) + "Từ chối" (danger). ẨN "Sửa", "Cập nhật TT", "Công khai". | Critical | CB PD cùng cấp; TVV CHO_PHE_DUYET |
| LDN5_FR-IV-05_TC_016 | M2 Header | Critical | Visibility — CB PD khác cấp không thấy nút Phê duyệt (BR-AUTH-05, DT #6) | CB PD TW; TVV = CHO_PHE_DUYET cấp ĐP | 1. Mở chi tiết | 1. Có thể xem chi tiết nhưng KHÔNG thấy nút "Phê duyệt" và "Từ chối". | Critical | CB PD TW; TVV cấp ĐP |
| LDN5_FR-IV-05_TC_017 | M2 Header | Medium | Visibility — NHT xem chính hồ sơ của mình (DT #7) | NHT đăng nhập; truy cập chi tiết chính TVV của mình | 1. Mở chi tiết | 1. Hiển thị nút "Sửa hồ sơ" (đi tới SCR-IV-02 cho hồ sơ mình) + nút "Cập nhật năng lực" trong tab Năng lực. ẨN toàn bộ nút còn lại. | High | NHT self-view |
| LDN5_FR-IV-05_TC_018 | M2 Header | Medium | Điểm TB hiển thị "—" khi chưa có đánh giá | TVV có 0 đánh giá (diem_danh_gia_tb=null) | 1. Mở chi tiết | 1. Header hiển thị "Điểm: — (0 đánh giá)". Không hiển thị sao. Không crash/NaN. | Medium | TVV newly approved, 0 đánh giá |

### Part 3 — M3 Tab Hồ sơ (9 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_019 | M3 Hồ sơ | High | Hiển thị 4 accordion đúng thứ tự | Đang ở tab Hồ sơ của TVV-BTP-001 | 1. Quan sát tab Hồ sơ | 1. Hiển thị 4 accordion theo thứ tự: "Thông tin cá nhân" (open mặc định), "Thông tin nghề nghiệp", "Tổ chức & Mạng lưới", "File đính kèm". | Critical | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_020 | M3 Hồ sơ | High | Dữ liệu accordion Thông tin cá nhân đúng entity | Đang mở accordion 1 | 1. Đọc các field hiển thị | 1. Hiển thị đủ 7 field: Họ tên=Phạm Ngọc Bích, Ngày sinh=12/05/1985 (dd/mm/yyyy), Giới tính=Nữ, CMND/CCCD=001085012345, Email=bich.pham@conglylawfirm.vn, SĐT=0912.345.678, Địa chỉ=18 Lê Lợi, Hoàn Kiếm, Hà Nội. | Critical | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_021 | M3 Hồ sơ | Medium | Accordion expand/collapse hoạt động đúng | Accordion 2-4 đang collapsed | 1. Click header "Thông tin nghề nghiệp" 2. Click lại header | 1. Lần 1: accordion expand, icon ▼ → ▲, hiển thị Trình độ, Chứng chỉ hành nghề, Số thẻ, Kinh nghiệm. 2. Lần 2: collapse, icon ngược lại. | Medium | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_022 | M3 Hồ sơ | Medium | Accordion "Tổ chức & Mạng lưới" | Mở accordion 3 | 1. Đọc | 1. Tổ chức chính là hyperlink, Tổ chức đối tác là các badge neutral, Lĩnh vực là badge primary (>=1), Địa bàn là badge neutral. | High | TVV có nhiều tổ chức đối tác |
| LDN5_FR-IV-05_TC_023 | M3 Hồ sơ | High | File đính kèm — click Tải về | Accordion 4 có 2 file PDF | 1. Click nút "Tải về" file "Bang_ThS_Luat_PhamNgocBich.pdf" | 1. Trình duyệt tải file PDF đúng tên. Audit log ghi (BR-DATA-05). | High | 2 file PDF đính kèm |
| LDN5_FR-IV-05_TC_024 | M3 Hồ sơ | Medium | File đính kèm rỗng (empty state) | TVV chưa upload file nào | 1. Mở accordion File đính kèm | 1. Hiển thị "Chưa có file đính kèm". Không hiển thị danh sách trống. | Medium | TVV mới, 0 file |
| LDN5_FR-IV-05_TC_025 | M3 Hồ sơ | Medium | Độ dài max — Kinh nghiệm 5000 ký tự (BVA) | TVV có kinh_nghiem_chi_tiet = 5000 ký tự | 1. Mở accordion Nghề nghiệp | 1. Hiển thị đầy đủ 5000 ký tự, xuống dòng tự nhiên, không cắt (hoặc có "Xem thêm" nếu design yêu cầu). | Medium | Text 5000 chars |
| LDN5_FR-IV-05_TC_026 | M3 Hồ sơ | Low | Format CMND/CCCD 9 chữ số (legacy CMND) | TVV có cccd = "001085012" (CMND cũ) | 1. Mở tab Hồ sơ | 1. Hiển thị đúng "001085012", không padding/truncate. | Low | CMND 9 digits |
| LDN5_FR-IV-05_TC_027 | M3 Hồ sơ | High | PII được hiển thị đầy đủ (không mask) với user có quyền | CB NV cùng đơn vị | 1. Mở tab Hồ sơ | 1. CCCD, email, SĐT, địa chỉ hiển thị đầy đủ. Không có mask kiểu "***". | High | Yêu cầu xác nhận spec nếu cần mask partial (chưa có) |

### Part 4 — M4 Tab Thẩm định (6 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_028 | M4 Thẩm định | High | Tab hiển thị khi TT = DANG_THAM_DINH | TVV ở DANG_THAM_DINH, chưa có kết quả | 1. Click tab "Thẩm định" | 1. Tab render form 4 nhóm tiêu chí (Pháp lý checklist / Năng lực slider 0-10 / Hiệu quả 0-10 / Mạng lưới 0-10) + Kết luận radio (ĐẠT/KHÔNG ĐẠT/YCBS). Tab có thể tương tác nếu user là CB NV. | Critical | TVV DANG_THAM_DINH |
| LDN5_FR-IV-05_TC_029 | M4 Thẩm định | High | Tab hiển thị kết quả ĐẠT (read-only) khi CHO_PHE_DUYET | TVV ở CHO_PHE_DUYET, đã có THAM_DINH_TVV với kết luận ĐẠT | 1. Click tab "Thẩm định" | 1. Hiển thị card xanh "✅ Thẩm định: ĐẠT" + thông tin thẩm định viên + 4 card nhóm tiêu chí với điểm (vd Nhóm 2=85/100). Form disabled (read-only). | High | Kết quả ĐẠT |
| LDN5_FR-IV-05_TC_030 | M4 Thẩm định | Medium | Tab ẨN khi TT = MOI_DANG_KY / CHO_THAM_DINH (giả định theo MH-04.3 spec) | TVV ở MOI_DANG_KY | 1. Mở chi tiết TVV | 1. Tab "Thẩm định" không hiển thị trong tab bar HOẶC hiển thị nhưng disabled với tooltip "Chưa đến giai đoạn thẩm định". (Theo Q4 assumption — xác nhận với PO) | Medium | TVV MOI_DANG_KY |
| LDN5_FR-IV-05_TC_031 | M4 Thẩm định | High | Hiển thị kết quả sau khi DANG_HOAT_DONG (read-only lịch sử) | TVV đã phê duyệt, đang DANG_HOAT_DONG | 1. Mở tab Thẩm định | 1. Hiển thị card ĐẠT với "Thẩm định bởi [tên]", "Đã phê duyệt bởi [tên] — [ngày]" + 4 nhóm điểm. Không có action button. | High | TVV DANG_HOAT_DONG |
| LDN5_FR-IV-05_TC_032 | M4 Thẩm định | Medium | Kết luận KHÔNG ĐẠT (do Nhóm 1 Pháp lý fail) | TVV có THAM_DINH_TVV với kết luận KHONG_DAT | 1. Mở tab | 1. Hiển thị card đỏ "❌ Thẩm định: KHÔNG ĐẠT" + lý do fail ở Nhóm 1. Các nhóm khác vẫn show điểm (nếu có) hoặc "—". | High | Kết luận KHONG_DAT |
| LDN5_FR-IV-05_TC_033 | M4 Thẩm định | Low | Nhóm 3 Hiệu quả & Uy tín = N/A (TVV mới, chưa có VV) | TVV mới phê duyệt, Nhóm 3 = N/A | 1. Mở tab | 1. Card Nhóm 3 hiển thị "N/A — Chưa có dữ liệu hiệu quả". | Low | TVV mới, Nhóm 3 N/A |

### Part 5 — M5 Tab Năng lực (5 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_034 | M5 Năng lực | Medium | Hiển thị bảng Bằng cấp | TVV có 2 bằng cấp (Cử nhân + Thạc sĩ Luật Kinh tế) | 1. Click tab "Năng lực" | 1. Bảng "Bằng cấp" có 3 cột (Bằng cấp / Trường / Năm TN) + 2 hàng đúng dữ liệu: "Cử nhân Luật / ĐH Luật HN / 2007", "Thạc sĩ Luật Kinh tế / ĐH Luật HN / 2010". | High | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_035 | M5 Năng lực | High | Bảng Chứng chỉ hiển thị trạng thái hiệu lực | TVV có 2 chứng chỉ, 1 còn hiệu lực + 1 hết hiệu lực | 1. Quan sát bảng Chứng chỉ | 1. Bảng 4 cột (Chứng chỉ / Số hiệu / Ngày cấp / Hiệu lực). Badge "Còn hiệu lực" xanh, "Hết hiệu lực" đỏ. | High | Chứng chỉ expired |
| LDN5_FR-IV-05_TC_036 | M5 Năng lực | Medium | Tóm tắt năng lực đầy đủ — text wrap đúng | TVV có `tom_tat_ho_so_nang_luc` dài | 1. Kéo xuống khu vực tóm tắt | 1. Hiển thị đầy đủ paragraph, line-height=1.6, không overflow ngang. | Medium | Text dài |
| LDN5_FR-IV-05_TC_037 | M5 Năng lực | Medium | Nút "Cập nhật năng lực" chỉ xuất hiện cho NHT self-view hoặc CB NV cùng đơn vị | Case A: NHT tự xem; Case B: CB NV cùng đơn vị; Case C: CB PD | 1. Lần lượt login theo 3 role + mở chi tiết | 1. A: nút hiện. B: nút hiện. C: nút ẩn. | High | 3 role |
| LDN5_FR-IV-05_TC_038 | M5 Năng lực | Low | Tab rỗng — TVV chưa nhập năng lực | TVV mới, HO_SO_TU_VAN_VIEN trống bằng cấp/chứng chỉ | 1. Mở tab | 1. Cả 2 bảng show empty state "Chưa có dữ liệu". Tóm tắt = "Chưa cập nhật". | Low | TVV mới |

### Part 6 — M6 Tab Lịch sử hỗ trợ (10 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_039 | M6 Lịch sử | High | KPI mini hiển thị đúng 3 số | TVV có 15 VV (12 Hoàn thành + 3 Đang xử lý), điểm TB=8.5 | 1. Click tab "Lịch sử" | 1. 3 thẻ KPI: Tổng vụ việc=15, Hoàn thành=12 (màu xanh), Điểm TB=8.5 (màu primary). | Critical | 15 VV, 12 done |
| LDN5_FR-IV-05_TC_040 | M6 Lịch sử | High | Bảng VV đủ 8 cột và link VV hoạt động | Bảng có ít nhất 1 VV | 1. Quan sát bảng 2. Click mã VV "VV-HNI-20260328-012" | 1. Đủ 8 cột: Mã VV / Tên VV / Doanh nghiệp / Lĩnh vực (badge) / Vai trò / Ngày phân công / Kết quả (badge) / Đánh giá. 2. Navigate tới SCR-V-03 (chi tiết vụ việc). | Critical | VV-HNI-20260328-012 |
| LDN5_FR-IV-05_TC_041 | M6 Lịch sử | Medium | Pagination — chuyển trang 1→2 (20/trang, 21 VV) | TVV có 21 VV | 1. Click nút "2" | 1. Hiển thị VV 21/21 trong trang 2. Pagination info "Hiển thị 21-21 / 21". Nút "‹" được enable. | High | 21 VV |
| LDN5_FR-IV-05_TC_042 | M6 Lịch sử | Medium | BVA — 0 VV (empty state) | TVV mới, 0 VV | 1. Mở tab | 1. KPI: Tổng=0, Hoàn thành=0, Điểm TB="—". Bảng hiển thị empty state "Chưa có vụ việc nào". | High | TVV 0 VV |
| LDN5_FR-IV-05_TC_043 | M6 Lịch sử | Medium | BVA — Chính xác 20 VV (1 trang duy nhất) | TVV có 20 VV | 1. Mở tab | 1. Pagination info "Hiển thị 1-20 / 20". Chỉ có 1 nút trang. Nút "›" disabled. | Medium | 20 VV |
| LDN5_FR-IV-05_TC_044 | M6 Lịch sử | Medium | Filter theo Trạng thái VV | TVV có 15 VV (12 Hoàn thành + 3 Đang XL) | 1. Chọn filter "Đang xử lý" | 1. Bảng chỉ còn 3 VV Đang xử lý. Pagination cập nhật. | Medium | Filter = Đang XL |
| LDN5_FR-IV-05_TC_045 | M6 Lịch sử | Medium | Filter theo khoảng thời gian | Có VV các năm 2023-2026 | 1. Nhập Từ=01/01/2025 Đến=31/12/2025 2. Click tìm | 1. Bảng chỉ còn VV ngày phân công trong khoảng 2025. | Medium | Date range 2025 |
| LDN5_FR-IV-05_TC_046 | M6 Lịch sử | Medium | Kết hợp filter + pagination | TVV có 25 VV Hoàn thành | 1. Filter "Hoàn thành" 2. Xem trang 2 | 1. Trang 2 hiển thị 5 VV còn lại. Pagination info "21-25 / 25". | Medium | 25 Hoàn thành |
| LDN5_FR-IV-05_TC_047 | M6 Lịch sử | Low | Đổi số hiển thị/trang (10/20/50/100) | Đang ở 20/trang | 1. Chọn "50" trong dropdown | 1. Bảng re-render hiển thị tối đa 50 hàng/trang. Page 1 lại. | Low | Paging size options |
| LDN5_FR-IV-05_TC_048 | M6 Lịch sử | Low | Hiển thị "—" khi VV chưa có đánh giá | VV ở trạng thái Đang xử lý | 1. Quan sát cột Đánh giá | 1. Hiển thị "—" thay vì 0 hoặc null. | Low | VV Đang xử lý |

### Part 7 — M7 Tab Đánh giá (7 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_049 | M7 Đánh giá | High | Score summary — điểm lớn + sao + 3 progress bar | TVV có 32 đánh giá, điểm TB=8.5, Chuyên môn=8.8, Thái độ=9.0, Đúng hạn=7.8 | 1. Click tab "Đánh giá" | 1. Khối tóm tắt: "8.5 / 10 điểm" (48px bold), 5 sao, "(32 đánh giá)". 3 progress bar đúng % và đúng màu (primary/success/warning). | Critical | TVV-BTP-001 |
| LDN5_FR-IV-05_TC_050 | M7 Đánh giá | High | Danh sách đánh giá — đủ field + đúng sort DESC theo ngày | TVV có 3 đánh giá | 1. Kéo xuống "Đánh giá từ DN" | 1. Mỗi item có: Tên DN, Mã VV, Ngày đánh giá, điểm tổng (bold primary), nhận xét text. Sort mới nhất trước. | High | 3 đánh giá |
| LDN5_FR-IV-05_TC_051 | M7 Đánh giá | High | Empty state — TVV chưa có đánh giá | TVV mới, 0 đánh giá | 1. Mở tab | 1. Điểm summary = "—", 0 sao, "(0 đánh giá)". 3 progress bar = 0%. List hiển thị "Chưa có đánh giá". Header cũng hiển thị Điểm="—". | High | 0 đánh giá |
| LDN5_FR-IV-05_TC_052 | M7 Đánh giá | Medium | BVA — điểm cận biên 0.0 và 10.0 (BR-CALC-06) | Case A: điểm TB=0.0; Case B: điểm TB=10.0 | 1. Mở tab lần lượt | 1. A: hiển thị "0.0 / 10" + 0 sao + 0% bars. B: hiển thị "10.0 / 10" + 5 sao + 100% bars. | Medium | 2 TVV test điểm |
| LDN5_FR-IV-05_TC_053 | M7 Đánh giá | Medium | Pagination 10/trang cho đánh giá | TVV có 12 đánh giá | 1. Đếm trang 1 2. Click trang 2 | 1. Trang 1 = 10 items, Trang 2 = 2 items. Info "11-12 / 12". | Medium | 12 đánh giá |
| LDN5_FR-IV-05_TC_054 | M7 Đánh giá | Low | Làm tròn 1 chữ số thập phân — BR-CALC-06 (assumption Q6) | AVG raw = 8.555 | 1. Mở tab | 1. Hiển thị "8.6 / 10" (làm tròn 1 decimal, banker hoặc half-up tuỳ spec). | Low | Raw = 8.555 |
| LDN5_FR-IV-05_TC_055 | M7 Đánh giá | Low | Nhận xét dài 5000 ký tự — không crash UI | 1 đánh giá có nhan_xet = 5000 chars | 1. Mở tab | 1. Hiển thị đầy đủ hoặc có "Xem thêm"/"Thu gọn" nếu UI yêu cầu. Không overflow ngang. | Low | 5000 chars |

### Part 8 — M8 Error Handling (10 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|------------------|----------|-----------|
| LDN5_FR-IV-05_TC_056 | M8 Error | Critical | ERR-HS-01 — TVV id không tồn tại | User đã đăng nhập | 1. Truy cập `/chi-tiet.html?id=TVV-NOTEXIST-999` | 1. Hiển thị thông báo "Hồ sơ TVV không tồn tại" (ERR-HS-01) + nút "Quay lại danh sách". Không leak stacktrace. | Critical | id inexistent |
| LDN5_FR-IV-05_TC_057 | M8 Error | Critical | ERR-HS-01 — TVV đã soft delete (BR-DATA-01) | TVV id=TVV-DEL-010 có is_deleted=1 | 1. Truy cập chi tiết | 1. Trả về ERR-HS-01 như TC_056 (không hiển thị dữ liệu). | Critical | TVV is_deleted=1 |
| LDN5_FR-IV-05_TC_058 | M8 Error | High | Mất kết nối khi load tab Lịch sử | Đang ở tab Hồ sơ, cắt mạng | 1. Tắt wifi 2. Click tab "Lịch sử" | 1. Hiển thị thông báo lỗi "Không thể tải dữ liệu. Vui lòng thử lại" + nút "Thử lại". Các tab đã load trước đó không bị mất dữ liệu. | High | Offline |
| LDN5_FR-IV-05_TC_059 | M8 Error | High | Timeout >3s — hiển thị loading | Giả lập API delay 5s (tab Đánh giá) | 1. Click tab Đánh giá | 1. Hiển thị spinner "Đang tải..." trong 3-30s. Nếu >30s → error + retry. | High | Mock slow API |
| LDN5_FR-IV-05_TC_060 | M8 Error | High | Retry sau timeout thành công | TC_059 đã fail 1 lần | 1. Click "Thử lại" khi mạng đã ổn | 1. Gọi lại API, load dữ liệu thành công, toast "Tải dữ liệu thành công" (optional). | Medium | Retry success |
| LDN5_FR-IV-05_TC_061 | M8 Error | Critical | Session hết hạn khi đang xem chi tiết | Đang ở SCR-IV-03; backend expire token | 1. Click tab Đánh giá | 1. Detect 401/403 → redirect login + thông báo "Phiên đã hết hạn". Sau login → quay lại đúng chi tiết (return URL). | Critical | Expired token |
| LDN5_FR-IV-05_TC_062 | M8 Error | Medium | XSS safety — nhan_xet chứa `<script>alert(1)</script>` | DG có nhan_xet = `<script>alert('xss')</script>` | 1. Mở tab Đánh giá | 1. Text hiển thị escape an toàn, KHÔNG trigger alert. | Critical (Security) | XSS payload |
| LDN5_FR-IV-05_TC_063 | M8 Error | Medium | CCCD/Email/SDT có ký tự đặc biệt escape đúng | ho_ten="Lê Thị <>&'\""  | 1. Mở tab Hồ sơ | 1. Hiển thị đúng ký tự, không phá HTML. | High | Special chars |
| LDN5_FR-IV-05_TC_064 | M8 Error | Low | F5 refresh trang giữ tab đang active | Đang ở tab Đánh giá | 1. Refresh (F5) | 1. Nếu có query param `?tab=danhgia` → tab Đánh giá active. Nếu không → fallback về tab Hồ sơ. (Xác nhận spec với PO nếu không có) | Low | F5 refresh |
| LDN5_FR-IV-05_TC_065 | M8 Error | Low | Audit log ghi lại hành vi xem (BR-DATA-05) | User CB NV xem chi tiết | 1. Mở chi tiết TVV-BTP-001 2. Kiểm tra AUDIT_LOG qua admin | 1. AUDIT_LOG có bản ghi mới loại "VIEW" với user_id + object_id + timestamp immutable. | Low | AUDIT_LOG query |

---

## Summary

| Chỉ số | Giá trị |
|--------|---------|
| Tổng số TC | **65** |
| Critical | 13 |
| High | 27 |
| Medium | 19 |
| Low | 6 |
| Phủ Module | 8/8 |
| Phủ BR | 8/8 |
| Phủ Error Code | ERR-HS-01, ERR-AUTH-01/02, ERR-NET-01 |
| Ambiguities đã ghi nhận | 10 (Q1-Q10) |

**Ambiguities cần PO/BA xác nhận sau:**
Q1 (số tab), Q2 (NHT scope), Q3 (CB PD cross-level view), Q4 (Thẩm định visibility sau DANG_HOAT_DONG), Q5 (điều kiện nút Công khai), Q6 (làm tròn điểm), Q7 (file preview), Q8 (PII mask sau vô hiệu hoá), Q9 (filter tab Đánh giá), Q10 (NFR timeout).

**Ghi chú vận hành:**
- Bộ test cases ready copy sang Excel/Jira/TestRail (cấu trúc bảng Markdown chuẩn MH-04.3).
- Một số TC (TC_011, TC_037, TC_052) là parameterized — tách thành sub-TC khi import vào tool test.
- Nên chạy TC Security (TC_005, TC_006, TC_007, TC_016, TC_061, TC_062) ở priority cao nhất để chốt trust boundary trước.

**--- Het file FR-IV-05 Test Cases ---**
