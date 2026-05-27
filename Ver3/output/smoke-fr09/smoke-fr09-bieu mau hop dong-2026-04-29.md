# Smoke Test Report — FR-09 Thư viện Biểu mẫu, Hợp đồng

**Date:** 2026-04-29
**Tester:** Claude Code QA (Chrome DevTools MCP, headless 1440×900)
**Account:** `cb_nv_tw_01 / Secret@123` + OTP `666666`
**Env:** http://103.172.236.130:3000
**Spec:** `input/srs/srs-v3/srs-fr-09-bieu-mau.md` (FR-VII-01 → FR-VII-08, UC92–UC98 + UC163)

---

## 1. Tổng quan kết quả

| # | Bước smoke | FR | Status | Ghi chú |
|---|---|---|---|---|
| S1 | Login + OTP | — | ✅ PASS | Dashboard load, role CB_NV_TW |
| S2 | Tạo thư mục `SMOKE-TM-FR09-20260429` (Dân sự) | FR-VII-01 | ✅ PASS | Badge NHAP, tab counter 4→5 |
| S3 | Upload biểu mẫu `sample-valid.docx` (945 B) | FR-VII-04 | ✅ PASS | Mã `BM-20260429-001`, kích thước hiển thị đúng |
| S4 | Preview + Tải về biểu mẫu | FR-VII-04 | ⚠️ PARTIAL | UI flow OK; **content fail do MinIO config (Critical)** |
| S5 | Công khai thư mục → Cổng PLQG | FR-VII-03 | ⚠️ PARTIAL | Status NHAP→CONG_KHAI OK, **sync Cổng PLQG → "Lỗi đồng bộ" (High)** |
| S6 | Search keyword "SMOKE" | FR-VII-02 | ✅ PASS | 1/1 result, URL `?keyword=SMOKE&page=1` |
| S7 | Tạo HĐ tư vấn `SMOKE-HDTV-FR09` | FR-VII-08 | ⚠️ PARTIAL | Tạo OK, **ngày lệch -1 do timezone (Medium)** |
| S8 | Cleanup + Report | — | ✅ PASS | Skip cleanup (data smoke giữ làm chứng, không block) |

**Smoke verdict:** **CONDITIONAL PASS** — 8/8 bước UI flow chạy được, nhưng 1 Critical + 1 High chặn các flow downstream (preview/download và sync Cổng PLQG). Khuyến nghị **fix BUG-002 (MinIO) trước khi viết detail test cho FR-VII-03/04**.

---

## 2. Bugs phát hiện

### BUG-FR09-002 — CRITICAL — MinIO presigned URL trỏ `localhost:9000` không reachable

- **Triệu chứng:** Click "Xem trước" hoặc "Tải về" trên biểu mẫu → API `GET /api/v1/bieu-maus/{uuid}/preview` (resp. `/download`) trả 302 redirect tới `http://localhost:9000/htpldn-files-dev/...?X-Amz-...` → browser fail `net::ERR_CONNECTION_REFUSED`.
- **Network evidence:**
  ```
  reqid=196 GET /api/v1/bieu-maus/8bfa12ab-.../preview → 302
  reqid=197 GET http://localhost:9000/htpldn-files-dev/... → ERR_CONNECTION_REFUSED
  ```
- **Console:** 2× `[error] Failed to load resource: net::ERR_CONNECTION_REFUSED`.
- **Root cause:** MinIO endpoint hard-code `localhost:9000` trong presigned URL. Khi user truy cập từ external host `103.172.236.130:3000`, browser đi tìm `localhost:9000` ở chính máy user → không có MinIO → fail.
- **Impact:** Toàn bộ FR-VII-04 preview + tải về của TẤT CẢ biểu mẫu KHÔNG hoạt động ngoài server. Cũng ảnh hưởng FR-VII-03 (sync Cổng PLQG nếu Cổng cũng phải fetch URL này) và FR-VII-08 (file HĐ tư vấn).
- **Fix gợi ý:** đổi `MINIO_PUBLIC_ENDPOINT=http://103.172.236.130:9000` (hoặc reverse proxy `/files/*`) trong config backend.
- **Evidence:** `screenshots/s4-preview-not-supported.png`

### BUG-FR09-005 — HIGH — Sync Cổng PLQG fail

- **Triệu chứng:** Sau khi click "Công khai" thư mục `SMOKE-TM-FR09`: toast "Đang đồng bộ", trạng thái sync ban đầu = "Đang đồng bộ" → sau ~10s chuyển "Lỗi đồng bộ". Tất cả 4 thư mục seed có sẵn cũng đều "Lỗi đồng bộ" — pattern chung.
- **SRS ref:** FR-VII-03 Step 4 "Gọi API trực tiếp → Cổng PLQG đẩy thư mục + biểu mẫu" (BR-FLOW-07).
- **Root cause candidate:** (a) Cổng PLQG mock chưa cấu hình trong test env, hoặc (b) outbound API key/cert chưa setup, hoặc (c) liên quan BUG-002 nếu Cổng PLQG nhận presigned URL `localhost:9000` cũng fail.
- **Impact:** FR-VII-03 publish + FR-VII-07 share-via-API cả 2 không hoạt động end-to-end. Detail test 2 FR này chỉ verify UI/state-machine, không xác nhận được integration.
- **Evidence:** `screenshots/s5-publish-success.png`

### BUG-FR09-001 — MEDIUM — Preview `.docx` không convert PDF

- **Triệu chứng:** Modal "Xem trước biểu mẫu" hiện thông báo *"Xem trước không hỗ trợ định dạng này. Vui lòng tải về để xem nội dung file Word hoặc Excel."*
- **SRS ref:** FR-VII-04 Processing — Preview Step 2: *"Nếu doc/docx: chuyển đổi sang PDF preview"*. Step 3 cho xls/xlsx: bảng read-only.
- **Lưu ý:** Có thể là frontend fallback khi BUG-002 làm fetch fail. Cần verify lại sau khi fix MinIO. Nếu vẫn cùng message → đúng là feature gap (không có service convert PDF).
- **Severity:** Medium (graceful degradation OK nhưng lệch spec).

### BUG-FR09-003 — MEDIUM — Cột "Số biểu mẫu" luôn = 0

- **Triệu chứng:** Bảng SCR-VII-01 cột "Số biểu mẫu" hiển thị `0` cho **tất cả 5 thư mục** (kể cả 4 seed có biểu mẫu thực sự + thư mục SMOKE đã upload 1 BM).
- **SRS ref:** FR-VII-01 Outputs #4 `so_bieu_mau | number | auto đếm`.
- **Root cause candidate:** Backend không count `BIEU_MAU` per `THU_MUC` (missing JOIN+COUNT trong response thư mục).
- **Impact:** Cản trở UX (CB NV không biết thư mục nào rỗng). Liên quan logic xóa thư mục (BR FR-VII-01 Step 1: kiểm tra rỗng) — nếu count sai có thể cho xóa nhầm.

### BUG-FR09-004 — MEDIUM — Date offset -1 ngày (timezone)

- **Triệu chứng:** Tạo HĐ tư vấn chọn date range `29/04/2026 - 29/05/2026` qua picker. List sau đó hiển thị `28/04/2026 - 28/05/2026`. Ngày lệch -1.
- **Root cause candidate:** Backend lưu UTC, frontend gửi local Asia/Saigon (UTC+7). Không xử lý đúng startOfDay.
- **Impact:** Toàn bộ ngày trong HĐ tư vấn bị lệch — sai pháp lý. Có thể ảnh hưởng các module khác dùng date range.
- **Test thêm:** Verify lại ngày thư mục/biểu mẫu, ngày phát hành HĐ.

---

## 3. Spec mismatches / Observations (chờ PO confirm)

| ID | Mô tả | SRS ref | Đề xuất |
|---|---|---|---|
| OBS-FR09-01 | Spinbutton "Thứ tự hiển thị" trong form thư mục: `valuemin="1"` nhưng default `value="0"` — invalid initial state | SCR-VII-01 #18 | App fix default = 1 hoặc bỏ min |
| OBS-FR09-02 | Form HĐ tư vấn có **Bên A** + **Bên B** là `textbox` free-text. SRS FR-VII-08 Inputs #3 yêu cầu `tu_van_vien_id (identifier, required, FK→TU_VAN_VIEN)` — phải là Select | FR-VII-08 Inputs | PO confirm: free-text hay link TVV? |
| OBS-FR09-03 | App enum trạng thái HĐ = `DANG_THUC_HIEN/HOAN_THANH/HUY/TAM_DUNG` (theo entity 3.4.3.13). SRS FR-VII-08 Inputs #9 = `NHAP/HIEU_LUC/HET_HAN/HUY`. **Mâu thuẫn nội bộ SRS** | FR-VII-08 vs §3.4.3.13 | PO chốt enum chuẩn |
| OBS-FR09-04 | App có **Mốc tiến độ** + **Thanh toán giai đoạn** trong form HĐ. SRS FR-VII-08 Inputs không nêu (entity có `moc_tien_do`/`thanh_toan_giai_doan` JSON). Spec thiếu | FR-VII-08 Inputs | Bổ sung spec field |
| OBS-FR09-05 | "Spec FR-VII-08 nói: *Không có SCR riêng trong spec v2*" nhưng app có UI đầy đủ tại `/hop-dong-tv/danh-sach` + `/hop-dong-tv/tao-moi` | FR-VII-08 Màn hình | Update SRS |

---

## 4. Phương pháp đã áp dụng

- **Tool:** Chrome DevTools MCP, headless + isolated, viewport 1440×900
- **Pattern:** `take_snapshot` → `uid` → `click/fill/upload_file` (Ant Design combobox click `StaticText` option). Memory-confirmed pattern từ FR-07
- **Network observation:** `list_network_requests` filter xhr/fetch/document để xác nhận API calls + redirect chain → bắt được BUG-002
- **Console:** `list_console_messages` filter `error` → 2 ERR_CONNECTION_REFUSED khớp network finding
- **Evidence:** 4 screenshots tại `screenshots/`
- **Dummy files:** 3 file `.docx` minimal-valid (945B, 3 zip entries: `[Content_Types].xml`, `_rels/.rels`, `word/document.xml`) + 1 `invalid.txt` tại `artifacts/`

---

## 5. Khuyến nghị Detail Testing

### Phải fix trước (block detail)
1. **BUG-002 (MinIO)** — fix endpoint trước khi test FR-VII-04 preview/download chi tiết, FR-VII-08 file HĐ.
2. **BUG-005 (Cổng PLQG sync)** — confirm Cổng PLQG mock + outbound config trước khi test FR-VII-03 + FR-VII-07.

### Có thể detail ngay (không block)
- **FR-VII-01** Tạo/sửa/xóa thư mục — toàn bộ CRUD + validation (E1-E4) UI testable.
- **FR-VII-02** Search thư mục — full filter combo + BVA date range.
- **FR-VII-04 — phần CRUD + validate** (loại trừ preview/download): tên, lĩnh vực, file format/size validate, soft delete.
- **FR-VII-05** Search biểu mẫu — keyword + filter combo.
- **FR-VII-06** Bulk import 50 file (cần fix BUG-002 nếu test full e2e với download check).
- **FR-VII-08** CRUD HĐ tư vấn — focus mâu thuẫn enum + date offset (track BUG-004 + OBS-03).

### Nên skip / fixme cho lần này
- **FR-VII-03 publish flow E2E** (chờ Cổng PLQG OK)
- **FR-VII-04 preview convert PDF** (chờ BUG-001 + xác nhận có service convert hay không)
- **FR-VII-07 API mTLS** (test bằng API client + cert riêng, không qua MCP)

### Open questions cần PO/BA chốt trước khi viết detail
1. Form HĐ tư vấn: Bên B free-text hay link TVV (OBS-02)?
2. Enum trạng thái HĐ chuẩn là gì (OBS-03)?
3. Có service convert doc→PDF không, hay accept fallback "tải về" (BUG-001)?
4. Cổng PLQG mock có sẵn trong test env không (BUG-005)?

---

## 6. Test artifacts

```
output/smoke-fr09/
├── smoke-fr09-2026-04-29.md          ← report này
├── artifacts/
│   ├── sample-valid.docx              (945 B, 3 zip entries hợp lệ)
│   ├── sample-valid-2.docx
│   ├── sample-valid-3.docx
│   └── invalid.txt                    (67 B, dùng cho negative test)
└── screenshots/
    ├── s1-dashboard.png
    ├── s2-thu-muc-created.png
    ├── s3-bieu-mau-created.png
    ├── s4-preview-not-supported.png
    ├── s5-publish-success.png
    └── s7-hdtv-created.png
```

**Smoke data left in env (không cleanup):**
- Thư mục `SMOKE-TM-FR09-20260429` (id `1881a418-64e8-4b05-886f-09b8f97d1796`, status CONG_KHAI)
- Biểu mẫu `BM-20260429-001 SMOKE-BM-Sample-Valid` (id `8bfa12ab-4b16-46b3-a279-89293a3891d9`)
- HĐ tư vấn `HDTV-20260429-0001 SMOKE-HDTV-FR09-20260429`

Cleanup deferred — data làm chứng cứ smoke + không block test khác (entity khác don_vi).
