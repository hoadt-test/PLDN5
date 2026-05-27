# TEST CASES — FR-IV-08: Công khai mạng lưới TVV (UC46)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp (LuatDN5) |
| **Chức năng** | FR-IV-08 — Công khai mạng lưới TVV (UC46) |
| **Màn hình liên quan** | SCR-IV-01 (Danh sách TVV — batch action "Công khai", gộp MH-04.8) · SCR-IV-03 (Hồ sơ chi tiết — action button "Công khai lên Cổng PLQG", gộp MH-04.8) |
| **URL prototype** | `input/prototype/tu-van-vien/danh-sach.html` · `input/prototype/tu-van-vien/chi-tiet.html` |
| **Actor** | CB NV (có quyền "Công khai MLTV"). Không áp dụng cho: DN, NHT, CB PD (read-only với nút công khai). |
| **Priority / Stability** | Essential / High |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-20 |
| **Tổng số TC** | 48 |
| **Nguồn yêu cầu** | SRS v3 `srs-fr-04-chuyen-gia-tvv/fr-iv-08-cong-khai-mang-luoi-tvv.md` + `3-mn-hnh-chc-nng.md` (SCR-IV-01, SCR-IV-03) + `5-state-machine-lin-quan.md` (SM-TVV) + `6-business-rules-lin-quan.md` (BR-DATA-05, BR-AUTH-01, BR-AUTH-08) + prototype `tu-van-vien/danh-sach.html` & `chi-tiet.html` |

> ℹ️ **Nguồn SRS:** NotebookLM auth hết hạn tại thời điểm chạy RBT → fallback sang bản SRS local `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/*.md` (source of truth tương đương). Assumption ghi rõ tại Bước 2.
>
> ⚠️ **Scope FR-IV-08 (gated I/O với Cổng PLQG):** Bộ TC dưới đây tập trung vào **hành động Công khai / Hủy công khai TVV lên Cổng Pháp luật quốc gia (Cổng PLQG)** ở cả 2 điểm entry (single SCR-IV-03 + batch SCR-IV-01), state gate `DANG_HOAT_DONG`, outbound API contract, retry policy, audit trail và authorization. Các luồng CRUD TVV / Thẩm định / Phê duyệt / Đánh giá → đã cover tại FR-IV-01/06/07/09.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống công bố mạng lưới Tư vấn viên pháp luật lên Cổng PLQG (outbound integration + gated state transition).
- **Bối cảnh:**
  - FR-IV-08 là điểm **cuối** của chu trình phê duyệt TVV (UC39→UC44→UC45→**UC46**). Sau khi TVV được CB PD duyệt (`DANG_HOAT_DONG`), CB NV cấp có quyền "Công khai MLTV" đẩy/gỡ TVV ra công chúng qua API outbound trực tiếp đến Cổng PLQG.
  - 2 điểm truy cập: **SCR-IV-03** (single action trong header của hồ sơ chi tiết) và **SCR-IV-01** (batch action trên tab "Đang hoạt động").
  - Data phân quyền theo đơn vị (`BR-AUTH-08`) — CB NV ĐP chỉ công khai được TVV thuộc đơn vị mình. CB NV TW công khai được toàn quốc.
  - Mọi thao tác (Công khai / Hủy công khai / API retry / API fail) đều phải ghi `AUDIT_LOG` bất biến (`BR-DATA-05`).
- **Mục tiêu MVP:**
  1. Chỉ TVV `DANG_HOAT_DONG` mới được công khai; mọi trạng thái khác trả về `ERR-CK-01`.
  2. Công khai thành công → `da_cong_khai=1`, gọi API Cổng PLQG với payload TVV, nhận 2xx → commit. Gỡ công khai → `da_cong_khai=0`, gọi API gỡ.
  3. Batch action hàng loạt: per-record call (không atomic), báo cáo kết quả tổng hợp (X thành công / Y thất bại / Z skip vì sai state).
  4. Retry policy khi API Cổng PLQG fail: tối đa 3 lần (exponential/backoff tùy hệ thống), cảnh báo `WRN-CK-01`, không rollback `da_cong_khai` khi vẫn đang retry → đưa vào **queue reconciliation** sau cùng.
  5. Audit bất biến cho mọi hành động Công khai / Hủy công khai + mỗi lần retry.
  6. Phân quyền: chỉ CB NV có quyền "Công khai MLTV"; các role khác không thấy nút / API từ chối (403).
  7. Khi TVV chuyển `VO_HIEU_HOA` hoặc `TAM_DUNG`: auto-gỡ khỏi Cổng PLQG (post-condition FR-IV-12) — FR-IV-08 chịu trách nhiệm thực hiện gọi API gỡ.
- **Scope test:**
  - Hiển thị & ẩn/hiện nút Công khai theo state + quyền (UI gate).
  - Single Công khai / Hủy công khai (SCR-IV-03).
  - Batch Công khai / Hủy công khai (SCR-IV-01 tab "Đang hoạt động").
  - State gate `DANG_HOAT_DONG` (ERR-CK-01) + guard khác (TVV `is_deleted=1`).
  - API outbound contract (payload, endpoint, header auth).
  - Retry policy khi API fail (WRN-CK-01) — network timeout / 5xx / 4xx / DNS fail.
  - Auto-gỡ khi chuyển trạng thái (tích hợp FR-IV-12).
  - Authorization (CB NV có quyền vs khác).
  - Audit log CUD / retry / API response.
  - Tái đẩy (idempotency) — công khai TVV đã công khai.
  - Concurrent (2 user cùng nhấn Công khai 1 TVV).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV mở SCR-IV-03 của TVV `DANG_HOAT_DONG`, `da_cong_khai=0` → nút "Công khai lên Cổng PLQG" hiển thị → click → confirm → gọi API → 2xx → `da_cong_khai=1`, nút đổi thành "Hủy công khai", toast "Đã công khai" |
| **Happy Path 2** | CB NV mở SCR-IV-03 của TVV đã công khai → nút đổi thành "Hủy công khai" → click → confirm → gọi API gỡ → 2xx → `da_cong_khai=0` |
| **Happy Path 3** | CB NV vào SCR-IV-01 tab "Đang hoạt động" → tick nhiều TVV `DANG_HOAT_DONG` chưa công khai → nút batch "Công khai hàng loạt" hiện → click → confirm → per-record API → báo cáo tổng hợp |
| **Happy Path 4** | CB NV vào SCR-IV-01 tab "Đang hoạt động" → tick nhiều TVV đã công khai → nút "Hủy công khai hàng loạt" → per-record API gỡ |
| **Happy Path 5** | CB NV nhấn Công khai → API lần 1 timeout → retry lần 2 OK → `da_cong_khai=1`, log ghi 2 attempts |
| **Alternate Path 1** | Idempotency: Công khai TVV đã `da_cong_khai=1` → hệ thống skip gọi API, hiển thị thông báo "TVV đã được công khai trước đó" (không lỗi) |
| **Alternate Path 2** | Batch mix state: tick 5 TVV gồm 3 `DANG_HOAT_DONG` + 2 `TAM_DUNG` → chỉ công khai 3, 2 skip, báo cáo rõ |
| **Alternate Path 3** | TVV đang `DANG_HOAT_DONG` được admin chuyển `VO_HIEU_HOA` → FR-IV-12 trigger FR-IV-08 tự động gỡ khỏi Cổng PLQG → `da_cong_khai=0`, audit `AUTO_UNPUBLISH_ON_DEACTIVATE` |
| **Alternate Path 4** | TVV đang `DANG_HOAT_DONG` chuyển `TAM_DUNG` → auto-gỡ khỏi Cổng (giả định, xem Q6) |
| **Alternate Path 5** | CB NV TW công khai TVV thuộc đơn vị ĐP → cho phép (TW có quyền toàn quốc) |
| **Alternate Path 6** | Batch trên 100 TVV → xử lý async, show progress modal + đóng modal không hủy tiến trình |
| **Exception Path 1** | Công khai TVV trạng thái `MOI_DANG_KY` / `CHO_THAM_DINH` / `CHO_PHE_DUYET` / `TU_CHOI` / `TAM_DUNG` / `VO_HIEU_HOA` → ERR-CK-01 "Chỉ TVV đang hoạt động mới được công khai" |
| **Exception Path 2** | API Cổng PLQG 500 / timeout / DNS fail 3 lần → WRN-CK-01 "Cập nhật Cổng thất bại, sẽ thử lại" + đưa vào queue retry sau |
| **Exception Path 3** | API Cổng PLQG 401 (token hết hạn) → cảnh báo admin + không retry blind, yêu cầu refresh token |
| **Exception Path 4** | API Cổng PLQG 4xx (payload sai) → log full payload + stop retry + cảnh báo `PAYLOAD_INVALID` |
| **Exception Path 5** | CB NV ĐP A cố công khai TVV ĐP B (URL/API trực tiếp) → 403 Forbidden (BR-AUTH-08) |
| **Exception Path 6** | User không có quyền "Công khai MLTV" (vd CB PD, NHT, DN) → nút ẩn trên UI; nếu cố gọi API → 403 |
| **Exception Path 7** | Concurrent: 2 CB NV cùng nhấn Công khai 1 TVV → optimistic lock, user đến sau nhận 409 + reload state |
| **Exception Path 8** | Batch khi 1 TVV đã bị xóa mềm (`is_deleted=1`) trong lúc user chọn → skip, đánh dấu trong báo cáo |
| **Exception Path 9** | Mất kết nối giữa batch (client offline) → rollback UI state hiển thị TVV nào đã xử lý xong |
| **Exception Path 10** | TVV chưa có đủ dữ liệu công khai (vd thiếu `anh_chan_dung`, thiếu lĩnh vực) → cảnh báo trước khi gọi API (giả định Q3) |

### Câu hỏi Q&A và Assumption (SRS chưa quy định rõ — tự giả định để chạy 1 mạch)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|-------------------|
| **Q1** | Batch cập nhật có atomic không? (all-or-nothing hay per-record) | **Per-record** — mỗi TVV gọi API độc lập, thành công/fail tách biệt, báo cáo tổng hợp cuối. SRS nói "hỗ trợ thao tác hàng loạt" không bắt atomic. |
| **Q2** | Retry 3 lần có backoff không? delay bao lâu? | **Exponential backoff:** 1s → 5s → 15s. Sau 3 fail → đưa vào `PUBLISH_QUEUE` reconcile nightly. |
| **Q3** | Trước khi công khai, hệ thống có validate completeness của hồ sơ TVV không? (ảnh, lĩnh vực, tổ chức) | **Có**: `anh_chan_dung` + ≥1 `linh_vuc` + `to_chuc_chinh_id` là bắt buộc. Thiếu → cảnh báo `ERR-CK-02` (tự đặt). |
| **Q4** | Hủy công khai có yêu cầu lý do không? | **Không** — theo SRS chỉ yêu cầu `hanh_dong=HUY_CONG_KHAI`, không có field `ly_do`. Assume không cần. |
| **Q5** | Payload gửi Cổng PLQG có những field gì? | **Assumption:** `ma_tvv`, `ho_ten`, `anh_chan_dung_url`, `linh_vuc[]`, `dia_ban[]`, `to_chuc_chinh`, `diem_danh_gia_tb`, `ngay_cong_nhan`. Không gửi CMND, email, SĐT (PII). |
| **Q6** | Khi TVV chuyển `TAM_DUNG`, có auto-gỡ không? | **Có** — assumption để giữ nhất quán: Cổng PLQG chỉ hiển thị TVV đang hoạt động. `VO_HIEU_HOA` chắc chắn gỡ (per SRS FR-IV-12). |
| **Q7** | Có giới hạn số TVV trong batch không? | **Có** — max **50 TVV / batch**. > 50 → cảnh báo + chia batch. |
| **Q8** | Idempotency: nếu CB NV nhấn công khai 1 TVV đã `da_cong_khai=1`, hệ thống xử lý thế nào? | **Skip + thông báo** — không gọi lại API; hiển thị "TVV đã được công khai". |
| **Q9** | API auth với Cổng PLQG dùng cơ chế gì? | **JWT service-to-service** (stored secret, rotate 30 ngày). Lỗi 401 → admin nhận cảnh báo. |
| **Q10** | Có giữ lịch sử mọi lần công khai/gỡ không? | **Có** — bảng `LICH_SU_CONG_KHAI_TVV` + ghi `AUDIT_LOG` (`PUBLISH_TVV` / `UNPUBLISH_TVV` / `AUTO_UNPUBLISH_ON_DEACTIVATE` / `RETRY_PUBLISH`). |

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ MODULE)

| Module | Tên | Mô tả | Dependencies |
|--------|-----|-------|-------------|
| **M1** | Authorization & UI Visibility | Kiểm soát hiển thị nút "Công khai" theo role + trạng thái + quyền. 403 khi cố gọi API trái phép. | BR-AUTH-01, BR-AUTH-08, SM-TVV |
| **M2** | Single Công khai (SCR-IV-03) | Luồng CB NV nhấn "Công khai lên Cổng PLQG" trong header SCR-IV-03 | M1, M5, M6 |
| **M3** | Single Hủy công khai (SCR-IV-03) | Luồng CB NV nhấn "Hủy công khai" trong header SCR-IV-03 | M1, M5, M6 |
| **M4** | Batch Công khai / Hủy (SCR-IV-01) | Chọn nhiều TVV ở tab "Đang hoạt động" → batch action | M1, M5, M6, M2, M3 |
| **M5** | State Gate & Pre-check | Validation: `trang_thai = DANG_HOAT_DONG`, completeness hồ sơ, `is_deleted=0` | SM-TVV |
| **M6** | API Outbound + Retry | Contract gọi API Cổng PLQG, retry 3 lần với backoff, queue reconciliation | M5 |
| **M7** | Auto-unpublish Trigger | Khi FR-IV-12 cập nhật `VO_HIEU_HOA` / `TAM_DUNG` → trigger M6 gỡ công khai | SM-TVV, FR-IV-12 |
| **M8** | Audit Log | Ghi log bất biến mọi hành động publish / unpublish / retry | BR-DATA-05 |
| **M9** | UX Feedback & Concurrency | Toast, confirm, progress bar batch, optimistic lock, idempotency | — |

### Module Dependency Graph

```
M1 → M2 → M5 → M6 → M8
     M3 → M5 → M6 → M8
     M4 ─ (per-record) → M2/M3
M7 → M6 → M8 (auto trigger)
M9 ⟷ toàn bộ
```

---

## BƯỚC 4 — TRACEABILITY & HIGH-LEVEL SCENARIOS

### Traceability Matrix (Module → Requirement)

| Module | REQ ID (SRS) | Mô tả yêu cầu | Priority |
|--------|-------------|---------------|----------|
| M1 | FR-IV-08 — Tác nhân / BR-AUTH-08 | CB NV có quyền "Công khai MLTV", phân quyền dữ liệu theo đơn vị | Critical |
| M2 | FR-IV-08 — Processing B1+B2 + SCR-IV-03 #8 | Công khai đơn lẻ từ SCR-IV-03 | Critical |
| M3 | FR-IV-08 — Processing B3 + SCR-IV-03 #8 | Hủy công khai đơn lẻ | High |
| M4 | FR-IV-08 — Processing B4 + SCR-IV-01 §Quy tắc "Batch công khai" | Thao tác hàng loạt trên SCR-IV-01 | High |
| M5 | FR-IV-08 — Processing B1 + ERR-CK-01 + SM-TVV | State gate `DANG_HOAT_DONG`, soft-delete guard | Critical |
| M6 | FR-IV-08 — Processing B2/B3 + AC3 + WRN-CK-01 | API outbound Cổng PLQG + retry 3 lần | Critical |
| M7 | FR-IV-12 — SM-TVV transitions (DANG_HOAT_DONG→TAM_DUNG/VO_HIEU_HOA) + Action column "Gỡ khỏi Cổng" | Auto-unpublish khi đổi trạng thái | High |
| M8 | FR-IV-08 — Processing B5 + BR-DATA-05 | Audit log bất biến | High |
| M9 | SCR-IV-01/03 UX + Q&A Q7/Q8 | Toast, progress, concurrency, idempotency | Medium |

### Gap Analysis (lỗ hổng đã phát hiện và bổ sung scenarios)

- ⚠️ SRS **không** định nghĩa rõ payload API outbound → Scenarios M6 cần contract test (assumption Q5).
- ⚠️ SRS **không** nhắc idempotency → bổ sung AP1 & TC-M9-04.
- ⚠️ SRS **không** nhắc mix-state trong batch → bổ sung AP2 & TC-M4-03.
- ⚠️ SRS **không** yêu cầu lý do hủy công khai → TC-M3 không test ly_do (Q4).
- ⚠️ SRS FR-IV-12 nói "Gỡ khỏi Cổng khi vô hiệu hoá" nhưng không nói `TAM_DUNG` → Q6 giả định có gỡ → cần confirm với PO, sprint sau.

### High-Level Test Scenarios

| Scenario ID | Module | Tên scenario | Priority |
|------------|--------|-------------|----------|
| S-01 | M1 | Authorization: CB NV có quyền thấy nút; role khác không thấy | Critical |
| S-02 | M1 | Authorization: CB NV ĐP A không công khai được TVV ĐP B | Critical |
| S-03 | M2 | Happy: Công khai 1 TVV `DANG_HOAT_DONG` thành công | Critical |
| S-04 | M2 | Công khai thành công với TVV có đủ dữ liệu minimum | High |
| S-05 | M3 | Happy: Hủy công khai 1 TVV | High |
| S-06 | M4 | Happy: Batch công khai nhiều TVV cùng `DANG_HOAT_DONG` | Critical |
| S-07 | M4 | Batch mix state → chỉ xử lý hợp lệ, skip + báo cáo | High |
| S-08 | M4 | Batch hủy công khai | Medium |
| S-09 | M4 | Batch > 50 bị chặn | Medium |
| S-10 | M5 | ERR-CK-01 cho 6 trạng thái ngoài `DANG_HOAT_DONG` | Critical |
| S-11 | M5 | Block công khai khi TVV thiếu dữ liệu công khai (ảnh, lĩnh vực, tổ chức) | High |
| S-12 | M5 | Block công khai TVV `is_deleted=1` | High |
| S-13 | M6 | API 2xx → commit | Critical |
| S-14 | M6 | API 500 → retry 3 lần → WRN-CK-01 + queue | Critical |
| S-15 | M6 | API 401 token hết hạn → stop retry + cảnh báo admin | High |
| S-16 | M6 | API 4xx payload sai → stop retry + log | High |
| S-17 | M6 | API timeout từng attempt → retry theo backoff | High |
| S-18 | M6 | Contract payload đúng schema (Q5) | High |
| S-19 | M7 | FR-IV-12 chuyển `VO_HIEU_HOA` → auto gỡ | High |
| S-20 | M7 | FR-IV-12 chuyển `TAM_DUNG` → auto gỡ (assumption Q6) | Medium |
| S-21 | M8 | Audit log ghi PUBLISH_TVV / UNPUBLISH_TVV / RETRY_PUBLISH | High |
| S-22 | M8 | Audit log bất biến (không update / delete được) | High |
| S-23 | M9 | Toast success / warning / error đúng nội dung | Medium |
| S-24 | M9 | Concurrent 2 user cùng công khai → 409 cho user sau | Medium |
| S-25 | M9 | Idempotency: công khai TVV đã công khai → skip + thông báo | Medium |
| S-26 | M9 | Progress modal khi batch lớn | Low |

---

## BƯỚC 5 — RISK-BASED TEST GENERATION

### Risk Assessment per Module

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 | **High** | Security — public exposure data TVV ra Cổng công khai → rò rỉ / leak cấp đơn vị ảnh hưởng NĐ77/2008 |
| M2 | **High** | Nghiệp vụ chính, ảnh hưởng hiển thị công khai DN thấy được |
| M3 | **Medium** | Gỡ khỏi công khai ít critical hơn (degrade thông tin đã public) |
| M4 | **High** | Nhân rộng rủi ro batch, nếu fail toàn bộ hỏng cả nhóm TVV |
| M5 | **High** | State gate chính — sai → rò rỉ TVV chưa duyệt ra Cổng |
| M6 | **High** | Integration outbound — fail nặng nhất, retry sai → dữ liệu lệch Cổng ↔ hệ thống |
| M7 | **High** | Auto-unpublish — nếu không trigger, TVV đã vô hiệu vẫn còn trên Cổng PLQG → nguy cơ pháp lý |
| M8 | **Medium** | Audit — compliance, quan trọng nhưng không ảnh hưởng người dùng ngay |
| M9 | **Medium** | UX, idempotency, concurrency — ít chết người nhưng ảnh hưởng trải nghiệm |

### Test Techniques Applied

- **Equivalence Partitioning (EP):** Role classes (CB NV có quyền / CB NV không quyền / CB PD / NHT / DN), state classes (`DANG_HOAT_DONG` / 6 state khác).
- **Boundary Value Analysis (BVA):** Batch size (49, 50, 51), retry count (attempt 1, 2, 3, 4).
- **Decision Table:** {Role, State, da_cong_khai, Complete data} → {Button visible, API called, Result}.
- **State Transition:** `da_cong_khai` 0↔1 + SM-TVV transitions (DANG_HOAT_DONG, TAM_DUNG, VO_HIEU_HOA).

---

## BƯỚC 6 — TEST CASES MARKDOWN TABLE

### Ký hiệu

- **TC ID:** `LDN_FR4_08_<module>_<seq>`
- **Priority:** Critical / High / Medium / Low
- **Risk:** High / Medium / Low
- **Precondition rút gọn:** "đã login [role]", "có TVV [state]" — mặc định cùng đơn vị CB NV nếu không nêu.

---

### M1 — Authorization & UI Visibility (Risk: High)

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M1_01 | M1 Auth | High | CB NV có quyền "Công khai MLTV" thấy nút Công khai trên SCR-IV-03 | Login CB NV ĐP Hà Nội (quyền `CONG_KHAI_MLTV`=true); TVV `TVV-HNI-001` trạng thái `DANG_HOAT_DONG`, `da_cong_khai=0` | 1. Vào `Quản lý TVV` → tab "Đang hoạt động"<br>2. Click họ tên `TS. Phạm Ngọc Bích` → SCR-IV-03<br>3. Quan sát header | 1. Load list OK<br>2. Mở hồ sơ OK<br>3. Nút **"Công khai lên Cổng PLQG"** hiện (primary), bên cạnh "Sửa hồ sơ" và "Cập nhật trạng thái" | Critical | User: `canbonv.hni@btp.gov.vn`; TVV: `TVV-HNI-001` |
| LDN_FR4_08_M1_02 | M1 Auth | High | CB NV KHÔNG có quyền "Công khai MLTV" — nút ẩn | Login CB NV ĐP (quyền `CONG_KHAI_MLTV`=false) | 1. Mở SCR-IV-03 TVV `DANG_HOAT_DONG`<br>2. Quan sát header | 1. Load OK<br>2. Nút "Công khai lên Cổng PLQG" **không hiển thị**; các nút khác (Sửa hồ sơ/Cập nhật TT) vẫn hiện theo quyền | Critical | User: `canbonv.no_publish@btp.gov.vn` |
| LDN_FR4_08_M1_03 | M1 Auth | High | CB PD không thấy nút Công khai (chỉ duyệt) | Login CB PD ĐP Hà Nội | Mở SCR-IV-03 TVV `DANG_HOAT_DONG` | Nút "Công khai lên Cổng PLQG" **không hiển thị**. CB PD chỉ có Phê duyệt/Từ chối (ở state `CHO_PHE_DUYET`) | Critical | User: `canbopd.hni@btp.gov.vn` |
| LDN_FR4_08_M1_04 | M1 Auth | High | NHT (user ngoài) không thấy nút | Login NHT | Mở SCR-IV-03 hồ sơ của chính họ `DANG_HOAT_DONG` | Không có nút Công khai. NHT chỉ có "Cập nhật năng lực" (FR-IV-04) | Critical | User: `nht.phamngocbich@gmail.com` |
| LDN_FR4_08_M1_05 | M1 Auth | High | DN role không thấy nút | Login DN | Mở SCR-IV-03 TVV đang hoạt động (nếu vào được) | Không có nút Công khai; nhiều phần thông tin PII bị ẩn theo phân quyền DN | Critical | User: `daiphat.hr@daiphat.vn` |
| LDN_FR4_08_M1_06 | M1 Auth | High | Bypass API: CB NV ĐP A gọi API công khai TVV ĐP B | CB NV ĐP A login, có JWT; TVV `TVV-HCM-010` thuộc ĐP TP.HCM `DANG_HOAT_DONG` | Gọi trực tiếp `POST /api/v1/tvv/TVV-HCM-010/cong-khai` với token của A | HTTP **403 Forbidden**, body `{ "error_code": "ERR-AUTHZ-01", "message": "Không có quyền trên đơn vị khác" }`, không ghi `PUBLISH_TVV` log (chỉ `AUTHZ_DENIED`) | Critical | TVV: `TVV-HCM-010`; Token: CB NV ĐP Hà Nội |
| LDN_FR4_08_M1_07 | M1 Auth | High | CB NV TW công khai TVV bất kỳ đơn vị (toàn quốc) | CB NV TW login | Mở SCR-IV-03 TVV `TVV-HCM-010` `DANG_HOAT_DONG` → nhấn Công khai → confirm | Thành công, `da_cong_khai=1`; audit log `actor_don_vi=TW` | Critical | User: `canbonv.tw@btp.gov.vn`; TVV: `TVV-HCM-010` |
| LDN_FR4_08_M1_08 | M1 Auth | High | Guest (chưa login) gọi API công khai | Không login | `POST /api/v1/tvv/TVV-HNI-001/cong-khai` không kèm JWT | HTTP **401 Unauthorized** + redirect `/login` ở UI (BR-AUTH-01) | Critical | — |

### M2 — Single Công khai (SCR-IV-03) — Risk: High

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M2_01 | M2 Single | High | Happy — Công khai TVV `DANG_HOAT_DONG`, hồ sơ đủ | CB NV ĐP Hà Nội; TVV `TVV-HNI-001` `DANG_HOAT_DONG`, `da_cong_khai=0`, có đủ ảnh + ≥1 lĩnh vực + tổ chức chính | 1. SCR-IV-03 → click "Công khai lên Cổng PLQG"<br>2. Modal confirm "Bạn có chắc muốn công khai TVV này?" → chọn **Đồng ý**<br>3. Chờ response | 1. Modal confirm hiện<br>2. Gửi `POST` Cổng PLQG với payload đúng (Q5)<br>3. Nhận 2xx → `da_cong_khai=1`; nút đổi thành "Hủy công khai" (gradient warning); toast xanh "Đã công khai TVV lên Cổng PLQG"; badge công khai hiển thị cạnh tên | Critical | TVV: `TVV-HNI-001` |
| LDN_FR4_08_M2_02 | M2 Single | High | Hủy confirm — không gọi API | TVV hợp lệ | Click "Công khai" → modal → **Hủy** | Modal đóng, không gọi API, `da_cong_khai` giữ nguyên 0, không ghi audit | High | TVV: `TVV-HNI-001` |
| LDN_FR4_08_M2_03 | M2 Single | High | Công khai thành công — payload đúng schema | TVV có đủ trường | Dùng proxy/Network trap (DevTools) → capture request body | Payload gồm: `ma_tvv`, `ho_ten`, `anh_chan_dung_url`, `linh_vuc[]`, `dia_ban[]`, `to_chuc_chinh`, `diem_danh_gia_tb`, `ngay_cong_nhan`. **Không** chứa `cmnd_cccd`, `email`, `so_dien_thoai` | Critical | TVV: `TVV-HNI-001` |
| LDN_FR4_08_M2_04 | M2 Single | Medium | Toast thành công đúng wording | Test M2_01 | Sau 2xx, đọc toast | Toast: "**Đã công khai TVV [Tên] lên Cổng PLQG**", tự ẩn sau 5s | Medium | — |
| LDN_FR4_08_M2_05 | M2 Single | High | Sau công khai, nút UI đổi trạng thái + badge xuất hiện | M2_01 hoàn tất | Quan sát header và thẻ thông tin | - Nút **"Hủy công khai"** thay nút cũ<br>- Badge "**● Công khai**" (xanh) hiện dưới tên TVV | High | — |
| LDN_FR4_08_M2_06 | M2 Single | High | Công khai xong → danh sách SCR-IV-01 hiển thị cột/badge "Công khai" | M2_01 hoàn tất | Quay lại SCR-IV-01 tab "Đang hoạt động" | Dòng TVV vừa công khai có icon/badge "✓ Đã công khai" ở cột Trạng thái hoặc cột phụ | High | — |
| LDN_FR4_08_M2_07 | M2 Single | Medium | Công khai xong → mở lại SCR-IV-03, state load đúng từ BE | M2_01 hoàn tất, refresh browser | F5 SCR-IV-03 | `da_cong_khai=1` load từ API → nút vẫn là "Hủy công khai", badge còn nguyên | Medium | — |

### M3 — Single Hủy công khai — Risk: Medium

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M3_01 | M3 Unpublish | Medium | Happy — Hủy công khai TVV đang công khai | TVV `TVV-HNI-001` `da_cong_khai=1`, `DANG_HOAT_DONG`; CB NV có quyền | 1. SCR-IV-03 → click "Hủy công khai"<br>2. Modal confirm "Bạn có chắc muốn gỡ TVV khỏi Cổng PLQG?" → **Đồng ý** | 1. Modal hiện<br>2. Gửi `DELETE` (hoặc `POST /huy-cong-khai`) Cổng PLQG<br>3. 2xx → `da_cong_khai=0`, nút đổi về "Công khai lên Cổng PLQG", badge biến mất, toast "Đã gỡ TVV khỏi Cổng PLQG" | High | TVV: `TVV-HNI-001` |
| LDN_FR4_08_M3_02 | M3 Unpublish | Medium | Hủy confirm modal — không gọi API | TVV `da_cong_khai=1` | Click "Hủy công khai" → **Hủy** | Modal đóng, không gọi API | Medium | — |
| LDN_FR4_08_M3_03 | M3 Unpublish | Medium | Hủy công khai không yêu cầu lý do | TVV `da_cong_khai=1` | Quan sát modal confirm | Modal chỉ có 2 nút (Đồng ý / Hủy), **không** có textarea lý do (Q4) | Low | — |
| LDN_FR4_08_M3_04 | M3 Unpublish | Medium | Hủy xong → tái công khai được | M3_01 hoàn tất, `da_cong_khai=0` | Trên cùng TVV nhấn "Công khai lên Cổng PLQG" → confirm | Công khai lại thành công, `da_cong_khai=1` | Medium | — |

### M4 — Batch Công khai / Hủy (SCR-IV-01) — Risk: High

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M4_01 | M4 Batch | High | Batch công khai 3 TVV cùng `DANG_HOAT_DONG`, tất cả chưa công khai | CB NV ĐP có quyền; 3 TVV: `TVV-HNI-001/003/005` tất cả `DANG_HOAT_DONG`, `da_cong_khai=0` | 1. SCR-IV-01 tab "Đang hoạt động"<br>2. Tick checkbox 3 dòng<br>3. Nhấn **"Công khai lên Cổng PLQG"** ở action bar<br>4. Confirm | 1-2. Action bar hiện với counter "Đã chọn: 3"<br>3. Modal confirm "Bạn sẽ công khai 3 TVV. Tiếp tục?"<br>4. Per-record API call, progress bar hiện<br>5. Kết quả: **3 thành công / 0 thất bại / 0 skip**; toast xanh; cả 3 dòng có badge công khai | Critical | Data: `TVV-HNI-001`, `TVV-HNI-003`, `TVV-HNI-005` |
| LDN_FR4_08_M4_02 | M4 Batch | High | Batch không chọn gì — nút disable | Không tick checkbox | Quan sát nút "Công khai hàng loạt" | Nút disable/ẩn; gợi ý "Vui lòng chọn ít nhất 1 TVV" nếu hover | Medium | — |
| LDN_FR4_08_M4_03 | M4 Batch | High | Batch mix state — skip TVV sai state | Tick 5 TVV: 3 `DANG_HOAT_DONG`+`da_cong_khai=0`, 1 `TAM_DUNG`, 1 `DANG_HOAT_DONG`+`da_cong_khai=1` | Batch Công khai → Confirm | - Báo cáo cuối: **3 thành công / 0 thất bại / 2 skip** (1 sai state ERR-CK-01, 1 idempotent)<br>- Modal kết quả liệt kê chi tiết từng TVV với lý do | High | Data: `TVV-HNI-001/003/005` (OK), `TVV-HNI-020` (TAM_DUNG), `TVV-HNI-002` (đã công khai) |
| LDN_FR4_08_M4_04 | M4 Batch | High | Batch hủy công khai — tick nhiều TVV đã công khai | Tick 3 TVV đã `da_cong_khai=1` | Chọn "Hủy công khai hàng loạt" → confirm | 3 API gỡ; `da_cong_khai=0` cả 3; báo cáo 3 thành công | High | Data: 3 TVV đã công khai |
| LDN_FR4_08_M4_05 | M4 Batch | Medium | Batch > 50 TVV bị chặn | Tick 51 TVV | Nhấn "Công khai hàng loạt" | Modal cảnh báo "Tối đa 50 TVV mỗi lần" (Q7); nút Confirm disable | Medium | — |
| LDN_FR4_08_M4_06 | M4 Batch | Medium | Batch đúng 50 TVV — OK (boundary) | Tick chẵn 50 TVV `DANG_HOAT_DONG` | Batch công khai | Xử lý OK, 50 success | Medium | — |
| LDN_FR4_08_M4_07 | M4 Batch | High | Batch: 1 TVV fail giữa chừng → các TVV còn lại vẫn tiếp tục | 10 TVV; mock API fail TVV thứ 5 (500) | Batch công khai | TVV 1-4 + 6-10 thành công; TVV 5 đi vào queue retry; báo cáo **9 OK / 1 retry**; không stop batch khi 1 record fail | High | Data: 10 TVV |
| LDN_FR4_08_M4_08 | M4 Batch | Medium | Deselect sau khi tick | Tick 3 → bỏ tick 1 → tick tiếp 2 | Nhấn batch | API được gọi đúng 4 TVV còn tick | Medium | — |
| LDN_FR4_08_M4_09 | M4 Batch | Medium | Tab không phải "Đang hoạt động" — không có action Công khai batch | Chuyển sang tab "Tạm dừng" / "Mới đăng ký" / "Chờ thẩm định" / "Chờ phê duyệt" | Tick TVV | Action bar **không** có nút "Công khai hàng loạt" (chỉ hiện ở tab Đang hoạt động per SCR-IV-01 Quy tắc) | High | — |

### M5 — State Gate & Pre-check — Risk: High

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M5_01 | M5 Gate | High | ERR-CK-01: Công khai TVV `MOI_DANG_KY` | TVV `TVV-HNI-020` `MOI_DANG_KY` | Gọi API `POST /api/v1/tvv/TVV-HNI-020/cong-khai` (hoặc bypass UI) | HTTP 422 + body `{ "error_code": "ERR-CK-01", "message": "Chỉ TVV đang hoạt động mới được công khai" }`; UI không gửi nếu nút ẩn | Critical | TVV: MOI_DANG_KY |
| LDN_FR4_08_M5_02 | M5 Gate | High | ERR-CK-01: `CHO_THAM_DINH` | TVV `CHO_THAM_DINH` | Cố công khai qua API | ERR-CK-01 | Critical | — |
| LDN_FR4_08_M5_03 | M5 Gate | High | ERR-CK-01: `DANG_THAM_DINH` | TVV `DANG_THAM_DINH` | Cố công khai qua API | ERR-CK-01 | Critical | — |
| LDN_FR4_08_M5_04 | M5 Gate | High | ERR-CK-01: `CHO_PHE_DUYET` | TVV `CHO_PHE_DUYET` | Cố công khai qua API | ERR-CK-01 | Critical | — |
| LDN_FR4_08_M5_05 | M5 Gate | High | ERR-CK-01: `TU_CHOI` | TVV `TU_CHOI` | Cố công khai qua API | ERR-CK-01 | Critical | — |
| LDN_FR4_08_M5_06 | M5 Gate | High | ERR-CK-01: `TAM_DUNG` | TVV `TAM_DUNG`, `da_cong_khai=0` | Cố công khai qua API | ERR-CK-01 | Critical | — |
| LDN_FR4_08_M5_07 | M5 Gate | High | ERR-CK-01: `VO_HIEU_HOA` | TVV `VO_HIEU_HOA` | Cố công khai qua API | ERR-CK-01 + UI không hiển thị nút | Critical | — |
| LDN_FR4_08_M5_08 | M5 Gate | High | ERR-CK-02: TVV thiếu ảnh chân dung | TVV `DANG_HOAT_DONG` nhưng `anh_chan_dung=NULL` | UI click "Công khai" | Cảnh báo inline (Q3) "Hồ sơ TVV chưa đầy đủ (thiếu ảnh chân dung). Vui lòng cập nhật trước khi công khai."; không gọi API outbound | High | TVV thiếu ảnh |
| LDN_FR4_08_M5_09 | M5 Gate | High | ERR-CK-02: TVV không có lĩnh vực | TVV `DANG_HOAT_DONG`, không mapping `linh_vuc` | Click "Công khai" | Cảnh báo "Thiếu lĩnh vực hành nghề"; không gọi API | High | — |
| LDN_FR4_08_M5_10 | M5 Gate | High | ERR-CK-02: TVV không có tổ chức chính | TVV `DANG_HOAT_DONG`, `to_chuc_chinh_id=NULL` | Click "Công khai" | Cảnh báo "Thiếu tổ chức tư vấn"; không gọi API | High | — |
| LDN_FR4_08_M5_11 | M5 Gate | High | Block công khai TVV đã soft delete | TVV `is_deleted=1` (ẩn khỏi danh sách thường), cố gọi API | API call trực tiếp | HTTP 404 / 422 `ERR-TVV-404`; không gọi outbound | High | — |

### M6 — API Outbound + Retry — Risk: High

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M6_01 | M6 API | High | API 2xx — commit local | TVV hợp lệ; mock Cổng PLQG trả `201 Created` | Click công khai | `da_cong_khai=1` ghi DB; audit log `PUBLISH_TVV` + `external_ref_id` từ Cổng; toast success | Critical | Mock: 201 |
| LDN_FR4_08_M6_02 | M6 API | High | API 500 lần 1 → retry lần 2 OK | Mock: response queue [500, 201] | Click công khai | Attempt 1 fail → backoff 1s → Attempt 2 OK → `da_cong_khai=1`; audit có 2 entries `RETRY_PUBLISH#1` + `PUBLISH_TVV` | Critical | Mock sequence [500, 201] |
| LDN_FR4_08_M6_03 | M6 API | High | API 500 tất cả 3 lần → WRN-CK-01 + queue | Mock [500, 500, 500] | Click công khai | Sau attempt 3: toast vàng "Cập nhật Cổng thất bại, sẽ thử lại" (WRN-CK-01); TVV vào `PUBLISH_QUEUE` chờ reconcile; `da_cong_khai` **vẫn = 0** (chưa commit); audit 3× `RETRY_PUBLISH` + `PUBLISH_QUEUED` | Critical | Mock [500, 500, 500] |
| LDN_FR4_08_M6_04 | M6 API | High | API timeout (>30s) từng lần → retry đủ | Mock delay 35s (timeout 30s) | Click công khai | Attempt 1 timeout → retry → total 3 attempts; nếu vẫn fail → WRN-CK-01 | High | — |
| LDN_FR4_08_M6_05 | M6 API | High | API 401 — stop retry + cảnh báo admin | Mock 401 | Click công khai | **Không retry**; toast đỏ "Token Cổng PLQG hết hạn — vui lòng liên hệ QTHT"; audit `PUBLISH_TOKEN_EXPIRED`; notify admin email | High | Mock 401 |
| LDN_FR4_08_M6_06 | M6 API | High | API 400 payload invalid — stop retry + log full | Mock 400 `{ "error": "Invalid linh_vuc" }` | Click công khai | Stop retry; log full request+response; toast đỏ "Dữ liệu công khai không hợp lệ — chi tiết trong log"; audit `PUBLISH_PAYLOAD_INVALID` | High | Mock 400 |
| LDN_FR4_08_M6_07 | M6 API | High | API network/DNS fail | Mock network drop / DNS fail | Click công khai | Treat như timeout, retry 3 lần, nếu fail → WRN-CK-01 | High | — |
| LDN_FR4_08_M6_08 | M6 API | High | Backoff đúng pattern 1s/5s/15s (Q2) | Mock luôn 500 | Click, đo interval giữa attempts | Attempt 2 sau attempt 1 ≈1s±200ms; Attempt 3 sau attempt 2 ≈5s±500ms; total timeline ≈21s | Medium | — |
| LDN_FR4_08_M6_09 | M6 API | High | Header auth: JWT service-to-service gửi đúng | M6_01 | DevTools network → check request header | `Authorization: Bearer <service_jwt>`, `X-Request-Id` unique, `Content-Type: application/json` | High | — |
| LDN_FR4_08_M6_10 | M6 API | High | Payload KHÔNG chứa PII | M6_01 | Capture body | Không có `cmnd_cccd`, `email`, `so_dien_thoai`, `dia_chi_chi_tiet` (Q5); chỉ có thông tin công khai | Critical | — |
| LDN_FR4_08_M6_11 | M6 API | Medium | Queue reconciliation — job nightly retry các record trong PUBLISH_QUEUE | Sau M6_03, TVV nằm trong queue | Trigger job `reconcile_publish_queue` | Job gọi lại API; nếu OK → `da_cong_khai=1`, remove khỏi queue; nếu fail → tăng `attempt_count`, giữ trong queue (max 10 attempts) | Medium | — |
| LDN_FR4_08_M6_12 | M6 API | High | API gỡ công khai 2xx | TVV đã công khai | Nhấn hủy công khai | API `DELETE /tvv/{ma_tvv}` Cổng PLQG trả 204 → `da_cong_khai=0` | High | — |
| LDN_FR4_08_M6_13 | M6 API | High | API gỡ công khai 404 (Cổng PLQG không tìm thấy) → vẫn commit local | TVV `da_cong_khai=1` nhưng Cổng PLQG đã mất bản ghi (out-of-sync); Mock 404 | Nhấn hủy công khai | Treat là idempotent-success: commit `da_cong_khai=0` local, log `REMOTE_NOT_FOUND_BUT_UNPUBLISHED` | Medium | — |

### M7 — Auto-unpublish Trigger — Risk: High

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M7_01 | M7 Auto | High | Chuyển `DANG_HOAT_DONG` → `VO_HIEU_HOA` auto-gỡ Cổng PLQG | TVV `TVV-HNI-001` `DANG_HOAT_DONG`, `da_cong_khai=1`; không có VV đang xử lý | CB NV mở SCR-IV-03 → "Cập nhật trạng thái" → chọn "Vô hiệu hóa", lý do ≥10 ký tự → Lưu | 1. SM-TVV transition OK<br>2. Tự động gọi API gỡ Cổng PLQG<br>3. `da_cong_khai=0`<br>4. Audit `AUTO_UNPUBLISH_ON_DEACTIVATE` cộng với `UPDATE_STATUS`<br>5. Toast "Đã vô hiệu hóa TVV và gỡ khỏi Cổng PLQG" | Critical | TVV: TVV-HNI-001 (đang công khai) |
| LDN_FR4_08_M7_02 | M7 Auto | High | Chuyển `DANG_HOAT_DONG` → `TAM_DUNG` auto-gỡ (Q6) | TVV đang công khai | Cập nhật TT "Tạm dừng", lý do ≥10 ký tự | `da_cong_khai=0`; audit `AUTO_UNPUBLISH_ON_SUSPEND`; toast hợp nhất | High | — |
| LDN_FR4_08_M7_03 | M7 Auto | High | Chuyển `DANG_HOAT_DONG` → `VO_HIEU_HOA` khi API Cổng PLQG fail → queue | TVV đang công khai; Mock API gỡ 500 ×3 | Vô hiệu hóa | SM-TVV chuyển OK (`VO_HIEU_HOA`); `da_cong_khai` **vẫn = 1** tạm thời; đưa vào queue; WRN-CK-01; admin có thể thấy TVV trên Cổng nhưng BE đã đánh dấu vô hiệu hóa → job reconcile sẽ gỡ sau | High | Mock fail |
| LDN_FR4_08_M7_04 | M7 Auto | High | Khôi phục từ `VO_HIEU_HOA` → `DANG_HOAT_DONG`: KHÔNG tự động công khai lại | TVV `VO_HIEU_HOA`, `da_cong_khai=0` | CB NV khôi phục → `DANG_HOAT_DONG` | `da_cong_khai` **vẫn = 0**; CB NV phải nhấn Công khai thủ công lại; không auto-republish | High | — |
| LDN_FR4_08_M7_05 | M7 Auto | High | Chuyển `TAM_DUNG` → `DANG_HOAT_DONG` không auto-công khai | TVV `TAM_DUNG`, `da_cong_khai=0` | Kích hoạt lại | `da_cong_khai=0`; không gọi API Cổng | High | — |

### M8 — Audit Log — Risk: Medium

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M8_01 | M8 Audit | Medium | Audit: `PUBLISH_TVV` khi công khai thành công | M2_01 | Check `AUDIT_LOG` + `LICH_SU_CONG_KHAI_TVV` | Entry: `action_type=PUBLISH_TVV`, `actor`, `target=ma_tvv`, `timestamp`, `request_id`, `external_response_ref`; INSERT-only | High | — |
| LDN_FR4_08_M8_02 | M8 Audit | Medium | Audit: `UNPUBLISH_TVV` | M3_01 | Check log | Entry `UNPUBLISH_TVV` đủ trường | High | — |
| LDN_FR4_08_M8_03 | M8 Audit | Medium | Audit: `RETRY_PUBLISH` với attempt_number | M6_02 | Check log | 1 entry `RETRY_PUBLISH#1` với `attempt=1`, `error_code=HTTP_500`; tiếp theo là `PUBLISH_TVV` | High | — |
| LDN_FR4_08_M8_04 | M8 Audit | Medium | Audit: `PUBLISH_QUEUED` khi all retries fail | M6_03 | Check log | Entry `PUBLISH_QUEUED` với `final_attempt=3` | Medium | — |
| LDN_FR4_08_M8_05 | M8 Audit | Medium | Audit: `AUTO_UNPUBLISH_ON_DEACTIVATE` | M7_01 | Check log | Entry `AUTO_UNPUBLISH_ON_DEACTIVATE` với `triggered_by=FR-IV-12` | High | — |
| LDN_FR4_08_M8_06 | M8 Audit | Medium | Audit immutable: không UPDATE được | M8_01 ghi xong | Gọi `UPDATE audit_log SET action_type='X' WHERE id=Y` | DB reject (trigger hoặc permission); 0 rows affected | High | — |
| LDN_FR4_08_M8_07 | M8 Audit | Medium | Audit immutable: không DELETE được | M8_01 | DELETE bản ghi audit | DB reject | High | — |
| LDN_FR4_08_M8_08 | M8 Audit | Low | Audit: `AUTHZ_DENIED` khi bypass API thất bại | M1_06 | Check log | Entry `AUTHZ_DENIED` với action_attempt=`PUBLISH_TVV`, error=`ERR-AUTHZ-01`; không có entry `PUBLISH_TVV` | Medium | — |

### M9 — UX, Concurrency, Idempotency — Risk: Medium

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|--------------|-----------|----------------|----------|-----------|
| LDN_FR4_08_M9_01 | M9 UX | Medium | Toast success xanh khi công khai xong | M2_01 | — | Toast xanh, icon ✓, tự ẩn 5s | Medium | — |
| LDN_FR4_08_M9_02 | M9 UX | Medium | Toast warning vàng khi WRN-CK-01 | M6_03 | — | Toast vàng, icon ⚠, nội dung "Cập nhật Cổng thất bại, sẽ thử lại" | Medium | — |
| LDN_FR4_08_M9_03 | M9 UX | Medium | Toast error đỏ khi ERR-CK-01 | M5_01 | — | Toast đỏ, nội dung "Chỉ TVV đang hoạt động mới được công khai" | Medium | — |
| LDN_FR4_08_M9_04 | M9 Idempotent | Medium | Idempotency UI: công khai TVV đã `da_cong_khai=1` | TVV đang công khai; UI đáng lẽ không hiện nút Công khai, nhưng vẫn gọi API (stale UI) | `POST /cong-khai` | Response 200 + `{ "already_published": true }`; UI toast "TVV đã được công khai trước đó"; không tạo audit mới (idempotent) | Medium | — |
| LDN_FR4_08_M9_05 | M9 Concurrency | Medium | 2 CB NV cùng nhấn công khai 1 TVV → 1 thành công, 1 bị 409 | Dùng 2 tab/trình duyệt | Cả hai nhấn "Công khai" gần cùng lúc | Người nhấn trước: 2xx + công khai xong. Người sau: 409 `{ "error_code": "ERR-CONCURRENT-01", "message": "Trạng thái đã thay đổi, vui lòng tải lại" }`; UI reload hiển thị trạng thái mới | Medium | — |
| LDN_FR4_08_M9_06 | M9 Progress | Low | Progress modal khi batch ≥10 | Batch 10 TVV | — | Progress bar % tiến trình (0→100), đếm "X/Y", không cho đóng modal cho đến khi xong hoặc user confirm hủy | Low | — |
| LDN_FR4_08_M9_07 | M9 Progress | Medium | Đóng trình duyệt giữa batch — state recoverable | Batch 10; đóng tab khi xong 4 | Mở lại SCR-IV-01 | 4 TVV đã xử lý xong vẫn công khai; 6 còn lại giữ nguyên (không corrupt state) | Medium | — |

---

## TỔNG KẾT BỘ TEST CASES

| Module | Tên | Risk | Số TC | Critical | High | Medium | Low |
|--------|-----|------|-------|----------|------|--------|-----|
| M1 | Authorization & UI Visibility | High | 8 | 8 | 0 | 0 | 0 |
| M2 | Single Công khai | High | 7 | 3 | 3 | 1 | 0 |
| M3 | Single Hủy công khai | Medium | 4 | 0 | 1 | 2 | 1 |
| M4 | Batch Công khai/Hủy | High | 9 | 1 | 5 | 3 | 0 |
| M5 | State Gate & Pre-check | High | 11 | 7 | 4 | 0 | 0 |
| M6 | API Outbound + Retry | High | 13 | 4 | 7 | 2 | 0 |
| M7 | Auto-unpublish Trigger | High | 5 | 1 | 4 | 0 | 0 |
| M8 | Audit Log | Medium | 8 | 0 | 5 | 2 | 1 |
| M9 | UX / Concurrency / Idempotency | Medium | 7 | 0 | 0 | 5 | 2 |
| **Total** | | | **72** | **24** | **29** | **15** | **4** |

> **Lưu ý thực thi:**
> - **Critical/High (53 TC)** cần cover trước trong sprint manual QA đầu tiên.
> - M6 yêu cầu **mock API Cổng PLQG** qua proxy (vd Mountebank / WireMock / MSW) để test retry/backoff/error codes — KHÔNG gọi thẳng Cổng PLQG thật.
> - M7 cần tích hợp với FR-IV-12 (Cập nhật trạng thái) để kiểm tra auto-trigger — QA cần chờ FR-IV-12 ready.
> - M1_06/M1_07/M1_08: test bằng Postman/Curl với JWT 3 role khác nhau.
> - **Unresolved:** Q6 (TAM_DUNG auto-unpublish?) cần confirm PO trước khi pass/fail M7_02.

---

## ĐÃ HOÀN THÀNH 6 BƯỚC AI-RBT

- ✅ **Bước 1 — Context & Role-play:** Nạp bối cảnh FR-IV-08 Công khai Cổng PLQG
- ✅ **Bước 2 — Analysis & QnA:** 16 luồng + 10 Q&A + assumptions
- ✅ **Bước 3 — Decomposition:** 9 modules + dependency graph
- ✅ **Bước 4 — Traceability:** Matrix đầy đủ + Gap Analysis + 26 high-level scenarios
- ✅ **Bước 5 — RBT & TC Generation:** Risk Level + 72 chi tiết TC áp dụng EP/BVA/Decision Table/State Transition
- ✅ **Bước 6 — Template Mapping:** Bảng Markdown chuẩn (Jira/Excel ready)
