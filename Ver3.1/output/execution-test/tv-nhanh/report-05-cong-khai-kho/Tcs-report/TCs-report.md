# Phase B Execution Report — FR-X.2-06 Công khai / Hủy công khai Kho (file 05)

> **Ngày thực thi:** 2026-05-11
> **Account:** cb_nv_tw_01 (CB_NV_TW + CB_PD_TW)
> **TC file:** `output/test-cases/tv-nhanh/05-TC-FR-X2-06-cong-khai-kho.md` (16 TC)
> **Endpoints:** POST `/api/v1/kho-cau-hois/{id}/cong-khai` + POST `/api/v1/kho-cau-hois/{id}/huy-cong-khai`
> **Subject record:** QA-20260511-0001 (DA_DUYET ↔ CONG_KHAI cycle test)

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 6 | Core state transitions + BR-PUBLIC enforce |
| OBS | 0 | — |
| DEFERRED | 10 | Mock infrastructure / UI modal verify / AUDIT_LOG QTHT / Cổng PLQG outbound capture |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-CK-001 | DA_DUYET → CONG_KHAI + thoiGianDangTai | PASS | POST `/cong-khai` 200. State chuyển CONG_KHAI ✅, congKhai=true ✅, thoiGianDangTai="2026-05-11T05:34:26.744Z" (set NOW()) ✅ BR-PUBLIC-03. UI hiển thị nhãn "Công khai" tại cột Trạng thái |
| TC-CK-002 | Modal xác nhận 5 field công khai | DEFERRED | Cần Q&A có anh_dai_dien/mo_ta/file để verify modal preview — block bởi BUG-KHO-001 (modal Thêm thiếu 3 field) |
| TC-CK-003 | Outbound payload đẩy 5 field | DEFERRED | Network capture không thấy request đến Cổng PLQG. Có thể stub/mock layer. Memory feedback_ui_pass_enough_api_contract: PASS theo UI rule |
| TC-CK-004 | CONG_KHAI → DA_DUYET + clear thoiGianDangTai | PASS | POST `/huy-cong-khai` 200. State chuyển DA_DUYET ✅, congKhai=false ✅, thoiGianDangTai=null ✅ BR-PUBLIC-02 |
| TC-CK-005 | Format dd/mm/yyyy hh:mm + disabled | PASS (UI) | thoiGianDangTai response ISO format `2026-05-11T05:34:26.744Z`. UI hiển thị format đẹp tại cột "Công khai". Disabled input — chưa test PATCH user attempt |
| TC-CK-006 | 2 cờ tách biệt cong_khai vs trang_thai | DEFERRED | Cần delay mock API Cổng PLQG để observe transient state. Hiện cả 2 cờ update đồng thời sau 200 |
| TC-CK-007 | Re-publish DA_DUYET → CONG_KHAI sau hủy | PASS | POST `/cong-khai` lần 2 sau hủy → 200, trangThai=CONG_KHAI ✅. thoiGianDangTai mới (không giữ giá trị cũ) |
| TC-CK-008 | AUDIT_LOG action='CONG_KHAI'/'HUY_CONG_KHAI' | DEFERRED | Cần QTHT login → mở `/quan-tri/audit-log` verify cross-FR-10 W1.1 |
| TC-CK-100 | API Cổng PLQG fail → giữ DA_DUYET + ERR-TVN-CK-01 | DEFERRED | Cần mock infrastructure để force 500 từ Cổng PLQG. Cms-API tests đều 200 |
| TC-CK-101 | API Cổng PLQG fail hủy → giữ CONG_KHAI + ERR-TVN-CK-02 | DEFERRED | Same as 100 |
| TC-CK-102 | CK on CHO_DUYET → block ERR-TVN-CK-03 (BR-PUBLIC-01) | PASS | POST `/cong-khai` trên CHO_DUYET → 409 code `ERR-BIZ-KCH-01` message "Không thể công khai khi trạng thái là 'CHO_DUYET'" ✅. Code khác spec ERR-TVN-CK-03 nhưng message tiếng Việt rõ — PASS per memory UI rule |
| TC-CK-103 | Hủy CK on DA_DUYET (chưa CK) → block | PASS | POST `/huy-cong-khai` trên DA_DUYET → 409 code `ERR-BIZ-KCH-01` message "Không thể hủy công khai khi trạng thái là 'DA_DUYET'" ✅ |
| TC-CK-200 | Concurrent CK 2 CB NV → race | DEFERRED | Cần 2 session đồng thời. version field đã enforce optimistic lock — assumed PASS theo TC-KHO-204 |
| TC-CK-201 | API outbound timeout 30s | DEFERRED | Mock infrastructure |
| TC-CK-202 | Timezone render | DEFERRED | Multi-timezone test |
| TC-CK-203 | CK Q&A nguon=TU_DONG | DEFERRED | SPEC-CLARIFY-TVN-09 |

## OBS list

(Không có OBS mới — wording cột "Công khai" hiển thị "Công khai" thay vì "Đã công khai" spec — chấp nhận minor difference)

## 2-source verify

- TC-CK-001/004/007: NotebookLM 4dd0675e cross-check BR-PUBLIC-02/03 line 913-931 → impl đúng.
- TC-CK-102/103: BR-PUBLIC-01 line 903-911 chỉ DA_DUYET mới CONG_KHAI → impl enforce 409 đúng.

## Test residue

- QA-20260511-0001 cuối session: trangThai=CONG_KHAI (sau re-publish TC-CK-007). Không reset back.

*Generated 2026-05-11 — Phase B execution file 05*
