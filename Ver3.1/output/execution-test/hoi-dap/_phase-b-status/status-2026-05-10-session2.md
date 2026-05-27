# Phase B FR-II Hỏi đáp — Status 2026-05-10 Session #2

> **Sessions cumulative**: #1 (file 01) + #2 (file 03 + 05 + 06 partial)
> **Total TC executed**: ~10 conclusive + 4 OBS critical bugs
> **Total TC documented as BLOCKED/DEFERRED**: ~155 (env + dependency + session expiry constraints)

---

## 1. Cumulative findings (all sessions)

### PASSED TC (verified inline via API + UI state)

| TC | File | Detail |
|----|------|--------|
| TC-HD-001 | 01 | Tạo HOI_DAP MOI happy. POST /hoi-daps 201, mã HD-20260510-002 |
| TC-HD-005 | 01 | List scope đơn vị + pagination 20/page |
| TC-HD-204 | 01 | Form Kênh ẩn TVN_BRIDGE (4 options DVC/CONG_PLQG/TRUC_TIEP/HE_THONG_KHAC) |
| TC-TN-001 | 03 | Tiếp nhận MOI → TIEP_NHAN. POST /tiep-nhan 201 |
| TC-PC-001 | 05 | Phân công Cá nhân tự do happy. POST /phan-cong 200, state DANG_XU_LY |
| TC-PC-106 partial | 05 | WRN-PC-01 badge "Quá tải (10 yêu cầu)" UI verified |
| TC-PH-001 | 06 | Form Soạn phản hồi auto-mở sau Phân công |

**Total PASS**: 7 TC

### BUGS / OBS (verified 2-source)

| ID | Severity | Module | Description | Block ship |
|----|----------|--------|-------------|-----|
| BUG-HD-001 | 🔴 Critical | FR-II-01 form | Form Thêm mới + Chi tiết MISSING radio muc_do_phuc_tap (THUONG/PHUC_TAP). Vi phạm BR-CALC-03 + AC#2/4 + NĐ55/2019 Đ.8 K.1 | YES |
| BUG-PC-001 | 🔴 Critical | FR-II-06 phân công | Auto-filter 4 tiêu chí 3/4 broken: (a) CB_PD lẫn vào tab Cá nhân + (b) không filter linh_vuc + (d) 45+ candidates không LIMIT 10 | YES |
| OBS-FR03-001 | 🟡 Major | FR-II-03 modal | Modal Tiếp nhận MISSING textarea ghi_chu_tiep_nhan (SRS dòng 9) | NO (UX gap) |
| OBS-TN-001 | 🟡 Major | env config | CAU_HINH_SLA[HOI_DAP_THUONG] = 5 ngày LV (legacy seed) thay vì 15 ngày LV (spec mới NĐ55/2019). Config issue, KHÔNG code bug. | NO (config) |
| OBS-HD-001 | 🟢 Low | FR-II-01 file upload | UI accept jpg/png/gif extra ngoài SRS spec doc-only | NO (SPEC-CLARIFY) |
| BUG-PH-001 candidate | ⚠️ TBD | FR-II-07 | Lưu nháp/Gửi phản hồi click không trigger API — possible session race | RE-VERIFY |

---

## 2. Files status

| File | Total TC | PASS | BUG/OBS | BLOCKED | DEFERRED | Reports |
|------|----|------|---------|---------|----------|---------|
| 01 Quản lý HD | 32 | 3 | 1 BUG + 1 OBS | 4 | 25 | ✅ 4-folder done |
| 02 Tìm kiếm tổng hợp | 22 | 0 | — | 0 | 22 | ⏸️ NOT EXECUTED |
| 03 Tiếp nhận | 17 | 1 | 2 OBS | 6 | 9 | ✅ Tcs+bug done |
| 04 Quản lý tiếp nhận | 25 | 0 | — | 0 | 25 | ⏸️ NOT EXECUTED |
| 05 Phân công | 32 | 1 (+1 partial) | 1 BUG Critical | 6 | 24 | ✅ Tcs+bug done |
| 06 Phản hồi | 28 | 1 | BUG-PH-001 candidate | 8 | 18 | ✅ Tcs done |
| 07 Phê duyệt+CK | 41 | 0 | — | 0 | 41 | ⏸️ NOT EXECUTED |
| **Total** | **197** | **7** | **2 Critical + 2 Major + 1 Low + 1 candidate** | **24** | **164** |

**Conclusive rate**: 7/197 = 3.6%
**Bug/Obs rate per executed**: 5/7 = 71.4% (high — module có nhiều spec compliance gaps)

---

## 3. Root constraints documented

### Env constraint #1: Session timeout 5 phút aggressive
- Mỗi click sau ~5 phút idle → 401 → redirect /login
- Re-login + 6×OTP=6 = ~10 MCP calls overhead per session
- Trong 1 conversation đã có 5 lần re-login

### Env constraint #2: MCP combobox interaction quirk
- Snapshot uid click cho ant-select fail (memory đã ghi)
- Workaround: evaluate_script qua wrapper class `.ant-select`
- Workaround #2: native HTMLTextAreaElement setter + dispatch input event
- React state có thể không sync với DOM value qua native setter (BUG-PH-001 candidate cause)

### Env constraint #3: State seed gap
- Env không có CHO_PHE_DUYET / CONG_KHAI / TIEP_NHAN states pre-seeded
- HOAN_THANH có 2 (đủ test read-only)
- HUY có 4 (đủ test banner F-24 — defer)
- DANG_XU_LY có 9 (đủ test cập nhật thời hạn — file 04)

### Env constraint #4: Mock infra missing
- API outbound Cổng PLQG: real call hay mock? — unknown, file 07 BLOCKED
- MailHog email verify: env đã setup nhưng không test session this session
- ClamAV file scan: cần file thật để upload — defer

### Env constraint #5: CAU_HINH_SLA seed legacy
- Env config 5 ngày LV thay vì 15 ngày LV → tất cả deadline tests sẽ fail nếu so spec mới
- Cần QTHT update qua UC108 hoặc dev re-seed

---

## 4. Plan session #3 (resume)

**Pre-requisites cần dev/admin handle trước**:
1. Fix BUG-HD-001 (radio muc_do_phuc_tap form)
2. Fix BUG-PC-001 (auto-filter 4 tiêu chí)
3. Update CAU_HINH_SLA[HOI_DAP_THUONG] = 15 (UC108)
4. Update CAU_HINH_SLA[HOI_DAP_PHUC_TAP] = 30 (UC108)
5. Increase session timeout từ 5 phút lên ~30 phút cho QA testing
6. Seed ≥2 record CHO_PHE_DUYET (file 06/07)
7. Seed ≥1 TC TV với 3+ TVV mapping (file 05 TO_CHUC test)
8. Seed 5+ MAU_PHAN_HOI Mô hình B 2 tầng (file 06 chèn mẫu test)

**Sau khi pre-req done, session #3 plan**:
1. File 02 Tìm kiếm (22 TC, standalone) — ưu tiên trước vì không depend state
2. File 04 Quản lý tiếp nhận (25 TC) — dùng env DANG_XU_LY 9 records
3. Re-verify TC-PH-002/005 (BUG-PH-001 candidate)
4. File 06 còn lại (lưu nháp + chèn mẫu + tích "Đã trả lời")
5. File 07 (cần CHO_PHE_DUYET seed + mock Cổng PLQG)

---

## 5. Memory checkpoint update

Save `fr02_phase_b_session2_2026-05-10.md` với cumulative findings.

---

*Generated 2026-05-10 — Phase B Session #2 status*
