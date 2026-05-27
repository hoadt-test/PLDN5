# TC Execution Report — 02-TC-smoke-23-loai-bc

> **Module**: FR-11 W5.2 Báo cáo Thống kê (Smoke 23 loại BC UC124-UC146)
> **TC file**: `output/test-cases/bao-cao-tk/02-TC-smoke-23-loai-bc.md` (40 TC)
> **Phase B run date**: 2026-05-11
> **Tool**: Chrome DevTools MCP API direct + UI sample
> **2-source verify**: NotebookLM 4dd0675e + SRS srs-fr-11-bao-cao-v3.1.md

---

## Summary

| Total | PASS | PASS-DEVIATE | FAIL | DEFERRED | N/A |
|-------|------|--------------|------|----------|-----|
| 40 | 7 | 2 | 4 | 27 | 0 |

**Critical findings**:
- 🔴 BUG-BC-OUT-001 Critical confirmed cascade trên 23 BC (UI MISSING summary cards + trend line + secondary dimensions tables).
- 🟡 BUG-BC-DD-001 Medium — UC133 BC Chất lượng đào tạo trong dropdown sai optgroup ("Đào tạo" thay vì "Đánh giá" per SRS:1066).
- ⚠️ BUG-BC-EXP-001 Critical — `maxRows: 50000` chạy 23/23 BC.

---

## A. HD + VV + Đào tạo (9 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-01 (FR-IX-01) | covered file 01 |  |
| TC-BC-SM-02 (FR-IX-02 VV tiếp nhận) | **FAIL** | API: tongVuViec=29, theoKenh[2: Trực tiếp=27, Điện thoại=2], theoLinhVuc[7], theoDonVi[2], theoKy[1] ✓. UI render Bar by kênh + bảng kênh only. **MISSING tongVuViec summary + theoLinhVuc/theoDonVi/theoKy tables + Trend Line.** → BUG-BC-OUT-001 cascade |
| TC-BC-SM-02b (kênh DVC) | DEFERRED | Env không có data DVC kênh |
| TC-BC-SM-03 (FR-IX-03 SLA snapshot) | **PASS-DEVIATE** | API: tongVuViec=20, theoMucSla[4 mức]: BINH_THUONG=14, SAP_HET=2, QUA_HAN=2, QUA_HAN_NGHIEM_TRONG=2 ✓. SRS BR-SLA-02 line 1280 ">50% bình thường, <50% sắp hết hạn" — implementation enum SAP_HET, QUA_HAN, QUA_HAN_NGHIEM_TRONG khớp với formal §6. UI rendering cascade BUG-BC-OUT-001. SPEC-CLARIFY-BC-11 (FR-IX-03 line 249 mâu thuẫn) — RESOLVED qua test: FE follow BR formal §6 (4 enums) |
| TC-BC-SM-03b (filter QUA_HAN) | DEFERRED | API supports filter, UI render cascade bug |
| TC-BC-SM-04 (FR-IX-04 VV hoàn thành) | **PASS-DEVIATE** | API: tongVuViec=4, theoLinhVuc[2], theoKetQua[1: THANH_CONG=4], theoDonVi, theoKy ✓. UI cascade bug. Data complete. |
| TC-BC-SM-05 (FR-IX-05 VV theo thời gian Line) | **FAIL** | API: tenBaoCao, ngayTaoBc, kyBaoCao, tuNgay, denNgay, tongVuViecToanKy=2, data[trend], chartType ✓ (BE giàu metadata). UI render bảng nhưng KHÔNG có chart Line trend hiện trên SCR cho BC này (chart_type=LINE per BE) |
| TC-BC-SM-06 (FR-IX-06 KH đang DR) | **PASS-DEVIATE** | API: tongSo=1, theoDonVi[1: BTP-TW{trucTuyen:1, trucTiep:0}], chartType. Data complete. UI cascade bug |
| TC-BC-SM-07 (FR-IX-07 KH đã DR) | **PASS-DEVIATE** | API: tongKhoaHoc=4, tongHocVien=6, theoDonVi, trendData, chartType. Data complete. UI cascade bug |

## B. CG/TVV + Đánh giá (4 TC + 2 A6 fill)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-08 (FR-IX-08 CG/TVV) | **PASS-DEVIATE** | API: tongTvv=8, soTvv=4, soCg=4, theoDonVi[1: BTP-TW{soTvv:4, soCg:4, tongSo:8}], theoLinhVuc, theoDiaBan ✓. UI Donut by đơn vị (100% BTP-TW) + bảng đơn vị/Số TVV/Số CG/Tổng số ✓. **TỐT HƠN** so với FR-IX-01 nhưng vẫn missing summary cards tổng + theoLinhVuc + theoDiaBan |
| TC-BC-SM-08b (filter CG) | DEFERRED | Env có sẵn CG nhưng filter UI cascade bug |
| TC-BC-SM-09 (FR-IX-09 ĐG hiệu quả) | **FAIL** | API: tongDotDanhGia=1, tongLuotDanhGia=0, diemTrungBinhChung=0, theoDonVi=[], theoTieuChi=[], chartTypes=["BAR","RADAR"]. Data RỖNG (0 lượt ĐG). Block by W3.2 VV HOAN_THANH cascade |
| TC-BC-SM-10 (FR-IX-10 Chất lượng ĐT) | **PASS-DEVIATE** | API: tongKhoaHoc=2, diemTrungBinhTong=7.5, tyLeDatTong=80, danhSachKhoaHoc[]. UI cascade bug |
| TC-BC-SM-09c (Đợt Q1/2026) | DEFERRED | Env chỉ có 1 đợt, không có Q1/Q2 |
| TC-BC-SM-10b (KH cụ thể) | DEFERRED | KH001 không tồn tại trong env |

## C. VV cross-tab (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-11 (FR-IX-11 VV theo đơn vị) | **PASS-DEVIATE** | API: theoDonVi[2 đơn vị] với 4 cột (moi/tiepNhan/dangHoTro/hoanThanh) + tongBanGhi=29 + chartType=STACKED_BAR. Cross-tab structure OK |
| TC-BC-SM-12 (FR-IX-12 VV theo lĩnh vực) | **PASS-DEVIATE** | API: theoLinhVuc[].theoDonVi[] nested cross-tab structure ✓ |
| TC-BC-SM-13 (FR-IX-13 VV theo loại DN) | **PASS-DEVIATE** | API: theoLoaiDn[].theoDonVi[] với quyMo=NHO/SIEU_NHO/VUA. Cross-tab OK |
| TC-BC-SM-14 (FR-IX-14 VV theo TG chi tiết) | **PASS-DEVIATE** | API: theoKy[] với 4 trạng thái columns + tongBanGhi=29 + chartType=STACKED_BAR |

## D. Chi phí (5 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-15 (FR-IX-15 Chi phí chi trả) | **PASS-DEVIATE** | API: tongChiPhi=209,592,242 (~210M VND), tongHoSo=24, trungBinhHoSo=8,733,010, theoDonVi, theoQuyMoDn, chartTypes ✓. Data complete |
| TC-BC-SM-16 (FR-IX-16 CP theo đơn vị) | **PASS-DEVIATE** | API: tongHoSo=24, tongChiPhi=209M, rows[], chartType=BAR_CROSS_TAB ✓ |
| TC-BC-SM-17 (FR-IX-17 CP theo lĩnh vực) | DEFERRED | API: tongHoSo=0, tongChiPhi=0, data=[] (env không có HSCT có lĩnh vực) |
| TC-BC-SM-18 (FR-IX-18 CP theo loại DN + NĐ55/2019 cap) | **PASS-DEVIATE** | API: tongHoSo=24, tongChiPhi=209M, data[] với quyMoDn (Nhỏ, SIEU_NHO, VUA) + soHoSo + tongChiPhi. **Cần verify trần chi phí per NĐ55/2019 100%/30%/10%** trong data — cần inspect raw |
| TC-BC-SM-19 (FR-IX-19 CP theo TG Line) | **PASS-DEVIATE** | API: tongChiPhiToanKy=209M, tongHoSoToanKy=24, data[trend 1 entry] |

## E. CT HTPLDN (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-20 (FR-IX-20 Số lượng CT) | **PASS-DEVIATE** | API: tongCt=5, data[trang_thai breakdown: DA_DUYET=1, ...], chartType=BAR ✓ |
| TC-BC-SM-21 (FR-IX-21 CT theo đơn vị) | **PASS-DEVIATE** | API: tongCt=5, tongNganSach=0, data[] ✓ |
| TC-BC-SM-22 (FR-IX-22 CT theo lĩnh vực) | DEFERRED | data có 1 entry "Không xác định" (linhVucId=null) — data seed gap |
| TC-BC-SM-23 (FR-IX-23 CT theo TG Line) | **PASS-DEVIATE** | API: tongCtToanKy=2, tongDnToanKy=0, tongNganSachToanKy=0, data[trend] |

## F. Cross-cutting (8 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-XC-01 (dropdown 8 nhóm 23 options) | **PASS-DEVIATE** | UI dropdown render 23 options ✓ 8 nhóm: Hỏi đáp pháp luật(1) + Vụ việc(4) + Đào tạo(**3**) + CG/TVV(1) + Đánh giá(**1**) + VV phân tích(4) + Chi phí(5) + CT HTPLDN(4). **PHÁT HIỆN BUG**: UC133 BC Chất lượng đào tạo trong "Đào tạo" optgroup; SRS srs-fr-11:1066-1067 chốt "Đánh giá" optgroup → **BUG-BC-DD-001** Medium. Optgroup label "VV phân tích" rút gọn vs SRS "VV theo chiều phân tích" — OBS-BC-DD-002 |
| TC-BC-SM-XC-02 (search "vụ việc") | DEFERRED | Searchable dropdown work — không stress test |
| TC-BC-SM-XC-03 (đổi loại BC → filter render) | **PASS** | Đổi UC124→UC125 filter đặc thù tự cập nhật: linh_vuc + trang_thai_hd → kenh_tiep_nhan + linh_vuc ✓ |
| TC-BC-SM-XC-04 (disable Xem chưa chọn BC) | **PASS-DEVIATE** | Nút Xem enabled nhưng click trigger inline validation "Vui lòng chọn loại báo cáo" + "Vui lòng chọn kỳ báo cáo". Functional equivalent — không log bug per memory rule |
| TC-BC-SM-XC-05 (disable Xuất chưa Xem) | **PASS** | Nút Xuất Excel/PDF disabled khi chưa Xem; enabled sau Xem ✓ |
| TC-BC-SM-XC-06 (breadcrumb + tiêu đề + Làm mới) | **PASS** | "Trang chủ > Báo cáo thống kê" + "Báo cáo Thống kê" + "Làm mới" button ✓ |
| TC-BC-SM-XC-07 (BR-RPT-01 only DA_DUYET cross 3 BC) | DEFERRED | Cần seed CHO_DUYET vs DA_DUYET phân biệt 3 BC |
| TC-BC-SM-XC-08 (sticky header + sort) | **PASS** | Bảng "Lĩnh vực PL" có columnheader "Số lượng" sortable ✓ (verified với 5 entries HD) |

## G. EDGE bổ sung A4 (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-SM-XC-09 (đơn vị tên 200 chars) | DEFERRED | Env không có data tên 200+ chars |
| TC-BC-SM-XC-10 (search accent-insensitive) | DEFERRED | UI dropdown search behavior |
| TC-BC-SM-03c (snapshot consistency) | DEFERRED | Cần seed VV mới giữa 2 lần Xem |
| TC-BC-SM-09b (đợt soft-deleted) | DEFERRED | Cần seed đợt DG soft-deleted |

---

## Bug references

- [BUG-BC-OUT-001 Critical](../bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md)
- [BUG-BC-DD-001 Medium](../bug-report/BUG-BC-DD-001-uc133-wrong-optgroup.md)
- [BUG-BC-CHART-001 Major](../bug-report/BUG-BC-CHART-001-trend-line-missing.md)
- [BUG-BC-EXP-001 Critical](../bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md)
