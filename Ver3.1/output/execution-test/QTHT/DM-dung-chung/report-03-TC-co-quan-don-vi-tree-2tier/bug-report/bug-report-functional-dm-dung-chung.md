# Bug Report — B3 CO_QUAN_DON_VI

**Ngày:** 2026-05-09
**Module:** QTHT / DM dùng chung / FR-VIII-05 / UC103

## BUG-DM-009 — UC103 CO_QUAN_DON_VI implementation gap [VALID, Critical]

**TC:** TC-DV-001..038 (33 BLOCKED + 4 FAIL)
**Severity:** Critical (chặn toàn bộ quản lý cây tổ chức 2-tầng — backbone phân quyền BR-AUTH-02)

**Reproduce:**
1. Login qtht_01
2. Navigate `/quan-tri/danh-muc/CO_QUAN_DON_VI`
3. Quan sát UI + thử CRUD

**Actual:**
- Empty list "Không có dữ liệu" (tab Cơ quan đơn vị chưa có record nào trong env)
- Click [+ Thêm mới] → modal generic 6 fields (Mã/Tên/Mô tả/Thứ tự/Danh mục cha/Trạng thái) — KHÔNG có cap enum / loai_don_vi enum / tree UI
- POST `/api/v1/danh-muc` với loai='CO_QUAN_DON_VI' → **HTTP 422** (BE reject)
- GET `/api/v1/danh-muc?loaiDanhMuc=CO_QUAN_DON_VI` → **HTTP 422**
- GET `/api/v1/danh-muc/tree?loaiDanhMuc=CO_QUAN_DON_VI` → 304 (cache empty)
- Xuất Excel button **disabled** (riêng DM này, khác 12 DM còn lại enabled)

**Expected:** Per SRS srs-fr-10:326-355 (FR-VIII-05 UC103) + BR-AUTH-02 (Phụ lục B):
- Tree UI 2-tầng: TW (cấp 1) → {BN, ĐP} (cấp 2 song song)
- Modal fields: `cap` enum (TW/BN/ĐP), `loai_don_vi` enum (CUC/SO/BO_NGANH), `don_vi_cha_id` FK self-ref
- Endpoint `/api/v1/don-vi` (entity DON_VI riêng §3.4.3)
- Seed ~100 record: Cục BLDS&KT TW + 63 Sở Tư pháp ĐP + ~20 Bộ/Ngành BN

**Spec verify (2-source):**
- SRS local line 326-355, BR-AUTH-02 line 2161 ("Cấu trúc 2 tầng: TW (cấp 1) → {BN, ĐP} (cấp 2)...")
- Entity §3.4 DON_VI table riêng (KHÔNG phải DANH_MUC).
- NotebookLM 4dd0675e xác nhận BR-AUTH-02 cây 2-tầng + DON_VI là entity độc lập

**Tác động:**
- Toàn bộ phân quyền don_vi-based (BR-AUTH-08 multi-tenant) phụ thuộc data này
- FR-VIII-25 (Vai trò) phụ thuộc don_vi_id
- FR-V (Vụ việc), FR-IV (CG/TVV) phụ thuộc don_vi để route phân công
- Không thể test 33 TC trong file 03

**Đề xuất fix:**
1. Xây UC103 modal đặc thù với tree picker + cap enum + loai_don_vi
2. Wire BE endpoint `/api/v1/don-vi` (CRUD on DON_VI entity)
3. Seed dữ liệu Cục BLDS&KT TW + 63 ĐP + 20 BN
4. Implement BR-AUTH-02 hierarchy validation (don_vi_cha_id chỉ trỏ TW khi cấp ĐP/BN)

**Status:** VALID Critical.
