# Bug Report — File 02 Tìm kiếm tổng hợp (FR-II-02 + 05 + 10)

> **Ngày**: 2026-05-10 Session #3 (API direct + UI verify)

---

## ✅ TC PASSED (8)

| TC | Status | Detail |
|----|--------|--------|
| TC-HDTK-001 keyword "sổ đỏ" | ✅ | 1 result match HD-20260510-002 |
| TC-HDTK-002 AND linhVuc + state | ✅ | linhVuc=Đất đai + state=DANG_XU_LY → 2 records |
| TC-HDTK-003 Kênh CONG_PLQG | ✅ | 2 records |
| TC-HDTK-005 Xóa bộ lọc | ✅ | UI reset, list reload 19 records |
| TC-HDTK-010 Tab states | ✅ | MOI=0, TIEP_NHAN=0, DANG_XU_LY=11, CHO_PHE_DUYET=0, DA_DUYET=2, CONG_KHAI=0, HOAN_THANH=2, TAT_CA=19 |
| TC-HDTK-101 Empty result | ✅ | "xyzkhongton123" → "Không có dữ liệu" |
| TC-HDTK-202 page_size=100 | ✅ | returned all 19 |
| TC-HDTK-203 SQL injection sanitize | ✅ | `' OR 1=1--` → 0 results literal match (sanitized=true) |

## 🔴 OBS / BUG (3)

### OBS-HDTK-020 (Major) — Tab "Hoàn thành" KHÔNG gộp HUY

**Status**: VALID

**Mô tả**: Tab "Hoàn thành" API `tab=HOAN_THANH` chỉ return 2 records (HOAN_THANH only). Env có 4 records HUY KHÔNG visible trong tab này.

**SRS line 1045**: "Tab 'Hoàn thành' tab | trang_thai IN ('HOAN_THANH','HUY'). Chỉ đọc, tra cứu lịch sử (gộp MH-02.5)"

**Impact**: User không tra cứu được record bị HUY qua tab này. Phải dùng filter Trạng thái=Hủy thay thế.

**Suggested fix**: Backend tab `HOAN_THANH` query thêm OR `trangThai='HUY'`, hoặc đổi UI tab name "Đã đóng" để rõ scope.

### OBS-HDTK-100 (Major) — Backend KHÔNG validate tu_ngay > den_ngay

**Status**: VALID

**Mô tả**: API GET `/hoi-daps?tuNgay=2026-04-30&denNgay=2026-04-01` returns 200 with empty results, KHÔNG reject với ERR-HD-TK-01.

**SRS line 264**: "ERR-HD-TK-01 'Ngày bắt đầu phải trước ngày kết thúc'"

**Impact**: User search invalid range không được warn → silent empty. UI inline error fail-safe nếu có frontend validation, nhưng backend nên reject 422.

### OBS-HDTK-204 (Major) — Vietnamese full-text search broken

**Status**: VALID

**Mô tả**: Search keyword "đất đai" → 0 results. Env có 4 records lĩnh vực Đất đai (HD-002 nội dung "đất nông nghiệp", HD-006 "đất KCN", HD-503 "Đất đai", HD-007-003 "đất nông nghiệp").

**SRS BR-DATA-08 line 1579**: "Full-text search BR-DATA-08 trên tsvector(noi_dung)"

**Impact**: Tsvector không index Vietnamese keyword đúng, hoặc only ma_hoi_dap được search. User không tìm được câu hỏi qua nội dung Vietnamese.

**Suggested fix**: PostgreSQL tsvector configure `unaccent` extension + simple/Vietnamese dictionary. Hoặc dùng pg_trgm cho fuzzy match Vietnamese.

## DEFERRED (11)

Filter combinations, edge cases, NFC/NFD Unicode normalize, search keyword 200 ký boundary, etc.

*Generated 2026-05-10 — Phase B Session #3*
