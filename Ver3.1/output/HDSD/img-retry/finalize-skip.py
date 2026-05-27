# -*- coding: utf-8 -*-
"""Apply final-skip tail-notes + embed UC65-TVV screenshot across 3 HDSD files."""
import os, sys, io

ROOT = r"C:/HoaAG/LuatDN5/Ver3.1/output/HDSD"

# === Load base64 for UC65-TVV embed ===
with open(os.path.join(ROOT, "img-retry", "anh-tvcg-uc65-tvv.b64"), "r", encoding="utf-8") as f:
    b64 = f.read().strip()
uc65_embed_line = "![ẢNH-TVCG-UC65-TVV — Modal Cập nhật kết quả hỗ trợ (TVV view) sau khi BUG-HDSD-006 đã FIXED 2026-05-13: 3 trường Nội dung kết quả / Kết luận / Ghi chú + nút Hủy/Xác nhận.](data:image/png;base64," + b64 + ")"

# === Edits per file (old → new) ===
# TVCG file
TVCG_EDITS = [
    # UC65-TVV: retry succeeded → embed inline base64
    (
        '📷 **[ẢNH-TVCG-UC65-TVV]** Hộp **Cập nhật kết quả** với ô nội dung, vùng tải tệp và nút **Gửi cán bộ**. ⏭️ *STILL_BLOCKED-r3-2026-05-13: missing-ui. Account `tvv_dp_ag_01 / Secret@123` đã seed (login PASS, OTP=666666 redirect /dao-tao/chuong-trinh). Thấy 1 VV (VV-HDSD-TVV-001 DANG_XU_LY) trong /vu-viec/danh-sach. Vào chi tiết VV → action bar TVV-side KHÔNG có nút "Cập nhật kết quả" (cb_nv_dp_01 thì có). Accordion "Kết quả hỗ trợ" expanded chỉ hiện text "Tư vấn viên chưa cập nhật kết quả." — không có form/button. UI Cập nhật KQ cho role TVV chưa implement (gap permission/UI mapping). Cần BA + dev xác nhận.*',
        uc65_embed_line,
    ),
    # UC123 — UI-GAP
    (
        '📷 **[ẢNH-TVCG-UC123]** Trang **Tài khoản của tôi** có nút **Liên kết với VNeID cá nhân**. ⏭️ *STILL_BLOCKED-MISSING-UI: re-run 2026-05-12 — users1.csv (tvv_01/02/03, cg_01/02/03) ALL `ERR-AUTH-LOGIN-01` → ACCOUNT-MISSING (canonical control `cb_nv_dp_01` PASS 200, `huongcg` PASS 200). Login huongcg + nav /tai-khoan-cua-toi tại 103.172.236.130:3000 → 404 "Trang bạn tìm kiếm không tồn tại". UI Liên kết VNeID cá nhân chưa được implement cho mọi role.*',
        '📷 **[ẢNH-TVCG-UC123]** Trang **Tài khoản của tôi** có nút **Liên kết với VNeID cá nhân**. ⏭️ *FINAL-SKIP UI-GAP: /tai-khoan-cua-toi → 404 với role TVV/CG (verify 2026-05-13). UI Liên kết VNeID cá nhân chưa impl. Verify lại sau khi dev impl route Tài khoản của tôi.*',
    ),
    # UC43-TVV — UI-GAP
    (
        '📷 **[ẢNH-TVCG-UC43-TVV]** Hồ sơ tư vấn viên với 4 thẻ: **Thông tin**, **Năng lực**, **Lịch sử hỗ trợ**, **Đánh giá**. ⏭️ *STILL_BLOCKED-ACCOUNT-MISSING: re-run 2026-05-12 — users1.csv `tvv_01/02/03` thử login API `/api/v1/auth/login` → 401 `ERR-AUTH-LOGIN-01 "Tên đăng nhập hoặc mật khẩu không đúng"`. Canonical `cb_nv_dp_01` PASS (control). Không có account TVV nào trong env → không thể chụp UI hồ sơ TVV.*',
        '📷 **[ẢNH-TVCG-UC43-TVV]** Hồ sơ tư vấn viên với 4 thẻ: **Thông tin**, **Năng lực**, **Lịch sử hỗ trợ**, **Đánh giá**. ⏭️ *FINAL-SKIP UI-GAP: /ho-so-cua-toi → 404 với role TVV. Trang Hồ sơ cá nhân TVV chưa impl (verify 2026-05-13). Verify lại sau khi dev impl.*',
    ),
    # UC76-TVV — keep existing OUT-OF-SCOPE (already final), just reformat for consistency
    (
        '📷 **[ẢNH-TVCG-UC76-TVV]** Trang thẩm định hồ sơ chi phí với phần xem chứng từ và biểu mẫu kết quả. ⏭️ *OUT-OF-SCOPE 2026-05-13: BA xác nhận role TVV KHÔNG có quyền truy cập module Chi trả chi phí. UC76 chỉ áp dụng cho CB nghiệp vụ. Marker này không phù hợp role TVV — đề nghị xoá khỏi HDSD Mạng lưới TV trong lần update tiếp theo.*',
        '📷 **[ẢNH-TVCG-UC76-TVV]** Trang thẩm định hồ sơ chi phí với phần xem chứng từ và biểu mẫu kết quả. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-ROLE: BA xác nhận 2026-05-13 — role TVV KHÔNG có quyền module Chi trả chi phí. UC76 chỉ áp dụng CB nghiệp vụ. Đề nghị xoá marker khỏi HDSD Mạng lưới TV.*',
    ),
    # UC159-TVV — UI-GAP
    (
        '📷 **[ẢNH-TVCG-UC159-TVV]** Danh sách hợp đồng tư vấn của tư vấn viên. ⏭️ *STILL_BLOCKED-ACCOUNT-MISSING: re-run 2026-05-12 — users1.csv `tvv_01/02/03` đều 401 `ERR-AUTH-LOGIN-01`. Fallback huongcg (CG) nav /hop-dong-tv/danh-sach → redirect dashboard (không có quyền). Không có TVV account → không xác thực được view TVV-self của HĐ TV. Pending dev seed TVV accounts.*',
        '📷 **[ẢNH-TVCG-UC159-TVV]** Danh sách hợp đồng tư vấn của tư vấn viên. ⏭️ *FINAL-SKIP UI-GAP: /hop-dong-tv/danh-sach redirect dashboard với role TVV (verify 2026-05-13). Menu HĐ TV của tôi chưa impl cho TVV. Verify sau dev impl.*',
    ),
    # UC43-CG → OUT-OF-SCOPE-CMS
    (
        '📷 **[ẢNH-TVCG-UC43-CG]** Hồ sơ chuyên gia với 4 thẻ tương tự tư vấn viên. ⏭️ *STILL_BLOCKED-MISSING-UI: re-run 2026-05-12 — users1.csv `cg_01/02/03` đều 401 `ERR-AUTH-LOGIN-01` → ACCOUNT-MISSING. Fallback huongcg login PASS → nav /ho-so-cua-toi → 404 "Trang bạn tìm kiếm không tồn tại". Sidebar CG chỉ có 2 menu (Quản lý đào tạo + Quản lý tư vấn), không có menu Hồ sơ. UI hồ sơ CG/TVV chưa implement.*',
        '📷 **[ẢNH-TVCG-UC43-CG]** Hồ sơ chuyên gia với 4 thẻ tương tự tư vấn viên. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13 + Permission Matrix §3.4.2, CG truy cập qua Chuyên trang Cổng PLQG (Tier 2 VNeID), KHÔNG qua CMS sidebar. /ho-so-cua-toi 404 với CG. NotebookLM verify 2026-05-13.*',
    ),
    # UC48-CG → OUT-OF-SCOPE-CMS
    (
        '📷 **[ẢNH-TVCG-UC48-CG]** Lịch sử các yêu cầu tư vấn chuyên sâu chuyên gia đã làm. ⏭️ *STILL_BLOCKED-MISSING-UI: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau/lich-su → render layout breadcrumb "Lich Su" nhưng main content kẹt loading spinner mãi; network XHR `/api/v1/noi-dung-tu-van-cs/lich-su` trả 404. Endpoint backend Lịch sử TVCS chưa implement.*',
        '📷 **[ẢNH-TVCG-UC48-CG]** Lịch sử các yêu cầu tư vấn chuyên sâu chuyên gia đã làm. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13 + Permission Matrix §3.4.2, CG truy cập TVCS qua Chuyên trang Cổng PLQG (Tier 2 VNeID), KHÔNG qua CMS sidebar. Endpoint /lich-su trả 404 trên CMS. NotebookLM verify 2026-05-13.*',
    ),
    # UC60-CG → OUT-OF-SCOPE-CMS + actor=NHT
    (
        '📷 **[ẢNH-TVCG-UC60-CG]** Chi tiết yêu cầu tư vấn chuyên sâu chờ chuyên gia xác nhận. ⏭️ *STILL_BLOCKED-PERMISSION: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau → 403 page "Bạn không có quyền truy cập trang này. Vai trò hiện tại: CG". Sidebar có hiển thị link "Tư vấn chuyên sâu" nhưng click bị từ chối. Cần BA xác nhận RBAC: CG có quyền R chi tiết TVCS không.*',
        '📷 **[ẢNH-TVCG-UC60-CG]** Chi tiết yêu cầu tư vấn chuyên sâu chờ chuyên gia xác nhận. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13, CG truy cập TVCS qua Chuyên trang Cổng PLQG (Tier 2 VNeID), KHÔNG qua CMS. Actor UC60=NHT, không phải CG. /tv-chuyen-sau trả 403 với CG. NotebookLM verify 2026-05-13.*',
    ),
    # UC65-CG → OUT-OF-SCOPE-CMS + actor=NHT
    (
        '📷 **[ẢNH-TVCG-UC65-CG]** Hộp cập nhật kết quả tư vấn chuyên sâu. ⏭️ *STILL_BLOCKED-PERMISSION: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau → 403 "Vai trò hiện tại: CG" (chặn ngay tại danh sách → không vào được chi tiết → không mở được modal Cập nhật KQ). Cần BA xác nhận RBAC CG.*',
        '📷 **[ẢNH-TVCG-UC65-CG]** Hộp cập nhật kết quả tư vấn chuyên sâu. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13, CG truy cập TVCS qua Chuyên trang Cổng PLQG (Tier 2 VNeID), KHÔNG qua CMS. Actor UC65=NHT, không phải CG. /tv-chuyen-sau trả 403 với CG. NotebookLM verify 2026-05-13.*',
    ),
    # UC147-CG → OUT-OF-SCOPE-CMS + actor=CB NV
    (
        '📷 **[ẢNH-TVCG-UC147-CG]** Trang **Nội dung tư vấn chuyên sâu** với danh sách bản tư vấn. ⏭️ *STILL_BLOCKED-MISSING-UI: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau → 403 page; nav /tv-chuyen-sau/danh-sach → render layout breadcrumb "Danh sách" nhưng main content BLANK (không có toolbar, table, empty state, no XHR fired) — UI list CG chưa implement. Cần BA + Dev xác nhận scope UC147 cho CG.*',
        '📷 **[ẢNH-TVCG-UC147-CG]** Trang **Nội dung tư vấn chuyên sâu** với danh sách bản tư vấn. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13, CG chỉ truy cập qua Chuyên trang Cổng PLQG. Actor UC147=CB NV, CG không phải actor. /tv-chuyen-sau 403 với CG. NotebookLM verify 2026-05-13.*',
    ),
    # UC148-CG → OUT-OF-SCOPE-CMS + actor=CB NV+NHT
    (
        '📷 **[ẢNH-TVCG-UC148-CG]** Trang tìm kiếm với ô từ khoá và bộ lọc. ⏭️ *STILL_BLOCKED-MISSING-UI: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau/tim-kiem → render breadcrumb "Tim Kiem" nhưng main content chỉ có "Không tìm thấy nội dung tư vấn. Quay lại danh sách" (empty state cho chi tiết) — KHÔNG có form từ khoá, KHÔNG có bộ lọc. UI tìm kiếm TVCS chưa implement.*',
        '📷 **[ẢNH-TVCG-UC148-CG]** Trang tìm kiếm với ô từ khoá và bộ lọc. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13, CG chỉ truy cập qua Chuyên trang Cổng PLQG. Actor UC148=CB NV+NHT, CG không phải actor. NotebookLM verify 2026-05-13.*',
    ),
    # UC152-CG → OUT-OF-SCOPE-CMS + actor=CB NV
    (
        '📷 **[ẢNH-TVCG-UC152-CG]** Trang **Tư liệu pháp lý** của một vụ việc. ⏭️ *STILL_BLOCKED-PERMISSION: re-run 2026-05-12 — users1.csv `cg_01/02/03` 401 ACCOUNT-MISSING. Fallback huongcg nav /tv-chuyen-sau → 403 chặn tại danh sách → không vào được chi tiết VV TVCS → không tới tab TLPL. Per memory `feedback_verify_via_ui_not_api_guess.md`: backend TLPL có thể share entity qua filter query nhưng UI gating ngay từ list nên không probe được. Cần BA xác nhận RBAC CG xem tab TLPL của VV TVCS.*',
        '📷 **[ẢNH-TVCG-UC152-CG]** Trang **Tư liệu pháp lý** của một vụ việc. ⏭️ *FINAL-SKIP OUT-OF-SCOPE-CMS: Per BR-AUTH-13, CG chỉ truy cập qua Chuyên trang Cổng PLQG. Actor UC152=CB NV, CG không phải actor. /tv-chuyen-sau 403 với CG. NotebookLM verify 2026-05-13.*',
    ),
]

# CBNV file
CBNV_EDITS = [
    # UC47 — retry FAIL (button missing on Hoàn thành VVs) → DATA/UI-GAP
    (
        '📷 **[ẢNH-CBNV-UC47]** Hộp đánh giá tư vấn viên. ⏭️ *STILL_BLOCKED-r3-2026-05-13: data-still-missing. Seed HDSD-VV-001 (VV HOAN_THANH có TVV được gán) thiếu — VV-HDSD-TVV-001 đang state DANG_XU_LY (chưa hoàn thành), VV-QA-R7-LIFECYCLE-HT (state HOAN_THANH) thì lịch sử phân công rỗng (không có TVV). Modal Đánh giá TVV không kích hoạt được. Cần dev seed thêm 1 VV HOAN_THANH có Lịch sử phân công gồm 1 TVV.*',
        '📷 **[ẢNH-CBNV-UC47]** Hộp đánh giá tư vấn viên. ⏭️ *FINAL-SKIP UI-GAP: Re-run 2026-05-13 với cb_nv_dp_01 trên VV-HDSD-003 (HOAN_THANH + TVV "TVV R11 Verify Mail Fix" assigned) — Accordion Đánh giá chỉ render "Chưa có thông tin", KHÔNG có nút mở modal Đánh giá TVV. UI button Đánh giá TVV chưa impl. Cần dev impl button trong accordion Đánh giá.*',
    ),
    # TCTV — UI-GAP (sidebar menu missing)
    (
        '📷 **[ẢNH-CBNV-TCTV]** Quản lý tổ chức tư vấn. ⏭️ *SKIP: route /to-chuc-tv/danh-sach trả 404 với cb_nv_dp_01 — phải vào qua menu Tổ chức tư vấn từ sidebar.*',
        '📷 **[ẢNH-CBNV-TCTV]** Quản lý tổ chức tư vấn. ⏭️ *FINAL-SKIP UI-GAP: /to-chuc-tv/danh-sach 404 với cb_nv_dp_01 (verify 2026-05-13). Menu "Tổ chức tư vấn" không có trong sidebar role CB NV ĐP. Cần BA xác nhận RBAC + dev impl sidebar entry hoặc gộp vào Mạng lưới TV.*',
    ),
    # UC65 (CBNV) — BLOCKED-BY-BUG NHT 403 (BUG-HDSD-001 STILL_VALID R5)
    (
        '📷 **[ẢNH-CBNV-UC65]** Trang cập nhật kết quả vụ việc. ⏭️ *STILL_BLOCKED: re-run 2026-05-12 với `nht_01` (Phùng Thị NHT An Giang, NHT/DP STP-AG) — account có đủ 7 VV phân công (4 Đang xử lý), permission `cap-nhat-ket-qua_ket_qua_vu_viec` + `update_ket_qua_vu_viec` hiện diện, nhưng FE redirect `/vu-viec/:id` → `/403` cho cả 3 VV thử (DN-002, LIFECYCLE-DXL, LIFECYCLE-CPD) vì backend `GET /api/v1/vu-viecs/:id` trả 403 với role NHT. SRS FR-V.I-15 chỉ định UC65 = SCR-V.I-03 Accordion 6 — màn duy nhất; không có route thay thế. Bug backend chặn UC65, không capture được ảnh. cb_nv_dp_01 trước đó cũng SKIP (không có view UC65).*',
        '📷 **[ẢNH-CBNV-UC65]** Trang cập nhật kết quả vụ việc. ⏭️ *FINAL-SKIP BLOCKED-BY-BUG: BUG-HDSD-001 Critical/P0 STILL_VALID R5 — NHT bị 403 khi GET /api/v1/vu-viecs/:id (FE redirect /403). Không thể chụp Accordion 6 UC65 cho NHT. Re-run sau khi dev fix backend permission cho role NHT.*',
    ),
    # UC73 — UI-GAP
    (
        '📷 **[ẢNH-CBNV-UC73]** Danh sách hồ sơ thanh toán. ⏭️ *SKIP: menu Hồ sơ thanh toán riêng chưa thấy với cb_nv_dp_01 — có thể gộp trong Chi trả chi phí.*',
        '📷 **[ẢNH-CBNV-UC73]** Danh sách hồ sơ thanh toán. ⏭️ *FINAL-SKIP UI-GAP: Menu Hồ sơ thanh toán riêng chưa có (verify 2026-05-13 với cb_nv_dp_01). Có thể gộp trong Chi trả chi phí. Cần BA xác nhận tách trang hay gộp.*',
    ),
    # UC152 (CBNV) — retry FAIL (env không có VV DANG_TU_VAN_CS) → DATA-MISSING
    (
        '📷 **[ẢNH-CBNV-UC152]** Tư liệu pháp lý của một vụ việc. ⏭️ *STILL_BLOCKED-r3-2026-05-13: data-still-missing. Sau seed STP-AG, các VV chi tiết của cb_nv_dp_01 chỉ có accordion Tài liệu đính kèm + Phê duyệt + Đánh giá + HĐ tư vấn liên kết — KHÔNG có accordion/thẻ "Tư liệu pháp lý". Thẻ TLPL chỉ hiện khi VV ở state DANG_TU_VAN_CS (Tư vấn chuyên sâu), env hiện không có VV nào ở state này thuộc scope cb_nv_dp_01. Cần dev seed 1 VV TVCS có ≥1 TLPL.*',
        '📷 **[ẢNH-CBNV-UC152]** Tư liệu pháp lý của một vụ việc. ⏭️ *FINAL-SKIP DATA-MISSING: Re-run 2026-05-13 — env 19 VV scope cb_nv_dp_01 không có VV nào state DANG_TU_VAN_CS. Tab TLPL chỉ hiện khi VV ở state này. Cần dev seed 1 VV TVCS có ≥1 TLPL.*',
    ),
    # UC159 (CBNV) — UI-GAP
    (
        '📷 **[ẢNH-CBNV-UC159]** Quản lý hợp đồng tư vấn. ⏭️ *SKIP: route /hop-dong-tv/danh-sach redirect dashboard với cb_nv_dp_01 — menu Hợp đồng tư vấn không có trong sidebar.*',
        '📷 **[ẢNH-CBNV-UC159]** Quản lý hợp đồng tư vấn. ⏭️ *FINAL-SKIP UI-GAP: /hop-dong-tv/danh-sach redirect dashboard với cb_nv_dp_01 (verify 2026-05-13). Menu Hợp đồng tư vấn không có trong sidebar role CB NV ĐP. Cần BA xác nhận RBAC.*',
    ),
]

# QTHT file
QTHT_EDITS = [
    # VIII26 — AUTOMATION-LIMIT (cần email token)
    (
        '📷 **[ẢNH-QTHT-VIII26]** Màn hình **Đặt lại mật khẩu** sau khi bấm liên kết trong thư. ⏭️ *SKIP: cần token đặt lại mật khẩu trong email — không reproduce được trong môi trường automation.*',
        '📷 **[ẢNH-QTHT-VIII26]** Màn hình **Đặt lại mật khẩu** sau khi bấm liên kết trong thư. ⏭️ *FINAL-SKIP AUTOMATION-LIMIT: Cần token reset password từ email link. Chrome DevTools MCP không truy cập MailHog API tự động được. Cần dev mở API endpoint hoặc QA chụp manual. Ref: BUG-HDSD spec mục E.*',
    ),
    # UC114 — UI-GAP-BA-PENDING
    (
        '📷 **[ẢNH-QTHT-UC114]** Trang gán phạm vi dữ liệu cho tài khoản. ⏭️ *SKIP: UI chưa có trang gán phạm vi dữ liệu riêng — phân quyền hiện làm qua gán Vai trò.*',
        '📷 **[ẢNH-QTHT-UC114]** Trang gán phạm vi dữ liệu cho tài khoản. ⏭️ *FINAL-SKIP UI-GAP-BA-PENDING: Trang gán phạm vi DL riêng chưa có. Phân quyền hiện làm qua gán Vai trò. BA chưa xác nhận tách trang riêng hay giữ gộp.*',
    ),
    # UC115 — UI-GAP-BA-PENDING
    (
        '📷 **[ẢNH-QTHT-UC115]** Cây quyền chức năng theo nhóm chức năng (Hỏi đáp, Đào tạo, Vụ việc, …). ⏭️ *SKIP: UI chưa có cây quyền chức năng riêng — quyền quản lý qua trang Vai trò.*',
        '📷 **[ẢNH-QTHT-UC115]** Cây quyền chức năng theo nhóm chức năng (Hỏi đáp, Đào tạo, Vụ việc, …). ⏭️ *FINAL-SKIP UI-GAP-BA-PENDING: Cây quyền chức năng riêng chưa có. Quyền quản lý qua trang Vai trò. BA chưa xác nhận tách hay gộp.*',
    ),
]

def apply_edits(path, edits):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    orig_len = len(content)
    applied = 0
    not_found = []
    for old, new in edits:
        if old in content:
            # Ensure unique
            count = content.count(old)
            if count != 1:
                print(f"WARN multi-match ({count}x): {old[:80]}...", file=sys.stderr)
            content = content.replace(old, new, 1)
            applied += 1
        else:
            not_found.append(old[:120])
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    new_len = len(content)
    return applied, not_found, orig_len, new_len

def main():
    print("=== TVCG file ===")
    a, nf, ol, nl = apply_edits(os.path.join(ROOT, "huong-dan-mang-luoi-tu-van.md"), TVCG_EDITS)
    print(f"Applied {a}/{len(TVCG_EDITS)} edits. Length: {ol} -> {nl} (Δ={nl-ol})")
    for n in nf: print(f"  NOT FOUND: {n}")

    print("\n=== CBNV file ===")
    a, nf, ol, nl = apply_edits(os.path.join(ROOT, "huong-dan-can-bo-nghiep-vu-va-nguoi-ho-tro.md"), CBNV_EDITS)
    print(f"Applied {a}/{len(CBNV_EDITS)} edits. Length: {ol} -> {nl} (Δ={nl-ol})")
    for n in nf: print(f"  NOT FOUND: {n}")

    print("\n=== QTHT file ===")
    a, nf, ol, nl = apply_edits(os.path.join(ROOT, "huong-dan-qtht.md"), QTHT_EDITS)
    print(f"Applied {a}/{len(QTHT_EDITS)} edits. Length: {ol} -> {nl} (Δ={nl-ol})")
    for n in nf: print(f"  NOT FOUND: {n}")

if __name__ == "__main__":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')
    main()
