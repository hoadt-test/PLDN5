# Bug Report — FR-IV-03 · Đăng ký tham gia mạng lưới TVV (UC41)

**Date:** 2026-04-21 · **Tester:** Automation (canbo_tinh, nht_user)
**Env:** `http://103.172.236.130:3000/chuyen-gia-tvv/tao-moi`
**Verification suite:** `src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/_verify/verify-bugs-fr-iv-03.spec.ts`
**Run verify:** `npx playwright test --project=fr-iv-03-verify`

## Rule BR — Verification Status

| Bug ID | Severity | Status | Evidence |
|---|---|---|---|
| BUG-FRIV03-01 | Medium | **CONFIRMED** (verify PASS) | `test-results/verify-bug-01-orgRequired.png` + validation array |
| BUG-FRIV03-02 | High | **CONFIRMED** (verify PASS) | `test-results/verify-bug-02-diaBan.png` + validation array |
| BUG-FRIV03-03 | High | **CONFIRMED** (UI layer — cần verify backend) | `test-results/verify-bug-03-fileRequired.png` + validation array |
| BUG-FRIV03-04 | Medium | **CONFIRMED** (UI layer — cần verify backend) | `test-results/verify-bug-04-filePrompt.png` + UI prompt text |
| BUG-FRIV03-05 | High | **CONFIRMED** (verify PASS — 6 route probed, tất cả block/no-form) | `test-results/verify-bug-05-nht-no-register-route.png` + probe results JSON |

---

## BUG-FRIV03-05 · High · UC41 Chuyên trang NHT đăng ký TVV chưa implement

**Module:** M1 — Truy cập & Phân quyền
**Verify test:** `BUG-FRIV03-05 [High] UC41 chuyên trang NHT — NHT không có route tự đăng ký TVV`

**Spec:** FR-IV-03 Actor: Người hỗ trợ (NHT). Precondition: "NHT đã đăng nhập trên chuyên trang". UC41 flow: NHT tự đăng ký → trạng thái MOI_DANG_KY.

**Verification (Rule BR):**
1. Login `nht_user` với OTP=666666 → **OK**, vào `/dashboard`.
2. Probe 6 routes khả dĩ cho chuyên trang đăng ký:

| Route | finalUrl | Blocked | Has Register Form |
|---|---|---|---|
| `/chuyen-trang/tvv/dang-ky` | `/login` | ✓ | ✗ |
| `/portal/tvv/dang-ky` | `/login` | ✓ | ✗ |
| `/dang-ky-tvv` | `/login` | ✓ | ✗ |
| `/chuyen-trang/tvv` | `/login` | ✓ | ✗ |
| `/chuyen-gia-tvv/tao-moi` | `/403` | ✓ | ✗ |
| `/chuyen-gia-tvv/danh-sach` | `/403` | ✓ | ✗ |

3. Không tìm thấy bất kỳ route public nào cho NHT có form đăng ký TVV.

**Evidence:** `test-results/verify-bug-05-nht-no-register-route.png` + annotation `Route probes: ...`

**Impact:** UC41 user story chưa delivery. Toàn bộ SRS field #1 "kiểm tra NHT chưa có hồ sơ đang chờ" + ERR-DK-01 không thể test end-to-end.

**Recommendation:** Implement chuyên trang NHT (route `/chuyen-trang/tvv/dang-ky` hoặc tương đương) với form SCR-IV-02 đúng SRS: auto-gen ma_tvv, trạng thái `MOI_DANG_KY`, gửi email CB NV cùng đơn vị.

---

## BUG-FRIV03-01 · Medium · Tổ chức chính bắt buộc (SRS nói tùy chọn)

**Module:** M4 · **Verify test:** `BUG-FRIV03-01 [Medium]`

**Spec:** FR-IV-03 field #10 `to_chuc_id` — `Bắt buộc: N` (tùy chọn). SCR-IV-02 đánh dấu `Tổ chức chính *` → spec mismatch nội tại SRS.

**Verification:** Submit form rỗng → validation array:
```json
["Họ tên là bắt buộc","Ngày sinh là bắt buộc","Giới tính là bắt buộc","CCCD là bắt buộc","Email là bắt buộc","Số điện thoại là bắt buộc","Địa chỉ là bắt buộc","Trình độ là bắt buộc","Tổ chức chính là bắt buộc","Phải chọn ít nhất 1 lĩnh vực"]
```
→ `orgRequired=true`. **CONFIRMED app-side.**

**Evidence:** `test-results/verify-bug-01-orgRequired.png`

**Recommendation:** Chốt với PO: nếu bắt buộc là intent, cập nhật SRS FR-IV-03 field #10 → `Y`. Ngược lại, UI cần cho phép submit không có Tổ chức chính.

---

## BUG-FRIV03-02 · High · Địa bàn hoạt động KHÔNG bắt buộc (SRS SCR-IV-02 nói bắt buộc)

**Module:** M4 · **Verify test:** `BUG-FRIV03-02 [High]`

**Spec:** SCR-IV-02 Accordion 3: `Dia ban hoat dong * (multi-select, DON_VI tinh/TP)`.

**Verification:** Submit form rỗng → validation array KHÔNG có "Địa bàn bắt buộc" (`diaBanRequired=false`). **CONFIRMED app-side.**

**Evidence:** `test-results/verify-bug-02-diaBan.png`

**Impact:** TVV có thể được công nhận mà không gắn địa bàn → violate BR-AUTH-08 (phân quyền dữ liệu theo đơn vị), có thể dẫn đến cross-unit leak như BUG-FR2-02-12.

**Recommendation:** Enforce `dia_ban_ids >= 1` ở backend + UI.

---

## BUG-FRIV03-03 · High · File bằng cấp KHÔNG bắt buộc (SRS ERR-DK-03) — UI layer

**Module:** M5 · **Verify test:** `BUG-FRIV03-03 [High]`

**Spec:** FR-IV-03 field #11 `file_bang_cap` — `Bắt buộc: Y`, error `ERR-DK-03: "Bằng cấp/chứng chỉ là bắt buộc"`.

**Verification:** Submit form rỗng → validation array KHÔNG có ERR-DK-03 (`fileRequired=false`). **CONFIRMED UI layer.**

**Evidence:** `test-results/verify-bug-03-fileRequired.png`

**Limitation của verification:** Chỉ test UI layer. Chưa test backend — có thể backend vẫn reject request không có file. Cần bổ sung test:
- Gửi POST `/api/v1/tu-van-viens` với full payload nhưng `file_bang_cap = []` → expect 4xx với code ERR-DK-03.

**Impact (nếu backend cũng không enforce):** TVV được công nhận không có bằng cấp → vi phạm NĐ77/2008 (BR-LEGAL-04).

**Recommendation:** Enforce bắt buộc file PDF bằng cấp ở cả UI và backend.

---

## BUG-FRIV03-04 · Medium · File whitelist rộng + 20MB (SRS PDF 10MB) — UI layer

**Module:** M5 · **Verify test:** `BUG-FRIV03-04 [Medium]`

**Spec:** FR-IV-03 field #11: `PDF, max 10MB/file`; SCR-IV-02: `PDF only, 10MB/file, tổng 50MB`.

**Verification:** UI prompt text: `"Tối đa 1 tệp. Định dạng: .doc, .docx, .xls, .xlsx, .pdf, .jpg, .png. Dung lượng tối đa: 20MB."` → `allowsDoc=true, allows20MB=true`. **CONFIRMED UI layer.**

**Evidence:** `test-results/verify-bug-04-filePrompt.png`

**Limitation:** Chưa test backend có reject file .doc / 20MB hay không. Cần thêm backend test: POST file .doc với correct payload → check response.

**Impact (nếu backend cũng accept):** Attack surface cho file macro malware (.doc/.xls), DoS 20MB.

**Recommendation:** Thu hẹp whitelist UI + backend về PDF only + 10MB/file + 50MB tổng theo SRS.

---

## BUG-FRIV03-06 · High · Không gửi email notification cho CB NV cùng đơn vị (SRS Processing bước 5)

**Module:** M6 · **Discovery test:** `_unblock/attempt-skipped.spec.ts M6 TC-11/12`

**Spec:** SRS FR-IV-03 Processing bước 5: "Gửi thông báo cho CB NV cùng đơn vị".

**Verification (via MailHog API):**
- Trước khi tạo TVV: MailHog `total=16`
- Sau khi submit form thành công (URL → `/chuyen-gia-tvv/{uuid}`): MailHog `total=16`
- **delta = 0** → không có email nào được gửi.

**Evidence:** annotation trong `fr-iv-03-unblock` run: `[observation] MailHog before=16, after=16, new=0`.

**Recommendation:** Backend implement SMTP notification to CB NV trong cùng `don_vi_id` khi INSERT TU_VAN_VIEN mới.

---

## BUG-FRIV03-07 · High · Không gửi email notification cho NHT sau đăng ký (SRS Output #4)

**Module:** M7 · **Discovery test:** `_unblock/attempt-skipped.spec.ts M7 TC-03`

**Spec:** SRS FR-IV-03 Outputs #4: `thong_bao = "Đăng ký thành công, chờ thẩm định"`. Postcondition: "NHT theo dõi được trạng thái".

**Verification:**
- Query MailHog filter by recipient = NHT email (auto-generated `auto_tvv_nht_email_*@test.com`)
- Total MailHog items = 16, emails to NHT = **0**

**Evidence:** annotation `[result] Không có email gửi về NHT — app chưa implement notification`.

**Recommendation:** Implement email template + SMTP gửi confirmation đến NHT ngay sau tạo TVV.

---

## Tổng kết

| # | Severity | Module | Mô tả rút gọn | Verify Status |
|---|---|---|---|---|
| 01 | Medium | M4 | Tổ chức chính bắt buộc (SRS nói tùy chọn) | ✓ CONFIRMED app-side |
| 02 | High | M4 | Địa bàn KHÔNG bắt buộc (SRS nói bắt buộc) | ✓ CONFIRMED app-side |
| 03 | High | M5 | File bằng cấp KHÔNG bắt buộc (ERR-DK-03) | ✓ CONFIRMED UI layer (cần verify backend) |
| 04 | Medium | M5 | File whitelist 20MB + doc/xls/jpg/png | ✓ CONFIRMED UI layer (cần verify backend) |
| 05 | High | M1 | UC41 chuyên trang NHT chưa impl | ✓ CONFIRMED (6 route probe) |
| 06 | High | M6 | Không gửi email CB NV (SRS Proc bước 5) | ✓ CONFIRMED (MailHog delta=0) |
| 07 | High | M7 | Không gửi email NHT (SRS Output #4) | ✓ CONFIRMED (MailHog 0 emails to NHT) |

**Rule BR complete:**
- 7/7 bugs có verify/discovery test PASS với evidence path `.png` hoặc MailHog API capture.
- BUG-03 và BUG-04 được đánh dấu **UI layer** — cần verify thêm backend response để upgrade confidence.
- BUG-01/02 nên được PO/BA review để quyết định intent.

**Positive findings (không phải bug):**
- CSRF: Backend reject POST không auth với 401 (SECURE) — TC-18 M6 PASS.
- Empty PDF: App REJECT empty file — TC-09 M5 PASS.
- MOI_DANG_KY trạng thái: TVV mới xuất hiện trên tab "Mới đăng ký" — đúng SRS state machine SM-TVV `[*] → MOI_DANG_KY`.

**Không có bug nào được raise chỉ dựa vào test FAIL (tuân Rule BR "Test FAIL ≠ App Bug").**
