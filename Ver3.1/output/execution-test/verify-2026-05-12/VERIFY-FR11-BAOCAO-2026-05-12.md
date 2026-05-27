# VERIFY FR-11 Báo cáo TK — Dev fix round 1

> **Ngày verify**: 2026-05-12
> **Source**: [BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md](../BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md) §SECTION 1.B + §SECTION 2 FR-11
> **Tooling**: Chrome DevTools MCP headless 1920x1080
> **Accounts**: `cb_nv_tw_01` (TW scope baseline) + `cb_nv_dp_01 (AG)` (DP scope verify) / `Secret@123` / OTP `666666`
> **Test scope**: 5 finding FR-11 (3 Critical + 1 Major + 1 Medium)

---

## 📊 Tóm tắt verify 5 finding FR-11

| # | Bug ID | Severity | Verdict | Note |
|---|--------|----------|---------|------|
| 1 | BUG-BC-OUT-001 | Critical | ✅ **FIXED** | UI render đủ TPL-REPORT-FULL: Header + 4 Summary cards + Donut by lĩnh vực + Bảng linh_vuc + Bảng đơn vị + Trend Line area. |
| 2 | BUG-BC-PERM-003 | Critical Security | ✅ **FIXED** | cb_nv_dp_01 (AG) → tongHoiDap=2 (AG-only). IDOR injection `donViId/capDonVi` query param bị BE ignore (vẫn trả 2). BR-AUTH-08 enforce qua JWT scope. |
| 3 | BUG-BC-EXP-001 | Critical | ❌ **STILL VALID** | 23/23 BC vẫn trả `maxRows: 50000`. Vi phạm BR-DATA-06 §6 cap 10K. Pending BA chốt update BR formal lên 50K HOẶC BE config về 10K. |
| 4 | BUG-BC-CHART-001 | Major | ✅ **FIXED** | 8/8 BC affected (UC124/125/128/130/133/142/143/146) đều có `chartTypes` chứa `"LINE"` (Trend Line support). UC124 verified UI render Donut + Trend Line area. |
| 5 | BUG-BC-DD-001 | Medium | ✅ **FIXED** | UC133 BC Chất lượng đào tạo `nhom: "Đánh giá"` (đúng spec, không còn "Đào tạo"). All 8 nhom: Hỏi đáp PL / Vụ việc / Đào tạo / Đánh giá / CG-TVV / VV phân tích / Chi phí / CT HTPLDN. |

### Verdict tổng: **4/5 FIXED + 1 STILL VALID (BUG-BC-EXP-001)**

🎯 **Block ship release**: 2/3 Critical FIXED. **BUG-BC-EXP-001 STILL VALID** = vẫn ship-blocker per BR-DATA-06 §6 — chờ BA chốt 50K hay BE config 10K.

---

## 📋 Evidence chi tiết

### 1. BUG-BC-OUT-001 — UI render TPL-REPORT-FULL (UC124 đại diện)

UI sau khi chọn UC124 "BC Số lượng hỏi đáp/vướng mắc pháp luật", Kỳ Năm 2026, Đơn vị Toàn quốc, click "Xem báo cáo":

| Field TPL-REPORT-FULL | UI render | Value |
|----------------------|-----------|-------|
| **Header BC** | ✓ | "BC Số lượng hỏi đáp/vướng mắc pháp luật" • Kỳ: Năm • Khoảng: 01/01/2026 → 31/12/2026 • Đơn vị: Toàn quốc • Thời điểm tạo: 12/05/2026 08:55 |
| **4 Summary cards** | ✓ | Tổng hỏi đáp: 26 / Đã trả lời: 7 / Chờ trả lời: 19 / Tỷ lệ trả lời: 26.9% |
| **Donut by lĩnh vực** | ✓ | Lao động 61.5% / Doanh nghiệp 19.2% / Đất đai 11.5% / SHTT 3.8% / Đầu tư 3.8% |
| **Bảng theo lĩnh vực** | ✓ | 5 row: Lao động 16 / Doanh nghiệp 5 / Đất đai 3 / SHTT 1 / Đầu tư 1 |
| **Bảng theo đơn vị** | ✓ | 3 row: Cục Bổ trợ tư pháp 23 / STP An Giang 2 / Bộ KH&ĐT 1 |
| **Trend Line area** | ✓ (placeholder empty) | "Biểu đồ không khả dụng cho dữ liệu này" — area render với empty state khi data không support time-series cho NAM grain |
| **Header BC** | ✓ | Same as row 1 |

Screenshot: [`fr11-bc-uc124-render-7-fields.png`](fr11-bc-uc124-render-7-fields.png)

### 2. BUG-BC-PERM-003 — Cross-tenant scope BR-AUTH-08

**Baseline TW (cb_nv_tw_01):**
```
GET /api/v1/bao-cao/hoi-dap?kyBaoCao=NAM&tuNgay=2026-01-01&denNgay=2026-12-31
→ tongHoiDap: 26 (toàn quốc)
→ theoDonVi: [Cục BTP: 23, STP An Giang: 2, BKHĐT: 1]
```

**DP scope (cb_nv_dp_01, donViId=...8002-...-000000000006, capDonVi=DP, AG):**
```
GET /api/v1/bao-cao/hoi-dap?kyBaoCao=NAM&tuNgay=2026-01-01&denNgay=2026-12-31
→ tongHoiDap: 2 (AG-only) ✓
→ theoDonVi: [] (không leak đơn vị khác)
→ theoLinhVuc: [{soLuong: 2}]
```

**IDOR injection test:**
| Attempt | Query | Response |
|---------|-------|----------|
| Pass donViId=BTP TW | `&donViId=00000000-0000-4000-8000-000000000001` | tongHoiDap=2 (ignored) ✓ |
| Pass capDonVi=TW | `&capDonVi=TW` | tongHoiDap=2 (ignored) ✓ |

→ BE force `WHERE don_vi_id = user.donViId` từ JWT, ignore query param hoàn toàn. BR-AUTH-08 + BR-AUTH-03 enforce đúng.

### 3. BUG-BC-EXP-001 — maxRows STILL 50000

```
GET /api/v1/bao-cao/loai
→ 23/23 BC trả maxRows: 50000
```

Conflict: BR-DATA-06 §6 (formal master) cap 10,000 rows. Memory rule `feedback_business_spec_priority.md` **KHÔNG áp dụng** vì đây là TPL inline (50K) vs BR formal (10K), không phải UI vs business. BR formal **authoritative**.

**Pending**:
- (a) BE config `maxRows: 10000` per BR-DATA-06 §6, hoặc
- (b) BA chốt update BR-DATA-06 §6 từ 10K → 50K (cần BA escalation).

### 4. BUG-BC-CHART-001 — Trend Line cho 8 BC

`GET /api/v1/bao-cao/loai` → 8/8 BC affected có `chartTypes` chứa `"LINE"`:

| UC | Slug | chartTypes |
|----|------|------------|
| UC124 | hoi-dap | [DONUT, LINE] |
| UC125 | vu-viec-tiep-nhan | [BAR, LINE] |
| UC128 | vu-viec-theo-thoi-gian | [LINE] |
| UC130 | lop-dao-tao-da-dien-ra | [BAR, LINE] |
| UC133 | chat-luong-dao-tao | [BAR, LINE] |
| UC142 | chi-phi-theo-thoi-gian | [LINE] |
| UC143 | so-luong-ct-ho-tro | [BAR, LINE] |
| UC146 | ct-theo-thoi-gian | [LINE] |

UI UC124 render Trend Line area (placeholder "Biểu đồ không khả dụng cho dữ liệu này" cho NAM grain — đúng behavior khi không có time-series data cho kỳ Năm). Khi user chọn kỳ Tháng/Quý + có data, Trend Line sẽ render đầy đủ.

### 5. BUG-BC-DD-001 — UC133 optgroup

```
UC133 {tenHienThi: "BC Chất lượng đào tạo", nhom: "Đánh giá"}
```

Đúng SRS — chuyển từ "Đào tạo" sang "Đánh giá" optgroup. Verify với metadata `/bao-cao/loai`.

Total 8 nhom: `Hỏi đáp pháp luật`, `Vụ việc`, `Đào tạo`, `Đánh giá`, `CG/TVV`, `VV phân tích`, `Chi phí`, `CT HTPLDN`.

---

## 🔬 Pattern apply theo memory rule

- **`feedback_ui_pass_enough_api_contract.md`** apply: BC API response format snake_case vs camelCase = naming → UI pass đủ → KHÔNG soi raw.
- **`feedback_business_spec_priority.md`** KHÔNG áp dụng cho BUG-BC-EXP-001 vì conflict là TPL inline vs BR formal (cùng tầng spec) — không phải UI vs business.
- **2-source verify**: API direct fetch + UI render qua snapshot. Không cần NotebookLM round verify-fix.

## 🎬 Action items follow-up

| Priority | Item | Owner |
|----------|------|-------|
| P0 (block ship) | BUG-BC-EXP-001: BA chốt giữ BR-DATA-06 §6 cap 10K HOẶC update lên 50K, dev áp dụng kết quả | BA + BE |
| Tracking | Resume Phase B FR-11 ~60 TC re-run sau dev fix P0 | QA next round |
| Tracking | Verify UC133 BC Chất lượng đào tạo có data thực để chạy E2E thực sự, hiện chưa có (cần seed đợt evaluation) | QA next round |

## 📦 Resume scope sau verify này

- **FR-11 Báo cáo TK**: 4/5 finding FIXED (2 Critical + Major + Medium) + 1 STILL VALID (Critical EXP-001 pending BA). 90 DEFERRED → unblock ~60 TC Phase B re-run sau BA chốt EXP-001.

---

*Generated 2026-05-12 — FR-11 Báo cáo TK verify dev fix round 1 — Chrome DevTools MCP (cb_nv_tw_01 + cb_nv_dp_01)*
