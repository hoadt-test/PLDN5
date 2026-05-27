# Execution Report — 03-TC-de-xuat-dao-tao (B3)

> **Ngày**: 2026-05-11 · **Tài khoản**: cb_nv_tw_01 · **Tool**: API direct
> **TC file**: 14 TC
> **Spec source**: SRS v3.5 FR-III-13 (UC32)

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 5 |
| ⏸️ DEFERRED (DN/NHT external) | 8 |
| 🚫 BLOCKED (chỉ 1 record DA_TIEP_NHAN residue) | 1 |
| **Total** | **14** |

## Endpoints verified

| Method | Path | Status |
|--------|------|--------|
| GET | `/api/v1/de-xuat-dao-taos` | 200 |
| POST | `/api/v1/de-xuat-dao-taos` (linhVucId+noiDung required) | 201 → state MOI_GUI |
| GET | `/api/v1/de-xuat-dao-taos/{id}` | 200 |
| POST | `/api/v1/de-xuat-dao-taos/{id}/receive` | 200 → state DA_TIEP_NHAN |
| DELETE | `/api/v1/de-xuat-dao-taos/{id}` | 204 / 409 ERR-DX-03 (DA_TIEP_NHAN locked) |

## Chi tiết theo TC

| Bucket | Verdict | Note |
|--------|---------|------|
| Happy CREATE | ✅ PASS | cb_nv_tw_01 tạo đề xuất (BE cho phép CB internal, không chỉ DN/NHT) |
| Negative empty noiDung | ✅ PASS | 422 "Nội dung đề xuất là bắt buộc" |
| Negative missing noiDung | ✅ PASS | 422 BR-FLOW-04-like enforce |
| State transition MOI_GUI → DA_TIEP_NHAN | ✅ PASS | /receive endpoint |
| Delete DA_TIEP_NHAN | ✅ PASS | 409 ERR-DX-03 "Đề xuất đã tiếp nhận không thể xóa" |
| DN/NHT submit qua Cổng PLQG | ⏸️ DEFERRED | External — không test được trong env |
| CB scope BR-AUTH-08 | ⏸️ DEFERRED | switch role |
| Filter list | 🚫 BLOCKED | Chỉ còn 1 record DA_TIEP_NHAN residue + 0 MOI_GUI |
| State invalid transition | ⏸️ DEFERRED | Cần seed MOI_GUI + DA_TIEP_NHAN cùng lúc |

## Bug findings B3
- KHÔNG có BUG VALID logged.
- TC file F-FR-III-13 chủ yếu test scenarios cần DN/NHT external login → DEFERRED.

## Endpoint param không match TC file
- Receive endpoint accept `phanHoi` field nhưng response trả `phanHoi: null` (test verified). Có thể schema dùng tên khác. **OBS-DX-001 Investigate**.
