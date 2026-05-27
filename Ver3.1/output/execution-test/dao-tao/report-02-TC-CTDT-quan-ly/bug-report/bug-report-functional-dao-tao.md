# Bug Report — Phase B2 (02-TC-CTDT-quan-ly)

> **2-source verify**: SRS srs-v3.5.md + srs-fr-03-dao-tao.md + NotebookLM `4dd0675e` (consulted khi BR-AUTH-05 SoD interpretation)

## OBS-CTDT-001 (Info) — XSS payload stored as-is

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Info — defer to FE render verify |
| **Module** | FR-III-01 (UC20) Create CTDT |
| **Status** | OBSERVED |
| **TC liên quan** | TC-CTDT-E-033 |

**Mô tả**: POST tenChuongTrinh=`<script>alert(1)</script>` → 200 OK, stored literal. SRS không yêu cầu BE sanitize HTML. FE phải escape khi render → cần verify UI render literal (không exec JS).

**Suggested**: Manual FE verify — open detail CTDT → expect `<script>alert(1)</script>` hiển thị literal text.

---

## OBS-CTDT-002 (Info) — TC file thiếu state DA_HUY trong SM

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Info — TC file gap |
| **Status** | OBSERVED |

**Mô tả**: Backend có endpoint `POST /api/v1/chuong-trinh-dao-taos/{id}/huy` đặt state → `DA_HUY` (test verified). TC file 02 chỉ liệt kê 4 state (DU_THAO/CHO_DUYET/DA_DUYET/TU_CHOI). SM SRS line 1884+ + huy logic chưa cover trong TC file.

**Suggested**: Bổ sung TC cho `/huy` happy/negative + state DA_HUY trong SM diagram.

---

## OBS-CTDT-003 (Info) — DELETE policy chỉ DU_THAO conflicts với EC-04 resubmit logic

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Info — SPEC-CLARIFY |
| **Status** | SPEC-CLARIFY |

**Mô tả**: Backend cho phép update/resubmit từ TU_CHOI nhưng DELETE TU_CHOI → 409. SRS line 1042 chỉ ghi DELETE rule = "DU_THAO". Đồng bộ. NHƯNG SRS EC-04 cho phép TU_CHOI resubmit → có nghĩa CB NV bắt buộc resubmit (không có exit path bằng delete) hay cleanup qua `/huy`?

**Recommendation**: BA confirm flow — DELETE TU_CHOI vs HUY TU_CHOI.

---

## TC bị loại khỏi báo cáo (LOẠI vì lệch spec v3.5)

| TC | Lý do loại |
|----|-----------|
| TC-CTDT-X-013 Hình thức enum | TC viết "Hình thức ở CTĐT-level". Mô hình A: Hình thức là field của KHOA_HOC con (SRS Inputs Khóa học row 4), không phải CTĐT. TC outdated.|

## SPEC-CLARIFY mới

| ID | Câu hỏi | Status |
|----|---------|--------|
| SPEC-CLARIFY-DT-CTDT-01 | TC-CTDT-N-019 ERR-CTDT-03 "Không thể xóa chương trình đã có khóa học" — BE check state-first (chỉ DU_THAO allow delete). Khi CTĐT DU_THAO + có KH children, ERR-CTDT-03 mới fires hay state guard chặn trước? | pending BA |
| SPEC-CLARIFY-DT-CTDT-02 | DA_HUY state là 1 final state mới (not in TC scope). SM mới 8 states không phải 4? | pending BA |
| SPEC-CLARIFY-DT-CTDT-03 | XSS payload tên CTĐT — BE sanitize hay FE escape only? SRS không quote. | pending BA |
| SPEC-CLARIFY-DT-CTDT-04 | Backend ERR codes: TC file ref ERR-CTDT-01/02/03/04 nguyên văn. BE thực tế dùng prefix ERR-VAL-SYS-/ERR-STATE-/ERR-BIZ-/ERR-AUTH-/ERR-PERM- với numbering riêng. Có thống nhất 1 code system không? | pending BA |
