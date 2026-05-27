# Execution Report — File 06 Phản hồi câu hỏi (FR-II-07 UC16)

> **Ngày**: 2026-05-10 (Session #2)
> **TK**: cb_nv_tw_01
> **Total TC**: 28

---

## 1. Summary

| Status | Count | TC IDs |
|--------|-------|--------|
| ✅ PASS | 1 | TC-PH-001 (form Soạn phản hồi auto-mở sau Phân công) |
| ⚠️ NEED RE-VERIFY | 2 | TC-PH-002 (Lưu nháp) + TC-PH-005 (Gửi phản hồi) — click không trigger API trong session #2, possible session race |
| 🔴 BLOCKED | 8 | TC-PH-003 (auto-save 60s — cần wait time + session expire), TC-PH-004 (load draft — DEPEND on TC-PH-002), TC-PH-006 (modal F-18 confirm — DEPEND), TC-PH-007/008 (chèn mẫu MAU_PHAN_HOI — cần seed mẫu Mô hình B), TC-PH-010/011 (NHT permission — cần re-login NHT) |
| 🔴 DEFERRED | 17 | xem section 3 |

---

## 2. PASS detail

### TC-PH-001 ✅ Form Soạn phản hồi auto-mở sau Phân công

- **Verification** (SCR-II-02 sau TC-PC-001 PASS):
  - Section "Soạn phản hồi" auto-render ✅
  - Field "Chọn mẫu phản hồi" combobox dropdown ✅
  - Field "Nội dung phản hồi *" textarea + counter "0/5000 ký tự" ✅
  - Field "Văn bản pháp luật" textarea (optional) ✅
  - Field "Gợi ý cho doanh nghiệp" textarea (optional) ✅
  - Nút [Lưu nháp] + [Gửi phản hồi] ✅
- **Note**: KHÔNG hiển thị **Checkbox "Đã trả lời"** (SRS line 1146 dòng 24) — verify ở session #3.

---

## 3. NEED RE-VERIFY (BUG-PH-001 candidate)

### TC-PH-002 ⚠️ Lưu nháp

- **Steps**: Fill noi_dung_phan_hoi (305 chars) qua native setter + input event → click [Lưu nháp] x2 lần.
- **Observed**: Textarea value persisted (305 chars verified DOM). Button [Lưu nháp] enabled. Click executed (`evaluate_script` returned `clicked: true`).
- **API**: KHÔNG có POST `/phan-hois` trong network log (verified 2 lần).
- **Possible causes**:
  1. React state chưa sync với DOM value → backend không nhận noi_dung
  2. Button onClick handler có validation hidden chặn submit
  3. Session expired race (auth/me 401 ngay sau click)
- **Re-verify session #3**: Manual click qua snapshot uid (không evaluate_script) + verify noi_dung qua React state inspect.

### TC-PH-005 ⚠️ Gửi phản hồi

- **Steps**: Re-fill 305 chars + click [Gửi phản hồi].
- **Observed**: Click executed. Network log: req#3026 `GET /api/v1/auth/me [401]` — **session expired DURING click**.
- **Conclusion**: Race condition — không phải bug UI mà session timeout 5-phút aggressive.

---

## 4. BLOCKED / DEFERRED

| TC | Lý do |
|----|-------|
| TC-PH-003 auto-save 60s | Cần wait 60s không activity — guaranteed session expire |
| TC-PH-004 load draft auto-recovery | DEPEND on TC-PH-002 success (cần draft tồn tại) |
| TC-PH-006 modal F-18 confirm | DEPEND on TC-PH-005 (cần verify được Gửi phản hồi) |
| TC-PH-007 dropdown chèn mẫu Mô hình B | Cần seed MAU_PHAN_HOI: 3 TW + 2 DP_RIENG (Sở TP AG) + 1 BN — qua FR-10 QTHT MH-10.7 |
| TC-PH-008 chọn mẫu fill editor | DEPEND TC-PH-007 |
| TC-PH-010 NHT phản hồi | Cần re-login nht_01 |
| TC-PH-011 NHT khác attempt | Cần re-login nht_02 |
| TC-PH-100 ERR-PH-01 noi_dung trống | DEPEND on Lưu nháp button working |
| TC-PH-101 ERR-PH-02 state cấm | Cần record CHO_PHE_DUYET seed |
| TC-PH-102..104 XSS sanitize | DEPEND on Lưu nháp working |
| TC-PH-200..212 edge cases | Skip env constraint |

---

## 5. OBS từ SCR-II-02

- **OBS-PH-001 (NEED VERIFY)**: Section Soạn phản hồi KHÔNG hiển thị checkbox "Đã trả lời" (SRS line 1146 dòng 24). Có thể ẩn cho đến khi user nhập nội dung — verify sau.
- **OBS-PH-002 (NEED VERIFY)**: Section Soạn phản hồi KHÔNG hiển thị file upload đính kèm phản hồi (SRS line 1145 dòng 23). Có thể bị ẩn — verify sau.
- **OBS-PH-003 (NEED VERIFY)**: Indicator "Đã lưu lúc HH:mm:ss" không hiển thị (SRS line 1147 dòng 25 auto-save 60s indicator). Test sau khi auto-save chạy.

---

*Generated 2026-05-10 — Phase B Session #2 file 06 partial*
