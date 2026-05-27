# BUG-CT-PERM-001 — qtht_01 không R toàn HT (vi phạm BR-AUTH-08 exception)

**Severity:** Critical
**Module:** FR-06 Chi trả (HO_SO_CHI_TRA)
**Run date:** 2026-05-10
**Reporter:** QA Automation
**Status:** OPEN

## Summary

`qtht_01` (role QTHT) GET `/api/v1/ho-so-chi-tras` chỉ trả về HSCT của BTP-TW (5/45), không thấy HSCT của các đơn vị BN/DP. Vi phạm BR-AUTH-08 exception (1) "QTHT — không scoped theo đơn vị".

## Spec reference (2-source verified)

### NotebookLM 4dd0675e (SRS v3.5):

> "Theo Ma trận phân quyền (Permission Matrix tại §3.4.2), quyền của QTHT đối với dòng thực thể HO_SO_CHI_TRA được ghi chính xác là **R (không có dấu *)**. Trong khi đó, các vai trò khác như Cán bộ Nghiệp vụ hay Cán bộ Phê duyệt đều bị gắn dấu sao giới hạn phạm vi (CRUD*, RU*). Việc không có dấu * đồng nghĩa với việc quyền Đọc của QTHT không bị giới hạn (scoped) theo đơn vị."
>
> Trích nguyên văn BR-AUTH-08: "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột don_vi_id. **Exception: (1) QTHT — không scoped theo đơn vị**"

### Local SRS:

- `srs-v3.5.md` line 5299 — BR-AUTH-08 exception
- `srs-v3.5.md` line 1284 — Permission Matrix dòng AUDIT_LOG
- `srs-fr-06-chi-tra-v3.1 md` line 175 — BR-AUTH-08 áp dụng cho HO_SO_CHI_TRA

## Reproduce

1. Login `qtht_01` / `Secret@123` (OTP=666666)
2. GET `/api/v1/ho-so-chi-tras?pageSize=100` (cookies từ session)
3. Verify response.data.length

**Expected:** ALL HSCT trong DB (≥45 records — env có 5 BTP-TW + 40 STP-AG, có thể có thêm BG/BNI/BN)

**Actual:** 5 records (chỉ HSCT000066-070 thuộc BTP-TW). Same as cb_nv_tw_01 scope.

## Evidence

```
qtht_01 (capDonVi=null, role=[QTHT]):
  GET /api/v1/ho-so-chi-tras?pageSize=100
  → 200 OK, total: 5
  → items: HSCT000066, HSCT000067, HSCT000068, HSCT000069, HSCT000070 (all donViId=BTP-TW)

cb_nv_dp_01 (capDonVi=DP-AG, role=[CB_NV_DP]):
  GET /api/v1/ho-so-chi-tras?pageSize=100
  → 200 OK, total: 40
  → items: HSCT000071-78, HSCT000001-04, HSCT000011-14, HSCT000021-44, HSCT200001-30
```

## Root cause hypothesis

Backend filter `WHERE don_vi_id IN (allowedUnits)` áp dụng cho ALL roles bao gồm QTHT. Logic phải có exception:
```sql
IF role = 'QTHT' THEN
  -- skip donViId filter
ELSE
  -- apply donViId scope
END IF
```

## Impact

- QTHT không audit được data toàn HT → block compliance + governance
- QTHT không troubleshoot được sự cố data ở các đơn vị khác → block ops support
- Permission Matrix mất ý nghĩa với role QTHT — rất quan trọng cho security control
- Có thể ảnh hưởng các entity tương tự (VU_VIEC, HO_SO_PHAP_LY_DN, BIEU_MAU, etc.) — cần verify cross-module

## Recommendation

1. Fix backend permission filter cho QTHT skip donViId scope cho ALL entities có don_vi_id
2. Add unit test: QTHT GET `*` → returns ALL records cross-units
3. Audit other modules (FR-05/07/09/10/...) — same bug có thể tồn tại
