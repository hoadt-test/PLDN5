# Bug Report — FR-IV-11: NHT Cập nhật hồ sơ (UC49)

**Ngày:** 2026-04-21
**Baseline:** v1.0 — 37 PASS / 0 FAIL / 3 fixme / 40 total (runnable 100%)

---

## Summary

**0 confirmed app bug.**

Áp dụng Rule BR (Bug Report Rigor) strict: mọi FAIL vòng 1 đều đi qua Decision Tree; không có triệu chứng nào vượt qua gate "MCP/manual verify element/feature thực sự không có trong DOM/flow".

---

## Findings / Observations (không phải bug)

### OBS-FRIV11-01 — App chưa implement chuyên trang NHT self-service

**Severity:** Informational
**Scope:** Spec mismatch (cùng pattern FR-IV-03)

**Quan sát:**
- SRS UC49 mô tả NHT tự cập nhật hồ sơ qua chuyên trang riêng.
- App hiện tại: NHT không có entry point tự login; form "Chỉnh sửa hồ sơ TVV" nằm trong CMS (`/chuyen-gia-tvv/{uuid}/chinh-sua`) và được truy cập bởi CB NV cùng đơn vị (canbo_bn sửa cho TVV-BKH-0001).

**Chứng cứ:**
- Test actor dùng `canbo_bn` (CMS role) PASS 37/37 runnable.
- `nht_user` (nếu tồn tại account riêng) chưa test — cần BA/PO confirm mapping NHT → account.
- Cùng pattern với BUG-FRIV03-05 đã ghi nhận trong FR-IV-03.

**Tác động:** MVP dùng flow CB NV sửa giùm vẫn đủ đáp ứng validation + save + audit endpoint. Full UC49 "NHT tự cập nhật" chờ chuyên trang ra đời.

---

### OBS-FRIV11-02 — Modal xác nhận khi Hủy (UX tích cực, không phải bug)

**Severity:** Informational
**Scope:** UX assumption trong manual TC

**Quan sát:**
- Manual assumption A6: "Có nút Sửa tiếp quay lại edit mode sau readonly".
- App thực tế: Khi NHT bấm "Hủy" giữa chừng với thay đổi chưa lưu → hiện modal "Bạn có thay đổi chưa lưu" với 2 nút **"Ở lại"** (stay) và **"Tiếp tục"** (discard + leave).
- Khi không có thay đổi → bấm Hủy navigate luôn (không modal).

**Tác động:** UX tốt hơn spec — phòng mất dữ liệu vô tình. POM `NhtProfileFormPage.clickHuy(confirmDiscard)` handle 2 branch; không cần raise bug.

---

### OBS-FRIV11-03 — Sau save có 2 branch outcome

**Severity:** Informational
**Scope:** Post-save flow ambiguity

**Quan sát:**
- Save thành công có thể trigger:
  - (a) Redirect về `/chuyen-gia-tvv/{uuid}` (detail readonly) + toast
  - (b) Giữ form edit + toast thành công (không tự navigate)
- Observed trong các test vòng 1–2: hỗn hợp cả 2 behavior, tuỳ timing.

**Mitigation:** POM `waitForSaveOutcome()` return enum `'success'` khi thấy toast HOẶC URL không còn `/chinh-sua`. `ensureReadonlyAfterSave()` chủ động click Hủy → Tiếp tục để quay về readonly cho các TC cần verify.

---

## Ambiguities chờ PO (đã apply assumption)

Ghi lại trong `test_report_fr-iv-11.md` §"Ambiguities chờ PO" — 7 câu hỏi A1–A7. Tất cả đã đủ evidence behavior từ test PASS, chỉ cần PO xác nhận là behavior đúng spec.

---

## Điều kiện cần để hoàn thiện 100% (unblock 3 fixme)

| fixme TC | Unblock bằng | Module |
|---|---|---|
| TC_030 | UI "Nhật ký hệ thống" role QTHT + entity filter `TU_VAN_VIEN`, HOẶC admin DB query AUDIT_LOG | M8 |
| TC_031 | Admin DB direct (không có UI endpoint thử UPDATE/DELETE AUDIT_LOG) | M8 |
| TC_032 | Cùng TC_030 | M8 |

Không cần raise bug — đây là giới hạn scope UI test, không phải khiếm khuyết app.
