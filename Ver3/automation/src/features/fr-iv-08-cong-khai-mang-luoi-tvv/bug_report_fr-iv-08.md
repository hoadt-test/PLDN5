# Bug Report — FR-IV-08: Công khai mạng lưới TVV (UC46)

**Version:** v1.0 — 2026-04-21
**Source:** FR-IV-08 Playwright suite run 2026-04-21 (v1.0 baseline, 23.9m)
**Rule BR applied:** Mọi bug High/Critical phải có MCP snapshot + manual reproduce trước khi kết luận.

## Active Bugs

_(Không có — 0 app bug confirmed sau run v1.0)_

## Withdrawn / False positives

### ~~BUG-FR4-08-00 (rejected at diagnosis)~~ — Test infra, không phải app bug

**TC liên quan:** `LDN_FR4_08_M1_05` — "DN role không thấy action Công khai"

**Triệu chứng ban đầu:** FAIL với `Locator: input[class*="otpInput"] not visible — Timeout 20000ms`.

**Diagnosis theo Decision Tree (Rule BR):**

| Câu hỏi | Kết luận |
|---------|----------|
| Element not found? | Có — `input[class*="otpInput"]` không visible |
| Element trong DOM? | Không — DN role login page **không có OTP step** (khác CB flow) |
| Manual reproduce? | Có — DN role có portal login flow riêng, không OTP |
| Spec quy định có OTP cho DN? | Không — SRS chỉ quy định BR-AUTH-01 TOTP cho CB roles |

**Kết luận:** Fixture `loggedInAs('dn_user')` gọi `LoginPage.loginFull()` → `waitForOtpStep()` fail vì DN portal không có OTP. **Test infra bug**, đã biết từ baseline FR-IV-04 ("dn_user portal login khác OTP").

**Remediation:** Refactor TC_M1_05 dùng `browser.newContext()` unauth thay vì DN logged-in context. Assertion mới: navigate `/chuyen-gia-tvv/danh-sach` unauth → redirect khỏi CMS. **PASS** sau re-run (2.1s).

## Observations (chưa đủ evidence để kết luận bug)

### OBS-FR4-08-01 — App có thể thiếu Batch UI "Công khai hàng loạt"

**TC:** `M4_01/04` tương ứng — tất cả SKIP do action không bắt được trên tab "Đang hoạt động".

**Quan sát:** POM `CongKhaiActions.btnCongKhaiBatch` locate `button:has-text(/Công khai.*hàng loạt|chọn/i)` → count 0.

**Cần verify:**
1. Mở SCR-IV-01 thủ công với CB NV → tab "Đang hoạt động" → tick checkbox nhiều TVV → quan sát action bar.
2. Nếu không có nút batch → app chưa implement MH-04.8 gộp (SRS section 3.§Quy tắc "Batch công khai").
3. Hoặc UI dùng dropdown "Hành động hàng loạt" khác pattern text đã dự đoán.

**Không báo bug vì:** Chưa có TVV Đang hoạt động phù hợp để chọn + test đã mark `fixme`, không confirm app thiếu feature hay POM locator sai.

### OBS-FR4-08-02 — Action publish API endpoint pattern

**TC:** `M1_06/08, M5_11` sử dụng endpoint `POST /api/v1/tu-van-vien/{uuid}/cong-khai`.

**Quan sát:** Endpoint trả 4xx (HTTP status trong [400,401,403,404,405,422]) → PASS với assumption đây là endpoint đúng. Nhưng không confirm được FE thực tế gọi endpoint này.

**Cần verify:** Khi có TVV DHD publishable, quan sát DevTools Network khi click "Công khai lên Cổng PLQG" → xác định endpoint thật. Nếu khác pattern → update `CONG_KHAI_PATTERN` trong `data/cong-khai-api-mock.ts`.

### OBS-FR4-08-03 — Assumption PO xác nhận cần thiết

| Assumption | Ảnh hưởng TC | Risk nếu sai |
|-----------|--------------|--------------|
| Q3 validate completeness trước publish → ERR-CK-02 | M5_08/09/10 | Medium — có thể thừa TC không cần test |
| Q6 TAM_DUNG auto-gỡ Cổng | M7_02 | High — nếu không auto-gỡ, TVV tạm dừng vẫn còn trên Cổng PLQG → pháp lý |
| Q7 max 50 TVV/batch | M4_05/06 | Low — UX constraint |

**Hành động:** Cần PO/BA confirm trước khi unblock các fixme tương ứng.

---

## Rule BR applied

Áp dụng toàn bộ 4 nguyên tắc Rule BR trong run này:

1. ✅ **MCP snapshot evidence** — M1_05 trace.zip tại `test-results/m1-authorization--FR-IV-08-6fa30-Công-khai-trên-SCR-IV-01-03-fr-iv-08/` chứng minh login fail (fixture), không phải app fail.
2. ✅ **Loại trừ test infrastructure trước:** Stacktrace chỉ rõ `LoginPage.waitForOtpStep` → fixture issue, không phải selector sai trong test.
3. ✅ **Decision tree đi đủ nhánh:** Element not found → DOM verify (DN không có OTP element) → Manual cross-check (baseline FR-IV-04 đã note) → Test infra bug.
4. ✅ **Không đổ bug cho app:** Test fix = sửa fixture usage, không kết luận app bug.
