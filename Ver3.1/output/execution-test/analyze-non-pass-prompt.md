# PROMPT — Phân tích TC chưa PASS toàn 16 module + Trích yêu cầu seed data gửi Dev

> **Mục đích**: quét toàn bộ 16 file `result-[module]-all.md`, lọc các TC có Result ∈ `{PARTIAL, BLOCKED, DEFERRED, N/A, SKIP, SPEC-PENDING, NOT-EXECUTED}`, phân loại nguyên nhân, và bóc tách **những case cần seed data** thành 1 file gửi Dev.
>
> **Cách dùng**: copy toàn bộ nội dung phía dưới dấu `---` paste vào Claude (chat mới hoặc resume task) là chạy được.

---

## NHIỆM VỤ

Bạn đang trợ giúp QA Automation Lead phân tích kết quả Phase B 16 module FR. Hãy thực hiện đúng theo các yêu cầu dưới đây — **không thêm scope, không sinh SQL**.

### 1. INPUT — Quét đúng 16 file sau

Đường dẫn gốc: `C:\HoaAG\LuatDN5\Ver3.1\output\execution-test\`

| # | Module | File path |
|---|--------|-----------|
| 1 | Báo cáo Thống kê (FR-11) | `bao-cao\result-bao-cao-all.md` |
| 2 | Biểu mẫu (FR-09) | `bieu-mau\result-bieu-mau-all.md` |
| 3 | Chi trả (FR-06) | `chi-tra\result-chi-tra-all.md` |
| 4 | Chuyên gia / TVV (FR-04) | `chuyen-gia-tu-van-vien\result-chuyen-gia-tu-van-vien-all.md` |
| 5 | CT HTPLDN GĐ1 (FR-15 W2.4) | `ct-htpldn-gd1\result-ct-htpldn-gd1-all.md` |
| 6 | CT HTPLDN GĐ2 (FR-15 W5.1) | `ct-htpldn-gd2\result-ct-htpldn-gd2-all.md` |
| 7 | Đánh giá hiệu quả (FR-08) | `danh-gia\result-danh-gia-all.md` |
| 8 | Đào tạo (FR-03) | `dao-tao\result-dao-tao-all.md` |
| 9 | Dashboard (FR-01) | `dashboard\result-dashboard-all.md` |
| 10 | Hỏi đáp (FR-02) | `hoi-dap\result-hoi-dap-all.md` |
| 11 | Hợp đồng TV (FR-14) | `hop-dong-tv\result-hop-dong-tv-all.md` |
| 12 | QTHT (FR-10) | `QTHT\result-QTHT-all.md` |
| 13 | Quản lý DN (FR-07) | `quan-ly-doanh-nghiep\result-quan-ly-doanh-nghiep-all.md` |
| 14 | TV chuyên sâu (FR-12) | `tv-chuyen-sau\result-tv-chuyen-sau-all.md` |
| 15 | TV nhanh (FR-13) | `tv-nhanh\result-tv-nhanh-all.md` |
| 16 | Vụ việc (FR-05) | `vu-viec\result-vu-viec-all.md` |

> Mỗi file có cấu trúc: 1 Summary table + nhiều section per file TC gốc, mỗi section có **bảng TC** với các cột `ID | TraceID | Tên | Pre-conditions | Test Data | Steps | Expected | Type | Result | Chi tiết`.

### 2. SCOPE — Status cần phân tích

Chỉ giữ TC có **Result** thuộc một trong các giá trị sau (case-insensitive, kể cả biến thể):

- `PARTIAL`
- `BLOCKED`
- `DEFERRED`
- `N/A`
- `SKIP` / `SKIPPED`
- `SPEC-PENDING` / `SPEC-CLARIFY` / `SPEC_PENDING`
- `NOT-EXECUTED` / `NOT_EXECUTED`

Bỏ qua `PASS`, `PASS-DEVIATE`, `PASS-RESOLVED`, `FAIL` (FAIL đã thuộc luồng bug tracking khác).

### 3. PHÂN LOẠI NGUYÊN NHÂN (CATEGORY)

Đọc cột **`Chi tiết`** (và `Pre-conditions` nếu cần) để gán đúng 1 trong các nhãn:

| Mã | Nhãn | Dấu hiệu nhận biết |
|----|------|---------------------|
| **DATA-GAP** | Thiếu seed data trong DB | "Cần seed...", "Env không có...", "data RỖNG", "0 record", "Env chỉ có N", "không có HSCT/VV/HD/KH..." |
| **STATE-SEED** | Thiếu record ở trạng thái cụ thể | "Cần state X", "Block by cascade", "Chờ HOAN_THANH/DA_DUYET/CHO_PHE_DUYET..." |
| **DEV-MISSING** | Backend/Frontend chưa làm | "Endpoint missing", "BE chưa impl", "UI chưa render", "Chức năng đang phát triển" |
| **SPEC-PENDING** | Chờ BA chốt spec | "SPEC-CLARIFY-...", "pending BA", "spec mâu thuẫn", "behavior pending" |
| **CHAIN-DEP** | Phụ thuộc TC/module khác | "Block by W3.2", "Same bug pattern", "Block bởi BUG-XXX", "Cascade" |
| **ENV-LIMIT** | Hạn chế môi trường test | "Manual injection", "BE inject", "Headless không trigger", "Network slow simulate", "Đóng tab", "Date picker manual" |
| **PERM-MULTI** | Cần nhiều role để verify | "Multi-role test", "Cần qtht/NHT/CG khác", "Cross-role", "Deferred role tests" |
| **TOOL-LIMIT** | Hạn chế tool QA | "Network throttling N/A", "PDF font inspect binary", "File binary verify", "MCP tool fail" |
| **OUT-OF-SCOPE** | Đã chốt loại khỏi scope | "v3.5 deprecate", "BA bỏ", "Out of scope", "Defer UC..." |

> Một TC có thể fit nhiều nhãn — chọn nhãn **chính** (cause root). Nhãn phụ ghi vào cột Note.

### 4. SOURCE PROCESS — Quy trình quét

Với từng file trong bảng 16 module:

1. Đọc Summary table → ghi nhận `Tổng TC / PASS / PARTIAL / DEFERRED / N/A / NOT-EXECUTED`.
2. Quét toàn bộ bảng TC detail của file.
3. Filter rows có Result ∈ scope (mục 2).
4. Với mỗi row giữ lại: trích `ID`, `TraceID`, `Result`, và 1 dòng tóm tắt nguyên nhân từ cột `Chi tiết` (≤25 từ).
5. Gán **CATEGORY** theo bảng mục 3.
6. Nếu CATEGORY ∈ `{DATA-GAP, STATE-SEED}` → đánh dấu **"NEED SEED"** + viết 1 dòng business spec cho seed (xem mục 6).

### 5. OUTPUT FILE 1 — Báo cáo tổng

**Path**: `C:\HoaAG\LuatDN5\Ver3.1\output\execution-test\analyze-non-pass-summary.md`

**Template**:

```markdown
# Báo cáo phân tích TC chưa PASS — Toàn 16 module FR

> Ngày tổng hợp: <YYYY-MM-DD>
> Phạm vi: Result ∈ {PARTIAL, BLOCKED, DEFERRED, N/A, SKIP, SPEC-PENDING, NOT-EXECUTED}
> Tổng TC quét: <N> / Tổng TC non-PASS: <M> / Cần seed data: <K>

## 1. Bảng tổng hợp 16 module

| # | Module | Total TC | Non-PASS | DATA-GAP | STATE-SEED | DEV-MISSING | SPEC-PENDING | CHAIN-DEP | ENV-LIMIT | PERM-MULTI | TOOL-LIMIT | OUT-OF-SCOPE | NEED-SEED |
|---|--------|----------|----------|----------|------------|-------------|--------------|-----------|-----------|------------|------------|--------------|-----------|
| 1 | Báo cáo TK | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... | ... |
| ... |

## 2. Chi tiết per module

### 2.1. Báo cáo TK (FR-11)

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-BC-REP-002 | FR-IX-01/TPL.Input#1 | DEFERRED | ENV-LIMIT | Date picker manual cho kỳ TUAN auto-fill | — | — |
| TC-BC-REP-022 | FR-IX-01/E3 INF-RPT-01 | DEFERRED | DATA-GAP | Cần seed kỳ KHOANG 0 record HD | ✅ | SEED-BC-001 |
| ... |

(lặp cho 16 module)

## 3. Tổng kết theo Category

| Category | Count | Top 3 module ảnh hưởng |
|----------|-------|------------------------|
| DATA-GAP | ... | ... |
| STATE-SEED | ... | ... |
| ... |

## 4. Action items đề xuất

- **Cho Dev**: file `seed-request-to-dev.md` (xem mục 5) — <K> seed items
- **Cho BA**: <N> SPEC-PENDING items cần chốt — list nhóm theo module
- **Cho DevOps**: <M> ENV-LIMIT items có thể tự fix (test fixture inject, network throttle stub)
- **Cho QA**: <P> TOOL-LIMIT items cân nhắc đổi tool / chấp nhận manual verify
```

### 6. OUTPUT FILE 2 — Seed request gửi Dev

**Path**: `C:\HoaAG\LuatDN5\Ver3.1\output\execution-test\seed-request-to-dev.md`

**Constraints**:
- **CHỈ business spec** (entity / state / số lượng / role binding / ràng buộc nghiệp vụ).
- **TUYỆT ĐỐI KHÔNG** sinh SQL INSERT statement, không đoán column name.
- Mỗi seed item có ID riêng `SEED-<MODULE>-<NNN>` để Dev tick-off.
- Gom theo module, không trộn cross-module.

**Template**:

```markdown
# Seed Data Request gửi Dev — 16 module FR

> Người yêu cầu: QA Automation Lead
> Ngày: <YYYY-MM-DD>
> Tổng seed items: <K>
> Ref: `analyze-non-pass-summary.md` cột "Seed ref"

## Cách đọc

Mỗi seed item gồm:
- **ID**: mã tra cứu (Dev báo done bằng ID này)
- **Entity**: bảng / domain object cần insert
- **State**: trạng thái nghiệp vụ (giá trị enum)
- **Số lượng**: tối thiểu / chính xác
- **Role binding**: ai sở hữu / scope đơn vị nào
- **Ràng buộc**: BR / FK / business invariant cần thỏa
- **Block TC**: TC ID đang chờ seed này
- **Acceptance**: cách QA verify sau khi Dev seed xong

---

## 1. Báo cáo TK (FR-11)

### SEED-BC-001 — HOI_DAP kỳ KHOANG 0 record để test INF-RPT-01

- **Entity**: `HOI_DAP`
- **State**: bất kỳ
- **Số lượng**: cần 1 kỳ KHOANG (ví dụ 01/06/2025 → 30/06/2025) **không có** HOI_DAP nào
- **Role binding**: scope toàn quốc cho cb_nv_tw_01
- **Ràng buộc**: không có HOI_DAP nào created_at trong khoảng
- **Block TC**: TC-BC-REP-022, TC-BC-REP-042
- **Acceptance**: cb_nv_tw_01 chạy BC FR-IX-01 kỳ KHOANG 01/06/2025-30/06/2025 → trả empty state INF-RPT-01

### SEED-BC-002 — HOI_DAP lĩnh vực "Dân sự" + "Hình sự"
- **Entity**: `HOI_DAP` + FK `linh_vuc_id` trỏ DM lĩnh vực
- **State**: DA_DUYET, mix DA_TRA_LOI / CHO_TRA_LOI
- **Số lượng**: ≥5 cho "Dân sự" + ≥5 cho "Hình sự" (env hiện chỉ có Lao động/DN/Đất đai/SHTT/Đầu tư)
- **Role binding**: scope toàn quốc
- **Ràng buộc**: cùng kỳ THANG hiện tại
- **Block TC**: TC-BC-REP-060, TC-BC-REP-061, TC-BC-REP-062
- **Acceptance**: dropdown "Lĩnh vực PL" có 2 option mới + BC filter ra đúng count

### SEED-BC-003 — ...

(lặp cho mọi NEED-SEED của module này)

---

## 2. Vụ việc (FR-05)
...

(lặp cho 16 module)

---

## Phụ lục: Seed gom theo entity (cho Dev tối ưu)

> Nếu Dev muốn seed gộp theo bảng thay vì theo module, dùng bảng này.

| Entity | Số items | Module liên quan | Ghi chú |
|--------|----------|------------------|---------|
| HOI_DAP | ... | FR-02, FR-11 | ... |
| VU_VIEC | ... | FR-05, FR-08, FR-11 | ... |
| HSCT | ... | FR-06, FR-11 | ... |
| ... |
```

### 7. CONSTRAINTS & QUY TẮC

- **Ngôn ngữ**: Tiếng Việt cho mọi text, ID giữ nguyên format gốc.
- **Ngắn gọn**: cột Nguyên nhân ≤25 từ; mỗi seed item ≤8 dòng body.
- **Không bịa**: nếu cột `Chi tiết` rỗng, để Category = `UNKNOWN` + flag "cần review thủ công".
- **Không sinh SQL**: chỉ business spec. Dev tự viết SQL.
- **2-source verify khi cần**: nếu Acceptance yêu cầu BR cụ thể, cite SRS line trong cột Ràng buộc.
- **TC count phải khớp Summary table** trong file gốc (sanity check sau khi quét xong).
- **Khi gặp file lỗi đọc / missing**: log warning ở đầu File 1, KHÔNG abort.

### 8. ACCEPTANCE CHECKLIST trước khi báo done

- [ ] Đã đọc đủ 16 file `result-*-all.md`
- [ ] File 1 `analyze-non-pass-summary.md` có đủ Bảng tổng + 16 section chi tiết + Tổng kết Category + Action items
- [ ] File 2 `seed-request-to-dev.md` có đủ K seed items, mỗi item có 7 trường (ID/Entity/State/Số lượng/Role/Ràng buộc/Block TC/Acceptance)
- [ ] Phụ lục Seed gom theo entity đầy đủ
- [ ] Số "Cần seed data: K" trong File 1 = số seed items trong File 2
- [ ] Không có dòng SQL nào trong File 2
- [ ] Báo cáo user: path 2 file + 3 số chính (Total non-PASS / NEED-SEED / SPEC-PENDING)

---

## CÁCH GỌI PROMPT NÀY

**Chat mới**:
```
Đọc và thực thi đúng theo file C:\HoaAG\LuatDN5\Ver3.1\output\execution-test\analyze-non-pass-prompt.md
```

**Resume khi pause**:
```
Tiếp tục thực thi prompt analyze-non-pass theo file gốc, đang dở module thứ <N> (<tên module>)
```
