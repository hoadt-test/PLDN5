# Verify Dev Fix — FR-13 W4.3 TV Nhanh

> **Ngày verify:** 2026-05-11 (sau session đầu cùng ngày)
> **Tester:** QA Automation (Chrome DevTools MCP)
> **Account:** cb_nv_tw_01 / Secret@123 / OTP 666666
> **Scope:** Re-test 2 BUG đã log trong `BUG-REPORT-TONG-HOP-FR13-2026-05-11.md`
> **2-source verify:** SRS local `srs-fr-13-tv-nhanh-v3.1.md` + UI inspection

## Tổng kết

| BUG | Severity | Status trước | Status sau verify | Action |
|-----|----------|--------------|--------------------|--------|
| BUG-KHO-001 | Major (ship-blocker) | OPEN | ✅ **FIXED** | Close |
| BUG-KHO-002 | Medium | OPEN | ✅ **FIXED** | Close |
| **TOTAL** | — | **2 OPEN** | **2 FIXED** | All closed |

→ **0 BUG remaining open**. W4.3 Phase B ship-blocker đã giải quyết.

---

## ✅ BUG-KHO-001 (Major) — FIXED

### Bug gốc
Modal "Thêm câu hỏi" thiếu 3 field upload theo SRS Inputs line 109-111:
- `anh_dai_dien` (ảnh, max 5MB)
- `mo_ta_cong_khai` (text long)
- `file_dinh_kem_cong_khai` (PDF/DOC/DOCX/XLS/XLSX, max 20MB/file)

### Verify steps (2026-05-11 sau dev fix)
1. Login `cb_nv_tw_01` / Secret@123 / OTP 666666
2. Navigate `/tv-nhanh/kho-cau-hoi`
3. Click `[+ Thêm câu hỏi]`
4. Quan sát modal

### Hiện trạng sau fix
Modal "Thêm câu hỏi" có đủ 7 field theo SRS:

| # | Field | UID | Trạng thái |
|---|-------|-----|------------|
| 1 | Câu hỏi (*) | 24_5 | ✅ |
| 2 | Câu trả lời (*) | 24_7 | ✅ |
| 3 | Lĩnh vực (*) | 24_10 | ✅ |
| 4 | Từ khóa | 24_16 | ✅ |
| 5 | **Ảnh đại diện công khai** | 24_18-24_23 | ✅ **NEW** |
| 6 | **Mô tả công khai** | 24_24-24_27 | ✅ **NEW** |
| 7 | **Tệp đính kèm công khai** | 24_28-24_32 | ✅ **NEW** |

### Chi tiết 3 field NEW

**5. Ảnh đại diện công khai (uid 24_18-24_23)**
- Upload zone: "Kéo thả hoặc nhấp để chọn tệp đính kèm"
- Hint: "Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. Dung lượng tối đa: 5MB."
- Button: [Dùng ảnh hệ thống mặc định]
- Hint phụ: "Hiển thị khi câu hỏi được công khai trên Cổng PLQG."
- **Match SRS line 109**: `jpg/png/gif, max 5MB; mặc định ảnh hệ thống` ✅

**6. Mô tả công khai (uid 24_24-24_27)**
- Textbox multiline
- Tooltip question-circle (giải thích "mô tả hiển thị trên Cổng PLQG, khác cau_hoi/cau_tra_loi nội bộ")
- **Match SRS line 110**: `text (long), KBB` ✅

**7. Tệp đính kèm công khai (uid 24_28-24_32)**
- Upload zone: "Kéo thả hoặc nhấp để chọn tệp đính kèm"
- Hint: "Tối đa 10 tệp. Định dạng: .pdf, .doc, .docx, .xls, .xlsx. Dung lượng tối đa: 20MB."
- **Match SRS line 111**: `PDF/DOC/DOCX/XLS/XLSX, max 20MB/file, nhiều file` ✅
- Cap impl 10 tệp — SRS không cap số lượng, default impl=10 reasonable

### Verdict
✅ **FIXED** — Modal Thêm Q&A complete đủ 7 field. Unblock UC156 Công khai workflow đầy đủ (Cổng PLQG nhận đủ ảnh + mô tả + tệp).

Unblock TC-KHO-004 + TC-KHO-201 (ảnh 5MB boundary) + TC-KHO-202 (file 20MB) + TC-KHO-203 (extension whitelist) — recommend re-test các TC này khi có file mẫu.

---

## ✅ BUG-KHO-002 (Medium) — FIXED

### Bug gốc
3 tab Tất cả / Đã duyệt / Chờ duyệt KHÔNG hiển thị badge số đếm (SRS line 527 yêu cầu).

### Verify steps
1. Login `cb_nv_tw_01`. Navigate `/tv-nhanh/kho-cau-hoi`.
2. Quan sát 3 tab.

### Hiện trạng sau fix
3 tab có badge số đếm bên cạnh nhãn:

| Tab | UID | Nhãn render |
|-----|-----|-------------|
| Tất cả | 23_46 | `Tất cả 25` |
| Đã duyệt | 23_47 | `Đã duyệt 21` |
| Chờ duyệt | 23_48 | `Chờ duyệt 3` |

**Match SRS line 527**: `3 tab... Badge so dem` ✅

### Cross-check số đếm khớp data
- Tab "Tất cả" badge=25 / Pagination footer "1-20 / 25 mục" ✅ KHỚP
- Tab "Đã duyệt" badge=21 = DA_DUYET (19) + CONG_KHAI (2: QA-20260511-0001 + QA-20260508-0004 mới CK) ✅
- Tab "Chờ duyệt" badge=3 — 3 record CHO_DUYET đang chờ duyệt ✅

### Verdict
✅ **FIXED** — Badge số đếm hiển thị đúng + cập nhật real-time khi tab change. CB PD nhanh chóng biết số record cần xử lý.

---

## Side-effect quan sát thêm

1. **Record mới seed**: KCH-QA-R7-BKH-034 "QA R7 TVN-034: Doanh nghiệp BN BKH cần đăng ký doanh nghiệp như thế nào?" — 11/05/2026 15:25, DA_DUYET. Likely dev tạo trong quá trình fix.

2. **Record QA-20260508-0004 mới CK**: từ "Chưa" → "Công khai" (cột Công khai). Likely dev/admin test công khai trong quá trình fix.

3. **Sidebar nav format change** (minor): Các parent menu (Quản lý đào tạo, Mạng lưới TVV, Quản lý tư vấn, Quản trị HT) có thêm attribute `expandable`. UX tốt hơn cho expanded state.

4. **Banner button label change** (minor): "Thu gọn menu điều hướng" thay vì "Thu gọn menu" — accessibility tốt hơn.

---

## Cập nhật trạng thái bug list cumulative

| Mã | Severity | Status TRƯỚC | Status SAU verify | Note |
|----|----------|--------------|--------------------|------|
| BUG-KHO-001 | Major | OPEN | ✅ CLOSED | Dev fix modal + 3 field |
| BUG-KHO-002 | Medium | OPEN | ✅ CLOSED | Dev fix tab badge |

**Cumulative status sau verify:**
- 🔴 Critical/Blocker: 0
- 🟡 Major: **0** (was 1, BUG-KHO-001 FIXED)
- 🟢 Medium: **0** (was 1, BUG-KHO-002 FIXED)
- 🟡 OBS Investigate: 5 (unchanged)
- 🟢 OBS Low/SPEC-CLARIFY: 8 (unchanged)
- ❌ EP-MISSING: 5 (unchanged — mTLS infra)
- 📋 SPEC-CLARIFY active: 11 (unchanged — chờ BA)

→ **0 BUG open. W4.3 ship-ready** từ góc độ functional. Còn lại pending BA decision 11 SPEC-CLARIFY + mTLS infra để retest 44 DEFERRED TC.

---

## Recommend follow-up

1. ✅ **Update BUG-REPORT-TONG-HOP-FR13-2026-05-11.md**: Move BUG-KHO-001 + BUG-KHO-002 sang section "FIXED"
2. ⏭️ **Re-test TC-KHO-004 + TC-KHO-201/202/203** sau khi có file ảnh + PDF mẫu (boundary upload 5MB + 20MB + extension reject)
3. ⏭️ **BA quyết 11 SPEC-CLARIFY** (TVN-01..11)
4. ⏭️ **Provision mTLS test env** để retest 5 EP-MISSING (Cổng PLQG inbound + search)
5. ⏭️ **AUDIT_LOG QTHT access** để retest TC-KHO-018 + TC-CK-008

*Generated 2026-05-11 — Verify dev fix W4.3 FR-13 Phase B (2 BUG → 0 BUG)*
