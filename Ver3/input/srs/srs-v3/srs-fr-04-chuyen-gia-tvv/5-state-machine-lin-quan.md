# 5. State Machine liên quan

> **Source of truth:** `srs-v3.md` Phụ lục C.

## SM-TVV: Tư vấn viên

**Entity:** TU_VAN_VIEN
**Tham chiếu FR:** FR-IV-01 đến FR-IV-12

```mermaid
stateDiagram-v2
    [*] --> MOI_DANG_KY : NHT đăng ký tham gia MLTV
    MOI_DANG_KY --> CHO_THAM_DINH : CB NV tiếp nhận hồ sơ
    CHO_THAM_DINH --> DANG_THAM_DINH : CB NV bắt đầu thẩm định
    DANG_THAM_DINH --> YEU_CAU_BO_SUNG : Hồ sơ chưa đầy đủ
    YEU_CAU_BO_SUNG --> DANG_THAM_DINH : NHT bổ sung xong
    DANG_THAM_DINH --> CHO_PHE_DUYET : Thẩm định đạt (4 nhóm tiêu chí)
    CHO_PHE_DUYET --> DANG_HOAT_DONG : CB PD phê duyệt (công nhận)
    CHO_PHE_DUYET --> TU_CHOI : CB PD từ chối
    TU_CHOI --> CHO_THAM_DINH : Nộp lại hồ sơ
    DANG_HOAT_DONG --> TAM_DUNG : CB NV tạm dừng
    TAM_DUNG --> DANG_HOAT_DONG : CB NV kích hoạt lại
    DANG_HOAT_DONG --> VO_HIEU_HOA : CB NV vô hiệu hóa
    TAM_DUNG --> VO_HIEU_HOA : CB NV vô hiệu hóa
    VO_HIEU_HOA --> DANG_HOAT_DONG : CB NV khôi phục
```

**Bảng trạng thái:**

| Trạng thái | Mã | Mô tả | Màu hiển thị |
|-----------|-----|-------|-------------|
| Mới đăng ký | MOI_DANG_KY | NHT vừa đăng ký tham gia MLTV | Xanh dương |
| Chờ thẩm định | CHO_THAM_DINH | CB NV tiếp nhận hồ sơ, chưa bắt đầu thẩm định | Xám |
| Đang thẩm định | DANG_THAM_DINH | CB NV đang thẩm định 4 nhóm tiêu chí | Vàng |
| Yêu cầu bổ sung | YEU_CAU_BO_SUNG | Hồ sơ thiếu, chờ NHT bổ sung | Cam |
| Chờ phê duyệt | CHO_PHE_DUYET | Thẩm định đạt, chờ CB PD phê duyệt | Cam đậm |
| Từ chối | TU_CHOI | CB PD từ chối công nhận | Đỏ |
| Đang hoạt động | DANG_HOAT_DONG | TVV đã được công nhận, đang hoạt động | Xanh lá |
| Tạm dừng | TAM_DUNG | CB NV tạm dừng hoạt động TVV | Vàng đậm |
| Vô hiệu hóa | VO_HIEU_HOA | TVV bị vô hiệu hóa | Đỏ đậm |

**Bảng chuyển trạng thái:**

| Từ | Đến | Trigger | Guard | Action | FR Ref | BR Ref |
|----|-----|---------|-------|--------|--------|--------|
| [*] | MOI_DANG_KY | NHT đăng ký MLTV | — | Tạo hồ sơ TVV | FR-IV-03 | — |
| MOI_DANG_KY | CHO_THAM_DINH | CB NV tiếp nhận | Hồ sơ đủ giấy tờ | — | FR-IV-06 | — |
| CHO_THAM_DINH | DANG_THAM_DINH | CB NV bắt đầu thẩm định | — | Ghi thời điểm bắt đầu | FR-IV-06 | — |
| DANG_THAM_DINH | YEU_CAU_BO_SUNG | Hồ sơ chưa đầy đủ | CB NV xác nhận thiếu | Thông báo NHT | FR-IV-06 | — |
| YEU_CAU_BO_SUNG | DANG_THAM_DINH | NHT bổ sung xong | Có tài liệu bổ sung | — | FR-IV-06 | — |
| DANG_THAM_DINH | CHO_PHE_DUYET | Thẩm định đạt | 4 nhóm tiêu chí đạt | Ghi kết quả thẩm định | FR-IV-06 | BR-LEGAL-04 |
| CHO_PHE_DUYET | DANG_HOAT_DONG | CB PD duyệt | Cùng cấp | Audit, ngay_cong_nhan | FR-IV-07 | BR-AUTH-05 |
| CHO_PHE_DUYET | TU_CHOI | CB PD từ chối | Có lý do | Thông báo CB NV + NHT | FR-IV-07 | BR-FLOW-04 |
| TU_CHOI | CHO_THAM_DINH | Nộp lại hồ sơ | NHT cập nhật hồ sơ | Reset thẩm định | FR-IV-06 | — |
| DANG_HOAT_DONG | TAM_DUNG | CB NV quyết định | Không theo điều kiện tự động | Audit log | FR-IV-12 | — |
| TAM_DUNG | DANG_HOAT_DONG | CB NV kích hoạt lại | — | Audit log | FR-IV-12 | — |
| DANG_HOAT_DONG | VO_HIEU_HOA | CB NV vô hiệu hóa | Không có VV đang xử lý | Gỡ khỏi Cổng, audit | FR-IV-12 | — |
| TAM_DUNG | VO_HIEU_HOA | CB NV vô hiệu hóa | Không có VV đang xử lý | Gỡ khỏi Cổng, audit | FR-IV-12 | — |
| VO_HIEU_HOA | DANG_HOAT_DONG | CB NV khôi phục | Quyết định từng trường hợp | Audit log | FR-IV-12 | — |

> **Guard bổ sung TAM_DUNG → VO_HIEU_HOA:** Kiểm tra KHÔNG có VU_VIEC và HOI_DAP đang xử lý.

---
