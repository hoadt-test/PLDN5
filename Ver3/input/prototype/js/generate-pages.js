#!/usr/bin/env node
/* ================================================================
   GENERATE ALL SKELETON PAGES
   Creates Tier 2 skeleton pages for all modules
   ================================================================ */

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');

function skeleton(title, breadcrumb, icon, desc, ucRefs, filepath) {
  // Determine depth from filepath, not breadcrumb
  const depth = filepath.includes('/') ? '../' : '';
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — PM HTPLDN</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${depth}css/design-system.css">
  <link rel="stylesheet" href="${depth}css/layout.css">
  <link rel="stylesheet" href="${depth}css/components.css">
  <script src="${depth}js/shell.js" defer></script>
  <script src="${depth}js/app.js" defer></script>
</head>
<body>
  <div class="viewport-warning"><span class="icon">🖥️</span><div class="message">Yêu cầu ≥ 1024px</div></div>
  <div class="app-shell">
    <aside class="sidebar" data-shell></aside>
    <header class="topbar" data-shell></header>
    <main class="content" id="main-content">
      <nav class="breadcrumb">
        <a href="${depth}dashboard.html">Tổng quan</a>
        ${breadcrumb.map((b, i) => i < breadcrumb.length - 1 
          ? `<span class="separator">›</span><a href="#">${b}</a>` 
          : `<span class="separator">›</span><span class="current">${b}</span>`).join('')}
      </nav>
      <div class="page-header">
        <h1 class="page-title">${title}</h1>
        <div class="page-actions">
          <button class="btn btn-primary">+ Thêm mới</button>
        </div>
      </div>
      <div class="skeleton-page">
        <div class="placeholder-block">
          <div class="ph-icon">${icon}</div>
          <div class="ph-title">${title}</div>
          <div class="ph-desc">${desc}</div>
          <div class="ph-desc" style="font-size: 11px; margin-top: 8px; color: var(--color-text-disabled);">UC: ${ucRefs}</div>
        </div>
      </div>
    </main>
  </div>
</body>
</html>`;
}

const pages = [
  // Hỏi đáp
  ['hoi-dap/chi-tiet.html', 'Chi tiết Hỏi đáp', ['Hỏi đáp PL', 'Chi tiết'], '📝', 'Form chi tiết + Timeline trạng thái + Phản hồi', 'UC12,13,16'],
  ['hoi-dap/phe-duyet.html', 'Phê duyệt Hỏi đáp', ['Hỏi đáp PL', 'Phê duyệt'], '✅', 'Phê duyệt hàng loạt (Batch Approval Flow)', 'UC17'],
  ['hoi-dap/da-xu-ly.html', 'Hỏi đáp Đã xử lý', ['Hỏi đáp PL', 'Đã xử lý'], '📋', 'Danh sách hỏi đáp đã hoàn thành + công khai', 'UC18,19'],
  ['hoi-dap/cau-hinh.html', 'Cấu hình Phân công', ['Hỏi đáp PL', 'Cấu hình'], '⚙️', 'Lĩnh vực ↔ Cán bộ + Mẫu phản hồi', 'UC(mới)'],
  
  // Vụ việc
  ['vu-viec/danh-sach.html', 'DS Hồ sơ Vụ việc HTPL', ['Vụ việc HTPL'], '📋', 'Danh sách hồ sơ vụ việc + SLA indicators (P-01)', 'UC51,57,58'],
  ['vu-viec/chi-tiet.html', 'Chi tiết Vụ việc', ['Vụ việc HTPL', 'Chi tiết'], '📝', 'Chi tiết vụ việc + Timeline + Multi-section (P-02)', 'UC54,56,65,66'],
  ['vu-viec/phan-cong.html', 'Phân công NHT/TVV', ['Vụ việc HTPL', 'Phân công'], '👥', 'Modal gợi ý NHT/TVV theo NĐ55 (ưu tiên)', 'UC59,60'],
  ['vu-viec/phe-duyet.html', 'Phê duyệt Vụ việc', ['Vụ việc HTPL', 'Phê duyệt'], '✅', 'Approval Flow (P-03)', 'UC61,63'],
  ['vu-viec/danh-gia.html', 'Đánh giá Kết quả VV', ['Vụ việc HTPL', 'Đánh giá'], '⭐', 'Rating + Comment form', 'UC67'],
  ['vu-viec/thiet-lap.html', 'Thiết lập Quy trình', ['Vụ việc HTPL', 'Thiết lập'], '⚙️', 'Cấu hình quy trình hỗ trợ', 'UC(mới)'],
  
  // Chi trả
  ['chi-tra/danh-sach.html', 'DS Hồ sơ Chi trả', ['Chi trả CP'], '💰', 'Danh sách hồ sơ đề nghị chi trả (P-01)', 'UC69'],
  ['chi-tra/kiem-tra.html', 'Kiểm tra Hồ sơ', ['Chi trả CP', 'Kiểm tra'], '🔍', 'Detail + Scoring mức trần DN', 'UC70,72'],
  ['chi-tra/tham-dinh.html', 'Thẩm định HS Thanh toán', ['Chi trả CP', 'Thẩm định'], '📊', 'Detail + Checklist', 'UC73,76'],
  ['chi-tra/phe-duyet.html', 'Phê duyệt Chi trả', ['Chi trả CP', 'Phê duyệt'], '✅', 'Approval (P-03) + Số tiền', 'UC78,79'],
  ['chi-tra/ket-qua.html', 'Kết quả Xử lý', ['Chi trả CP', 'Kết quả'], '📋', 'Detail read-only', 'UC80'],
  
  // Doanh nghiệp
  ['doanh-nghiep/danh-sach.html', 'DS Doanh nghiệp DNNVV', ['Doanh nghiệp'], '🏢', 'Danh sách DN + Liên kết VV (P-01)', 'UC81,82'],
  ['doanh-nghiep/import.html', 'Import DN từ Excel', ['Doanh nghiệp', 'Import'], '📥', 'Upload + Validate + Preview', 'UC(mới)'],
  
  // Đào tạo
  ['dao-tao/danh-sach.html', 'DS Chương trình ĐT', ['Đào tạo'], '📚', 'Nested list: CTĐT → Khóa học (P-01)', 'UC20,21'],
  ['dao-tao/chi-tiet.html', 'Chi tiết CTĐT / Khóa học', ['Đào tạo', 'Chi tiết'], '📝', 'Form (P-02) + Tabs (Thông tin, HV, BG, KQ)', 'UC20,22,23'],
  ['dao-tao/tai-lieu.html', 'Kho Tài liệu / Bài giảng', ['Đào tạo', 'Tài liệu'], '📁', 'File Management + Preview', 'UC26,27'],
  ['dao-tao/ngan-hang-ch.html', 'Ngân hàng Câu hỏi KT', ['Đào tạo', 'Ngân hàng CQ'], '❓', 'List + Tag filter', 'UC28,29'],
  ['dao-tao/de-kiem-tra.html', 'Quản lý Đề Kiểm tra', ['Đào tạo', 'Đề KT'], '📝', 'Form + Liên kết ngân hàng CQ', 'UC(mới)'],
  ['dao-tao/giang-vien.html', 'Quản lý Giảng viên', ['Đào tạo', 'Giảng viên'], '👨‍🏫', 'List (P-01)', 'UC30,31'],
  ['dao-tao/ke-hoach.html', 'Kế hoạch & Phê duyệt ĐT', ['Đào tạo', 'Kế hoạch'], '📅', 'Form + Approval (P-03)', 'UC32-35'],
  ['dao-tao/ket-qua.html', 'Kết quả & Chứng nhận', ['Đào tạo', 'Kết quả'], '🎓', 'Table + Import + Cert', 'UC24,25,36-38'],
  
  // TVV
  ['tu-van-vien/danh-sach.html', 'DS Tư vấn viên / CG', ['CG/TVV'], '👤', 'Multi-tab list (Hoạt động/Tạm dừng/Mới)', 'UC39,40'],
  ['tu-van-vien/ho-so.html', 'Hồ sơ TVV Chi tiết', ['CG/TVV', 'Hồ sơ'], '📋', 'Multi-tab (Hồ sơ/Năng lực/Lịch sử/ĐG)', 'UC41-43,48,49'],
  ['tu-van-vien/tham-dinh.html', 'Thẩm định Hồ sơ TVV', ['CG/TVV', 'Thẩm định'], '🔍', 'Checklist + Scoring', 'UC44'],
  ['tu-van-vien/phe-duyet.html', 'Phê duyệt TVV', ['CG/TVV', 'Phê duyệt'], '✅', 'Approval (P-03) + Công khai MLTV', 'UC45,46'],
  ['tu-van-vien/danh-gia.html', 'Đánh giá TVV', ['CG/TVV', 'Đánh giá'], '⭐', 'Rating (sao + nhận xét)', 'UC47,50'],
  
  // Đánh giá HQ
  ['danh-gia/danh-sach.html', 'DS Đợt Đánh giá', ['Đánh giá HQ'], '📈', 'List đợt đánh giá (P-01)', 'UC83'],
  ['danh-gia/chi-tiet.html', 'Chi tiết Đợt ĐG', ['Đánh giá HQ', 'Chi tiết'], '📝', 'Form + Phân công + Approval', 'UC83-86'],
  ['danh-gia/thuc-hien.html', 'Thực hiện Đánh giá', ['Đánh giá HQ', 'Thực hiện'], '📊', 'Checklist VV + Scoring form', 'UC87,88'],
  ['danh-gia/bao-cao.html', 'Báo cáo Đánh giá', ['Đánh giá HQ', 'Báo cáo'], '📋', 'Report + Approval (P-03)', 'UC89-91'],
  
  // Biểu mẫu
  ['bieu-mau/thu-muc.html', 'Thư mục Biểu mẫu', ['Biểu mẫu / HĐ'], '📂', 'Tree List + Actions', 'UC92-94'],
  ['bieu-mau/danh-sach.html', 'DS Biểu mẫu', ['Biểu mẫu / HĐ', 'Biểu mẫu'], '📄', 'File Management + Import', 'UC95-97'],
  ['bieu-mau/hop-dong.html', 'Hợp đồng Tư vấn', ['Biểu mẫu / HĐ', 'HĐ'], '📑', 'List + Detail + Mốc tiến độ', 'UC163'],
  
  // Quản trị
  ['quan-tri/danh-muc.html', 'Quản lý Danh mục', ['Quản trị'], '⚙️', '15 danh mục hệ thống (Tab sidebar)', 'UC99-111,116-117'],
  ['quan-tri/sla.html', 'Cấu hình SLA', ['Quản trị', 'SLA'], '⏱️', 'Config form thời hạn xử lý', 'UC108'],
  ['quan-tri/tai-khoan.html', 'Quản lý Tài khoản', ['Quản trị', 'Tài khoản'], '👥', 'List + Detail + Gán vai trò', 'UC112,113'],
  ['quan-tri/phan-quyen.html', 'Phân quyền', ['Quản trị', 'Phân quyền'], '🔐', 'Matrix (Role × Function) checkbox', 'UC114,115'],
  
  // TV Chuyên sâu
  ['tu-van-chuyen-sau/danh-sach.html', 'DS TV Chuyên sâu', ['TV Chuyên sâu'], '🔍', 'List nội dung tư vấn CG (P-01)', 'UC147,148'],
  ['tu-van-chuyen-sau/chi-tiet.html', 'Chi tiết TV Chuyên sâu', ['TV Chuyên sâu', 'Chi tiết'], '📝', 'Detail + Files + Đánh giá', 'UC147'],
  ['tu-van-chuyen-sau/ho-so-pl.html', 'Hồ sơ PL Doanh nghiệp', ['TV Chuyên sâu', 'Hồ sơ PL'], '📋', 'List + Detail + Bảo mật', 'UC150'],
  
  // TV Nhanh
  ['tu-van-nhanh/kho-cau-hoi.html', 'Kho Câu hỏi Q&A', ['TV Nhanh'], '⚡', 'List Q&A + 3 nguồn bổ sung', 'UC158'],
  ['tu-van-nhanh/tu-van.html', 'Quản lý TV Nhanh', ['TV Nhanh', 'Tư vấn'], '💬', 'Chat + Gợi ý TOP 5', 'UC159'],
  
  // CT HTPLDN
  ['chuong-trinh/danh-sach.html', 'DS Chương trình HTPL', ['CT HTPLDN'], '📑', 'List chương trình (P-01)', 'UC164,165'],
  ['chuong-trinh/chi-tiet.html', 'Chi tiết CT HTPL', ['CT HTPLDN', 'Chi tiết'], '📝', 'Detail + Approval + Công bố', 'UC166-168'],
  ['chuong-trinh/dot-bao-cao.html', 'Đợt Báo cáo CT', ['CT HTPLDN', 'Đợt BC'], '📊', 'BC form + Approval + TW tổng hợp', 'UC195,196,169-172'],
];

// Create report page separately (special template)
const reportPage = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Báo cáo Thống kê — PM HTPLDN</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/design-system.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <script src="js/shell.js" defer></script>
  <script src="js/app.js" defer></script>
</head>
<body>
  <div class="viewport-warning"><span class="icon">🖥️</span><div class="message">Yêu cầu ≥ 1024px</div></div>
  <div class="app-shell">
    <aside class="sidebar" data-shell></aside>
    <header class="topbar" data-shell></header>
    <main class="content">
      <nav class="breadcrumb">
        <a href="dashboard.html">Tổng quan</a>
        <span class="separator">›</span>
        <span class="current">Báo cáo Thống kê</span>
      </nav>
      <div class="page-header">
        <h1 class="page-title">Trung tâm Báo cáo Thống kê</h1>
        <div class="page-actions">
          <button class="btn btn-secondary">📥 Xuất Excel</button>
          <button class="btn btn-secondary">📄 Xuất Word</button>
        </div>
      </div>
      <div class="card" style="margin-bottom: 24px;">
        <div class="card-body">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Nhóm báo cáo</label>
              <select class="form-control">
                <option>BC Hỏi đáp/Vướng mắc (FR-IX-01 → IX-03)</option>
                <option>BC Đào tạo/Bồi dưỡng (FR-IX-04 → IX-08)</option>
                <option>BC Tư vấn viên/CG (FR-IX-09 → IX-11)</option>
                <option>BC Vụ việc HTPL (FR-IX-12 → IX-14)</option>
                <option>BC Chi trả (FR-IX-15 → IX-17)</option>
                <option>BC Đánh giá HQ (FR-IX-18 → IX-20)</option>
                <option>BC Tổng hợp (FR-IX-21 → IX-23)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Kỳ báo cáo</label>
              <select class="form-control">
                <option>Tháng</option><option>Quý</option><option>Năm</option><option>Khoảng thời gian</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Từ ngày</label>
              <input type="date" class="form-control" value="2026-01-01">
            </div>
            <div class="form-group">
              <label class="form-label">Đến ngày</label>
              <input type="date" class="form-control" value="2026-04-03">
            </div>
          </div>
          <button class="btn btn-primary">📊 Tạo báo cáo</button>
        </div>
      </div>
      <div class="skeleton-page">
        <div class="placeholder-block">
          <div class="ph-icon">📉</div>
          <div class="ph-title">Kết quả Báo cáo</div>
          <div class="ph-desc">Chọn nhóm báo cáo + kỳ + đơn vị rồi nhấn "Tạo báo cáo"<br>23 mẫu báo cáo (UC120-142) theo TT17/2025/TT-BTP</div>
        </div>
      </div>
    </main>
  </div>
</body>
</html>`;

// Self-registration page
const registerPage = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Đăng ký Tài khoản — PM HTPLDN</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/design-system.css">
  <link rel="stylesheet" href="css/components.css">
  <script src="js/app.js" defer></script>
</head>
<body>
  <div class="login-page">
    <div class="login-card" style="max-width: 520px;">
      <div class="login-logo">⚖️</div>
      <h1 class="login-title">Đăng ký Tài khoản</h1>
      <p class="login-subtitle">Dành cho NHT / TVV / CG — Self-registration (UC191)</p>
      <form style="text-align:left;">
        <div class="form-row">
          <div class="form-group"><label class="form-label">Họ tên <span class="required">*</span></label><input class="form-control" placeholder="Nguyễn Văn A"></div>
          <div class="form-group"><label class="form-label">Email <span class="required">*</span></label><input class="form-control" type="email" placeholder="email@example.com"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Số CCCD <span class="required">*</span></label><input class="form-control" placeholder="0xxxxxxxxxx"></div>
          <div class="form-group"><label class="form-label">SĐT <span class="required">*</span></label><input class="form-control" placeholder="0xxx xxx xxx"></div>
        </div>
        <div class="form-group"><label class="form-label">Vai trò đăng ký <span class="required">*</span></label>
          <select class="form-control"><option>Người hỗ trợ (NHT)</option><option>Tư vấn viên (TVV)</option><option>Chuyên gia (CG)</option></select>
        </div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Mật khẩu <span class="required">*</span></label><input class="form-control" type="password" placeholder="≥8 ký tự, chữ hoa+thường+số"></div>
          <div class="form-group"><label class="form-label">Xác nhận MK <span class="required">*</span></label><input class="form-control" type="password" placeholder="Nhập lại mật khẩu"></div>
        </div>
        <button type="button" class="btn btn-primary btn-lg w-full" style="margin-top:12px;" onclick="alert('Đăng ký thành công! Email kích hoạt đã được gửi.')">Đăng ký</button>
      </form>
      <p style="margin-top:16px; font-size:13px;">Đã có tài khoản? <a href="login.html">Đăng nhập</a></p>
      <div class="login-footer">© 2026 Cục Bổ trợ Tư pháp — Bộ Tư pháp</div>
    </div>
  </div>
</body>
</html>`;

// Generate all pages
let created = 0;
pages.forEach(([filepath, title, breadcrumb, icon, desc, ucRefs]) => {
  const fullPath = path.join(BASE, filepath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  // Always overwrite to apply path fixes
  fs.writeFileSync(fullPath, skeleton(title, breadcrumb, icon, desc, ucRefs, filepath));
  created++;
  console.log(`✓ ${filepath}`);
});

// Report page
const rpPath = path.join(BASE, 'bao-cao.html');
if (!fs.existsSync(rpPath)) {
  fs.writeFileSync(rpPath, reportPage);
  created++;
  console.log('✓ bao-cao.html');
}

// Register page
const regPath = path.join(BASE, 'register.html');
if (!fs.existsSync(regPath)) {
  fs.writeFileSync(regPath, registerPage);
  created++;
  console.log('✓ register.html');
}

console.log(`\n✅ Created ${created} pages`);
