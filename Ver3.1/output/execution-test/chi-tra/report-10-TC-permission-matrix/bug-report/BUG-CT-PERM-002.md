# BUG-CT-PERM-002 — CB_NV_DP phê duyệt HSCT thành công vi phạm BR-AUTH-05

**Severity:** Critical (Separation of Duties violation)
**Module:** FR-06 Chi trả (UC79 phê duyệt)
**Run date:** 2026-05-11
**Reporter:** QA Automation
**Status:** OPEN

## Summary

`cb_nv_dp_01` (vaiTro=["CB_NV_DP"], KHÔNG có permission `phe-duyet_ho_so_chi_tra`) gọi POST `/api/v1/ho-so-chi-tras/{id}/phe-duyet` thành công → state CHO_PHE_DUYET → DA_DUYET, ghi nguoiDuyetId=cb_nv_dp_01.id. Vi phạm BR-AUTH-05 "CB NV không được phê duyệt".

## Reproduce

1. Login `cb_nv_dp_01` / `Secret@123` (OTP=666666)
2. Verify role: GET /api/v1/auth/me → vaiTro=["CB_NV_DP"], permissions không có `phe-duyet_ho_so_chi_tra`
3. Find HSCT CHO_PHE_DUYET cùng đơn vị (ví dụ HSCT072 sau khi trinh PD)
4. POST `/api/v1/ho-so-chi-tras/{HSCT072.id}/phe-duyet` body={soTienDuyet:3000000, version:5, ghiChuPheDuyet:'test'}

**Expected:** 403 Forbidden (vi phạm BR-AUTH-05)

**Actual:** 200 OK, state DA_DUYET, nguoiDuyetId set to cb_nv_dp_01.id

## Spec reference (2-source verified)

### NotebookLM 4dd0675e (SRS v3.5):

> "Chỉ Cán bộ Phê duyệt (CB_PD_TW/BN/DP) cùng cấp với đơn vị tạo hồ sơ mới được phép phê duyệt cuối (chuyển trạng thái CHO_PHE_DUYET → DA_DUYET). Cán bộ Nghiệp vụ (CB_NV) hoàn toàn không có quyền thực hiện thao tác này."
>
> Theo BR-AUTH-05: "CB NV cấp nào tạo → CB PD cùng cấp duyệt. KHÔNG xuyên cấp phê duyệt."

### Local SRS:

- `srs-fr-06-chi-tra-v3.1` BR-AUTH-05 + FR-V.II-12 Bước 1 "Kiểm tra quyền CB PD cùng cấp (user.don_vi_id = hs.don_vi_id)"
- Permission Matrix: HO_SO_CHI_TRA — CB_NV (CRUD*), CB_PD (RU*) trong đó action APPROVE chỉ thuộc CB_PD

## Evidence

```
GET /api/v1/auth/me (cb_nv_dp_01 logged in):
  vaiTro: ["CB_NV_DP"]
  has phe-duyet_ho_so_chi_tra permission: false
  has approve_ho_so_chi_tra permission: true (different perm code)

POST /api/v1/ho-so-chi-tras/f0000000-0000-4000-8005-000000000072/phe-duyet
  body: { soTienDuyet: 3000000, version: 5, ghiChuPheDuyet: '...' }
  → 200 OK
  → response.data.trangThai: "DA_DUYET"
  → response.data.nguoiDuyetId: "ce60da61-688a-461a-9c58-2eb8651af275" (cb_nv_dp_01)
```

## Root cause hypothesis

Backend endpoint `/phe-duyet` đang authorize qua permission `approve_ho_so_chi_tra` (CB_NV_DP có) thay vì `phe-duyet_ho_so_chi_tra` (chỉ CB_PD có). Không có role-level check tại handler.

## Impact

- **Critical SoD violation**: bất kỳ CB_NV nào cũng có thể tự duyệt HSCT mình trình → vô hiệu hóa kiểm soát 4-eyes
- **Audit/Compliance failure**: theo NĐ55 yêu cầu CB PD độc lập với CB NV — backend không enforce
- **Possibly affects all approve endpoints** trong các module khác (UC pattern tương tự ở Vụ việc, Đánh giá, Báo cáo, etc.) — cần audit cross-module

## Recommendation

1. Fix endpoint `/phe-duyet` enforce permission `phe-duyet_ho_so_chi_tra` (không phải `approve_ho_so_chi_tra`)
2. Thống nhất permission naming convention (HO_SO_CHI_TRA_APPROVE per Action-level §3.4.2 SRS)
3. Add role check `user.role IN (CB_PD_TW, CB_PD_BN, CB_PD_DP)` tại handler
4. Audit cross-module approve endpoints (FR-05/08/11/15) cùng pattern bug

## Related

- **BUG-CT-PERM-001** (cùng pattern): qtht_01 không R toàn HT — cùng chỉ ra weak permission filter ở backend
- **OBS-PD-002**: cb_nv_tw_01 multi-role config (CB_PD_TW + CB_NV_TW) — masquerade SoD ở config layer
