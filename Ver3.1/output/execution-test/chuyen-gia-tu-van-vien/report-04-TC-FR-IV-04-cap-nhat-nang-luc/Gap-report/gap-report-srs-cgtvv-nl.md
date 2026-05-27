# Gap Report — CG-TVV NHT Năng lực (FR-IV-04)

**Date:** 2026-05-09

---

## SPEC-CLARIFY

| ID | Trigger | Vấn đề | NotebookLM | SRS local | Đề xuất |
|---|---|---|---|---|---|
| SPEC-CLARIFY-CGTVV-507 | TC-NL-001 | Endpoint `/nang-luc` chỉ NHT, hay cả CB NV? | NHT (FR-IV-04 explicit) | SCR-IV-02 row "Quyền truy cập" liệt kê cả NHT + CB NV được sửa hồ sơ TVV/CG cùng đơn vị | BA chốt: CB NV có được dùng tab Năng lực update `/nang-luc` không? Nếu không → spec SCR-IV-02 cần ghi rõ "tab Năng lực CHỈ NHT" |
| SPEC-CLARIFY-CGTVV-508 | TC-NL-UI-01 | Form Năng lực thiếu nhiều fields theo spec | Inputs §2 FR-IV-04 ghi rõ trinh_do, so_nam_kinh_nghiem, bang_cap_chi_tiet, chung_chi_chi_tiet, so_the_hanh_nghe, file_the_hanh_nghe | Tab Năng lực Spec yêu cầu đầy đủ 10+ field | BA confirm: thực hiện implement đầy đủ fields hay tách giữa form chính (CRUD) và tab Năng lực (chỉ kinh nghiệm/chuyên ngành) |
| SPEC-CLARIFY-CGTVV-509 | TC-NL-002 | ERR message inconsistent giữa role check và tenant check | Spec ERR-NL-01: "Bạn không có quyền cập nhật hồ sơ tư vấn viên này (khác đơn vị)" | UI: 403 "Forbidden" generic | BA chốt: backend phải override với NGUYÊN VĂN spec |
| SPEC-CLARIFY-CGTVV-510 | NHT CREATE TVV | NHT POST /tu-van-viens → 403 Forbidden | FR-IV-03 NHT submit hồ sơ ứng viên là core function | Endpoint không cho phép NHT | BA confirm: có endpoint riêng cho FR-IV-03 không? Nếu không, fix permission |

---

## Records test data limitation (B-Seed gap)

- **NHT TW account chưa có**: cần tạo nht_tw_01 nếu muốn test FR-IV-04 happy path với TVV thuộc TW
- **0 TVV thuộc DP**: nht_01..03 (DP) không có TVV cùng đơn vị để test → cần seed ≥3 TVV thuộc Sở TP AG/BG/BNI
- **0 TVV VO_HIEU_HOA**: TC-NL-006 không seed được — chờ FR-IV-12 update trạng thái execution
- **TVV/CG account chuyên trang chưa khám phá**: TC-NL-UI-02 read-only check không thực hiện được

---

**Tổng:** 4 SPEC-CLARIFY + 4 seed gap items
