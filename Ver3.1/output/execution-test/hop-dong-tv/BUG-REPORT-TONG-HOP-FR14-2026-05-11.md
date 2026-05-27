# BUG REPORT TỔNG HỢP — FR-X.3 Hợp đồng Tư vấn (Phase B execution)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-14 / Nhóm X.3 Quản lý Hợp đồng Tư vấn (W4.1)
> **Session executed**: Phase B 2026-05-11 — 6 file/85 TC
> **Reports nguồn**:
> - `report-01-TC-quan-ly-hd-tv-CRUD/` (26 TC) — 5 BUG + 1 OBS GAP
> - `report-02-TC-moc-tien-do/` (9 TC) — 0 BUG (8 BLOCKED, 1 UI surface PASS)
> - `report-03-TC-thanh-toan-giai-doan/` (11 TC) — 0 BUG (9 BLOCKED, 2 UI surface PASS)
> - `report-04-TC-lien-ket-vu-viec/` (11 TC) — 1 BUG Critical (10 BLOCKED bởi bug)
> - `report-05-TC-tim-kiem-hd-tv/` (12 TC) — 1 BUG Major
> - `report-06-TC-permission-matrix/` (16 TC) — 0 BUG (15 BLOCKED rate-limit)
> - Summary: `_phase-b-summary-2026-05-11.md`
>
> **Total TC executed**: 25/85 PASS (29.4%) + 52 BLOCKED + 7 BUG + 1 OBS GAP
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (queried 2026-05-11, source id `4145e0ed-2a1d-4118-abe4-9a3052e77212`) + SRS local `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md` (524 lines)
> **Account chính**: cb_nv_tw_01 (CB_PD_TW + CB_NV_TW đa vai trò) / Secret@123 / OTP 666666
> **URL list**: `/hop-dong-tv/danh-sach`
> **API base**: `/api/v1/hop-dong-tu-vans` (PATCH update, không PUT)

---

## 🔄 Session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Phase A 2026-05-10 (memory `fr14_w41_phase_a_done.md`) | 0 (chỉ TC writing, Codex 2 P0 RESOLVED ngay trong Phase A) | 0 | 0 | 0 |
| Phase B 2026-05-11 (cumulative 6 file) | 7 BUG VALID + 1 OBS GAP + 5 DROPPED sau 2-source | 7 BUG + 1 OBS | 0 | 0 |
| **CUMULATIVE** | **7 BUG + 1 OBS GAP + 5 DROPPED (active 0)** | **7 BUG VALID + 1 OBS** | **0** | **0** |

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Phase A 2026-05-10 | Phase B 2026-05-11 | Cumulative VALID | Block ship |
|-----------|---------------------|---------------------|------------------|------------|
| 🔴 BUG Critical | 0 | 2 (FUNC-001 ben_a not auto / LVV-001 accordion VV missing) | **2** | YES |
| 🟡 BUG Major | 0 | 5 (FUNC-002 noi_dung / FUNC-003 ghi_chu / FUNC-004 file_dinh_kem / AUDIT-001 Nhật ký / HDTK-001 TVV filter) | **5** | YES |
| 🟢 BUG Medium | 0 | 0 | 0 | — |
| 🟡 OBS GAP (chờ BA) | 0 | 1 (mã HĐ 4-digit vs 3-digit) | **1** | NO (BA review) |
| ❌ DROPPED sau 2-source | — | 5 (valuemax HTML default / err-code generic / TVV inactive seed / extra fields entity-driven / empty msg wording) | 0 | — |
| 📋 SPEC-CLARIFY active | 6 carry-over từ Phase A + 3 mới | 3 mới (HDTV-14 RESOLVED + HDTV-15 + HDTV-16) | **8** | BA review |
| 🚫 ENV BLOCKER cross-cut | — | BUG-ENV-001 (token revoke + rate-limit 429) → block 52 TC | **1** | YES (Ops fix env) |
| **Tổng VALID** | — | — | **7 BUG + 1 OBS + 8 SPEC + 1 ENV** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### BUG-HDTV-FUNC-001 (Critical, Phase B 2026-05-11) — Field "Bên A" KHÔNG auto-fill từ đơn vị user

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Vi phạm data integrity (user có thể typo tên đơn vị) |
| **Module** | FR-X.3-01 (UC159) — Form Tạo/Sửa HĐ — Thông tin chung |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-HDTV-001 happy path + TC-HDTV-023 (cấp đơn vị) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` citation 1 cited_table row 3 nguyên văn + SRS line 81 + SRS line 278 SCR-X3-01 row#6 |
| **Detail file** | [`report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md`](report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md) |

**Mô tả**: Trên modal "Tạo hợp đồng tư vấn" / "Cập nhật hợp đồng tư vấn", field "Bên A" là `<textbox required>` user phải nhập tay (snapshot uid `5_12` create / uid `32_10` edit). Khi user `cb_nv_tw_01` mở form, field rỗng — không tự điền tên đơn vị "Bộ Tư pháp - Cục Bổ trợ tư pháp".

**Steps tái hiện**:
1. Login `cb_nv_tw_01` / Secret@123 / OTP 666666.
2. Navigate `/hop-dong-tv/danh-sach`.
3. Click `[+ Tạo hợp đồng]`.
4. Modal mở. Quan sát field "Bên A" — rỗng, có placeholder, user phải gõ tay.

**SRS NGUYÊN VĂN (line 81)**:
```
| 3 | ben_a | text | Y | Bên A (đơn vị quản lý) | auto đơn vị | hệ thống |
```

**SRS NGUYÊN VĂN (line 278 SCR-X3-01 row#6)**:
```
Thông tin chung | form | Mã (auto) / Tên (bắt buộc) / Bên A (auto đơn vị) / Bên B (bắt buộc + TVV dropdown) / ...
```

**NotebookLM trả lời nguyên văn (queried 2026-05-11)**: "Riêng trường `ben_a` là trường bắt buộc (Y) nhưng **được hệ thống tự động điền (auto đơn vị)**, user không phải nhập tay [1, 2]"

**Impact**:
- User TW có thể typo "Bộ Tư pháp" sai chính tả → data integrity.
- User DP có thể nhập sai tên đơn vị → vi phạm scope BR-AUTH-08.
- Excel xuất ra có Bên A inconsistent giữa các HĐ.

**Suggested fix**:
- FE form `useEffect` set giá trị mặc định `benA = user.donVi.tenDonVi` khi mount, mode readonly hoặc disabled (chỉ admin override).
- BE auto-fill nếu request không gửi `benA` → set từ `nguoiTaoId.donVi.tenDonVi`.

**Ship-blocker**: YES.

---

### BUG-LVV-001 (Critical, Phase B 2026-05-11) — Form Sửa thiếu Accordion "Vụ việc liên kết" + nút [+ Liên kết VV]

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Block toàn bộ UC link/unlink VV (file 04 = 11 TC) |
| **Module** | FR-X.3-01 (UC159) — Accordion "Vụ việc liên kết" trên form Sửa HĐ |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-LVV-001..025 (toàn bộ 11 TC file 04) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` citation 2 cited_table row#7 nguyên văn + SRS line 88 + SRS line 280 SCR-X3-01 row#7 |
| **Detail file** | [`report-04-TC-lien-ket-vu-viec/bug-report/bug-report-functional-lien-ket-vu-viec.md`](report-04-TC-lien-ket-vu-viec/bug-report/bug-report-functional-lien-ket-vu-viec.md) |

**Mô tả**: Modal `Tạo hợp đồng tư vấn` (snapshot uid=`5_2`) + Modal `Cập nhật hợp đồng tư vấn` (snapshot uid=`32_0`) chỉ có 3 section ("Thông tin chung" + "Mốc tiến độ" + "Thanh toán giai đoạn"). KHÔNG có accordion "Vụ việc liên kết" + nút `[+ Liên kết VV]`. Detail page (`/hop-dong-tv/{id}`) chỉ hiện count "Vụ việc liên kết: 0" trong section "Thông tin hợp đồng", KHÔNG có accordion VV độc lập với table + button [+ Liên kết VV].

**Steps tái hiện**:
1. Login `cb_nv_tw_01`. Navigate `/hop-dong-tv/danh-sach`.
2. Click row HDTV-20260511-0001 → vào detail page.
3. Click `[Chỉnh sửa]` → modal Cập nhật mở.
4. Scroll xuống — chỉ thấy "Thông tin chung" + 2 button [+ Thêm mốc tiến độ] + [+ Thêm giai đoạn thanh toán]. Không có section "Vụ việc liên kết".

**SRS NGUYÊN VĂN (line 88)**:
```
| 10 | vu_viec_ids | identifier[] | N | FK[] -> VU_VIEC (many-to-many) | — | người dùng chọn |
```

**SRS NGUYÊN VĂN (line 280 SCR-X3-01 row#7)**:
```
Accordion: Vụ việc liên kết | table + modal | Bảng VV liên kết: Mã VV / Tên DN / Lĩnh vực / Trạng thái / [Bỏ liên kết]. Nút [+ Liên kết VV] -> modal multi-select. N:N | click -> action | trang thêm/sửa
```

**NotebookLM citation 2 cited_table row#7 (queried 2026-05-11)**: same wording như SRS line 280 (NGUYÊN VĂN match).

**Impact**:
- 🔴 KHÔNG thể liên kết VV vào HĐ qua UI — block UC159 link/unlink.
- 🔴 KHÔNG thể bỏ liên kết qua UI.
- Cột "VỤ VIỆC" trên list page hiện count (1 cho HDTV-20260510-0001) → backend hỗ trợ M2M qua seed script / direct API call, nhưng UI bị thiếu phần edit.
- Block 11 TC file 04.

**Suggested fix**:
- FE form modal Sửa thêm Accordion "Vụ việc liên kết" với:
  - Table: cột Mã VV / Tên DN / Lĩnh vực / Trạng thái / [Bỏ liên kết]
  - Button `[+ Liên kết VV]` → modal multi-select VV filter theo BR-AUTH-08 đơn vị user.
- API `POST/DELETE /api/v1/hop-dong-tu-vans/{id}/vu-viec-links` (cần probe shape).

**Ship-blocker**: YES — block file 04 entire.

---

## 🟡 SECTION 2 — BUGS MAJOR (NEED FIX BEFORE SHIP)

### BUG-HDTV-FUNC-002 (Major, Phase B 2026-05-11) — Form thiếu field "Nội dung" (noi_dung)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Block UC nhập nội dung tóm tắt HĐ |
| **Module** | FR-X.3-01 — Form Tạo/Sửa HĐ |
| **Status** | OPEN |
| **TC liên quan** | TC-HDTV-002 (sửa noi_dung) + TC-HDTV-026 (form inputs scope) |
| **2-source verified** | ✅ NotebookLM citation 1 row 9 + SRS:87 + SRS:278 row#6 |
| **Detail file** | [`report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md`](report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md) |

**Mô tả**: Modal Tạo + Cập nhật KHÔNG có textarea/input cho `noi_dung` (Nội dung tóm tắt HĐ). Form chỉ có: Tên / Số HĐ / Bên A / Bên B / Loại chủ thể / TVV-CG / Giá trị / Trạng thái / Thời gian thực hiện / Ngày ký + 2 button accordion Mốc + Thanh toán. Detail page cũng không hiển thị "Nội dung".

**SRS NGUYÊN VĂN (line 87)**: `| 9 | noi_dung | text (long) | N | Nội dung tóm tắt HĐ | — | người dùng nhập |`

**Impact**: Không nhập được nội dung tóm tắt HĐ qua UI — mất tính năng spec quy định.

**Ship-blocker**: NO functional core, YES feature parity với spec.

---

### BUG-HDTV-FUNC-003 (Major, Phase B 2026-05-11) — Form thiếu field "Ghi chú" (ghi_chu)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major |
| **TC liên quan** | TC-HDTV-002 + TC-HDTV-034 (boundary 5000 chars) |
| **2-source verified** | ✅ NotebookLM citation 1 row 11 + SRS:89 + SRS:278 row#6 |

**Mô tả**: Modal form không có field nhập `ghi_chu`. Backend PATCH `/api/v1/hop-dong-tu-vans/{id}` chấp nhận field này (test TC-034: PATCH `{ghiChu:"A".repeat(5000)}` → 422 max 2000) — chứng tỏ BE có sẵn nhưng UI thiếu.

**SRS NGUYÊN VĂN (line 89)**: `| 11 | ghi_chu | text (long) | N | — | — | người dùng nhập |`

**Ship-blocker**: NO functional core, YES feature parity.

---

### BUG-HDTV-FUNC-004 (Major, Phase B 2026-05-11) — Form thiếu field "File đính kèm" (file_dinh_kem)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major |
| **TC liên quan** | TC-HDTV-026 (upload file boundary) |
| **2-source verified** | ✅ NotebookLM citation 1 row 12 + SRS:90 + SRS:278 row#6 |

**Mô tả**: Modal form KHÔNG có component upload file. Cả Tạo và Sửa đều không hiển thị section "File đính kèm". Detail page cũng không hiển thị section attachments.

**SRS NGUYÊN VĂN (line 90)**: `| 12 | file_dinh_kem | file[] | N | Upload nhiều file | — | người dùng upload |`

**Impact**: Không đính kèm tài liệu HĐ qua UI. Block UC sử dụng tài liệu phụ lục HĐ (vd hợp đồng PDF scan, phụ lục cam kết).

**Ship-blocker**: NO functional core, YES feature parity.

---

### BUG-HDTV-AUDIT-001 (Major, Phase B 2026-05-11) — Form Sửa thiếu Accordion "Nhật ký" timeline

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major |
| **TC liên quan** | TC-HDTV-001/002/003 step "Audit log..." (BR-DATA-05) + TC-LVV-021 audit unlink |
| **2-source verified** | ✅ NotebookLM citation 2 cited_table row#10 + SRS:138 BR-DATA-05 + SRS:280 SCR-X3-01 row#10 |
| **Detail file** | [`report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md`](report-01-TC-quan-ly-hd-tv-CRUD/bug-report/bug-report-functional-hop-dong-tv.md) |

**Mô tả**: Detail page + Edit modal KHÔNG có accordion "Nhật ký" / "Lịch sử thao tác". Snapshot detail chỉ có "Thông tin hợp đồng" / "Mốc tiến độ" / "Thanh toán giai đoạn" / [Chỉnh sửa] / [Xóa]. Edit modal chỉ có "Thông tin chung" + Mốc + Thanh toán.

**SRS NGUYÊN VĂN (line 280 SCR-X3-01 row#10)**: `Accordion: Nhật ký | timeline | Lịch sử CUD, mốc, thanh toán, liên kết VV | — | trang thêm/sửa`

**Impact**: User không xem được lịch sử thay đổi HĐ. Khó audit khi có dispute. Block một phần TC-LVV-021 (unlink audit verify).

**Ship-blocker**: NO functional core, YES feature parity với BR-DATA-05.

---

### BUG-HDTK-001 (Major, Phase B 2026-05-11) — Thanh lọc list page thiếu dropdown "TVV (searchable)"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Block UC filter theo TVV |
| **Module** | FR-X.3-02 (UC159e) — Tìm kiếm HĐ |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-HDTK-002 (filter theo TVV) + TC-HDTK-021 (AND logic 3 trường) |
| **2-source verified** | ✅ NotebookLM citation 2 cited_table row#3 nguyên văn + SRS line 74 Inputs FR-X.3-02 row#2 + SRS line 243-260 SCR-X3-01 filter-bar |
| **Detail file** | [`report-05-TC-tim-kiem-hd-tv/bug-report/bug-report-functional-tim-kiem.md`](report-05-TC-tim-kiem-hd-tv/bug-report/bug-report-functional-tim-kiem.md) |

**Mô tả**: Thanh lọc trên list page `/hop-dong-tv/danh-sach` chỉ có 3 component: textbox "Từ khóa" (uid=`38_40`), date picker "Từ ngày" (uid=`38_42`), date picker "Đến ngày" (uid=`38_45`) + buttons [Tìm kiếm] / [Xóa bộ lọc]. KHÔNG có dropdown / select component cho TVV searchable.

**SRS NGUYÊN VĂN (line 74)**: `| 2 | tvv_id | identifier | N | FK -> TU_VAN_VIEN | — | người dùng chọn |`

**SRS NGUYÊN VĂN (SCR-X3-01 row#3)**: `Thanh lọc (UC159e) | form | Full-text: tên HĐ, mã HĐ, bên B. **TVV (searchable)**. Khoảng ngày`

**NotebookLM citation 2 row#3**: same wording (NGUYÊN VĂN match).

**Impact**: User không lọc được HĐ theo TVV cụ thể — phải scroll/scan toàn bộ list. Block TC-HDTK-002 + TC-HDTK-021. Vi phạm AC#2 SRS.

**Suggested fix**: FE thêm `<Select searchable>` component trên filter bar với options từ API `/api/v1/tu-van-viens?trangThai=HOAT_DONG`.

**Ship-blocker**: NO functional core, YES UC159e parity.

---

## 🟢 SECTION 3 — OBS GAP (chờ BA clarify)

### OBS-HDTV-001 (GAP, Phase B 2026-05-11) — Mã HĐ format dùng 4 chữ số (NNNN) thay vì 3 (NNN)

| Field | Value |
|-------|-------|
| **Severity** | ⚠️ GAP — chờ BA clarify |
| **Module** | FR-X.3-01 — BR-DATA-04 sinh mã |
| **Status** | OPEN GAP |
| **TC liên quan** | TC-HDTV-027 (format `HDTV-YYYYMMDD-NNN`) |
| **2-source mâu thuẫn** | NotebookLM nói "3 chữ số" theo VD, BE implementation dùng 4, SRS line 502 chỉ là VD không strict |

**Mô tả**: Backend sinh mã `HDTV-20260510-0001`, `HDTV-20260511-0001..0005` — đều 4 chữ số. TC-HDTV-027 expect 3 chữ số.

**SRS local (line 502 BR-DATA-04)**: "Các entity nghiệp vụ có mã tự sinh theo format `PREFIX-YYYYMMDD-SEQ` (VD: HDTV-20260325-001)" — chỉ là ví dụ (VD), không quy định strict 3 chữ số.

**NotebookLM trả lời (queried 2026-05-11)**: "Định dạng mã hợp đồng sử dụng **3 chữ số (NNN)** ở phần đuôi. *Trích nguyên văn BR-DATA-04*: \"...VD: **HDTV-20260325-001**\" [3]"

**Mâu thuẫn**: NotebookLM interpret strict 3 chữ số dựa trên VD; BE implementation dùng 4 chữ số. SRS local ví dụ + "SEQ" không define digit count.

**SPEC-CLARIFY-HDTV-15**: BA chốt — (a) 3 chữ số bắt buộc → BE bug → re-format mã đã sinh; hoặc (b) chỉ là VD → 4 chữ số chấp nhận (uncap up to 9999/ngày).

---

## ❌ SECTION 4 — DROPPED sau 2-source verify (KHÔNG bug)

| ID | Initial finding | Verify | Conclusion |
|----|----------------|--------|-----------|
| **DROP-VALUEMAX-0** | Spinbutton "Giá trị HĐ" `valuemax="0"` HTML attribute | UI cho nhập 50.000.000 → BE chấp nhận → không enforce max | HTML attribute default của Ant Design InputNumber khi không set max prop. KHÔNG vi phạm spec. **DROP**. |
| **DROP-ERR-CODE-GENERIC** | Backend trả `ERR-VAL-SYS-00-01` thay vì `ERR-HDTV-01`/`ERR-HDTV-05` cho validation errors | Per memory rule `feedback_ui_pass_enough_api_contract.md`: UI client-side `required` HTML5 + Ant Design Form `rules` render tiếng Việt qua i18n | UI tiếng Việt PASS, không soi raw API code. **DROP**. |
| **DROP-TVV-INACTIVE-FILTER** | TC-024 negative dropdown loại trừ TAM_DUNG/VO_HIEU_HOA chưa test | Verified gián tiếp: API trả 8 TVV HOAT_DONG, UI dropdown đúng 8 → filter enforce ở BE | Đã PASS positive path. Negative path DEFERRED chờ seed, KHÔNG phải bug. **DROP**. |
| **DROP-EXTRA-FIELDS-FORM** | Form có 3 field không nằm trong SRS:79-90 Inputs: "Số HĐ" / "Ngày ký" / radio "Loại chủ thể (Cá nhân/Tổ chức)" | SRS:373-378 entity column có `so_hop_dong` text N + `ngay_ky` datetime N. Radio "Loại chủ thể" map với `tuVanVienId` vs `toChucTuVanId` — A6 fill spec đã merge Tổ chức tư vấn vào FR-14 (HDTV-08 RESOLVED) | UI render đúng theo entity + business spec, mở rộng Inputs hợp lý. **DROP**. |
| **DROP-HDTK-EMPTY-MSG** | UI text "Không có hợp đồng tư vấn nào phù hợp." khác TC-HDTK-011 expect "Không tìm thấy hợp đồng phù hợp" (INF-HDTV-TK-01) | Per memory rule UI vs business — wording UI thân thiện hơn business text, nghĩa tương đương. Per `feedback_ui_pass_enough_api_contract.md` về i18n | PASS — KHÔNG bug. **DROP**. |

---

## 🚫 SECTION 5 — ENV BLOCKER (cross-cut, không thuộc FR-14 scope)

### BUG-ENV-001 (Critical, cross-cut) — Token revoke + Rate-limit 429

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — cross-cut, không thuộc module FR-14 |
| **Module** | Env / Session management / Auth |
| **Status** | OPEN (cross-cut blocker) |
| **TC bị block** | 52/85 TC (61%) trong W4.1 Phase B + ảnh hưởng tới FR-08/FR-12/FR-15 (memory `fr08_w44_phase_b_2026-05-11.md` + `fr12_phase_b_blocker_2026-05-11.md` + `fr15_w51_phase_b_partial_2026-05-11.md` cùng issue) |

**Triệu chứng 1: Token revoke**
- Gọi `GET /api/v1/auth/me` → 401 `ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"`.
- Trigger: sau khi gọi liên tiếp các API CRUD `/api/v1/hop-dong-tu-vans` qua `fetch` từ DevTools console + sau khi click `[+ Thêm mốc tiến độ]` (uid=32_46) hoặc `[+ Thêm giai đoạn thanh toán]` (uid=32_48) trên form Edit.

**Triệu chứng 2: Rate-limit 429**
- POST `/api/v1/auth/login` → 429 sau ~5 lần switch role / relogin trong 1h.
- POST `/api/v1/auth/verify-otp` → 429 sau 2-3 lần verify trong 3 phút.

**Impact**:
- Block 8 TC file 02 (Mốc tiến độ) — không thêm được mốc qua UI.
- Block 9 TC file 03 (Thanh toán) — không thêm được giai đoạn TT.
- Block 10 TC file 04 (Liên kết VV) — không test được link/unlink (cộng với BUG-LVV-001).
- Block 15 TC file 06 (Permission matrix) — không switch role được.
- Block 5 TC file 01 (Excel export / scope DP / cb_nv_dp_01 test).
- Block 5 TC file 05 (search scope đơn vị + AND logic + Unicode).

**Suggested fix (Ops/Env team)**:
- Disable rate-limit cho test env hoặc nâng threshold 100 req/min cho login.
- Review session token policy: tại sao gọi API hop-dong-tu-vans cause token revoke? Cookie SameSite / CSRF / token rotation logic cần audit.
- Cấp endpoint bypass cho QA hoặc API key dài hạn cho automation.

---

## 📋 SECTION 6 — SPEC-CLARIFY ACTIVE (chờ BA)

| # | ID | Câu hỏi | TC | Source |
|---|-----|---------|----|--------|
| 1 | **SPEC-CLARIFY-HDTV-03** | Excel template column chính thức cho xuất Excel HĐ? | TC-HDTV-006 | Phase A carry-over |
| 2 | **SPEC-CLARIFY-HDTV-04** | Lọc khoảng ngày theo field nào (`thoi_han_bat_dau` / `ngay_ky` / `created_at`)? Quote `[GAP-X.3-03]` SRS line 246 | TC-HDTK-003 | Phase A carry-over |
| 3 | **SPEC-CLARIFY-HDTV-05** | `file_dinh_kem` format/size allowed (jpg/png/PDF, max bao nhiêu MB)? | TC-HDTV-026 | Phase A carry-over (BLOCKED bởi BUG-FUNC-004) |
| 4 | **SPEC-CLARIFY-HDTV-07** | Unlink VV có audit entry riêng không trên timeline? | TC-LVV-021 | Phase A carry-over (BLOCKED bởi BUG-LVV-001 + AUDIT-001) |
| 5 | **SPEC-CLARIFY-HDTV-08** | Countdown realtime vs snapshot daily cho highlight đỏ ≤30d? | TC-HDTV-021 | Phase A carry-over |
| 6 | **SPEC-CLARIFY-HDTV-10** | TC-LVV-025: cb_nv_tw_01 vào detail VV scope HĐ — list theo VV owner (5 HĐ) hay theo scope user (3 HĐ TW)? | TC-LVV-025 | Phase A carry-over |
| 7 | **SPEC-CLARIFY-HDTV-15** (NEW) | Mã HĐ digit count: 3 (NNN bắt buộc) hay 4 (NNNN chấp nhận)? | TC-HDTV-027 | OBS-HDTV-001 |
| 8 | **SPEC-CLARIFY-HDTV-16** (NEW) | PATCH `/api/v1/hop-dong-tu-vans/{id}` partial update vs full replace? Khi chỉ PATCH `tenHopDong` không gửi `tuVanVienId` → 400 ERR-HDTV-CHU-THE-01 | TC-HDTV-002 | NEW Phase B |
| 9 | **SPEC-CLARIFY-HDTV-collation** | Keyword Unicode (tiếng Việt dấu) — full-text strict vs collation tiếng Việt? | TC-HDTK-025 | NEW Phase B |
| 10 | **SPEC-CLARIFY-HDTV-QTHT** | QTHT có thấy menu HĐ trên sidebar không + có Read được không? | TC-PERM-003 | NEW Phase B |
| 11 | **SPEC-CLARIFY-HDTV-GV-ROLE** | GV (Giảng viên) có tồn tại trong system không? users.csv không có | TC-PERM-020 | NEW Phase B |

### SPEC-CLARIFY RESOLVED qua test Phase B

| # | ID | Cách resolve |
|---|-----|--------------|
| 1 | **SPEC-CLARIFY-HDTV-14** (ghi_chu max length) | Discovery via TC-HDTV-034: PATCH `{ghiChu:"A".repeat(5000)}` → 422 "ghiChu must be shorter than or equal to 2000 characters". BE chốt max 2000 chars. **RESOLVED**: update entity HOP_DONG_TU_VAN constraints + spec Phụ lục C |

### SPEC-CLARIFY pre-existing đã RESOLVED Phase A (carry-over note)

| # | ID | Status |
|---|-----|--------|
| 1 | **SPEC-CLARIFY-HDTV-01** | RESOLVED Codex P1-3 (CB_PD KHÔNG có Excel) |
| 2 | **SPEC-CLARIFY-HDTV-02** | RESOLVED enum 4 trạng thái (DANG_THUC_HIEN/HOAN_THANH/HUY/TAM_DUNG) |
| 3 | **SPEC-CLARIFY-HDTV-09** | RESOLVED Codex P0-1 (SM transition → status field free-edit) |

---

## 📊 SECTION 7 — TC summary per file

| File | TC | PASS | BUG | OBS GAP | BLOCKED | Conclusive % | Ship blocker chính |
|------|---:|-----:|----:|--------:|--------:|--------:|---------------------|
| 01 CRUD | 26 | 14 | 5 (1 Crit + 4 Major) | 1 | 5 | 76.9% (20/26) | BUG-FUNC-001 |
| 02 Mốc tiến độ | 9 | 1 (UI surface) | 0 | 0 | 8 | 11.1% | BUG-ENV-001 |
| 03 Thanh toán | 11 | 2 (UI + progress) | 0 | 0 | 9 | 18.2% | BUG-ENV-001 |
| 04 Liên kết VV | 11 | 1 (count badge) | 1 Critical | 0 | 10 | 18.2% | BUG-LVV-001 |
| 05 Tìm kiếm | 12 | 6 | 1 Major | 0 | 5 | 58.3% | BUG-HDTK-001 |
| 06 Permission | 16 | 1 (CB_NV_TW happy) | 0 | 0 | 15 | 6.3% | BUG-ENV-001 |
| **Tổng** | **85** | **25** | **7** | **1** | **52** | **38.8%** | **BUG-FUNC-001 + BUG-LVV-001** |

---

## 📌 SECTION 8 — Re-test priority khi fix

1. **BUG-ENV-001 (Ops/Env)** → unblock 52 TC (61%).
2. **BUG-HDTV-FUNC-001 (FE ben_a auto)** → unblock TC-HDTV-001/023 + verify data integrity scope DP.
3. **BUG-LVV-001 (FE accordion VV)** → unblock 11 TC file 04.
4. **BUG-HDTV-AUDIT-001 (FE Nhật ký timeline)** → unblock TC-LVV-021 + audit verify cho tất cả TC CUD.
5. **BUG-HDTV-FUNC-002/003/004 (FE 3 field)** → unblock TC-HDTV-026 + cải thiện coverage feature parity.
6. **BUG-HDTK-001 (FE TVV filter)** → unblock TC-HDTK-002/021.

Scope re-test: 100% TC trong 6 file affected per `feedback_phase_c_default_mode` (Option 1 full regression).

---

## 📁 SECTION 9 — Reports nguồn

- Aggregate: [`_phase-b-summary-2026-05-11.md`](_phase-b-summary-2026-05-11.md)
- File 01 CRUD: [`report-01-TC-quan-ly-hd-tv-CRUD/`](report-01-TC-quan-ly-hd-tv-CRUD/)
- File 02 Mốc tiến độ: [`report-02-TC-moc-tien-do/`](report-02-TC-moc-tien-do/)
- File 03 Thanh toán: [`report-03-TC-thanh-toan-giai-doan/`](report-03-TC-thanh-toan-giai-doan/)
- File 04 Liên kết VV: [`report-04-TC-lien-ket-vu-viec/`](report-04-TC-lien-ket-vu-viec/)
- File 05 Tìm kiếm: [`report-05-TC-tim-kiem-hd-tv/`](report-05-TC-tim-kiem-hd-tv/)
- File 06 Permission: [`report-06-TC-permission-matrix/`](report-06-TC-permission-matrix/)

Mỗi folder gồm 4 sub: `Tcs-report/`, `bug-report/`, `seed-report/`, `Gap-report/`.

*Generated 2026-05-11 — Tổng hợp Phase B FR-14 W4.1*
