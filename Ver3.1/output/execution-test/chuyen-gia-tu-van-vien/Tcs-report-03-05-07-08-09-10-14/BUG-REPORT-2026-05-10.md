# Bug Report — CG/TVV Phase B batch 03+05+07+08+09+10+14 — 2026-05-10

**Tester:** Claude · **Method:** MCP chrome-devtools + 2-source NotebookLM `4dd0675e` verify
**Module:** FR-04 v3.1 — Chuyên gia / Tư vấn viên / TC TV / NHT
**Total bugs:** 5 NEW VALID (3 Critical + 1 High + 1 Medium) + 2 Low + 11 OBS GAP

---

## BUG-CGTVV-022 — Critical 🔴

**Module:** FR-IV-03 Đăng ký TVV — Backend không enforce email duplicate
**Severity:** Critical · **Status:** OPEN · **2-source:** ✅ NotebookLM + spec FR-IV-03 step 5 + ERR-DK-09

**Reproduction:**
1. POST `/api/v1/tu-van-viens` 2 lần với cùng email `confirm.dup.<ts>@x.com`
2. Cả 2 đều trả 201 Created với 2 maTvv khác nhau (TVV-BTP-TW-0045 + TVV-BTP-TW-0046)
3. Verify: GET TVV both vẫn trả OK với cùng email field

**Expected (Spec):**
- FR-IV-03 step 5: "Kiểm tra email duy nhất toàn hệ thống"
- Inputs schema: `email | unique toàn hệ thống` (ràng buộc cứng)
- ERR-DK-09 NGUYÊN VĂN: "Email này đã được sử dụng bởi tư vấn viên khác"

**Actual:**
- Request 1: POST `{email, ...}` → 201 + TVV-BTP-TW-0045
- Request 2: POST `{email same, cccd diff}` → 201 + TVV-BTP-TW-0046 (KHÔNG reject)

**Impact:**
- Vi phạm constraint unique email toàn hệ thống
- Tạo 2 TVV cùng email gây ambiguity với reset password / quên MK / mail kích hoạt
- Block compliance NĐ 77/2008 (mạng lưới TVV phải định danh duy nhất)

**Recommendation:** Backend service add unique validator trên field `email` trước INSERT, return 409 với code `ERR-DK-09` + NGUYÊN VĂN message.

---

## BUG-CGTVV-023 — Critical 🔴

**Module:** FR-IV-07 Phê duyệt TVV — Modal MISSING fields + Backend không enforce ERR-PD-05
**Severity:** Critical · **Status:** OPEN · **2-source:** ✅ NotebookLM Modal MD-PHE-DUYET form + ERR-PD-05 NGUYÊN VĂN

**Reproduction:**
1. Login `cb_pd_tw_01`, navigate detail TVV CHO_PHE_DUYET (TVV-BTP-TW-0019)
2. Click "Phê duyệt" header → Modal "Xác nhận phê duyệt" mở
3. Verify modal form fields: chỉ thấy Title + Body warning + 2 buttons (Hủy/Phê duyệt). KHÔNG có input so_quyet_dinh* hoặc textarea y_kien_phe_duyet
4. Click "Phê duyệt" → Network: POST `/api/v1/tu-van-viens/{id}/phe-duyet` body `{"version":4}` → 200 OK
5. GET TVV detail → trang_thai = CHO_KICH_HOAT, soQuyetDinh = **NULL**

**Expected (Spec):**
- Modal MD-PHE-DUYET phải có form 2 trường:
  - **Số quyết định** (bắt buộc *): format `QĐ-{số}/QĐ-{đơn_vị}`, max 100 ký
  - **Ý kiến phê duyệt**: tùy chọn, max 2000 ký
- Backend phải enforce ERR-PD-05: "Số quyết định công nhận là bắt buộc khi phê duyệt"

**Actual:**
- UI Modal: thiếu cả 2 inputs
- Backend: chấp nhận body `{version}` không có soQuyetDinh → lưu NULL

**Impact:**
- Vi phạm AC1 FR-IV-07 + step 4 inputs `so_quyet_dinh | Cond | Bắt buộc nếu PHE_DUYET`
- Block compliance NĐ 77/2008 (yêu cầu công bố mạng lưới TVV với số QĐ chính thức)
- AUDIT_LOG thiếu trace số QĐ — vi phạm BR-DATA-05 audit trail
- Khi QTHT/BTP Cục Bổ trợ tư pháp xuất danh sách TVV theo Phụ lục 1 QĐ 1322/QĐ-BTP, sẽ thiếu cột so_quyet_dinh

**Recommendation:**
1. UI: thêm 2 inputs vào Modal MD-PHE-DUYET (so_quyet_dinh* + y_kien_phe_duyet)
2. Backend: validator @IsNotEmpty + format regex `^QĐ-\d+/QĐ-.+$` + max 100 ký
3. Trả 422 ERR-PD-05 NGUYÊN VĂN nếu missing

---

## BUG-CGTVV-024 — Critical (Security) 🔴

**Module:** FR-IV-08 Công khai TVV — XSS sanitize không enforce server-side
**Severity:** Critical (Security/OWASP A03 Injection) · **Status:** OPEN · **2-source:** ✅ NotebookLM EC-SEC-06a 3-layer sanitize + Strip list

**Reproduction:**
1. Login cb_nv_tw_01, navigate TVV-BTP-TW-0001 HOAT_DONG
2. POST `/api/v1/tu-van-viens/{id}/cong-khai` body:
   ```json
   {"moTaCongKhai": "<a href=\"javascript:alert(1)\">Click</a><script>alert(2)</script>", "version": 7}
   ```
3. → 200 OK, laCongKhai true
4. GET TVV detail → moTaCongKhai = `<a href="javascript:alert(1)">Click</a><script>alert(2)</script>` (RAW, KHÔNG sanitize)

**Expected (Spec EC-SEC-06a):**
- Server-side sanitize bắt buộc trước INSERT/UPDATE
- Strip list: `<script>`, `<iframe>`, event handlers (`on*`), CSS expressions
- `<a href>`: chỉ allow `http://` + `https://` — **STRIP** `javascript:`, `data:`, `file:`, `vbscript:`
- "KHÔNG tin vào client sanitize (client có thể bị bypass)"

**Actual:**
- Backend lưu raw HTML không strip
- Client-side cũng không strip pre-submit (verified — payload pass through)

**Impact:**
- Vi phạm OWASP Top 10 A03 Injection / EC-SEC-06a quy tắc 3-layer
- Mô tả công khai sẽ đẩy lên Cổng PLQG public — XSS vector cho công dân/DN tra cứu
- Pre-external-API push spec yêu cầu sanitize lần 3 — backend hiện skip

**Recommendation:**
1. Backend: integrate OWASP HTML Sanitizer (Java) hoặc DOMPurify SSR
2. Apply trước INSERT/UPDATE cho tất cả `mo_ta_cong_khai` + tương tự `nhan_xet` (đánh giá)
3. Pre-API push (Cổng PLQG sync): sanitize lần thứ 3
4. Reject hoặc strip silently — quyết định theo BA preference (recommend strip + log warning)

---

## BUG-CGTVV-025 — High 🟡

**Module:** FR-IV-03 — NHT UI entry point missing
**Severity:** High · **Status:** OPEN · **2-source:** ✅ NotebookLM SCR-IV-02 URL `/chuyen-gia-tvv/tao-moi` + sidebar option

**Reproduction:**
1. Login `nht_01` (Sở Tư pháp An Giang)
2. Navigate `http://103.172.236.130:3000/chuyen-gia-tvv/tao-moi`
3. → Redirect `/dao-tao/chuong-trinh/danh-sach` + UI message "Bạn không có quyền truy cập chức năng này"
4. Sidebar: nht_01 thấy "Tư vấn viên / Chuyên gia" + "Người hỗ trợ pháp lý" — click vào → SCR-IV-01 (cũng không có nút Thêm)
5. Backend POST `/api/v1/tu-van-viens` (NHT JWT) → 422 validation error (chứng tỏ có quyền)

**Expected (Spec):**
- SCR-IV-02 đường dẫn `/chuyen-gia-tvv/tao-moi`, NHT có quyền truy cập
- Sidebar dành riêng vai trò NHT có option "Đăng ký TVV vào mạng lưới" → mở thẳng SCR-IV-02
- AC1 FR-IV-03: "Given NHT đã đăng nhập When chọn 'Đăng ký TVV vào mạng lưới' Then form đăng ký mở với 19 trường"

**Actual:**
- UI route block NHT (403 redirect)
- Sidebar không có option "Đăng ký TVV vào mạng lưới"

**Impact:**
- NHT KHÔNG đăng ký được TVV qua UI — Block FR-IV-03 main flow
- Backend đã sẵn sàng nhưng UI không expose → toàn bộ test TC-DK-001..504 BLOCKED qua UI
- 33% B3 tests blocked, 100% NHT đăng ký flow blocked

**Recommendation:**
1. Frontend route guard: cho phép NHT vào `/chuyen-gia-tvv/tao-moi`
2. Sidebar: thêm option "Đăng ký TVV vào mạng lưới" trong nhóm "Mạng lưới Tư vấn viên" cho role NHT
3. Form auto-set `don_vi_id = NHT.don_vi_id` (readonly) per AC1

---

## BUG-CGTVV-026 — Medium 🟢

**Module:** FR-IV-03 — NHT 403 trên TC TV list endpoint (cascade BUG-025)
**Severity:** Medium · **Status:** OPEN · **2-source:** Spec im lặng — verify pending

**Reproduction:**
1. Login nht_01
2. GET `/api/v1/to-chuc-tu-vans?page=1&pageSize=10` → 403 ERR-PERM-SYS-00-01 "Forbidden"

**Expected:** NHT phải xem được list TC TV để chọn `to_chuc_id` trong form đăng ký TVV (form có field `to_chuc_id` per spec FR-IV-03 inputs row 14)

**Actual:** 403 Forbidden — NHT không list được TC TV → ngay cả khi BUG-025 fix UI route, NHT cũng không có data dropdown

**Recommendation:** Backend grant NHT quyền GET `/to-chuc-tu-vans` (ít nhất scope cùng đơn vị) hoặc tạo endpoint dropdown riêng `/api/v1/to-chuc-tu-vans/dropdown` cho NHT

---

## BUG-CGTVV-027 — Medium 🟢

**Module:** UI Header — Display vai trò drift cho user multi-role
**Severity:** Medium (UX) · **Status:** OPEN · **Spec im lặng — drift UX**

**Reproduction:**
1. Login `cb_nv_tw_01` (per users.csv role = `CB_NV_TW`)
2. JWT decode: `vaiTro: ["CB_PD_TW", "CB_NV_TW", "QA_VT_DEL_TEST_R7"]`
3. Header avatar tooltip + chip hiển thị: "CB Nghiệp vụ TW 01" / "**CB_PD_TW**"

**Expected:** Display vai trò chính (matches username convention) hoặc vai trò active session

**Actual:** UI hiển thị vai trò đầu tiên trong array (CB_PD_TW) → confusion với username `cb_nv_tw_01`

**Impact:** UX confusion. User nghĩ mình logged in nhầm role.

**Recommendation:** UI logic chọn vai trò primary từ username convention OR thêm role switcher dropdown.

---

## BUG-CGTVV-028 — Low 🟢

**Module:** FR-IV-09 Đánh giá — Field name drift backend vs spec
**Severity:** Low · **Status:** OPEN · **Spec FR-IV-09 entity DANH_GIA_SAU_VU_VIEC**

**Reproduction:**
- POST đánh giá với body `{diemDungHan: 5}` → 422 "diemThoiGian phải là số"
- Phải dùng field name `diemThoiGian` mới được accept

**Expected:** Field name `diem_dung_han` / `diemDungHan` per spec

**Actual:** Backend dùng `diemThoiGian` (literally "điểm thời gian")

**Impact:** Integration confusion. Documentation cần update.

---

## OBS GAP (9 — chờ BA confirm + cần Dev review)

> **Đã bỏ theo yêu cầu user 2026-05-10:** OBS-CGTVV-031 (Giới tính raw enum) + OBS-CGTVV-034 (Modal Phê duyệt title drift)

Mỗi OBS có đủ thông tin reproduction + expected vs actual + impact + recommendation để Dev đọc trực tiếp action được.

---

### Quick index 9 OBS

| # | OBS ID | Module | Tóm tắt | Action chính |
|---|---|---|---|---|
| 1 | OBS-029 | FR-IV-05 SCR-IV-03 | UI 6 tabs (thừa "HĐ tư vấn") vs spec 5 | BA confirm scope tab + Dev xóa hoặc update spec |
| 2 | OBS-030 | FR-IV-05 SCR-IV-03 | Tab Thẩm định disabled vs ẩn khi HOAT_DONG | Dev đổi `disabled` → conditional render |
| 3 | OBS-032 | FR-IV-10 Tab Lịch sử | Cột table drift "Tên VV/Vai trò/Kết quả" vs spec | Dev align cột theo spec, BA confirm cột mới |
| 4 | OBS-033 | FR-IV-13 SCR-IV-03 | Header MOI_DANG_KY thiếu nút Tiếp nhận | BA quyết Option A (CHANGELOG) hoặc B (SRS body) |
| 5 | OBS-035 | FR-IV-08 Modal Công khai | Warning text drift "rollback" vs spec "giữ lại tái công khai" | Dev sửa warning text + verify hành vi backend |
| 6 | OBS-036 | Auth EC-SEC-03a | Limit 1 phiên CB role thay vì 3 | Dev fix config `MAX_CONCURRENT_SESSIONS` per role |
| 7 | OBS-037 | FR-IV-09 Đánh giá | CB role POST đánh giá được (spec chỉ DN) | Dev thêm role guard + check DN chủ VV |
| 8 | OBS-038 | FR-IV-08 API response | POST /cong-khai chỉ trả `{id, laCongKhai}` thay vì full TVV | Dev mở rộng response payload hoặc UI re-fetch |
| 9 | OBS-039 | FR-IV-03 Đăng ký TVV | Backend bắt buộc `toChucChinhId` (spec optional) | Dev thêm `@IsOptional()` validator |

---

### OBS-CGTVV-029 — UI 6 tabs vs spec 5 (extra "HĐ tư vấn")

**Module:** FR-IV-05 / SCR-IV-03 — Trang chi tiết TVV
**Severity:** OBS GAP (UX/Design choice)

**Reproduction:**
1. Login `cb_nv_tw_01` (hoặc qtht_01)
2. Navigate `/chuyen-gia-tvv/{any-tvv-id}` (ví dụ TVV-BTP-TW-0001)
3. Đếm tabs ở header detail: thấy **6 tabs** (Hồ sơ, Thẩm định, Năng lực, Lịch sử hỗ trợ, **HĐ tư vấn**, Đánh giá)

**Expected (Spec SCR-IV-03):**
- 5 tabs: Hồ sơ, Năng lực, Thẩm định, Lịch sử, Đánh giá

**Actual:**
- 6 tabs (thừa "HĐ tư vấn") — dữ liệu hiển thị: danh sách hợp đồng tư vấn của TVV

**Impact:**
- Nếu intentional → cần update spec SCR-IV-03 + cập nhật BR/AC liên quan tab "HĐ tư vấn"
- Nếu not intentional → cần ẩn tab cho đúng spec
- Impact tester: confusion khi viết TC, không biết tab này dùng FR/BR nào

**Recommendation:**
1. BA xác nhận: tab "HĐ tư vấn" có nằm trong scope FR-IV không, FR/BR/Entity nào?
2. Nếu giữ → bổ sung spec SCR-IV-03 (mô tả columns + filter + permission tab này)
3. Nếu bỏ → Dev xóa tab khỏi UI

---

### OBS-CGTVV-030 — Tab Thẩm định disabled vs ẩn khi HOAT_DONG

**Module:** FR-IV-05 / SCR-IV-03 — Visibility tab Thẩm định theo trạng thái
**Severity:** OBS GAP (drift wording)

**Reproduction:**
1. Login `cb_nv_tw_01`
2. Navigate `/chuyen-gia-tvv/df00f7e1-0d24-4ad2-93f4-132db87749fc` (TVV-BTP-TW-0001 HOAT_DONG)
3. Quan sát tab "Thẩm định" — hiển thị grayed/disabled, không click được

**Expected (Spec):**
- Tab "Thẩm định" **ẩn** (KHÔNG render) khi TVV ở trạng thái HOAT_DONG/TAM_DUNG/VO_HIEU_HOA/MOI_DANG_KY/CHO_THAM_DINH
- Chỉ visible khi DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET

**Actual:**
- Tab vẫn render trong DOM nhưng `aria-disabled="true"` + style grayed
- Click vào → không có phản ứng

**Impact:**
- Behavior đúng (user không vào được tab) nhưng visual UX khác spec
- Accessibility: screen reader vẫn announce tab name → confusion

**Recommendation:**
- Dev: thay vì `disabled`, dùng conditional rendering — `{shouldShowThamDinh && <Tab>}` để tab biến mất hoàn toàn khi không applicable
- Hoặc BA accept design choice "disabled visual" như "informational hint" rằng TVV này có thể có Thẩm định trong tương lai

---

### OBS-CGTVV-032 — Tab Lịch sử cột table drift vs spec

**Module:** FR-IV-10 / SCR-IV-03 Tab Lịch sử hỗ trợ — Bố cục cột bảng VV
**Severity:** OBS GAP (UI design drift)

**Reproduction:**
1. Login `cb_nv_tw_01` (hoặc qtht_01)
2. Navigate `/chuyen-gia-tvv/df00f7e1-0d24-4ad2-93f4-132db87749fc` → click tab "Lịch sử hỗ trợ"
3. Quan sát cột header table

**Expected (Spec FR-IV-10 + SCR-IV-03):**
- 7 cột: **Mã VV, DN, Lĩnh vực, Trạng thái VV, Ngày phân công, Ngày HT, Điểm đánh giá** (1.0-5.0)

**Actual UI:**
- 9 cột: Mã vụ việc, **Tên vụ việc** (extra), Doanh nghiệp, Lĩnh vực, **Vai trò** (extra), Ngày phân công, Ngày hoàn thành, **Kết quả** (thay vì "Trạng thái VV"), **Đánh giá** (label tắt vs spec "Điểm đánh giá 1.0-5.0")

**Impact:**
- Cột "Tên VV" + "Vai trò" thừa so spec → tester confusion khi viết AC; user xem column overflow trên màn nhỏ
- Cột "Kết quả" có thể khác semantic với "Trạng thái VV" (Kết quả = THANH_CONG/KHONG_DAT vs Trạng thái = DANG_XU_LY/HOAN_THANH/...) → semantic drift
- Spec nói "Điểm đánh giá (1.0-5.0)" rõ scale; UI chỉ "Đánh giá" — user không biết đơn vị

**Recommendation:**
1. BA quyết: 2 cột extra "Tên VV" + "Vai trò" có cần thiết không?
   - Nếu cần → bổ sung vào spec FR-IV-10 (entity LICH_SU_HO_TRO_TVV thêm column)
   - Nếu không → Dev xóa khỏi UI
2. Dev: rename "Kết quả" → "Trạng thái VV" cho match spec (nếu data hiển thị là PHAN_CONG_VU_VIEC.trang_thai)
3. Dev: rename "Đánh giá" → "Điểm đánh giá" + thêm đơn vị `/5` (ví dụ "4.5/5")
4. Cũng note: spec yêu cầu "TIMELINE: Hiển thị mốc thời gian phân công + HT của từng VV" — UI hiện tại KHÔNG có timeline component, chỉ table → nếu BA giữ thì Dev cần thêm timeline view

---

### OBS-CGTVV-033 — Header MOI_DANG_KY thiếu nút "Tiếp nhận hồ sơ"/"Bắt đầu thẩm định"

**Module:** FR-IV-13 / SCR-IV-03 — Action header transitions tiền thẩm định
**Severity:** OBS GAP (SPEC-CLARIFY-CGTVV-27 conflict CHANGELOG vs SRS body)

**Reproduction:**
1. Login `cb_nv_tw_01`
2. Navigate detail TVV trạng thái MOI_DANG_KY (ví dụ `/chuyen-gia-tvv/4e8a850f-64fa-4ab4-bda7-598b23e92323`)
3. Quan sát header buttons: chỉ thấy "Quay lại danh sách" + "Sửa hồ sơ"
4. Click tab Thẩm định → thấy buttons "Hủy / Lưu nháp / Gửi KQ / Trình duyệt" (gộp tiếp nhận + thẩm định trong tab)

**Expected (2 spec sources xung đột):**
- **Spec SRS body line 1606 + NotebookLM SCR-IV-03 row 5/6:**
  - Nút "Tiếp nhận hồ sơ" cho TVV MOI_DANG_KY → mở MD-TIEP-NHAN → chuyển CHO_THAM_DINH
  - Nút "Bắt đầu thẩm định" cho TVV CHO_THAM_DINH → chuyển DANG_THAM_DINH
- **CHANGELOG D.2.1 OUT (cherry-pick v3.1):** "OUT FR-IV-13 wrapper, gộp 1 thao tác" → bỏ bước Tiếp nhận, gộp với Bắt đầu thẩm định

**Actual:**
- Header MOI_DANG_KY chỉ có "Sửa hồ sơ", KHÔNG có nút Tiếp nhận hoặc Bắt đầu thẩm định
- UI flow: vào Tab Thẩm định trực tiếp + nhập KQ + click Trình duyệt → state transition
- Backend `/cap-nhat-trang-thai` reject MOI_DANG_KY → CHO_THAM_DINH (xác nhận skip CHO_THAM_DINH state)

**Impact:**
- BA confusion về flow chính thức
- Tester không biết viết TC theo path nào
- AUDIT_LOG có thể thiếu trace cho transition Tiếp nhận riêng

**Recommendation (BA cần quyết):**
1. **Option A: Theo CHANGELOG D.2.1 OUT** → giữ UI hiện tại, update SRS body để xóa nút Tiếp nhận/Bắt đầu thẩm định riêng
2. **Option B: Theo SRS body** → Dev thêm nút "Tiếp nhận hồ sơ" header MOI_DANG_KY + "Bắt đầu thẩm định" header CHO_THAM_DINH; thêm endpoint `/tiep-nhan` riêng
3. SPEC-CLARIFY-CGTVV-27 active — chờ BA confirm trước khi update TC source

---

### OBS-CGTVV-035 — Modal Công khai warning text drift vs spec

**Module:** FR-IV-08 / Modal MD-CONG-KHAI — Warning text dưới form
**Severity:** OBS GAP (UX drift + behavior gap)

**Reproduction:**
1. Login `cb_nv_tw_01`
2. Navigate `/chuyen-gia-tvv/df00f7e1-0d24-4ad2-93f4-132db87749fc` (TVV HOAT_DONG)
3. Click "Công khai lên Cổng PLQG" → Modal MD-CONG-KHAI mở
4. Đọc text dưới form (trên buttons Hủy/Công khai)

**Expected (Spec SCR-IV-03 modal MD-CONG-KHAI):**
- Warning text: "Sau khi công khai, thông tin **{tên TVV}** sẽ hiển thị toàn quốc trên Cổng pháp luật quốc gia. Bạn có thể hủy công khai bất kỳ lúc nào — **mô tả + file vẫn được giữ lại để tái công khai sau**."
- Behavior: BR-PUBLIC-02 — khi Hủy công khai, `mo_ta_cong_khai` + `file_dinh_kem_cong_khai` GIỮ NGUYÊN trong DB (cong_khai=0 nhưng data còn)

**Actual UI:**
- Warning text: "Sau khi công khai, dữ liệu sẽ được đồng bộ tới Cổng PLQG. Nếu đồng bộ thất bại, hệ thống sẽ **rollback** và TVV vẫn ở trạng thái chưa công khai."
- Drift: text nói về "rollback nếu sync fail" thay vì "hủy công khai có thể tái công khai" → mất thông tin BR-PUBLIC-02

**Impact:**
- User KHÔNG biết tính năng "Hủy công khai vẫn giữ data" → có thể nhập lại mô tả khi tái công khai (lãng phí thao tác)
- Test TC-CK-005 (Hủy công khai) PASS PASS API (laCongKhai 1→0), nhưng chưa verify được `mo_ta_cong_khai` có giữ lại không (response 200 chỉ trả `{id, laCongKhai}` — xem OBS-038)
- Compliance NĐ 77/2008: TVV có thể bị tái công bố/tạm dừng nhiều lần — UX cần rõ behavior

**Recommendation:**
1. Dev: sửa warning text modal theo spec NGUYÊN VĂN: "Sau khi công khai, thông tin **{tên}** sẽ hiển thị toàn quốc trên Cổng pháp luật quốc gia. Bạn có thể hủy công khai bất kỳ lúc nào — mô tả + file vẫn được giữ lại để tái công khai sau."
2. Verify backend BR-PUBLIC-02: SQL `SELECT mo_ta_cong_khai, file_dinh_kem_cong_khai FROM TU_VAN_VIEN WHERE id=...` sau Hủy công khai → 2 field này KHÔNG bị NULL
3. Modal Hủy công khai (MD-HUY-CONG-KHAI) cần warning tương tự confirm hành vi giữ data
4. Bonus: thêm UX khi tái công khai → modal pre-filled mô tả cũ (như spec yêu cầu trong TC-CK-005)

---

### OBS-CGTVV-036 — Single-session enforce sai cho CB role (limit 1 phiên thay vì 3)

**Module:** Auth EC-SEC-03a — Giới hạn phiên đồng thời
**Severity:** OBS GAP (security config drift)

**Reproduction:**
1. Mở 2 trình duyệt/tab khác nhau (hoặc 2 isolatedContext)
2. Login cùng user `cb_nv_tw_01` ở cả 2 tab (login bằng OTP=666666)
3. Tab 1 vẫn còn JWT cũ (chưa expired)
4. Tab 1 gọi API bất kỳ → trả **401 ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"**

**Expected (Spec EC-SEC-03a):**
- Tài khoản thông thường (CB_NV_*, CB_PD_*, NHT, TVV, CG, DN): **tối đa 3 phiên đồng thời**
- Khi tạo phiên thứ 4, phiên cũ nhất mới bị hủy
- Chỉ tài khoản QTHT mới giới hạn 1 phiên duy nhất

**Actual:**
- Login lần 2 cb_nv_tw_01 → token tab 1 revoked ngay lập tức
- Hành vi giống QTHT (1 phiên), KHÔNG phải 3 phiên như spec

**Impact:**
- User thực tế (CB NV) làm việc đa thiết bị (PC + tablet) sẽ bị log out random
- Test automation chạy parallel test với same account bị fail random
- Vi phạm EC-SEC-03a

**Recommendation:**
1. Dev kiểm tra config service auth — flag `MAX_CONCURRENT_SESSIONS` per role
2. Set: `QTHT = 1`, `OTHER_ROLES = 3` (theo spec)
3. Verify với test: login 3 phiên → OK; login phiên thứ 4 → revoke phiên cũ nhất (KHÔNG phải phiên thứ 2)

---

### OBS-CGTVV-037 — CB role allowed POST đánh giá TVV (spec chỉ cho DN)

**Module:** FR-IV-09 — Đánh giá TVV sau VV
**Severity:** OBS GAP (permission gap — security)

**Reproduction:**
1. Login `cb_nv_tw_01` (role CB_NV_TW)
2. POST `/api/v1/tu-van-viens/df00f7e1-0d24-4ad2-93f4-132db87749fc/danh-gia` body:
   ```json
   {"diemChuyenMon": 1, "diemThaiDo": 1, "diemThoiGian": 1, "vuViecId": "765920aa-43e4-47c0-a8ce-bf6e9c24e53e", "nhanXet": "Boundary 1.0 test"}
   ```
3. → **201 Created**, đánh giá insert thành công với `diem=1`

**Expected (Spec FR-IV-09 + SCR-IV-03 Tab Đánh giá):**
- Chỉ Doanh nghiệp (role DN, chủ vụ việc) mới có quyền POST đánh giá sau khi VV HOAN_THANH
- Form đánh giá hiển thị trên DN chuyên trang `/doanh-nghiep/...`
- CB NV/PD chỉ READ stats + danh sách đánh giá

**Actual:**
- Backend KHÔNG check role guard — chấp nhận POST từ bất kỳ user authenticated
- Verified: cb_nv_tw_01 (CB role) tạo được đánh giá test trên TVV-BTP-TW-0001

**Impact:**
- Vi phạm RBAC FR-IV-09
- CB NV/PD có thể fake đánh giá → ảnh hưởng `diemDanhGiaTb` của TVV → ảnh hưởng compliance NĐ 77/2008 + Phụ lục 1 BTP
- Audit trail confusion: ai thật sự đánh giá TVV?

**Recommendation:**
1. Dev: thêm role guard `@RequiresRole('DN')` trên endpoint POST `/tu-van-viens/{id}/danh-gia`
2. Backend check thêm: `request.user.id === vu_viec.doanh_nghiep_id` (DN phải là chủ VV)
3. Trả 403 ERR-PERM-SYS-00-01 nếu không phải DN chủ VV

---

### OBS-CGTVV-038 — POST /cong-khai response chỉ trả 2 fields (không full TVV)

**Module:** FR-IV-08 — API response payload `/cong-khai` + `/huy-cong-khai`
**Severity:** OBS GAP (API design + UX cascade)

**Reproduction:**
1. Login `cb_nv_tw_01`
2. POST `/api/v1/tu-van-viens/{tvvId}/cong-khai` body:
   ```json
   {"moTaCongKhai": "TVV chuyên môn cao 10+ năm kinh nghiệm", "version": 6}
   ```
3. → 200 OK, response body:
   ```json
   {"success":true, "data":{"id":"df00f7e1-0d24-4ad2-93f4-132db87749fc", "laCongKhai":true}, "meta":null}
   ```
4. Tương tự với POST `/huy-cong-khai` → response chỉ trả `{id, laCongKhai}`
5. So sánh với POST `/phe-duyet` → trả full TVV object (~30 fields)

**Expected:**
- API design consistency — `/cong-khai` nên trả full TVV object như `/phe-duyet` (gồm version mới, ngayCapNhat, thoiGianDangTai, moTaCongKhai, fileDinhKemCongKhai sau update)
- Hoặc nếu giữ lean response → spec hóa rõ ràng và frontend phải re-fetch detail

**Actual:**
- Response chỉ 2 fields `{id, laCongKhai}`
- Frontend muốn cập nhật state TVV (badge, version, thoiGianDangTai...) phải gọi GET `/tu-van-viens/{id}` thêm 1 lần → +1 round trip

**Impact:**
- UX: badge "Đã công khai" cập nhật trễ; version mismatch khi user thao tác liên tục → race OptLock fail
- Test verify khó: TC-CK-005 verify "mô tả + file giữ lại" (BR-PUBLIC-02) cần GET thêm — không verify được trong response trực tiếp
- Inconsistency với endpoint khác (`/phe-duyet`, `/cap-nhat-trang-thai` đều trả full)

**Recommendation:**
1. Dev: chuẩn hóa response — return full TVV object sau action, thêm field như `version`, `thoiGianDangTai`, `moTaCongKhai`, `fileDinhKemCongKhai`
2. Hoặc thay alternative: trả `{id, laCongKhai, version, thoiGianDangTai, ngayCapNhat}` (lean nhưng đủ để frontend update local state không re-fetch)
3. Frontend update logic: nếu Dev không đổi backend → wrap action call với GET refresh để sync state

---

### OBS-CGTVV-039 — Backend bắt buộc `toChucChinhId`, spec đánh dấu optional

**Module:** FR-IV-03 — Đăng ký TVV
**Severity:** OBS GAP (spec vs impl drift)

**Reproduction:**
1. Login `cb_nv_tw_01` (hoặc nht_01)
2. POST `/api/v1/tu-van-viens` body **không có** `toChucChinhId`:
   ```json
   {
     "hoTen": "TVV no TC test", "loaiTvv": "CG",
     "cccd": "999999999991", "ngaySinh": "1990-01-01",
     "gioiTinh": "NAM", "email": "test@x.com", "dienThoai": "0901234568",
     "diaChi": "test", "linhVucIds": ["bbbbbbbb-0000-4000-8000-000000000013"],
     "trinhDo": "Cử nhân Luật"
   }
   ```
3. → **422 ERR-VAL-SYS-00-01** "toChucChinhId must be a UUID"

**Expected (Spec FR-IV-03 inputs row 14):**
- `to_chuc_id | identifier | N (optional) | FK → TO_CHUC_TU_VAN`
- Trường này tùy chọn → CG hoặc TVV freelance không thuộc tổ chức nào vẫn đăng ký được

**Actual:**
- Backend validator `@IsUUID()` không có `@IsOptional()` → reject 422 nếu missing

**Impact:**
- Block scenario: NHT đăng ký Chuyên gia tự do (CG) không thuộc TC TV nào → KHÔNG đăng ký được
- Vi phạm FR-IV-03 inputs schema
- Cascade với BUG-026 (NHT 403 list TC TV) → NHT không có data dropdown VÀ không bypass được

**Recommendation:**
1. Dev: backend DTO thêm `@IsOptional()` cho field `toChucChinhId`
2. Backend nullable column `to_chuc_chinh_id` trong DB (verify schema)
3. UI form: field "Tổ chức chính" không bắt dấu * — submit được null
4. Test re-validate: POST không có `toChucChinhId` → 201 OK

---

### Đã bỏ khỏi list theo yêu cầu user (2026-05-10)
- ~~OBS-CGTVV-031~~ (Giới tính raw enum "NU"/"NAM" vs label VN "Nữ"/"Nam")
- ~~OBS-CGTVV-034~~ (Modal Phê duyệt title drift "Xác nhận phê duyệt" vs spec "...và công bố?")

**Total OBS GAP gửi Dev: 9 OBS** — 029, 030, 032, 033, 035, 036, 037, 038, 039 (full reproduction + recommendation per item)

---

## Cleanup pending

- TVV-BTP-TW-0001 (Lý Thị Mười Ba) cong_khai = 1 + mo_ta XSS — set 0 hoặc clear mo_ta
- 1 đánh giá test trên TVV-BTP-TW-0001 (diem=1) — cleanup nếu BA muốn fresh data
- ~10 TVV test (TVV-BTP-TW-0036..0046+) — soft-delete OK qua UC FR-IV-01 DELETE

---

## 2-source verify trail

NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` conversation `eb128870-442a-4853-a2bf-19fbd0ed60e0`:

1. ✅ FR-IV-03 step 5 + ERR-DK-09 NGUYÊN VĂN — confirms BUG-022
2. ✅ FR-IV-07 Modal MD-PHE-DUYET 2 fields + ERR-PD-05 NGUYÊN VĂN — confirms BUG-023
3. ✅ EC-SEC-06a XSS 3-layer sanitize + Strip list — confirms BUG-024
4. ✅ SCR-IV-02 URL `/chuyen-gia-tvv/tao-moi` + sidebar option NHT — confirms BUG-025
5. ✅ EC-SEC-03a 3 phiên đồng thời (vs QTHT 1) — explains OBS-036

Local SRS verify:
- `srs-fr-04-chuyen-gia-tvv- v3.1.md:274-358` (FR-IV-03 inputs + processing) — confirm email unique
- `srs-fr-04-chuyen-gia-tvv- v3.1.md:555-628` (FR-IV-07 Modal + ERR-PD-05) — confirm 2 fields + bắt buộc
- `srs-fr-04-chuyen-gia-tvv- v3.1.md:631-685` (FR-IV-08 Công khai) — confirm sanitize requirement
