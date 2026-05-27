# BUG-BC-OUT-001 — UI MISSING 6/7 output fields per TPL-REPORT-FULL

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Core functionality gap |
| **Module** | FR-11 (W5.2 Báo cáo Thống kê) — SCR-IX-01 trên TOÀN BỘ 23 loại BC (UC124-UC146) |
| **TC liên quan** | TC-BC-REP-001, REP-008, REP-009, SM-02, SM-05, CHART-001, etc. (cascade) |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **Reporter** | Phase B QA cb_nv_tw_01 |
| **2-source verified** | ✅ NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + SRS `srs-fr-11-bao-cao-v3.1.md` lines 155-165 (Output đặc thù FR-IX-01) + lines 1038-1052 (SCR-IX-01 components 11+) |

---

## Mô tả

Trang Báo cáo Thống kê (SCR-IX-01) **không hiển thị** các trường output bắt buộc của TPL-REPORT-FULL + Output đặc thù FR-IX-01 mặc dù **API backend trả về đầy đủ**.

API GET `/api/v1/bao-cao/hoi-dap?kyBaoCao=THANG&tuNgay=2026-05-01&denNgay=2026-05-31` (200):
```json
{
  "tongHoiDap": 26,
  "daTraLoi": 7,
  "choTraLoi": 19,
  "tyLeTraLoi": 26.9,
  "theoLinhVuc": [5 entries: Lao động 16, DN 5, Đất đai 3, SHTT 1, Đầu tư 1],
  "theoDonVi": [3 entries: BTP-TW 23, AG 2, BKH 1],
  "theoKy": [{"ky":"2026-05","soLuong":20},{"ky":null,"soLuong":6}]
}
```

UI hiển thị chỉ:
- Donut chart by lĩnh vực (5 phần)
- Bảng "Lĩnh vực PL" + "Số lượng" cột (5 hàng)

**MISSING trong UI**:
1. Summary card `tong_hoi_dap=26` ❌
2. Summary card `da_tra_loi=7` ❌
3. Summary card `cho_tra_loi=19` ❌
4. Summary card `ty_le_tra_loi=26.9%` ❌
5. Bảng `theo_don_vi[]` ❌ (3 entries không hiện)
6. Trend Line chart từ `theo_ky[]` ❌ (per chart spec "Donut + Trend")
7. Header BC: tên BC, kỳ, tu_ngay/den_ngay, đơn vị, ngày tạo, người tạo ❌

Pattern xảy ra trên **toàn bộ 23 BC**: FR-IX-02 (chỉ render Bar by kênh, thiếu summary + trend + linh_vuc + don_vi bảng), FR-IX-15 Chi phí (thiếu summary cards 209M VND), tất cả BC có spec "Donut + Trend" / "Bar + Trend" / "Bar + Line" đều thiếu Trend chart.

---

## SRS NGUYÊN VĂN

**SRS srs-fr-11:155-165** (FR-IX-01 Output đặc thù):

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | tong_hoi_dap | number | **Luôn** | Tổng số hỏi đáp |
| 2 | da_tra_loi | number | **Luôn** | Số đã trả lời |
| 3 | cho_tra_loi | number | **Luôn** | Số chờ trả lời |
| 4 | ty_le_tra_loi | number | **Luôn** | % đã trả lời |
| 5 | theo_linh_vuc[] | structured | **Luôn** | {linh_vuc, ten, so_luong} |
| 6 | theo_don_vi[] | structured | **Luôn** | {don_vi, ten, so_luong} |
| 7 | theo_ky[] | structured | **Luôn** | {ky, so_luong} — trend |

**SRS srs-fr-11:1038-1052** (SCR-IX-01 Component 11):
> Bảng dữ liệu: "Nhóm theo chiều phân tích **tùy loại BC**. Cột sắp xếp. Sticky header. Hàng tổng cộng (bold)"

**SRS srs-fr-11:173-175** (FR-IX-01 AC):
> Given CB chọn kỳ Quý + đơn vị When tạo BC Then **hiển thị tổng HD, đã trả lời, chờ trả lời, phân theo lĩnh vực**

**NotebookLM verification** (session `eb128870`): "Bắt buộc phải trả về và hiển thị TẤT CẢ các trường trên. Theo bảng 'Output đặc thù' của FR-IX-01, cả 7 trường dữ liệu này đều có Điều kiện là 'Luôn' (luôn có). Việc UI chỉ hiển thị thông tin theo_linh_vuc là **không đủ** và vi phạm đặc tả đầu ra của báo cáo này."

---

## Reproduce steps

1. Login `cb_nv_tw_01` / `Secret@123` (OTP 666666).
2. Sidebar → Báo cáo thống kê → URL `/bao-cao`.
3. Dropdown "Loại báo cáo" → chọn "BC Số lượng hỏi đáp/vướng mắc pháp luật".
4. Dropdown "Kỳ báo cáo" → chọn "Tháng".
5. Click [Xem báo cáo].
6. Observe UI render.

**Expected**: 4 summary cards (tổng / đã trả lời / chờ / tỉ lệ) + 3 bảng dimensions (linh_vuc + don_vi + ky) + Donut chart + Line Trend chart + Header BC (tên/kỳ/đơn vị/ngày tạo/người tạo).

**Actual**: Chỉ 1 Donut chart by lĩnh vực + 1 bảng linh_vuc.

---

## Impact

- 🔴 Người dùng KHÔNG nhận được summary metrics chính của BC (tổng số, đã trả lời, chờ trả lời, tỉ lệ).
- 🔴 KHÔNG xem được phân bố theo đơn vị (theo_don_vi[]) — block phân tích cross-tab.
- 🔴 KHÔNG xem được trend theo thời gian (theo_ky[]) — block phân tích xu hướng.
- 🔴 Header BC thiếu (tên BC, kỳ, đơn vị, ngày tạo, người tạo) → không trace BC khi share/print.
- 🔴 **Cascade trên TOÀN BỘ 23 BC**: cùng pattern UI render gap → ảnh hưởng toàn module FR-11.
- 🔴 BC xuất XLSX/PDF nếu generate từ UI state → cũng thiếu các trường này (chưa verify file content).

---

## Suggested fix

1. FE component `BaoCaoView` cần render:
   - Section "Tóm tắt" với 4 cards (tongHoiDap, daTraLoi, choTraLoi, tyLeTraLoi)
   - Section "Theo đơn vị" với bảng dimensions (theoDonVi[])
   - Section "Xu hướng theo kỳ" với Line chart (theoKy[])
   - Header section "Báo cáo + thông tin chung" (tieuDe, kyBaoCao, tuNgay/denNgay, donViTen, ngayTaoBc, nguoiTao)
2. Apply cho TOÀN BỘ 23 BC (FR-IX-01..FR-IX-23) với schema riêng từng BC per SRS.
3. Backend đã trả full data — chỉ cần FE render. Không cần đổi API contract.

---

## Cross-reference

- BUG-BC-CHART-001 (Trend Line missing) — same root cause, separate ID cho rõ scope chart.
- BUG-BC-PERM-003 (DP scope bypass) — independent security bug ở backend.
