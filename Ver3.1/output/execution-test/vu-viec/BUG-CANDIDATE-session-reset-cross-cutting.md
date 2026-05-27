# BUG Candidate — Session Reset Anomaly (Cross-Cutting)

> **Status:** ❓ Pending dev verify — chưa log chính thức vì cần dev/devops xác nhận root cause
> **Severity đề xuất:** **Major** (UX block + bảo mật anti-pattern + block automation test)
> **Module:** Cross-cutting (auth/session — không thuộc FR cụ thể nào, có thể nằm trong FR-VIII Quản trị HT hoặc Phụ lục Bảo mật)
> **Phát hiện trong:** W3.2 Vụ việc Phase B execution 2026-05-10
> **Reporter:** QA — cb_nv_tw_01 (Playwright MCP)

## TL;DR

Trong khi chạy QA Phase B FR-V.I (Vụ việc), tôi gặp hiện tượng **session bị reset bất thường** sau ~5-10 phút sử dụng app, đặc biệt khi navigate cross-page hoặc tương tác với modal phức tạp. App đá user về `/login` mặc dù mới đăng nhập + chưa idle hết spec timeout. Cần dev/devops verify đây là **bug thực sự** hay **tính năng có chủ đích nhưng chưa rõ ràng cho user**.

---

## 1. Symptom — Quan sát thực tế

### Reproduce sequence (đã xảy ra ≥6 lần trong session 2026-05-10 09:00-10:15)

```
1. Login cb_nv_tw_01 / Secret@123 + OTP 666666 → /dashboard (PASS)
2. Click sidebar "Quản lý vụ việc hỗ trợ pháp lý" → /vu-viec/danh-sach (PASS)
3. Sử dụng app bình thường (5-10 phút active, không idle)
   - Click các tab DS
   - Click VV detail
   - Click action button [Kiểm tra hồ sơ]
   - Submit modal
4. Tại 1 thời điểm sau navigation (đặc biệt khi click combobox dropdown trong modal Phân công), 
   page bị **redirect về /login** mất phiên → phải re-login + OTP lại
```

### Network evidence

Khi check `list_network_requests` lúc bị đá ra:
```
POST /api/v1/auth/login → [401] Unauthorized
GET /api/v1/auth/me → [401] Unauthorized
Response body: {"success": false, "error": {"code": "ERR-AUTH-LOGIN-01", ...}}
```

### Timestamp evidence

Trong session test 2026-05-10:
| Lần | Login at | Reset at | Khoảng cách | Action trigger reset |
|-----|----------|----------|------------:|----------------------|
| 1 | 08:59:29 | ~09:00 (sau click VV detail) | <2 phút | navigate `/vu-viec/9cc24b55...` |
| 2 | 09:02:33 | ~09:42 (sau idle ~30 phút? hoặc sau navigate query param) | ~40 phút | navigate `/vu-viec/danh-sach?tab=CHO_TIEP_NHAN` |
| 3 | 09:43 | ~09:50 | ~7 phút | submit form login dn_01 fail (401) — có thể trigger toàn bộ session bị invalid? |
| 4 | 09:52 | ~09:54 | ~2 phút | click dropdown combobox trong modal Phân công |

→ **Pattern không nhất quán**: lúc 2 phút bị đá, lúc 40 phút mới đá. Có thể do trigger khác nhau, không thuần idle timeout.

---

## 2. Hypothesis — Có thể là Bug hay Feature?

### Hypothesis A: BUG — sessionStorage-only auth không persist qua full reload

**Bằng chứng:**
- Theo `Ver3.1/CLAUDE.md` ghi rõ:
  > *"App auth lưu trong sessionStorage key auth-store (verified 2026-04-21, không cookie HttpOnly). navigate_page URL = full reload = app re-init check BE session → redirect /login nếu backend không chấp nhận"*

- `sessionStorage` là **per-tab storage**, mất khi:
  - Tab close
  - Tab navigate to a different origin
  - Một số navigation pattern (đặc biệt với query params + history API conflict)

**Nếu là BUG:**
- App nên dùng **HttpOnly + Secure Cookie** cho session token (best practice OWASP ASVS V3.2)
- Hoặc dùng **localStorage** với JWT có refresh token strategy
- sessionStorage cho auth = anti-pattern hiện đại

### Hypothesis B: FEATURE — Idle timeout có chủ đích

**Bằng chứng cho:**
- Bảo mật cao cho hệ thống Nhà nước (cấp Bộ Tư pháp) — short timeout giảm rủi ro session hijack
- 1 số ngân hàng/CPĐT cũng có timeout 5-10 phút

**Bằng chứng phản:**
- Reset xảy ra trong vòng **2 phút** sau login lúc đang ACTIVE (không idle) — trigger không phải idle timeout
- Không có warning modal "Phiên sắp hết hạn, bấm OK để gia hạn" — UX gap

### Hypothesis C: BUG — JWT TTL quá ngắn nhưng không có refresh token rotation

**Bằng chứng:**
- Lần test 1 → reset trong <2 phút có thể do JWT exp = 5 phút và lỗi refresh

**Verify cần:**
- Decode JWT trong response login để xem `exp` field
- Check có refresh token endpoint không

### Hypothesis D: BUG — Race condition khi auth-check timing

**Bằng chứng:**
- Reset xảy ra ngay sau click combobox Antd dropdown — không phải full reload, có thể là do app component re-render trigger auth re-check, gặp race condition với stale token

### Hypothesis E: TOOL ISSUE — Playwright MCP context isolation

**Bằng chứng:**
- Playwright MCP có thể reset browser context dưới 1 số điều kiện
- Tuy nhiên user thực dùng browser thường có thể không gặp

**Verify cần:**
- User QA test thủ công với browser thường (Chrome/Edge) → có gặp same issue không?

---

## 3. Verify steps cho dev/devops

### Test 1: Idle timeout có chính xác không?

```
1. Login cb_nv_tw_01 → /dashboard
2. Mở DevTools Network tab + Application tab
3. Sit idle 1 phút, 5 phút, 10 phút, 30 phút
4. Sau mỗi mốc → click 1 nút → check có bị redirect /login không?
5. Ghi nhận: timeout thực tế là bao nhiêu phút?
```

### Test 2: sessionStorage có bị clear khi navigate?

```
1. Login → mở DevTools > Application > Storage
2. Check sessionStorage có key "auth-store" với token
3. Click sidebar (SPA route) → check sessionStorage giữ nguyên?
4. Click link href ngoài hoặc gõ URL trực tiếp `/vu-viec/danh-sach?tab=X` → 
   check sessionStorage còn không?
5. F5 refresh trang → check sessionStorage còn không?
```

### Test 3: JWT TTL kiểm tra

```javascript
// Trong Console DevTools sau khi login:
JSON.parse(atob(JSON.parse(sessionStorage.getItem('auth-store')).state.token.split('.')[1]))
// → đọc field "exp" và "iat", tính TTL
```

### Test 4: Có HttpOnly cookie không?

```
DevTools > Application > Cookies > 103.172.236.130:3000
Tìm cookie chứa token với HttpOnly=✓
Nếu không có → app không dùng cookie auth → confirm Hypothesis A
```

### Test 5: Refresh token rotation có hoạt động không?

```
1. Login → check Network có endpoint /auth/refresh không
2. Sau khi token sắp hết hạn (vd 80% TTL), FE có tự gọi /auth/refresh không?
3. Nếu không có refresh strategy → user bị đá ra mỗi khi JWT exp
```

### Test 6: Race condition trên modal dropdown

```
1. Login → vào modal phức tạp (vd Phân công TVV)
2. Click combobox với dropdown lớn (>20 items)
3. Network tab: check có request /auth/me hoặc /api/v1/me trùng timing với dropdown render?
4. Nếu có request 401 → confirm race condition
```

---

## 4. So sánh best practice (OWASP)

| Aspect | Best practice 2025 | App hiện tại |
|--------|--------------------|--------------|
| Token storage | HttpOnly + Secure + SameSite Cookie | sessionStorage (verified per CLAUDE.md) |
| TTL access token | 15-30 phút | Cần verify (có thể quá ngắn) |
| Refresh token | Có rotation, sliding window | Cần verify |
| Idle timeout warning | Modal "Phiên sắp hết hạn, gia hạn?" 2-5 phút trước expire | Không có (user bị đá đột ngột) |
| Persist after F5 | ✅ qua HttpOnly cookie hoặc localStorage | ❌ sessionStorage có thể mất |
| Multi-tab support | ✅ token shared qua cookie | ❌ sessionStorage per-tab |

→ App vi phạm **3-4 best practice** auth/session.

---

## 5. Impact

### UX impact (cho user thật)
- User đang điền form 30+ field → bị đá ra → mất hết data → re-login → bắt đầu lại = frustration
- User mở 2 tab cùng làm việc → tab nào active mới giữ session → tab cũ vô dụng
- Không có warning "phiên sắp hết hạn" → user mất context đột ngột

### Business impact
- DN khi gửi HS qua chuyên trang DN cũng có thể gặp same issue → DN từ bỏ submit → ảnh hưởng tỷ lệ submit thành công
- CB nghiệp vụ làm workflow dài (tiếp nhận → kiểm tra → phân công → đánh giá) bị gián đoạn → giảm productivity

### QA impact
- **Block automation test** workflow walking nhiều bước (vừa rồi tôi không đi hết flow VV được)
- Mỗi re-login = ~50s overhead × N TC = không khả thi cho test 294 TC
- Không thể test long-running flow (vd VV vòng đời 14 ngày SLA)

### Security impact (debate)
- Sessionstorage cho auth bị XSS attack có thể đọc được (nếu app có XSS lỗ hổng) — nguy hiểm
- HttpOnly cookie = JS không đọc được = an toàn hơn

---

## 6. Đề xuất action

### Option A — Confirm BUG → Log chính thức + Fix

Nếu dev verify ra **(1) idle timeout < 30 phút HOẶC (2) sessionStorage clear bất thường HOẶC (3) thiếu refresh token strategy** → **xác nhận BUG**.

**Recommend fix:**
1. **Migrate auth từ sessionStorage → HttpOnly Cookie** (preferred) hoặc localStorage
2. **Implement refresh token rotation** với sliding window
3. **Thêm idle timeout warning modal** 2 phút trước expire (option [Gia hạn]/[Đăng xuất])
4. **Standardize TTL**: access token 30 phút + refresh token 8 giờ (typical)

### Option B — Confirm FEATURE → Document rõ + Improve UX

Nếu dev confirm **đây là chủ đích** (high security) → **vẫn cần improve**:
1. Document rõ trong user manual: "Phiên giới hạn N phút để bảo mật"
2. Thêm warning modal trước khi expire
3. Form auto-save draft mỗi 30s để không mất data

### Option C — Verify Tool Issue (Playwright MCP) → Loại trừ

Test thủ công với Chrome/Edge user thường:
- Nếu user thật KHÔNG gặp → tool issue, log thấp severity
- Nếu user thật CŨNG gặp → confirm BUG real, severity Major

---

## 7. Tham chiếu

- **CLAUDE.md project Ver3.1** đoạn `## Gstack browse — LEGACY / FALLBACK` ghi rõ pattern: *"App auth lưu trong sessionStorage key auth-store"*
- **OWASP ASVS V3.2 — Session Management**: https://owasp.org/www-project-application-security-verification-standard/
- **OWASP Top 10 A07:2021 - Identification and Authentication Failures**
- **JWT Best Practices RFC 8725**: https://datatracker.ietf.org/doc/html/rfc8725

---

## 8. Q&A để dev xác nhận

**Q1.** Token TTL hiện tại bao nhiêu phút (access token + refresh token)?
**Q2.** Auth storage cụ thể nằm ở đâu? Cookie HttpOnly hay sessionStorage hay localStorage?
**Q3.** Có endpoint `/auth/refresh` không? FE có gọi tự động trước khi token expire không?
**Q4.** Có scheduled invalidation nào (logout all session khi user đổi password, role thay đổi, etc.)?
**Q5.** Có rate limit cho `/auth/login` không? (Có thể trigger lock account → 401 toàn cục)
**Q6.** Trong code FE, navigate router (vd `react-router push`) có trigger re-fetch /auth/me không? Nếu có → có handle 401 graceful không?
**Q7.** SRS có spec session timeout cụ thể không? (cần check FR-VIII Quản trị HT hoặc Phụ lục bảo mật)

---

## 9. Bằng chứng đính kèm

- Screenshot: `.playwright-mcp/page-2026-05-10T09-50-41-154Z.yml` (login screen sau khi bị đá)
- Network log: `POST /api/v1/auth/login → 401` lặp lại trong session
- CLAUDE.md note: "navigate_page URL = full reload = app re-init check BE session"
- Memory log: `fr05_w32_phase_b_b1_progress_2026-05-10.md` ghi 6 lần re-login trong 1 session

---

**File này gửi dev/devops review để quyết định:**
- (a) Confirm BUG → log chính thức Severity Major + plan fix
- (b) Confirm FEATURE → document + improve UX
- (c) Tool issue → đóng case này

QA chờ feedback từ dev để cập nhật bug-report tổng hợp.
