# Yêu cầu seed thêm data — FR-06 Chi trả Chi phí (R7.7.12)

**Date:** 2026-05-07
**Requester:** QA Lead (qua Claude Code session)
**Recipient:** BA + BE Dev / DBA
**Spec reference:** `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/funtion/7.6-chi-tra-chi-phi.md` dòng 138-143
**Priority:** **P0 — block CT-008/009/010** (3 TC Calculation P0 quan trọng nhất module)

---

## 1. Tình huống hiện tại

Env hiện có 70 HSCT seed sẵn, **8/10 trạng thái đầy đủ**. Tuy nhiên qua session test 2026-05-07 (đã chạy 9 TC PASS trên HSCT000001 + verify cross 70 HSCT), phát hiện:

**Tất cả DN trong env đã có `da_chi_trong_nam` ≥ trần năm theo BR-CALC-01.** Cụ thể:
- DN siêu nhỏ "Bình Minh AG" đã chi 10.617.247 ₫ trong năm 2026 — vượt trần 3.000.000 ₫.
- Các DN khác cũng có pattern tương tự (cần BA verify nhưng probability cao do data seed dùng cùng template).

**Hệ quả test:**
- Công thức MIN trong BR-CALC-02 luôn rơi vào nhánh `trần − đã chi < 0` → BE clamp về 0.
- **CT-008/009/010 (test 3 mức HT % theo quy mô) không verify được** — output luôn 0 ₫ bất kể phí tư vấn nhập bao nhiêu.
- Chỉ CT-018 (over-cap edge) được verify.

## 2. Bằng chứng cụ thể

Test với HSCT000001 (Bình Minh AG, siêu nhỏ):
- UI form Đánh giá hiển thị: `Trần hỗ trợ năm: 3.000.000 ₫`, `Đã chi trong năm: 10.617.247 ₫`
- Input phí tư vấn: 6.234.567 ₫
- BE compute: `MIN(6.234.567 × 100%, 3.000.000 − 10.617.247)` = `MIN(6.234.567, −7.617.247)` → clamp 0 ₫
- Output thực tế: **0 ₫** (xác nhận hệ quả)
- Cascade: Form CB PD bị stuck do spinbox `valuemax=0 < valuemin=1` (BUG-FR06-FUNC-004) — không phê duyệt được, chỉ có thể từ chối.

## 3. Data cần seed thêm

### 3.1 — 6 HSCT mới cho 3 quy mô × 2 nhánh MIN (P0)

Mục đích: verify CT-008 + CT-009 + CT-010 — chứng minh app áp dụng đúng mức HT % và trần năm theo quy mô DN.

| HSCT_ID gợi ý | DN gắn | Quy mô | `phi_tu_van` | `so_tien_de_nghi` | DN `da_chi_trong_nam` | Output mong đợi | Verify gì |
|---|---|---|---|---|---|---|---|
| HSCT000071 | DN_NEW_SN1 (mới) | SIEU_NHO | **1.000.000 ₫** | 1.000.000 | **0** | 1.000.000 ₫ (nhánh A: phí × 100% < trần) | CT-008 mức 100% |
| HSCT000072 | DN_NEW_SN2 (mới) | SIEU_NHO | **5.000.000 ₫** | 5.000.000 | **0** | 3.000.000 ₫ (nhánh B: trần 3M < phí × 100%) | CT-008 trần 3M |
| HSCT000073 | DN_NEW_NH1 (mới) | NHO | **10.000.000 ₫** | 10.000.000 | **0** | 3.000.000 ₫ (nhánh A: 30% × 10M = 3M < trần 5M) | CT-009 mức 30% |
| HSCT000074 | DN_NEW_NH2 (mới) | NHO | **30.000.000 ₫** | 30.000.000 | **0** | 5.000.000 ₫ (nhánh B: trần 5M < 30% × 30M = 9M) | CT-009 trần 5M |
| HSCT000075 | DN_NEW_VU1 (mới) | VUA | **50.000.000 ₫** | 50.000.000 | **0** | 5.000.000 ₫ (nhánh A: 10% × 50M = 5M < trần 10M) | CT-010 mức 10% |
| HSCT000076 | DN_NEW_VU2 (mới) | VUA | **200.000.000 ₫** | 200.000.000 | **0** | 10.000.000 ₫ (nhánh B: trần 10M < 10% × 200M = 20M) | CT-010 trần 10M |

### 3.2 — 1 HSCT cho CT-018 over-cap chuẩn (P1)

Mục đích: verify clamp `tran − da_chi` về 0 (đã verify gián tiếp qua HSCT000001 nhưng nên có scenario sạch).

| HSCT_ID gợi ý | DN gắn | Quy mô | `phi_tu_van` | `so_tien_de_nghi` | DN `da_chi_trong_nam` | Output mong đợi | Verify gì |
|---|---|---|---|---|---|---|---|
| HSCT000077 | DN_NEW_SN3 (mới) | SIEU_NHO | 1.500.000 ₫ | 1.500.000 | **2.500.000** | **500.000 ₫** (còn 3M − 2.5M = 500K trong trần, < 1.5M × 100% = 1.5M) | CT-018 partial cap |

## 4. Yêu cầu kỹ thuật

### 4.1 — DN

- Tạo **7 DN mới** (SN1, SN2, SN3, NH1, NH2, VU1, VU2) hoặc reuse DN cũ chưa có chi tiêu nhưng phải đảm bảo `tong_da_chi_2026 = 0` cho cả 6 DN P0 + giá trị `2.500.000` cho DN_NEW_SN3.
- Đơn vị quản lý: phân đều giữa AG, BG, BNI, BKH, BTC, BCT, TW để test cross-unit. Đơn giản nhất: cho hết về Sở TP An Giang (`STP-AG`) để CB NV `cb_nv_dp_01` walk được tất cả.
- `quy_mo_dn` đúng theo bảng (SIEU_NHO/NHO/VUA).

### 4.2 — HO_SO_CHI_TRA

- `trang_thai = 'CHO_TIEP_NHAN'` cho cả 7 HSCT mới (để QA walk full workflow).
- `phi_tu_van` và `so_tien_de_nghi` đặt đúng số trong bảng (ưu tiên = nhau để focus vào công thức MIN).
- `muc_ho_tro_phan_tram` để **NULL** lúc seed — BE sẽ auto-set theo `quy_mo_dn` khi CB NV xử lý qua bước Đánh giá.
- `so_tien_duoc_duyet`, `so_tien_thuc_tra`, `ngay_thanh_toan` để NULL.
- `ma_ho_so_dvc`: gen unique (e.g. `DVC-2026-NEW-001..007`) hoặc NULL nếu seed thủ công.
- `ngay_nop`: hôm nay 2026-05-07.
- `deadline_sla`: ngày nộp + 10 ngày LV.

### 4.3 — Idempotent

Nếu chạy lại seed nhiều lần, dùng `ON CONFLICT (ma_ho_so_pm) DO NOTHING` để không duplicate.

### 4.4 — Truth check sau seed

Để QA verify seed đúng, BE/DBA chạy SQL:
```sql
SELECT
  hsct.ma_ho_so_pm,
  dn.ten_dn,
  dn.quy_mo_dn,
  hsct.phi_tu_van,
  hsct.so_tien_de_nghi,
  hsct.trang_thai,
  -- Tính sum đã chi trong năm theo DN
  COALESCE((
    SELECT SUM(so_tien_thuc_tra)
    FROM ho_so_chi_tra hsct2
    WHERE hsct2.doanh_nghiep_id = dn.id
      AND hsct2.trang_thai = 'DA_THANH_TOAN'
      AND EXTRACT(YEAR FROM hsct2.ngay_thanh_toan) = 2026
  ), 0) AS da_chi_trong_nam
FROM ho_so_chi_tra hsct
JOIN doanh_nghiep dn ON dn.id = hsct.doanh_nghiep_id
WHERE hsct.ma_ho_so_pm IN ('HSCT000071','HSCT000072','HSCT000073','HSCT000074','HSCT000075','HSCT000076','HSCT000077')
ORDER BY hsct.ma_ho_so_pm;
```
Expected: `da_chi_trong_nam = 0` cho HSCT000071..076 + `da_chi_trong_nam = 2.500.000` cho HSCT000077.

## 5. Khi nào QA chạy được

Sau khi BE confirm seed xong + truth check pass, QA sẽ:

1. Login `cb_nv_dp_01` (hoặc tương ứng đơn vị seed) + OTP=666666
2. Mở từng HSCT000071..077 → walk workflow Tiếp nhận → Kiểm tra Đạt → Đánh giá (nhập phí theo bảng)
3. Verify số tiền duyệt = output mong đợi → close CT-008/009/010/018 trong functional report.
4. Trình PD → CB PD duyệt số đó → close CT-013 Phê duyệt thật + CT-015 Cập nhật thanh toán.

Effort QA: ~30 phút sau khi data ready.

## 6. Ngoài scope yêu cầu này

Không ảnh hưởng:
- 70 HSCT cũ giữ nguyên (vẫn dùng cho CT-001/002/004/005/007/011/012/014/016/018/020/029/031 đã verify hoặc đang verify).
- Không cần sửa BR-CALC-01 (mức HT %) hay BR-CALC-02 (công thức MIN) — công thức app đúng, chỉ thiếu data input để verify.

Cần làm:
- Tạo 7 HSCT mới + 7 DN mới (hoặc reuse DN cũ với reset `da_chi`).
- Confirm script seed + truth check SQL chạy được.

## 7. Liên quan

- Bug chain phát sinh do thiếu data: **BUG-FR06-FUNC-004** (spinbox CB PD bound invalid khi over-cap) — sẽ tự khỏi sau khi có data CT-008 PASS, vì BE compute > 0.
- Track: thêm vào `ba-questions-fr06-2026-05-06.md` Q3 nếu BA muốn debate scope seed.
