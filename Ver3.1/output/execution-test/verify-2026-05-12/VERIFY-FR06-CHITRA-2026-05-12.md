# VERIFY FR-06 Chi trả — Dev fix round 2

> **Ngày verify**: 2026-05-12
> **Source**: [BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md](../BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md) §SECTION 2 FR-06 + [BUG-FR06-FUNC-004-DEV-REPORT-2026-05-11.md](../chi-tra/BUG-FR06-FUNC-004-DEV-REPORT-2026-05-11.md)
> **Tooling**: Chrome DevTools MCP
> **Account**: `cb_pd_tw_01 / Secret@123 / OTP 666666`
> **Test scope**: 1 BUG PARTIAL FIX — BUG-FR06-FUNC-004 spinbox over-cap valuemax fallback

---

## 📊 Verdict

| Bug ID | Severity | Verdict |
|--------|----------|---------|
| BUG-FR06-FUNC-004 | Medium | 🟡 **INCONCLUSIVE** — Env không có HSCT over-cap CHO_PHE_DUYET để trigger UI scenario. Cần seed trước khi verify. |

---

## 🚧 Lý do INCONCLUSIVE

**Bug context**: Spinbox "Số tiền duyệt" trên SCR-V.II-02 Section 6 (Form Phê duyệt) chỉ render khi HSCT ở state `CHO_PHE_DUYET`. Bug trigger khi `soTienDuocDuyet = 0` (DN vượt trần năm, BE compute auto = 0 + warning). Fix expected: FE fallback `valuemax = soTienDeNghi` thay vì `valuemax = 0` để CB PD duyệt đặc cách.

**Env data hiện tại** (verified qua `GET /api/v1/ho-so-chi-tras?pageSize=50`):

| Trạng thái | Số HSCT | Mã HSCT |
|------------|---------|---------|
| YEU_CAU_BO_SUNG | 1 | HSCT000066 |
| TU_CHOI | 1 | HSCT000067 |
| DA_THANH_TOAN | 3 | HSCT000068/69/70 |
| **CHO_PHE_DUYET** | **0** | — |
| DA_DUYET | 0 | — |

→ **Không có HSCT trong state CHO_PHE_DUYET** → không trigger được spinbox.

**HSCT200001 (Bình Minh AG, Siêu nhỏ, over-cap)** đề cập trong dev report: `GET /api/v1/ho-so-chi-tras/e3001000-0000-4000-8000-000000000001` → **404** (`ERR-VAL-VII-02-01: Hồ sơ chi trả không tồn tại`). HSCT đã bị xoá khỏi env sau seed reset.

**FE bundle inspection**: grep "soTienDuocDuyet" trong 30 chunk JS đầu → 0 match. Bundle minified/mangled, không trace được valuemax logic qua AST.

## 📋 Steps đã thực hiện

1. Login `cb_pd_tw_01 / Secret@123 / OTP 666666` ✓
2. Query `GET /api/v1/ho-so-chi-tras` → 5 HSCT, 0 trong CHO_PHE_DUYET
3. Query HSCT200001 (original bug subject) → 404
4. Navigate `/chi-tra/{HSCT000066 id}` (YEU_CAU_BO_SUNG) → trang detail không render Phê duyệt section (state guard) → không trigger spinbox
5. FE bundle grep "soTienDuocDuyet" → 0 hit (mangled)

## 🎬 Action items follow-up

| Priority | Item | Owner |
|----------|------|-------|
| P0 verify | Seed lại 1 HSCT over-cap CHO_PHE_DUYET (DN Siêu nhỏ trần 10M, đã dùng hết, đề nghị thêm) — re-verify spinbox UI | QA + DB seed team |
| Alt | Nếu seed phức tạp, dev demo qua screen record E2E: gửi HSCT → trigger CHO_PHE_DUYET over-cap → screenshot spinbox attrs | Dev FR-06 |

## 📦 Resume scope sau verify này

- **FR-06 Chi trả**: 1 BUG INCONCLUSIVE chờ env seed. Không block ship FR-06 ở phạm vi khác (5 bug FUNC-005/006/PERM-001/PERM-002/FUNC-004 prior đã verify trong session 2026-05-11 — xem [fr06_verify_dev_fix_2026-05-11.md](C:\Users\admin\.claude\projects\C--HoaAG-LuatDN5\memory\fr06_verify_dev_fix_2026-05-11.md): 5 FIXED + 1 PARTIAL FUNC-004 + 1 STILL VALID multi-role OBS + 1 INCONCLUSIVE FUNC-007).
- **Pattern**: Cùng FUNC-007 trước đó cũng INCONCLUSIVE vì env không có DANG_DANH_GIA state. Cần seed full SM cycle trước khi verify spinbox UI cho FR-06 state-specific.

---

*Generated 2026-05-12 — FR-06 Chi trả verify dev fix round 2 — Chrome DevTools MCP (cb_pd_tw_01) — INCONCLUSIVE env data gap*
