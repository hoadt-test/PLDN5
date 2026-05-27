# Prompt: Embed ảnh chụp màn INLINE vào file HDSD

> Prompt reusable cho mọi file Hướng dẫn sử dụng (HDSD) của hệ thống HTPLDN.
> Tự động chụp màn bằng Chrome DevTools MCP, encode base64 và embed inline vào file `.md`.
> File `.md` final tự chứa ảnh, không cần kèm folder ảnh ngoài.

---

## Cách sử dụng

Copy toàn bộ phần **"PROMPT GỬI CHO CLAUDE"** bên dưới, thay biến đầu vào, paste vào Claude Code:

- `{FILE_PATH}` — đường dẫn tuyệt đối file HDSD cần xử lý

Ví dụ:

```
{FILE_PATH} = c:/HoaAG/LuatDN5/Ver3.1/output/HDSD/huong-dan-doanh-nghiep.md
```

Role login Claude tự xác định, không cần user nhập:
- Suy role chính từ tên file (suffix `-doanh-nghiep` → DN, `-tvv` → TVV, ...).
- Marker login/đăng ký → chụp khi chưa đăng nhập (đã có rule).
- Marker cần role khác role chính → query NotebookLM (nguồn authoritative).
- Username cụ thể → lookup `users.csv`.

---

## PROMPT GỬI CHO CLAUDE

````markdown
Embed ảnh chụp màn INLINE vào file HDSD theo quy trình dưới đây.

## Input
- **File HDSD cần xử lý**: {FILE_PATH}

Role login do CHÍNH BẠN (Claude) tự xác định theo quy trình Bước 1-2 dưới đây. KHÔNG hỏi user về role.

## Môi trường cố định (KHÔNG đổi)
- **URL hệ thống**: http://103.172.236.130:3000/
- **OTP mặc định**: `666666` (hard-coded, bỏ qua MailHog)
- **Tài khoản test**: `c:/HoaAG/LuatDN5/Ver3.1/input/users.csv` — password chung `Secret@123`
- **NotebookLM nghiệp vụ** (query khi cần tra role/màn hình): notebook ID `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`
- **Viewport chuẩn**: 1920×1080 headless isolated
- **Tool browser**: BẮT BUỘC dùng `mcp__chrome-devtools__*`. KHÔNG fallback Playwright.
- **Ảnh PNG tạm**: lưu vào `%TEMP%/hdsd-screenshots/` để chụp + encode, xoá sau khi xong. KHÔNG tạo folder `images/` cạnh file `.md`.

## Quyết định cố định
- **Format embed**: inline base64 PNG fullPage. Cú pháp `![ẢNH-XX-YY — {mô tả gốc nguyên văn}](data:image/png;base64,...)`.
- **Alt text**: `ẢNH-XX-YY — {mô tả gốc nguyên văn lấy từ marker, bỏ dấu `**`}` — vừa search được vừa giữ caption.
- **Vị trí chèn (marker chụp được)**: **REPLACE TOÀN BỘ DÒNG MARKER** `📷 **[ẢNH-XX-YY]** {mô tả}` bằng dòng `![ẢNH-XX-YY — {mô tả}](data:image/png;base64,...)`. Không giữ song song marker text + ảnh — chỉ giữ ảnh.
- **Marker SKIP (chụp được không, hoặc ngoài hệ thống)**: GIỮ NGUYÊN marker line, **thêm inline tail-note italic** ngay cuối dòng theo cú pháp: `📷 **[ẢNH-XX-YY]** {mô tả}. ⏭️ *SKIP: {lý do cụ thể bằng tiếng Việt}.*` — ví dụ: `⏭️ *SKIP: màn hình thuộc Cổng Dịch vụ công, ngoài hệ thống HTPLDN.*` hoặc `⏭️ *SKIP: env không có khóa học state DANG_DIEN_RA — cần seed dữ liệu.*` hoặc `⏭️ *SKIP: module Tư vấn nhanh DN chưa có UI (404).*`

## Quy trình bắt buộc

### Bước 1 — Parse file HDSD
- Đọc toàn bộ `{FILE_PATH}`.
- Trích mọi marker pattern: `📷 **[ẢNH-{ROLE}-{ID}]** {mô tả}`.
- Với mỗi marker, đọc thêm context phía trên:
  - Comment truy vết: `<!-- Truy vết SRS: UCxx · FR-... · SCR-... · srs-...md -->`
  - Mục `#### Vào màn hình bằng cách nào`
  - Mục `#### Các bước thực hiện`
- Suy ra **role chính** từ tên file:
  | Suffix tên file | Role mặc định |
  |---|---|
  | `-doanh-nghiep` | DN |
  | `-can-bo-tw` | CB_NV_TW |
  | `-can-bo-dp` | CB_NV_DP |
  | `-tvv` | TVV |
  | `-cg` | CG |
  | `-ldpc` | LDPC |
  | `-qtht` | QTHT_01 |
  | `-bld-stp` | LD_STP |
  | `-nht` | NHT |
  | `-ba` | BA |

  Không khớp pattern nào → query NotebookLM `4dd0675e-...` với prompt:
  `File HDSD tên "{filename}" dành cho vai trò nào trong hệ thống HTPLDN? Trả lời role code chuẩn (vd DN, CB_NV_DP, TVV).`
  Lấy role trả về làm role chính. KHÔNG hỏi user.

### Bước 2 — Xác định role cho từng marker
Cho mỗi marker:
1. Mặc định = role chính của file.
2. **Ngoại lệ cần lật role hoặc skip**:
   - Màn login (UC121 / SCR-VIII-07) → chụp khi CHƯA đăng nhập.
   - Màn đăng ký (UC120) → chụp khi CHƯA đăng nhập.
   - Màn ngoài hệ thống (UC74 Cổng DVC, VNeID redirect) → **SKIP**, log lý do.
   - Màn role khác mới truy cập được → query NotebookLM:
     `Màn hình SCR-{SCR} / UC-{UC} do vai trò nào có quyền truy cập? Liệt kê role + URL màn hình.`
3. Map role → username từ `users.csv` (quick map có sẵn trong auto-memory `htpldn_credentials`).
4. NotebookLM cũng không trả lời được → fallback role chính, log OBS vào báo cáo cuối. KHÔNG pause hỏi user.

### Bước 3 — Setup browser
- `mcp__chrome-devtools__new_page` URL gốc.
- `resize_page 1920 1080`.
- Kiểm tra ready bằng `take_snapshot`.
- Lỗi "browser already running" lặp lại → BÁO user chạy `/mcp restart`, KHÔNG tự fix (đã có case trong auto-memory `feedback_chrome_devtools_mcp_recovery`).
- Login 1 lần cho role chính, giữ session qua `navigate_page`. Đổi role khi gặp marker cần role khác (logout → login lại).

### Bước 4 — Chụp ảnh từng marker (theo thứ tự xuất hiện trong file)
Cho mỗi marker:
1. Đảm bảo đang login đúng role (lật role nếu cần).
2. Navigate tới URL màn (suy từ "Vào màn hình bằng cách nào"; nếu chưa biết URL → query NotebookLM hoặc click thật qua menu).
3. `wait_for` element đặc trưng của màn để chắc đã load xong.
4. Nếu mô tả marker là MODAL/DIALOG → click nút mở modal trước khi chụp.
5. Nếu mô tả là form "đang điền dở" → fill vài field minh hoạ trước khi chụp.
6. `take_screenshot` filePath = `%TEMP%/hdsd-screenshots/{ẢNH-ID}.png`, `fullPage=true`, `format=png`.
7. `Read` file PNG vừa chụp để verify đúng UI (chống case chụp trắng/lệch — đã có case trong auto-memory `feedback_chrome_devtools_layout_screenshot`).
8. Log: marker ID | role login | URL | size PNG | status.

### Bước 5 — Base64-encode + embed INLINE vào file `.md`
Sau khi chụp xong **TẤT CẢ** marker mới sang Bước 5 (không xen kẽ).

**Bước 5.0 — Backup file gốc (BẮT BUỘC, trước khi edit):**
- Copy `{FILE_PATH}` thành `{FILE_PATH}.backup-{YYYYMMDD-HHmmss}.md` cạnh file gốc.
- PowerShell: `Copy-Item "{FILE_PATH}" "{FILE_PATH}.backup-$(Get-Date -Format 'yyyyMMdd-HHmmss').md"`
- Verify file backup tồn tại + size > 0 trước khi sang Bước 5.1.
- Log đường dẫn backup vào báo cáo cuối.

**Bước 5.1 — Embed từng marker (CHỤP ĐƯỢC):**
Cho mỗi PNG đã chụp:
1. Encode base64 bằng PowerShell (hoặc Python tương đương):
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("$env:TEMP\hdsd-screenshots\{ẢNH-ID}.png"))
   ```
2. Trích `{mô tả gốc nguyên văn}` từ marker — loại bỏ ký tự `**` trong markdown, giữ nguyên dấu câu cuối.
3. Dùng tool `Edit` để **REPLACE TOÀN BỘ DÒNG MARKER** bằng dòng `![...]()`:
   - **old_string**:
     ```
     📷 **[ẢNH-XX-YY]** {mô tả gốc nguyên văn từ file}
     ```
   - **new_string**:
     ```
     ![ẢNH-XX-YY — {mô tả gốc nguyên văn (đã strip **)}](data:image/png;base64,{BASE64_STRING})
     ```

   **KHÔNG giữ marker line song song với ảnh** — chỉ giữ dòng `![...]()`. Alt text giữ ID + mô tả để teammate đọc nguồn vẫn nhận diện được màn hình.

**Bước 5.2 — Đánh dấu marker SKIP:**
Với mỗi marker KHÔNG chụp được (UI chưa impl / env thiếu seed / ngoài hệ thống / không có quyền role hiện tại / màn hình lệch spec):
1. Tóm tắt lý do trong 1 câu tiếng Việt (≤ 100 ký tự), nêu cụ thể nguyên nhân (vd "env không có khóa học state DANG_DIEN_RA", "module chưa có UI 404", "Cổng DVC ngoài hệ thống", "DN role không có quyền truy cập 403").
2. Dùng tool `Edit` để **THÊM tail-note inline** sau dấu chấm cuối câu mô tả (giữ nguyên marker):
   - **old_string**:
     ```
     📷 **[ẢNH-XX-YY]** {mô tả gốc nguyên văn từ file}
     ```
   - **new_string**:
     ```
     📷 **[ẢNH-XX-YY]** {mô tả gốc nguyên văn từ file} ⏭️ *SKIP: {lý do cụ thể}.*
     ```

   Lý do phải gọn, không reference SRS ID dài, không xuống dòng, không dùng tag/emoji khác ngoài `⏭️`.

### Bước 6 — Cleanup + báo cáo
- Xoá thư mục tạm `%TEMP%/hdsd-screenshots/`.
- Đóng Chrome DevTools browser.
- In bảng tổng kết Markdown:

| ID marker | Role | URL | Size PNG | Status | Ghi chú |
|---|---|---|---|---|---|
| ẢNH-DN-UC120 | (no login) | `/dang-ky-dn` | 480KB | ✅ Embed | Form điền dở 3 trường |
| ẢNH-DN-UC74 | — | external | — | ⏭️ Skip | Cổng DVC ngoài hệ thống |
| ... | | | | | |

- Dòng cuối: tổng `{embed}/{tổng marker}`, file `.md` final size: `{X} MB`.
- Cảnh báo nếu file `.md` > 50MB.

## Nguyên tắc bắt buộc (KHÔNG vi phạm)
1. **Sweep toàn bộ marker, KHÔNG pause hỏi user về role** — role tự xác định qua tên file → NotebookLM → fallback.
2. **KHÔNG suy URL bừa** — verify qua UI click thật hoặc query NotebookLM. Không probe path từ tên SCR.
3. **Bug UI / màn lệch khi chụp** → log OBS vào báo cáo cuối, KHÔNG tự sửa code app.
4. **Chỉ edit file `.md` gốc**. Ảnh tạm phải xoá sau khi xong.
5. **Mỗi marker chụp 1 lần thành công duy nhất** — nếu chụp lỗi, retry tối đa 2 lần rồi log fail, không loop vô tận.
6. **Không thêm marker mới, không xoá marker cũ** — chỉ chèn ảnh dưới marker hiện có.
````

---

## Phụ lục: thông tin nghiệp vụ sẵn dùng

### A. Map role → URL màn hình thường gặp

| Role | Username mẫu | Menu chính |
|---|---|---|
| DN (doanh nghiệp) | `dn_test_01` (MST 10 số) | Hồ sơ DN / Tư vấn nhanh / Yêu cầu hỗ trợ / Đào tạo / Đánh giá TVV |
| CB_NV_DP (cán bộ Sở Tư pháp) | `cb_nv_dp_01` | Tiếp nhận / Xử lý vụ việc / Đào tạo / Chi trả |
| CB_NV_TW (cán bộ Bộ Tư pháp) | `cb_nv_tw_01` | Báo cáo TW / Quản lý mạng lưới / Cấu hình HT |
| TVV (tư vấn viên) | `tvv_01` | Vụ việc được phân công / Cập nhật KQ |
| CG (chuyên gia) | `ly_13` / `dinh_14` / `ngo_15` / `truong_16` / `mai_17` / `ho_18` | Tương tự TVV + tư vấn chuyên sâu |
| NHT (nhóm trưởng) | `nht_tc001_btp_tw` | Phân công / Duyệt kết quả |
| QTHT (quản trị HT) | `qtht_01` | Cấu hình HT / Danh mục / Vai trò / Nhật ký |
| LD_STP (LĐ Sở Tư pháp) | `ld_stp_01` | Phê duyệt cấp tỉnh |
| LDPC (LĐ phòng chuyên môn) | `ldpc_01` | Phê duyệt cấp phòng |

Toàn bộ password: `Secret@123`. OTP: `666666`.

### B. Marker ngoài hệ thống (mặc định SKIP)

| Marker mẫu | Lý do |
|---|---|
| `[ẢNH-DN-UC74]` | Form trên Cổng Dịch vụ công Bộ Tư pháp, ngoài HTPLDN. |
| Bất kỳ marker mô tả "VNeID" redirect | Trang VNeID là hệ thống ngoài. |

### C. Lưu ý kỹ thuật

- **Size file**: 17 marker fullPage PNG → file `.md` final ~15-40MB. GitHub render OK; VS Code preview OK; Typora/Obsidian có thể lag.
- **Cú pháp đúng**: `![alt](data:image/png;base64,XXXX)` — KHÔNG có space sau dấu phẩy, KHÔNG xuống dòng giữa base64 string.
- **Encoding**: nếu PowerShell trả về base64 có line break → strip bằng `-replace "`r`n",""` trước khi nhúng.
- **Backup khuyến nghị**: copy file `.md` gốc trước khi chạy (vd `huong-dan-doanh-nghiep.backup.md`).

---

## Phụ lục: ví dụ kết quả

### Ví dụ 1 — Marker chụp được (REPLACE marker bằng ảnh)

**Trước:**
```markdown
#### Các bước thực hiện

📷 **[ẢNH-DN-UC120]** Màn hình đăng ký tài khoản doanh nghiệp, đang điền dở thông tin.

1. Nhập **Mã số thuế** đủ 10 chữ số...
```

**Sau:**
```markdown
#### Các bước thực hiện

![ẢNH-DN-UC120 — Màn hình đăng ký tài khoản doanh nghiệp, đang điền dở thông tin.](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAB4AAAAQ4CAYAAA...)

1. Nhập **Mã số thuế** đủ 10 chữ số...
```

### Ví dụ 2 — Marker SKIP (giữ marker, thêm tail-note lý do)

**Trước:**
```markdown
#### Các bước thực hiện

📷 **[ẢNH-DN-UC74]** Biểu mẫu **Gửi đề nghị hỗ trợ chi phí** trên Cổng Dịch vụ công, có ô nội dung và khu vực tải tệp.

Đề nghị này được gửi qua **Cổng Dịch vụ công**:
```

**Sau:**
```markdown
#### Các bước thực hiện

📷 **[ẢNH-DN-UC74]** Biểu mẫu **Gửi đề nghị hỗ trợ chi phí** trên Cổng Dịch vụ công, có ô nội dung và khu vực tải tệp. ⏭️ *SKIP: màn hình thuộc Cổng Dịch vụ công của Bộ Tư pháp — ngoài hệ thống HTPLDN.*

Đề nghị này được gửi qua **Cổng Dịch vụ công**:
```

### Phân loại lý do SKIP thường gặp (để dùng làm mẫu tail-note)

| Loại | Tail-note mẫu |
|---|---|
| Màn hình ngoài hệ thống | `⏭️ *SKIP: màn hình thuộc {Cổng DVC / VNeID / ...} — ngoài hệ thống HTPLDN.*` |
| Module chưa có UI | `⏭️ *SKIP: module {tên} chưa có UI (404).*` |
| Role hiện tại không quyền | `⏭️ *SKIP: role {DN/CB/...} hiện tại không có quyền truy cập (403).*` |
| Env thiếu seed dữ liệu | `⏭️ *SKIP: env không có {khoá học DANG_DIEN_RA / VV state YEU_CAU_BO_SUNG / ...} — cần seed dữ liệu.*` |
| UI lệch spec | `⏭️ *SKIP: UI hiện tại lệch spec — {chi tiết ngắn}; log OBS riêng.*` |
