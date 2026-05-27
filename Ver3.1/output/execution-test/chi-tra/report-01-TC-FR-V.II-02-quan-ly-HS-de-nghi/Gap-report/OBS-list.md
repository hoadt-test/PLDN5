# OBS Report — W4.2 B1 Quản lý HS đề nghị

## OBS-LIST-001 — UI extra column "MỨC HT %"

**Severity:** Low (design choice)
**Source:** SCR-V.II-01 srs-fr-06:919-928 — bảng spec 9 cột data

**Spec:**
```
9 | Checkbox
10 | Mã HS
11 | Tên DN
12 | Quy mô DN
13 | Số tiền đề nghị
14 | Số tiền được duyệt
15 | Trạng thái
16 | SLA
17 | Ngày nộp
18 | Hành động
```

**Actual UI:**
```
checkbox / MÃ HS / TÊN DN / QUY MÔ DN / SỐ TIỀN ĐỀ NGHỊ / SỐ TIỀN ĐƯỢC DUYỆT
/ MỨC HT % / TRẠNG THÁI / SLA / NGÀY NỘP / HÀNH ĐỘNG
                ^ extra column
```

**Behavior:** Cột MỨC HT % hiển thị `30%` cho tất cả 5 HSCT (do quyMoDn=NHO → 30%). Map từ `mucHoTroPhanTram` enum BR-CALC-01.

**Recommendation:** Theo memory `feedback_business_spec_priority.md`, đây không vi phạm business — UI thêm cột phái sinh từ BR-CALC-01 hỗ trợ CB NV theo dõi. KHÔNG log bug. BA cân nhắc đồng bộ spec SCR-V.II-01 nếu chấp thuận giữ.

## OBS-LIST-002 — Excel export button disabled khi DS empty

**Severity:** Info (positive UX)

Khi search keyword không match → DS empty → button "Xuất Excel" tự disabled. Hành vi tốt, không log.
