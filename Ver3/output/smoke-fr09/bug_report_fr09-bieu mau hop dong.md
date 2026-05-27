# Bug Report — FR-09 Thư viện Biểu mẫu, Hợp đồng

**Date detected:** 2026-04-29
**Test run:** Smoke (8 bước golden path)
**Tester:** Claude Code QA
**Environment:** http://103.172.236.130:3000 (test)
**Account:** `cb_nv_tw_01 / Secret@123` (CB_NV_TW — Cục Bổ trợ tư pháp)
**Browser:** Chromium headless via Chrome DevTools MCP, viewport 1440×900
**Reference:** [smoke-fr09-2026-04-29.md](./smoke-fr09-2026-04-29.md)

---

## Tóm tắt

| Bug ID | Severity | Module / FR | Tiêu đề | Status |
|---|---|---|---|---|
| [BUG-FR09-002](#bug-fr09-002) | 🔴 Critical | FR-VII-04, FR-VII-08 | MinIO presigned URL trỏ `localhost:9000` không reachable từ external host | NEW |
| [BUG-FR09-005](#bug-fr09-005) | 🟠 High | FR-VII-03 | Sync Cổng PLQG luôn fail "Lỗi đồng bộ" sau công khai | NEW |
| [BUG-FR09-001](#bug-fr09-001) | 🟡 Medium | FR-VII-04 | Preview `.docx` không convert PDF (lệch SRS) | NEW |
| [BUG-FR09-003](#bug-fr09-003) | 🟡 Medium | FR-VII-01 | Cột "Số biểu mẫu" luôn = 0 (không count) | NEW |
| [BUG-FR09-004](#bug-fr09-004) | 🟡 Medium | FR-VII-08 | Date HĐ tư vấn lệch -1 ngày (timezone) | NEW |

**Tổng:** 5 bugs (1 Critical · 1 High · 3 Medium · 0 Low)

---

## BUG-FR09-002

| Field | Value |
|---|---|
| **ID** | BUG-FR09-002 |
| **Title** | MinIO presigned URL hard-code `localhost:9000` → preview/download fail từ external host |
| **Severity** | 🔴 **Critical** |
| **Priority** | P0 — Blocker |
| **Status** | NEW |
| **Module** | FR-VII-04 (preview, download), liên đới FR-VII-06, FR-VII-08 |
| **Detected step** | S4 — Preview + Tải về biểu mẫu |
| **Reporter** | Claude Code QA |
| **Date** | 2026-04-29 |

### Mô tả
Khi click "Xem trước" hoặc "Tải về" trên bất kỳ biểu mẫu nào, API `GET /api/v1/bieu-maus/{uuid}/preview` (resp. `/download`) trả `302` redirect tới một presigned URL có host **`http://localhost:9000`**. Browser của user (chạy ở máy khác) không thể tiếp cận `localhost:9000` của chính mình → toàn bộ file fetch fail.

### Steps to reproduce
1. Login `cb_nv_tw_01` + OTP `666666`
2. Vào `Quản lý thư viện biểu mẫu` → mở thư mục bất kỳ (vd `Biểu mẫu Thuế`)
3. Click nút "Xem trước" trên 1 biểu mẫu
4. Quan sát modal preview + DevTools Network

### Expected
- Preview trả nội dung file (PDF render với .docx, bảng read-only với .xlsx)
- Download trả luồng byte file gốc

### Actual
- Preview modal hiện *"Xem trước không hỗ trợ định dạng này. Vui lòng tải về để xem nội dung file Word hoặc Excel."* (frontend fallback)
- Download không hoạt động (file không xuống)
- Console: `[error] Failed to load resource: net::ERR_CONNECTION_REFUSED` (×2)

### Evidence

**Network trace:**
```
reqid=196 GET http://103.172.236.130:3000/api/v1/bieu-maus/8bfa12ab-4b16-46b3-a279-89293a3891d9/preview
        → 302 Found
reqid=197 GET http://localhost:9000/htpldn-files-dev/00000000-0000-4000-8000-000000000001/2026/04/c1e3d71f-24f9-4992-b035-0aea483eab97/sample-valid.docx
            ?X-Amz-Algorithm=AWS4-HMAC-SHA256
            &X-Amz-Credential=htpldn_minio%2F20260429%2Fus-east-1%2Fs3%2Faws4_request
            &X-Amz-Date=20260429T024921Z
            &X-Amz-Expires=1800
            &X-Amz-SignedHeaders=host
            &X-Amz-Signature=...
        → net::ERR_CONNECTION_REFUSED
```

**Screenshot:** [`screenshots/s4-preview-not-supported.png`](./screenshots/s4-preview-not-supported.png)

---

## BUG-FR09-005

| Field | Value |
|---|---|
| **ID** | BUG-FR09-005 |
| **Title** | Công khai thư mục → Cổng PLQG sync luôn fail "Lỗi đồng bộ" |
| **Severity** | 🟠 **High** |
| **Priority** | P1 |
| **Status** | NEW |
| **Module** | FR-VII-03 (UC94), liên đới FR-VII-07 |
| **Detected step** | S5 — Công khai thư mục |
| **Reporter** | Claude Code QA |
| **Date** | 2026-04-29 |

### Mô tả
Click "Công khai" trên thư mục `SMOKE-TM-FR09-20260429`: app trả toast `"Thư mục đang được đồng bộ lên Cổng PLQG"`, status sync ban đầu = `"Đang đồng bộ"`, nhưng sau ~10s chuyển sang **"Lỗi đồng bộ"**. **Tất cả 4 thư mục seed có sẵn cũng đều ở trạng thái "Lỗi đồng bộ"** → pattern chung, không phải đơn lẻ.

### Steps to reproduce
1. Login `cb_nv_tw_01`
2. Vào `Quản lý thư viện biểu mẫu`
3. Tạo thư mục mới + upload ≥1 biểu mẫu để có thể publish
4. Click "Công khai" → confirm "Công khai thư mục này lên Cổng PLQG?"
5. Quan sát cột "Đồng bộ" trong bảng

### Expected (theo SRS FR-VII-03 + BR-FLOW-07)
- Trạng thái thư mục: NHAP → CONG_KHAI ✓
- Cột "Đồng bộ": "Đang đồng bộ" → "Đã đồng bộ" sau khi API Cổng PLQG return 2xx
- Audit log có entry `PUBLISH`

### Actual
- Trạng thái thư mục: NHAP → CONG_KHAI ✓ (UI flow OK)
- Cột "Đồng bộ": "Đang đồng bộ" → **"Lỗi đồng bộ"** (after queue retry)
- Toast success vẫn hiện — **gây hiểu lầm** cho CB NV (nghĩ thành công nhưng thực tế Cổng PLQG không có data)

### Evidence
- Screenshot: [`screenshots/s5-publish-success.png`](./screenshots/s5-publish-success.png)
- Bảng SCR-VII-01: 5/5 thư mục cột "Đồng bộ" = "Lỗi đồng bộ" (sau khi smoke kết thúc)

---

## BUG-FR09-001

| Field | Value |
|---|---|
| **ID** | BUG-FR09-001 |
| **Title** | Preview `.docx` không convert PDF, fallback "không hỗ trợ định dạng" |
| **Severity** | 🟡 **Medium** |
| **Priority** | P2 |
| **Status** | NEW (cần re-verify sau khi fix BUG-002) |
| **Module** | FR-VII-04 |
| **Detected step** | S4 |
| **Reporter** | Claude Code QA |
| **Date** | 2026-04-29 |

### Mô tả
Click "Xem trước" cho biểu mẫu `.docx` → modal hiện text:
> "Xem trước không hỗ trợ định dạng này. Vui lòng tải về để xem nội dung file Word hoặc Excel."

### Expected (SRS FR-VII-04 Processing — Preview)
| Bước | SRS quy định |
|---|---|
| 2 | Nếu doc/docx: chuyển đổi sang **PDF preview** |
| 3 | Nếu xls/xlsx: hiển thị preview dạng **bảng (read-only)** |
| 4 | Nếu không hỗ trợ preview: thông báo + chuyển sang tải về |

### Actual
App rơi thẳng vào **Bước 4** cho cả `.docx` và (presumably) `.xlsx` — bỏ qua Bước 2 và 3.

### Caveat
Lỗi này có thể là *consequence* của BUG-FR09-002 (frontend nhận lỗi khi fetch MinIO → fallback hiển thị "không hỗ trợ"). **Cần re-verify sau khi BUG-002 được fix:**
- Nếu vẫn cùng message → app thiếu hẳn service convert PDF → confirm BUG-001 valid
- Nếu preview render được → BUG-001 WITHDRAWN, root cause chỉ là BUG-002

### Evidence
[`screenshots/s4-preview-not-supported.png`](./screenshots/s4-preview-not-supported.png)

---

## BUG-FR09-003

| Field | Value |
|---|---|
| **ID** | BUG-FR09-003 |
| **Title** | Cột "Số biểu mẫu" trong bảng thư mục luôn hiển thị 0 |
| **Severity** | 🟡 **Medium** |
| **Priority** | P2 |
| **Status** | NEW |
| **Module** | FR-VII-01 (UC92) |
| **Detected step** | S2, S5 |
| **Reporter** | Claude Code QA |
| **Date** | 2026-04-29 |

### Mô tả
Bảng SCR-VII-01 cột "Số biểu mẫu" hiển thị `0` cho **tất cả 5 thư mục**, kể cả:
- 4 thư mục seed (`Biểu mẫu Thuế`, `Biểu mẫu Doanh nghiệp`, `HĐ Dân sự - Thương mại`, `HĐ Lao động`) — mà hiển nhiên có biểu mẫu (kiểm chứng: tab `Quản lý Biểu mẫu` có 7 biểu mẫu seed thuộc các thư mục này)
- Thư mục `SMOKE-TM-FR09-20260429` mình vừa upload 1 biểu mẫu — vẫn hiển 0

### Expected (SRS FR-VII-01 Outputs #4)
> `so_bieu_mau | number | — | auto đếm`

→ Mỗi row phải hiển counter biểu mẫu **chưa xóa** thuộc thư mục đó.

### Actual
Hardcode hoặc backend không trả field này / luôn trả 0.

### Steps to reproduce
1. Vào `Quản lý thư viện biểu mẫu`
2. Quan sát cột "Số biểu mẫu" — tất cả = 0

---

## BUG-FR09-004

| Field | Value |
|---|---|
| **ID** | BUG-FR09-004 |
| **Title** | Date HĐ tư vấn lệch -1 ngày (timezone offset UTC vs Asia/Saigon) |
| **Severity** | 🟡 **Medium** |
| **Priority** | P2 |
| **Status** | NEW |
| **Module** | FR-VII-08 (UC163) |
| **Detected step** | S7 |
| **Reporter** | Claude Code QA |
| **Date** | 2026-04-29 |

### Mô tả
Tạo HĐ tư vấn `SMOKE-HDTV-FR09-20260429`, chọn date range **`29/04/2026 - 29/05/2026`** qua AntD date picker. Sau khi submit thành công, danh sách HĐ hiển:
- Ngày bắt đầu: **`28/04/2026`** (-1)
- Ngày kết thúc: **`28/05/2026`** (-1)

### Steps to reproduce
1. Vào `/hop-dong-tv/danh-sach`
2. Click "Tạo hợp đồng"
3. Fill các field bắt buộc; chọn "Thời gian thực hiện" = `29/04/2026` đến `29/05/2026`
4. Click "Tạo mới"
5. Quan sát row mới trong list

### Expected
- Bảng list hiển ngày đúng như user chọn: `29/04/2026` và `29/05/2026`

### Actual
- Hiển `28/04/2026` và `28/05/2026` — lệch -1 ngày

### Evidence
[`screenshots/s7-hdtv-created.png`](./screenshots/s7-hdtv-created.png)
---
## Phụ lục — Severity rubric

| Sev | Định nghĩa | Áp dụng trong report này |
|---|---|---|
| 🔴 Critical | Block core flow, mất data, security; không có workaround | BUG-002 (block toàn bộ download/preview) |
| 🟠 High | Tính năng quan trọng fail, có workaround tạm | BUG-005 (sync fail nhưng UI state vẫn lưu) |
| 🟡 Medium | Lệch spec/UX, không block, có workaround | BUG-001, BUG-003, BUG-004 |
| 🟢 Low | Cosmetic, edge case hiếm | (không có) |

## Phụ lục — Test data còn trong env

| Entity | ID | Note |
|---|---|---|
| Thư mục | `1881a418-64e8-4b05-886f-09b8f97d1796` (`SMOKE-TM-FR09-20260429`) | Status CONG_KHAI, Lỗi đồng bộ |
| Biểu mẫu | `8bfa12ab-4b16-46b3-a279-89293a3891d9` (`BM-20260429-001 SMOKE-BM-Sample-Valid`) | Trong thư mục SMOKE, Nháp |
| HĐ tư vấn | `HDTV-20260429-0001` (`SMOKE-HDTV-FR09-20260429`) | Đang thực hiện, ngày lệch -1 |

Cleanup deferred — giữ làm chứng cứ smoke + không block test khác (entity owned by `BTP-TW`).
