# Seed Report — B2 `02-TC-smoke-11-dm-chuan.md`

**Ngày:** 2026-05-09
**Tài khoản:** qtht_01 / Secret@123
**URL pattern:** `/quan-tri/danh-muc/{LOAI_DM}`

## Env state các DM (qua LIST verify)

| # | loai_danh_muc | URL slug | RowCount | Note |
|---|---|---:|---:|---|
| 1 | LINH_VUC_PL | `LINH_VUC_PL` | 10 | seed match SRS line 204 (THUE/LAO_DONG/...) — **B1 đã test** |
| 2 | LOAI_HINH_HO_TRO | `LOAI_HINH_HO_TRO` | 6 | TU_VAN/TO_TUNG/DAI_DIEN_NGOAI_TT/HOA_GIAI/DAO_TAO/TRO_GIUP_KHAC. Spec (line 230) seed 5 → reality +1 (TRO_GIUP_KHAC khác spec) |
| 3 | CHUONG_TRINH_HO_TRO | `CHUONG_TRINH_HO_TRO` | 0 | EMPTY — UC101 chưa seed |
| 4 | TINH_TRANG_VV | `TINH_TRANG_VV` | 0 | EMPTY — Spec (line 281) seed 7 (Mới tiếp nhận, ...) |
| 5 | CO_QUAN_DON_VI | `CO_QUAN_DON_VI` | 0 | EMPTY — Spec ~100 records (TW + 63 ĐP + 20 BN). DM screen vs DON_VI table mismatch (B3 deep) |
| 6 | LOAI_DOANH_NGHIEP | `LOAI_DOANH_NGHIEP` | 5 | TNHH/CP/DNTN/HKD + CTHD_TEST (test data residue). **DEVIATION**: SRS line 399 spec "DN siêu nhỏ/nhỏ/vừa" (theo NĐ39/2018), reality dùng legal entity types |
| 7 | HO_SO_DE_NGHI_HT | `HO_SO_DE_NGHI_HT` | 4 | DON_DE_NGHI_HT/CMND_CCCD/GCNDK_KD/HS_CHUNG_MINH_DK |
| 8 | HO_SO_DE_NGHI_TT | `HO_SO_DE_NGHI_TT` | 4 | BANG_KE_CHI_PHI/BIEN_LAI_THU_PHI/HOP_DONG_DV_TV/+1 |
| 9 | TIEU_CHI_DG_HIEU_QUA | `TIEU_CHI_DG_HIEU_QUA` | 3 | TC-HQ/TC-NL/TC-PL |
| 10 | TIEU_CHI_DG_CHI_PHI | `TIEU_CHI_DG_CHI_PHI` | 3 | TC-CP-DL/TC-CP-NL/TC-CP-VP |
| 11 | LOAI_TAI_KHOAN | `LOAI_TAI_KHOAN` | 6 | CB/NHT/TVV/CG/DN/QTHT. **DEVIATION**: SRS line 590 expect 11 (CB_NV_TW/BN/DP, CB_PD_TW/BN/DP...), reality dùng 6 high-level types |
| 12 | LOAI_HINH_TIEP_NHAN | `LOAI_HINH_TIEP_NHAN` | 5 | TRUC_TUYEN/TRUC_TIEP/BUU_CHINH/DIEN_THOAI/HE_THONG_KHAC. Match spec line 861 |
| 13 | KENH_TIEP_NHAN | `KENH_TIEP_NHAN` | 4 | CONG_DVC/THU_DIEN_TU/FAX/BO_PHAN_MOT_CUA |

**Total seed records:** 50 (vs spec ~250+ với CO_QUAN_DON_VI 100). Major data gap.

## Test data created in B2 + cleaned up

| DM | Test record | Action | Status |
|---|---|---|---|
| LOAI_HINH_HO_TRO | TEST_LH_NEW | CREATE → UPDATE → DELETE | Cleaned up |
| LOAI_TAI_KHOAN | TEST_LTK | CREATE → DELETE | Cleaned up |

## Seed cần thiết cho test sâu hơn

- CHUONG_TRINH_HO_TRO: tối thiểu 3 record để test list + filter date
- TINH_TRANG_VV: 7 record per spec line 281
- CO_QUAN_DON_VI: ≥3 BN + 3 ĐP để test cây 2-tầng (B3)

## Seed không cần thiết

Các DM còn lại đủ data smoke (≥3 record). Test pattern smoke + verify modal layout đủ phủ B2 mục đích.
