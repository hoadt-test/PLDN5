# TEST CASES — FR-II-08: Quản lý công khai phản hồi

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-08 — Quản lý công khai phản hồi (UC17) |
| **Màn hình chính** | SCR-II-01 (tab Chờ phê duyệt / Đã duyệt / Công khai — MH-02.1) + SCR-II-02 (action-bar PD/Từ chối/Công khai/Hủy CK — MH-02.2) |
| **Actor** | Cán bộ Phê duyệt cấp TW / Bộ Ngành / Địa phương (CB PD) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 68 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) — FR-II-08 / UC17 / MH-02.1 / MH-02.2 |

> ⚠️ **Lưu ý về prototype đính kèm:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` (thực tế là `bao-cao/hoi-dap.html`) — đây là màn **Báo cáo thống kê hỏi đáp pháp lý** (KPI + biểu đồ + bảng thống kê theo đơn vị) thuộc nhóm **FR-IX (Báo cáo)**, **KHÔNG khớp** với FR-II-08 (workflow Phê duyệt — Công khai — Hủy công khai).
>
> Bộ TC này bám **SRS (authoritative)** cho FR-II-08 = SCR-II-01 (tabs Chờ PD/Đã duyệt/Công khai) + SCR-II-02 (action-bar). Nếu cần TC cho màn báo cáo, xin gọi RBT riêng cho FR-IX-0x.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-08 là **điểm chốt chất lượng** của workflow hỏi đáp — sau khi CB NV tích "Đã trả lời" (BR-FLOW-01), hồ sơ auto-transition sang `CHO_PHE_DUYET` và chờ CB PD duyệt. Đây là **gác cổng pháp lý** quyết định phản hồi có được phát hành chính thức lên **Cổng Pháp luật Quốc gia (Cổng PLQG)** — nội dung trả lời pháp lý DN sử dụng, sai sót = rủi ro danh tiếng + pháp lý của Sở/Bộ/Cục. FR này bọc **4 hành động critical** + **2 batch flows** + **1 tích hợp outbound (INT-04)** — blast radius lớn, yêu cầu phân quyền cực chặt (BR-AUTH-05 cùng cấp, không xuyên cấp).
- **Mục tiêu MVP:**
  1. CB PD cùng cấp với đơn vị tạo hồ sơ mới được phê duyệt (BR-AUTH-05) — xuyên cấp trả `ERR-PD-01`.
  2. 4 state transitions chuẩn SM-HOIDAP: `CHO_PHE_DUYET → DA_DUYET` (PD), `CHO_PHE_DUYET → DANG_XU_LY` (Từ chối), `DA_DUYET → CONG_KHAI` (Công khai), `CONG_KHAI → DA_DUYET` (Hủy CK).
  3. Từ chối bắt buộc lý do ≥ 10 ký tự (BR-FLOW-04, `ERR-PD-02`); reject KHÔNG hỗ trợ hàng loạt — đơn lẻ.
  4. Batch approve: max 100/batch (BR-EC-19, `ERR-PD-05`); per-record processing (EC-03), không all-or-nothing; trả `batch_result`; bắn `WRN-PD-01` nếu có record lỗi.
  5. Công khai gọi API trực tiếp Cổng PLQG (INT-04, REST JSON, BR-FLOW-05) — fail → KHÔNG set `CONG_KHAI`, giữ `DA_DUYET`, bắn `ERR-PD-04` (EC-04).
  6. Hủy công khai gọi API gỡ → `DA_DUYET`.
  7. Gửi notification in-app (+ email kèm lý do khi Từ chối) cho CB NV trong ≤ 5 phút (NFR-NOTIF-01).
  8. Ghi `AUDIT_LOG` immutable với `hanh_dong ∈ {APPROVE, REJECT, PUBLISH, UNPUBLISH}` (BR-DATA-05).
  9. Escalate nếu `CHO_PHE_DUYET > 3 ngày làm việc` (EC-01).
- **Scope test:** Phân quyền cấp/đơn vị + tab Chờ PD/Đã duyệt/Công khai + 4 nút action đơn + modal Từ chối + 2 nút batch + per-record processing + batch_result + API Cổng PLQG (happy/fail/timeout) + notification (in-app + email) + audit log 4 loại + badge trạng thái + state transition + exception states + concurrent/race + escalation SLA.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1 — PD đơn** | Hồ sơ `CHO_PHE_DUYET` → CB PD cùng cấp vào SCR-II-02 → click "Phê duyệt" → C12 xác nhận → `DA_DUYET`, set `nguoi_duyet`, `ngay_duyet` → in-app CB NV → audit `APPROVE` |
| **Happy Path 2 — Từ chối đơn** | Hồ sơ `CHO_PHE_DUYET` → click "Từ chối" → modal mở → nhập lý do ≥ 10 ký tự → submit → `DANG_XU_LY` → in-app + email CB NV kèm lý do → audit `REJECT` |
| **Happy Path 3 — Công khai** | Hồ sơ `DA_DUYET` → click "Công khai" → C12 → call API PLQG OK → `CONG_KHAI` → audit `PUBLISH` |
| **Happy Path 4 — Hủy công khai** | Hồ sơ `CONG_KHAI` → click "Hủy công khai" → C12 → call API PLQG gỡ OK → `DA_DUYET` → audit `UNPUBLISH` |
| **Happy Path 5 — Batch PD** | Tab "Chờ phê duyệt" → tick 15 bản ghi → click "Phê duyệt hàng loạt" → C12 → per-record xử lý → toast "15 duyệt thành công, 0 lỗi" → refresh list |
| **Happy Path 6 — Batch Công khai** | Tab "Đã duyệt" → tick 10 bản ghi → "Công khai hàng loạt" → per-record API call → 10/10 `CONG_KHAI` |
| **Alternate Path 1** | Batch PD 100 bản ghi (boundary max) → xử lý hợp lệ |
| **Alternate Path 2** | Batch PD: 12/15 thành công, 3 lỗi (ví dụ state đã đổi) → `WRN-PD-01` "12 duyệt thành công, 3 lỗi" + chi tiết từng record |
| **Alternate Path 3** | Batch Công khai: 8/10 thành công, 2 API PLQG fail → `WRN-PD-01` "8 công khai thành công, 2 lỗi" → 2 record giữ `DA_DUYET` |
| **Alternate Path 4** | API PLQG timeout (30s) → rollback, giữ `DA_DUYET` → `ERR-PD-04` → cho retry |
| **Alternate Path 5** | Nhấn "Công khai" 2 lần liên tiếp → idempotent, API chỉ gọi 1 lần |
| **Alternate Path 6** | `CHO_PHE_DUYET` quá 3 ngày LV không xử lý → hệ thống auto-nhắc CB PD + escalate cấp trên |
| **Exception Path 1** | CB PD ĐP cấp tỉnh A duyệt hồ sơ của tỉnh B cùng cấp — thuộc BR-AUTH-08 → 403 (không thấy hồ sơ hoặc ERR-AUTH-08) |
| **Exception Path 2** | CB PD cấp BN cố duyệt hồ sơ cấp ĐP — vi phạm BR-AUTH-05 → `ERR-PD-01` |
| **Exception Path 3** | Từ chối với lý do 9 ký tự → `ERR-PD-02` "Vui lòng nhập lý do từ chối" |
| **Exception Path 4** | Từ chối với lý do rỗng → `ERR-PD-02` |
| **Exception Path 5** | Phê duyệt hồ sơ `DANG_XU_LY` / `DA_DUYET` / `HOAN_THANH` (race) → `ERR-PD-03` "Hỏi đáp không ở trạng thái chờ phê duyệt" |
| **Exception Path 6** | Công khai hồ sơ `CHO_PHE_DUYET` / `DANG_XU_LY` → 422 BR-FLOW-05 violation |
| **Exception Path 7** | Batch PD 101 bản ghi → `ERR-PD-05` "Tối đa 100 bản ghi/batch" |
| **Exception Path 8** | Batch PD với 5 record khác cấp user → 5 lỗi `ERR-PD-01` trong `batch_result` |
| **Exception Path 9** | CB NV cố duyệt (không có role PD) → nút ẩn, API trực tiếp → 403 |
| **Exception Path 10** | DN tự đẩy lên Cổng PLQG qua URL/API → 403 (DN không thấy SCR-II-02 có quyền công khai) |
| **Exception Path 11** | API PLQG trả 500 Internal Error → `ERR-PD-04`, giữ `DA_DUYET` |
| **Exception Path 12** | API PLQG timeout 30s → `ERR-PD-04`, giữ `DA_DUYET` |
| **Exception Path 13** | Mất mạng giữa lúc batch → resume/retry, per-record nên các record đã commit vẫn giữ state |
| **Exception Path 14** | 2 CB PD cùng cấp cùng submit duyệt 1 hồ sơ → optimistic lock, người sau 409 |
| **Exception Path 15** | Concurrent: CB PD duyệt, đồng thời CB NV soạn lại phản hồi trong SCR-II-02 → BE check state tại submit |
| **Exception Path 16** | Hủy công khai: API PLQG gỡ fail → giữ `CONG_KHAI` + thông báo lỗi (không đảo trạng thái như EC-04) |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa nói rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Max 100/batch áp dụng cho Phê duyệt hàng loạt — cả Công khai hàng loạt có áp dụng cùng ngưỡng? | **Giả định:** Có — cả 2 batch đều max 100 (cùng tham số `BR-EC-19`). |
| Q2 | Lý do từ chối có giới hạn max ký tự không? | **Giả định:** Max 1000 ký tự (đồng bộ với các trường "lý do" khác trong hệ thống). |
| Q3 | Nội dung C12 confirm cụ thể cho Phê duyệt / Công khai / Hủy CK? | **Giả định:** Text chung "Bạn có chắc chắn muốn phê duyệt / công khai / hủy công khai hồ sơ này không? Hành động này sẽ được ghi nhật ký.", 2 nút [Hủy] / [Xác nhận]. |
| Q4 | API Cổng PLQG timeout threshold? | **Giả định:** 30s. Sau 30s → `ERR-PD-04` + giữ `DA_DUYET`. |
| Q5 | Retry policy khi API PLQG fail? | **Giả định:** MVP không auto-retry; user phải click lại "Công khai" thủ công. (Theo EC-04: "giữ DA_DUYET, thông báo lỗi, cho retry"). |
| Q6 | Sau khi Công khai fail, record có bị đánh dấu flag không để biết đã thử? | **Giả định:** Không có flag — `trang_thai` giữ `DA_DUYET` như cũ, chỉ ghi audit `PUBLISH_FAILED` (optional) hoặc không ghi nếu chưa commit. |
| Q7 | EC-01 escalate "cấp trên" là ai cụ thể? | **Giả định:** Gửi email + in-app cho Lãnh đạo đơn vị của CB PD (cấp cao hơn 1 bậc trong cây tổ chức). |
| Q8 | N ngày trong EC-01 là ngày làm việc hay calendar? | **Giả định:** Ngày làm việc (BR-CALC-03 áp dụng — loại trừ T7, CN, nghỉ lễ). Default 3 ngày LV. |
| Q9 | Batch PD per-record xử lý tuần tự hay parallel? | **Giả định:** Sequential per-record (đảm bảo audit log thứ tự), nhưng không rollback nếu 1 record lỗi. |
| Q10 | batch_result structure khi FE hiển thị? | **Giả định:** Toast/modal: "{N} duyệt thành công, {M} lỗi — Xem chi tiết" → click "Xem chi tiết" → bảng liệt kê từng record `{ma_hoi_dap, thanh_cong, ly_do_loi}`. |
| Q11 | Notification email template khi Từ chối? | **Giả định:** Subject `[PLDN] Phản hồi hỏi đáp {ma_hoi_dap} bị từ chối`, Body chứa: lý do từ chối (highlight), người từ chối, link về SCR-II-02 để soạn lại. |
| Q12 | Notification in-app khi PD thành công gồm những gì? | **Giả định:** "Phản hồi {ma_hoi_dap} đã được {nguoi_duyet} phê duyệt. Sẵn sàng công khai." — không gửi email. |
| Q13 | Nút "Công khai" chỉ dành cho ai? CB PD hay có cả role "Công khai viên" riêng? | **Giả định:** CB PD cùng cấp (cùng role duyệt = quyền công khai). |
| Q14 | Hủy công khai có yêu cầu lý do không? | **Giả định:** Không (SRS không đặc tả), chỉ C12 xác nhận thôi. |
| Q15 | Có thể hủy công khai rồi công khai lại bản cũ không? | **Giả định:** Có — `DA_DUYET → CONG_KHAI → DA_DUYET → CONG_KHAI` là cycle hợp pháp (đã đặc tả). Audit log ghi đầy đủ. |
| Q16 | Permission cấp TW có duyệt hồ sơ cấp TW khác đơn vị không? | **Giả định:** BR-AUTH-08 áp dụng — TW chỉ thấy hồ sơ của đơn vị mình (ví dụ Cục BTTP không duyệt hồ sơ của Cục Hộ tịch). |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập & Phân quyền (Role + BR-AUTH-05 + BR-AUTH-08)** | Kiểm tra role CB PD, cùng cấp đơn vị tạo, phạm vi đơn vị | BR-AUTH-01, BR-AUTH-05, BR-AUTH-08 |
| M02 | **Tab "Chờ phê duyệt" trên SCR-II-01** | Hiển thị `CHO_PHE_DUYET` theo BR-AUTH-08, badge đỏ số đếm, checkbox chọn | MH-02.1 #8 |
| M03 | **Tab "Đã duyệt" + "Công khai" trên SCR-II-01** | Liệt kê `DA_DUYET` (có nút Công khai hàng loạt) và `CONG_KHAI` (có nút Hủy CK) | MH-02.1 #9, #10 |
| M04 | **Nút "Phê duyệt" đơn trên SCR-II-02** | Chỉ hiện khi `CHO_PHE_DUYET` + CB PD cùng cấp. C12 → SET `DA_DUYET` | MH-02.2 #14 |
| M05 | **Modal "Từ chối" (SCR-II-02)** | Modal nhập lý do ≥ 10 ký tự (bắt buộc, `ERR-PD-02`) → SET `DANG_XU_LY` | MH-02.2 #15, BR-FLOW-04 |
| M06 | **Nút "Công khai" đơn (SCR-II-02)** | `DA_DUYET` + C12 → gọi API PLQG → `CONG_KHAI`. EC-04 | MH-02.2 #16, BR-FLOW-05, INT-04 |
| M07 | **Nút "Hủy công khai" (SCR-II-02)** | `CONG_KHAI` + C12 → gọi API gỡ → `DA_DUYET` | MH-02.2 #17 |
| M08 | **Phê duyệt hàng loạt (SCR-II-01)** | Nút trên action-bar tab Chờ PD, per-record, max 100 | MH-02.1 #34, BR-FLOW-02, BR-EC-19 |
| M09 | **Công khai hàng loạt (SCR-II-01)** | Nút trên action-bar tab Đã duyệt, per-record qua API PLQG | MH-02.1 #35 |
| M10 | **ERR-PD-05: Batch vượt 100** | Ngưỡng 100 bản ghi/batch, vượt → block | EC-02, BR-EC-19 |
| M11 | **EC-03: Per-record & batch_result** | Xử lý per-record, không all-or-nothing, trả cấu trúc chi tiết | EC-03 |
| M12 | **WRN-PD-01: Batch partial fail** | Hiển thị "{N} thành công, {M} lỗi" + chi tiết từng record | EC-03 |
| M13 | **EC-04: API Cổng PLQG fail** | API fail → KHÔNG set `CONG_KHAI`, giữ `DA_DUYET`, bắn `ERR-PD-04` | INT-04, BR-FLOW-05 |
| M14 | **EC-01: Escalate quá 3 ngày LV** | Job auto-scan hồ sơ `CHO_PHE_DUYET > 3 NLV` → notify CB PD + cấp trên | EC-01, BR-CALC-03 |
| M15 | **ERR-PD-03: Trạng thái không hợp lệ** | Duyệt/từ chối hồ sơ không ở `CHO_PHE_DUYET` → reject | SM-HOIDAP |
| M16 | **Notification in-app + Email (BR-FLOW-04 + NFR-NOTIF-01)** | PD thành công: in-app CB NV. Từ chối: in-app + email CB NV kèm lý do | INT-06, NFR-NOTIF-01 |
| M17 | **Audit Log (APPROVE/REJECT/PUBLISH/UNPUBLISH)** | Ghi `AUDIT_LOG` immutable với JSON diff `du_lieu_cu/moi` | BR-DATA-05 |
| M18 | **Badge trạng thái + Stepper SM-HOIDAP** | Badge màu: `CHO_PHE_DUYET` cam, `DA_DUYET` xanh lá đậm, `CONG_KHAI` tím | MH-02.2 #4, #6 |
| M19 | **Concurrent / Race conditions** | Optimistic lock, idempotent submit, state check tại BE | SM-HOIDAP |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Error/Warning Code | Risk Level |
|--------|-----------|---------------|--------------------|------------|
| M01 | UC17 Preconditions | BR-AUTH-01, BR-AUTH-05, BR-AUTH-08 | ERR-PD-01 | **High** |
| M02 | MH-02.1 #8, #19, #31, #32 | BR-AUTH-08 | — | Medium |
| M03 | MH-02.1 #9, #10 | BR-AUTH-08 | — | Medium |
| M04 | MH-02.2 #14 | BR-AUTH-05, SM-HOIDAP | ERR-PD-01, ERR-PD-03 | **High** |
| M05 | MH-02.2 #15 | BR-FLOW-04, SM-HOIDAP | ERR-PD-02, ERR-PD-03 | **High** |
| M06 | MH-02.2 #16 | BR-FLOW-05, SM-HOIDAP | ERR-PD-04 | **High** |
| M07 | MH-02.2 #17 | BR-FLOW-05 | ERR-PD-04 | **High** |
| M08 | MH-02.1 #34 | BR-FLOW-02, BR-EC-19 | ERR-PD-05, WRN-PD-01 | **High** |
| M09 | MH-02.1 #35 | BR-FLOW-05, BR-EC-19 | ERR-PD-04, WRN-PD-01 | **High** |
| M10 | EC-02 | BR-EC-19 | ERR-PD-05 | **High** |
| M11 | EC-03 | — | — | **High** |
| M12 | EC-03 | — | WRN-PD-01 | Medium |
| M13 | EC-04 | BR-FLOW-05 | ERR-PD-04 | **High** |
| M14 | EC-01 | BR-CALC-03 | — | Medium |
| M15 | SM-HOIDAP, UC17 Processing step 2 | SM-HOIDAP | ERR-PD-03 | **High** |
| M16 | UC17 Processing steps 3 (Từ chối) + step 8 | NFR-NOTIF-01, BR-FLOW-04 | — | **High** |
| M17 | UC17 Processing step 5 | BR-DATA-05 | — | **High** |
| M18 | MH-02.2 #4, #6 | SM-HOIDAP | — | Low |
| M19 | — (implicit) | — | — | Medium |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) CB PD cùng cấp duyệt được; (S02) CB PD khác cấp → ERR-PD-01; (S03) CB NV/DN/QTHT → nút ẩn / 403; (S04) BR-AUTH-08 lọc list theo ĐV |
| M02 | Medium | (S05) Tab Chờ PD badge đỏ = count hồ sơ; (S06) Checkbox chọn tất cả; (S07) Tab filter đúng `CHO_PHE_DUYET` |
| M03 | Medium | (S08) Tab "Đã duyệt" hiện nút "Công khai hàng loạt"; (S09) Tab "Công khai" hiện "Hủy công khai" đơn từng dòng |
| M04 | High | (S10) Nút PD chỉ hiện khi `CHO_PHE_DUYET` + cùng cấp; (S11) C12 cancel → không đổi state; (S12) C12 confirm → `DA_DUYET` |
| M05 | High | (S13) Modal Từ chối mở; (S14) Lý do rỗng → ERR-PD-02; (S15) BVA 9/10/11 ký tự; (S16) BVA 1000 ký tự; (S17) Submit → `DANG_XU_LY` + notif |
| M06 | High | (S18) Công khai → API PLQG OK → `CONG_KHAI`; (S19) API fail → giữ `DA_DUYET` + ERR-PD-04; (S20) Chỉ từ `DA_DUYET` mới công khai được |
| M07 | High | (S21) Hủy CK → API gỡ OK → `DA_DUYET`; (S22) Cycle công khai → hủy → công khai lại hợp lệ |
| M08 | High | (S23) Batch 15 bản ghi OK; (S24) Batch 100 boundary OK; (S25) Batch 101 → ERR-PD-05 |
| M09 | High | (S26) Batch Công khai 10/10 OK; (S27) Batch 8/10, 2 API fail → WRN-PD-01 + 2 giữ `DA_DUYET` |
| M10 | High | (S28) 100 boundary; (S29) 101 reject; (S30) 1 boundary; (S31) 0 ẩn nút |
| M11 | High | (S32) Per-record không all-or-nothing; (S33) batch_result đúng cấu trúc; (S34) Tuần tự theo thứ tự submit |
| M12 | Medium | (S35) Toast WRN-PD-01; (S36) Hiển thị danh sách chi tiết lỗi |
| M13 | High | (S37) Timeout 30s → ERR-PD-04; (S38) API 500 → ERR-PD-04; (S39) Network down → ERR-PD-04; (S40) Retry sau fail OK |
| M14 | Medium | (S41) Ngày 3 NLV → chưa escalate; (S42) Ngày 4 NLV → escalate + email cấp trên |
| M15 | High | (S43) Duyệt `MOI/TIEP_NHAN/DANG_XU_LY/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY` → ERR-PD-03 |
| M16 | High | (S44) In-app PD thành công ≤ 5 phút; (S45) Email Từ chối ≤ 5 phút kèm lý do; (S46) SMTP fail → alert QTHT |
| M17 | High | (S47) Audit APPROVE; (S48) REJECT; (S49) PUBLISH; (S50) UNPUBLISH; (S51) Immutable |
| M18 | Low | (S52) Badge màu đúng từng state; (S53) Stepper active đúng |
| M19 | Medium | (S54) Optimistic lock 2 CB PD; (S55) Double-click idempotent; (S56) Race state change |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRII08_TC_<NNN>` (LDN = Luật DN, FRII08 = FR-II-08)
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Transition

### Áp dụng kỹ thuật thiết kế

**1. Decision Table — Quyền phê duyệt theo (cấp CB PD × cấp đơn vị tạo HĐ):**

| Cấp CB PD | HĐ cấp TW | HĐ cấp BN | HĐ cấp ĐP | Ghi chú |
|-----------|-----------|-----------|-----------|---------|
| **TW (Cục BTTP)** | ✅ Duyệt (cùng đơn vị) | ❌ ERR-PD-01 | ❌ ERR-PD-01 | BR-AUTH-08 lọc đúng Cục |
| **BN (Bộ ngành)** | ❌ ERR-PD-01 | ✅ Duyệt (cùng Bộ) | ❌ ERR-PD-01 | — |
| **ĐP (Sở TP)** | ❌ ERR-PD-01 | ❌ ERR-PD-01 | ✅ Duyệt (cùng Sở) | BR-AUTH-08 lọc đúng tỉnh |
| **CB NV** | ❌ 403 (không có role PD) | ❌ 403 | ❌ 403 | Nút ẩn |
| **DN / TVV / CG** | ❌ 403 | ❌ 403 | ❌ 403 | Không thấy SCR-II-02 action-bar |
| **QTHT** | ❌ ERR-PD-01 (không phải CB PD) | ❌ ERR-PD-01 | ❌ ERR-PD-01 | QTHT chỉ audit read |

**2. Decision Table — Hành động theo trạng thái hồ sơ:**

| trang_thai | Phê duyệt | Từ chối | Công khai | Hủy CK | Ghi chú |
|-----------|-----------|---------|-----------|--------|---------|
| `MOI` | ❌ ERR-PD-03 | ❌ ERR-PD-03 | ❌ BR-FLOW-05 | ❌ | Nút ẩn ở action-bar |
| `TIEP_NHAN` | ❌ ERR-PD-03 | ❌ ERR-PD-03 | ❌ | ❌ | Nút ẩn |
| `DANG_XU_LY` | ❌ ERR-PD-03 | ❌ ERR-PD-03 | ❌ | ❌ | Nút ẩn |
| `CHO_PHE_DUYET` | ✅ → `DA_DUYET` | ✅ → `DANG_XU_LY` | ❌ (chờ duyệt) | ❌ | Nút PD/Từ chối enabled |
| `DA_DUYET` | ❌ ERR-PD-03 | ❌ ERR-PD-03 | ✅ → `CONG_KHAI` | ❌ | Nút Công khai enabled |
| `CONG_KHAI` | ❌ | ❌ | ❌ (đã CK) | ✅ → `DA_DUYET` | Nút Hủy CK enabled |
| `HOAN_THANH` | ❌ | ❌ | ❌ | ❌ | Read-only (BR-FLOW-03) |
| `HUY` | ❌ | ❌ | ❌ | ❌ | Read-only |

**3. BVA cho `hoi_dap_ids` (max 100/batch):**

| Giá trị | Kết quả |
|---------|---------|
| 0 | FE disabled nút batch (không check được dòng nào) |
| 1 | ✅ Hợp lệ (boundary min) |
| 2 | ✅ Hợp lệ |
| 99 | ✅ Hợp lệ |
| 100 | ✅ Hợp lệ (boundary max) |
| 101 | ❌ ERR-PD-05 |

**4. BVA cho `ly_do_tu_choi` (bắt buộc, ≥ 10 ký tự, ≤ 1000):**

| Giá trị | Kết quả |
|---------|---------|
| Rỗng / chỉ khoảng trắng | ❌ ERR-PD-02 "Vui lòng nhập lý do từ chối" |
| 9 ký tự "123456789" | ❌ ERR-PD-02 (< 10) |
| 10 ký tự "1234567890" | ✅ Hợp lệ (boundary) |
| 11 ký tự | ✅ Hợp lệ |
| 1000 ký tự | ✅ Hợp lệ (boundary max) |
| 1001 ký tự | ❌ Reject "Lý do tối đa 1000 ký tự" |

**5. BVA cho EC-01 (escalate sau N ngày làm việc, default 3):**

| Số ngày LV trong `CHO_PHE_DUYET` | Hành vi |
|----------------------------------|---------|
| 0 NLV (vừa chuyển) | — |
| 2 NLV | — |
| 3 NLV | ⚠️ Gần ngưỡng (có thể nhắc) |
| 4 NLV | ✅ Escalate: email CB PD + lãnh đạo cấp trên |

**6. State Transition (SM-HOIDAP cho FR-II-08):**

```
CHO_PHE_DUYET ──Phê duyệt──▶ DA_DUYET       ✅
CHO_PHE_DUYET ──Từ chối────▶ DANG_XU_LY     ✅ (yêu cầu lý do ≥ 10 ký tự)
DA_DUYET      ──Công khai──▶ CONG_KHAI       ✅ (API PLQG OK)
DA_DUYET      ──Công khai──▶ DA_DUYET        ❌ (API PLQG fail → ERR-PD-04, giữ state)
CONG_KHAI     ──Hủy CK─────▶ DA_DUYET        ✅ (API gỡ OK)
Mọi state khác ──any────────▶ reject ERR-PD-03 ❌
```

**7. EP cho cấp đơn vị:** TW / BN / ĐP — 3 class. BR-AUTH-05 chỉ cho phép cùng class, cross-class reject.

**8. API Cổng PLQG fail modes (EP):** Timeout (30s) / 4xx (400, 401, 403) / 5xx (500, 502, 503) / Network down. Tất cả → ERR-PD-04, giữ `DA_DUYET`.

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII08_TC_001 | M01 | High | CB PD cùng cấp ĐP thấy nút "Phê duyệt" trên SCR-II-02 | Login `cb_pd_hn_01` (CB PD Sở TP Hà Nội, cấp ĐP); tồn tại HĐ `HD-20260419-001` trạng thái `CHO_PHE_DUYET`, `don_vi_tao_id=SO_TP_HN` (cùng cấp ĐP, cùng Sở) | 1. Vào SCR-II-02 của `HD-20260419-001`<br>2. Quan sát action-bar | 1. Nút "Phê duyệt" (success), "Từ chối" (danger) hiển thị enabled<br>2. Badge trạng thái "Chờ phê duyệt" màu cam bên phải tiêu đề | Critical | user=`cb_pd_hn_01` (ĐP/HN), HĐ `HD-20260419-001` (ĐP/HN) |
| LDN_FRII08_TC_002 | M01 | High | CB PD cấp BN cố duyệt HĐ cấp ĐP → ERR-PD-01 | `cb_pd_bn_01` (CB PD Bộ Ngành cấp BN); HĐ `HD-20260419-002` `CHO_PHE_DUYET` `don_vi_tao_id=SO_TP_HCM` (ĐP) | 1. Truy cập URL SCR-II-02 của `HD-20260419-002`<br>2. Cố click "Phê duyệt" hoặc gọi trực tiếp `POST /api/hoi-dap/HD-20260419-002/phe-duyet` với token của `cb_pd_bn_01` | 1. UI: Nút Phê duyệt ẩn/disabled (vì khác cấp) HOẶC nếu hack DOM → API trả<br>2. HTTP 403 `{"code":"ERR-PD-01","message":"Bạn không có quyền phê duyệt bản ghi thuộc đơn vị khác cấp"}` | Critical | BN user, ĐP HĐ |
| LDN_FRII08_TC_003 | M01 | High | CB PD cấp TW cố duyệt HĐ cấp BN → ERR-PD-01 | `cb_pd_tw_01` (Cục BTTP — TW); HĐ `HD-20260419-003` `CHO_PHE_DUYET` cấp BN `don_vi_tao_id=BO_TP` | 1. Cố duyệt qua API | 1. HTTP 403 `{"code":"ERR-PD-01",...}` | Critical | TW user, BN HĐ |
| LDN_FRII08_TC_004 | M01 | High | CB PD cùng cấp ĐP nhưng khác tỉnh → 403 (BR-AUTH-08) | `cb_pd_hn_01` (ĐP/Hà Nội); HĐ cấp ĐP nhưng của Sở TP HCM `HD-20260419-004` | 1. Gõ URL SCR-II-02 của `HD-20260419-004`<br>2. Hoặc gọi API phê duyệt | 1. UI: Redirect về danh sách + toast lỗi "Bạn không có quyền truy cập bản ghi này"<br>2. API: HTTP 403 `{"code":"AUTH-08",...}`<br>3. Trong tab "Chờ phê duyệt" cũng không thấy `HD-20260419-004` | Critical | HN user, HCM HĐ |
| LDN_FRII08_TC_005 | M01 | High | CB NV không có role PD → nút Phê duyệt ẩn | `cb_nv_hn_01` (CB Nghiệp vụ, không phải CB PD); HĐ `HD-20260419-001` `CHO_PHE_DUYET` | 1. Vào SCR-II-02<br>2. Gọi API phê duyệt với token `cb_nv_hn_01` | 1. UI: Nút "Phê duyệt", "Từ chối", "Công khai", "Hủy công khai" KHÔNG hiển thị trên action-bar<br>2. API: HTTP 403 `{"code":"AUTH-01","message":"Không có quyền phê duyệt"}` | Critical | CB NV, no PD role |
| LDN_FRII08_TC_006 | M02 | Medium | Tab "Chờ phê duyệt" hiển thị đúng hồ sơ theo BR-AUTH-08 | `cb_pd_hn_01` (ĐP/HN); DB có 8 HĐ `CHO_PHE_DUYET` (5 của HN, 3 của HCM) | 1. Vào SCR-II-01<br>2. Click tab "Chờ phê duyệt"<br>3. Đếm số dòng | 1. Badge tab hiển thị "(5)"<br>2. Bảng liệt kê đúng 5 HĐ của HN<br>3. 3 HĐ của HCM không xuất hiện | High | user HN, 8 HĐ chờ PD (5 HN + 3 HCM) |
| LDN_FRII08_TC_007 | M02 | Medium | Tab "Chờ phê duyệt" badge đỏ khi có record chờ | DB có >=1 `CHO_PHE_DUYET` thuộc đơn vị user | 1. Vào SCR-II-01 | 1. Tab "Chờ phê duyệt" có badge đỏ với số đếm >= 1 | Medium | 5 HĐ CHO_PHE_DUYET |
| LDN_FRII08_TC_008 | M02 | Medium | Checkbox "Chọn tất cả" trên action-bar | Tab "Chờ phê duyệt" có 5 dòng | 1. Tick checkbox "Chọn tất cả"<br>2. Quan sát | 1. Cả 5 dòng đều được tick<br>2. Label "Đã chọn 5 bản ghi" hiển thị<br>3. Nút "Phê duyệt hàng loạt" enabled | High | 5 dòng |
| LDN_FRII08_TC_009 | M02 | Low | Tab "Chờ phê duyệt" ẩn nút "Xóa hàng loạt" | Tab "Chờ phê duyệt" đang mở, chọn 2 dòng | 1. Quan sát action-bar | 1. Nút "Xóa hàng loạt" KHÔNG hiển thị (chỉ có ở tab Tất cả/Mới/Đang xử lý)<br>2. Nút "Phê duyệt hàng loạt" hiển thị (primary) | Medium | tab Chờ PD |
| LDN_FRII08_TC_010 | M03 | Medium | Tab "Đã duyệt" hiển thị nút "Công khai hàng loạt" | DB có >= 1 HĐ `DA_DUYET` trong ĐV user; chọn 3 dòng ở tab "Đã duyệt" | 1. Click tab "Đã duyệt"<br>2. Tick 3 dòng<br>3. Quan sát action-bar | 1. Nút "Công khai hàng loạt" (primary) hiển thị<br>2. Nút "Phê duyệt hàng loạt" KHÔNG hiển thị (chỉ ở tab Chờ PD) | High | tab Đã duyệt |
| LDN_FRII08_TC_011 | M03 | Medium | Tab "Công khai" — mỗi dòng có icon "Hủy công khai" | DB có HĐ `CONG_KHAI` | 1. Click tab "Công khai"<br>2. Quan sát cột Hành động | 1. Dòng có icon "Hủy công khai" (warning)<br>2. Click mở C12 → quay vào SCR-II-02 xử lý đơn lẻ | Medium | tab Công khai |
| LDN_FRII08_TC_012 | M04 | High | Happy path: CB PD cùng cấp phê duyệt đơn từ SCR-II-02 | `cb_pd_hn_01`; HĐ `HD-HN-001` `CHO_PHE_DUYET` cùng ĐV | 1. Vào SCR-II-02 `HD-HN-001`<br>2. Click nút "Phê duyệt"<br>3. C12 mở "Bạn có chắc chắn muốn phê duyệt hồ sơ này không?" → click [Xác nhận] | 1. C12 đóng<br>2. Toast success "Phê duyệt thành công"<br>3. `trang_thai=DA_DUYET`, `nguoi_duyet=cb_pd_hn_01`, `ngay_duyet=NOW()`<br>4. Badge trạng thái đổi sang "Đã duyệt" (xanh lá đậm)<br>5. Nút "Phê duyệt"/"Từ chối" biến mất, nút "Công khai" xuất hiện | Critical | `HD-HN-001`, cb_pd_hn_01 |
| LDN_FRII08_TC_013 | M04 | High | C12 Cancel — không đổi state | Modal C12 đang mở cho HĐ `CHO_PHE_DUYET` | 1. Click [Hủy] trên C12 | 1. C12 đóng<br>2. SCR-II-02 giữ nguyên, badge vẫn "Chờ phê duyệt"<br>3. DB: `trang_thai=CHO_PHE_DUYET` không đổi<br>4. Không audit log | High | — |
| LDN_FRII08_TC_014 | M04 | High | Nút Phê duyệt ẩn khi state không phải `CHO_PHE_DUYET` | HĐ `DANG_XU_LY` | 1. Vào SCR-II-02<br>2. Quan sát action-bar | 1. Nút "Phê duyệt", "Từ chối" KHÔNG hiển thị<br>2. Hiển thị các nút khác phù hợp với `DANG_XU_LY` | High | DANG_XU_LY |
| LDN_FRII08_TC_015 | M04 | Medium | Stepper active đúng bước sau khi PD | Sau khi PD thành công (TC_012) | 1. Quan sát stepper SM-HOIDAP | 1. Stepper highlight bước "Đã duyệt" (bước 5/6)<br>2. Các bước trước đã check xanh<br>3. Bước "Công khai/Hoàn thành" chưa active | Medium | sau PD |
| LDN_FRII08_TC_016 | M05 | High | Modal Từ chối mở khi click "Từ chối" | CB PD cùng cấp; HĐ `CHO_PHE_DUYET` | 1. Click "Từ chối" trên SCR-II-02 | 1. Modal mở với:<br>- Tiêu đề "Từ chối phản hồi"<br>- Textarea "Lý do từ chối *" (bắt buộc)<br>- Counter "0/1000"<br>- 2 nút [Hủy] / [Xác nhận từ chối] | Critical | cb_pd_hn_01, HĐ chờ PD |
| LDN_FRII08_TC_017 | M05 | High | Lý do rỗng → ERR-PD-02 | Modal Từ chối mở, textarea rỗng | 1. Click [Xác nhận từ chối] | 1. Validation FE: highlight đỏ textarea + message "Vui lòng nhập lý do từ chối" (ERR-PD-02)<br>2. Focus về textarea<br>3. Không gọi API | Critical | ly_do="" |
| LDN_FRII08_TC_018 | M05 | High | BVA 9 ký tự → ERR-PD-02 | Modal mở | 1. Nhập "123456789" (9 ký tự)<br>2. Click Xác nhận | 1. FE validation: "Lý do tối thiểu 10 ký tự"<br>2. Nếu bypass FE gọi API trực tiếp → BE trả HTTP 422 `{"code":"ERR-PD-02","message":"Vui lòng nhập lý do từ chối"}` | Critical | ly_do="123456789" |
| LDN_FRII08_TC_019 | M05 | High | BVA 10 ký tự → hợp lệ (boundary) | Modal mở | 1. Nhập "1234567890" (10 ký tự)<br>2. Click Xác nhận | 1. Submit OK<br>2. `trang_thai=DANG_XU_LY`<br>3. Audit log chi_tiet lưu `ly_do_tu_choi="1234567890"` | High | ly_do="1234567890" |
| LDN_FRII08_TC_020 | M05 | High | BVA 1000 ký tự boundary | Paste 1000 ký tự `a` | 1. Submit | 1. Chấp nhận, counter "1000/1000"<br>2. DB lưu đủ 1000 ký tự<br>3. Email cho CB NV lưu đầy đủ 1000 ký tự | Medium | ly_do=`"a" × 1000` |
| LDN_FRII08_TC_021 | M05 | Medium | BVA 1001 ký tự → reject | Paste 1001 ký tự | 1. Submit | 1. FE chặn input tại 1000 (maxlength) HOẶC hiện error "Lý do tối đa 1000 ký tự"<br>2. BE reject nếu bypass | Low | ly_do=`"a" × 1001` |
| LDN_FRII08_TC_022 | M05 | High | Happy Từ chối → `DANG_XU_LY` + notif + audit | Modal mở, nhập lý do "Nội dung trả lời chưa đủ căn cứ pháp lý, vui lòng bổ sung Điều 17 Luật DN 2020." (97 ký tự) | 1. Click [Xác nhận từ chối] | 1. Modal đóng, toast "Đã từ chối phản hồi"<br>2. `trang_thai=DANG_XU_LY`<br>3. Badge đổi sang "Đang xử lý" màu vàng<br>4. In-app + email cho `nguoi_phan_cong` HĐ với subject `[PLDN] Phản hồi hỏi đáp {ma_hd} bị từ chối` kèm lý do<br>5. Audit log `hanh_dong=REJECT` với chi_tiet JSON diff | Critical | ly_do 97 chars |
| LDN_FRII08_TC_023 | M05 | Medium | Modal Từ chối — Cancel đóng modal không đổi state | Modal mở, đã nhập text | 1. Click [Hủy] hoặc ESC | 1. Modal đóng<br>2. Text bị xoá (không persist)<br>3. DB không đổi | Medium | — |
| LDN_FRII08_TC_024 | M06 | High | Happy: Công khai `DA_DUYET` → `CONG_KHAI` | HĐ `HD-X` `DA_DUYET`; API Cổng PLQG mock trả 200 OK | 1. Vào SCR-II-02<br>2. Click "Công khai"<br>3. C12 confirm | 1. BE gọi `POST {PLQG}/api/publish` với payload HĐ<br>2. API trả 200 OK<br>3. Chỉ **sau khi** API OK → `UPDATE HOI_DAP SET trang_thai='CONG_KHAI'` (EC-04 compliance)<br>4. Toast "Công khai thành công"<br>5. Badge đổi tím "Công khai"<br>6. Nút "Hủy công khai" hiện | Critical | API OK |
| LDN_FRII08_TC_025 | M06 | High | API PLQG timeout 30s → ERR-PD-04 | Mock API PLQG delay > 30s | 1. Click Công khai, C12 confirm<br>2. Đợi > 30s | 1. Loading indicator hiển thị<br>2. Sau 30s: Toast error `{"code":"ERR-PD-04","message":"Lỗi kết nối Cổng PLQG. Vui lòng thử công khai lại"}`<br>3. `trang_thai` GIỮ `DA_DUYET` (không commit)<br>4. Nút "Công khai" vẫn hiển thị để retry | Critical | API timeout 35s |
| LDN_FRII08_TC_026 | M06 | High | API PLQG trả 500 → ERR-PD-04 | Mock API PLQG trả HTTP 500 | 1. Công khai | 1. ERR-PD-04<br>2. `DA_DUYET` giữ nguyên<br>3. Nếu có log: ghi nhận `publish_attempt_failed` với HTTP 500 detail | Critical | API 500 |
| LDN_FRII08_TC_027 | M06 | High | Retry Công khai sau fail → OK | TC_026 vừa fail; sau đó mock API sang 200 OK | 1. Click "Công khai" lần 2<br>2. C12 confirm | 1. API gọi lại<br>2. Lần này OK → `CONG_KHAI`<br>3. Audit log ghi 2 entries: PUBLISH_FAILED (nếu có) + PUBLISH success | Critical | retry OK |
| LDN_FRII08_TC_028 | M06 | Medium | Nút "Công khai" ẩn khi state != `DA_DUYET` | HĐ `CHO_PHE_DUYET` | 1. Quan sát SCR-II-02 | 1. Nút "Công khai" KHÔNG hiển thị<br>2. Hack DOM enable → API trả `ERR-PD-03` hoặc 422 BR-FLOW-05 violation | High | CHO_PHE_DUYET state |
| LDN_FRII08_TC_029 | M07 | High | Happy: Hủy công khai `CONG_KHAI → DA_DUYET` | HĐ `HD-X` `CONG_KHAI`; mock API gỡ trả 200 | 1. Click "Hủy công khai"<br>2. C12 confirm | 1. BE gọi API gỡ (DELETE /publish/{ma_hd})<br>2. 200 OK → `trang_thai=DA_DUYET`<br>3. Badge đổi xanh lá đậm<br>4. Audit `UNPUBLISH` | Critical | API gỡ OK |
| LDN_FRII08_TC_030 | M07 | High | Cycle: Công khai → Hủy CK → Công khai lại | HĐ `DA_DUYET` | 1. Công khai (API OK)<br>2. Hủy CK (API OK)<br>3. Công khai lại (API OK) | 1. Cả 3 lần đều thành công<br>2. Audit log có 3 entries: PUBLISH, UNPUBLISH, PUBLISH theo thứ tự `thoi_gian ASC` | High | cycle |
| LDN_FRII08_TC_031 | M07 | Medium | Hủy CK: API PLQG gỡ fail → giữ `CONG_KHAI` | Mock API gỡ trả 500 | 1. Click Hủy CK, C12 confirm | 1. Toast error (có thể dùng ERR-PD-04)<br>2. `trang_thai` GIỮ `CONG_KHAI` (không đảo ngược — tương tự EC-04 nguyên tắc) | High | API gỡ fail |
| LDN_FRII08_TC_032 | M08 | High | Happy: Batch PD 15 bản ghi | Tab "Chờ PD", 15 HĐ cùng cấp đã tick | 1. Click "Phê duyệt hàng loạt"<br>2. C12 "Xác nhận phê duyệt 15 bản ghi?" → Xác nhận | 1. Loader hiển thị<br>2. Per-record xử lý tuần tự<br>3. Kết thúc: Toast "Phê duyệt thành công: 15/15 bản ghi"<br>4. Refresh list: 15 HĐ biến khỏi tab Chờ PD, sang tab "Đã duyệt"<br>5. Audit log: 15 entries `APPROVE`, mỗi entry riêng biệt | Critical | 15 records |
| LDN_FRII08_TC_033 | M08 | High | Batch PD boundary 100 bản ghi | Chọn 100 HĐ | 1. Click "Phê duyệt hàng loạt" | 1. Thành công, 100 APPROVE<br>2. Không trigger ERR-PD-05 (boundary max) | High | 100 records |
| LDN_FRII08_TC_034 | M08 | Low | Batch PD boundary 1 bản ghi | Chọn 1 HĐ | 1. Batch PD | 1. Thành công (dù là batch nhưng có 1) — hoặc FE auto-route sang single API | Low | 1 record |
| LDN_FRII08_TC_035 | M08 | High | Batch PD: có record khác cấp → per-record reject | Chọn 10 HĐ: 7 cùng cấp + 3 khác cấp (BR-AUTH-05 vi phạm) | 1. Click "Phê duyệt hàng loạt" | 1. Kết quả: 7 APPROVE, 3 reject với reason `ERR-PD-01`<br>2. Toast `WRN-PD-01`: "7 duyệt thành công, 3 lỗi"<br>3. Nút "Xem chi tiết" mở modal liệt kê 3 record lỗi kèm `ma_hoi_dap + ly_do_loi` | Critical | 10 records (7+3) |
| LDN_FRII08_TC_036 | M08 | Medium | Batch PD với 0 bản ghi → nút disabled | Tab Chờ PD, chưa tick dòng nào | 1. Quan sát action-bar | 1. Nút "Phê duyệt hàng loạt" disabled (hoặc ẩn)<br>2. Label "Đã chọn 0 bản ghi" ẩn | Medium | 0 selected |
| LDN_FRII08_TC_037 | M09 | High | Happy: Batch Công khai 10/10 | Tab "Đã duyệt", 10 HĐ `DA_DUYET` đã tick; mock API PLQG OK cho cả 10 | 1. Click "Công khai hàng loạt"<br>2. C12 confirm | 1. Per-record call API PLQG<br>2. 10/10 thành công → `CONG_KHAI`<br>3. Toast "Công khai thành công: 10/10"<br>4. Audit: 10 `PUBLISH` | Critical | 10 DA_DUYET |
| LDN_FRII08_TC_038 | M09 | High | Batch Công khai: 8 OK + 2 API fail → WRN-PD-01 | Mock: 2 record (index 3, 7) API trả 500 | 1. Batch CK 10 record | 1. 8 record → `CONG_KHAI`<br>2. 2 record (3, 7) GIỮ `DA_DUYET`<br>3. Toast `WRN-PD-01`: "8 công khai thành công, 2 lỗi"<br>4. Modal chi tiết: 2 record kèm `ma_hd + ly_do_loi=ERR-PD-04`<br>5. User có thể retry 2 record đó đơn lẻ | Critical | 10 records, 2 fail |
| LDN_FRII08_TC_039 | M09 | High | Batch Công khai boundary 100 OK | 100 HĐ `DA_DUYET`, API OK | 1. Batch CK 100 | 1. 100/100 `CONG_KHAI` (boundary max) | High | 100 records |
| LDN_FRII08_TC_040 | M10 | High | Batch PD 101 bản ghi → ERR-PD-05 | Tab Chờ PD có 150 dòng; chọn tất cả 101 (hoặc chọn 101 qua API) | 1. Nếu FE chặn ở 100: không chọn được dòng thứ 101<br>2. Nếu gọi API trực tiếp với array 101 phần tử | 1. HTTP 422 `{"code":"ERR-PD-05","message":"Tối đa 100 bản ghi/batch"}`<br>2. Không record nào được duyệt (batch reject toàn bộ trước khi xử lý) | Critical | 101 IDs |
| LDN_FRII08_TC_041 | M10 | Medium | Batch PD 100 boundary → hợp lệ | 100 IDs | 1. Gọi API batch | 1. Thành công (đã test ở TC_033) — khẳng định 100 là boundary max OK | Medium | 100 IDs |
| LDN_FRII08_TC_042 | M10 | High | Batch Công khai 101 → ERR-PD-05 | 101 HĐ `DA_DUYET` | 1. Gọi API batch công khai 101 | 1. HTTP 422 `ERR-PD-05`<br>2. Không record nào được công khai | Critical | 101 IDs |
| LDN_FRII08_TC_043 | M11 | High | Per-record: record lỗi KHÔNG rollback các record OK | Batch 5 record: index 2 cố tình state đã đổi sang `DA_DUYET` (race) | 1. Batch PD 5 record | 1. Record 0,1,3,4 → `DA_DUYET` thành công<br>2. Record 2 → `ERR-PD-03`<br>3. DB: 4 record đã commit, KHÔNG rollback (non-all-or-nothing)<br>4. `batch_result = [{id:0, thanh_cong:true}, {id:1, thanh_cong:true}, {id:2, thanh_cong:false, ly_do_loi:"ERR-PD-03"}, {id:3, thanh_cong:true}, {id:4, thanh_cong:true}]` | Critical | 5 records, index 2 bad |
| LDN_FRII08_TC_044 | M11 | High | Batch xử lý sequential — thứ tự audit log khớp thứ tự submit | Batch 3 record với IDs [A, B, C] | 1. Batch PD | 1. Audit log 3 rows với `thoi_gian` tăng dần theo thứ tự A → B → C<br>2. Không xảy ra đảo thứ tự | High | 3 records ordered |
| LDN_FRII08_TC_045 | M11 | Medium | batch_result structure đúng đặc tả | Batch 5 record mixed | 1. Kiểm tra response body | 1. Response JSON: `{"batch_result": [{"id":"HD-001","thanh_cong":true,"ly_do_loi":null},...], "summary": {"total":5,"thanh_cong":4,"loi":1}}`<br>2. Content-Type: application/json | High | response inspection |
| LDN_FRII08_TC_046 | M12 | Medium | WRN-PD-01 toast format đúng | Batch 8/10 (2 fail) | 1. Submit batch | 1. Toast hiển thị đúng text `{N} duyệt thành công, {M} lỗi` → "8 duyệt thành công, 2 lỗi"<br>2. Level: WARNING (icon vàng/cam, không đỏ như ERROR) | Medium | N=8, M=2 |
| LDN_FRII08_TC_047 | M12 | Medium | Modal chi tiết lỗi batch hiển thị đủ thông tin | Sau TC_046 | 1. Click "Xem chi tiết" trên toast | 1. Modal mở với bảng: `ma_hoi_dap | Trạng thái | Lý do lỗi`<br>2. 2 dòng: mỗi dòng có `ly_do_loi` rõ ràng (ví dụ "Trạng thái không hợp lệ (ERR-PD-03)")<br>3. Nút [Đóng] và [Thử lại các record lỗi] (optional) | Medium | — |
| LDN_FRII08_TC_048 | M13 | High | EC-04: API PLQG fail → KHÔNG set CONG_KHAI | Mock API PLQG trả 500 | 1. Click Công khai, C12 confirm<br>2. Kiểm tra DB ngay sau response | 1. `SELECT trang_thai FROM HOI_DAP WHERE id=X` → vẫn là `DA_DUYET`<br>2. Đây là điểm kiểm soát critical: KHÔNG được set `CONG_KHAI` trước khi API OK | Critical | API 500 |
| LDN_FRII08_TC_049 | M13 | High | Network down → ERR-PD-04 | Tắt network (devtools offline) giữa lúc API call | 1. Click Công khai | 1. Toast ERR-PD-04 timeout<br>2. `DA_DUYET` giữ nguyên | High | offline |
| LDN_FRII08_TC_050 | M13 | High | API PLQG trả 401 (auth expired) → ERR-PD-04 | Mock API trả 401 | 1. Công khai | 1. ERR-PD-04 (không phân biệt với 500 ở UI, chỉ log BE ghi chi tiết)<br>2. Giữ `DA_DUYET` | High | API 401 |
| LDN_FRII08_TC_051 | M13 | Medium | Batch CK: 10 record, API trả mixed 200/500/timeout | 4 OK, 3 500, 3 timeout | 1. Batch CK | 1. `batch_result`: 4 thanh_cong, 6 loi (trong đó ly_do_loi phân biệt được API 500 vs timeout)<br>2. 6 record giữ `DA_DUYET`<br>3. WRN-PD-01: "4 công khai thành công, 6 lỗi" | High | mixed |
| LDN_FRII08_TC_052 | M14 | Medium | Hồ sơ `CHO_PHE_DUYET` quá 3 NLV chưa escalate | Today=2026-04-19 (Chủ nhật); HĐ chuyển `CHO_PHE_DUYET` từ 2026-04-17 (Thứ sáu) — tức 1 NLV đã trôi qua | 1. Check job scheduler chạy | 1. HĐ chưa bị escalate<br>2. Email/in-app nhắc nhở chưa gửi | Medium | 1 NLV |
| LDN_FRII08_TC_053 | M14 | High | Hồ sơ `CHO_PHE_DUYET` vượt 3 NLV → escalate | HĐ chuyển `CHO_PHE_DUYET` từ 2026-04-14; Today=2026-04-20 (Thứ hai) — tương đương 4 NLV làm việc | 1. Chờ job scheduler chạy (cron daily) hoặc kích hoạt thủ công | 1. Gửi email cho `cb_pd_hn_01` (CB PD đang "giữ") + email cho lãnh đạo cấp trên (ví dụ Trưởng phòng PCTC Sở TP HN)<br>2. In-app notification cho 2 người<br>3. HĐ hiển thị badge "QUA_HAN" màu đỏ trên SCR-II-01 | High | 4 NLV overdue |
| LDN_FRII08_TC_054 | M15 | Critical | ERR-PD-03: Phê duyệt HĐ `DANG_XU_LY` (race) | Modal PD mở từ state `CHO_PHE_DUYET`; CB NV khác đồng thời sửa HĐ về `DANG_XU_LY` | 1. CB PD click Phê duyệt (data từ state cũ) | 1. BE check state hiện tại ≠ `CHO_PHE_DUYET`<br>2. Trả HTTP 422 `{"code":"ERR-PD-03","message":"Hỏi đáp không ở trạng thái chờ phê duyệt"}`<br>3. Toast hiển thị error<br>4. FE tự động refresh state HĐ | Critical | race |
| LDN_FRII08_TC_055 | M15 | High | ERR-PD-03: Phê duyệt HĐ `HOAN_THANH` (đã đóng) | HĐ `HOAN_THANH`; gọi trực tiếp API PD | 1. API call | 1. HTTP 422 `ERR-PD-03`<br>2. Nút PD không hiển thị trên UI (defensive) | High | HOAN_THANH |
| LDN_FRII08_TC_056 | M15 | High | ERR-PD-03: Từ chối HĐ `DA_DUYET` | HĐ `DA_DUYET`; API call `/reject` | 1. API call | 1. HTTP 422 `ERR-PD-03` | High | DA_DUYET rejected call |
| LDN_FRII08_TC_057 | M15 | Medium | ERR-PD-03: Phê duyệt HĐ `MOI` | HĐ `MOI`; API call | 1. API call | 1. HTTP 422 `ERR-PD-03` | Medium | MOI |
| LDN_FRII08_TC_058 | M16 | Critical | In-app notification khi PD thành công | TC_012 vừa hoàn thành | 1. Login tài khoản của `nguoi_phan_cong` (CB NV đã soạn phản hồi) trong tab khác<br>2. F5 hoặc xem badge chuông | 1. Badge chuông +1<br>2. Vào `/notifications` thấy "Phản hồi `HD-HN-001` đã được {cb_pd_hn_01} phê duyệt. Sẵn sàng công khai." (chưa đọc, in đậm)<br>3. Click → điều hướng SCR-II-02 | Critical | CB NV inbox |
| LDN_FRII08_TC_059 | M16 | Critical | Email + in-app khi Từ chối kèm lý do | TC_022 vừa hoàn thành | 1. Check mailbox của `nguoi_phan_cong`<br>2. Check in-app notification | 1. Email trong ≤ 5 phút với subject `[PLDN] Phản hồi hỏi đáp HD-HN-001 bị từ chối`<br>2. Body chứa: tên người từ chối, **lý do từ chối (highlight đỏ)** 97 ký tự nguyên văn, link deep-link về SCR-II-02 để soạn lại<br>3. In-app notification với cùng nội dung (rút gọn) | Critical | NFR-NOTIF-01 |
| LDN_FRII08_TC_060 | M16 | High | NFR-NOTIF-01: Email ≤ 5 phút | Ghi log `T0 = thời điểm API PD/Từ chối commit` | 1. Query log SMTP `sent_at` của email phát ra | 1. `sent_at - T0 <= 300s` (5 phút)<br>2. Nếu > 5 phút: alert QTHT qua kênh riêng | High | SMTP timing |
| LDN_FRII08_TC_061 | M16 | Medium | SMTP fail → alert QTHT, DB vẫn commit | Tắt SMTP / mock queue delay > 10 phút | 1. Từ chối HĐ | 1. `trang_thai=DANG_XU_LY` vẫn commit thành công<br>2. In-app notification CB NV vẫn nhận được<br>3. Email không đến<br>4. Alert QTHT in-app (role QTHT có message "SMTP queue delay > 5 min") | Medium | SMTP down |
| LDN_FRII08_TC_062 | M17 | Critical | Audit log `APPROVE` | TC_012 vừa xong | 1. Query `SELECT * FROM AUDIT_LOG WHERE entity_type='HOI_DAP' AND entity_id='HD-HN-001' ORDER BY thoi_gian DESC LIMIT 1` | 1. Row: `hanh_dong='APPROVE'`, `nguoi_thuc_hien_id=cb_pd_hn_01.id`<br>2. `du_lieu_cu` JSON: `{"trang_thai":"CHO_PHE_DUYET","nguoi_duyet":null,"ngay_duyet":null}`<br>3. `du_lieu_moi` JSON: `{"trang_thai":"DA_DUYET","nguoi_duyet":"cb_pd_hn_01","ngay_duyet":"2026-04-19 10:30:00"}`<br>4. `thoi_gian` = NOW, `ip_address` + `user_agent` + `session_id` có giá trị | Critical | audit APPROVE |
| LDN_FRII08_TC_063 | M17 | Critical | Audit log `REJECT` với lý do | TC_022 vừa xong | 1. Query AUDIT_LOG | 1. `hanh_dong='REJECT'`<br>2. `du_lieu_moi` JSON có `ly_do_tu_choi` = 97 ký tự nguyên văn<br>3. `du_lieu_moi.trang_thai='DANG_XU_LY'` | Critical | audit REJECT |
| LDN_FRII08_TC_064 | M17 | Critical | Audit log `PUBLISH` | TC_024 vừa xong | 1. Query | 1. `hanh_dong='PUBLISH'`, diff `DA_DUYET→CONG_KHAI` | Critical | audit PUBLISH |
| LDN_FRII08_TC_065 | M17 | Critical | Audit log `UNPUBLISH` + Immutable | TC_029 vừa xong | 1. Query<br>2. Thử `UPDATE AUDIT_LOG SET du_lieu_moi='...' WHERE id=...`<br>3. Thử `DELETE FROM AUDIT_LOG WHERE id=...` | 1. `hanh_dong='UNPUBLISH'`, diff `CONG_KHAI→DA_DUYET`<br>2. UPDATE/DELETE fail (DB trigger raise exception / thiếu quyền kể cả QTHT)<br>3. Row audit không đổi — retention 5 năm | Critical | audit UNPUBLISH + immutable |
| LDN_FRII08_TC_066 | M18 | Low | Badge trạng thái đúng màu toàn vòng đời FR-II-08 | Tạo HĐ, chạy qua CHO_PHE_DUYET → DA_DUYET → CONG_KHAI | 1. Quan sát badge tại mỗi state | 1. `CHO_PHE_DUYET` → cam<br>2. `DA_DUYET` → xanh lá đậm<br>3. `CONG_KHAI` → tím<br>4. `DANG_XU_LY` (sau reject) → vàng | Low | badge colors |
| LDN_FRII08_TC_067 | M19 | High | Optimistic lock: 2 CB PD cùng cấp submit đồng thời | `cb_pd_hn_01` và `cb_pd_hn_02` cùng mở SCR-II-02 của `HD-HN-001` `CHO_PHE_DUYET`; cb_pd_hn_01 submit T0; cb_pd_hn_02 submit T0+1s | 1. cb_pd_hn_01: Click Phê duyệt + C12 confirm<br>2. cb_pd_hn_02: Click Phê duyệt + C12 confirm (sau 1s) | 1. cb_pd_hn_01: thành công, `DA_DUYET`, `updated_at` mới, `nguoi_duyet=cb_pd_hn_01`<br>2. cb_pd_hn_02: HTTP 409 `{"code":"CONFLICT","message":"Bản ghi đã được người khác cập nhật"}` — hoặc HTTP 422 `ERR-PD-03` vì state đã đổi<br>3. Toast lỗi cho cb_pd_hn_02<br>4. Audit log chỉ có 1 entry APPROVE | High | concurrent 2 CB PD |
| LDN_FRII08_TC_068 | M19 | Medium | Double-click Submit PD → idempotent | User spam click nút "Phê duyệt" + [Xác nhận] C12 3 lần trong <200ms | 1. Spam click | 1. FE disable nút sau click đầu (loading state)<br>2. BE idempotent key (hoặc first-commit-wins) — chỉ 1 API request thực sự xử lý<br>3. Audit log chỉ 1 row APPROVE<br>4. Email chỉ gửi 1 lần<br>5. KHÔNG có 2 row audit hoặc 2 email | Medium | spam click |

---

## Tổng kết & Traceability ngược

| TC range | Module bao phủ | Risk | Số TC |
|----------|----------------|------|-------|
| TC_001 – TC_005 | M01 Truy cập & Phân quyền (BR-AUTH-05 + BR-AUTH-08) | High | 5 |
| TC_006 – TC_009 | M02 Tab "Chờ phê duyệt" | Medium | 4 |
| TC_010 – TC_011 | M03 Tab "Đã duyệt" + "Công khai" | Medium | 2 |
| TC_012 – TC_015 | M04 Nút Phê duyệt đơn (SCR-II-02) | High | 4 |
| TC_016 – TC_023 | M05 Modal Từ chối | High | 8 |
| TC_024 – TC_028 | M06 Nút Công khai đơn | High | 5 |
| TC_029 – TC_031 | M07 Nút Hủy công khai | High | 3 |
| TC_032 – TC_036 | M08 Phê duyệt hàng loạt | High | 5 |
| TC_037 – TC_039 | M09 Công khai hàng loạt | High | 3 |
| TC_040 – TC_042 | M10 ERR-PD-05 Batch vượt 100 | High | 3 |
| TC_043 – TC_045 | M11 Per-record & batch_result | High | 3 |
| TC_046 – TC_047 | M12 WRN-PD-01 Batch partial fail | Medium | 2 |
| TC_048 – TC_051 | M13 EC-04 API Cổng PLQG fail | High | 4 |
| TC_052 – TC_053 | M14 EC-01 Escalate quá 3 NLV | Medium | 2 |
| TC_054 – TC_057 | M15 ERR-PD-03 Trạng thái không hợp lệ | High | 4 |
| TC_058 – TC_061 | M16 Notification (in-app + email) | High | 4 |
| TC_062 – TC_065 | M17 Audit Log (APPROVE/REJECT/PUBLISH/UNPUBLISH) + Immutable | High | 4 |
| TC_066 | M18 Badge trạng thái + Stepper | Low | 1 |
| TC_067 – TC_068 | M19 Concurrent / Race | Medium | 2 |
| **Tổng** | **19 Modules** | — | **68** |

**Ambiguities đã giải quyết (áp dụng assumption):** Q1–Q16 (xem Bước 2). Khi CĐT chốt giá trị thực tế khác (ví dụ `ly_do_tu_choi` max ≠ 1000, timeout API PLQG ≠ 30s, escalate ≠ 3 NLV, nội dung template email), cập nhật test data ở các TC liên quan mà không cần thay đổi cấu trúc.

**Nguồn trích dẫn:** SRS `FR-II-08 (UC17)`, UX-Spec `MH-02.1 / SCR-II-01` (tabs Chờ PD/Đã duyệt/Công khai + action-bar batch), `MH-02.2 / SCR-II-02` (action-bar #14-#17), `SM-HOIDAP`, `BR-AUTH-01`, `BR-AUTH-05` (cùng cấp), `BR-AUTH-08` (phạm vi đơn vị), `BR-FLOW-02` (batch approve), `BR-FLOW-04` (reject yêu cầu lý do), `BR-FLOW-05` (công khai qua API Cổng PLQG), `BR-DATA-05` (audit immutable), `BR-EC-19` (max 100/batch), `NFR-NOTIF-01` (email ≤ 5 phút), `INT-04` (Cổng PLQG outbound), `INT-06` (SMTP), Error codes `ERR-PD-01..05` + `WRN-PD-01`, Edge cases `EC-01..04` — đã query từ NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` ngày 2026-04-19.
