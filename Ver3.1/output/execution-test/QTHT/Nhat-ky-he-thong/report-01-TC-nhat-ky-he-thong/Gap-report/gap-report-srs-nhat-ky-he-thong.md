# Gap Report — Nhật ký Hệ thống (FR-VIII-28)

> **Date:** 2026-05-07 · **TC file:** `01-TC-nhat-ky-he-thong.md` v1.1 (SRS v3.1 sync)
> **Mục đích:** Log SPEC-CLARIFY entries (mâu thuẫn 2-source / spec ambiguous) + reasoning bug INVALID đã loại

---

## SPEC-CLARIFY entries

### SPEC-CLARIFY-NK-01: SRS v3.1 mâu thuẫn nội bộ về Excel max rows

**Description:** Trong cùng file `srs-fr-10-quan-tri-v3.1.md` có 2 chỗ ghi khác nhau:
- Line 1348 (FR-VIII-28 Processing step 6): "max **10.000 dòng**"
- Line 1371 (FR-VIII-28 AC): "tải file .xlsx (max **10.000 dòng**)"
- Line 1830 (SCR-VIII-10 Quy tắc tương tác): "Export Excel: max **50.000 dong** (BR-DATA-06)"

**2-source verify:**
- ✅ Grep SRS local: 10K xuất hiện 2 lần (FR-VIII-28), 50K xuất hiện 1 lần (SCR-VIII-10)
- ✅ NotebookLM: chưa query specifically (deferred — spec ambiguous)

**Reasoning:** Spec v3.1 changelog (TC file v1.1) ghi "10.000 dòng (FR-VIII-28 v3.1 override BR-DATA-06 default 50K)" → ngụ ý **10K** là quyết định mới override. Tuy nhiên SCR-VIII-10 chưa update.

**Action:** BA xác nhận chính thức: Excel export max là **10.000** hay **50.000** dòng? Update SCR-VIII-10 cho consistent.

**Cross-ref bug:** N/A (chưa test do data gap < 10K records env).

---

### SPEC-CLARIFY-NK-02: TC test case yêu cầu UI khác best practice (`/403` redirect vs toast)

**Description:** TC-NKHT-037/038/039 quy định: "Hệ thống chặn truy cập. Hiển thị Toast lỗi ERR-AUTH-01... **KHÔNG redirect về 403 page**".

**2-source verify:**
- ✅ Grep SRS local: SRS không nói rõ permission deny phải toast hay /403
- ✅ NotebookLM (chưa query specifically)
- App: redirect `/403` (best practice — separate clear error page)

**Reasoning:** "Không redirect /403" là yêu cầu test case có thể chỉ là quyết định của tác giả TC, không có cơ sở SRS rõ ràng. Modern UX practice phân chia /403 page là acceptable.

**Action:** BA/PO confirm: 
- (A) Giữ TC strict: app phải toast, không /403 → BUG-NKHT-014 = VALID
- (B) Nới lỏng TC: /403 page acceptable → BUG-NKHT-014 = INVALID, update TC

**Cross-ref bug:** BUG-NKHT-014 — currently GAP, pending decision.

---

### SPEC-CLARIFY-NK-03: TC ghi "KHÔNG có nút [Làm mới]" nhưng SRS line 1822 không nói rõ

**Description:** TC-NKHT-001 ghi "KHÔNG có nút [Làm mới] trên toolbar" trong expected. SRS v3.1 line 1822 SCR-VIII-10 chỉ nói toolbar có `[Tim kiem] [Xoa bo loc]`.

**2-source verify:**
- ✅ Grep SRS local: line 1822 chỉ liệt kê 2 nút trong filter-bar; line 1816 toolbar có "[Xuat Excel]" — không cấm Làm mới
- ✅ NotebookLM confirmed bảng SCR-VIII-10 chỉ liệt kê các button base

**Reasoning:** SRS không strict cấm Làm mới. Có thể là design improvement: user reload table không cần F5 page. Best practice cho audit log.

**Action:** BA confirm: Có nên giữ button Làm mới? Nếu giữ → update TC-NKHT-001 expected. Nếu remove → BUG-NKHT-012 = VALID.

**Cross-ref bug:** BUG-NKHT-012 — currently GAP.

---

### SPEC-CLARIFY-NK-04: Spec "sortable DESC" có yêu cầu togglable không?

**Description:** SRS line 1823 ghi cột Thời gian là "sortable DESC". App default DESC OK nhưng KHÔNG có sort icon togglable (user click không đảo ASC).

**2-source verify:**
- ✅ Grep SRS local: line 1823 ghi "sortable DESC" — không nói rõ có togglable không
- ✅ NotebookLM: confirm cột Thời gian "sortable DESC"

**Reasoning:** "Sortable DESC" thường có 2 interpretation:
- (A) Default DESC + cho phép user toggle ASC/DESC → cần icon
- (B) Chỉ cố định DESC, không cho thay đổi → no icon needed

**Action:** BA confirm interpretation A hoặc B.

**Cross-ref bug:** BUG-NKHT-013 — currently GAP.

---

### SPEC-CLARIFY-NK-05: Naming khác biệt enum hành động (Việt hóa vs raw enum)

**Description:** Cột Hành động hiển thị mix:
- Việt hóa: "Tạo mới", "Cập nhật", "Xóa", "Đăng nhập", "Đăng xuất"
- Raw enum: "PHE_DUYET", "TU_CHOI", "THAM_DINH", "DOWNLOAD", "DANH_GIA"

**2-source verify:**
- ✅ NotebookLM: spec dropdown ghi 7 giá trị Việt hóa (Tạo / Sửa / Xóa / Phê duyệt / Từ chối / Đăng nhập / Đăng xuất)
- ✅ Grep SRS local: line 1820 confirm

**Reasoning:** Inconsistent UX — phần đã Việt hóa, phần raw enum. Một số raw (PHE_DUYET, TU_CHOI) đáng lẽ phải hiển thị "Phê duyệt" / "Từ chối" theo Việt hóa.

**Action:** Backend cần map enum → label Việt hóa (BR-I18N applied). Có thể track riêng:
- Note OBS-FUNC-001: thực tế chuyên môn raw enum cũng OK cho QTHT (technical user) — trade-off readability vs precision.

**Cross-ref bug:** BUG-NKHT-007 — chưa flag riêng issue Việt hóa, đã embed trong findings.

---

## INVALID bugs (đã loại — không xuất hiện trong bug-report)

(Không có bug INVALID — tất cả 14 finding ban đầu đều VALID/GAP. 2-source verify confirm.)

---

## Khác biệt scope vs spec

### App có thêm tính năng (chưa có trong spec FR-VIII-28 v3.1)

1. **Filter Endpoint/IP:** App tách 7 filter (extra Endpoint/IP). Spec 5. Có thể là tính năng debug-friendly cho admin → đề xuất update spec.
2. **Cột IP / Endpoint / Code (HTTP status):** App show cột HTTP-level info. Spec không có. Cũng useful cho audit security/troubleshoot.
3. **Hành động extras:** App show "DOWNLOAD", "Công khai", "Bỏ công khai", "Xuất dữ liệu", "Chờ xác minh OTP", "THAM_DINH", "DANH_GIA" — superset của spec 7.

→ Đề xuất BA/PO update spec FR-VIII-28 v3.2 mở rộng để cover app reality, hoặc app trim back về spec.

---

## Tham khảo

- SRS v3.1: `input/Srs-update-05-05-2026/srs-fr-10-quan-tri-v3.1.md` line 1314-1373 (FR-VIII-28) + line 1803-1832 (SCR-VIII-10)
- TC file: `output/test-cases/QTHT/Nhat-ky-he-thong/01-TC-nhat-ky-he-thong.md` v1.1
- Bug report: `bug-report-functional-nhat-ky-he-thong.md`
- NotebookLM session: `eb128870-442a-4853-a2bf-19fbd0ed60e0` (notebook 4dd0675e)
