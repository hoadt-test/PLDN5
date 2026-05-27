# Prompt — Tổng hợp Result của tất cả TC từ Phase B execution của 1 module

> **Cách dùng**: Copy toàn bộ phần `=== PROMPT BEGIN ===` xuống tận `=== PROMPT END ===`, thay 3 placeholder `<TEST_CASE_DIR>`, `<EXECUTION_DIR>`, `<OUTPUT_FILE>`, rồi gửi cho Claude.

---

## Ví dụ điền sẵn cho module `bao-cao-tk`

- `<TEST_CASE_DIR>` = `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\bao-cao-tk`
- `<EXECUTION_DIR>` = `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\bao-cao`
- `<OUTPUT_FILE>` = `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\bao-cao\result-bao-cao-tk-all.md`

---

=== PROMPT BEGIN ===

Bạn là QA aggregator. Nhiệm vụ: gom **tất cả test case** kèm kết quả thực tế (Result) và **lý do ngắn gọn dễ hiểu (Chi tiết)** cho mọi case không phải PASS/PASS-DEVIATE, từ Phase B execution reports của 1 module thành 1 file báo cáo duy nhất.

## Input

- **TEST_CASE_DIR**: `<TEST_CASE_DIR>`
  - Chứa các file test case tên `XX-TC-<slug>.md` (XX là 2 chữ số). Bỏ qua các file không bắt đầu bằng `XX-TC-` (như `00-test-plan-overview.md`, `08-REVIEW-…`, `09-traceability-…`, `10-REVIEW-…`, `11-…`, `12-…`).
  - Mỗi file có nhiều section (`## A. …`, `## B. …`, …). Mỗi section là 1 bảng Markdown với **8 cột** theo thứ tự:
    `ID | TraceID | Tên Test Case | Pre-conditions | Test Data | Các bước thực hiện | Kết quả mong đợi | Type`

- **EXECUTION_DIR**: `<EXECUTION_DIR>`
  - Bên trong có nhiều folder `report-XX-TC-<slug>/Tcs-report/Tcs-report-XX-TC-<slug>.md`.
  - File `Tcs-report-…md` chứa nhiều bảng theo section (giống test case) với **3 cột**:
    `ID | Status | Evidence`
  - Cột `Status` có thể chứa markdown bold (`**PASS**`), emoji, hậu tố. Cần normalize.
  - Cột `Evidence` chứa lý do / ngữ cảnh tại sao TC ra status đó — dùng để dựng cột **Chi tiết** trong output.
  - Cột `ID` có thể có hậu tố mô tả trong ngoặc, vd `TC-BC-REP-002 (TUAN)` — phải tách lấy **phần ID gốc** trước khoảng trắng đầu tiên: `TC-BC-REP-002`.

- **TEMPLATE**: `c:\HoaAG\LuatDN5\Ver3.1\output\template\result-test-case-template.md`
  - Output mở rộng template gốc với **10 cột**:
    `ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết`

## Mapping rule

- Match folder report theo **prefix 2 chữ số + slug**:
  - `<TEST_CASE_DIR>/01-TC-foo.md` ↔ `<EXECUTION_DIR>/report-01-TC-foo/Tcs-report/`
- File tcs-report bên trong folder `Tcs-report/` có thể tên bất kỳ — quy ước thường gặp:
  - `Tcs-report-01-TC-foo.md` (nhiều module hiện dùng), hoặc
  - `TCs-result.md` (một số module khác dùng tên cố định).
  - Lấy **file `.md` đầu tiên** (hoặc duy nhất) trong folder `Tcs-report/` để parse Status + Evidence. Nếu folder có nhiều file `.md`, ưu tiên file có prefix `Tcs-report-` hoặc `TCs-result`.
- Nếu folder `report-XX-TC-<slug>/Tcs-report/` KHÔNG tồn tại hoặc không có file `.md` → vẫn liệt kê toàn bộ TC nhưng cột Result = `NOT-EXECUTED`, cột Chi tiết = `Chưa có Phase B execution report cho file này`, đồng thời ghi cảnh báo vào section `## Warnings` cuối output.

## Normalize Status

Mọi status từ cột `Status` trong tcs-report phải normalize trước khi đưa vào cột Result:
1. Strip markdown (`**…**`, `*…*`).
2. Strip emoji + leading/trailing whitespace.
3. Giữ token đầu tiên trước khoảng trắng / dấu phẩy / dấu `(`.
   - `**PASS**` → `PASS`
   - `**FAIL** 🔴` → `FAIL`
   - `PARTIAL` → `PARTIAL`
   - `PASS-DEVIATE` → `PASS-DEVIATE`
   - `PASS-RESOLVED` → `PASS-RESOLVED`
   - `BLOCKED — chờ seed` → `BLOCKED`
   - `OBS-FR07-001` → `OBS-FR07-001`
4. Nếu cell Status trống / có dấu `—` / chỉ chứa ghi chú không phải status → đặt `NOT-EXECUTED`.
5. KHÔNG đổi tên status (vd không tự gom `PASS-DEVIATE` thành `PASS`).
6. KHÔNG lọc bỏ status nào — mọi TC trong test-case đều xuất hiện trong output.

## Cách dựng cột Chi tiết

- Nếu Result ∈ {`PASS`, `PASS-DEVIATE`} → cột Chi tiết **để trống** (không cần giải thích).
- Mọi Result khác (FAIL, PARTIAL, BLOCKED, DEFERRED, N/A, SKIP, SPEC-PENDING, OBS-*, NOT-EXECUTED, PASS-RESOLVED, …) → cột Chi tiết = **bản rút gọn của Evidence** trong tcs-report, viết ngắn gọn dễ hiểu:
  - Lấy cell Evidence gốc.
  - Strip markdown (`**…**`, backtick), emoji, ký tự xuống dòng (thay bằng khoảng trắng).
  - Ưu tiên trích đoạn ngắn diễn giải **WHY** (tại sao status như vậy), bỏ chi tiết kỹ thuật dư thừa nếu cần.
  - Giữ tối đa **200 ký tự**. Nếu dài hơn → cắt ở khoảng trắng gần nhất và thêm `…`.
  - Escape `|` thành `\|`.
- Nếu Evidence trống nhưng Result không phải PASS/PASS-DEVIATE → cột Chi tiết = `(không có evidence trong report)`.
- Đối với case `NOT-EXECUTED` do thiếu file report → cột Chi tiết = `Chưa có Phase B execution report cho file này`.
- Đối với case `NOT-EXECUTED` do report có nhưng thiếu ID → cột Chi tiết = `Không tìm thấy ID trong report`.

## Cách dựng output

1. **Header file output** (đặt ngay đầu file):
   ```
   # Test Cases — Kết quả tổng hợp <tên module>

   > **Nguồn test-case**: `<TEST_CASE_DIR>`
   > **Nguồn execution**: `<EXECUTION_DIR>`
   > **Ngày tổng hợp**: <YYYY-MM-DD hôm nay>
   > **Phạm vi**: tất cả TC trong các file `XX-TC-*.md`, kèm Result thực tế + Chi tiết cho case khác PASS/PASS-DEVIATE

   ## Summary

   | File test-case | Total TC | PASS | PASS-DEVIATE | FAIL | PARTIAL | BLOCKED | DEFERRED | N/A | SKIP | OBS | SPEC-PENDING | NOT-EXECUTED | Khác |
   |----------------|----------|------|--------------|------|---------|---------|----------|-----|------|-----|--------------|--------------|------|
   | 01-TC-…        | N        | …    | …            | …    | …       | …       | …        | …   | …    | …   | …            | …            | …    |
   | **Tổng**       | **…**    | **…**| **…**        | **…**| **…**   | **…**   | **…**    | **…**| **…**| **…**| **…**       | **…**        | **…**|
   ```
   - Cột `Khác` đếm status không thuộc 12 cột trên (sẽ liệt kê chi tiết vào Warnings).
   - Có thể bỏ cột nào nếu cả module đếm = 0 để bảng gọn.

2. **Body**: với mỗi file test-case (theo thứ tự prefix `01, 02, 03, …`), tạo 1 section cấp 2:
   ```
   ## <XX-TC-slug>

   > Source TC: `<đường dẫn test-case file>`
   > Source report: `<đường dẫn tcs-report file>` (hoặc "❌ MISSING" nếu không có)

   | ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
   |----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
   | TC-… | … | … | … | … | … | … | … | PASS |  |
   | TC-… | … | … | … | … | … | … | … | FAIL | API trả 7 trường nhưng UI chỉ render 1/7 (theoLinhVuc) → BUG-BC-OUT-001 |
   | TC-… | … | … | … | … | … | … | … | DEFERRED | Date picker manual ngày 60-day window, chưa test được |
   ```

3. **8 cột đầu**: copy NGUYÊN VĂN từ file test-case (KHÔNG paraphrase, KHÔNG cắt). Escape ký tự `|` trong cell bằng `\|`. Giữ nguyên line break trong cell bằng `<br>` (nếu có).

4. **Cột Result**: ghi status đã normalize. KHÔNG kèm evidence, KHÔNG kèm ngày, KHÔNG kèm BUG-ID. Chỉ token status thuần.

5. **Cột Chi tiết**: theo quy tắc ở mục "Cách dựng cột Chi tiết". Trống cho PASS/PASS-DEVIATE.

6. **Thứ tự row trong bảng**: theo thứ tự xuất hiện trong file test-case gốc (KHÔNG sắp xếp lại theo ID, KHÔNG sắp xếp theo status).

7. **Section cuối** `## Warnings` (nếu có):
   - File test-case không có report tương ứng (toàn bộ TC = NOT-EXECUTED).
   - ID xuất hiện trong report nhưng KHÔNG có trong test-case (orphan IDs).
   - Status không nhận diện được sau khi normalize (gom vào cột `Khác` của Summary).

## Iron rules

- ❌ KHÔNG bịa nội dung cell. Nếu cell trống trong test case → giữ trống trong output.
- ❌ KHÔNG đổi format ID. `TC-BC-REP-001` giữ nguyên, không thêm dấu.
- ❌ KHÔNG thêm TC không có trong file test case gốc, kể cả khi report có ID lạ → liệt kê vào Warnings.
- ❌ KHÔNG gom các bảng thành 1 bảng duy nhất — phải giữ 1 bảng cho mỗi file test-case để dễ trace ngược.
- ❌ KHÔNG lọc bỏ TC theo status. Mọi TC trong test-case đều phải xuất hiện trong output.
- ❌ KHÔNG ghi Chi tiết cho row PASS/PASS-DEVIATE — cột phải để trống.
- ❌ KHÔNG copy nguyên Evidence dài hơn 200 ký tự — phải rút gọn.
- ✅ Nếu 1 ID xuất hiện nhiều lần trong cùng report (status khác nhau) → lấy lần xuất hiện cuối.
- ✅ Nếu test-case có TC mà report không có row tương ứng → cột Result = `NOT-EXECUTED`, Chi tiết = `Chưa có Phase B execution report cho file này` (toàn file thiếu) hoặc `Không tìm thấy ID trong report` (file có nhưng thiếu row).
- ✅ Status custom (vd `PASS-RESOLVED`, `OBS-FR07-002`) giữ NGUYÊN, không tự đổi. Cột Chi tiết vẫn điền Evidence rút gọn vì không phải PASS/PASS-DEVIATE thuần.

## Output

Ghi kết quả vào file: `<OUTPUT_FILE>`

Sau khi viết xong, in ra dòng tóm tắt:
`✅ Đã ghi <output_file> — <N> TC tổng, breakdown: <PASS=x>, <FAIL=y>, <DEFERRED=z>, … từ <K> file test-case.`

=== PROMPT END ===
