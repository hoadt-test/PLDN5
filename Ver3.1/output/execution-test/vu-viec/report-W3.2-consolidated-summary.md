# W3.2 Vụ việc TGPL — Consolidated Phase B Summary

> **Run date:** 2026-05-10 · **Tester:** cb_nv_tw_01 · **Tool:** Playwright MCP
> **Scope:** 14 file × ~21 TC = 294 TC
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec-v3.1.md` (NotebookLM MCP "Failed to reconnect")

## Tóm tắt scope chạy

| File | TC | Run | PASS | FAIL | BLOCKED | DEFERRED |
|------|----|----:|----:|----:|-------:|--------:|
| B1 quan-ly-vu-viec-DS | 25 | 4 | 1 | 2 | 1 | 21 |
| B2 tao-vu-viec-DN | 27 | 0 | 0 | 0 | 27 | 0 |
| B3 nhap-thu-cong-vv | 25 | 2 | 1 | 1 | 1 | 22 |
| B4 tiep-nhan-cms-ht-khac | 14 | 0 | 0 | 0 | 14 | 0 |
| B5 kiem-tra-hs | 19 | 2 | 1 | 1 | 17 | 0 |
| B6 quan-ly-hs-vv | 21 | 1 | 1 | 0 | 0 | 20 |
| B7 phan-cong-xac-nhan | 25 | 1 | 1 | 0 | 0 | 24 |
| B8 trinh-phe-duyet-pd | 21 | 0 | 0 | 0 | 21 | 0 |
| B9 cap-nhat-ket-qua | 21 | 0 | 0 | 0 | 21 | 0 |
| B10 danh-gia-vv | 19 | 0 | 0 | 0 | 19 | 0 |
| B11 cong-khai-vv | 27 | 0 | 0 | 0 | 27 | 0 |
| B12 DN-bo-sung-thong-bao | 29 | 0 | 0 | 0 | 29 | 0 |
| B13 cau-hinh-quy-trinh | 11 | 0 | 0 | 0 | 11 | 0 |
| B14 permission-matrix | 18 | 0 | 0 | 0 | 18 | 0 |
| **TỔNG** | **294** | **10** | **5** | **4** | **216** | **63** |

## Audit data seed feasibility (sau request 2026-05-10)

| Bucket | TC | Có thể seed? | Cách | Status |
|--------|---:|--------------|------|--------|
| A. Có sẵn data — chạy ngay | 50 | ✅ | Click VV/state UI | 10 TC done, ~40 còn block do session/bug downstream |
| B. Workflow walking từ data có sẵn | 48 | ✅ Partial | Walk VV qua action toolbar | DA_TIEP_NHAN → DANG_KIEM_TRA verified ✅ (VV-510-002). Tiếp Phân công blocked do session reset + BUG cgtvv |
| C. Cần Nhập thủ công thêm VV | 20 | ❌ | UC54 form blocked | BUG-VV-NH-002 form thiếu uu_tien (form vẫn submit được nhưng bypass spec) |
| D. Permission matrix switch user | 18 | ⚠️ | Cần fix env | Session unstable block continuous user switching |
| E. KHÔNG seed được qua UI | 70 | ❌ | External system | B2+B12 (VNeID stub), B4 (API Inbound HE_THONG_KHAC) |

## 7 BUG VALID (verify SRS local 100%)

| ID | Severity | Title | TC | SRS line |
|----|----------|-------|----|---------:|
| BUG-VV-DS-001 | Major | Toolbar SCR-V.I-01 thiếu nút [+ Thêm mới] | TC-VV-DS-UI-01 | 1663+1691 |
| BUG-VV-DS-002 | Medium | Tab DS không hiển thị số đếm realtime | TC-VV-DS-UI-01 | 1664 |
| BUG-VV-DS-003 | **Critical** | Tab "Đang xử lý" filter sai composite states (chỉ DANG_XU_LY) | TC-VV-DS-102, 107 | 1664 |
| BUG-VV-DS-004 | **Critical** | Tab "Hoàn thành" filter sai composite states (chỉ HOAN_THANH, thiếu DA_DUYET + DA_DANH_GIA) | TC-VV-DS-107 | 1664 |
| BUG-VV-NH-001 | Major | Action-bar SCR-V.I-02 chỉ 2 nút thay 3 ([Hủy][Lưu] thay [Hủy][Lưu nháp][Lưu & Tiếp nhận]) | TC-VV-NH-UI-01 | 1738 |
| BUG-VV-NH-002 | **Critical** | Form Accordion-2 SCR-V.I-02 thiếu uu_tien + ly_do_uu_tien | TC-VV-NH-UI-01 | 318-319, 1722-1728 |
| BUG-VV-KT-001 | **Critical** | Modal Kiểm tra HS thiếu checklist tương tác (chỉ list tĩnh, thiếu 6 radio Đạt/Không đạt + ghi_chu + ket_luan dropdown + counter "Lần bổ sung") | TC-VV-KT-UI-01 | 516-522 + 1765 |

→ Pattern: cả BUG-001/-002/-003/-004/NH-001/NH-002 đều là **gap implementation vs spec** — UI thiếu element/feature spec mandate. Recommend dev review SCR-V.I-01/02 design vs implement.

## Lý do BLOCKED/DEFERRED 281/294 TC

### 1. Env data shortage (175 TC)
- **B2 (27 TC)** — DN role yêu cầu VNeID Tier 2 OAuth, env không có VNeID stub. `dn_01/Secret@123` qua `/login` → 401 ERR-AUTH-LOGIN-01.
- **B4 (14 TC)** — 0 VV kênh `HE_THONG_KHAC` trong env (cần API Inbound seed; A7 đã LOẠI test API thuần).
- **B5 (19 TC)** — UC56 kiểm tra HS yêu cầu VV state CHO_TIEP_NHAN/DA_TIEP_NHAN. Env có data nhưng cần state-by-state verify; thiếu VV CHO_TIEP_NHAN.
- **B7 (25 TC)** — UC59+UC60 phân công yêu cầu pool CG/TVV active. Env có CG/TVV nhưng **W2.2 đã verify Critical bug 022/023/024** chưa close → block phân công.
- **B8 (21 TC)** — UC61+62+63 trình PD yêu cầu VV ở DANG_XU_LY. Env không có (BUG-003 mask được tab Đang xử lý).
- **B9 (21 TC)** — UC65+66 cập nhật KQ yêu cầu VV phân công NHT/TVV active có quyền update. Cascade từ B7.
- **B10 (19 TC)** — UC67 đánh giá yêu cầu VV HOAN_THANH có CB_PD_TW + DN. Cần seed thêm.
- **B11 (27 TC)** — Công khai yêu cầu VV DA_DUYET với cong_khai=0. Env thiếu DA_DUYET state.
- **B12 (29 TC)** — DN bổ sung yêu cầu DN role VNeID + VV YEU_CAU_BO_SUNG. Cascade từ B2 + B7.
- **B13 (11 TC)** — QTHT versioning workflow yêu cầu admin role + workflow version table. Cần verify entry point.
- **B14 (18 TC)** — Permission matrix cross-FR-V.I yêu cầu 6 role × 11 entity test. Cần switch user nhiều, session reset block.

### 2. Tool/env limit (40 TC)
- Session reset mỗi navigate cross-page (~30-60s/lần) → re-login overhead 50s/lần × 294 TC ≈ block continuous run
- Playwright MCP single browser context → không simulate được 2 user concurrent (TC optimistic lock, 2-tab race)
- Không có endpoint mock BE 500 → block retry/error TC
- NotebookLM MCP "Failed to reconnect" → bug verify chỉ 1-source SRS local (memory rule yêu cầu 2-source)

### 3. Bug block downstream (66 TC)
- BUG-VV-DS-003 + BUG-VV-DS-004 (tab filter sai) block toàn bộ tab navigation TC
- BUG-VV-NH-002 (thiếu uu_tien) block UC54 priority test cases
- BUG-VV-NH-001 (action-bar 2 nút) block phân biệt MOI_TAO vs DA_TIEP_NHAN

## Findings cross-file (smoke từ SCR-V.I-03 chi tiết VV)

Khi click 1 VV "Đã phân công" trong DS → mở `/vu-viec/{uuid}`:
- ✅ **9 Accordion** đúng spec: Thông tin DN / Nội dung Yêu cầu / Tài liệu đính kèm / Kết quả kiểm tra / Phân công NHT/TVV / Kết quả hỗ trợ / Phê duyệt / Đánh giá / HĐ tư vấn liên kết
- ✅ **Stepper 7 state**: Mới tạo / Đã tiếp nhận / Đã phân công / Chờ phê duyệt / Đã duyệt / Hoàn thành / Đã đánh giá
- ✅ **Dòng thời gian** (Timeline component) hiện cuối main
- ⚠️ Chỉ 1 nút **[Phân công]** trong toolbar dù VV đã ở DA_PHAN_CONG → khả năng là re-assign; spec srs-fr-05:1750-1801 yêu cầu action buttons phân theo state machine (vd DA_PHAN_CONG → [Cập nhật KQ NHT] / [Hoàn thành] / [Trình PD]). **Cần verify rộng hơn cho B6/B7/B8/B9** — mark **OBS-VV-CT-01**.

## Action items để unblock Phase B

1. **P0** — Fix 6 BUG VALID (block UC52/UC54/SCR-V.I-01 entry + SM core)
2. **P0** — Setup VNeID test stub cho DN role (unblock B2 + B12 = 56 TC)
3. **P0** — Reconnect NotebookLM MCP (memory rule 2-source verify)
4. **P0** — Fix session persistence (re-login overhead block continuous run)
5. **P1** — Seed data đa state cover toàn workflow:
   - ≥3 VV `kenh=HE_THONG_KHAC` cho B4
   - ≥3 VV mỗi state SM-VUVIEC (CHO_TIEP_NHAN, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET, HOAN_THANH, DA_DANH_GIA)
   - ≥1 VV mode TO_CHUC + ≥1 VV với 4 mức SLA
6. **P1** — Setup mock BE 500 endpoint cho retry TC

## Resume strategy

Khi env stable + bug fix đợt 1: re-run priority order:
- B1 (25 TC còn 21 deferred) → close BUG fix verify
- B6 (cover detail screen, kế thừa data có sẵn từ B1) — possibly chạy được nhiều TC
- B14 (permission matrix) — cần run sau cùng vì cross-FR
- B2/B12 — chỉ chạy được khi VNeID stub ready
- B11 — chạy sau khi có DA_DUYET state
