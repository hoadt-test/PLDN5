# Tcs Report — File 09 (Đánh giá + CROSS-01) — 2026-05-10

**Tester:** cb_nv_tw_01 (DN chuyên trang DEFERRED) · **Total TC:** 12 · **Pass:** 3 / **Deferred:** 9

| TC | Result | Note |
|---|---|---|
| TC-DG-UI-01 | ⏸️ DEFERRED | DN chuyên trang form rating UI |
| TC-DG-001 | ⏸️ DEFERRED | DN role + VV chưa đánh giá |
| **TC-DG-002** | ✅ PASS | diemChuyenMon=6 → 422 "Điểm đánh giá phải từ 1 đến 5" NGUYÊN VĂN MATCH ERR-DG-01 |
| TC-DG-003 | ⏸️ DEFERRED | Field `diemThoiGian` drift cản test |
| TC-DG-004 | ⏸️ DEFERRED | Token revoke during batch — re-test pending |
| TC-DG-005 | ⏸️ DEFERRED | Token revoke during batch |
| **TC-DG-006** | ✅ PASS | Boundary 1.0 → 201 OK, diem=1 |
| TC-DG-007 | ⏸️ DEFERRED | Token revoke pending |
| TC-CROSS-001 | ⏸️ DEFERRED | Round-half-up cần 2+ đánh giá per TVV |
| **TC-CROSS-002** | ✅ PASS | Empty đánh giá → diemTb null (KHÔNG 0/5) match INF-TVV-DG-01 |
| TC-CROSS-101 | ⏸️ DEFERRED | 3 tie cases |
| TC-CROSS-102 | ⏸️ DEFERRED | 1 đánh giá no-round |

**Bugs:** BUG-CGTVV-028 Low (field name drift `diemThoiGian` vs spec `diem_dung_han`)

**OBS GAP:**
- OBS-037: CB role allowed POST đánh giá (spec FR-IV-09 chỉ DN)

**Endpoints verified:**
- POST `/api/v1/tu-van-viens/{id}/danh-gia` body fields: `diemChuyenMon`, `diemThaiDo`, `diemThoiGian` (drift), `vuViecId`, `nhanXet`
- GET `/api/v1/tu-van-viens/{id}/danh-gia` returns `{data, meta: {total, avgChuyenMon, avgThaiDo, avgThoiGian, diemTb, tongSoDanhGia}}`

**Test data:**
- 1 đánh giá test trên TVV-BTP-TW-0001 với diem=1 (boundary test)
