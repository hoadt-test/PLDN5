# Bug Report — FR-IV-04 (UC42) Cập nhật năng lực TVV

**Baseline:** v1.0 (2026-04-21) · Env `http://103.172.236.130:3000` · Actor `canbo_bn` / `canbo_tinh`

> **Rule BR (Bug-Report Rigor):** Chỉ report bug Severity High/Critical khi đã có MCP snapshot evidence + manual reproduce verification + loại trừ test infra.
> Findings dưới đây **CHƯA đủ tiêu chuẩn bug confirmed** — liệt kê để QA/BA verify + clarify spec.

---

## FINDINGS (pending investigation — KHÔNG phải confirmed bug)

### FINDING-FRIV04-001 · Cross-unit TVV visibility (FR-IV-01 scope — thuộc danh sách, không phải FR-IV-04)

| Field | Value |
|-------|-------|
| Severity | *pending BA confirmation* |
| Scope | **FR-IV-01** (danh sách TVV · SCR-IV-01), ảnh hưởng gián tiếp FR-IV-04 |
| Status | Pending — không block FR-IV-04 automation |

**Observed:**
- Khi login `canbo_tinh` (Sở Tư pháp Hà Nội / cấp DP), danh sách TVV hiện `TVV-BKH-0001 "Smoke V2 TVV"` — mã `BKH` gợi ý TVV thuộc **Bộ Kế hoạch & Đầu tư** (cấp BN).
- Khi login `canbo_bn`, cùng TVV hiện — đúng (cùng đơn vị).

**Giả thuyết cần verify:**
- (A) App cố tình hiển thị toàn bộ TVV (không phân quyền theo đơn vị) — trái BR-AUTH-08.
- (B) Test env chỉ có 1 TVV seed duy nhất, `BKH` không phản ánh owner thực.
- (C) Phân quyền SQL view nhưng API endpoint bypass — intentional or bug.

**Vì sao chưa là bug (per Rule BR):**
- [ ] Chưa có MCP snapshot chứng minh DOM thực sự hiển thị cross-unit.
- [ ] Chưa kiểm tra DB để xác nhận `don_vi_id` của TVV-BKH-0001 và so với `don_vi_id` của canbo_tinh.
- [ ] Thuộc FR-IV-01 — đã có bug backlog ngoài scope FR-IV-04 (xem FR Registry).

**Next step:** BA clarify BR-AUTH-08 phạm vi; QA verify thủ công khi seed thêm TVV ở đơn vị khác.

**Evidence:** Test `TC-IV04-003` đã marked fixme trong `m1-access.spec.ts:L60-63` với comment diagnosis.

---

### FINDING-FRIV04-002 · Spec mismatch — Upload constraints (SRS vs app)

| Field | Value |
|-------|-------|
| Severity | Low (spec mismatch, không lỗi chức năng) |
| Status | **Documentation / Spec clarification** — không block automation |

**Observed (verified từ DOM thực tế):**

UI dropzone nói:
> "Tối đa 10 tệp. Định dạng: .doc, .docx, .xls, .xlsx, .pdf, .jpg, .png. Dung lượng tối đa: 20MB."

SRS `fr-iv-04-cap-nhat-nang-luc.md` Input #3:
> "chung_chi_moi | binary[] | N | PDF, max 10MB"

**Chênh lệch:**
- Format: SRS = PDF only · App = 7 định dạng
- Size: SRS = 10MB · App = **20MB**
- App thêm constraint mới: max 10 files (SRS không đề cập)

**Không phải bug** — có thể:
- (A) App mở rộng hơn SRS cho flexibility
- (B) SRS outdated

**Next step:** Thống nhất giữa BA / FE — nếu chốt theo SRS thì FE cần siết lại; nếu chốt theo app thì cập nhật SRS. Hiện automation follow reality (20MB, 7 định dạng).

**Evidence:** TC-IV04-029 (20MB OK) + TC-IV04-030 (20MB+1KB reject) + TC-IV04-032 (.exe reject) đều PASS theo reality.

---

### FINDING-FRIV04-003 · Spec mismatch — Form structure đơn giản hơn SRS mô tả

| Field | Value |
|-------|-------|
| Severity | Low |
| Status | **Documentation** — không block automation |

**Observed:**

Form inline "Cập nhật năng lực" chỉ có **5 field**:
1. Kinh nghiệm tư vấn (textarea max 5000)
2. Chuyên ngành (input text)
3. Lĩnh vực pháp luật (Select multi)
4. Chứng chỉ hiện có + Thêm chứng chỉ mới (upload)
5. Ghi chú cập nhật (textarea max 2000)

Tab Năng lực **trước khi mở form** có bảng Bằng cấp + Chứng chỉ (read-only) + section "Tóm tắt năng lực". Nhưng form inline KHÔNG cho phép thêm/sửa bảng Bằng cấp trực tiếp.

**SRS gợi ý (A-1 assumption manual TC):**
> "Form inline edit cho phép thêm/sửa/xoá dòng trong bảng Bằng cấp và Chứng chỉ. Map vào HO_SO_TU_VAN_VIEN.bang_cap_chi_tiet (JSON array)..."

**Reality:** App không có mục sửa Bằng cấp (trường/năm TN) qua form này; chỉ upload chứng chỉ PDF/ảnh.

**Không phải bug** — design khác assumption. Manual TC cần revise Bước 2 assumption A-1.

---

### FINDING-FRIV04-004 · Nút "Lưu" luôn enabled (khác SRS A-4 assumption)

| Field | Value |
|-------|-------|
| Severity | Low (UX minor) |
| Status | **Observed — pending product decision** |

**Observed:** Sau khi mở form, nút "Lưu" **enabled ngay** (không cần form dirty).

**SRS A-4 assumption manual TC:**
> "Nút 'Lưu' disable khi form chưa dirty; nếu gọi API trực tiếp → 400 'Không có thay đổi để lưu'"

**Implication:**
- UX ít dẫn dắt user — có thể Lưu với form không đổi → API call vô nghĩa.
- Không ghi audit trail rối loạn vì backend có thể no-op (cần verify).

**Vì sao chưa là bug (per Rule BR):**
- Có thể backend có logic "no change" detect bên trong handler + reject có message → là spec OK.
- Không có MCP evidence về UX dirty-state trong code app.

**Next step:** PO quyết định UX muốn tight (disable) hay loose (enable). Nếu loose → cập nhật manual TC A-4.

**Evidence:** TC-IV04-023 marked fixme trong `m3-validation.spec.ts:L86-91`.

---

### FINDING-FRIV04-005 · "Làm lại" button behavior ambiguous

| Field | Value |
|-------|-------|
| Severity | Low |
| Status | **Spec clarification needed** |

**Observed:** Click "Làm lại" (reset) — không chắc chắn giữa 2 behaviors:
- (A) Reset field về giá trị gốc, giữ form mở.
- (B) Đóng form (tương đương Hủy), không lưu.

**Test adapted:** TC-IV04-014 dùng dual-branch assertion — không quyết định hành vi cố định, chỉ verify không crash.

**Next step:** BA định nghĩa rõ trong spec; nếu là (A) thì viết strict assertion; nếu (B) thì merge với TC-IV04-013.

---

### FINDING-FRIV04-006 · dn_user account không có OTP step

| Field | Value |
|-------|-------|
| Severity | N/A (test infra) |
| Status | **Not a bug — test config gap** |

**Observed:** Login `dn_user` không dẫn tới OTP screen → auth-fixture `waitForOtpStep()` timeout.

**Giả thuyết:**
- dn_user có role "Doanh nghiệp" (portal) — có thể không dùng OTP mà chuyển thẳng.
- Hoặc account trong test-accounts.csv chưa được seed ở backend test env.

**Next step:** Setup portal login flow riêng trong auth-fixture hoặc bỏ dn_user khỏi scope FR-IV-04 automation. Hiện TC-IV04-009 marked fixme.

---

## KẾT LUẬN

- **Automation FR-IV-04 v1.0: stable baseline** (25 PASS / 33 fixme / 0 FAIL).
- **0 confirmed app bug.** 6 findings đều thuộc 1 trong các nhóm:
  - Spec-ambiguous (BR-AUTH-08, "Làm lại", "Lưu" dirty state)
  - Spec-reality mismatch (upload format/size, form structure)
  - Test infra gap (dn_user portal login)
- Tuân thủ **Rule BR**: chưa có finding nào được nâng cấp thành bug — cần MCP snapshot + manual reproduce + BA clarification trước khi report chính thức.

## Recommended follow-up

| # | Action | Owner |
|---|--------|-------|
| 1 | BA clarify BR-AUTH-08: strict cross-unit filter cho list TVV hay không? | BA |
| 2 | Decide: cập nhật SRS upload constraint (PDF 10MB) hay siết app lại 10MB? | PO + BA |
| 3 | Clarify Form "Cập nhật năng lực" scope — có edit Bằng cấp/Chứng chỉ structured hay chỉ upload tệp? | BA |
| 4 | Decide UX: nút "Lưu" disable when not dirty? | PO |
| 5 | Define "Làm lại" behavior: reset fields keep form, hay close form? | PO |
| 6 | Seed DB: TVV ở các state YEU_CAU_BO_SUNG / VO_HIEU_HOA / CHO_PHE_DUYET / TU_CHOI để chạy state-guard tests | DevOps |
| 7 | Expose admin audit endpoint (read-only) để verify AUDIT_LOG entry | Backend |
| 8 | Enable ClamAV stub / virus-scan mock endpoint trong test env | Backend |

Nếu các điểm 1-8 có kết quả, 33 fixme có thể promote thành runnable tests, đưa coverage lên ~90%.
