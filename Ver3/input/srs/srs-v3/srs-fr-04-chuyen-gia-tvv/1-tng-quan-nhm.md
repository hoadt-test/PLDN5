# 1. Tổng quan nhóm

**Mục đích:** Quản lý hồ sơ, thẩm định, phê duyệt và đánh giá chuyên gia / tư vấn viên (TVV) tham gia mạng lưới hỗ trợ pháp lý cho DNNVV.

**Entity chính:** TU_VAN_VIEN, TVV_LINH_VUC, TVV_DIA_BAN, TVV_TO_CHUC, HO_SO_TVV, THAM_DINH_TVV, DANH_GIA_TVV, TO_CHUC_TU_VAN

**Tác nhân chính:** Cán bộ Nghiệp vụ (CB NV), Cán bộ Phê duyệt (CB PD), Người hỗ trợ (NHT), Doanh nghiệp (DN)

**Khung pháp lý:** Luật DNNVV 2017, NĐ55/2019, NĐ77/2008

**State Machine — SM-TVV:**

```mermaid
graph LR
    A[MOI_DANG_KY] --> B[DANG_THAM_DINH]
    B --> C[YEU_CAU_BO_SUNG]
    C --> B
    B --> D[CHO_PHE_DUYET]
    D --> E[DANG_HOAT_DONG]
    E --> F[TAM_DUNG]
    F --> E
    E --> G[VO_HIEU_HOA]
    G --> E
    D --> H[TU_CHOI]
```

**Tiêu chí thẩm định 4 nhóm:** (1) Pháp lý, (2) Năng lực chuyên môn, (3) Hiệu quả & uy tín, (4) Mạng lưới

**Quy trình nghiệp vụ tổng quan:**

```
NHT đăng ký → CB NV thẩm định (4 tiêu chí) → Trình CB PD
→ CB PD phê duyệt → DANG_HOAT_DONG → Công khai lên Cổng PLQG
→ Phân công VV → Đánh giá định kỳ → Cập nhật trạng thái
```

**Luồng phê duyệt:** CB NV cùng cấp thẩm định → CB PD cùng cấp phê duyệt (BR-FLOW-03 — KHÔNG xuyên cấp)

**UC Coverage:**

| UC | Tên | FR-ID | Priority |
|----|-----|-------|----------|
| UC39 | Quản lý TVV | FR-IV-01 | Essential |
| UC40 | Tìm kiếm TVV | FR-IV-02 | Essential |
| UC41 | Đăng ký tham gia mạng lưới | FR-IV-03 | Essential |
| UC42 | Cập nhật năng lực | FR-IV-04 | Essential |
| UC43 | Xem chi tiết TVV | FR-IV-05 | Essential |
| UC44 | Thẩm định hồ sơ TVV | FR-IV-06 | Essential |
| UC45 | Phê duyệt TVV | FR-IV-07 | Essential |
| UC46 | Công khai mạng lưới TVV | FR-IV-08 | Essential |
| UC47 | Đánh giá TVV | FR-IV-09 | Essential |
| UC48 | Xem lịch sử hỗ trợ | FR-IV-10 | Essential |
| UC49 | NHT cập nhật hồ sơ | FR-IV-11 | Essential |
| UC50 | Cập nhật trạng thái TVV | FR-IV-12 | Essential |
| Cross | Tổng hợp điểm đánh giá | FR-IV-CROSS-01 | Essential |

---
