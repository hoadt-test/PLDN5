# Gap Report — B1 FR-X1-01 TV Chuyên sâu

**Ngày:** 2026-05-11
**Trạng thái:** 6 OBS PENDING-VERIFY + 5 SEED GAP + 1 SPEC-CLARIFY

> Per iron rule: NotebookLM 4dd0675e-... + SRS local đều cần cross-check trước log bug. Session này verify SRS local only; NotebookLM defer.

---

## OBS pending NotebookLM 2-source

### OBS-TVCS-LIST-001 — Tab UI 4 vs SRS 3

- **Quan sát UI:** 4 tab `[Tất cả]` (selected default) / `[Mới tiếp nhận]` / `[Đang xử lý]` / `[Hoàn tất]`.
- **SRS local quote** (`srs-fr-12-...:1073`): 3 tab `[Chờ xử lý]` / `[Đang tư vấn]` / `[Hoàn thành]`.
- **API verify:** tab Mới tiếp nhận = TIEP_NHAN+PHAN_CONG; Đang xử lý = DANG_TU_VAN+HOAN_THANH+CHO_PHE_DUYET; Hoàn tất = DA_DUYET+HUY. Group MATCHES SRS.
- **Status:** OBS — UI add "Tất cả" tab + rename. Per memory `feedback_business_spec_priority.md`: filter group match business → likely PASS, defer NotebookLM verify wording.
- **Severity if BUG:** Low (cosmetic rename).

### OBS-TVCS-LIST-002 — Nút "Tạo mới" wording

- **Quan sát UI:** `[+ Tạo mới]`.
- **SRS local quote** (line 1057-1140 SCR-X1-01 action-bar): `[+ Thêm yêu cầu TV]`.
- **Status:** OBS — wording diff. Per `feedback_ui_pass_enough_api_contract.md` + `feedback_business_spec_priority.md`: tiếng Việt + function đúng → PASS.
- **Severity:** Trivial.

### OBS-TVCS-LIST-003 — Cột "Ngày bắt đầu" rename

- **Quan sát UI:** Cột header `NGÀY BẮT ĐẦU` (hiển thị `—` cho TIEP_NHAN/PHAN_CONG, `10/05/2026` cho DANG_TU_VAN+).
- **SRS local quote** (line 1080): `Ngày tư vấn`.
- **Discussion:** UI hiển thị `ngay_bat_dau` field (set NOW khi T3 CG chấp nhận). SRS quote "Ngày tư vấn" có thể = `ngay_tu_van` (date user nhập trên form CREATE — đang missing UI per BUG-TVCS-007). Hai field khác nhau về semantics.
- **Status:** OBS — cần BA clarify column nên hiển thị field nào (ngay_tu_van vs ngay_bat_dau). Liên quan đến BUG-TVCS-007.
- **Severity:** Medium (column semantic mismatch).
- **SPEC-CLARIFY-TVCS-LIST-COL-01.**

### OBS-TVCS-MODAL-CG-001 — Modal Phân công không pre-load TOP 5 CG

- **Quan sát UI:** Modal "Phân công chuyên gia" → field combobox "Chuyên gia*" search-only, KHÔNG pre-load TOP 5 CG. Type "cg" → 0 result (do CG.lvIds empty seed gap).
- **SRS local quote** (line 1135): "modal TOP 5 CG (sort lĩnh vực khớp + điểm TB DESC + workload ASC)".
- **Status:** OBS — search-only design khác SRS pre-load TOP 5. Có thể là design choice tốt hơn (cho phép search nhanh khi DN > 5 CG) hoặc bug nếu cần đáp ứng đúng SRS UX.
- **Severity:** Low (UX feature gap).
- **SPEC-CLARIFY-TVCS-MODAL-CG-01.**

### OBS-TVCS-DETAIL-ACTION-001 — Detail page thiếu nút [Sửa]

- **Quan sát UI:** Detail page state=TIEP_NHAN/PHAN_CONG/DANG_TU_VAN action-bar chỉ có [Phân công] / [Hủy yêu cầu] (state transitions). KHÔNG có button [Sửa] để edit form.
- **SRS local quote** (line 1134): "mode sửa chỉ IN TIEP_NHAN/DANG_TU_VAN" — implies có UI cho edit.
- **Discussion:** UI design tách Edit (qua icon edit row trong list) vs Detail page (view + state transitions). Icon "edit" trong list row → mở form sửa trực tiếp.
- **Status:** OBS — design choice, edit available qua list row icon. Likely PASS.
- **Severity:** Low (design layout choice).

### OBS-TVCS-AUDIT-001 — Nhật ký accordion empty sau CREATE+HUY

- **Quan sát UI:** TVCS-20260511-0001 sau workflow CREATE → T9 HUY (đã ghi rõ lý do hủy). Click accordion "Nhật ký" → text "Chưa có nhật ký hoạt động."
- **SRS local quote** (line 137 BR-DATA-05): AUDIT_LOG ghi mọi CREATE/UPDATE/DELETE/transition.
- **Discussion:** Có thể "Nhật ký" UI khác AUDIT_LOG hệ thống — UI chỉ hiển thị business log (message DN-CG). AUDIT_LOG backend còn — cần verify NotebookLM.
- **Status:** OBS — pending NotebookLM clarify scope của accordion "Nhật ký" (audit log vs message log).
- **Severity:** Medium (audit trail visibility).
- **SPEC-CLARIFY-TVCS-NHATKY-01.**

### OBS-TVCS-BATCH-001 — Action-bar batch chỉ có 1 button

- **Quan sát UI:** Tab "Mới tiếp nhận" + select 1 TIEP_NHAN row → button `[Phân công hàng loạt (1)]` xuất hiện. KHÔNG thấy [Công khai HL] [Hủy CK HL].
- **SRS local quote** (line 1082): action-bar batch 3 button `[Phân công CG hàng loạt] [Công khai HL] [Hủy CK HL]` điều kiện trạng thái.
- **Discussion:** [Công khai HL] + [Hủy CK HL] có thể conditional khi select DA_DUYET record trên tab Hoàn tất. Chưa test do session limit.
- **Status:** OBS — conditional check pending. Likely PASS (conditional state design).
- **Severity:** Low (cần re-test).

---

## SEED GAP — chặn execution

### SEED-001: CG.lvIds rỗng

- **Phát hiện:** API `/api/v1/tu-van-viens?...&loaiTvv=CG` trả 4 CG (huongcg / Hồ Văn Mười Tám / Trương Văn Mười Sáu / Đinh Văn Mười Bốn) đều có `lvIds=[]` empty.
- **Impact:** Modal Phân công CG luôn empty → T2 transition không test được (TC-TVCS-009).
- **Cách seed:** Vào FR-04 module Mạng lưới TVV → edit CG → gán Lĩnh vực PL.

### SEED-002: Thiếu HOAN_THANH + CHO_PHE_DUYET state

- **Phát hiện:** API filter state = 0 record HOAN_THANH + 0 record CHO_PHE_DUYET.
- **Impact:** Chặn TC-TVCS-013/014/015/016/017/022 (T6 auto BR-FLOW-01, T7 PD duyệt, T8 PD từ chối, optimistic lock).
- **Cách seed:** Walk SM-TVCS: cg_01 login → DANG_TU_VAN [Hoàn thành] → state HOAN_THANH → auto T6 → CHO_PHE_DUYET.

### SEED-003: Thiếu DA_DUYET owner = cb_nv_tw_01

- **Phát hiện:** Env có 2 DA_DUYET nhưng đều `huongcg` owned. cb_nv_tw_01 KHÔNG có DA_DUYET record để test Công khai chuyên trang CR-01 (TC-TVCS-023..027).

### SEED-004: Thiếu ≥101 records để test batch boundary BR-EC-19

- **Phát hiện:** Env có 20 records tổng.
- **Impact:** Chặn TC-TVCS-029 batch 100 OK / 101 reject.

### SEED-005: Thiếu HD-TV (Hợp đồng Tư vấn) record

- **Phát hiện:** Chưa verify env có HD-TV (FR-14 Phase B chưa chạy).
- **Impact:** Chặn TC-TVCS-043 cross-FR-14 navigation.

---

## SPEC-CLARIFY (3)

- **SPEC-CLARIFY-TVCS-LIST-COL-01:** Cột bảng list nên hiển thị `ngay_tu_van` hay `ngay_bat_dau`? SRS quote "Ngày tư vấn" (ambiguous). Pending BA.
- **SPEC-CLARIFY-TVCS-MODAL-CG-01:** Modal Phân công nên pre-load TOP 5 CG (SRS) hay search-only (UI hiện)? Pending BA.
- **SPEC-CLARIFY-TVCS-NHATKY-01:** Accordion "Nhật ký" nên hiển thị AUDIT_LOG hệ thống (CREATE/UPDATE/transitions) hay chỉ business message log? Pending BA + NotebookLM verify.

---

## Reasoning bug bị loại (khỏi bug-report)

- **BUG-TVCS-003** (Phase A audit "thiếu RTE Nội dung TV"): INVALIDATED — SRS line 1124 quote "textarea, bắt buộc" KHÔNG yêu cầu RTE. Phase A audit rephrase sai.
- **BUG-TVCS-004** (Phase A "thiếu CG required + nút Phân công"):
  - Phần "CG required": INVALIDATED — entity chuyen_gia_id nullable + business flow phân công riêng T2. UI optional đúng business per `feedback_business_spec_priority.md`.
  - Phần "thiếu nút Phân công": INVALIDATED — modal Phân công có trên detail page action-bar.
