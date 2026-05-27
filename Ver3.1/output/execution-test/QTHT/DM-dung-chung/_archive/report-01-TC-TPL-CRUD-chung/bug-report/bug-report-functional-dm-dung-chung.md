# Bug Report — W1.3 QTHT DM dùng chung (10 TC files consolidated)

> **2-source verify update 2026-05-07 sau session:** BUG-DM-001 đã WITHDRAW (INVALID).

## Tóm tắt

**0 bug VALID** (1 bug ban đầu đã withdraw sau verify).

---

## ~~BUG-DM-001~~ — INVALID (WITHDRAW 2026-05-07)

**Original mô tả:** Sidebar `/quan-tri/danh-muc/*` chỉ có 13 DM tabs, "thiếu" Tổ chức tư vấn (TO_CHUC_TU_VAN).

**WITHDRAW reason:** NotebookLM 4dd0675e (session eb128870) verify confirmed:
- **FR-VIII-06 (Tổ chức tư vấn) đã chuyển sang Nhóm IV** (FR-IV-NEW-01) per CR-02
- Quote SRS v3.1: "[ĐÃ CHUYỂN] Quản lý Tổ chức tư vấn đã chuyển sang Nhóm IV — xem FR-IV-NEW-01. [CR-02]"
- Quote SCR-VIII-01 line 2: "Tab dọc bên trái (**13 tab**)" — chính xác 13 tab, không gồm Tổ chức tư vấn
- Quote ux-spec §3.2: "M-02 Tổ chức tư vấn" mục riêng trong sidebar Nhóm IV

**App đúng spec mới.** TC file `05-TC-to-chuc-tu-van.md` (15 TC) cần migrate sang FR-IV-NEW-01 testing — **không phải bug app.**

**Action item:** Phase C re-sync TC file 05 — mark N/A in W1.3, transfer 15 TC sang Wave 2/3 module CG-TVV/Nhóm IV.

---

(Không có bug VALID nào trong W1.3 — TPL-DM-CRUD pattern app match spec consistent.)
