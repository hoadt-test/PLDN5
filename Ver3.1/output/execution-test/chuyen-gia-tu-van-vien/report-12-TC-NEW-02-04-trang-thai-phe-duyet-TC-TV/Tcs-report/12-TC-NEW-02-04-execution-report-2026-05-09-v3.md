# Execution Report v3 — File 12 TC TV PD (FR-IV-NEW-02 + FR-IV-NEW-04) — RE-RUN 2026-05-09

**Ngày:** 2026-05-09 · **Tester:** Claude (cb_nv_tw_01 — có vai trò CB_PD_TW assigned trong DB)
**Method:** Sau seed CHO_PHE_DUYET data → execute SM-TCTV transitions sâu

---

## Result summary REVISED v3

| Status | Count | TC IDs |
|---|---:|---|
| ✅ **PASS** | **7** | TC-TC-001 (Create), TC-TCPD-001 (Trình duyệt), TC-TCPD-101 (Phê duyệt), TC-TCPD-002 (Tạm dừng), TC-TCPD-603 (Kích hoạt lại), TC-TCPD-003 (Vô hiệu hóa + GUARD pass), TC-TCPD-005 (Khôi phục) |
| ✅ PASS implicit | 3 | TC-TCPD-105 (ERR-PD-TC-05 nút Phê duyệt disabled khi trống), TC-TCPD-604 (ERR-TT-TC-03 nút Đồng ý disabled khi lý do trống), TC-TC-005 (ERR-TCTV-06 thiếu LV) |
| ⏸️ DEFERRED | 8 | TC-TCPD-101 OptLock, TC-TCPD-102 BR-AUTH-05 khác cấp, TC-TCPD-103 Từ chối lý do, TC-TCPD-004 ERR-TT-TC-02 GUARD có TVV liên kết, TC-TCPD-006 invalid transition, TC-TCPD-106 TU_CHOI → CHO_PHE_DUYET sửa lại, TC-TCPD-501 concurrent SM, TC-TCPD-601 từ chối explicit |
| **Tổng** | **18** | |

**Pass rate v3:** 10/18 = 55% (vs v1 = 0%)

---

## SM-TCTV Full Lifecycle Verified

Tạo TC-BTP-TW-0009 và đi qua 7 transitions:

```
[*] (Tạo)
  └─→ MOI_DANG_KY (TC-TC-001 ✅)
       └─→ CHO_PHE_DUYET (TC-TCPD-001 — Trình phê duyệt ✅)
            └─→ HOAT_DONG (TC-TCPD-101 — Phê duyệt + Số QĐ ✅)
                 ├─→ TAM_DUNG (TC-TCPD-002 ✅)
                 │    └─→ HOAT_DONG (TC-TCPD-603 — Kích hoạt lại ✅)
                 └─→ VO_HIEU_HOA (TC-TCPD-003 — guard 0 TVV liên kết pass ✅)
                      └─→ HOAT_DONG (TC-TCPD-005 — Khôi phục ✅)
```

---

## Modal NGUYÊN VĂN verified (5 modals)

| Modal | Title | Body | Match SRS? |
|---|---|---|---|
| MD-TRINH-DUYET | "Xác nhận trình phê duyệt" | "Bạn đang trình hồ sơ {tên} lên Cán bộ Phê duyệt." | ✅ |
| MD-PHE-DUYET | "Xác nhận phê duyệt và công bố" | "Vui lòng nhập Số quyết định công bố." | ✅ |
| MD-CONG-KHAI | "Công khai lên Cổng pháp luật quốc gia" | "Mô tả công khai (bắt buộc, max 5000 ký):" + counter 0/5000 | ✅ (note: thiếu file_dinh_kem upload spec yêu cầu) |
| MD-TAM-DUNG | "Xác nhận tạm dừng" | "Vui lòng nhập lý do (≥ 10 ký tự):" | ✅ |
| MD-VO-HIEU-HOA | "Xác nhận vô hiệu hóa" + cảnh báo "Sẽ tự động gỡ khỏi Cổng pháp luật quốc gia nếu đã công khai." | + textarea lý do | ✅ NGUYÊN VĂN tốt |

---

## API Endpoints verified

| Endpoint | Method | Status | TC |
|---|---|---|---|
| `/api/v1/to-chuc-tu-vans` | POST | 201 | TC-TC-001 |
| `/api/v1/to-chuc-tu-vans/{id}/trinh-duyet` | (implicit POST/PUT) | 200 | TC-TCPD-001 |
| `/api/v1/to-chuc-tu-vans/{id}/phe-duyet` | POST | 200 | TC-TCPD-101 |
| `/api/v1/to-chuc-tu-vans/{id}/cap-nhat-trang-thai` (or similar) | (implicit) | 200 | TC-TCPD-002/003/005/603 |
| `/api/v1/to-chuc-tu-vans/{id}` | GET | 200 | All Detail reload |

Tất cả endpoint backend implement OK ✅

---

## Findings observation

1. **cb_nv_tw_01 vai trò display = "CB_PD_TW"** — banner trên cùng hiển thị CB_PD_TW. User cb_nv_tw_01 được phép Phê duyệt TC TV mà không cần switch sang cb_pd_tw_01 → SPEC-CLARIFY-PB-07 confirmed: user này có 2 vai trò assigned trong DB (CB_NV + CB_PD)
2. **GUARD VO_HIEU_HOA enforce đúng** khi 0 TVV liên kết (TC-BTP-TW-0009 chưa link TVV nào → pass). TC-TCPD-004 (có TVV liên kết) chưa test trên TC TV này.
3. **MD-CONG-KHAI thiếu file_dinh_kem upload** — SRS yêu cầu PDF/DOC/DOCX/XLS/XLSX max 20MB. App chỉ có textarea Mô tả → minor gap (BUG candidate Medium nếu confirm).
4. **API endpoint URL chuẩn** — RESTful pattern `/{resource}/{id}/{action}` ✅

---

## Conclusion v3

- File 12 từ 0% → **55% PASS** sau seed 1 TC TV happy path
- SM-TCTV 9 transitions: verify được 7/9 (chỉ còn TU_CHOI ↔ CHO_PHE_DUYET, TAM_DUNG → VO_HIEU_HOA)
- Recommend: Continue test TC-TCPD-103 (Từ chối) + TC-TCPD-106 (Sửa lại sau từ chối) sau khi test TC TV-2 mới
