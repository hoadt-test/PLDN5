# Seed Report — 01-TC-quan-ly-hd-tv-CRUD

**Module**: FR-14 Hợp đồng Tư vấn  
**Phase B run date**: 2026-05-11  
**Tài khoản**: cb_nv_tw_01 (CB_NV_TW, BTP-TW)  
**URL**: `/hop-dong-tv/danh-sach`  
**API base**: `/api/v1/hop-dong-tu-vans`

## Trạng thái dữ liệu ban đầu (pre-seed)

- 1 record `HDTV-20260510-0001` (DANG_THUC_HIEN, giá trị 100 triệu, 1 VV link, ngày BĐ 09/05/2026, KT 09/08/2026, Bên A "Bộ Tư pháp - Cục Bổ trợ tư pháp", Bên B "Cty CP Test Retest3", TVV `tuVanVienId=978354d7-...`)

## Records seed mới qua API `/api/v1/hop-dong-tu-vans` POST

| Mã HĐ | Tên HĐ | Bên A | Bên B | Giá trị | BĐ → KT | TVV | Trạng thái cuối | Mục đích |
|-------|--------|-------|-------|---------|---------|-----|-----------------|----------|
| HDTV-20260511-0001 | Tư vấn pháp lý DN ABC - TC001 (Sửa) | Bộ Tư pháp - Cục Bổ trợ tư pháp | Cty CP TC001 | 50.000.000 | 01/06/2026 → 31/12/2026 | TVV-BTP-TW-0004 (CG Trương Văn 16) | DANG_THUC_HIEN | TC-HDTV-001 happy + TC-HDTV-002 PATCH sửa |
| HDTV-20260511-0002 | TestE20-boundary | BTP | Cty B | 1.000.000 | 01/06/2026 → 01/06/2026 | TVV-BTP-TW-0004 | DANG_THUC_HIEN | TC-HDTV-020 boundary BĐ==KT |
| HDTV-20260511-0003 | Concurrency-1-... | BTP | Cty Conc 1 | 10.000.000 | 01/06/2026 → 31/12/2026 | TVV-BTP-TW-0004 | DANG_THUC_HIEN | TC-HDTV-022 SEQ uniqueness (parallel POST) |
| HDTV-20260511-0004 | Concurrency-2-... | BTP | Cty Conc 2 | 10.000.000 | 01/06/2026 → 31/12/2026 | TVV-BTP-TW-0004 | DANG_THUC_HIEN | TC-HDTV-022 SEQ uniqueness |
| HDTV-20260511-0005 | Concurrency-0-... | BTP | Cty Conc 0 | 10.000.000 | 01/06/2026 → 31/12/2026 | TVV-BTP-TW-0004 | HUY (sau cycle TC-HDTV-030..033) | TC-HDTV-030..033 status field cycle |

## Records tạo rồi xóa (test TC-HDTV-003)

| ID tạm | Tên | Kết quả DELETE |
|--------|-----|----------------|
| 6e319ea8-7fb9-494f-942f-ce020bc5e74c | TestDelete003 | DELETE 204 ✅ soft-delete OK |

## TVV reference (HOAT_DONG, scope BTP-TW)

| Mã TVV | Tên | loaiTvv |
|--------|-----|---------|
| TVV-BTP-TW-0035 | TVV R13 A19 Gate Verify | TVV |
| TVV-BTP-TW-0034 | TVV R12 A18 UI Walk | TVV |
| TVV-BTP-TW-0032 | TVV R11 Verify Mail Fix | TVV |
| TVV-BTP-TW-0030 | huongcg | CG |
| TVV-BTP-TW-0029 | hương tvv1 | TVV |
| TVV-BTP-TW-0006 | Hồ Văn Mười Tám | CG |
| TVV-BTP-TW-0004 | Trương Văn Mười Sáu | CG |
| TVV-BTP-TW-0002 | Đinh Văn Mười Bốn | CG |

Env có 44 TVV tổng, trong đó 8 HOAT_DONG (đủ test happy path + dropdown filter TC-HDTV-024).

## Gap data còn thiếu (không seed được trong session do env constraint)

- ≥21 HĐ TW để test phân trang trang 2 (TC-HDTV-022 boundary BR-DATA-07 page 2) — env hiện chỉ có 6 HĐ.
- HĐ có VV liên kết để test TC-HDTV-014 (xóa chặn ERR-HDTV-04). HDTV-20260510-0001 đã có 1 VV — dùng tạm.
- HĐ với KT ≤ NOW+30d để test TC-HDTV-021 (highlight đỏ). Cần seed ngắn hạn — hiện toàn bộ HĐ có KT ≥ 31/12/2026.
- HĐ thuộc đơn vị DP (cb_nv_dp_01) để test TC-HDTV-028 (Excel scope đơn vị). Chưa seed.
- TVV trạng thái TAM_DUNG / VO_HIEU_HOA để test TC-HDTV-024 negative dropdown filter. Env hiện chỉ có HOAT_DONG + MOI_DANG_KY.

## Phát hiện gây block sweep

1. **Token revocation lặp lại** (`ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"`): xảy ra sau khi gọi liên tiếp các API CRUD `/api/v1/hop-dong-tu-vans` qua `fetch` từ DevTools console + sau khi click `[+ Thêm mốc tiến độ]` trên form Edit. Phải đăng nhập lại nhiều lần.
2. **Rate-limit 429 trên `/api/v1/auth/login` và `/api/v1/auth/verify-otp`**: phải chờ ~3-5 phút mỗi lần.
3. **Date picker UI 2 tháng**: BĐ/KT chỉ hiện 2 tháng cạnh nhau; cần navigate nhiều bước Tháng sau để chọn 31/12. Workaround: type trực tiếp `dd/mm/yyyy` hoặc chuyển sang API POST.

*Generated 2026-05-11 — B-Seed step*
