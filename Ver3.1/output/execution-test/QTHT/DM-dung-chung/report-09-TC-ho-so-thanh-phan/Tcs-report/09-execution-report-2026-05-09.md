# Execution Report — B9 `09-TC-ho-so-thanh-phan.md`

**Ngày:** 2026-05-09
**URLs:** `/quan-tri/danh-muc/HO_SO_DE_NGHI_HT` + `/HO_SO_DE_NGHI_TT`
**Scope:** 16 TC UC106+107 JSON structured (thanh_phan_bat_buoc/tuy_chon/ho_so) + 1 edge dup item

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 2 (LIST 4 record HSHT + 4 HSTT) |
| FAIL | 4 (modal MISSING JSON repeater fields cho HSHT + HSTT) |
| BLOCKED | 10 (JSON validation, dup item check, schema enforce) |
| **Tổng** | **16** |

## Findings

### PASS

- **TC-HSHT-DEEP-001** UC106 LIST render 4 record (DON_DE_NGHI_HT/CMND_CCCD/GCNDK_KD/HS_CHUNG_MINH_DK)
- **TC-HSTT-DEEP-001** UC107 LIST render 4 record (BANG_KE_CHI_PHI/BIEN_LAI_THU_PHI/HOP_DONG_DV_TV/...)

Note: Cột "MÔ TẢ" hiển thị "Bắt buộc" / "Tùy chọn" cho HSHT (line từ B2 sample) — có thể đây là hint UC106 phân loại bằng cột mô tả thay vì JSON field. Cần verify spec.

### FAIL (BUG-DM-005)

- **TC-HSHT-DEEP-002..003** Modal HSHT MISSING JSON repeater `thanh_phan_bat_buoc` + `thanh_phan_tuy_chon`
- **TC-HSTT-DEEP-002..003** Modal HSTT MISSING JSON repeater `thanh_phan_ho_so`

### BLOCKED

- **TC-HSHT-DEEP-004..009 + TC-HSTT-DEEP-004..009** (10 TC) — JSON schema validation, dup item check trong list, edit JSON, cascade preview.

## Bugs

**BUG-DM-005 cross-ref B2** — UC106/107 HSHT/HSTT modal MISSING JSON repeater. High.

## Spec verify

- SRS local UC106 line 403-419: `thanh_phan_bat_buoc` JSON [{ma_thanh_phan, ten_thanh_phan, ghi_chu}], `thanh_phan_tuy_chon` JSON same shape
- SRS local UC107 line 422-436: `thanh_phan_ho_so` JSON
- NotebookLM xác nhận UC106/107 cần render JSON repeater UI
