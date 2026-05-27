# Seed Checklist — QTHT Tier 0 Prerequisite (T1.B1)

**Phase:** P1 Block B Ngày 3 • **Plan ref:** [plan.md](../../../../tasks/plan.md) §P1 T1.B1 • **Date:** 2026-04-24
**Account:** `qtht_01` (login verified P0 + this session)
**Method:** MCP Chrome DevTools — verify mode (KHÔNG seed mới, chỉ count + assert ngưỡng fixture min)
**Input:** [seed-fixture.yaml > tier_0_prerequisite](../../../../input/data/seed-fixture.yaml) + [flow-module.md §BƯỚC 1](../../../../input/flow-module.md)

---

## Nguyên tắc T1.B1 (verify — không seed mới)

Theo `flow-module.md §BƯỚC 1`, Tier 0 (DANH_MUC + DON_VI + TAI_KHOAN + SLA + PC + BIEU_MAU) **được giả định QTHT đã setup từ trước khi cấp environment test**. T1.B1 = verify baseline đủ fixture min, không tạo mới master data.

---

## 1. Acceptance matrix (plan §P1 T1.B1)

| Check | Fixture min | Actual | Kết quả |
|-------|-------------|--------|---------|
| DM `linh_vuc_phap_ly` | ≥ 6 records | **12** | ✅ PASS |
| DM `loai_dn` | ≥ 4 records | **5** | ✅ PASS count (⚠️ semantic mismatch — xem §4) |
| DON_VI | ≥ 5 records | **83** (1 TW + 18 BN + 64 DP) | ✅ PASS |
| TAI_KHOAN 3 accounts (`qtht_01` + `cb_nv_tw_01` + `cb_pd_tw_01`) | 3 | **3 login verified** | ✅ PASS ([P0 _prep-log.md](../_prep-log.md)) |
| SLA có `qua_han_he_so > 1` | ≥1 | **2** (4 loại SLA đều hệ số=2) | ✅ PASS |
| CAU_HINH_PHAN_CONG preset 2 module (HD+VV) | 2 module | **1 section HD only, 0 record** | ⚠️ **MISS** — xem §5 |
| BIEU_MAU module accessible | render OK | URL `/bieu-mau/thu-muc` render, 0 record | ✅ PASS (module up; 0 record không block seed P2) |

### Verdict T1.B1: ⚠️ **PARTIAL PASS** — 6/7 checks ✅ + 1/7 ⚠️ MISS (PC preset thiếu VV section + rỗng)

Không block P1 Block B + P2 Seed Tier 2-4 (các entity VV/HD/TVV seed không phụ thuộc preset PC mặc định — preset PC chỉ kick in khi auto-assign sau tạo record). Nhưng **ghi vào gap list** cho P3 T3.2 workflow HD test (auto-assign trigger) + T3.3 VV test.

---

## 2. DM Lĩnh vực Pháp lý — Sample IDs

| Mã | Tên | Thứ tự | Trạng thái | Trong fixture? |
|----|-----|--------|------------|----------------|
| `DAN_SU` | Dân sự | 1 | Kích hoạt | — |
| `HINH_SU` | Hình sự | 2 | Kích hoạt | — |
| `HANH_CHINH` | Hành chính | 3 | Kích hoạt | — |
| `LAO_DONG` | Lao động | 4 | Kích hoạt | ✅ |
| `DAT_DAI` | Đất đai | 5 | Kích hoạt | ✅ |
| `HON_NHAN_GIA_DINH` | Hôn nhân gia đình | 6 | Kích hoạt | — |
| `KINH_DOANH_TM` | Kinh doanh thương mại | 7 | Kích hoạt | — |
| `KHIEU_NAI_TO_CAO` | Khiếu nại tố cáo | 8 | Kích hoạt | — |
| `THUE` | Thuế | 9 | Kích hoạt | ✅ |
| `SO_HUU_TRI_TUE` | Sở hữu trí tuệ | 10 | Kích hoạt | ✅ (mapping SHTT) |
| `DOANH_NGHIEP` | Doanh nghiệp | 11 | Kích hoạt | ✅ |
| `DAU_TU` | Đầu tư | 12 | Kích hoạt | — |

**Mapping vs fixture** (`tier_0_prerequisite > linh_vuc_phap_ly`):
- LAO_DONG ✅ / THUE ✅ / DOANH_NGHIEP ✅ / SHTT → SO_HUU_TRI_TUE ✅ / DAT_DAI ✅
- **HOP_DONG** ⚠️ **thiếu** — fixture yêu cầu nhưng UI không có code này. Downstream seed dùng `linh_vuc: HOP_DONG` sẽ miss. → **Observation** (note fixture hoặc DM cần bổ sung; không block T1).

---

## 3. DON_VI — Sample subset matching users.csv

| Mã | Tên | Cấp | Account ref | Trong fixture? |
|----|-----|-----|-------------|----------------|
| `BTP-TW` | Cục Bổ trợ tư pháp - Bộ Tư pháp | TW | qtht_01, cb_nv_tw_01, cb_pd_tw_01 | ~~TW-CUC~~ (fixture code khác UI code — harmless) |
| `BKH` | Bộ Kế hoạch và Đầu tư | BN | cb_nv_bn_01, cb_pd_bn_01 | — |
| `BTC` | Bộ Tài chính | BN | cb_nv_bn_02, cb_pd_bn_02 | — |
| `BCT` | Bộ Công Thương | BN | cb_nv_bn_03, cb_pd_bn_03 | — |
| `STP-AG` | Sở Tư pháp An Giang | DP | cb_nv_dp_01, cg_01, nht_01, tvv_01, dn_01 | — |
| `STP-BG` | Sở Tư pháp Bắc Giang | DP | cb_nv_dp_02, cg_02, ... | — |
| `STP-BNI` | Sở Tư pháp Bắc Ninh | DP | cb_nv_dp_03, cg_03, ... | — |

Ngoài 7 đơn vị active cho test accounts, hệ thống còn 76 DP khác (toàn bộ 63 Sở Tư pháp tỉnh/thành + BN khác). **Đủ scope test data isolation Round 5 với 3 BN đa dạng (BKH/BTC/BCT) và 3 DP đa dạng (AG/BG/BNI).**

Observation: **fixture codes** (`TW-CUC`, `BN-BTP`, `DP-HN`, `DP-HP`, `DP-DN`) **không khớp** với UI codes thực tế (`BTP-TW`, `BKH`, `BTC`, etc.). Fixture cần refactor cho Round 5 permission matrix nếu muốn reference đúng. Không block T1.

---

## 4. DM Loại DN — Semantic observation

**UI codes (5):** `DN_SIEU_NHO`, `DN_NHO_VA_VUA`, `HO_KINH_DOANH`, `HOP_TAC_XA`, `DN_XA_HOI`
**Fixture codes (4):** `TNHH`, `CP`, `DNTN`, `HKD`

**Nhận xét:**
- UI stores **quy mô + loại pháp lý đặc biệt theo NĐ39** (siêu nhỏ / nhỏ-vừa / HKD / HTX / DN xã hội).
- Fixture stores **legal form** (TNHH / Cổ phần / DN Tư nhân / HKD).
- Chỉ `HO_KINH_DOANH` ≈ `HKD` overlap; còn lại **different concept**.

Per SRS FR-V.III-01, DN form có 2 field tách biệt: `quy_mo` (enum SIEU_NHO/NHO/VUA) + `loai_doanh_nghiep_id` (FK → DANH_MUC.loai_dn). UI hiện tại DM "Loại DN" lưu **quy mô-like categories** → có thể là bug semantics hoặc DM bị miss-labeled.

**Impact:** Khi seed DN ở T1.B2 (Tier 1), field `loai_doanh_nghiep_id` FK phải chọn trong 5 values này (TNHH/CP không tồn tại). → **Adjust fixture dn_variants**: thay `TNHH/CP/DNTN/HKD` bằng `DN_SIEU_NHO/DN_NHO_VA_VUA/HO_KINH_DOANH` tương ứng với `quy_mo`.

**Observation** (không log bug ngay — chưa quote SRS clause cụ thể về DM Loại DN scope). Sẽ log formal trong P4 T4.4 Functional DN nếu BR-DN-xx clarify.

**Decision cho T1.B2:** Adjust fixture mapping on-the-fly khi seed DN (ưu tiên `HO_KINH_DOANH` cho HKD variants, `DN_NHO_VA_VUA` cho TNHH/CP medium, `DN_SIEU_NHO` cho small).

---

## 5. CAU_HINH_PHAN_CONG Tab 2 — MISS detail

**Expected (plan + BR-ASSIGN):** 2 module preset (HD + VV) với quy tắc default phân công.
**Actual:** 1 section "Cấu hình phân công hỏi đáp" + **0 record**.

Snapshot shows:
- H4 heading: `Cấu hình phân công hỏi đáp` (HD only)
- Table columns: Lĩnh vực, Người xử lý, Ưu tiên, Trạng thái, Hành động
- Empty state `Không có dữ liệu`
- Button `[+ Thêm cấu hình]` present

**Missing:** Second section "Cấu hình phân công vụ việc" không render.

**Regression check vs memory:** `qa_htpldn_chs_phancong_round1` (2026-04-21) đã log 1 Critical (browser crash) + 4 Major (drawer không đóng, uu_tien default=1 sai, form thiếu 3 field, input accept -5). Trong đó **"form thiếu 3 field"** có thể là root cause của "VV section missing" hiện tại. Pending dev fix từ round 1.

**Action cho T1.B1:** Mark ⚠️ MISS, defer seed 2 preset cho T3.2 (SM-HD workflow test sẽ tạo 1 preset HD khi setup + T3.3 VV workflow nếu fix). Không tạo manual bây giờ — preset PC tạo tay không idempotent với fixture (QA không có SRS-based value).

---

## 6. BIEU_MAU module check

**URL:** `/bieu-mau/thu-muc` render OK — heading "Thư viện Biểu mẫu", filter + tab state render (Tất cả 0 / Đã công khai / Nháp / Đã ẩn), table columns "Tên thư mục / Lĩnh vực / Số biểu mẫu / Trạng thái / Đồng bộ / Ngày tạo / Hành động", empty state "Không có dữ liệu".

**Status:** Module infrastructure ✅. 0 record không phải blocker cho Tier 0 — BIEU_MAU là entity downstream (QTHT cấu hình từ thư viện templates xuống modules). Seed cụ thể sẽ làm khi cần verify trong T3 SM-HD workflow (mẫu phản hồi) hoặc P4 T4.10 Functional Biểu mẫu.

---

## 7. Observations (không log bug — outside SRS clause)

1. **Fixture code mismatch (DON_VI + Loại DN)** — fixture `seed-fixture.yaml > tier_0_prerequisite` viết codes `TW-CUC/BN-BTP/DP-HN...` + `TNHH/CP/DNTN/HKD`, nhưng UI thực tế là `BTP-TW/BKH/BTC...` + `DN_SIEU_NHO/DN_NHO_VA_VUA/HO_KINH_DOANH/HOP_TAC_XA/DN_XA_HOI`. Fixture cần refactor hoặc QA document adjust mapping trước khi Round 5 permission matrix.
2. **DM Lĩnh vực PL thiếu code `HOP_DONG`** — fixture `linh_vuc_phap_ly[2]` expect `HOP_DONG: Hợp đồng`, UI không có. Khi seed VV/HD/TVCS variant có `linh_vuc = HOP_DONG` → bị miss. Có thể fallback `KINH_DOANH_TM` hoặc `DAN_SU`.
3. **DM Loại DN stores quy mô thay vì legal form** — observation §4 trên. Impact on T1.B2 DN seed — sẽ adjust mapping.
4. **PC preset rỗng + VV section missing** — §5, có thể liên quan BUG-CHS-PC round 1.

---

## 8. Tier 0 Gate Decision cho T1.B1

| Criteria | Status |
|----------|--------|
| DANH_MUC fixture min ≥ 6/4 | ✅ PASS (12/5) |
| DON_VI ≥ 5 | ✅ PASS (83) |
| TAI_KHOAN 3 accounts | ✅ PASS (P0) |
| SLA qua_han_he_so > 1 | ✅ PASS (= 2) |
| PC preset 2 module | ⚠️ **MISS** (1/2 section, 0/∞ record) |
| BIEU_MAU module up | ✅ PASS (render OK) |

**→ T1.B1 PARTIAL PASS** (6/7 strict checks). Tier 0 baseline đủ seed cho T1.B2 DN + T1.B3 TVV. Proceed to T1.B2.

**PC gap:** defer T3.2 SM-HD workflow (nếu preset cần, sẽ setup tay 1 record đơn giản tại thời điểm đó + log bug SRS-ref khi test auto-assign behavior).
