# Execution Report — File 12 TC TV Trạng thái + Phê duyệt (FR-IV-NEW-02 + FR-IV-NEW-04)

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01 + cb_pd_tw_01)
**TC source:** `output/test-cases/CG-TVV/12-TC-FR-IV-NEW-02-04-trang-thai-phe-duyet-TC-TV.md` (18 TC)

---

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 0 | — |
| 🚫 BLOCKED | 12 | TC-TCPD-101..106 + TC-TCPD-601..604 + TC-TCPD-001 + TC-TCPD-104 — block bởi seed CHO_PHE_DUYET = 0 record |
| ⏸️ DEFERRED | 6 | TC-TCPD-002/003/004/005/006/501/502 — SM transitions trên 8 TC TV HOAT_DONG existing có thể test nhưng cần BUG-CGTVV-004 fix (cột Hành động) trước |
| **Tổng** | **18** | |

**Pass rate:** 0/18 = 0% — toàn bộ BLOCKED

---

## Block reason

**Cascade dependency:**
1. **BUG-CGTVV-002** (file 11) thiếu nút "+ Thêm tổ chức tư vấn" → KHÔNG tạo TC TV mới qua UI
2. KHÔNG tạo được → KHÔNG có TC TV ở trạng thái MOI_DANG_KY → KHÔNG trình duyệt được → KHÔNG có CHO_PHE_DUYET data
3. **BUG-CGTVV-004** thiếu cột "Hành động" → KHÔNG bấm được "Trình duyệt" / "Phê duyệt" / "Tạm dừng" / "Vô hiệu hóa" qua row icon
4. Tab "Chờ phê duyệt" hiện tại **0 record** — verify qua UI navigation

**SM-TCTV transition test cũng BLOCKED:**
- HOAT_DONG → TAM_DUNG (TC-TCPD-002): cần action menu trên row → blocked bởi cột Hành động missing (BUG-CGTVV-004)
- HOAT_DONG → VO_HIEU_HOA + GUARD (TC-TCPD-003/004): tương tự
- VO_HIEU_HOA → HOAT_DONG khôi phục (TC-TCPD-005): tương tự

---

## TC list (all BLOCKED/DEFERRED)

| TC ID | Action | Block reason |
|---|---|---|
| TC-TCPD-UI-01 | UI verify SCR-IV-NEW-03 action header | DEFERRED — chưa test SCR-IV-NEW-03 chi tiết |
| TC-TCPD-001 | Trình duyệt MOI_DANG_KY → CHO_PHE_DUYET | BLOCKED (chờ seed MOI_DANG_KY + BUG-CGTVV-004 cột Hành động) |
| TC-TCPD-002 | HOAT_DONG → TAM_DUNG | DEFERRED (8 record HOAT_DONG có nhưng thiếu cột Hành động — BUG-CGTVV-004) |
| TC-TCPD-003 | HOAT_DONG → VO_HIEU_HOA + GUARD | DEFERRED (như trên) |
| TC-TCPD-004 | E2 ERR-TT-TC-02 GUARD TVV liên kết | BLOCKED (cần TC TV có TVV liên kết test guard — chưa setup) |
| TC-TCPD-005 | VO_HIEU_HOA → HOAT_DONG | DEFERRED (chưa có data VO_HIEU_HOA) |
| TC-TCPD-006 | E1 ERR-TT-TC-01 transition không hợp lệ | DEFERRED (DevTools tamper API — không test) |
| TC-TCPD-101 | AC1+AC2 Phê duyệt happy | BLOCKED (cần CHO_PHE_DUYET + cb_pd_tw_01 login) |
| TC-TCPD-102 | E1 BR-AUTH-05 ERR-PD-TC-02 khác cấp | BLOCKED |
| TC-TCPD-103 | E2 ERR-PD-TC-03 từ chối thiếu lý do | BLOCKED |
| TC-TCPD-104 | E3 ERR-PD-TC-04 OptLock | BLOCKED |
| TC-TCPD-105 | E4 ERR-PD-TC-05 thiếu Số QĐ | BLOCKED |
| TC-TCPD-106 | TU_CHOI → CHO_PHE_DUYET sửa lại | BLOCKED |
| TC-TCPD-501 | EDGE-A4-d Concurrent SM-TCTV | DEFERRED |
| TC-TCPD-601 | A6 Từ chối explicit | BLOCKED |
| TC-TCPD-602 | A6 TAM_DUNG → VO_HIEU_HOA + guard | DEFERRED |
| TC-TCPD-603 | A6 TAM_DUNG → HOAT_DONG | DEFERRED |
| TC-TCPD-604 | A6 ERR-TT-TC-03 thiếu lý do | BLOCKED |

---

## Conclusion

- **0% executable** — toàn bộ TC file 12 BLOCKED do thiếu data CHO_PHE_DUYET + cột Hành động missing
- Cascade dependency từ BUG-CGTVV-002 (file 11)
- **Recommendation:** Dev fix BUG-CGTVV-002 + BUG-CGTVV-004 trước khi retry
- Sau khi fix, retry full 18 TC + verify SM-TCTV 9 transitions
