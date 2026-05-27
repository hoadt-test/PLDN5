# BUG-BC-PERM-003 — CB_NV_DP thấy data TOÀN QUỐC vi phạm BR-AUTH-08 + BR-AUTH-03 (Critical Security)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical Security — Block ship — Cross-tenant data leak |
| **Module** | FR-11 (W5.2 Báo cáo Thống kê) — Backend scope enforcement on TOÀN BỘ 23 BC |
| **TC liên quan** | TC-BC-PERM-020, TC-BC-PERM-021, TC-BC-PERM-022 (UI lock OK nhưng BE bypass) |
| **Status** | OPEN (NEW Phase B 2026-05-11) — BLOCK SHIP |
| **2-source verified** | ✅ NotebookLM `eb128870` session + SRS srs-fr-11:1258-1262 (BR-AUTH-08) + srs-v3 BR-AUTH-03 ngang cấp không thấy nhau |

---

## Mô tả

User `cb_nv_dp_01` (vai trò CB_NV_DP, donViId=`00000000-0000-4000-8002-000000000006` = Sở Tư pháp An Giang, capDonVi=DP) gọi API:

```
GET /api/v1/bao-cao/hoi-dap?kyBaoCao=THANG&tuNgay=2026-05-01&denNgay=2026-05-31
  &donViId=00000000-0000-4000-8002-000000000006
```

API response (200):
```json
{
  "tongHoiDap": 26,
  "daTraLoi": 7,
  "choTraLoi": 19,
  "tyLeTraLoi": 26.9,
  "theoLinhVuc": [
    {"ten":"Lao động","soLuong":16},
    {"ten":"Doanh nghiệp","soLuong":5},
    {"ten":"Đất đai","soLuong":3},
    {"ten":"Sở hữu trí tuệ","soLuong":1},
    {"ten":"Đầu tư","soLuong":1}
  ],
  "theoDonVi": [],
  "theoKy": [{"ky":"2026-05","soLuong":20},{"ky":null,"soLuong":6}]
}
```

**Tổng=26** identical với cb_nv_tw_01 (TW scope toàn quốc). Per data từ TW user trước: AG đơn vị chỉ có 2 HD. **DP user phải chỉ thấy 2 HD, không phải 26**.

---

## Reproduce

1. Login `cb_nv_dp_01` / `Secret@123` (OTP 666666).
2. `/api/v1/auth/me` xác nhận: `vaiTro: ["CB_NV_DP"], donViId: AG, capDonVi: "DP"`.
3. Navigate `/bao-cao` → chọn BC HD → kỳ Tháng → Xem.
4. UI render: Lao động 16, DN 5, Đất đai 3, SHTT 1, Đầu tư 1 (total 26).
5. So sánh với cb_nv_tw_01 cùng filter: identical numbers.
6. Cross-check API: với JWT DP, BE returns `tongHoiDap=26` (toàn quốc).

**Expected**: BE auto-filter `donViId = user.donViId (AG)` → return chỉ HD scope AG (~2 records).

**Actual**: BE returns HD toàn quốc (26 records), bao gồm data của BTP-TW (23) + AG (2) + BKH-BN (1).

---

## SRS NGUYÊN VĂN

**srs-fr-11:1258-1262** (BR-AUTH-08):

| ID | Phát biểu quy tắc | Áp dụng | Ngoại lệ |
|----|------------------|---------|----------|
| BR-AUTH-08 | Chính sách phân quyền dữ liệu theo đơn vị: **TW thấy toàn quốc, BN thấy BN, ĐP thấy ĐP**. Áp dụng cho MỌI bảng có cột don_vi_id | Toàn bộ FR-IX | QTHT (không scoped) |

**srs-fr-11:1043** (SCR-IX-01 Component 5):
> Dropdown đơn vị: "Auto theo phân quyền 2-tier. TW: 'Toàn quốc' + chọn BN/ĐP bất kỳ. **BN: chỉ BN mình (locked). ĐP: chỉ ĐP mình (locked)**"

**srs-v3 BR-AUTH-03**:
> BN chỉ thấy dữ liệu BN mình. ĐP chỉ thấy dữ liệu ĐP mình. **BN không thấy ĐP và ngược lại**. ĐP không thấy BN parent.

**srs-fr-11:79** (TPL-REPORT-FULL Processing Bước 3):
> Áp dụng phạm vi 2-tier; áp BR-AUTH-03, BR-AUTH-04, BR-AUTH-08

**NotebookLM verification (session eb128870)**:
> "Nếu CB_NV_DP của An Giang thấy được 26 hồ sơ toàn quốc thay vì chỉ khoảng 2 hồ sơ của riêng An Giang, điều này **chắc chắn vi phạm nghiêm trọng quy tắc BR-AUTH-08**. Đồng thời, việc cán bộ địa phương này xem được dữ liệu của đơn vị khác cũng vi phạm trực tiếp quy tắc **BR-AUTH-03** (Ngang cấp KHÔNG thấy nhau). Ở tầng backend, hệ thống bắt buộc phải tự động ghi đè hoặc filter ngầm dữ liệu theo donViId của tài khoản CB_NV_DP đang đăng nhập."

---

## Impact

- 🔴 **Cross-tenant data leak**: DP/BN users thấy data của các đơn vị khác (TW + BN khác + ĐP khác).
- 🔴 Vi phạm BR-AUTH-08, BR-AUTH-03 — quy tắc bảo mật hệ thống.
- 🔴 **Cascade lên 23 BC**: Khả năng cao tất cả 23 BC đều thiếu enforce scope (theoDonVi=[] for DP, tongHoiDap not scoped).
- 🔴 Export XLSX/PDF sẽ leak toàn quốc data nếu cap vẫn theo backend response.
- 🔴 Security audit: vi phạm NĐ69/2024 + PRD A3 phân quyền dữ liệu.

---

## Suggested fix

1. **Backend** controller `/api/v1/bao-cao/*` cần enforce scope từ JWT:
   - Nếu `capDonVi === 'TW'` → query không filter `donVi`.
   - Nếu `capDonVi === 'BN'` → force `WHERE don_vi_id = user.donViId` (ignore query param).
   - Nếu `capDonVi === 'DP'` → force `WHERE don_vi_id = user.donViId` (ignore query param).
   - Nếu user pass `donViId` param khác → reject 403 (per TC-BC-PERM-012 Codex F-05).
2. Apply pattern cho TOÀN BỘ 23 BC endpoints (FR-IX-01..FR-IX-23).
3. Verify với `qtht_01` bypass exception (per BR-AUTH-08 ngoại lệ + SPEC-CLARIFY-BC-03 — pending BA).
4. Audit unit test: `cb_nv_dp_01 ⇒ tongHoiDap = đếm(HD WHERE don_vi_id = AG)`.

---

## Cross-reference

- Pattern tương tự BUG-CT-PERM-001 (FR-06 Chi trả Phase B 2026-05-10) — qtht thấy 5/45 records (reverse direction): cùng root cause "BR-AUTH-08 not enforced consistently".
- Memory `OBS-BC-AUTH-001` cb_nv_tw_01 multi-role residue `QA_VT_DEL_TEST_R7` không liên quan trực tiếp bug này (BUG ở DP user, không phải TW).
