# Verify Bug Fix — W2.3 Biểu mẫu (FR-09) Phase B Round 2

> **Module:** FR-VII Biểu mẫu · **Tester:** cb_nv_tw_01 · **Ngày verify:** 2026-05-11
> **Nguồn bug:** [BUG-REPORT-2026-05-10.md](BUG-REPORT-2026-05-10.md) — dev báo fix
> **2-source verify:** SRS local + spec quote (NotebookLM session lookup không required vì re-verify)
> **Tool:** Chrome DevTools MCP — UI tooltip + fetch API direct
> **Tổng kết:** **6/6 BUG FIXED** ✅ — block ship XSS đã clear

## Tổng kết

| Bug ID | Severity | Block ship | Trạng thái | Bằng chứng |
|--------|----------|:----------:|:----------:|------------|
| BUG-BM-SEC-001 | **Critical** | ✅ | ✅ FIXED | XSS payload stripped → stored = "" |
| BUG-BM-FUNC-004 | Major | ⚠️ | ✅ FIXED | 422 + `code: ERR-BM-03` + msg spec exact |
| BUG-BM-FUNC-003 | Medium |  | ✅ FIXED | warning = `"WRN-CK-01: Thư mục đã ở trạng thái công khai"` |
| BUG-BM-FUNC-005 | Medium |  | ✅ FIXED | UI tooltip "Dung lượng tối đa: 5MB" |
| BUG-BM-FUNC-002 | Low |  | ✅ FIXED | msg exact spec "Thư mục chưa có biểu mẫu, không thể công khai" |
| BUG-BM-FUNC-001 | Low |  | ✅ FIXED | `code: ERR-TM-03` + Vietnamese msg "Tên thư mục tối đa 500 ký tự" |

→ Self-blocker XSS cleared. Có thể merge fix vào main, ship UAT.

---

## BUG-BM-SEC-001 — ✅ FIXED (Critical XSS)

### Test
```javascript
POST /api/v1/bieu-maus
Body: { moTaCongKhai: '<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>', ... }
```

### Response
- Status 201 (created — sanitize không block tạo BM)
- BM ID: `f7e95433-d14e-4cc0-91b9-218ca12d2d04`
- **`moTaCongKhai` stored value: `""` (empty)** — XSS payload đã bị strip hoàn toàn
- `containsScript: false` (regex `<script|onerror` không match)

### So sánh trước/sau
- Trước fix: stored nguyên văn `<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>`
- Sau fix: stored `""` (BE aggressive strip — toàn bộ HTML không safelisted bị bỏ)

→ Khớp EC-SEC-06a "Strip list (luôn xóa)". Push lên Cổng PLQG sẽ chỉ có content rỗng thay vì XSS. Note: nếu user nhập HTML hợp lệ (vd `<b>`, `<a>`) cần verify riêng — out of scope verify này.

---

## BUG-BM-FUNC-004 — ✅ FIXED (Major)

### Test
```javascript
POST /api/v1/bieu-maus
Body: { tenBieuMau: "", ... }
```

### Response
```json
{
  "success": false,
  "error": {
    "code": "ERR-BM-03",                          ← spec FR-VII-04 E3
    "field": "tenBieuMau",
    "message": "Tên biểu mẫu là bắt buộc",        ← spec exact
    "details": [
      {"field":"tenBieuMau","message":"ERR-BM-03"}
    ]
  }
}
```
- Status: **422** (was 201 accept empty)

→ BE đã enforce required validation server-side. Direct API/script không bypass được.

---

## BUG-BM-FUNC-003 — ✅ FIXED (Medium)

### Test
```javascript
POST /api/v1/thu-muc-bieu-maus/afdda285-47ea-44a2-aec4-0bba52bdd439/cong-khai
Body: {}
(TM "HĐ Dân sự - Thương mại" đã ở CONG_KHAI)
```

### Response
```json
{
  "success": true,
  "data": {
    "success": true,
    "message": "Thư mục đã được công khai trước đó",
    "thuMucId": "afdda285-...",
    "syncStatus": "SYNCED",
    "warning": "WRN-CK-01: Thư mục đã ở trạng thái công khai"   ← FIXED
  }
}
```

- Trước fix: `warning: "WRN-STATE-VII-94-04: ..."` (generic STATE prefix)
- Sau fix: `warning: "WRN-CK-01: ..."` — khớp spec FR-VII-03 E3

---

## BUG-BM-FUNC-005 — ✅ FIXED (Medium)

### Test UI
Navigate `/bieu-mau/them-moi` → quan sát tooltip dưới field "Ảnh đại diện".

### Snapshot text
```
uid=32_70 button "inbox Kéo thả hoặc nhấp để chọn tệp đính kèm 
                  Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. 
                  Dung lượng tối đa: 5MB."     ← FIXED
```

- Trước fix: "Dung lượng tối đa: **20MB**"
- Sau fix: "Dung lượng tối đa: **5MB**" — khớp spec SCR-VII-02 row#18 + BR-BM-09

→ Chưa verify BE enforce 5MB limit khi upload thực tế (TC-BM-414 defer).

---

## BUG-BM-FUNC-002 — ✅ FIXED (Low)

### Test
```javascript
POST /api/v1/thu-muc-bieu-maus/64a79f8e-f792-4d4e-b448-34d06b34bc89/cong-khai
Body: {}
(TM "TC-PERM-003 cross-tenant" — NHAP, 0 BM)
```

### Response
```json
{
  "success": false,
  "error": {
    "code": "ERR-CK-01",                                          ← match spec
    "message": "Thư mục chưa có biểu mẫu, không thể công khai"   ← FIXED exact spec
  }
}
```
- Status: 409

- Trước fix: msg `"Thư mục rỗng — không thể công khai khi chưa có biểu mẫu"` (semantic equivalent drift)
- Sau fix: msg khớp spec FR-VII-03 E1 nguyên văn

---

## BUG-BM-FUNC-001 — ✅ FIXED (Low)

### Test
```javascript
POST /api/v1/thu-muc-bieu-maus
Body: { tenThuMuc: "X".repeat(501), linhVucId: "..." }
```

### Response
```json
{
  "success": false,
  "error": {
    "code": "ERR-TM-03",                            ← FIXED (was "ERR-VAL-SYS-00-01")
    "field": "tenThuMuc",
    "message": "Tên thư mục tối đa 500 ký tự",      ← FIXED Vietnamese (was English "tenThuMuc must be shorter than or equal to 500 characters")
    "details": [
      {"field":"tenThuMuc","message":"ERR-TM-03"}
    ]
  }
}
```
- Status: 422

→ Cả code lẫn message localization đã khớp spec FR-VII-01 E3.

---

## Pattern phân tích

Dev đã áp dụng custom error mapping pipeline cho cả 2 phía:
1. **Required + length validators** map về business code (ERR-BM-03, ERR-TM-03) thay vì generic system code
2. **Workflow errors** map về domain code (WRN-CK-01, ERR-CK-01) thay vì state generic
3. **Vietnamese localization** đầy đủ message body

Same fix pattern đã giải quyết tương tự BUG-REG-005 (FR-VIII-22 ERR-REG-06) — có vẻ team đã rollout validator localization toàn hệ thống.

## Recommend

1. ✅ Merge fix vào main, ship UAT — block-ship Critical XSS đã clear.
2. **Verify thêm sau ship**: 
   - BE thực tế enforce 5MB cho ảnh đại diện khi upload file >5MB (TC-BM-414)
   - XSS với HTML hợp lệ (`<b>`, `<a href>`) — verify safelist không strip nhầm
3. Re-run Phase B Biểu mẫu các TC trước đây BLOCKED bởi 6 bug này → kỳ vọng PASS rate tăng.

## Bằng chứng

| Test | Endpoint | Result |
|------|----------|--------|
| XSS strip | POST `/bieu-maus` + GET re-fetch | stored = "" |
| Empty name reject | POST `/bieu-maus` tenBieuMau="" | 422 ERR-BM-03 |
| WRN-CK-01 | POST `/thu-muc-bieu-maus/{public_id}/cong-khai` | WRN-CK-01 |
| Tooltip 5MB | UI `/bieu-mau/them-moi` snapshot | "Dung lượng tối đa: 5MB" |
| ERR-CK-01 wording | POST `/thu-muc-bieu-maus/{empty_id}/cong-khai` | spec msg exact |
| ERR-TM-03 | POST `/thu-muc-bieu-maus` 501 chars | ERR-TM-03 + Vietnamese |

requestIds traced 2026-05-11T06:40-06:41 UTC cho audit.
