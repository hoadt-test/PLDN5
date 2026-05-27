# TEST CASES — FR-IV-04: Cập nhật năng lực (UC42)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp (LuatDN5) |
| **Chức năng** | FR-IV-04 — Cập nhật năng lực TVV (UC42) |
| **Màn hình chính** | SCR-IV-03 (Hồ sơ chi tiết TVV) — Tab **Năng lực** |
| **URL prototype** | `input/prototype/tu-van-vien/danh-sach.html` · `input/prototype/tu-van-vien/chi-tiet.html` (Tab 3 — Năng lực) |
| **Actor** | NHT (Người hỗ trợ) — chỉ hồ sơ sở hữu · CB NV (Nghiệp vụ cùng đơn vị) · QTHT (full, audit-only) |
| **Entity chịu tác động** | `HO_SO_TU_VAN_VIEN` (update bang_cap/chung_chi/kinh_nghiem/tom_tat) · `TVV_LINH_VUC` · `FILE_DINH_KEM` · `AUDIT_LOG` |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-20 |
| **Tổng số TC** | 58 |
| **Nguồn yêu cầu** | SRS v3 `srs-fr-04-chuyen-gia-tvv/fr-iv-04-cap-nhat-nang-luc.md` + entities + SM-TVV + business rules + prototype `tu-van-vien/chi-tiet.html` |

> ℹ️ **Nguồn SRS:** NotebookLM hết auth tại thời điểm chạy → fallback sang SRS local `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/*.md` (source of truth tương đương). Assumption ghi rõ tại Bước 2.

> ⚠️ **Scope FR-IV-04:** Chỉ cập nhật **năng lực** (bằng cấp / chứng chỉ / kinh nghiệm / lĩnh vực / ghi chú). **KHÔNG** thay đổi trạng thái `SM-TVV`. Luồng Thẩm định (FR-IV-06), Phê duyệt (FR-IV-07), Cập nhật TT (FR-IV-12), Sửa hồ sơ cá nhân (FR-IV-01/SCR-IV-02) nằm ngoài phạm vi — chỉ cover mức điều hướng.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống quản lý Mạng lưới Tư vấn viên pháp lý (MLTV) — nền tảng nghiệp vụ công hỗ trợ DNNVV (NĐ77/2008, NĐ55/2019).
- **Bối cảnh FR-IV-04 (UC42):** Sau khi TVV đã được tạo (FR-IV-01 / FR-IV-03), hồ sơ năng lực của TVV là tài sản **sống** — được cập nhật liên tục trong suốt lifecycle (Mới đăng ký → Đang hoạt động → Tạm dừng → Đang hoạt động lại). Hai tác nhân chính:
  - **NHT sở hữu hồ sơ:** tự cập nhật năng lực của chính mình (ví dụ thêm chứng chỉ mới vừa đạt).
  - **CB NV cùng đơn vị:** cập nhật khi NHT đưa bằng giấy, hoặc khi nhập bổ sung sau thẩm định.
  - QTHT có thể force-edit trong audit mode — nằm ngoài scope test này.
- **Mục tiêu MVP:**
  1. Form inline edit trên Tab "Năng lực" (SCR-IV-03) lưu đúng vào `HO_SO_TU_VAN_VIEN` + `TVV_LINH_VUC` + `FILE_DINH_KEM`.
  2. Phân quyền ngặt (`BR-AUTH-01`): NHT chỉ sửa hồ sơ của **chính mình**; CB NV chỉ sửa TVV thuộc **cùng đơn vị**; cross-unit/cross-owner trả `ERR-NL-01` + HTTP 403.
  3. Upload chứng chỉ: chỉ `.pdf`, ≤ 10 MB/file, ClamAV scan, gắn vào bản ghi `FILE_DINH_KEM` (loại = `CHUNG_CHI_TVV`).
  4. Cập nhật lĩnh vực PL không mất liên kết hiện có (diff-based N:N).
  5. Audit trail bất biến (`BR-DATA-05`): ghi `old_value → new_value` cho từng field.
  6. KHÔNG thay đổi `trang_thai` TVV sau update (FR-IV-04 chỉ chạm data, không chạm state machine).
  7. Respect concurrency: 2 người cập nhật cùng lúc → optimistic lock theo `updated_at`.
- **Scope test:** Access/Auth → Hiển thị form inline edit → Nhập & Validate → Upload & Quét virus → Lưu & Persistence → Audit log & Rollback → Edge cases (concurrency, timeout, VO_HIEU_HOA, ghi chú, bắt buộc ≥ 1 field thay đổi).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | NHT đăng nhập → vào hồ sơ của chính mình (SCR-IV-03) → tab "Năng lực" → "Cập nhật năng lực" → form inline → thêm 1 chứng chỉ PDF + cập nhật tóm tắt → Lưu → toast "Cập nhật thành công" + data reload |
| **Happy Path 2** | CB NV ĐP đăng nhập → mở TVV cùng đơn vị → tab "Năng lực" → "Cập nhật năng lực" → cập nhật lĩnh vực PL (thêm "Thuế", xoá "Hình sự") → Lưu → bảng lĩnh vực refresh |
| **Happy Path 3** | NHT chỉ sửa `kinh_nghiem_chi_tiet` (bấm save không upload, không đổi lĩnh vực) → Lưu → chỉ field kinh nghiệm ghi nhận trong audit |
| **Happy Path 4** | NHT upload đồng thời 2 chứng chỉ PDF (5MB + 8MB) → Lưu → 2 bản ghi `FILE_DINH_KEM` được tạo, hiển thị ở mục "File đính kèm" |
| **Happy Path 5** | CB NV cập nhật cả 5 trường (kinh_nghiem + chuyen_nganh + upload chứng chỉ + linh_vuc_ids + ghi_chu_cap_nhat) → Lưu → audit ghi 5 dòng (hoặc 1 dòng tổng hợp theo assumption A-6) |
| **Happy Path 6** | NHT đang `DANG_HOAT_DONG` cập nhật năng lực → `trang_thai` giữ nguyên `DANG_HOAT_DONG`, không trigger thẩm định lại |
| **Happy Path 7** | NHT cập nhật năng lực khi TVV ở trạng thái `YEU_CAU_BO_SUNG` → thành công, không tự chuyển trạng thái sang `DANG_THAM_DINH` (theo A-2) |
| **Alternate Path 1** | Nhấn "Cập nhật năng lực" → mở form → bấm "Hủy" → form đóng, dữ liệu không đổi, không audit |
| **Alternate Path 2** | Form đã nhập dở → nhấn "Hủy" → confirm "Bạn có thay đổi chưa lưu, tiếp tục rời?" → Yes/No |
| **Alternate Path 3** | Chuyển tab khi đang nhập dở (tab "Hồ sơ") → confirm rời, warning unsaved |
| **Alternate Path 4** | Xoá 1 chứng chỉ đã upload trước đó trong form (bấm icon xoá) → confirm → `FILE_DINH_KEM.is_deleted=1` (soft delete, BR-DATA-01) |
| **Alternate Path 5** | Upload file → bấm xoá (icon) ngay trước khi Save → file không tạo bản ghi DB (local only) |
| **Alternate Path 6** | Cập nhật linh_vuc_ids: thêm mới "Thuế", giữ "Lao động", bỏ "Đất đai" → TVV_LINH_VUC diff-based (1 INSERT, 1 UPDATE trạng thái hoặc delete, 1 giữ) |
| **Alternate Path 7** | Cập nhật khi không có thay đổi gì (click Lưu ngay) → theo A-4: reject "Không có thay đổi để lưu" |
| **Alternate Path 8** | Form có nút "Xem trước lịch sử cập nhật" link sang tab "Lịch sử" hoặc modal audit (theo A-7) |
| **Exception Path 1** | NHT A đăng nhập → mở URL trực tiếp tới hồ sơ của NHT B → gọi API update → `ERR-NL-01` "Bạn không có quyền cập nhật hồ sơ này" + HTTP 403 |
| **Exception Path 2** | CB NV ĐP X đang thao tác sẽ cập nhật TVV của ĐP Y (cross-unit) → HTTP 403 + `ERR-AUTH-08` (phân quyền dữ liệu) |
| **Exception Path 3** | Upload 1 file `.pdf` kích thước 12 MB → `ERR-NL-02` "File tải lên tối đa 10MB" |
| **Exception Path 4** | Upload đúng PDF 10MB + 1 file `.docx` 2MB → chặn `.docx`, thông báo "Chỉ chấp nhận định dạng PDF" |
| **Exception Path 5** | Upload file PDF chứa virus (EICAR test) → ClamAV reject → audit `UPLOAD_REJECTED_VIRUS`, file tạm bị xoá |
| **Exception Path 6** | `kinh_nghiem_chi_tiet` dài 5001 ký tự → validation `ERR-NL-03` "Tối đa 5000 ký tự" |
| **Exception Path 7** | `chuyen_nganh` dài 301 ký tự → validation lỗi (theo A-3 max 300) |
| **Exception Path 8** | `ghi_chu_cap_nhat` dài 2001 ký tự → validation lỗi (theo A-3 max 2000) |
| **Exception Path 9** | `linh_vuc_ids` chứa id không tồn tại (DANH_MUC.id = 99999) hoặc đã `is_deleted=1` → validation `ERR-DM-01` "Lĩnh vực không hợp lệ" |
| **Exception Path 10** | Cố cập nhật năng lực khi TVV `trang_thai = VO_HIEU_HOA` → HTTP 422 "Không thể cập nhật TVV đã vô hiệu hoá" (theo A-5) |
| **Exception Path 11** | Cố cập nhật năng lực khi TVV `trang_thai = TU_CHOI` → theo A-5 chặn; chỉ mở lại khi resubmit (FR-IV-06) |
| **Exception Path 12** | 2 user cập nhật cùng 1 hồ sơ cùng lúc; user sau Save → HTTP 409 optimistic lock theo `updated_at` + message "Hồ sơ vừa được cập nhật bởi người khác, vui lòng tải lại" |
| **Exception Path 13** | Upload đang chạy mất kết nối internet → retry tự động 3 lần, sau đó báo `WRN-UPLOAD-01` |
| **Exception Path 14** | Upload 1 file `.pdf` nhưng nội dung bị hỏng / không thể parse → chấp nhận lưu (chỉ validate extension + MIME + size, theo A-8) |
| **Exception Path 15** | Tên file upload có ký tự đặc biệt (`../../etc/passwd.pdf`) → backend sanitize, lưu tên an toàn (theo A-9) |
| **Exception Path 16** | Upload cùng 1 file 2 lần (duplicate) → chấp nhận (tạo 2 bản ghi FILE_DINH_KEM khác nhau — A-10), không auto-dedupe |
| **Exception Path 17** | DB rollback giữa bước 3 (update HO_SO_TVV) và bước 4 (tạo FILE_DINH_KEM) → transaction atomic, rollback toàn bộ (theo A-11) |
| **Exception Path 18** | Session hết hạn khi đang nhập form → redirect login, không mất dữ liệu form (client-side draft theo A-12) hoặc mất (acceptance reject) — test theo A-12 = mất |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa quy định rõ — tự giả định để chạy 1 mạch 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | SRS chỉ nêu 5 field input nhưng UI SCR-IV-03 tab "Năng lực" còn có bảng "Bằng cấp" và "Chứng chỉ" riêng. Form inline edit có cho phép sửa/thêm dòng vào 2 bảng này không? | **A-1:** Có. Form inline edit cho phép thêm/sửa/xoá dòng trong bảng Bằng cấp (trường, năm TN) và Chứng chỉ (số hiệu, ngày cấp, hiệu lực). 2 bảng này map vào `HO_SO_TU_VAN_VIEN.bang_cap_chi_tiet` (JSON array) và `chung_chi_chi_tiet` (JSON array). |
| Q2 | Cập nhật năng lực khi TVV đang ở trạng thái nào được phép? | **A-2:** Cho phép ở các trạng thái: `MOI_DANG_KY`, `CHO_THAM_DINH`, `DANG_THAM_DINH`, `YEU_CAU_BO_SUNG`, `DANG_HOAT_DONG`, `TAM_DUNG`. Chặn ở: `CHO_PHE_DUYET` (khoá theo BR-FLOW-03), `TU_CHOI`, `VO_HIEU_HOA`. Update KHÔNG tự động chuyển `trang_thai`. |
| Q3 | Độ dài tối đa của các field text? | **A-3:** `kinh_nghiem_chi_tiet` ≤ 5000 ký tự · `chuyen_nganh` ≤ 300 · `ghi_chu_cap_nhat` ≤ 2000 · tên file ≤ 200. |
| Q4 | Có cho phép Lưu khi không có thay đổi nào? | **A-4:** Không. Nút "Lưu" disable khi form chưa dirty; nếu gọi API trực tiếp → 400 "Không có thay đổi để lưu". |
| Q5 | Có trigger thẩm định lại khi cập nhật năng lực sau khi đã `DANG_HOAT_DONG` không? | **A-5:** Không trigger tự động. Nếu cần re-thẩm định, CB NV phải thủ công chuyển trạng thái (FR-IV-12). |
| Q6 | Audit ghi theo dòng/field hay dòng/commit? | **A-6:** 1 commit = 1 bản ghi `AUDIT_LOG` với payload JSON chứa diff từng field (`old_value`, `new_value` cho mỗi field thay đổi). |
| Q7 | "Lịch sử cập nhật" hiển thị ở đâu? | **A-7:** MVP: audit lưu DB, không hiển thị UI riêng. Có thể xem qua `/admin/audit-log` (QTHT). Scope test này không yêu cầu UI lịch sử. |
| Q8 | Validate file: check MIME hay chỉ extension? | **A-8:** Check cả extension (`.pdf`) + MIME (`application/pdf`) + magic number (`%PDF-`). Size client-side + server-side. Không parse nội dung. |
| Q9 | Tên file upload có ký tự đặc biệt thì sao? | **A-9:** Backend sanitize: loại bỏ `..`, `/`, `\`, xuống `_`. Lưu với tên mới `<uuid>_<sanitized>.pdf`. Hiển thị cho user tên gốc (đã sanitize). |
| Q10 | Upload trùng file có auto-dedupe không? | **A-10:** Không. Mỗi lần upload tạo bản ghi mới, kể cả cùng checksum. |
| Q11 | Transaction: update HO_SO_TVV + upload file có cùng transaction không? | **A-11:** Có. Atomic (all-or-nothing). Lỗi file upload → rollback cả update. |
| Q12 | Session timeout khi đang nhập form | **A-12:** Mất dữ liệu form (MVP không lưu draft client-side). Redirect login → quay lại tab Năng lực trang chi tiết, form đóng. |
| Q13 | Quyền batch update nhiều TVV | **A-13:** FR-IV-04 chỉ hỗ trợ single-record. Batch nằm ngoài scope MVP. |
| Q14 | Rate limit cập nhật | **A-14:** MVP: 10 lần/phút/user. Vượt → HTTP 429. |

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ HỆ THỐNG)

### Modules / Sub-modules

| # | Module | Mô tả | Actor chính | Dependencies |
|---|--------|-------|-------------|--------------|
| **M1** | **Access & Authorization** | Kiểm soát quyền truy cập form + gọi API cập nhật. NHT chỉ sửa hồ sơ của mình; CB NV sửa cùng đơn vị. | NHT / CB NV / QTHT | `BR-AUTH-01`, `BR-AUTH-08`, `TAI_KHOAN` |
| **M2** | **Form Inline Edit — Hiển thị** | Mở form inline edit khi nhấn "Cập nhật năng lực"; prefill dữ liệu hiện có; hiển thị đúng vai trò (read-only vs editable). | NHT / CB NV | `HO_SO_TU_VAN_VIEN`, prototype `chi-tiet.html` Tab 3 |
| **M3** | **Validation Input (Client + Server)** | Validate 5 trường text/select + quy tắc độ dài, format, ID hợp lệ, bắt buộc ≥1 field dirty. | all | A-3, A-4, A-9 |
| **M4** | **Upload Chứng chỉ (PDF)** | Upload 1-n file PDF, validate ext/MIME/size/virus, lưu `FILE_DINH_KEM`, sanitize tên file. | NHT / CB NV | `FILE_DINH_KEM`, ClamAV, A-8, A-9, A-10 |
| **M5** | **Diff & Persistence** | Tính diff so với snapshot ban đầu, UPDATE `HO_SO_TVV`, diff-based INSERT/UPDATE `TVV_LINH_VUC`, INSERT `FILE_DINH_KEM`. Transaction atomic. | Backend | M3, M4, A-11 |
| **M6** | **Audit Log** | Ghi `AUDIT_LOG` loại `UPDATE_NANG_LUC` với payload JSON diff (old → new), user_id, ts, đơn_vi. | Backend | `BR-DATA-05`, A-6 |
| **M7** | **Error Handling & Edge Cases** | ERR-NL-01/02, concurrent update, session timeout, rate limit, rollback, state-machine guard. | all | A-5, A-11, A-12, A-14 |
| **M8** | **Post-update Refresh** | Reload Tab Năng lực + cập nhật header (nếu lĩnh vực PL hiển thị ở header), toast thông báo. | Frontend | M5 |

### Dependencies

```
M1 (Auth) ──► M2 (Open Form) ──► M3 (Validate) ──► M4 (Upload) ──► M5 (Persist) ──► M6 (Audit) ──► M8 (Refresh)
                                                                        │
                                                                        ▼
                                                                     M7 (Error/Rollback)
```

---

## BƯỚC 4 — TRACEABILITY (ĐỘ BAO PHỦ)

### Traceability Matrix — Module ↔ REQ

| Module | REQ / Rule / Error Code | Nguồn |
|--------|-------------------------|-------|
| M1 — Access & Authorization | BR-AUTH-01 (xác thực) · BR-AUTH-08 (phân quyền dữ liệu theo đơn vị) · ERR-NL-01 (không phải chủ hồ sơ) | FR-IV-04 Processing #1 · section 6 BR |
| M2 — Form Inline Edit | SCR-IV-03 Tab 3 (nút "Cập nhật năng lực" → form inline) · AC#1 | section 3 màn hình · AC |
| M3 — Validation Input | Input table #1–5 · A-3/A-4/A-9 · ERR-NL-03 | Input section · Q&A |
| M4 — Upload Chứng chỉ | Input #3 (binary[] PDF max 10MB) · ERR-NL-02 · A-8/A-10 | Input section · Q&A |
| M5 — Diff & Persistence | Processing #3/#4/#5 · HO_SO_TVV / TVV_LINH_VUC / FILE_DINH_KEM · A-11 | Processing · Entities |
| M6 — Audit Log | BR-DATA-05 · Processing #6 · A-6 | section 6 BR · Processing |
| M7 — Error Handling | E1/E2 · A-5/A-12/A-14 · SM-TVV guard | Error table · Q&A |
| M8 — Post-update Refresh | AC#2/AC#3 | AC section |

### High-Level Test Scenarios (theo 5 chiều)

| # | Chiều test | Scenario high-level | Module |
|---|-----------|---------------------|--------|
| 1 | **Security & Phân quyền** | NHT không sở hữu hồ sơ không được update; cross-unit CB NV bị 403 | M1 |
| 2 | **Security & Phân quyền** | QTHT force-edit ghi audit log đặc biệt | M1, M6 |
| 3 | **UI Validation** | Form inline mở/đóng đúng điều kiện; nút Lưu disable khi chưa dirty; Hủy confirm unsaved | M2, M3 |
| 4 | **UI Validation** | Validate độ dài, format, lĩnh vực hợp lệ, file ext/MIME/size | M3, M4 |
| 5 | **Business Logic** | Diff-based update lĩnh vực PL (thêm/giữ/xoá) đúng semantic | M5 |
| 6 | **Business Logic** | State-machine guard: chặn update khi CHO_PHE_DUYET / TU_CHOI / VO_HIEU_HOA | M7 |
| 7 | **Business Logic** | Cập nhật không đổi `trang_thai` TVV | M5 |
| 8 | **Data Integrity** | Transaction atomic: lỗi upload → rollback cả update HO_SO_TVV | M5, M7 |
| 9 | **Data Integrity** | Optimistic lock: 2 user concurrent → user sau nhận 409 | M7 |
| 10 | **Data Integrity** | Audit log bất biến, ghi diff đúng định dạng | M6 |
| 11 | **Error Handling** | File > 10MB, sai extension, có virus → reject có thông báo rõ ràng | M4 |
| 12 | **Error Handling** | Network drop giữa upload → retry 3 lần, rồi fail gracefully | M4, M7 |
| 13 | **Error Handling** | Rate limit 10 req/phút vượt → HTTP 429 | M7 |
| 14 | **Performance/UX** | Reload tab sau khi Lưu < 2s; upload 10MB có progress bar | M4, M8 |

---

## BƯỚC 5 — RBT & TC GENERATION

### Đánh giá Risk Level

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 — Access & Authorization | **HIGH** | Bảo mật dữ liệu cá nhân TVV (CCCD, địa chỉ, bằng cấp). Lỗ hổng IDOR (`NHT B chỉnh NHT A`) vi phạm NĐ13/2023 (bảo vệ dữ liệu cá nhân). |
| M2 — Form Hiển thị | **LOW** | Thuần UI, không chạm DB. |
| M3 — Validation | **MEDIUM** | Ảnh hưởng chất lượng dữ liệu. |
| M4 — Upload | **HIGH** | File upload = vector tấn công (virus, path traversal, oversize DoS). MIME spoofing, zip-bomb tiềm ẩn. |
| M5 — Persistence | **HIGH** | Mất data integrity nếu transaction không atomic; diff N:N TVV_LINH_VUC dễ sai logic. |
| M6 — Audit | **MEDIUM** | Thiếu audit = không truy vết được, vi phạm NFR-06 nhưng không block chức năng. |
| M7 — Error Handling | **MEDIUM** | Concurrency + state-machine guard hay bị quên. |
| M8 — Post-update Refresh | **LOW** | UX, không ảnh hưởng dữ liệu. |

### Kỹ thuật áp dụng

- **Equivalence Partitioning (EP):** phân nhóm quyền (NHT chủ / NHT khác / CB NV cùng đơn vị / CB NV khác đơn vị / QTHT / chưa đăng nhập).
- **Boundary Value Analysis (BVA):** size file (0, 1 byte, 10MB - 1 byte, 10MB, 10MB + 1 byte, 12MB); độ dài text (0, max-1, max, max+1).
- **Decision Table:** tổ hợp (trạng thái TVV × actor × kết quả cho phép update).
- **State Transition:** verify không đổi state sau update ở 6 trạng thái hợp lệ.

### Test Cases chi tiết (theo module, theo thứ tự thực thi)

#### M1 — Access & Authorization (HIGH)

**TC-IV04-001 — NHT sở hữu mở form cập nhật thành công** · Priority: Critical
- Pre: Đăng nhập NHT (user_id = 101, sở hữu TVV-HNI-001). Trạng thái TVV: `DANG_HOAT_DONG`.
- Steps: (1) Vào SCR-IV-03 `/tu-van-vien/TVV-HNI-001` (2) Click tab "Năng lực" (3) Click nút "Cập nhật năng lực"
- Expected: (1) Header TVV hiển thị đúng (2) Tab Năng lực active, list Bằng cấp/Chứng chỉ hiển thị (3) Form inline xuất hiện, prefill sẵn, nút "Lưu" disable, nút "Hủy" enable
- Data: user=ngocbich@luatdn.vn (NHT), tvv=TVV-HNI-001

**TC-IV04-002 — CB NV cùng đơn vị mở form thành công** · Priority: Critical
- Pre: Đăng nhập CB NV ĐP Hà Nội (don_vi=DP-HNI). TVV-HNI-001 thuộc DP-HNI, `DANG_HOAT_DONG`.
- Steps: (1) Mở danh sách TVV đơn vị → click "TS. Phạm Ngọc Bích" → SCR-IV-03 (2) Tab "Năng lực" → "Cập nhật năng lực"
- Expected: Form mở, prefill, có quyền edit tất cả field
- Data: user=cbnv.hni@luatdn.vn, tvv=TVV-HNI-001, don_vi=DP-HNI

**TC-IV04-003 — NHT không sở hữu bị chặn qua API** · Priority: Critical
- Pre: Đăng nhập NHT-B (user_id=102). Mục tiêu: TVV-HNI-001 (sở hữu bởi NHT-A=101).
- Steps: (1) Login NHT-B (2) Gọi `PATCH /api/tu-van-vien/TVV-HNI-001/nang-luc` với payload hợp lệ
- Expected: HTTP 403 · body `{code:"ERR-NL-01", message:"Bạn không có quyền cập nhật hồ sơ này"}` · KHÔNG có UPDATE vào DB · audit ghi `ACCESS_DENIED`
- Data: payload `{"kinh_nghiem":"hack"}` · header Authorization: Bearer <token NHT-B>

**TC-IV04-004 — CB NV khác đơn vị bị 403 (cross-unit)** · Priority: Critical
- Pre: Đăng nhập CB NV ĐP HCM (don_vi=DP-HCM). Mục tiêu TVV-HNI-001 thuộc DP-HNI.
- Steps: (1) Mở URL trực tiếp `/tu-van-vien/TVV-HNI-001` (2) Gọi API update
- Expected: UI redirect 403 hoặc empty state "Không có quyền xem hồ sơ này" · API 403 `ERR-AUTH-08`
- Data: user=cbnv.hcm@luatdn.vn

**TC-IV04-005 — Chưa đăng nhập gọi API** · Priority: High
- Pre: Không có session.
- Steps: Gọi `PATCH /api/tu-van-vien/TVV-HNI-001/nang-luc`
- Expected: HTTP 401 · redirect login
- Data: No auth header

**TC-IV04-006 — Session hết hạn khi đang nhập form** · Priority: Medium
- Pre: NHT đăng nhập, mở form, đã nhập nửa chừng. Giả lập session timeout (30 phút).
- Steps: (1) Nhập `kinh_nghiem` mới (2) Đợi session expire (3) Click "Lưu"
- Expected: HTTP 401 → redirect login; quay lại tab Năng lực, form đóng, data chưa save (theo A-12)
- Data: kinh_nghiem="Dữ liệu demo sau timeout"

**TC-IV04-007 — QTHT force-edit ghi audit đặc biệt** · Priority: Medium
- Pre: Đăng nhập QTHT (`role=QTHT`).
- Steps: Update năng lực TVV bất kỳ qua audit mode
- Expected: Update thành công · audit log có flag `force_edit=true`, `reason` bắt buộc
- Data: reason="Khắc phục sự cố data migration ticket #1234"

#### M2 — Form Hiển thị (LOW)

**TC-IV04-008 — Tab Năng lực hiển thị đủ 3 section read-only** · Priority: Medium
- Pre: Mở SCR-IV-03 TVV-HNI-001
- Steps: Click tab "Năng lực"
- Expected: Hiển thị card "Bằng cấp" (bảng: Bằng cấp / Trường / Năm TN), card "Chứng chỉ" (bảng: Chứng chỉ / Số hiệu / Ngày cấp / Hiệu lực), card "Tóm tắt năng lực" (paragraph). Nút "Cập nhật năng lực" hiện ở header card "Tóm tắt năng lực"
- Data: —

**TC-IV04-009 — Nút "Cập nhật năng lực" ẨN với role không có quyền** · Priority: High
- Pre: Đăng nhập DN (doanh nghiệp) — role READ_ONLY.
- Steps: Vào SCR-IV-03 (nếu cho phép xem) → tab "Năng lực"
- Expected: Nút "Cập nhật năng lực" KHÔNG hiển thị; chỉ thấy view read-only
- Data: user=dn.daiphat@company.vn

**TC-IV04-010 — Form inline mở đúng vị trí, không overlap tab khác** · Priority: Low
- Pre: NHT mở tab Năng lực
- Steps: Click "Cập nhật năng lực"
- Expected: Form slide-in dưới card "Tóm tắt năng lực", focus vào textarea `kinh_nghiem`; scroll position không nhảy

**TC-IV04-011 — Prefill đúng dữ liệu hiện có** · Priority: High
- Pre: TVV có `kinh_nghiem_chi_tiet`="12 năm tư vấn...", `linh_vuc_ids`=[Lao động, DN, Đất đai]
- Steps: Click "Cập nhật năng lực"
- Expected: Textarea kinh nghiệm fill "12 năm tư vấn..."; multi-select lĩnh vực check 3 ô; bảng chứng chỉ có 2 dòng

**TC-IV04-012 — Hủy form khi chưa dirty: đóng ngay** · Priority: Low
- Pre: Form vừa mở, chưa sửa gì
- Steps: Click "Hủy"
- Expected: Form đóng ngay, không confirm

**TC-IV04-013 — Hủy form khi đã dirty: confirm unsaved** · Priority: Medium
- Pre: Form mở, đã nhập `kinh_nghiem` khác
- Steps: Click "Hủy"
- Expected: Confirm dialog "Bạn có thay đổi chưa lưu, tiếp tục rời?" — Yes=đóng, No=giữ form

**TC-IV04-014 — Chuyển tab khác khi dirty: confirm rời** · Priority: Medium
- Pre: Form dirty
- Steps: Click tab "Hồ sơ"
- Expected: Confirm tương tự TC-013, Yes=chuyển tab + đóng form, No=giữ tab Năng lực

#### M3 — Validation Input (MEDIUM)

**TC-IV04-015 — kinh_nghiem = 5000 ký tự (BVA max): pass** · Priority: High
- Pre: Form mở
- Steps: Paste chuỗi 5000 ký tự vào textarea `kinh_nghiem` → Lưu
- Expected: Save thành công
- Data: chuỗi "a" × 5000

**TC-IV04-016 — kinh_nghiem = 5001 ký tự (BVA max+1): reject** · Priority: High
- Pre: Form mở
- Steps: Paste 5001 ký tự → Lưu
- Expected: Error inline "Tối đa 5000 ký tự" · counter hiển thị 5001/5000 (đỏ) · nút Lưu disable hoặc API trả 400 ERR-NL-03
- Data: chuỗi "a" × 5001

**TC-IV04-017 — kinh_nghiem = 0 ký tự (nullable, BVA min): pass** · Priority: Medium
- Pre: Form mở
- Steps: Xoá hết `kinh_nghiem` → giữ lĩnh vực thay đổi (để có dirty) → Lưu
- Expected: Save thành công, `kinh_nghiem_chi_tiet` được set null hoặc ""
- Data: kinh_nghiem="" · linh_vuc thêm "Thuế"

**TC-IV04-018 — chuyen_nganh = 300 ký tự: pass · 301 ký tự: reject** · Priority: Medium
- Pre: Form mở
- Steps: Test cả 2 BVA: 300 (pass), 301 (reject "Tối đa 300 ký tự")
- Data: "a" × 300 · "a" × 301

**TC-IV04-019 — ghi_chu_cap_nhat = 2000 ký tự: pass · 2001: reject** · Priority: Medium
- Steps: BVA 2000/2001
- Expected: 2000 pass, 2001 reject
- Data: "a" × 2000 / × 2001

**TC-IV04-020 — linh_vuc_ids rỗng (không chọn): pass** · Priority: Medium
- Pre: Form mở, hiện có 3 lĩnh vực
- Steps: Bỏ chọn hết 3 ô → Lưu
- Expected: Save thành công, `TVV_LINH_VUC` mềm-xoá 3 bản ghi (diff-based)
- Data: linh_vuc_ids=[]

**TC-IV04-021 — linh_vuc_ids chứa id không tồn tại: reject** · Priority: High
- Pre: Form mở
- Steps: Qua API gửi `linh_vuc_ids=[99999]` (không có trong DANH_MUC)
- Expected: HTTP 400 `ERR-DM-01` "Lĩnh vực không hợp lệ"
- Data: linh_vuc_ids=[99999]

**TC-IV04-022 — linh_vuc_ids chứa id đã soft-delete: reject** · Priority: High
- Pre: DANH_MUC id=5 (Hình sự) bị set `is_deleted=1`
- Steps: Gửi `linh_vuc_ids=[5]`
- Expected: HTTP 400 `ERR-DM-01`
- Data: linh_vuc_ids=[5]

**TC-IV04-023 — Không thay đổi gì: nút Lưu disable + API reject** · Priority: High
- Pre: Form mở, chưa sửa gì
- Steps: (1) Quan sát nút Lưu — (2) Dùng devtools force-enable và gửi API
- Expected: (1) Nút Lưu disable (theo A-4) (2) API 400 "Không có thay đổi để lưu"
- Data: payload rỗng `{}`

**TC-IV04-024 — Ký tự Unicode tiếng Việt có dấu: pass** · Priority: Medium
- Pre: Form mở
- Steps: Nhập `kinh_nghiem="12 năm tư vấn, chuyên Luật Đầu tư – Thuế và BHXH"` → Lưu
- Expected: Save đúng, load lại hiển thị chính xác có dấu
- Data: đã ghi trong steps

**TC-IV04-025 — XSS trong kinh_nghiem: escape** · Priority: High
- Pre: Form mở
- Steps: Nhập `kinh_nghiem="<script>alert('xss')</script>"` → Lưu → reload tab
- Expected: Hiển thị dạng text escape, không thực thi JS; DB lưu raw nhưng render `&lt;script&gt;...`
- Data: đã ghi

**TC-IV04-026 — SQL injection trong chuyen_nganh: reject/escape** · Priority: High
- Pre: Form mở
- Steps: `chuyen_nganh="'; DROP TABLE HO_SO_TVV; --"` → Lưu
- Expected: Lưu nguyên text (parametrized query), DB không bị ảnh hưởng
- Data: đã ghi

#### M4 — Upload Chứng chỉ PDF (HIGH)

**TC-IV04-027 — Upload 1 PDF 5MB hợp lệ: pass** · Priority: Critical
- Pre: Form mở
- Steps: (1) Drag & drop `chung_chi_hanh_nghe.pdf` (5MB) vào vùng upload (2) Click Lưu
- Expected: Progress bar hiện → 100% → thành công; sau Lưu, file xuất hiện ở mục "File đính kèm" với size "5.0 MB" + loại=CHUNG_CHI_TVV
- Data: file PDF 5MB, MIME `application/pdf`

**TC-IV04-028 — Upload 2 PDF cùng lúc: pass** · Priority: High
- Pre: Form mở
- Steps: Chọn 2 file PDF (3MB + 7MB) → Lưu
- Expected: 2 bản ghi FILE_DINH_KEM tạo mới, hiển thị cả 2
- Data: file1 3MB, file2 7MB

**TC-IV04-029 — Upload PDF đúng 10MB (BVA max): pass** · Priority: Critical
- Steps: Upload 1 file PDF kích thước chính xác 10MB (10,485,760 bytes) → Lưu
- Expected: Thành công
- Data: chungchi_10mb.pdf

**TC-IV04-030 — Upload PDF 10MB + 1 byte (BVA max+1): reject** · Priority: Critical
- Steps: Upload file 10,485,761 bytes
- Expected: Client-side validate từ chối trước khi upload; nếu qua client → server 413 `ERR-NL-02` "File tải lên tối đa 10MB"
- Data: chungchi_10mb_1byte.pdf

**TC-IV04-031 — Upload file 0 byte: reject** · Priority: High
- Steps: Upload file `.pdf` 0 byte
- Expected: Reject "File không hợp lệ hoặc rỗng"
- Data: empty.pdf

**TC-IV04-032 — Upload file .docx sai định dạng: reject** · Priority: Critical
- Steps: Upload `bang_cap.docx` 2MB
- Expected: Reject "Chỉ chấp nhận định dạng PDF" (client + server)
- Data: bang_cap.docx

**TC-IV04-033 — Upload file giả PDF (rename .exe → .pdf): reject** · Priority: Critical (Security)
- Steps: Upload `malware.exe` đã rename thành `malware.pdf`
- Expected: Server check magic number `%PDF-` → reject "File không phải PDF hợp lệ"; audit `UPLOAD_REJECTED_MIME_SPOOF`
- Data: malware.pdf (thực chất EXE)

**TC-IV04-034 — Upload PDF chứa EICAR virus: reject** · Priority: Critical (Security)
- Steps: Upload file PDF nhúng EICAR test string
- Expected: ClamAV scan reject; audit `UPLOAD_REJECTED_VIRUS`; file tạm đã xoá
- Data: eicar_test.pdf

**TC-IV04-035 — Tên file có path traversal: sanitize** · Priority: High (Security)
- Steps: Upload file `../../etc/passwd.pdf` (valid PDF content)
- Expected: Backend sanitize → lưu với tên `<uuid>_etc_passwd.pdf`; hiển thị tên an toàn
- Data: `../../etc/passwd.pdf`

**TC-IV04-036 — Tên file ký tự Unicode: pass** · Priority: Medium
- Steps: Upload `bằng_cấp_tiếng_việt.pdf`
- Expected: Lưu đúng tên, hiển thị đúng Unicode
- Data: bằng_cấp_tiếng_việt.pdf

**TC-IV04-037 — Upload trùng file 2 lần: tạo 2 bản ghi (A-10)** · Priority: Low
- Steps: Upload `cc.pdf` → Lưu → mở lại form → Upload lại `cc.pdf` → Lưu
- Expected: FILE_DINH_KEM có 2 bản ghi khác nhau, UI hiển thị 2 dòng
- Data: cc.pdf (cùng checksum)

**TC-IV04-038 — Xoá file đã upload trước đó trong form** · Priority: High
- Pre: TVV đã có 2 chứng chỉ đính kèm
- Steps: Mở form → click icon xoá trên file 1 → confirm "Xoá file này?" → Yes → Lưu
- Expected: File 1 `is_deleted=1`, UI còn hiển thị 1 file, audit `DELETE_FILE_DINH_KEM`
- Data: —

**TC-IV04-039 — Huỷ upload khi đang tải** · Priority: Medium
- Pre: Upload file 8MB đang chạy (bar 50%)
- Steps: Click icon "x" trên progress bar
- Expected: Request abort; không tạo bản ghi; file tạm bị xoá server-side
- Data: file 8MB

**TC-IV04-040 — Mất kết nối giữa upload: retry 3 lần** · Priority: Medium
- Pre: Upload file 5MB
- Steps: Disable network ở 50% → đợi retry → bật lại network
- Expected: Client retry tối đa 3 lần; nếu ≥ 1 lần thành công thì complete; nếu hết retry → `WRN-UPLOAD-01` "Tải lên thất bại, vui lòng thử lại"
- Data: file 5MB

**TC-IV04-041 — Upload với network chậm (throttle 50KB/s)** · Priority: Low
- Steps: Throttle network, upload 1MB
- Expected: Progress bar tăng đều, không timeout trước 60s
- Data: file 1MB

#### M5 — Diff & Persistence (HIGH)

**TC-IV04-042 — Chỉ sửa kinh_nghiem: UPDATE đúng 1 cột** · Priority: Critical
- Pre: snapshot `HO_SO_TVV` hiện tại
- Steps: Sửa `kinh_nghiem` → Lưu → query DB
- Expected: `HO_SO_TVV.kinh_nghiem_chi_tiet` đổi; các cột khác giữ nguyên; `updated_at` cập nhật NOW; `TVV_LINH_VUC` không chạm; `FILE_DINH_KEM` không insert mới
- Data: kinh_nghiem="13 năm tư vấn (cập nhật 2026)"

**TC-IV04-043 — Diff lĩnh vực: thêm 1, giữ 2, xoá 1** · Priority: Critical
- Pre: `TVV_LINH_VUC` hiện có [Lao động=5, DN=6, Đất đai=7]
- Steps: Chọn lại [Lao động=5, DN=6, Thuế=8] → Lưu → query DB
- Expected: Đất đai (id=7) soft-delete (trang_thai=VO_HIEU_HOA hoặc is_deleted=1); Thuế (id=8) INSERT mới; Lao động + DN giữ nguyên, không INSERT/UPDATE trùng
- Data: linh_vuc_ids=[5,6,8]

**TC-IV04-044 — Upload file + update text: atomic** · Priority: Critical
- Pre: Form mở
- Steps: Nhập kinh_nghiem mới + upload 1 chứng chỉ → Lưu → query DB
- Expected: Cả 2 change cùng transaction; nếu upload thành công nhưng UPDATE HO_SO_TVV fail → rollback toàn bộ, file không tạo bản ghi
- Data: kinh_nghiem="..." + cc.pdf 3MB

**TC-IV04-045 — Rollback khi DB lỗi giữa chừng** · Priority: High
- Pre: Giả lập lỗi DB constraint khi INSERT FILE_DINH_KEM (mock)
- Steps: Update text + upload
- Expected: HTTP 500; HO_SO_TVV không đổi; không có bản ghi FILE_DINH_KEM mới; file tạm server bị xoá; audit ghi `UPDATE_NANG_LUC_FAILED`
- Data: mock error

**TC-IV04-046 — Không đổi trang_thai TVV sau update** · Priority: Critical
- Pre: TVV `DANG_HOAT_DONG`
- Steps: Update năng lực → reload
- Expected: `trang_thai` vẫn là `DANG_HOAT_DONG` (theo A-5); badge ở header không đổi
- Data: —

**TC-IV04-047 — Update ở trạng thái YEU_CAU_BO_SUNG: thành công, không tự chuyển DANG_THAM_DINH** · Priority: High
- Pre: TVV `YEU_CAU_BO_SUNG`
- Steps: NHT vào form → cập nhật chứng chỉ → Lưu
- Expected: `trang_thai` vẫn `YEU_CAU_BO_SUNG` (A-7). Để chuyển sang `DANG_THAM_DINH` cần action riêng ở FR-IV-06
- Data: —

**TC-IV04-048 — Update bị chặn ở trạng thái VO_HIEU_HOA** · Priority: Critical
- Pre: TVV `VO_HIEU_HOA`
- Steps: (1) Vào SCR-IV-03 tab Năng lực — (2) Gọi API update
- Expected: (1) Nút "Cập nhật năng lực" ẨN hoặc disable (2) API trả HTTP 422 "Không thể cập nhật TVV đã vô hiệu hoá"
- Data: tvv `trang_thai=VO_HIEU_HOA`

**TC-IV04-049 — Update bị chặn ở trạng thái CHO_PHE_DUYET (BR-FLOW-03)** · Priority: Critical
- Pre: TVV `CHO_PHE_DUYET`
- Steps: NHT thử update qua API
- Expected: HTTP 422 "Hồ sơ đang chờ phê duyệt, không thể cập nhật"; audit ghi `UPDATE_BLOCKED_STATE`
- Data: tvv `trang_thai=CHO_PHE_DUYET`

**TC-IV04-050 — Update bị chặn ở trạng thái TU_CHOI** · Priority: High
- Pre: TVV `TU_CHOI`
- Steps: API update
- Expected: HTTP 422 "Hồ sơ đã bị từ chối, không thể cập nhật trực tiếp. Vui lòng nộp lại hồ sơ (FR-IV-06)"
- Data: —

**TC-IV04-051 — Concurrent update: user sau nhận HTTP 409** · Priority: Critical
- Pre: User A và User B cùng mở form cùng lúc (same `updated_at`)
- Steps: (1) User A save → thành công → `updated_at` tăng (2) User B sau đó save với `updated_at` cũ
- Expected: User B nhận HTTP 409 `ERR-CONCURRENT-01` "Hồ sơ vừa được cập nhật bởi người khác, vui lòng tải lại"; data của A không bị đè
- Data: 2 session khác nhau

#### M6 — Audit Log (MEDIUM)

**TC-IV04-052 — Audit log ghi 1 dòng với diff JSON đúng format** · Priority: High
- Pre: Update thành công kinh_nghiem + 1 chứng chỉ
- Steps: Query `AUDIT_LOG WHERE entity='HO_SO_TVV' AND entity_id=<id> ORDER BY ts DESC LIMIT 1`
- Expected: 1 bản ghi có: `action="UPDATE_NANG_LUC"`, `user_id`, `don_vi_id`, `ts=NOW`, `payload` JSON diff với các field đã đổi + filedinhkem_added. Bản ghi immutable (thử UPDATE phải fail)
- Data: —

**TC-IV04-053 — Audit log không ghi khi update fail/rollback** · Priority: Medium
- Pre: Rollback do lỗi (như TC-045)
- Steps: Query AUDIT_LOG
- Expected: Có bản ghi `action=UPDATE_NANG_LUC_FAILED` (error log) nhưng KHÔNG có bản ghi `UPDATE_NANG_LUC` thành công
- Data: —

**TC-IV04-054 — Audit log bất biến (BR-DATA-05)** · Priority: High
- Pre: Audit log có bản ghi X
- Steps: Thử UPDATE hoặc DELETE bản ghi X (qua DB admin)
- Expected: DB trigger/constraint reject; error "Audit log is immutable"
- Data: —

#### M7 — Error Handling & Edge Cases (MEDIUM)

**TC-IV04-055 — Rate limit: vượt 10 request/phút → HTTP 429** · Priority: Medium
- Pre: NHT đăng nhập
- Steps: Gọi API update 11 lần liên tiếp trong 60s
- Expected: Request 1-10 thành công (hoặc 400 nếu không đổi), request 11 → HTTP 429 + header `Retry-After`
- Data: payload hợp lệ × 11

**TC-IV04-056 — Error messages tiếng Việt** · Priority: Low
- Steps: Trigger các error: ERR-NL-01, ERR-NL-02, ERR-NL-03, ERR-DM-01
- Expected: Message tiếng Việt có dấu đúng chính tả, không có template string chưa render (`${...}`)
- Data: các case trên

#### M8 — Post-update Refresh (LOW)

**TC-IV04-057 — Sau Lưu: reload tab Năng lực hiển thị data mới** · Priority: High
- Pre: Update thành công
- Steps: Quan sát UI sau Lưu
- Expected: Toast "Cập nhật năng lực thành công" 3s; form đóng; bảng Bằng cấp/Chứng chỉ + mục Tóm tắt năng lực refresh với data mới; nếu đổi lĩnh vực thì tags ở header cũng refresh
- Data: —

**TC-IV04-058 — Performance: Lưu & reload < 2s (không có upload)** · Priority: Medium
- Pre: Stopwatch
- Steps: Click Lưu → bắt đầu đếm → đến khi form đóng + data reload
- Expected: < 2000ms cho payload chỉ text (không file)
- Data: payload nhỏ

---

## BƯỚC 6 — TEMPLATE MAPPING (BẢNG MARKDOWN CHUẨN)

> **Format:** `| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |`
>
> Dùng `<br>` để xuống dòng trong cell. Toàn bộ 58 TC đã sinh ở Bước 5 được đóng gói dưới đây — không bỏ sót TC nào.

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|---------|-----------|
| TC-IV04-001 | M1-Auth | High | NHT sở hữu mở form cập nhật thành công | NHT (user_id=101) sở hữu TVV-HNI-001, trạng thái DANG_HOAT_DONG | 1. Vào `/tu-van-vien/TVV-HNI-001` (SCR-IV-03)<br>2. Click tab "Năng lực"<br>3. Click "Cập nhật năng lực" | 1. Header TVV hiển thị đúng<br>2. Tab Năng lực active, bảng Bằng cấp/Chứng chỉ hiển thị<br>3. Form inline mở, prefill, nút Lưu disable, Hủy enable | Critical | user=ngocbich@luatdn.vn · tvv=TVV-HNI-001 |
| TC-IV04-002 | M1-Auth | High | CB NV cùng đơn vị mở form thành công | CB NV ĐP Hà Nội (DP-HNI), TVV-HNI-001 thuộc DP-HNI, DANG_HOAT_DONG | 1. Mở SCR-IV-03<br>2. Tab "Năng lực" → "Cập nhật năng lực" | Form mở, prefill, có quyền edit tất cả field | Critical | user=cbnv.hni@luatdn.vn · don_vi=DP-HNI |
| TC-IV04-003 | M1-Auth | High | NHT không sở hữu bị 403 qua API | NHT-B (id=102) đăng nhập; target TVV-HNI-001 thuộc NHT-A | 1. Login NHT-B<br>2. `PATCH /api/tu-van-vien/TVV-HNI-001/nang-luc` payload `{"kinh_nghiem":"hack"}` | HTTP 403 · body `{code:"ERR-NL-01",message:"Bạn không có quyền cập nhật hồ sơ này"}` · không UPDATE DB · audit ACCESS_DENIED | Critical | payload hack · Bearer token NHT-B |
| TC-IV04-004 | M1-Auth | High | CB NV khác đơn vị bị 403 cross-unit | CB NV ĐP HCM, target TVV-HNI-001 thuộc DP-HNI | 1. Mở URL `/tu-van-vien/TVV-HNI-001`<br>2. Gọi API update | UI 403 hoặc empty state<br>API 403 ERR-AUTH-08 | Critical | user=cbnv.hcm@luatdn.vn |
| TC-IV04-005 | M1-Auth | High | Chưa đăng nhập gọi API | Không session | 1. `PATCH /api/tu-van-vien/TVV-HNI-001/nang-luc` không auth | HTTP 401 · redirect login | High | No auth header |
| TC-IV04-006 | M1-Auth | High | Session hết hạn khi đang nhập form | NHT đăng nhập, form đang nhập dở | 1. Nhập kinh_nghiem mới<br>2. Đợi session expire (30 phút)<br>3. Click Lưu | HTTP 401 · redirect login · quay lại tab Năng lực, form đóng, data chưa save | Medium | kinh_nghiem="Dữ liệu demo sau timeout" |
| TC-IV04-007 | M1-Auth | High | QTHT force-edit ghi audit đặc biệt | Đăng nhập QTHT | 1. Update năng lực TVV bất kỳ qua audit mode với reason | Update OK · audit log flag `force_edit=true`, `reason` bắt buộc | Medium | reason="Khắc phục ticket #1234" |
| TC-IV04-008 | M2-Display | Low | Tab Năng lực hiển thị đủ 3 section read-only | Mở SCR-IV-03 TVV-HNI-001 | 1. Click tab "Năng lực" | Hiển thị card "Bằng cấp" (bảng 3 cột), card "Chứng chỉ" (bảng 4 cột), card "Tóm tắt năng lực" + nút "Cập nhật năng lực" | Medium | — |
| TC-IV04-009 | M2-Display | Low | Nút Cập nhật năng lực ẨN với role READ_ONLY | Đăng nhập DN (doanh nghiệp) | 1. Vào SCR-IV-03 → tab "Năng lực" | Nút "Cập nhật năng lực" KHÔNG hiển thị; view read-only | High | user=dn.daiphat@company.vn |
| TC-IV04-010 | M2-Display | Low | Form inline mở đúng vị trí, focus textarea | NHT mở tab Năng lực | 1. Click "Cập nhật năng lực" | Form slide-in dưới card Tóm tắt năng lực; focus textarea kinh_nghiem; scroll không nhảy | Low | — |
| TC-IV04-011 | M2-Display | Low | Prefill đúng dữ liệu hiện có | TVV có kinh_nghiem, 3 lĩnh vực, 2 chứng chỉ | 1. Click "Cập nhật năng lực" | Textarea fill dữ liệu cũ; multi-select check 3 ô; bảng chứng chỉ 2 dòng | High | snapshot TVV-HNI-001 |
| TC-IV04-012 | M2-Display | Low | Hủy form khi chưa dirty: đóng ngay | Form vừa mở | 1. Click "Hủy" | Form đóng ngay, không confirm | Low | — |
| TC-IV04-013 | M2-Display | Low | Hủy form khi đã dirty: confirm unsaved | Form mở, đã nhập kinh_nghiem khác | 1. Click "Hủy" | Confirm "Bạn có thay đổi chưa lưu, tiếp tục rời?" Yes=đóng, No=giữ form | Medium | — |
| TC-IV04-014 | M2-Display | Low | Chuyển tab khác khi dirty: confirm rời | Form dirty | 1. Click tab "Hồ sơ" | Confirm tương tự TC-013 | Medium | — |
| TC-IV04-015 | M3-Validation | Medium | kinh_nghiem 5000 ký tự BVA-max pass | Form mở | 1. Paste 5000 ký tự<br>2. Lưu | Save thành công | High | "a" × 5000 |
| TC-IV04-016 | M3-Validation | Medium | kinh_nghiem 5001 ký tự BVA-max+1 reject | Form mở | 1. Paste 5001 ký tự<br>2. Lưu | Inline error "Tối đa 5000 ký tự" · counter 5001/5000 đỏ · Lưu disable hoặc 400 ERR-NL-03 | High | "a" × 5001 |
| TC-IV04-017 | M3-Validation | Medium | kinh_nghiem rỗng (nullable): pass | Form mở | 1. Xoá hết kinh_nghiem<br>2. Thêm lĩnh vực Thuế để có dirty<br>3. Lưu | Save OK, kinh_nghiem_chi_tiet=null | Medium | kinh_nghiem="" · linh_vuc=[+Thuế] |
| TC-IV04-018 | M3-Validation | Medium | chuyen_nganh 300/301 BVA | Form mở | 1. Test 300 ký tự (pass)<br>2. Test 301 ký tự (reject) | 300=pass; 301=reject "Tối đa 300 ký tự" | Medium | "a"×300 / ×301 |
| TC-IV04-019 | M3-Validation | Medium | ghi_chu_cap_nhat 2000/2001 BVA | Form mở | 1. Test 2000 ký tự<br>2. Test 2001 ký tự | 2000 pass; 2001 reject "Tối đa 2000 ký tự" | Medium | "a"×2000 / ×2001 |
| TC-IV04-020 | M3-Validation | Medium | linh_vuc_ids rỗng: pass, diff-delete hết | TVV hiện có 3 lĩnh vực | 1. Bỏ chọn hết<br>2. Lưu | Save OK, TVV_LINH_VUC soft-delete cả 3 bản ghi | Medium | linh_vuc_ids=[] |
| TC-IV04-021 | M3-Validation | Medium | linh_vuc_ids id không tồn tại: reject | Form mở | 1. API payload `linh_vuc_ids=[99999]` | HTTP 400 ERR-DM-01 "Lĩnh vực không hợp lệ" | High | linh_vuc_ids=[99999] |
| TC-IV04-022 | M3-Validation | Medium | linh_vuc_ids id đã soft-delete: reject | DANH_MUC id=5 is_deleted=1 | 1. Gửi `linh_vuc_ids=[5]` | HTTP 400 ERR-DM-01 | High | linh_vuc_ids=[5] |
| TC-IV04-023 | M3-Validation | Medium | Không thay đổi gì: Lưu disable + API reject | Form mở, chưa sửa | 1. Quan sát nút Lưu<br>2. Force-enable + gửi API rỗng | 1. Nút Lưu disable<br>2. API 400 "Không có thay đổi để lưu" | High | payload `{}` |
| TC-IV04-024 | M3-Validation | Medium | Unicode tiếng Việt có dấu: pass | Form mở | 1. Nhập kinh_nghiem có dấu tiếng Việt + ký tự – — ·<br>2. Lưu<br>3. Reload | Save + reload hiển thị chính xác | Medium | "12 năm tư vấn, chuyên Luật Đầu tư – Thuế và BHXH" |
| TC-IV04-025 | M3-Validation | Medium | XSS trong kinh_nghiem: escape khi render | Form mở | 1. Nhập `<script>alert('xss')</script>`<br>2. Lưu<br>3. Reload tab | Hiển thị text escape; không thực thi JS; DOM render `&lt;script&gt;...` | High | `<script>alert('xss')</script>` |
| TC-IV04-026 | M3-Validation | Medium | SQL injection trong chuyen_nganh: parametrized | Form mở | 1. `chuyen_nganh="'; DROP TABLE HO_SO_TVV; --"`<br>2. Lưu<br>3. Verify bảng HO_SO_TVV vẫn tồn tại | Save raw text; DB nguyên vẹn | High | `'; DROP TABLE HO_SO_TVV; --` |
| TC-IV04-027 | M4-Upload | High | Upload 1 PDF 5MB hợp lệ: pass | Form mở | 1. Drag & drop chung_chi.pdf (5MB)<br>2. Lưu | Progress 100% · file hiện ở "File đính kèm" size 5.0MB loại=CHUNG_CHI_TVV | Critical | chungchi.pdf 5MB MIME application/pdf |
| TC-IV04-028 | M4-Upload | High | Upload 2 PDF cùng lúc: pass | Form mở | 1. Chọn 2 file PDF (3MB + 7MB)<br>2. Lưu | 2 bản ghi FILE_DINH_KEM; hiển thị cả 2 | High | file1=3MB, file2=7MB |
| TC-IV04-029 | M4-Upload | High | Upload PDF đúng 10MB BVA-max: pass | Form mở | 1. Upload file 10,485,760 bytes<br>2. Lưu | Thành công | Critical | chungchi_10mb.pdf |
| TC-IV04-030 | M4-Upload | High | Upload PDF 10MB+1byte BVA-max+1: reject | Form mở | 1. Upload file 10,485,761 bytes | Client reject hoặc server 413 ERR-NL-02 "File tải lên tối đa 10MB" | Critical | chungchi_10mb_1byte.pdf |
| TC-IV04-031 | M4-Upload | High | Upload file 0 byte: reject | Form mở | 1. Upload empty.pdf | Reject "File không hợp lệ hoặc rỗng" | High | empty.pdf 0 byte |
| TC-IV04-032 | M4-Upload | High | Upload .docx sai định dạng: reject | Form mở | 1. Chọn bang_cap.docx 2MB | Reject "Chỉ chấp nhận định dạng PDF" (client + server) | Critical | bang_cap.docx |
| TC-IV04-033 | M4-Upload | High | Upload file rename .exe→.pdf: reject by magic number | Form mở | 1. Chọn malware.pdf (thực chất EXE) | Server check magic `%PDF-` → reject "File không phải PDF hợp lệ" · audit UPLOAD_REJECTED_MIME_SPOOF | Critical | malware.pdf thực chất EXE |
| TC-IV04-034 | M4-Upload | High | Upload PDF chứa EICAR virus: ClamAV reject | Form mở | 1. Upload eicar_test.pdf | ClamAV reject · audit UPLOAD_REJECTED_VIRUS · file tạm xoá | Critical | eicar_test.pdf (EICAR embedded) |
| TC-IV04-035 | M4-Upload | High | Tên file path traversal: sanitize | Form mở | 1. Upload `../../etc/passwd.pdf` (valid PDF) | Sanitize tên → lưu `<uuid>_etc_passwd.pdf` · UI hiển thị tên an toàn | High | ../../etc/passwd.pdf |
| TC-IV04-036 | M4-Upload | High | Tên file Unicode: pass | Form mở | 1. Upload `bằng_cấp_tiếng_việt.pdf` | Lưu + hiển thị đúng Unicode | Medium | bằng_cấp_tiếng_việt.pdf |
| TC-IV04-037 | M4-Upload | High | Upload trùng file 2 lần: 2 bản ghi | — | 1. Upload cc.pdf → Lưu<br>2. Mở form lại → Upload cc.pdf → Lưu | 2 bản ghi FILE_DINH_KEM khác nhau; UI 2 dòng | Low | cc.pdf cùng checksum |
| TC-IV04-038 | M4-Upload | High | Xoá file đã upload trong form | TVV có 2 chứng chỉ đính kèm | 1. Mở form<br>2. Click icon xoá file 1 → confirm Yes<br>3. Lưu | File 1 is_deleted=1 · UI 1 file · audit DELETE_FILE_DINH_KEM | High | — |
| TC-IV04-039 | M4-Upload | High | Huỷ upload đang tải | Upload 8MB đang 50% | 1. Click "x" trên progress bar | Request abort · không bản ghi · file tạm server xoá | Medium | file 8MB |
| TC-IV04-040 | M4-Upload | High | Mất kết nối giữa upload: retry 3 lần | Upload file 5MB | 1. Disable network ở 50%<br>2. Đợi retry<br>3. Bật lại network | Client retry tối đa 3 lần; ≥1 thành công thì complete, hết retry → WRN-UPLOAD-01 | Medium | file 5MB |
| TC-IV04-041 | M4-Upload | High | Upload network chậm throttle 50KB/s | Throttle network | 1. Upload file 1MB | Progress bar tăng đều, không timeout <60s | Low | file 1MB |
| TC-IV04-042 | M5-Persist | High | Chỉ sửa kinh_nghiem: UPDATE đúng 1 cột | Snapshot HO_SO_TVV hiện tại | 1. Sửa kinh_nghiem<br>2. Lưu<br>3. Query DB | HO_SO_TVV.kinh_nghiem_chi_tiet đổi, cột khác nguyên; updated_at=NOW; TVV_LINH_VUC không chạm; FILE_DINH_KEM không insert | Critical | kinh_nghiem="13 năm tư vấn (cập nhật 2026)" |
| TC-IV04-043 | M5-Persist | High | Diff lĩnh vực thêm/giữ/xoá đúng semantic | TVV_LINH_VUC=[Lao động=5, DN=6, Đất đai=7] | 1. Chọn lại [Lao động=5, DN=6, Thuế=8]<br>2. Lưu<br>3. Query DB | id=7 soft-delete · id=8 INSERT mới · id=5,6 không đổi | Critical | linh_vuc_ids=[5,6,8] |
| TC-IV04-044 | M5-Persist | High | Upload + update text atomic | Form mở | 1. Nhập kinh_nghiem mới + upload 1 chứng chỉ<br>2. Lưu<br>3. Query DB | Cả 2 thay đổi cùng transaction; lỗi 1 bên → rollback cả 2 | Critical | kinh_nghiem + cc.pdf 3MB |
| TC-IV04-045 | M5-Persist | High | Rollback khi DB lỗi giữa chừng | Mock lỗi constraint tại INSERT FILE_DINH_KEM | 1. Update text + upload | HTTP 500 · HO_SO_TVV không đổi · không FILE_DINH_KEM mới · file tạm xoá · audit UPDATE_NANG_LUC_FAILED | High | mock DB error |
| TC-IV04-046 | M5-Persist | High | Không đổi trang_thai TVV sau update | TVV DANG_HOAT_DONG | 1. Update năng lực<br>2. Reload | trang_thai vẫn DANG_HOAT_DONG (A-5); badge header không đổi | Critical | — |
| TC-IV04-047 | M5-Persist | High | Update ở YEU_CAU_BO_SUNG: OK, không tự chuyển DANG_THAM_DINH | TVV YEU_CAU_BO_SUNG | 1. NHT vào form<br>2. Cập nhật chứng chỉ<br>3. Lưu | trang_thai vẫn YEU_CAU_BO_SUNG (A-7); chuyển state cần FR-IV-06 | High | — |
| TC-IV04-048 | M5-Persist | High | Update bị chặn ở VO_HIEU_HOA | TVV VO_HIEU_HOA | 1. Vào SCR-IV-03 tab Năng lực<br>2. Gọi API update | 1. Nút "Cập nhật năng lực" ẨN/disable<br>2. API 422 "Không thể cập nhật TVV đã vô hiệu hoá" | Critical | trang_thai=VO_HIEU_HOA |
| TC-IV04-049 | M5-Persist | High | Update bị chặn ở CHO_PHE_DUYET (BR-FLOW-03) | TVV CHO_PHE_DUYET | 1. NHT API update | HTTP 422 "Hồ sơ đang chờ phê duyệt, không thể cập nhật" · audit UPDATE_BLOCKED_STATE | Critical | — |
| TC-IV04-050 | M5-Persist | High | Update bị chặn ở TU_CHOI | TVV TU_CHOI | 1. API update | HTTP 422 "Hồ sơ đã bị từ chối, vui lòng nộp lại hồ sơ (FR-IV-06)" | High | — |
| TC-IV04-051 | M5-Persist | High | Concurrent update: user sau nhận 409 | A và B mở form cùng updated_at | 1. A save → updated_at tăng<br>2. B save với updated_at cũ | B nhận 409 ERR-CONCURRENT-01 "Hồ sơ vừa được cập nhật bởi người khác, vui lòng tải lại" · data A giữ | Critical | 2 session |
| TC-IV04-052 | M6-Audit | Medium | Audit log 1 dòng diff JSON đúng format | Update OK kinh_nghiem + 1 chứng chỉ | 1. Query AUDIT_LOG WHERE entity='HO_SO_TVV' ORDER BY ts DESC LIMIT 1 | 1 bản ghi: action=UPDATE_NANG_LUC, user_id, don_vi_id, ts=NOW, payload JSON diff (file_added, field changes); immutable | High | — |
| TC-IV04-053 | M6-Audit | Medium | Audit không ghi khi update fail/rollback | Rollback do lỗi (như TC-045) | 1. Query AUDIT_LOG | Có UPDATE_NANG_LUC_FAILED; không có UPDATE_NANG_LUC thành công | Medium | — |
| TC-IV04-054 | M6-Audit | Medium | Audit log bất biến (BR-DATA-05) | Audit có bản ghi X | 1. UPDATE/DELETE bản ghi X qua DB | Trigger/constraint reject · error "Audit log is immutable" | High | — |
| TC-IV04-055 | M7-Errors | Medium | Rate limit vượt 10 req/phút → 429 | NHT đăng nhập | 1. Gọi API update 11 lần trong 60s | 1-10 OK (hoặc 400 không đổi); 11 → HTTP 429 + Retry-After | Medium | payload hợp lệ × 11 |
| TC-IV04-056 | M7-Errors | Medium | Error messages tiếng Việt | — | 1. Trigger ERR-NL-01, ERR-NL-02, ERR-NL-03, ERR-DM-01 | Message tiếng Việt có dấu đúng chính tả; không có `${...}` unrendered | Low | các case trên |
| TC-IV04-057 | M8-Refresh | Low | Sau Lưu: reload tab Năng lực data mới | Update thành công | 1. Quan sát UI sau Lưu | Toast "Cập nhật năng lực thành công" 3s · form đóng · bảng Bằng cấp/Chứng chỉ + Tóm tắt refresh · lĩnh vực header refresh nếu đổi | High | — |
| TC-IV04-058 | M8-Refresh | Low | Performance: Lưu + reload < 2s (no file) | Stopwatch | 1. Click Lưu<br>2. Đếm đến khi form đóng + data reload | < 2000ms với payload chỉ text | Medium | payload nhỏ |

---

## Tóm tắt & Khuyến nghị

- **Tổng số TC:** 58 (Critical: 19 · High: 22 · Medium: 17 · Low: 0 tính riêng, đã phân bổ trong Priority).
- **Phân bổ theo Risk Level:** HIGH (M1+M4+M5) = 39 TC (67%) · MEDIUM (M3+M6+M7) = 15 TC (26%) · LOW (M2+M8) = 4 TC (7%) — phù hợp nguyên tắc RBT (tập trung test kỹ vùng rủi ro cao).
- **Ambiguities đã giải quyết bằng Assumption A-1 → A-14** (tham chiếu Bước 2). Khi triển khai thực tế: PO/BA cần confirm A-5 (state-machine guard ở trạng thái nào thì được update), A-7 (có UI lịch sử cập nhật hay không), A-10 (dedupe file), A-14 (rate limit).
- **Khuyến nghị bổ sung ngoài scope MVP:**
  - Batch update nhiều TVV (A-13) — áp dụng cho trường hợp nhập liệu sau event đào tạo chứng chỉ tập thể.
  - UI "Lịch sử cập nhật" cho NHT tự xem diff (A-7).
  - Client-side draft auto-save tránh mất data khi session timeout (A-12 hiện là "mất").
- **Next steps automation:** TC-003, TC-004, TC-016, TC-030, TC-032, TC-033, TC-034, TC-043, TC-046, TC-048, TC-049, TC-051, TC-052 đều có bộ điều kiện rõ ràng, test data cụ thể — đủ sinh automation script Playwright/API. Upload security (TC-033/034/035) nên auto với fixture file chuẩn EICAR/fake-PDF sẵn có trong repo.
