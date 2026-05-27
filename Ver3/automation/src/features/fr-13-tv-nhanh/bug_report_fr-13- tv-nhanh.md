# Bug Report — FR-13 / FR-X.2 (Tư vấn Nhanh)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` (CB_NV_TW, BTP-TW) + cross-check `qtht_01` (QTHT, quyền cao nhất)
**SRS source:** `input/srs/srs-v3/srs-fr-13-tv-nhanh.md` (Nhóm X.2, UC158-UC162)
**Cross-verify:** NotebookLM notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-03 — `mcp__notebooklm-mcp__notebook_query` xác nhận SCR-X2-01 bắt buộc UI + breadcrumb SCR-X2-03 bắt buộc + CB_NV_TW có quyền CRUD* trên KHO_CAU_HOI
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed) — chỉ list bug spec rõ ràng + NotebookLM xác nhận

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR13-001 | **Critical** | FR-X.2-01 / SCR-X2-01 | Frontend KHÔNG render UI "Quản lý Kho Câu hỏi" — sidebar không có item, mọi route 404, dù backend đã có endpoint + permissions + 1 record CHO_DUYET trong DB |
| BUG-FR13-002 | **Low** | SCR-X2-03 row #1 | Breadcrumb "Trang chủ > Tư vấn > Tư vấn nhanh" không render (SRS yêu cầu luôn hiển thị) |

**Observations (chưa list as bug — pending PO/BA):**

| ID | Description |
|---|---|
| OBS-FR13-A | BR-FLOW-10 auto-trigger không quan sát được: HOI_DAP `DA_DUYET` (HD-20260501-002 lĩnh vực Thuế, ngày duyệt 2026-05-01) không có bản ghi KHO_CAU_HOI nguồn `TU_DONG` tương ứng. Có thể trigger chỉ áp cho HOI_DAP duyệt SAU khi feature deploy hoặc cần state lifecycle khác (CONG_KHAI). Cần admin DB confirm. |

**Skipped TC do thiếu data / thiếu impl:**

| Module | Lý do skip |
|---|---|
| FR-X.2-01 (UC158) toàn bộ | UI Kho câu hỏi chưa render (BUG-FR13-001) |
| FR-X.2-02 (UC159) trả lời + TOP 5 gợi ý | 0 phiên TV nhanh trong env (`/api/v1/tu-van-nhanhs?page=1&pageSize=20` total=0) + 0 KHO_CAU_HOI ở `DA_DUYET` |
| FR-X.2-03 (UC160) DN gửi câu hỏi | DN không login CMS được (memory `feedback_otp_default` + spec). Không tìm thấy chuyên trang Cổng PLQG cho DN trên test env |
| FR-X.2-04 (UC161) DN tìm kiếm Q&A | DN không login CMS được. Không có chuyên trang DN |
| FR-X.2-05 (UC162) DN đánh giá | Không có phiên TV ở `HOAN_THANH` để DN đánh giá (env total=0) |

---

## BUG-FR13-001 — SCR-X2-01 Kho câu hỏi UI chưa implement (Critical)

**Module:** FR-X.2-01 (UC158) — Quản lý kho câu hỏi/tư vấn
**Màn hình:** SCR-X2-01 — Quản lý Kho Câu hỏi
**App URL kỳ vọng:** `http://103.172.236.130:3000/{tv-nhanh/kho-cau-hoi | kho-cau-hoi | tu-van/kho-cau-hoi}`

### Steps to Reproduce

1. Login `cb_nv_tw_01` / `Secret@123` / OTP=`666666`
2. Trên sidebar, mở rộng menu "Quản lý tư vấn" — quan sát sub-items
3. Probe trực tiếp các URL biến thể: `/kho-cau-hoi`, `/tv-nhanh/kho-cau-hoi`, `/tu-van/kho-cau-hoi`, `/quan-tri/kho-cau-hoi`
4. Đăng nhập lại bằng `qtht_01` (QTHT, full quyền) — quan sát sidebar lần nữa

### Actual Behavior

- **Sidebar `cb_nv_tw_01`:** "Quản lý tư vấn" chỉ có 2 sub-item: `Tư vấn chuyên sâu` + `Tư vấn nhanh`. KHÔNG có "Kho câu hỏi" / "Quản lý kho câu hỏi" / tương đương.
- **Sidebar `qtht_01`:** Cũng chỉ 2 sub-item như trên + 4 mục QTHT (Danh mục dùng chung / Cấu hình / Tài khoản & phân quyền / Nhật ký) — không có Kho câu hỏi.
- **Click "Tư vấn nhanh"** → redirect `/tv-nhanh/danh-sach` chỉ render SCR-X2-03 (Phiên TV nhanh). KHÔNG có tab "Kho câu hỏi" / "Phiên tư vấn" như spec v2.1 yêu cầu (1 page 2 tabs).
- **Probe URL `/kho-cau-hoi`** → trang 404 ("Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển. Đường dẫn: /kho-cau-hoi"). Các biến thể `/tv-nhanh/kho-cau-hoi`, `/tu-van/kho-cau-hoi` redirect về `/tv-nhanh/danh-sach` (SPA fallback) hoặc 404.

→ **Toàn bộ UC158 không thực hiện được:** không có cách thêm Q&A thủ công, import Excel, duyệt/từ chối Q&A `CHO_DUYET`, toggle hiệu lực, xem danh sách kho.

### Backend đã có — Frontend là điểm thiếu

Backend đã implement đầy đủ (verify qua API direct với JWT của `cb_nv_tw_01`):

```
GET /api/v1/kho-cau-hois?pageSize=100 → 200 OK
{ meta: { total: 1 }, data: [{
  id: "5c2cf335-144f-4fd5-92f4-7e3da98cd87d",
  maCauHoi: "QA-20260502-0001",
  cauHoi: "Hợp đồng lao động thử việc tối đa bao lâu?",
  cauTraLoi: "Theo Điều 25 Bộ luật Lao động 2019: ...",
  linhVuc: { ten: "Doanh nghiệp" },
  nguon: "THU_CONG", trangThai: "CHO_DUYET", hieuLuc: false,
  nguoiTaoId: "cccccccc-...0007" (cb_nv_tw_01),
  ngayTao: "2026-05-02T13:25:36.965Z"
}]}
```

JWT của `cb_nv_tw_01` chứa đầy đủ permission FR-13:
`read_kho_cau_hoi, create_kho_cau_hoi, update_kho_cau_hoi, delete_kho_cau_hoi, import_kho_cau_hoi, export_kho_cau_hoi, approve_kho_cau_hoi`.

→ Chứng minh backend + permission đã sẵn sàng, frontend là điểm thiếu.

### Expected Behavior (per SRS + NotebookLM)

> SRS Section 3 (line 403): **"Cấu trúc v2.1: 1 trang, 2 tabs — Tab 'Kho câu hỏi' (MH-13.1+13.2 gộp) / Tab 'Phiên tư vấn' (MH-13.3+13.4 gộp)"**
>
> SRS SCR-X2-01 — bắt buộc 12 thành phần UI:
> 1. Breadcrumb "Trang chủ > Tư vấn > Kho câu hỏi" (luôn hiển thị)
> 2. Toolbar: tiêu đề "Kho Câu hỏi Thường gặp" + nút `[+ Thêm câu hỏi] [Nhập Excel] [Làm mới]`
> 3. Filter-bar: 3 tab `Tất cả / Đã duyệt / Chờ duyệt` + badge số đếm
> 4. Filter form: full-text + Lĩnh vực + Nguồn + Trạng thái
> 5. Bảng kho Q&A 10 cột (Mã / Câu hỏi / Câu trả lời / Lĩnh vực / Từ khóa / Nguồn / Trạng thái / Hiệu lực / Điểm TB / Hành động)
> 6. Nhãn nguồn 3 màu (TU_DONG xanh / THU_CONG vàng / IMPORT tím)
> 7. Toggle hiệu lực
> 8. Modal Form Add Q&A (textarea + Rich Text + dropdown lĩnh vực + tag input + 3 nút footer `[Hủy] [Lưu nháp] [Gửi duyệt]`)
> 9. Modal Import Excel
> 10. Action `[Duyệt] [Từ chối]` đơn lẻ trong tab Chờ duyệt
> 11. `[Duyệt hàng loạt]` khi có ≥1 checkbox
> 12. Pagination 20/trang
>
> SRS Permission Matrix (3.4.2): **CB_NV_TW có quyền `CRUD*`** trên `KHO_CAU_HOI` → bắt buộc phải có UI cho CB NV thao tác.

**NotebookLM query 2026-05-03 confirm:**
> "Hệ thống bắt buộc phải có màn hình SCR-X2-01 — Quản lý Kho Câu hỏi … FR-X.2-01 (UC158) yêu cầu bắt buộc phải có UI (Giao diện người dùng). Đặc tả màn hình SCR-X2-01 liệt kê chi tiết đến 12 thành phần UI cần thiết … Nó hoàn toàn không phải là một module chỉ chạy ngầm (backend-only)."

### Severity rationale

- Block toàn bộ FR-X.2-01 (UC158, Essential, Stability High)
- Block 3/3 nhánh nguồn kho (TU_DONG auto cần audit qua UI; THU_CONG cần Form Add; IMPORT cần modal)
- Hệ quả lan FR-X.2-02: TOP 5 gợi ý tựa lưng vào kho `DA_DUYET` — env hiện 0 record `DA_DUYET` (chỉ 1 record `CHO_DUYET` không có UI để duyệt) → mọi phiên TV nhanh sẽ luôn empty TOP 5.

### Evidence

- Sidebar không có Kho câu hỏi (cb_nv_tw_01): `_smoke/bug-001-sidebar-no-kho-cau-hoi.png`
- 404 page `/kho-cau-hoi`: `_smoke/bug-001-404-kho-cau-hoi.png`

---

## BUG-FR13-002 — Breadcrumb SCR-X2-03 không render (Low)

**Module:** SCR-X2-03 row #1
**Màn hình:** `/tv-nhanh/danh-sach`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Sidebar → Quản lý tư vấn → Tư vấn nhanh
3. Quan sát đầu trang main (phía trên heading "Quản lý Tư vấn Nhanh")

### Actual Behavior

Trang main render trực tiếp heading "Quản lý Tư vấn Nhanh" mà không có breadcrumb. Verify qua DOM:

```js
document.querySelector('.ant-breadcrumb, [class*="breadcrumb"]') === null
document.querySelector('main').innerText.startsWith('Quản lý Tư vấn Nhanh')
// → KHÔNG có "Trang chủ" / "Tư vấn" / ">" nào trong main
```

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-X2-03 row #1 (line 452):
> | Vùng | Thành phần | Loại | Dữ liệu | Hành vi | Điều kiện hiển thị |
> | toolbar | Breadcrumb | breadcrumb | "Trang chủ > Tư vấn > Tư vấn nhanh" | navigate | **luôn hiển thị** |

**NotebookLM query 2026-05-03 confirm:**
> "Có, bắt buộc. Tại phần đặc tả Bảng Thành phần màn hình của SCR-X2-03 (hàng số 1), thành phần Breadcrumb với nội dung 'Trang chu > Tu van > Tu van nhanh' được quy định điều kiện hiển thị là 'luôn hiển thị'."

### Evidence

- `_smoke/p0-scr-x2-03-empty.png` — main page không có breadcrumb
- `_smoke/p1-scr-x2-03-filter-empty.png` — sau filter test, vẫn không có breadcrumb

---

## OBS-FR13-A — BR-FLOW-10 auto-trigger TU_DONG chưa quan sát được (pending verify)

**Module:** FR-X.2-01 Processing step 2
**Trạng thái:** Observation, KHÔNG list as bug — cần admin DB hoặc PO confirm scope.

### Quan sát

- Backend có 1 HOI_DAP `DA_DUYET`: `HD-20260501-002` "Hoàn thuế GTGT đầu vào hàng nhập khẩu" (lĩnh vực Thuế, ngày duyệt 2026-05-01)
- Backend có 1 KHO_CAU_HOI: `QA-20260502-0001` (lĩnh vực Doanh nghiệp, nguồn THU_CONG, trạng thái CHO_DUYET, ngày tạo 2026-05-02)
- **KHÔNG có bản ghi KHO_CAU_HOI nguồn `TU_DONG`** match với HOI_DAP `DA_DUYET` ở trên

### SRS reference

> FR-X.2-01 Processing step 2:
> "Nguồn TU_DONG: Khi hỏi đáp (Nhóm II) chuyển DA_DUYET → tự động tạo bản ghi trong kho (nguồn = TU_DONG, trạng thái = DA_DUYET)"

### Lý do KHÔNG list as bug

1. HOI_DAP duyệt 2026-05-01 có thể trước thời điểm feature BR-FLOW-10 deploy → trigger không backfill bản ghi quá khứ
2. Có thể lifecycle yêu cầu state khác (CONG_KHAI) thay vì DA_DUYET mới trigger
3. Smoke không thể verify event-driven pipeline nếu thiếu admin trace log
4. Không có UI Kho câu hỏi (BUG-FR13-001) → kể cả nếu trigger work, không quan sát được qua frontend

→ Promote thành BUG khi có DB direct + PO confirm scope.

---

## Spec-vs-App matrix (verify đã làm)

| # | SRS yêu cầu | App actual | Verdict |
|---|---|---|---|
| 1 | SCR-X2-01 Kho câu hỏi UI 12 thành phần | KHÔNG render | **BUG-001 Critical** |
| 2 | SCR-X2-03 Breadcrumb row #1 luôn hiển thị | KHÔNG render | **BUG-002 Low** |
| 3 | SCR-X2-03 Heading "Quản lý Tư vấn Nhanh" + nút Làm mới | Heading OK ✅, nút [Làm mới] ở table-toolbar (vị trí khác toolbar nhưng tồn tại) | OK |
| 4 | SCR-X2-03 row #3 — 4 tab (Tất cả / Chờ xử lý MOI+DANG_TIM_KIEM / Đã gợi ý DA_GOI_Y+CB_TRA_LOI / Hoàn thành HOAN_THANH+HET_HAN) | 4 tab đúng tên + truyền filter API đúng (`?trangThai=MOI,DANG_TIM_KIEM` / `DA_GOI_Y,CB_TRA_LOI` / `HOAN_THANH,HET_HAN`) | ✅ PASS |
| 5 | SCR-X2-03 row #4 — Filter Từ khóa + Trạng thái + Khoảng ngày | Đủ 3 filter, Trạng thái dropdown đủ 6 option SM-TVNHANH (Mới / Đang tìm kiếm / Đã gợi ý / CB trả lời / Hoàn thành / Hết hạn) | ✅ PASS |
| 6 | SCR-X2-03 row #5 — bảng 8 cột | 8 cột đúng (Mã phiên / Câu hỏi DN / Kênh / Số gợi ý / Trạng thái / Ngày gửi / Ngày cập nhật / Hành động) | ✅ PASS |
| 7 | SCR-X2-03 row #6 — Pagination 20/trang | Không verify được (env total=0) | SKIP |
| 8 | SCR-X2-03 row #7-8 — Mode trả lời 2 cột (40/60) + TOP 5 gợi ý + ô soạn rich text + [Gửi trả lời] | Không verify được (0 phiên) | SKIP |
| 9 | SCR-X2-03 row #10 — Section Đánh giá + [Xuất Excel] | Không verify được (0 phiên HOAN_THANH) | SKIP |
| 10 | Button [Tìm kiếm] fire query đúng | `?search=hop+dong` ✅ | PASS |
| 11 | Button [Xóa bộ lọc] reset URL + form | URL reset OK, form clear OK, refetch sau debounce | PASS |
| 12 | Button [Làm mới] refetch | Fire 2× `?page=1&pageSize=20` (cached 304) | PASS |

---

**Account dùng để repro:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (fixed) + cross-check `qtht_01` / `Secret@123` / OTP=`666666`
**App URL:** `http://103.172.236.130:3000`
**API base:** `/api/v1/{kho-cau-hois | tu-van-nhanhs | hoi-daps}` (Bearer JWT)
