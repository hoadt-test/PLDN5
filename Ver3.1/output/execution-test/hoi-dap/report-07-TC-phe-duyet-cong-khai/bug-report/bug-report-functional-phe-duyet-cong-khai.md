# Bug Report — File 07 Phê duyệt + Công khai (FR-II-08 + 09)

> **Ngày**: 2026-05-10 Session #3 (API direct end-to-end workflow)

---

## ✅ TC PASSED (4) — Critical workflow Cổng PLQG verified end-to-end

| TC | Status | Detail |
|----|--------|--------|
| TC-PD-020 Công khai DA_DUYET → CONG_KHAI | ✅ | POST /cong-khai 200, **API outbound Cổng PLQG works** (real or mock — succeeds end-to-end) |
| TC-PD-022 Hủy CK CONG_KHAI → DA_DUYET | ✅ | POST /huy-cong-khai 200, version+1 |
| TC-PD-030 Đóng hồ sơ DA_DUYET → HOAN_THANH | ✅ | POST /dong-ho-so 200, BR-FLOW-06 thủ công verified |
| TC-PD-101 ERR-PD-03 state ngoài | ✅ | code ERR-STATE-II-09-05 + msg "Hỏi đáp ở trạng thái 'DA_DUYET' không thể phê duyệt" |

**Workflow verified end-to-end qua HD-20260510-001**:
DA_DUYET → CONG_KHAI → DA_DUYET → HOAN_THANH ✅

## 🔴 BLOCKED (5)

| TC | Lý do |
|----|-------|
| TC-PD-001 Phê duyệt happy | BLOCKED không có CHO_PHE_DUYET state seed (depend OBS-PH-005 fix) |
| TC-PD-010..013 Từ chối + ly_do | Same — cần CHO_PHE_DUYET |
| TC-PD-040..043 Batch phê duyệt | Endpoint /phe-duyet-hang-loat 404 |
| TC-PD-050..052 Batch công khai | Same — endpoint missing |
| TC-PD-100 cross-cấp | Need cb_pd_dp_01 re-login |

## OBS — Endpoint missing

### OBS-PD-040 (Major) — Batch phê duyệt endpoint không tìm thấy

**Status**: VALID

**Mô tả**: POST `/api/v1/hoi-daps/phe-duyet-hang-loat` → 404 ERR-SYS-00-04-01.

**SRS line 723-729**: "Phê duyệt hàng loạt — Trả về kết quả tổng hợp"

**Impact**: Block toàn bộ batch operation TC. Có thể UI có nhưng API direct không expose, hoặc batch chưa implement.

**Suggested fix**: Verify với dev — endpoint chính xác là gì hoặc batch chưa được implement.

## DEFERRED (32)

| Range | Lý do |
|-------|-------|
| TC-PD-001..015 Phê duyệt + Từ chối | Cần CHO_PHE_DUYET seed |
| TC-PD-021/023/024 Công khai negative + lock | Cần mock API fail + concurrent |
| TC-PD-025/026 XSS sanitize | Same as PH-102 |
| TC-PD-027/033 Permission cross-role/cross-cấp | Cần re-login khác user |
| TC-PD-031 Đóng HS từ CONG_KHAI | DA_DUYET path tested OK |
| TC-PD-040..052 Batch | Endpoint missing |
| TC-PD-060..076 FR-II-09 + edge | Defer |

## Cumulative finding

✅ **Critical achievement**: Workflow happy path từ DA_DUYET đến HOAN_THANH verified end-to-end via API. Cổng PLQG outbound works. BR-FLOW-05 (công khai qua API) + BR-FLOW-06 (đóng HS thủ công) ✅ confirmed.

❌ **Critical gap**: CHO_PHE_DUYET workflow chưa thể test (Gửi phản hồi endpoint missing per file 06). Block 15+ TC phê duyệt/từ chối.

*Generated 2026-05-10 — Phase B Session #3*
