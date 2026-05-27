# Execution Report — 06-TC-permission-matrix (FR-14)

**Run date**: 2026-05-11  
**File TC**: `output/test-cases/hop-dong-tv/06-TC-permission-matrix.md` (16 TC)  
**Method**: Chrome DevTools MCP

## Test summary

| Status | Count | % |
|---|---|---|
| PASS | 1 | 6.3% |
| BLOCKED — env rate-limit khi switch role | 15 | 93.7% |
| **Total** | **16** | 100% |

## Detail per TC

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-PERM-001 | ✅ PASS (partial) | cb_nv_tw_01 login → thấy đầy đủ [Tạo hợp đồng] [Xuất Excel] [Làm mới] trên list + tạo HĐ thành công qua API (HDTV-20260511-0001..0005) | CRUD scope TW OK. Cần verify thêm field don_vi_id=BTP-TW trong response (đã verify `donViId=00000000-0000-4000-8000-000000000001`). |
| TC-PERM-002..015 | 🚫 BLOCKED | Switch role gặp rate-limit 429 trên `/api/v1/auth/login` sau vài lần switch | All 15 TC role test DEFERRED. |
| TC-PERM-020..026 | 🚫 BLOCKED | Cùng nguyên nhân + GV role chưa rõ có account hay không | DEFERRED. |

## Reference

- SRS:215 BR-AUTH-01 + BR-AUTH-08
- SRS line 374-378 entity column `don_vi_id` 
- Phụ lục B Permission Matrix (TC file ref dòng 17-26).

## Action items

1. Env team disable rate-limit cho test env / hoặc cung cấp endpoint bypass cho QA.
2. Re-run 15 TC khi env stable.

*Generated 2026-05-11*
