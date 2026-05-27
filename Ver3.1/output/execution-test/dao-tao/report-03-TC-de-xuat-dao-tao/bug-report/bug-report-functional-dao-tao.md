# Bug Report — Phase B3 (03-TC-de-xuat-dao-tao)

## OBS-DX-001 (Investigate) — `phanHoi` field trong /receive không persist

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Investigate |
| **Status** | OBSERVED |

**Mô tả**: POST `/api/v1/de-xuat-dao-taos/{id}/receive` với body `{ version, phanHoi: "..." }` → 200 OK + state DA_TIEP_NHAN nhưng response `phanHoi: null`. Có thể schema dùng tên khác (ghiChu? noiDungPhanHoi?).

**Recommendation**: Check OpenAPI schema cho receive body + verify field name đúng.

## SPEC-CLARIFY

| ID | Câu hỏi | Status |
|----|---------|--------|
| SPEC-CLARIFY-DT-DX-01 | TC file FR-III-13 viết DN/NHT submit qua Cổng PLQG. Backend cho phép CB NV tạo trực tiếp. Có phải intentional (multi-channel) hay BE thiếu role guard? | pending BA |

## TC bị loại — KHÔNG (chỉ defer do external)
