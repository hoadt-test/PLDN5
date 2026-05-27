# Bug Report — 01-TC-bat-dau-lap-bc (Phase B 2026-05-11)

## BUG-CT-GD2-001 — POST /start reject với empty soLieuTongHop

| Trường | Giá trị |
|---|---|
| **Severity** | Medium (workaround feasible) |
| **Priority** | P1 |
| **Component** | BE `/api/v1/dot-bao-caos/{id}/start` — FR-XI-05a → FR-XI-06 step 1 |
| **State machine** | SM-DOT-BC: TAO_DOT → DANG_LAP_BC |
| **TC liên quan** | TC-LBC-001, TC-LBC-002 |

### Mô tả

Backend reject `POST /api/v1/dot-bao-caos/{id}/start` khi body chứa `soLieuTongHop: {}` (empty object) bằng:

```
422 ERR-VAL-XI-06-02 "Số liệu báo cáo chưa đầy đủ"
```

Workaround: gửi `soLieuTongHop: {mau21a:[{cot:'x',value:1}]}` (ít nhất 1 property) → 200, state đổi DANG_LAP_BC, BAO_CAO_CT_HTPL được tạo.

### Spec analysis (2-source verify — SRS local fallback do NotebookLM MCP conflict)

1. **SRS srs-fr-15-ct-htpldn-v3.1.md:1392** (SM-DOT-BC):
   ```
   TAO_DOT → DANG_LAP_BC: CB NV bắt đầu lập BC.
   Guard: "Đợt đã hoàn chỉnh thông tin"
   Action: Tạo BAO_CAO_CT_HTPL record
   FR: FR-XI-06
   ```
   → Guard nói về **ĐỢT BC** (đã hoàn chỉnh metadata tenDot/ky/han_nop/tu-den_ngay) — KHÔNG về số liệu BC.

2. **SRS srs-fr-15-ct-htpldn-v3.1.md:748** (FR-XI-06 Error Handling):
   ```
   | E1 | Thiếu số liệu bắt buộc | ERR-XI-06-01 |
        "Vui lòng nhập đầy đủ số liệu bắt buộc" | ERROR |
   ```
   → Error fires tại **bước 5 "Lưu bản ghi BC"** (line 730), KHÔNG tại bước 1 (start transition).

3. **Test plan 01-TC-bat-dau-lap-bc.md TC-LBC-001** mong đợi:
   > "BAO_CAO_CT_HTPL record mới tạo (`ma_bao_cao` auto-gen, `so_lieu_tong_hop` JSON serialize đúng cấu trúc 21a) Form 21a/21b render editable. `trang_thai`=DU_THAO."
   → Implication: BC tạo với `so_lieu_tong_hop` rỗng/null, form sau mới editable, validation số liệu fires khi LƯU NHÁP hoặc TRÌNH.

### Kết luận

Backend **conflate validation FR-XI-06 step 5 (lưu BC)** vào transition FR-XI-05a/06 step 1 (start). Hệ quả:
- UX broken: user click "Bắt đầu lập BC" mà UI chưa render form số liệu → BE từ chối.
- Code error `ERR-VAL-XI-06-02` không tồn tại trong SRS spec (chỉ XI-06-01).

### Reproduce steps (API)

1. Login `cb_nv_tw_01`.
2. POST `/api/v1/dot-bao-caos` body:
   ```json
   { "tenDot":"X", "chuongTrinhId":"95d2a599-8b3c-458b-b542-ed160ce4c529",
     "kyBaoCao":"SO_BO_NAM", "hanNop":"2026-12-31T23:59:59Z",
     "tuNgay":"2026-01-01T00:00:00Z", "denNgay":"2026-06-30T23:59:59Z",
     "bieuMauSuDung":"MAU_21A" }
   ```
   → 201 với `trangThai=TAO_DOT, version=1`.
3. POST `/api/v1/dot-bao-caos/{id}/start` body:
   ```json
   { "version":1, "soLieuTongHop":{}, "nhanXet":"" }
   ```
   → **422 ERR-VAL-XI-06-02** (FAIL — expect 200).

### Recommendation

- **BE fix:** /start chỉ transition + tạo BAO_CAO_CT_HTPL với `so_lieu_tong_hop=null` hoặc `{}`. Validation số liệu fires tại PATCH `/bao-cao` hoặc POST `/submit-bc`.
- **Alt:** Nếu BE giữ behavior current → Spec FR-XI-05a phải bổ sung: "Đợt đã hoàn chỉnh thông tin BAO GỒM số liệu BC khởi tạo" + thêm error code `ERR-XI-05a-XX` riêng (không reuse XI-06-02 ở 2 bước khác nhau).

### Network evidence

```
URL: POST http://103.172.236.130:3000/api/v1/dot-bao-caos/ed4ee057-a350-4b70-8a53-a181437da109/start
Request body: {"version":1,"soLieuTongHop":{},"nhanXet":""}
Response: 422 {"success":false,"error":{"code":"ERR-VAL-XI-06-02","message":"Số liệu báo cáo chưa đầy đủ","timestamp":"2026-05-11T07:14:14.438Z","requestId":"77702181-a03c-47b1-9383-3e159bdf09a4"}}
```

---

*Logged 2026-05-11.*
