# Bug Report — Quản lý Doanh nghiệp / Tìm kiếm (FR-V.III-02)

> **Source TC:** `02-TC-tim-kiem-dn.md` (29 TC)
> **Run date:** 2026-05-05
> **Tester:** cb_nv_tw_01 + cb_nv_bn_01 (chrome-devtools MCP)
> **Verify method:** Source 1 = grep SRS local. Source 2 (NotebookLM) unavailable do browser conflict — fallback documented trong Gap-report.

---

## BUG-FR07-TK-001 — Empty state hiển thị sai message

**TC:** TC-TKDN-011 🟡 (Negative)
**Severity:** **Medium**
**Status:** 🚨 OPEN

### Quan sát
Khi search keyword không match (vd `tu_khoa=DN_KHONG_TON_TAI_XYZ_999`), bảng kết quả hiển thị empty state với text:
> **"Không có dữ liệu"**

### Expected (per SRS)
SRS quote nguyên văn ở `srs-fr-07-doanh-nghiep.md:262`:
> | E1 | Không có kết quả | INF-DN-TK-01 | **"Không tìm thấy doanh nghiệp phù hợp"** | INFO |

### Reproduction
1. Login `cb_nv_tw_01 / Secret@123` (OTP 666666).
2. Navigate `/doanh-nghiep/danh-sach`.
3. Nhập "Từ khóa" = `DN_KHONG_TON_TAI_XYZ_999`.
4. Click [Tìm kiếm].
5. Quan sát text empty state.

### URL evidence
`http://103.172.236.130:3000/doanh-nghiep/danh-sach?search=DN_KHONG_TON_TAI_XYZ_999&page=1`

### Impact
- Vi phạm spec INF-DN-TK-01 — message text khác hoàn toàn.
- Frontend dùng generic empty state component thay vì context-specific message → không hướng dẫn user rõ "không tìm thấy *doanh nghiệp* phù hợp".

### SRS ref
- **SRS BR/AC:** INF-DN-TK-01
- **File:** `srs-fr-07-doanh-nghiep.md:262`
- **2-source verify:** ✅ grep SRS local confirmed. NotebookLM unavailable → fallback grep-only (Gap-report ghi nhận).

---

## BUG-FR07-TK-002 — URL deep-link snake_case không apply filter

**TC:** TC-TKDN-025 🟡 (Edge)
**Severity:** **Medium**
**Status:** 🚨 OPEN

### Quan sát
Direct paste URL với param snake_case `?quy_mo=NHO` (theo example BR-UX-01 SRS) → table load **toàn bộ 54 record** (filter KHÔNG apply).

Khi UI form chọn dropdown Quy mô = "Nhỏ" → URL được sync thành **dual-param** `?quy_mo=NHO&quyMo=NHO&page=1` và filter apply (18 record).

→ Backend chỉ đọc camelCase `quyMo`, snake_case `quy_mo` bị bỏ qua. Bookmark/share-link với URL từ TC (snake_case) không reproduce filter state.

### Expected (per SRS)
SRS quote ở `srs-v3.md:4045` BR-UX-01:
> Tham số bộ lọc trên tất cả trang danh sách SHALL đồng bộ với URL query parameters (ví dụ: **?trang_thai=DANG_XU_LY&tu_ngay=2026-01-01**). Cho phép bookmark và chia sẻ link filtered view.

SRS example dùng snake_case → spec định format param tên là snake_case, nhưng FE/BE lại dùng camelCase.

### Reproduction
1. Login `cb_nv_tw_01`.
2. Direct navigate `http://103.172.236.130:3000/doanh-nghiep/danh-sach?quy_mo=NHO`.
3. Quan sát: tổng 54 records (full list) thay vì 18 NHO records.
4. Sau đó chọn UI dropdown Quy mô = "Nhỏ" → URL trở thành `?quy_mo=NHO&quyMo=NHO&page=1`, table 18 records.

### Impact
- BR-UX-01 deep-link bookmark/share **broken** cho 5/6 filter snake_case (search work, các filter dropdown không).
- URL dual-write `quy_mo + quyMo` cũng vi phạm clean-URL principle.

### Suggestion
- Backend: alias accept cả snake_case + camelCase, hoặc chuẩn hoá theo SRS spec (snake_case).
- Frontend: chỉ emit 1 dạng (snake_case theo SRS).

### SRS ref
- **SRS BR:** BR-UX-01 URL Sync Filter
- **File:** `srs-v3.md:4045`
- **2-source verify:** ✅ grep SRS local. NotebookLM unavailable → fallback.

---

## BUG-FR07-TK-003 — SQL LIKE wildcard `%` KHÔNG escape (Security)

**TC:** TC-TKDN-020 🔴 (Edge)
**Severity:** **High** (Security/UX impact)
**Status:** 🚨 OPEN

### Quan sát
Nhập `tu_khoa = %` → backend trả về **toàn bộ 54 DN** (match all).

→ Backend xử lý `%` của user input như **SQL LIKE wildcard** thay vì escape thành literal. User có thể vô tình match tất cả records, hoặc cố ý lạm dụng pattern phức tạp (vd `%a%b%c%`) gây quét toàn bảng.

### Expected (per SRS)
SRS quote ở `srs-v3.md:4078` BR-EC-13:
> | BR-EC-13 | Search Sanitize | Keyword: trim, max 200 ký tự, **escape ký tự đặc biệt truy vấn**. Bảng > 10K → tìm kiếm toàn văn | Bảo mật | IEEE 830 EC |

→ Spec yêu cầu escape `%` `_` (wildcard SQL LIKE) thành literal trước khi query. Backend hiện không tuân thủ.

### Reproduction
1. Login `cb_nv_tw_01`.
2. `/doanh-nghiep/danh-sach`.
3. Nhập "Từ khóa" = `%`.
4. [Tìm kiếm].
5. Quan sát: total `1-20 / 54 mục` (toàn bộ DN match), expected = 0 (literal `%` không có trong tên DN nào).

### URL evidence
`http://103.172.236.130:3000/doanh-nghiep/danh-sach?search=%25&page=1` → 54 records.

### Impact
- **Security**: vi phạm BR-EC-13 categorize "Bảo mật". User có thể craft tu_khoa pattern phức tạp gây query DOS-light (ví dụ `%a%b%c%d%` → cartesian-style scan).
- **UX**: user nghĩ search literal `%`, nhận về toàn bộ records → ngạc nhiên/nhầm lẫn.

### Suggestion
- Backend: escape `\%` `\_` trước khi build query LIKE. Vd Postgres: `replace(input, '%', '\%')` rồi dùng `LIKE ... ESCAPE '\'`.

### SRS ref
- **SRS BR:** BR-EC-13 Search Sanitize
- **File:** `srs-v3.md:4078`
- **2-source verify:** ✅ grep SRS local. NotebookLM unavailable → fallback.

---

## Tổng kết

| Bug | Severity | Status | TC | SRS ref |
|---|---|---|---|---|
| BUG-FR07-TK-001 | Medium | OPEN | TC-011 | INF-DN-TK-01 / srs-fr-07.md:262 |
| BUG-FR07-TK-002 | Medium | OPEN | TC-025 | BR-UX-01 / srs-v3.md:4045 |
| BUG-FR07-TK-003 | **High** | OPEN | TC-020 | BR-EC-13 / srs-v3.md:4078 |

**Recommendation:** **BUG-FR07-TK-003** ưu tiên fix trước (security category). 2 còn lại Medium — fix trong cùng sprint.
