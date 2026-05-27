# 4. Entity liên quan

> **Source of truth:** `srs-v3.md` Section 3.4. Nội dung dưới đây được trích để agent có đủ context.

## Tổng quan entity

| # | Entity | Vai trò | Mô tả |
|---|--------|---------|-------|
| 1 | TU_VAN_VIEN | owned | Thông tin TVV/CG/NHT trong mạng lưới |
| 2 | HO_SO_TU_VAN_VIEN | owned | Hồ sơ năng lực chi tiết (1:1 với TVV) |
| 3 | TVV_TO_CHUC | owned | Liên kết TVV ↔ Tổ chức hành nghề (N:N) |
| 4 | DANH_GIA_TU_VAN_VIEN | owned | Đánh giá TVV theo 4 nhóm tiêu chí |
| 5 | LICH_SU_HO_TRO_TVV | owned | Lịch sử tham gia hỗ trợ của TVV |
| 6 | TAI_KHOAN | referenced | Tài khoản người dùng |
| 7 | DON_VI | referenced | Đơn vị theo đơn vị |
| 8 | DANH_MUC | referenced | Danh mục dùng chung (lĩnh vực PL, tổ chức) |
| 9 | VU_VIEC | referenced | Vụ việc liên kết đánh giá/lịch sử |

## ERD nhóm (subset)

```mermaid
erDiagram
    DON_VI {
        identifier id PK
        text ma_don_vi UK
        text ten_don_vi
        text cap
    }

    TAI_KHOAN {
        identifier id PK
        text username UK
        text ho_ten
        identifier don_vi_id FK
    }

    DANH_MUC {
        identifier id PK
        text loai_danh_muc
        text ma UK
        text ten
    }

    TU_VAN_VIEN {
        identifier id PK
        text ma_tvv UK
        text ho_ten
        text loai_tvv
        text trang_thai
        text cccd
        identifier to_chuc_chinh_id FK
        identifier tai_khoan_id FK
        identifier don_vi_id FK
    }

    HO_SO_TU_VAN_VIEN {
        identifier id PK
        identifier tu_van_vien_id FK
        text_long bang_cap_chi_tiet
        text_long chung_chi_chi_tiet
        text trang_thai_tham_dinh
        identifier don_vi_id FK
    }

    TVV_TO_CHUC {
        identifier id PK
        identifier tvv_id FK
        identifier to_chuc_id FK
        text trang_thai
    }

    DANH_GIA_TU_VAN_VIEN {
        identifier id PK
        identifier tu_van_vien_id FK
        identifier nguoi_danh_gia_id FK
        identifier vu_viec_id FK
        number diem
        identifier don_vi_id FK
    }

    LICH_SU_HO_TRO_TVV {
        identifier id PK
        identifier tu_van_vien_id FK
        identifier vu_viec_id FK
        text loai_hoat_dong
        identifier don_vi_id FK
    }

    VU_VIEC {
        identifier id PK
        text ma_vu_viec UK
        text trang_thai
    }

    DON_VI ||--o{ TU_VAN_VIEN : "sở hữu"
    TU_VAN_VIEN ||--|| HO_SO_TU_VAN_VIEN : "có hồ sơ"
    TU_VAN_VIEN ||--o{ TVV_TO_CHUC : "thuộc tổ chức"
    TU_VAN_VIEN ||--o{ DANH_GIA_TU_VAN_VIEN : "được đánh giá"
    TU_VAN_VIEN ||--o{ LICH_SU_HO_TRO_TVV : "có lịch sử"
    TU_VAN_VIEN }o--o| TAI_KHOAN : "liên kết TK"
    TVV_TO_CHUC }o--|| DANH_MUC : "tổ chức hành nghề"
    DANH_GIA_TU_VAN_VIEN }o--|| TAI_KHOAN : "người đánh giá"
    DANH_GIA_TU_VAN_VIEN }o--o| VU_VIEC : "vụ việc liên quan"
    LICH_SU_HO_TRO_TVV }o--o| VU_VIEC : "vụ việc"
```

## TU_VAN_VIEN (owned)

**Mô tả:** Thông tin TVV/CG/NHT trong mạng lưới tư vấn. Entity trung tâm Nhóm IV.
**Tham chiếu FR:** FR-IV-01 đến FR-IV-12

| Attribute | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|-----------|-----------|----------|------------|---------|-------|
| ma_tvv | text | Y | UNIQUE | Auto-gen | Mã TVV |
| ho_ten | text | Y | | | Họ tên đầy đủ |
| loai_tvv | text | Y | CHECK IN ('TVV','CG','NHT') | | Loại: TVV / CG / NHT |
| cccd | text | N | | | Số CCCD |
| ngay_sinh | datetime | N | | | Ngày sinh |
| gioi_tinh | text | N | CHECK IN ('NAM','NU','KHAC') | | Giới tính |
| dien_thoai | text | N | | | SĐT |
| email | text | N | | | Email |
| dia_chi | text | N | | | Địa chỉ |
| to_chuc_chinh_id | identifier | N | FK → DANH_MUC(id) | | Tổ chức hành nghề chính |
| trang_thai | text | Y | CHECK IN ('MOI_DANG_KY','CHO_THAM_DINH','DANG_THAM_DINH','YEU_CAU_BO_SUNG','CHO_PHE_DUYET','TU_CHOI','DANG_HOAT_DONG','TAM_DUNG','VO_HIEU_HOA') | 'MOI_DANG_KY' | Trạng thái lifecycle (SM-TVV) |
| diem_danh_gia_tb | number | N | CHECK BETWEEN 0 AND 10 | | Điểm đánh giá trung bình |
| so_vu_viec_da_xu_ly | number | N | | 0 | Counter: số VV đã xử lý |
| ngay_cong_nhan | datetime | N | | | Ngày được công nhận vào mạng lưới |
| la_cong_khai | boolean | N | | 0 | Đã công khai trên Cổng PLQG? |
| tai_khoan_id | identifier | N | FK → TAI_KHOAN(id) | | Liên kết TK đăng nhập |
| don_vi_id | identifier | Y | FK → DON_VI(id) | | Đơn vị sở hữu theo đơn vị |

**Volume & Growth:** ~2,000 records/năm. Tăng trưởng 5-10%.

## HO_SO_TU_VAN_VIEN (owned)

**Mô tả:** Hồ sơ năng lực chi tiết của TVV (bằng cấp, chứng chỉ, kinh nghiệm). 1:1 với TU_VAN_VIEN.
**Tham chiếu FR:** FR-IV-04, FR-IV-06

| # | Tên | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|---|-----|-----------|----------|-----------|----------|-------|
| 1 | id | identifier | Y | PK, SEQ | — | Khóa chính |
| 2 | tu_van_vien_id | identifier | Y | FK → TU_VAN_VIEN(id), UNIQUE | — | TVV sở hữu hồ sơ |
| 3 | bang_cap_chi_tiet | text (long) | N | | — | Bằng cấp chi tiết (JSON array) |
| 4 | chung_chi_chi_tiet | text (long) | N | | — | Chứng chỉ chi tiết (JSON array) |
| 5 | kinh_nghiem_chi_tiet | text (long) | N | | — | Kinh nghiệm (JSON array) |
| 6 | trang_thai_tham_dinh | text | N | CHECK IN ('CHUA_THAM_DINH','DANG_THAM_DINH','DAT','KHONG_DAT') | 'CHUA_THAM_DINH' | Trạng thái thẩm định |
| 7 | ket_qua_tham_dinh | text | N | | — | Kết quả thẩm định 4 nhóm tiêu chí |
| 8 | don_vi_id | identifier | Y | FK → DON_VI(id) | — | Đơn vị sở hữu theo đơn vị |

**Volume:** ~2,000 records (1:1 với TVV) | **Growth:** 5-10%/năm

## TVV_TO_CHUC (owned)

**Mô tả:** Bảng N:N liên kết Tư vấn viên với Tổ chức hành nghề. Một TVV có thể thuộc nhiều tổ chức.
**Tham chiếu FR:** FR-IV-01

| # | Tên | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|---|-----|-----------|----------|-----------|----------|-------|
| 1 | id | identifier | Y | PK, SEQ | — | Khóa chính |
| 2 | tvv_id | identifier | Y | FK → TU_VAN_VIEN(id) | — | Tư vấn viên |
| 3 | to_chuc_id | identifier | Y | FK → DANH_MUC(id) | — | Tổ chức hành nghề |
| 4 | ngay_tham_gia | date | N | | — | Ngày tham gia tổ chức |
| 5 | trang_thai | text | Y | CHECK IN ('KICH_HOAT','VO_HIEU_HOA') | 'KICH_HOAT' | Trạng thái |

**Volume:** ~3,000 records/năm | **Growth:** 10%/năm

## DANH_GIA_TU_VAN_VIEN (owned)

**Mô tả:** Đánh giá (rating + nhận xét) về TVV từ CB/DN theo 4 nhóm tiêu chí.
**Tham chiếu FR:** FR-IV-09, FR-IV-CROSS-01

| # | Tên | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|---|-----|-----------|----------|-----------|----------|-------|
| 1 | id | identifier | Y | PK, SEQ | — | Khóa chính |
| 2 | tu_van_vien_id | identifier | Y | FK → TU_VAN_VIEN(id) | — | TVV được đánh giá |
| 3 | nguoi_danh_gia_id | identifier | Y | FK → TAI_KHOAN(id) | — | Người đánh giá |
| 4 | vu_viec_id | identifier | N | FK → VU_VIEC(id) | — | Vụ việc liên quan |
| 5 | diem | number | Y | CHECK BETWEEN 0 AND 10 | — | Điểm tổng |
| 6 | diem_phap_ly | number | N | CHECK BETWEEN 0 AND 10 | — | Điểm Pháp lý |
| 7 | diem_nang_luc | number | N | CHECK BETWEEN 0 AND 10 | — | Điểm Năng lực |
| 8 | diem_hieu_qua | number | N | CHECK BETWEEN 0 AND 10 | — | Điểm Hiệu quả |
| 9 | diem_mang_luoi | number | N | CHECK BETWEEN 0 AND 10 | — | Điểm Mạng lưới |
| 10 | nhan_xet | text | N | | — | Nhận xét |
| 11 | ngay_danh_gia | datetime | Y | DEFAULT NOW() | NOW() | Ngày đánh giá |
| 12 | don_vi_id | identifier | Y | FK → DON_VI(id) | — | Đơn vị sở hữu theo đơn vị |

**Volume:** ~5,000 records/năm | **Growth:** 15%/năm

## LICH_SU_HO_TRO_TVV (owned)

**Mô tả:** Lịch sử tham gia hỗ trợ của TVV (vụ việc, TV chuyên sâu, đào tạo).
**Tham chiếu FR:** FR-IV-10

| # | Tên | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|---|-----|-----------|----------|-----------|----------|-------|
| 1 | id | identifier | Y | PK, SEQ | — | Khóa chính |
| 2 | tu_van_vien_id | identifier | Y | FK → TU_VAN_VIEN(id) | — | TVV |
| 3 | vu_viec_id | identifier | N | FK → VU_VIEC(id) | — | Vụ việc đã tham gia |
| 4 | loai_hoat_dong | text | Y | CHECK IN ('VU_VIEC','TU_VAN_CS','DAO_TAO','KHAC') | — | Loại hoạt động |
| 5 | mo_ta | text | N | | — | Mô tả |
| 6 | ngay_bat_dau | datetime | N | | — | Ngày bắt đầu |
| 7 | ngay_ket_thuc | datetime | N | | — | Ngày kết thúc |
| 8 | diem_danh_gia | number | N | CHECK BETWEEN 0 AND 10 | — | Điểm đánh giá |
| 9 | don_vi_id | identifier | Y | FK → DON_VI(id) | — | Đơn vị sở hữu theo đơn vị |

**Volume:** ~10,000 records/năm | **Growth:** 15%/năm

## TAI_KHOAN (referenced)

**Mô tả:** Tài khoản đăng nhập hệ thống CMS. Entity trung tâm Nhóm VIII.

| Attribute | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|-----------|-----------|----------|------------|---------|-------|
| username | text | Y | UNIQUE | | Tên đăng nhập |
| email | text | Y | UNIQUE | | Email |
| ho_ten | text | Y | | | Họ tên đầy đủ |
| trang_thai | text | Y | CHECK IN ('CHO_KICH_HOAT','HOAT_DONG','TAM_KHOA','VO_HIEU_HOA') | 'CHO_KICH_HOAT' | Trạng thái TK |

## DON_VI (referenced)

**Mô tả:** Cơ quan/đơn vị tham gia hệ thống (cây phân cấp 3 tầng TW/BN/ĐP).

| Attribute | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|-----------|-----------|----------|------------|---------|-------|
| ma_don_vi | text | Y | UNIQUE | | Mã cơ quan |
| ten_don_vi | text | Y | | | Tên đầy đủ |
| cap | text | Y | CHECK IN ('TW','BN','DP') | | Cấp: TW / BN / ĐP |

## DANH_MUC (referenced)

**Mô tả:** Bảng danh mục dùng chung (key-value) cho lĩnh vực PL, tổ chức hành nghề...

| Attribute | Kiểu logic | Bắt buộc | Ràng buộc nghiệp vụ | Mặc định | Mô tả |
|-----------|-----------|----------|------------|---------|-------|
| loai_danh_muc | text | Y | | | Loại DM (LINH_VUC_PL, TO_CHUC_TV...) |
| ma | text | Y | UNIQUE per loai_danh_muc | | Mã danh mục |
| ten | text | Y | | | Tên hiển thị |

---
