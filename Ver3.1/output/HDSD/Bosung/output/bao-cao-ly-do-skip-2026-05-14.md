# Báo cáo lý do KHÔNG chụp được ảnh — HDSD Bosung Round 2026-05-14

**Người gửi**: QA Automation (`duynv050600@gmail.com`)
**Người nhận**: Ban phân tích nghiệp vụ (BA) — Dự án Phần mềm Hỗ trợ pháp lý cho doanh nghiệp
**Mục đích**: Liệt kê rõ ràng từng marker ảnh KHÔNG chụp được sau Round retry tuần tự 2026-05-14, kèm bằng chứng UI/route và đề xuất action cho BA quyết định.

---

## 1. Tóm tắt khối lượng

Sau khi xử lý 32 marker placeholder qua **5 file HDSD Bosung** (CBPD + QTHT + TongQuan + DN + TVCG), kết quả:

| Trạng thái | Số marker | Tỷ lệ |
|---|---|---|
| ✅ **Embed thành công** | 14 | 44% |
| ⏭️ **SKIP có lý do rõ ràng** | 18 | 56% |
| **Tổng** | **32** | 100% |

> File CBNV (xử lý phiên trước) đã hoàn chỉnh 100% (55/55 marker — gồm 4 marker theo BA decision 2026-05-14).

### Phân loại 18 SKIP theo nguyên nhân

| Category | Số marker | Đối tượng quyết định |
|---|---|---|
| `automation-limit` — Cần token email từ MailHog | 2 | Dev (mở API hoặc tester chụp manual) |
| `ui-missing` — Route 404 / không có UI / sidebar không có entry | 7 | **BA + Dev** (BA xác nhận có nên impl hay đúng spec out-of-scope) |
| `data-missing` — Env thiếu state/data | 4 | Dev (seed thêm record env test) |
| `out-of-scope` — Ngoài hệ thống HTPLDN | 1 | Không cần action |
| `out-of-scope-cms` — CG truy cập qua Cổng PLQG, không CMS | 4 | **BA confirm spec** (đề nghị xoá marker hoặc viết HDSD Chuyên trang riêng) |
| **Tổng** | **18** | — |

---

## 2. Chi tiết từng marker (sắp xếp theo nguyên nhân)

### 2.1 Nhóm `automation-limit` — 2 marker

Cần token đặt lại mật khẩu trong email, Chrome DevTools MCP không tự lấy được. Phải hoặc tester chụp manual, hoặc dev mở API endpoint MailHog (`http://103.172.236.130:8025/api/v2/messages`) cho automation.

| # | Marker | File | Mô tả |
|---|---|---|---|
| 1 | `ẢNH-QTHT-VIII26` | huong-dan-qtht.md | Trang đặt lại mật khẩu (Mật khẩu mới + Xác nhận + Lưu) |
| 2 | `ẢNH-CHUNG-VIII26` | huong-dan-tong-quan.md | Tương tự QTHT-VIII26 (có thể dùng chung 1 ảnh) |

**Action đề xuất**: Dev mở MailHog API hoặc QA chụp manual khi đã có token reset password.

---

### 2.2 Nhóm `ui-missing` — 7 marker (cần BA + Dev quyết)

UI chưa được implement hoặc route trả 404 / redirect dashboard. Đây là trường hợp **HDSD spec có nhưng UI thực tế không có**. Có 2 khả năng: (a) Dev quên impl → cần fix UI; (b) Spec mô tả sai/đã thay đổi → cần BA cập nhật spec.

#### 2.2.1 Module Tư vấn nhanh (DN) — 2 marker

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 3 | `ẢNH-DN-X203` | huong-dan-doanh-nghiep.md | Route `/tu-van-nhanh` → 404 với role DN. Sidebar role DN không có entry "Tư vấn nhanh". |
| 4 | `ẢNH-DN-X204` | huong-dan-doanh-nghiep.md | Route `/tra-cuu-cau-hoi` → 404 với role DN. Sidebar role DN không có entry "Tra cứu câu hỏi". |

**Action đề xuất**: BA xác nhận module **Tư vấn nhanh** + **Tra cứu câu hỏi** có thuộc phạm vi DN trong spec hiện hành không. Nếu có → Dev impl UI; nếu không → BA xoá khỏi HDSD DN.

#### 2.2.2 Đăng ký đào tạo của tôi (DN) — 1 marker

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 5 | `ẢNH-DN-UC22` | huong-dan-doanh-nghiep.md | Route `/dao-tao/dang-ky-cua-toi` redirect về danh sách Chương trình đào tạo. Không có tab/menu "Đăng ký của tôi" tách riêng cho role DN. |

**Action đề xuất**: BA confirm có view riêng "Đăng ký của tôi" cho DN không. Nếu có → Dev impl view; nếu không → BA chỉnh HDSD mô tả flow qua Chương trình đào tạo.

#### 2.2.3 Module Chi trả (DN) — 1 marker

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 6 | `ẢNH-DN-VII14` | huong-dan-doanh-nghiep.md | Sidebar role DN chỉ có 3 mục: Đào tạo / Vụ việc / Doanh nghiệp được hỗ trợ. KHÔNG có module Chi trả chi phí — DN không truy cập được HSCT của mình trong CMS. |

**Action đề xuất**: BA xác nhận DN có UI truy cập HSCT của mình trong CMS không (giống case TVV out-of-scope Chi trả đã chốt). Có thể DN cũng dùng Cổng PLQG cho HSCT. Hoặc cần dev impl.

#### 2.2.4 Module Mạng lưới TVV (DN) — 1 marker

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 7 | `ẢNH-DN-UC47` | huong-dan-doanh-nghiep.md | Sidebar role DN không có module Mạng lưới TVV. DN không có UI vào hồ sơ TVV → tab Đánh giá → modal Thêm đánh giá. |

**Action đề xuất**: BA confirm DN có quyền xem hồ sơ TVV + đánh giá TVV qua CMS không. Có thể flow này thực hiện trong context VV của DN (đánh giá TVV trong VV đã hoàn thành), không phải tách riêng module Mạng lưới TVV.

#### 2.2.5 Lịch sử hỗ trợ của TVV (self-view 403) — 1 marker — 🐛 NGHI VẤN BUG

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 8 | `ẢNH-TVCG-UC48-TVV` | huong-dan-mang-luoi-tu-van.md | TVV `tvv_dp_ag_01` xem hồ sơ chính mình → click tab "Lịch sử hỗ trợ" → redirect `/403`. BR-AUTH-08 (chặn cross-tenant) đang block CẢ self-view. |

**Action đề xuất**: ⚠️ **CẦN BA + Dev kiểm tra** — đây có thể là **bug authorization policy**: BR-AUTH-08 lẽ ra chỉ chặn cross-tenant, không chặn TVV xem hồ sơ của chính mình. Nếu xác nhận là bug → dev fix policy.

#### 2.2.6 Hợp đồng tư vấn của TVV — 1 marker

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 9 | `ẢNH-TVCG-UC159-TVV` | huong-dan-mang-luoi-tu-van.md | Route `/hop-dong-tv` redirect về Chương trình đào tạo + toast "Bạn không có quyền truy cập chức năng này". TVV không có UI vào danh sách HĐ TV của mình. |

**Action đề xuất**: BA confirm TVV có quyền xem HĐ TV của mình trong CMS không. Nếu có → Dev impl UI + route guard cho phép TVV vào `/hop-dong-tv` filter theo bên_b_id; nếu không → BA xoá marker khỏi HDSD TVV.

---

### 2.3 Nhóm `data-missing` — 4 marker (Dev seed env)

Env test thiếu record ở state cần thiết. Cần dev seed thêm để chụp được. Không phải bug spec/UI.

| # | Marker | File | Cần seed |
|---|---|---|---|
| 10 | `ẢNH-DN-UC23` | huong-dan-doanh-nghiep.md | 1 khóa học state `DANG_DIEN_RA` / `DA_DUYET` để DN bấm "Đăng ký tham dự" → modal đăng ký |
| 11 | `ẢNH-DN-VINEW02` | huong-dan-doanh-nghiep.md | 1 vụ việc của DN `9999999990` ở state `YEU_CAU_BO_SUNG` (env hiện 0 VV cho DN này) |
| 12 | `ẢNH-DN-UC67` | huong-dan-doanh-nghiep.md | 1 vụ việc của DN `9999999990` ở state `HOAN_THANH` để mở modal Đánh giá |
| 13 | `ẢNH-TVCG-UC60-TVV` | huong-dan-mang-luoi-tu-van.md | 1 vụ việc gán cho `tvv_dp_ag_01` ở state `DA_PHAN_CONG` (chờ TVV xác nhận) — env hiện chỉ có 1 VV state `DANG_XU_LY` (đã chấp nhận rồi) |

**Action đề xuất**: Dev seed env theo danh sách trên (tương tự yêu cầu trong `seed-data-required.md`). Sau khi seed → tester re-run pipeline 1 lần để chụp 4 marker này.

---

### 2.4 Nhóm `out-of-scope` — 1 marker (không cần action)

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 14 | `ẢNH-DN-UC74` | huong-dan-doanh-nghiep.md | Cổng Dịch vụ công Quốc gia (DVCQG) — nằm ngoài hệ thống HTPLDN. Không thể chụp qua tool nội bộ. |

**Action đề xuất**: Tester chụp manual từ Cổng DVCQG khi cần (tham chiếu URL của Cổng); hoặc BA chấp nhận không có ảnh marker này.

---

### 2.5 Nhóm `out-of-scope-cms` — 4 marker (BA cần quyết định scope HDSD)

CG (Chuyên gia) truy cập module Tư vấn chuyên sâu qua **Chuyên trang Cổng PLQG (Tier 2 VNeID)**, KHÔNG qua CMS sidebar. Theo:
- `BR-AUTH-13`: CB nội bộ chỉ Tier 1; DN/NHT/TVV/CG dùng VNeID Tier 2 qua Cổng PLQG
- `Permission Matrix §3.4.2`: CG có CRU* trên `TU_VAN_CHUYEN_SAU` qua API Chuyên trang, KHÔNG CMS

→ Marker yêu cầu CG vào trang CMS đều hiển nhiên 403/404 (đúng spec).

| # | Marker | File | Bằng chứng |
|---|---|---|---|
| 15 | `ẢNH-TVCG-UC43-CG` | huong-dan-mang-luoi-tu-van.md | Sidebar role CG trong CMS chỉ có Đào tạo + Tư vấn, không có "Hồ sơ của tôi" Mạng lưới TVV. |
| 16 | `ẢNH-TVCG-UC48-CG` | huong-dan-mang-luoi-tu-van.md | Lịch sử CG nằm trong hồ sơ Mạng lưới TVV (xem qua Cổng PLQG), không CMS. |
| 17 | `ẢNH-TVCG-UC147-XACNHAN-CG` | huong-dan-mang-luoi-tu-van.md | Route `/tv-chuyen-sau` → `/403` với role CG ("Vai trò hiện tại: CG"). CG xác nhận/từ chối YC TVCS qua Cổng PLQG. |
| 18 | `ẢNH-TVCG-UC147-HOANTHANH-CG` | huong-dan-mang-luoi-tu-van.md | Tương tự `/tv-chuyen-sau` /403. CG hoàn thành YC TVCS qua Cổng PLQG. |

**Action đề xuất**: **BA confirm** — 4 marker này thuộc HDSD nào:
- **Option A**: Tách riêng tài liệu HDSD Chuyên trang Cổng PLQG cho CG, đặt 4 marker vào HDSD đó.
- **Option B**: Xoá 4 marker khỏi HDSD `huong-dan-mang-luoi-tu-van.md` (vì TVV qua CMS và CG qua Cổng PLQG là 2 luồng tách biệt).
- **Option C**: Giữ trong HDSD hiện tại, ghi rõ trong text "Chuyên gia thực hiện thao tác này qua Chuyên trang Cổng PLQG (không có UI trong CMS)".

---

## 3. Phân bổ SKIP theo file

| File | Tổng marker | Embed | SKIP | Cần BA action |
|---|---|---|---|---|
| `huong-dan-can-bo-phe-duyet.md` | 16 | **16** | 0 | — |
| `huong-dan-can-bo-nghiep-vu-va-nguoi-ho-tro.md` | 55 | **55** | 0 | — |
| `huong-dan-qtht.md` | 14 | **13** | 1 (automation-limit) | — |
| `huong-dan-tong-quan.md` | 6 | **5** | 1 (automation-limit) | — |
| `huong-dan-doanh-nghiep.md` | 17 | **8** | 9 | 4 ui-missing + 4 data-missing + 1 out-of-scope |
| `huong-dan-mang-luoi-tu-van.md` | 12 | **5** | 7 | 4 out-of-scope-cms + 2 ui-missing + 1 data-missing |
| **Tổng** | **120** | **102 (85%)** | **18** | — |

---

## 4. Action cho BA — tóm tắt theo nhóm

| Ưu tiên | Action | Số marker | Người làm |
|---|---|---|---|
| **HIGH** | Confirm scope `out-of-scope-cms` cho CG (Option A/B/C trên) | 4 | BA |
| **HIGH** | Confirm 5 `ui-missing` thuộc DN (X203/X204/UC22/VII14/UC47) — Dev impl hay BA xoá khỏi spec | 5 | BA + Dev |
| **HIGH** | Kiểm tra **bug self-view 403** cho TVV xem tab Lịch sử hỗ trợ của chính mình | 1 | BA + Dev |
| **HIGH** | Confirm TVV có UI vào HĐ TV của mình (`/hop-dong-tv` filter bên_b_id) | 1 | BA + Dev |
| **MED** | Dev seed 4 record env test (`data-missing`) | 4 | Dev |
| **MED** | Dev mở MailHog API hoặc QA chụp manual 2 marker đặt lại mật khẩu | 2 | Dev / QA |
| **LOW** | UC74 (Cổng DVCQG) — chấp nhận không có ảnh hoặc chụp manual | 1 | — |
| **Tổng** | — | **18** | — |

---

## 5. File HDSD đã hoàn thiện (sẵn sàng BA review)

Tất cả nằm trong: `c:\HoaAG\LuatDN5\Ver3.1\output\HDSD\Bosung\output\`

| File | Trạng thái |
|---|---|
| `huong-dan-can-bo-nghiep-vu-va-nguoi-ho-tro.md` | ✅ 100% (55/55 — gồm 4 marker theo BA decision 2026-05-14) |
| `huong-dan-can-bo-phe-duyet.md` | ✅ 100% (16/16) |
| `huong-dan-qtht.md` | ⚠️ 93% (13/14 — 1 automation-limit) |
| `huong-dan-tong-quan.md` | ⚠️ 83% (5/6 — 1 automation-limit) |
| `huong-dan-doanh-nghiep.md` | ⚠️ 47% (8/17 — đợi BA decision 9 SKIP) |
| `huong-dan-mang-luoi-tu-van.md` | ⚠️ 42% (5/12 — đợi BA decision 7 SKIP) |

---

## 6. Liên hệ

- QA Automation Lead: `duynv050600@gmail.com`
- Sau khi BA quyết định 9-10 marker (Option A/B/C cho out-of-scope-cms + scope DN UI gaps) và Dev seed thêm 4 record → QA re-run pipeline đợt 3 để chốt 100%.

---

*Báo cáo generated: 2026-05-14 | QA Automation via Claude Code*
