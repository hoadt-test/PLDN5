# Bug Report — FR-14 / Tìm kiếm HĐ (file 05)

**Run date**: 2026-05-11  
**Verification**: NotebookLM 4dd0675e + SRS local.

---

## VALID

### BUG-HDTK-001 [Major] — Thanh lọc thiếu dropdown "Tư vấn viên" (TVV searchable)

**Severity**: Major  
**TC ref**: TC-HDTK-002 (filter theo TVV), TC-HDTK-021 (AND logic 3 trường)  
**Observation**: Trên list page `/hop-dong-tv/danh-sach`, thanh lọc chỉ có 3 component: textbox "Từ khóa" (uid=38_40), date picker "Từ ngày" (uid=38_42), date picker "Đến ngày" (uid=38_45) + buttons [Tìm kiếm] / [Xóa bộ lọc]. KHÔNG có dropdown / select component cho TVV searchable.  
**Expected**:  
- SRS:74 Inputs FR-X.3-02 row#2: `| 2 | tvv_id | identifier | N | FK -> TU_VAN_VIEN | — | người dùng chọn |`
- SRS line 243-260 SCR-X3-01 filter-bar row#3: `Full-text: tên HĐ, mã HĐ, bên B. **TVV (searchable)**. Khoảng ngày`
- NotebookLM citation 2 cited_table row#3 nguyên văn: `Full-text: tên HĐ, mã HĐ, bên B. TVV (searchable). Khoảng ngày`

**Impact**: User không lọc được HĐ theo TVV cụ thể — phải scroll/scan toàn bộ list. Block TC-HDTK-002 + TC-HDTK-021. AC#2 SRS gap.  
**Status**: VALID

---

## GAP

(không có)

## DROPPED

### DROP-HDTK-EMPTY-MSG (TC-HDTK-011 wording khác)

**Initial finding**: UI text "Không có hợp đồng tư vấn nào phù hợp." khác TC expect "Không tìm thấy hợp đồng phù hợp" (INF-HDTV-TK-01).  
**Verify**: Per memory rule UI vs business — wording UI thân thiện hơn business text, nghĩa tương đương. Per memory rule "UI pass đủ cho API contract" về i18n: PASS.  
**Conclusion**: DROP — không bug.

*Generated 2026-05-11*
