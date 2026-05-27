/* ================================================================
   SHELL.JS — Shared UI Shell Generator
   Spec §A.1: Shell Layout + Sidebar Sub-menu, Flyout, Notification
   Professional monochrome SVG icons for government software.
   ================================================================ */

const Shell = {
  /* SVG Icon Library — Monochrome, consistent 20x20 viewbox */
  icons: {
    dashboard: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="7" height="8" rx="1.5"/><rect x="11" y="2" width="7" height="5" rx="1.5"/><rect x="11" y="9" width="7" height="9" rx="1.5"/><rect x="2" y="12" width="7" height="6" rx="1.5"/></svg>',
    question: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8"/><path d="M7.5 7.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5"/><circle cx="10" cy="14.5" r="0.5" fill="currentColor"/></svg>',
    casefile: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3h8l4 4v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M12 3v4h4"/><line x1="6" y1="10" x2="14" y2="10"/><line x1="6" y1="13" x2="11" y2="13"/></svg>',
    money: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="16" height="12" rx="2"/><circle cx="10" cy="10" r="3"/><line x1="5" y1="10" x2="5" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/></svg>',
    building: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2" width="14" height="16" rx="1.5"/><rect x="6" y="5" width="3" height="2.5" rx="0.5"/><rect x="11" y="5" width="3" height="2.5" rx="0.5"/><rect x="6" y="9.5" width="3" height="2.5" rx="0.5"/><rect x="11" y="9.5" width="3" height="2.5" rx="0.5"/><path d="M8 14v4h4v-4"/></svg>',
    education: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3L2 7.5l8 4.5 8-4.5L10 3z"/><path d="M5 9.3v4.2c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5V9.3"/><line x1="18" y1="7.5" x2="18" y2="13"/></svg>',
    user: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="7" r="3.5"/><path d="M3 17.5c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5"/></svg>',
    search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="9" r="5.5"/><line x1="13" y1="13" x2="17" y2="17"/></svg>',
    lightning: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 2L5 11h5l-1 7 6-9h-5l1-7z"/></svg>',
    chart: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="2 15 6 9 10 12 14 5 18 8"/><line x1="2" y1="18" x2="18" y2="18"/></svg>',
    program: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2" width="14" height="16" rx="1.5"/><line x1="3" y1="6" x2="17" y2="6"/><line x1="7" y1="2" x2="7" y2="6"/><line x1="6" y1="10" x2="14" y2="10"/><line x1="6" y1="13" x2="11" y2="13"/></svg>',
    template: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><line x1="3" y1="7" x2="17" y2="7"/><line x1="8" y1="7" x2="8" y2="17"/></svg>',
    report: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3h8l4 4v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M12 3v4h4"/><rect x="6" y="10" width="2" height="5"/><rect x="9" y="8" width="2" height="7"/><rect x="12" y="11" width="2" height="4"/></svg>',
    settings: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="3"/><path d="M10 1.5v2M10 16.5v2M18.5 10h-2M3.5 10h-2M16 4l-1.4 1.4M5.4 14.6L4 16M16 16l-1.4-1.4M5.4 5.4L4 4"/></svg>',
    contract: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M7 8h6M7 11h4"/><path d="M11 13l1.5 2 2.5-3"/></svg>',
    scale: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="10" y1="2" x2="10" y2="18"/><line x1="3" y1="5" x2="17" y2="5"/><path d="M3 5l2 7h0a3 3 0 0 0 6 0h0l-2-7"/><path d="M11 5l2 7h0a3 3 0 0 0 6 0h0l-2-7"/><line x1="7" y1="18" x2="13" y2="18"/></svg>',
    bell: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2a5 5 0 0 0-5 5c0 4-2 5-2 5h14s-2-1-2-5a5 5 0 0 0-5-5z"/><path d="M8.5 15a1.5 1.5 0 0 0 3 0"/></svg>',
    menu: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="5" x2="17" y2="5"/><line x1="3" y1="10" x2="17" y2="10"/><line x1="3" y1="15" x2="17" y2="15"/></svg>',
  },

  /* Calculate prefix — use absolute paths for both local and Vercel */
  getPrefix() {
    return '/';
  },

  /* Get current folder and page for active state */
  getCurrentFolder() {
    const loc = window.location.pathname;
    const parts = loc.split('/').filter(Boolean);
    // For files directly in root (e.g. dashboard.html), return ''
    if (parts.length < 2) return '';
    // Return the folder name (second to last segment)
    return parts[parts.length - 2];
  },

  /* Navigation structure v2.1 (§A.1.2) — 13 cấp 1, 16 cấp 2 */
  getNavStructure() {
    return [
      /* 1. Tổng quan — click thẳng */
      { icon: 'dashboard', label: 'Tổng quan', href: 'dashboard.html', folder: '' },
      /* 2. QL hỏi đáp pháp lý — click thẳng */
      { icon: 'question', label: 'Quản lý hỏi đáp pháp lý', href: 'hoi-dap/danh-sach.html', folder: 'hoi-dap' },
      /* 3. QL đào tạo, tập huấn — accordion ▼ 4 sub */
      { icon: 'education', label: 'Quản lý đào tạo, tập huấn', folder: 'dao-tao', subs: [
        { label: 'Chương trình đào tạo', href: 'dao-tao/danh-sach.html' },
        { label: 'Khóa học', href: 'dao-tao/khoa-hoc.html' },
        { label: 'Ngân hàng câu hỏi', href: 'dao-tao/ngan-hang-cau-hoi.html' },
        { label: 'Giảng viên', href: 'dao-tao/giang-vien.html' },
      ]},
      /* 4. QL chuyên gia / tư vấn viên — click thẳng */
      { icon: 'user', label: 'Quản lý chuyên gia / tư vấn viên', href: 'tu-van-vien/danh-sach.html', folder: 'tu-van-vien' },
      /* 5. QL vụ việc hỗ trợ pháp lý — click thẳng */
      { icon: 'casefile', label: 'Quản lý vụ việc hỗ trợ pháp lý', href: 'vu-viec/danh-sach.html', folder: 'vu-viec' },
      /* 6. QL chi trả chi phí — click thẳng */
      { icon: 'money', label: 'Quản lý chi trả chi phí', href: 'chi-tra/danh-sach.html', folder: 'chi-tra' },
      /* 7. QL doanh nghiệp được hỗ trợ — click thẳng */
      { icon: 'building', label: 'Quản lý doanh nghiệp được hỗ trợ', href: 'doanh-nghiep/danh-sach.html', folder: 'doanh-nghiep' },
      /* 8. Đánh giá hiệu quả hỗ trợ pháp lý — click thẳng */
      { icon: 'chart', label: 'Đánh giá hiệu quả hỗ trợ pháp lý', href: 'danh-gia/danh-sach.html', folder: 'danh-gia' },
      /* 9. QL thư viện biểu mẫu — click thẳng */
      { icon: 'template', label: 'Quản lý thư viện biểu mẫu', href: 'bieu-mau/thu-muc.html', folder: 'bieu-mau' },
      /* 10. QL tư vấn — accordion ▼ 2 sub */
      { icon: 'search', label: 'Quản lý tư vấn', folder: 'tu-van', subs: [
        { label: 'Tư vấn chuyên sâu', href: 'tu-van-chuyen-sau/danh-sach.html' },
        { label: 'Tư vấn nhanh', href: 'tu-van-nhanh/kho-cau-hoi.html' },
      ]},
      /* 11. QL chương trình hỗ trợ pháp lý doanh nghiệp — click thẳng */
      { icon: 'program', label: 'Quản lý chương trình hỗ trợ pháp lý doanh nghiệp', href: 'chuong-trinh/danh-sach.html', folder: 'chuong-trinh' },
      /* 12. Báo cáo thống kê — accordion ▼ 6 sub */
      { icon: 'report', label: 'Báo cáo thống kê', folder: 'bao-cao', subs: [
        { label: 'Báo cáo hỏi đáp pháp lý', href: 'bao-cao/hoi-dap.html' },
        { label: 'Báo cáo vụ việc hỗ trợ pháp lý', href: 'bao-cao/vu-viec.html' },
        { label: 'Báo cáo đào tạo, tập huấn', href: 'bao-cao/dao-tao.html' },
        { label: 'Báo cáo chuyên gia/tư vấn viên & đánh giá', href: 'bao-cao/cg-tvv.html' },
        { label: 'Báo cáo chi phí hỗ trợ', href: 'bao-cao/chi-phi.html' },
        { label: 'Báo cáo chương trình hỗ trợ pháp lý doanh nghiệp', href: 'bao-cao/chuong-trinh.html' },
      ]},
      /* 13. Quản trị hệ thống — accordion ▼ 4 sub */
      { icon: 'settings', label: 'Quản trị hệ thống', folder: 'quan-tri', subs: [
        { label: 'Danh mục dùng chung', href: 'quan-tri/danh-muc.html' },
        { label: 'Cấu hình hệ thống', href: 'quan-tri/cau-hinh.html' },
        { label: 'Tài khoản & phân quyền', href: 'quan-tri/tai-khoan.html' },
        { label: 'Nhật ký hệ thống', href: 'quan-tri/nhat-ky.html' },
      ]},
    ];
  },

  /* Generate sidebar HTML with hierarchical menu (§A.1.2) */
  sidebar() {
    const prefix = this.getPrefix();
    const currentFolder = this.getCurrentFolder();
    const loc = window.location.pathname;
    const navItems = this.getNavStructure();

    let html = `<div class="sidebar-header">
      <div class="logo">${this.icons.scale}</div>
      <div class="brand">Hỗ trợ pháp lý doanh nghiệp<br><span class="brand-sub">Bộ Tư pháp</span></div>
    </div><nav class="sidebar-nav">`;

    navItems.forEach(item => {
      if (item.subs) {
        // Menu cấp 1 accordion (§A.1.2: 4 nhóm accordion)
        // Check if any sub-item's href folder matches current folder
        const isExpanded = item.subs.some(sub => {
          const subFolder = sub.href.split('/')[0];
          return subFolder === currentFolder || currentFolder.startsWith(subFolder);
        });
        const iconSvg = this.icons[item.icon] || '';
        html += `<a href="javascript:void(0)" class="nav-item nav-parent${isExpanded ? ' active expanded' : ''}" title="${item.label}" data-folder="${item.folder}">
          <span class="nav-icon">${iconSvg}</span>
          <span class="label">${item.label}</span>
          <span class="chevron">▶</span>
        </a>
        <div class="nav-subitems"${isExpanded ? ' style="display:flex"' : ''}>`;
        item.subs.forEach(sub => {
          const subHref = prefix + sub.href;
          const subFolder = sub.href.split('/')[0];
          const subActive = (subFolder === currentFolder || loc.includes(sub.href)) ? ' active' : '';
          html += `<a href="${subHref}" class="nav-subitem${subActive}" title="${sub.label}">${sub.label}</a>`;
        });
        html += '</div>';
      } else {
        // Menu cấp 1 click thẳng (§A.1.2: 9 items)
        const href = prefix + item.href;
        const iconSvg = this.icons[item.icon] || '';
        let active = '';
        if (item.folder && item.folder === currentFolder) {
          active = ' active';
        } else if (!item.folder && loc.includes(item.href.replace('.html', ''))) {
          active = ' active';
        }
        html += `<a href="${href}" class="nav-item${active}" title="${item.label}">
          <span class="nav-icon">${iconSvg}</span>
          <span class="label">${item.label}</span>
        </a>`;
      }
    });
    html += '</nav>';
    return html;
  },

  /* Generate topbar HTML (§A.1.1) */
  topbar() {
    return `
      <button class="topbar-toggle" aria-label="Thu gọn menu">${this.icons.menu}</button>
      <span class="topbar-unit">Bộ Tư pháp — Cục BLDS&kiểm tra</span>
      <div class="topbar-spacer"></div>
      <div class="topbar-actions">
        <div class="topbar-notification-wrapper" style="position:relative;">
          <button class="topbar-btn topbar-notification-btn" aria-label="Thông báo">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M10 2a5 5 0 0 0-5 5c0 4-2 5-2 5h14s-2-1-2-5a5 5 0 0 0-5-5z"/><path d="M8.5 15a1.5 1.5 0 0 0 3 0"/></svg>
            <span class="notification-badge">5</span>
          </button>
          <div class="notification-dropdown">
            <div class="notification-dropdown-header">Thông báo</div>
            <div class="notification-item">
              <span class="notification-dot" style="background:var(--color-info)"></span>
              <div class="notification-text">Hỏi đáp mới #HD-20260403-015 cần tiếp nhận<div class="notification-time">5 phút trước</div></div>
            </div>
            <div class="notification-item">
              <span class="notification-dot" style="background:var(--color-warning)"></span>
              <div class="notification-text">Vụ việc #VV-2026-042 sắp hết hạn xử lý<div class="notification-time">15 phút trước</div></div>
            </div>
            <div class="notification-item">
              <span class="notification-dot" style="background:var(--color-success)"></span>
              <div class="notification-text">Phản hồi #HD-20260402-008 đã được phê duyệt<div class="notification-time">1 giờ trước</div></div>
            </div>
            <div class="notification-item">
              <span class="notification-dot" style="background:var(--color-danger)"></span>
              <div class="notification-text">Chi trả #CT-2026-033 bị từ chối thẩm định<div class="notification-time">2 giờ trước</div></div>
            </div>
            <div class="notification-item">
              <span class="notification-dot" style="background:var(--color-info)"></span>
              <div class="notification-text">Khóa học "Pháp luật ĐTNN" có 5 đăng ký mới<div class="notification-time">3 giờ trước</div></div>
            </div>
            <div class="notification-footer"><a href="#">Xem tất cả thông báo</a></div>
          </div>
        </div>
        <div class="user-menu-wrapper" style="position:relative;">
          <div class="user-menu">
            <div class="user-avatar">NA</div>
            <div class="user-info"><div class="user-name">Nguyễn Admin</div><div class="user-role">Cán bộ nghiệp vụ Trung ương</div></div>
          </div>
          <div class="user-dropdown">
            <a href="#" class="user-dropdown-item">👤 Hồ sơ cá nhân</a>
            <a href="#" class="user-dropdown-item">🔑 Đổi mật khẩu</a>
            <div class="user-dropdown-divider"></div>
            <a href="#" class="user-dropdown-item danger">🚪 Đăng xuất</a>
          </div>
        </div>
      </div>`;
  },

  /* Auto-inject and bind events */
  inject() {
    // A.4 Accessibility: Ensure skip-link exists on every page
    if (!document.querySelector('.skip-link')) {
      const skipLink = document.createElement('a');
      skipLink.href = '#main-content';
      skipLink.className = 'skip-link';
      skipLink.textContent = 'Bỏ qua đến nội dung chính';
      document.body.insertBefore(skipLink, document.body.firstChild);
    }

    const sidebar = document.querySelector('.sidebar[data-shell]');
    if (sidebar) sidebar.innerHTML = this.sidebar();
    const topbar = document.querySelector('.topbar[data-shell]');
    if (topbar) topbar.innerHTML = this.topbar();

    this.bindToggle();
    this.bindSubMenus();
    this.bindTabs();
    this.bindNotification();
    this.bindUserMenu();
  },

  /* Sidebar expand/collapse toggle (§A.1.2 Thu gọn sidebar) */
  bindToggle() {
    const toggle = document.querySelector('.topbar-toggle');
    const shell = document.querySelector('.app-shell');
    if (!toggle || !shell) return;

    if (localStorage.getItem('sidebar-collapsed') === 'true') {
      shell.classList.add('sidebar-collapsed');
    }

    toggle.addEventListener('click', () => {
      shell.classList.toggle('sidebar-collapsed');
      localStorage.setItem('sidebar-collapsed', shell.classList.contains('sidebar-collapsed'));
      // Close all flyouts when toggling
      document.querySelectorAll('.nav-flyout').forEach(f => f.remove());
    });
  },

  /* Sub-menu accordion (§A.1.2: Chỉ 1 nhóm cấp 1 mở rộng tại 1 thời điểm) */
  bindSubMenus() {
    const shell = document.querySelector('.app-shell');
    document.querySelectorAll('.nav-parent').forEach(parent => {
      parent.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isCollapsed = shell && shell.classList.contains('sidebar-collapsed');
        const subitems = parent.nextElementSibling;

        if (isCollapsed) {
          // Flyout mode: show sub-menu as floating panel (§A.1.2)
          this.showFlyout(parent);
          return;
        }

        // Accordion: close all other expanded menus
        const isExpanded = parent.classList.contains('expanded');
        document.querySelectorAll('.nav-parent.expanded').forEach(p => {
          if (p !== parent) {
            p.classList.remove('expanded');
            const s = p.nextElementSibling;
            if (s && s.classList.contains('nav-subitems')) s.style.display = 'none';
          }
        });

        // Toggle current
        if (isExpanded) {
          parent.classList.remove('expanded');
          if (subitems) subitems.style.display = 'none';
        } else {
          parent.classList.add('expanded');
          if (subitems) subitems.style.display = 'flex';
        }
      });
    });
  },

  /* Flyout panel for collapsed sidebar (§A.1.2) */
  showFlyout(parent) {
    // Remove any existing flyout
    document.querySelectorAll('.nav-flyout').forEach(f => f.remove());

    const subitems = parent.nextElementSibling;
    if (!subitems || !subitems.classList.contains('nav-subitems')) return;

    const rect = parent.getBoundingClientRect();
    const flyout = document.createElement('div');
    flyout.className = 'nav-flyout';
    flyout.innerHTML = `<div class="nav-flyout-title">${parent.title}</div>${subitems.innerHTML}`;
    flyout.style.top = rect.top + 'px';
    flyout.style.left = '64px';
    document.body.appendChild(flyout);

    // Close on click outside
    const close = (e) => {
      if (!flyout.contains(e.target) && e.target !== parent) {
        flyout.remove();
        document.removeEventListener('click', close);
      }
    };
    setTimeout(() => document.addEventListener('click', close), 10);
  },

  /* Notification dropdown toggle (§A.5) */
  bindNotification() {
    const btn = document.querySelector('.topbar-notification-btn');
    const dropdown = document.querySelector('.notification-dropdown');
    if (!btn || !dropdown) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
      // Close user dropdown if open
      const userDD = document.querySelector('.user-dropdown');
      if (userDD) userDD.classList.remove('show');
    });

    document.addEventListener('click', () => dropdown.classList.remove('show'));
  },

  /* User menu dropdown (§A.1.1 Avatar) */
  bindUserMenu() {
    const menu = document.querySelector('.user-menu');
    const dropdown = document.querySelector('.user-dropdown');
    if (!menu || !dropdown) return;

    menu.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
      // Close notification dropdown if open
      const notifDD = document.querySelector('.notification-dropdown');
      if (notifDD) notifDD.classList.remove('show');
    });

    document.addEventListener('click', () => dropdown.classList.remove('show'));
  },

  /* Tab click switching (§C19) */
  bindTabs() {
    document.querySelectorAll('.tabs, .tab-bar').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('.tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
        });
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => Shell.inject());
