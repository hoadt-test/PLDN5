# Execution Report — 07-TC-phan-cong-xac-nhan — Round 2

> **Run date:** 2026-05-10 chiều
> **Tester:** `cb_nv_tw_01` (Chrome DevTools MCP)
> **Verify:** SRS local + NotebookLM 4dd0675e
> **Seed action:** VV-510-002 advanced `DANG_KIEM_TRA → DA_PHAN_CONG` qua [Phân công] (CB NV action)
> **NHT account assigned:** `nht_tc001_btp_tw` (NHT TC001 Test BTP TW, NHT-BTP-TW-0005)

## Modal Phân công verify R2

| Spec FR-V.I-09 srs-fr-05:1750 | Implement R2 |
|---|---|
| Modal "Phân công tư vấn viên" | ✅ |
| 2 thẻ "Cá nhân" / "Tổ chức tư vấn" segmented | ✅ FIX BUG-VV-A3-001 partial |
| Dropdown chọn người với gợi ý theo lĩnh vực + workload | ✅ — hiển thị 8 NHT/TVV với metadata "[NHT/TVV] Họ tên (mã) — N VV đang xử lý" |
| 3 cột phân công (Người chính / Phối hợp / Quan sát) | ❌ KHÔNG có — chỉ 1 dropdown đơn |
| Logic gợi ý theo lĩnh vực NĐ55 Điều 4 | ⚠️ chưa verify — list trả 8 người không filter rõ ràng theo LV "Lao động" |
| Textarea Ghi chú | ✅ |
| [Hủy] [Xác nhận] | ✅ |

**Finding:** BUG-VV-A3-001 R7 (modal chỉ 1 dropdown đơn) → ⚠️ **PARTIAL FIX R2**: đã thêm 2 thẻ Cá nhân/Tổ chức (✅) nhưng vẫn chỉ 1 dropdown đơn (chưa có 3 cột phân công).

## Per-TC result

| TC ID | Pri | Round 2 | Note |
|-------|---:|---------|------|
| TC-VV-PC-UI-01 (modal layout) | P1 | ⚠️ **PARTIAL** | 2 thẻ + 1 dropdown + ghi chú + Hủy/Xác nhận render OK. Thiếu 3 cột phân công per spec v3.5 (FIX-PARTIAL của BUG-VV-A3-001) |
| TC-VV-PC-101 (Phân công Cá nhân happy path) | P0 | ✅ **PASS** | Click [Phân công] modal → chọn "[NHT] NHT TC001 Test BTP TW" → Xác nhận → toast "Đã phân công" + state badge "Đã phân công" + timeline entry "Phân công 10/05/2026 20:21 by CB Nghiệp vụ TW 01". State transition `DANG_KIEM_TRA → DA_PHAN_CONG` PASS. |
| TC-VV-PC-102 (Phân công Tổ chức) | P0 | ⏸️ **DEFERRED** | Chưa click thẻ "Tổ chức tư vấn" để verify list TC TV. Cần seed VV mới ở DANG_KIEM_TRA. |
| TC-VV-PC-103 (Re-phân công sau DA_PHAN_CONG) | P1 | ⏸️ **DEFERRED** | Toolbar trên DA_PHAN_CONG state hiển thị nút [Phân công] (re-assign) — verify modal mở lại với selected người chưa test. |
| TC-VV-PC-201 (Validation: không chọn người) | P1 | ⏸️ **DEFERRED** | Submit modal với dropdown rỗng — chưa test. |
| TC-VV-PC-202 (Suggest theo LV NĐ55 Điều 4) | P1 | ⚠️ **OBS** | List 8 người (4 NHT BTP TW + 1 NHT AG + 1 NHT BKH + 1 TVV BTP) không phân filter theo lĩnh vực "Lao động" rõ ràng. SPEC-CLARIFY: gợi ý có cần group theo LV expertise không? |
| TC-VV-PC-301 (Edge cross-tenant) | P0 | 🚫 **BLOCKED** | Cần switch user cb_nv_dp_01 để verify scope BR-AUTH-08. Single session limit. |
| TC-VV-PC-302 (NHT/TVV inactive trong dropdown) | P1 | 🚫 **BLOCKED** | Cần env có TVV state TAM_DUNG/VHH. |
| TC-VV-PC-401 (Optimistic lock 2 CB NV phân công cùng VV) | P0 | 🚫 **BLOCKED** | 2 browser context concurrent. |

**21 TC còn lại** (tổng 25 trong file 07): cascade BLOCKED vì:
- Cần NHT login để click [Chấp nhận]/[Từ chối] verify FR-V.I-10 (UC60) — same blocker
- TC trên DA_PHAN_CONG state cần workflow advance từ NHT

## Bug status R2

| Bug ID | R7 status | R2 verify | Action |
|--------|-----------|-----------|--------|
| BUG-VV-A3-001 (Major) — Modal Phân công chỉ 1 dropdown đơn thay 3 cột + 2 thẻ | OPEN | ⚠️ **PARTIAL FIX** — 2 thẻ Cá nhân/Tổ chức ✅ thêm, nhưng 3 cột (Chính/Phối hợp/Quan sát) chưa có | Move to **BUG-VV-PC-001 Major** (chỉ thiếu 3 cột — phần 2 thẻ đã fix) |
| BUG-VV-A3-003 (Critical R7) — CG/NHT login → /403 | OPEN | ⏸️ **CHƯA VERIFY R2** — không login được NHT custom (password unknown). Block test workflow advance. | Cần dev test |

## NEW finding R2

| ID | Severity | Title |
|---|---|---|
| **OBS-VV-KT-002 (NEW)** | Observation | DANG_KIEM_TRA state UI render **3 nút action riêng biệt** [Phân công] / [Yêu cầu bổ sung] / [Không đạt] thay vì spec yêu cầu **1 nút** [Hoàn tất Kiểm tra] với dropdown kết luận (Đạt/YCBS/Không đạt). Spec srs-fr-05:1750 + NotebookLM xác nhận. UI gap nhưng không block test (cùng output state). |
| **SPEC-CLARIFY-VV-PC-01** | — | Modal Phân công list 8 NHT/TVV không group/filter theo LV chuyên môn — chưa rõ logic gợi ý NĐ55 Điều 4 áp dụng FE hay BE |

## Output

- **Tcs-report:** này
- **bug-report:** consolidate vào `bug-report-W3.2-round2-2026-05-10.md` (cumulative)
- **seed-report:** `seed-report/seed-VV-510-002-DA_PHAN_CONG-2026-05-10.md`
- **Gap-report:** consolidate
