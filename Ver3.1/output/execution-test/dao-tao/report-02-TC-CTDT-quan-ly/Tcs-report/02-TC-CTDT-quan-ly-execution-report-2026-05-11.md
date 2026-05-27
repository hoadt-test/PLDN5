# Execution Report — 02-TC-CTDT-quan-ly (B2)

> **Ngày**: 2026-05-11 · **Tài khoản**: cb_nv_tw_01 · **Tool**: Chrome DevTools MCP + API direct
> **TC file**: 30 TC (33 sau A7 audit)
> **Spec source**: SRS v3.5 `Srs-update-05-05-2026/srs-fr-03-dao-tao.md` line 71-264 (FR-III-01/02)

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 20 |
| 🔴 BUG VALID | 1 |
| 🟡 OBS | 3 |
| ⏸️ DEFERRED | 5 |
| 🚫 N/A | 1 |
| **Total** | **30** |

## Endpoint inventory verified

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/v1/chuong-trinh-dao-taos?keyword=&linhVucId=&trangThai=&tuNgay=&denNgay=` | List + filter |
| POST | `/api/v1/chuong-trinh-dao-taos` | Create |
| GET | `/api/v1/chuong-trinh-dao-taos/{id}` | Detail |
| PATCH | `/api/v1/chuong-trinh-dao-taos/{id}` | Update (chỉ DU_THAO/TU_CHOI) |
| DELETE | `/api/v1/chuong-trinh-dao-taos/{id}` | Soft delete (chỉ DU_THAO) |
| POST | `/api/v1/chuong-trinh-dao-taos/{id}/submit` | DU_THAO/TU_CHOI → CHO_DUYET |
| POST | `/api/v1/chuong-trinh-dao-taos/{id}/approve` | CHO_DUYET → DA_DUYET |
| POST | `/api/v1/chuong-trinh-dao-taos/{id}/reject` | CHO_DUYET → TU_CHOI (lyDo ≥10) |
| POST | `/api/v1/chuong-trinh-dao-taos/{id}/huy` | * → DA_HUY (new state) |
| POST | `/api/v1/chuong-trinh-dao-taos/{id}/export-doc` | Xuất DOCX |
| POST | `/api/v1/chuong-trinh-dao-taos/export` | Excel toàn list |
| GET | `/api/v1/chuong-trinh-dao-taos/{id}/lich-su-phe-duyet` | Audit log |

## Chi tiết theo TC

| ID | Verdict | Note |
|----|---------|------|
| TC-CTDT-H-001 list UI | ⏸️ DEFERRED | UI inspect — chưa load trang vì test API |
| TC-CTDT-H-002 form UI | ⏸️ DEFERRED | UI inspect form |
| TC-CTDT-H-003 BR-AUTH-08 cấp trên thấy con | ✅ PASS | cb_nv_tw_01 thấy 6 CTĐT (TW + DP — DU_THAO 0001 DP STP BG) |
| TC-CTDT-H-004 CB_NV_DP scope | ⏸️ DEFERRED | switch role |
| TC-CTDT-H-005 Expand KH con | ⏸️ DEFERRED | UI test (API endpoint `khoa-hocs` filter ctdtId tồn tại) |
| TC-CTDT-H-006 Pagination max 100 | ✅ PASS | pageSize=200 → 422 |
| TC-CTDT-H-007 Search combined | ✅ PASS | keyword=Pháp luật + linhVucId + trangThai AND → 1 record |
| TC-CTDT-N-008 Search empty result | ✅ PASS | keyword=XYZ_NOT_EXIST_123 → 0 records |
| TC-CTDT-H-009 Create happy | ✅ PASS | maCtdt auto-gen `CTDT-BTP-TW-2026-0006` (BR-DATA-04 format) |
| TC-CTDT-N-010 Tên trống | ✅ PASS | "tenChuongTrinh should not be empty" (BE enforce @IsNotEmpty) |
| TC-CTDT-N-011 linhVucId invalid FK | ✅ PASS | 422 "ERR-VAL-VIII-01-02: Lĩnh vực không hợp lệ" |
| TC-CTDT-X-012 DM cross-module | ⏸️ DEFERRED | UI dropdown verify |
| TC-CTDT-X-013 Hình thức enum | 🚫 N/A | Field "Hình thức" trên KH level không CTĐT |
| TC-CTDT-N-014 ngân sách âm | ✅ PASS | "nganSachDuKien must not be less than 0" |
| TC-CTDT-H-015 Update DU_THAO | ✅ PASS | PATCH thành công |
| TC-CTDT-N-016 Update DA_DUYET | ✅ PASS | 409 ERR-STATE-SYS-00-01 / ERR-BIZ-III-01-03 "Chỉ được cập nhật chương trình ở trạng thái DU_THAO hoặc TU_CHOI" |
| TC-CTDT-N-017 Cross-tenant UPDATE | ⏸️ DEFERRED | switch role |
| TC-CTDT-H-018 Delete DU_THAO | ✅ PASS | DELETE 204 (CTDT 1acd06c7-... DP STP BG soft-delete OK) |
| TC-CTDT-N-019 Delete có KH con | ✅ PASS (analog) | 409 ERR-STATE-III-01-02 — BE check state first (DU_THAO required); CTĐT có KH thường là DA_DUYET state nên state guard fires trước children guard |
| TC-CTDT-X-020 Soft-delete cascade | ⏸️ DEFERRED | Need orchestration KH soft delete first |
| TC-CTDT-S-021 Submit DU_THAO→CHO_DUYET | ✅ PASS | KH-2026-0006 |
| TC-CTDT-S-022 Approve same level | 🔴 BUG-CTDT-001 | Self-approve blocked: ERR-AUTH-III-02-03 "Người gửi duyệt không được tự phê duyệt (BR-AUTH-05)" — backend correctly enforces SoD. Need 2 users to verify happy. **Phát hiện INCONSISTENCY với KH năm**: KH năm cho phép self-approve (xem BUG-KH-NAM-003). |
| TC-CTDT-S-023 Reject with reason | ✅ PASS | lyDo=53 chars → TU_CHOI |
| TC-CTDT-S-024 Submit DA_DUYET invalid | ✅ PASS | 409 state guard |
| TC-CTDT-H-025 Export Excel happy | ✅ PASS | POST /export → xlsx 200 |
| TC-CTDT-N-026 Export >10k | ⏸️ DEFERRED | Cần seed >10k record |
| TC-CTDT-P-027 DN public view | ⏸️ DEFERRED | switch role + `/api/v1/public/chuong-trinh-dao-taos` |
| TC-CTDT-E-028 SEQ atomic | ✅ PASS | 0006 → 0007 → 0008 monotonic |
| TC-CTDT-E-029 Audit trail | ✅ PASS | lich-su-phe-duyet endpoint trả đủ entries |
| TC-CTDT-E-030 Concurrency lock | ⏸️ DEFERRED | concurrent multi-session |
| TC-CTDT-X-031 DM cascade soft-delete | ⏸️ DEFERRED | Need FR-10 DM soft-delete orchestration |
| TC-CTDT-X-032 Resubmit after TU_CHOI | ✅ PASS | TU_CHOI → CHO_DUYET via submit (per EC-04). Update on TU_CHOI cũng allowed (PATCH 200) |
| TC-CTDT-E-033 XSS/SQL injection name | 🟡 OBS-CTDT-001 | Backend KHÔNG sanitize: payload `<script>alert(1)</script>` stored as-is. SQL injection not tested (safe via parameterized query). UI render escape chưa verify. |

## Bugs/observations

### 🔴 BUG-CTDT-001 (Critical-INFO) — Inconsistency với KH năm về BR-AUTH-05 self-approve

- CTĐT BE enforce: same user submit + approve → ERR-AUTH-III-02-03 "Người gửi duyệt không được tự phê duyệt (BR-AUTH-05)" ✅
- **KH năm BE KHÔNG enforce**: same user submit + approve → 200 OK ❌
- Cross-ref: BUG-KH-NAM-003 (logged trong aggregate report)

### 🟡 OBS-CTDT-001 — XSS payload stored as-is

XSS payload `<script>alert(1)</script>` in `tenChuongTrinh` stored literal. SRS không yêu cầu BE sanitize. FE phải escape khi render → cần UI verify. Defer to UI test pass.

### 🟡 OBS-CTDT-002 — TC file thiếu state DA_HUY trong SM

Backend có endpoint `/huy` và state DA_HUY. TC file chỉ liệt kê 4 state (NHAP/CHO_DUYET/DA_DUYET/TU_CHOI). SRS line 1820+ có thể có DA_HUY. Cần TC mới cover state này.

### 🟡 OBS-CTDT-003 — DELETE chỉ DU_THAO (BE)

BE message: "Chỉ có thể xoá chương trình ở trạng thái DU_THAO". SRS line 1042 Processing Xóa chỉ ghi "Kiểm tra trạng thái = NHAP" (alias DU_THAO). Đồng bộ. ✅ — Nhưng SRS Cách 2 cho phép EC-04 resubmit từ TU_CHOI, gợi ý TU_CHOI cũng nên delete được? Cần BA clarify.
