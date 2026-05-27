/* ================================================================
   APP.JS — Interactions, Navigation, State
   PM HTPLDN CMS Prototype
   ================================================================ */

const App = {
  currentPage: '',

  init() {
    this.currentPage = this.detectPage();
    this.initSidebar();
    this.initTopbar();
    this.initModals();
    this.initTabs();
    this.initAccordions();
    this.initTooltips();
    this.initBatchSelect();
    this.initNotifications();
    this.highlightActiveNav();
    this.initButtonHandlers();
  },

  /* --- Global Button Click Handlers — C12 Confirmation Modals (per spec) --- */
  initButtonHandlers() {
    document.querySelectorAll('.btn').forEach(btn => {
      if (btn.dataset.bound || btn.closest('form') || btn.closest('.modal-backdrop') || btn.closest('.confirm-modal')) return;
      if (btn.onclick || btn.getAttribute('onclick')) return;

      const text = btn.textContent.trim().toLowerCase();
      btn.dataset.bound = 'true';

      // --- C12 Confirmation Modals ---
      if (text.includes('phê duyệt') || (text.includes('duyệt') && !text.includes('từ chối'))) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'approve',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#059669" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M14 24l7 7 13-13"/></svg>`,
            title: 'Xác nhận phê duyệt',
            message: 'Bạn có chắc chắn muốn phê duyệt bản ghi này? Hành động sẽ chuyển trạng thái sang "Đã duyệt".',
            confirmText: 'Phê duyệt',
            confirmClass: 'btn-primary',
            onConfirm: () => App.showToast('success', 'Đã phê duyệt', 'Bản ghi đã được phê duyệt thành công.')
          });
        });
      } else if (text.includes('từ chối')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'reject',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#DC2626" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M16 16l16 16M32 16l-16 16"/></svg>`,
            title: 'Từ chối bản ghi',
            message: 'Vui lòng nhập lý do từ chối (bắt buộc):',
            hasTextarea: true,
            textareaPlaceholder: 'Nhập lý do từ chối (tối thiểu 10 ký tự)...',
            confirmText: 'Từ chối',
            confirmClass: 'btn-danger',
            onConfirm: () => App.showToast('warning', 'Đã từ chối', 'Bản ghi đã bị từ chối. Lý do đã được gửi cho người tạo.')
          });
        });
      } else if (text.includes('công khai') || text.includes('đẩy cổng')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'publish',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#2563EB" stroke-width="2.5"><rect x="6" y="6" width="36" height="36" rx="4"/><path d="M18 24l4 4 8-8"/></svg>`,
            title: 'Xác nhận công khai',
            message: 'Bạn có chắc chắn muốn đẩy bản ghi này lên Cổng PLQG? Sau khi công khai, nội dung sẽ hiển thị công khai cho doanh nghiệp.',
            confirmText: 'Công khai',
            confirmClass: 'btn-primary',
            onConfirm: () => App.showToast('success', 'Đã công khai', 'Đã đẩy lên Cổng PLQG thành công.')
          });
        });
      } else if (text.includes('xóa') && !text.includes('lọc') && !text.includes('bộ')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'delete',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#DC2626" stroke-width="2.5"><path d="M12 16h24M18 16V12a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M14 16l2 22a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l2-22"/></svg>`,
            title: 'Xác nhận xóa',
            message: 'Thao tác không thể hoàn tác. Bản ghi sẽ bị xóa vĩnh viễn khỏi hệ thống.',
            confirmText: 'Xóa',
            confirmClass: 'btn-danger',
            onConfirm: () => App.showToast('success', 'Đã xóa', 'Bản ghi đã được xóa thành công.')
          });
        });
      }
      // --- Thêm mới → open Drawer form ---
      else if (text.includes('thêm') || text.includes('+ ') || text.includes('tạo mới') || text.includes('lập kế hoạch')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.openAddNewDrawer();
        });
      }
      // --- Gửi / Trình → Confirmation Modal ---
      else if (text.includes('gửi') || text.includes('trình')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'approve',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#2563EB" stroke-width="2.5"><path d="M38 6L10 24l10 4 4 14z"/><path d="M38 6L20 28"/></svg>`,
            title: 'Xác nhận gửi',
            message: 'Bản ghi sẽ được gửi để phê duyệt. Bạn sẽ không thể chỉnh sửa cho đến khi được trả lại.',
            confirmText: 'Gửi phê duyệt',
            confirmClass: 'btn-primary',
            onConfirm: () => App.showToast('success', 'Đã gửi', 'Bản ghi đã được gửi để phê duyệt.')
          });
        });
      }
      // --- Hoàn thành → Confirmation ---
      else if (text.includes('hoàn thành')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'approve',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#059669" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M14 24l7 7 13-13"/></svg>`,
            title: 'Xác nhận hoàn thành',
            message: 'Đánh dấu bản ghi đã hoàn thành? Trạng thái sẽ không thể thay đổi sau khi hoàn thành.',
            confirmText: 'Hoàn thành',
            confirmClass: 'btn-success',
            onConfirm: () => App.showToast('success', 'Hoàn thành', 'Bản ghi đã được đánh dấu hoàn thành.')
          });
        });
      }
      // --- Tiếp nhận → Confirmation ---
      else if (text.includes('tiếp nhận')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'approve',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#059669" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M14 24l7 7 13-13"/></svg>`,
            title: 'Xác nhận tiếp nhận',
            message: 'Bạn sẽ được ghi nhận là người tiếp nhận bản ghi này. Thời hạn SLA sẽ được tính từ lúc tiếp nhận.',
            confirmText: 'Tiếp nhận',
            confirmClass: 'btn-primary',
            onConfirm: () => App.showToast('success', 'Đã tiếp nhận', 'Bản ghi đã được tiếp nhận thành công.')
          });
        });
      }
      // --- Phân công → Modal phân công ---
      else if (text.includes('phân công')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.openAssignModal();
        });
      }
      // --- Hủy yêu cầu → Danger Confirmation ---
      else if (text.includes('hủy yêu cầu') || text.includes('hủy công khai')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'delete',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#DC2626" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M16 16l16 16M32 16l-16 16"/></svg>`,
            title: 'Xác nhận hủy',
            message: 'Thao tác này không thể hoàn tác. Bạn có chắc chắn muốn hủy?',
            hasTextarea: true,
            textareaPlaceholder: 'Nhập lý do hủy (tối thiểu 10 ký tự)...',
            confirmText: 'Xác nhận hủy',
            confirmClass: 'btn-danger',
            onConfirm: () => App.showToast('warning', 'Đã hủy', 'Yêu cầu đã bị hủy.')
          });
        });
      }
      // --- Đóng hồ sơ → Confirmation ---
      else if (text.includes('đóng hồ sơ')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showConfirmModal({
            type: 'approve',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#6B7280" stroke-width="2.5"><rect x="8" y="8" width="32" height="32" rx="4"/><path d="M16 24h16M24 16v16"/></svg>`,
            title: 'Đóng hồ sơ',
            message: 'Hồ sơ sẽ được đóng và không thể chỉnh sửa sau khi đóng. Bạn có chắc chắn?',
            confirmText: 'Đóng hồ sơ',
            confirmClass: 'btn-secondary',
            onConfirm: () => App.showToast('success', 'Đã đóng', 'Hồ sơ đã được đóng.')
          });
        });
      }
      // --- Xuất Excel ---
      else if (text.includes('xuất') || text.includes('excel') || text.includes('word')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showToast('success', 'Xuất dữ liệu', 'Đang tạo file xuất... Tải xuống sẽ bắt đầu trong giây lát.');
        });
      }
      // --- Lưu nháp ---
      else if (text.includes('lưu nháp')) {
        btn.addEventListener('click', (e) => { e.preventDefault(); App.showToast('success', 'Lưu nháp', 'Đã lưu nháp thành công.'); });
      }
      // --- Lưu ---
      else if (text.includes('lưu')) {
        btn.addEventListener('click', (e) => { e.preventDefault(); App.showToast('success', 'Đã lưu', 'Dữ liệu đã được lưu vào hệ thống.'); });
      }
      // --- Làm mới ---
      else if (text.includes('làm mới') || text.includes('refresh')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showToast('info', 'Làm mới', 'Đang tải lại dữ liệu...');
          setTimeout(() => location.reload(), 800);
        });
      }
      // --- Tìm kiếm / Áp dụng ---
      else if (text.includes('tìm kiếm') || text.includes('áp dụng')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.showToast('info', 'Tìm kiếm', 'Đang lọc dữ liệu theo điều kiện...');
        });
      }
      // --- Xóa bộ lọc ---
      else if (text.includes('xóa lọc') || text.includes('xóa bộ lọc')) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const filterBar = btn.closest('.filter-bar');
          if (filterBar) {
            filterBar.querySelectorAll('input[type="text"], input.search').forEach(i => { i.value = ''; });
            filterBar.querySelectorAll('select').forEach(s => { s.selectedIndex = 0; });
          }
          App.showToast('info', 'Đã xóa bộ lọc', 'Tất cả bộ lọc đã được đặt lại.');
        });
      }
      // --- Tải / Download ---
      else if (text.includes('tải') || text.includes('download')) {
        btn.addEventListener('click', (e) => { e.preventDefault(); App.showToast('info', 'Tải xuống', 'Đang tải file xuống...'); });
      }
      // --- Nhập từ Excel → Import Modal ---
      else if (text.includes('nhập') && (text.includes('excel') || text.includes('import'))) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          App.openImportModal();
        });
      }
    });

    // Action button click handlers (table icon buttons) — navigate or open modal
    document.querySelectorAll('.action-btn').forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = 'true';
      const title = (btn.title || btn.textContent).trim().toLowerCase();
      btn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        if (title.includes('xem') || title.includes('xem nhanh')) {
          // Xem nhanh → QuickView modal; Xem → Navigate to detail page
          if (title.includes('nhanh')) {
            App.openQuickView();
          } else {
            App.navigateToDetail();
          }
        } else if (title.includes('sửa') || title.includes('✏')) {
          App.openEditDrawer();
        } else if (title.includes('xóa') || title.includes('🗑')) {
          App.showConfirmModal({
            type: 'delete',
            icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#DC2626" stroke-width="2.5"><path d="M12 16h24M18 16V12a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M14 16l2 22a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l2-22"/></svg>`,
            title: 'Xác nhận xóa',
            message: 'Bản ghi sẽ bị xóa vĩnh viễn. Thao tác này không thể hoàn tác.',
            confirmText: 'Xóa', confirmClass: 'btn-danger',
            onConfirm: () => {
              const row = btn.closest('tr');
              if (row) { row.style.transition = 'opacity 300ms'; row.style.opacity = '0'; setTimeout(() => row.remove(), 300); }
              App.showToast('success', 'Đã xóa', 'Bản ghi đã được xóa.');
            }
          });
        } else {
          App.showToast('info', 'Hành động', `Đang thực hiện "${btn.title || 'thao tác'}"...`);
        }
      });
    });
  },

  /* --- C12 Confirmation Modal (per dac-ta-man-hinh-chuc-nang-v2 spec) --- */
  showConfirmModal({ type, icon, title, message, hasTextarea, textareaPlaceholder, confirmText, confirmClass, onConfirm }) {
    // Remove existing modal
    document.querySelector('.confirm-modal-overlay')?.remove();

    const overlay = document.createElement('div');
    overlay.className = 'confirm-modal-overlay';
    overlay.innerHTML = `
      <div class="confirm-modal">
        <div class="confirm-modal-icon">${icon}</div>
        <h3 class="confirm-modal-title">${title}</h3>
        <p class="confirm-modal-message">${message}</p>
        ${hasTextarea ? `<textarea class="confirm-modal-textarea form-control" placeholder="${textareaPlaceholder || ''}" rows="3"></textarea>` : ''}
        <div class="confirm-modal-actions">
          <button class="btn btn-secondary confirm-modal-cancel">Hủy</button>
          <button class="btn ${confirmClass} confirm-modal-confirm">${confirmText}</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Focus trap
    const confirmBtn = overlay.querySelector('.confirm-modal-confirm');
    const cancelBtn = overlay.querySelector('.confirm-modal-cancel');
    const textarea = overlay.querySelector('.confirm-modal-textarea');

    const close = () => { overlay.classList.add('closing'); setTimeout(() => overlay.remove(), 150); };

    cancelBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });

    confirmBtn.addEventListener('click', () => {
      if (hasTextarea && textarea && textarea.value.trim().length < 10) {
        textarea.classList.add('error');
        textarea.focus();
        return;
      }
      close();
      setTimeout(() => { if (onConfirm) onConfirm(); }, 200);
    });

    // Auto-focus
    if (textarea) textarea.focus(); else confirmBtn.focus();

    // Animate in
    requestAnimationFrame(() => overlay.classList.add('show'));
  },

  /* --- Drawer — Slide-in panel from right --- */
  showDrawer({ title, bodyHTML, footerHTML, onSave, width }) {
    document.querySelector('.drawer-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'drawer-overlay';
    overlay.innerHTML = `
      <div class="drawer-panel" ${width ? `style="width:${width}px"` : ''}>
        <div class="drawer-header">
          <h3>${title}</h3>
          <button class="drawer-close" aria-label="Đóng">✕</button>
        </div>
        <div class="drawer-body">${bodyHTML}</div>
        <div class="drawer-footer">${footerHTML || `<button class="btn btn-secondary drawer-cancel-btn">Hủy</button><button class="btn btn-primary drawer-save-btn">Lưu</button>`}</div>
      </div>
    `;
    document.body.appendChild(overlay);
    const close = () => { overlay.classList.add('closing'); setTimeout(() => overlay.remove(), 250); };
    overlay.querySelector('.drawer-close').addEventListener('click', close);
    overlay.querySelector('.drawer-cancel-btn')?.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    const saveBtn = overlay.querySelector('.drawer-save-btn');
    if (saveBtn && onSave) saveBtn.addEventListener('click', () => { close(); setTimeout(onSave, 200); });
    requestAnimationFrame(() => overlay.classList.add('show'));
    // Auto-focus first input
    setTimeout(() => { const first = overlay.querySelector('input, select, textarea'); if (first) first.focus(); }, 350);
  },

  /* --- Form Modal — Compact form popup --- */
  showFormModal({ title, bodyHTML, footerHTML, onSave, size }) {
    document.querySelector('.form-modal-overlay')?.remove();
    const sizeClass = size === 'wide' ? ' wide' : size === 'narrow' ? ' narrow' : '';
    const overlay = document.createElement('div');
    overlay.className = 'form-modal-overlay';
    overlay.innerHTML = `
      <div class="form-modal${sizeClass}">
        <div class="form-modal-header">
          <h3>${title}</h3>
          <button class="form-modal-close" aria-label="Đóng">✕</button>
        </div>
        <div class="form-modal-body">${bodyHTML}</div>
        <div class="form-modal-footer">${footerHTML || `<button class="btn btn-secondary fm-cancel">Hủy</button><button class="btn btn-primary fm-save">Lưu</button>`}</div>
      </div>
    `;
    document.body.appendChild(overlay);
    const close = () => { overlay.classList.add('closing'); setTimeout(() => overlay.remove(), 180); };
    overlay.querySelector('.form-modal-close').addEventListener('click', close);
    overlay.querySelector('.fm-cancel')?.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    const saveBtn = overlay.querySelector('.fm-save');
    if (saveBtn && onSave) saveBtn.addEventListener('click', () => { close(); setTimeout(onSave, 200); });
    requestAnimationFrame(() => overlay.classList.add('show'));
    setTimeout(() => { const first = overlay.querySelector('input, select, textarea'); if (first) first.focus(); }, 250);
  },

  /* --- QuickView Modal — Read-only detail popup --- */
  showQuickViewModal({ title, bodyHTML, footerHTML }) {
    document.querySelector('.quickview-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'quickview-overlay';
    overlay.innerHTML = `
      <div class="quickview-modal">
        <div class="quickview-header">
          <h3>${title}</h3>
          <button class="drawer-close" aria-label="Đóng">✕</button>
        </div>
        <div class="quickview-body">${bodyHTML}</div>
        ${footerHTML ? `<div class="quickview-footer">${footerHTML}</div>` : ''}
      </div>
    `;
    document.body.appendChild(overlay);
    const close = () => { overlay.classList.add('closing'); setTimeout(() => overlay.remove(), 180); };
    overlay.querySelector('.drawer-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    // Wire up footer buttons
    overlay.querySelectorAll('.qv-close-btn').forEach(b => b.addEventListener('click', close));
    overlay.querySelectorAll('.qv-approve-btn').forEach(b => b.addEventListener('click', () => {
      close();
      setTimeout(() => App.showConfirmModal({
        type: 'approve',
        icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#059669" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M14 24l7 7 13-13"/></svg>`,
        title: 'Xác nhận phê duyệt', message: 'Xác nhận phê duyệt bản ghi này?',
        confirmText: 'Phê duyệt', confirmClass: 'btn-primary',
        onConfirm: () => App.showToast('success', 'Đã phê duyệt', 'Bản ghi đã được phê duyệt.')
      }), 200);
    }));
    overlay.querySelectorAll('.qv-reject-btn').forEach(b => b.addEventListener('click', () => {
      close();
      setTimeout(() => App.showConfirmModal({
        type: 'reject',
        icon: `<svg viewBox="0 0 48 48" fill="none" stroke="#DC2626" stroke-width="2.5"><circle cx="24" cy="24" r="20"/><path d="M16 16l16 16M32 16l-16 16"/></svg>`,
        title: 'Từ chối bản ghi', message: 'Vui lòng nhập lý do từ chối (bắt buộc):',
        hasTextarea: true, textareaPlaceholder: 'Nhập lý do từ chối (tối thiểu 10 ký tự)...',
        confirmText: 'Từ chối', confirmClass: 'btn-danger',
        onConfirm: () => App.showToast('warning', 'Đã từ chối', 'Bản ghi đã bị từ chối.')
      }), 200);
    }));
    requestAnimationFrame(() => overlay.classList.add('show'));
  },

  /* --- Page-aware context helpers --- */
  _getPageContext() {
    const path = window.location.pathname;
    if (path.includes('hoi-dap')) return { module: 'hoi-dap', detailUrl: '/hoi-dap/chi-tiet.html', label: 'Hỏi đáp' };
    if (path.includes('dao-tao/khoa-hoc') || path.includes('dao-tao/chi-tiet')) return { module: 'khoa-hoc', detailUrl: '/dao-tao/chi-tiet.html', label: 'Khóa học' };
    if (path.includes('dao-tao')) return { module: 'dao-tao', detailUrl: '/dao-tao/chi-tiet.html', label: 'Đào tạo' };
    if (path.includes('tu-van-vien') || path.includes('chuyen-gia')) return { module: 'tvv', detailUrl: '/tu-van-vien/chi-tiet.html', label: 'Tư vấn viên' };
    if (path.includes('vu-viec')) return { module: 'vu-viec', detailUrl: '/vu-viec/chi-tiet.html', label: 'Vụ việc' };
    if (path.includes('chi-tra')) return { module: 'chi-tra', detailUrl: '/chi-tra/chi-tiet.html', label: 'Chi trả' };
    if (path.includes('bieu-mau')) return { module: 'bieu-mau', detailUrl: '/bieu-mau/chi-tiet.html', label: 'Biểu mẫu' };
    if (path.includes('danh-gia')) return { module: 'danh-gia', detailUrl: '/danh-gia/chi-tiet.html', label: 'Đánh giá' };
    if (path.includes('chuong-trinh')) return { module: 'chuong-trinh', detailUrl: '/chuong-trinh/chi-tiet.html', label: 'Chương trình' };
    if (path.includes('doanh-nghiep')) return { module: 'doanh-nghiep', detailUrl: '/doanh-nghiep/chi-tiet.html', label: 'Doanh nghiệp' };
    if (path.includes('quan-tri')) return { module: 'quan-tri', detailUrl: '/quan-tri/chi-tiet.html', label: 'Quản trị' };
    return { module: 'unknown', detailUrl: '#', label: 'Bản ghi' };
  },

  navigateToDetail() {
    const ctx = this._getPageContext();
    window.location.href = ctx.detailUrl;
  },

  /* --- Smart handlers for Thêm mới / Sửa / Xem nhanh --- */
  openAddNewDrawer() {
    const ctx = this._getPageContext();
    const fieldSets = {
      'hoi-dap': [
        { label: 'Nội dung câu hỏi', type: 'textarea', required: true, placeholder: 'Nhập nội dung câu hỏi pháp lý...', hint: 'Tối đa 5.000 ký tự' },
        { label: 'Lĩnh vực pháp lý', type: 'select', required: true, options: ['-- Chọn lĩnh vực --', 'Luật Doanh nghiệp', 'Luật Lao động', 'Luật Đất đai', 'Luật Thuế', 'Luật Thương mại', 'Luật Đầu tư', 'Khác'] },
        { label: 'Tên người gửi', type: 'text', placeholder: 'VD: Nguyễn Văn A' },
        { label: 'Email người gửi', type: 'email', placeholder: 'example@email.com' },
        { label: 'SĐT người gửi', type: 'text', placeholder: '0912345678' },
        { label: 'Kênh tiếp nhận', type: 'select', required: true, options: ['DVC', 'Cổng PLQG', 'Trực tiếp', 'Hệ thống khác'] },
      ],
      'dao-tao': [
        { label: 'Tên chương trình', type: 'text', required: true, placeholder: 'Nhập tên chương trình đào tạo' },
        { label: 'Mô tả chi tiết', type: 'textarea', placeholder: 'Mô tả mục tiêu và nội dung...' },
        { label: 'Lĩnh vực pháp lý', type: 'select', required: true, options: ['-- Chọn --', 'Luật Doanh nghiệp', 'Luật Lao động', 'Luật Đất đai', 'Khác'] },
        { label: 'Ngân sách dự kiến (VNĐ)', type: 'text', placeholder: '50.000.000' },
      ],
      'tvv': [
        { label: 'Họ tên đầy đủ', type: 'text', required: true, placeholder: 'Nhập họ tên TVV' },
        { label: 'Số CMND/CCCD', type: 'text', required: true, placeholder: '012345678901' },
        { label: 'Email', type: 'email', required: true, placeholder: 'email@example.com' },
        { label: 'Số điện thoại', type: 'text', required: true, placeholder: '0912345678' },
        { label: 'Lĩnh vực PL', type: 'select', required: true, options: ['-- Chọn --', 'Luật Doanh nghiệp', 'Luật Lao động', 'Luật Đất đai'] },
      ],
    };
    const fields = fieldSets[ctx.module] || [
      { label: 'Tên / Tiêu đề', type: 'text', required: true, placeholder: 'Nhập tiêu đề...' },
      { label: 'Mô tả', type: 'textarea', placeholder: 'Nhập mô tả chi tiết...' },
      { label: 'Ghi chú', type: 'textarea', placeholder: 'Ghi chú bổ sung...' },
    ];
    const bodyHTML = fields.map(f => {
      const req = f.required ? '<span class="required">*</span>' : '';
      let input = '';
      if (f.type === 'textarea') input = `<textarea class="form-control" placeholder="${f.placeholder || ''}" rows="3"></textarea>`;
      else if (f.type === 'select') input = `<select class="form-control">${f.options.map(o => `<option>${o}</option>`).join('')}</select>`;
      else input = `<input type="${f.type}" class="form-control" placeholder="${f.placeholder || ''}">`;
      return `<div class="drawer-field"><label>${f.label} ${req}</label>${input}${f.hint ? `<div class="field-hint">${f.hint}</div>` : ''}</div>`;
    }).join('');
    this.showDrawer({
      title: `Thêm mới ${ctx.label}`,
      bodyHTML,
      onSave: () => App.showToast('success', 'Đã lưu', `${ctx.label} mới đã được tạo thành công.`)
    });
  },

  openEditDrawer() {
    const ctx = this._getPageContext();
    // For prototyping: show a drawer with pre-filled sample data
    const bodyHTML = `
      <div class="drawer-field"><label>Mã bản ghi</label><input type="text" class="form-control" value="#BG-20260403-001" readonly style="background:#F3F4F6"></div>
      <div class="drawer-field"><label>Tiêu đề / Nội dung <span class="required">*</span></label><textarea class="form-control" rows="3">Nội dung mẫu đã được tải sẵn để chỉnh sửa...</textarea></div>
      <div class="drawer-field"><label>Trạng thái</label><input type="text" class="form-control" value="Đang xử lý" readonly style="background:#F3F4F6"></div>
      <div class="drawer-field"><label>Ghi chú</label><textarea class="form-control" rows="2" placeholder="Ghi chú bổ sung..."></textarea></div>
    `;
    this.showDrawer({
      title: `Chỉnh sửa ${ctx.label}`,
      bodyHTML,
      onSave: () => App.showToast('success', 'Đã cập nhật', `${ctx.label} đã được cập nhật thành công.`)
    });
  },

  openQuickView() {
    const ctx = this._getPageContext();
    const stepperHTML = `
      <div class="quickview-stepper">
        <div class="quickview-step done"><div class="quickview-step-dot">✓</div>Mới</div>
        <div class="quickview-step-line"></div>
        <div class="quickview-step done"><div class="quickview-step-dot">✓</div>Tiếp nhận</div>
        <div class="quickview-step-line"></div>
        <div class="quickview-step done"><div class="quickview-step-dot">✓</div>Đang xử lý</div>
        <div class="quickview-step-line"></div>
        <div class="quickview-step active"><div class="quickview-step-dot">●</div>Chờ duyệt</div>
        <div class="quickview-step-line"></div>
        <div class="quickview-step"><div class="quickview-step-dot"></div>Đã duyệt</div>
        <div class="quickview-step-line"></div>
        <div class="quickview-step"><div class="quickview-step-dot"></div>Công khai</div>
      </div>
    `;
    const bodyHTML = `
      ${stepperHTML}
      <div class="quickview-section">
        <h4>Thông tin chung</h4>
        <div class="quickview-row"><span class="quickview-label">Mã bản ghi</span><span class="quickview-value">#BG-20260403-014</span></div>
        <div class="quickview-row"><span class="quickview-label">Lĩnh vực</span><span class="quickview-value">Luật Doanh nghiệp</span></div>
        <div class="quickview-row"><span class="quickview-label">Người gửi</span><span class="quickview-value">Nguyễn Văn A — Công ty TNHH ABC</span></div>
        <div class="quickview-row"><span class="quickview-label">Ngày tạo</span><span class="quickview-value">03/04/2026 14:30</span></div>
        <div class="quickview-row"><span class="quickview-label">Kênh tiếp nhận</span><span class="quickview-value"><span class="badge badge-info">DVC</span></span></div>
      </div>
      <div class="quickview-section">
        <h4>Nội dung</h4>
        <div class="quickview-content">Doanh nghiệp chúng tôi gặp vướng mắc trong việc thay đổi đăng ký kinh doanh khi chuyển đổi loại hình doanh nghiệp từ Công ty TNHH sang Công ty Cổ phần. Kính mong được tư vấn về quy trình và hồ sơ cần thiết theo quy định hiện hành.</div>
      </div>
      <div class="quickview-section">
        <h4>Phản hồi</h4>
        <div class="quickview-content">Căn cứ Điều 202 Luật Doanh nghiệp 2020, quy trình chuyển đổi loại hình doanh nghiệp bao gồm: (1) Quyết định chuyển đổi, (2) Đăng ký chuyển đổi tại Sở KH&ĐT, (3) Hoàn tất thủ tục thuế...</div>
      </div>
    `;
    const footerHTML = `
      <button class="btn btn-secondary qv-close-btn">Đóng</button>
      <button class="btn btn-danger qv-reject-btn">Từ chối</button>
      <button class="btn btn-primary qv-approve-btn">Phê duyệt</button>
    `;
    this.showQuickViewModal({
      title: `Xem nhanh ${ctx.label} #BG-20260403-014`,
      bodyHTML,
      footerHTML
    });
  },

  /* --- Assign Modal (Phân công) --- */
  openAssignModal() {
    const ctx = this._getPageContext();
    const bodyHTML = `
      <div class="quickview-section">
        <h4>Gợi ý phân công</h4>
        <table style="width:100%; font-size:13px; border-collapse:collapse;">
          <thead><tr style="background:#F9FAFB; text-align:left;">
            <th style="padding:8px; width:30px;"></th>
            <th style="padding:8px;">Họ tên</th>
            <th style="padding:8px;">Lĩnh vực</th>
            <th style="padding:8px;">Workload</th>
            <th style="padding:8px;">Điểm ĐG</th>
          </tr></thead>
          <tbody>
            <tr style="border-bottom:1px solid #F3F4F6;"><td style="padding:8px;"><input type="radio" name="assign" checked></td><td style="padding:8px;">Trần Minh Tuấn</td><td style="padding:8px;">Luật DN</td><td style="padding:8px;">3</td><td style="padding:8px;">8.5</td></tr>
            <tr style="border-bottom:1px solid #F3F4F6;"><td style="padding:8px;"><input type="radio" name="assign"></td><td style="padding:8px;">Lê Thị Hoa</td><td style="padding:8px;">Luật Lao động</td><td style="padding:8px;">5</td><td style="padding:8px;">9.0</td></tr>
            <tr style="border-bottom:1px solid #F3F4F6;"><td style="padding:8px;"><input type="radio" name="assign"></td><td style="padding:8px;">Nguyễn Hoàng Nam</td><td style="padding:8px;">Luật DN</td><td style="padding:8px;">7</td><td style="padding:8px;">7.8</td></tr>
          </tbody>
        </table>
      </div>
      <div class="drawer-field"><label>Ghi chú phân công</label><textarea class="form-control" placeholder="Ghi chú cho người được phân công..." rows="2"></textarea></div>
    `;
    this.showFormModal({
      title: `Phân công xử lý`,
      bodyHTML,
      footerHTML: `<button class="btn btn-secondary fm-cancel">Hủy</button><button class="btn btn-primary fm-save">Phân công</button>`,
      size: 'wide',
      onSave: () => App.showToast('success', 'Đã phân công', 'Đã phân công thành công. Thông báo đã được gửi cho người xử lý.')
    });
  },

  /* --- Import Modal --- */
  openImportModal() {
    const bodyHTML = `
      <div class="drawer-field">
        <label>Chọn file Excel <span class="required">*</span></label>
        <input type="file" class="form-control" accept=".xlsx,.xls" style="padding:8px;">
        <div class="field-hint">Chấp nhận file .xlsx, .xls. Tối đa 10MB.</div>
      </div>
      <div class="quickview-section" style="margin-top:16px;">
        <h4>Hướng dẫn</h4>
        <div class="quickview-content">
          <ul style="margin:0; padding-left:20px;">
            <li>File phải theo mẫu template của hệ thống</li>
            <li>Cột bắt buộc: Mã, Họ tên, Dữ liệu chính</li>
            <li>Tối đa 10.000 dòng mỗi lần nhập</li>
          </ul>
        </div>
      </div>
    `;
    this.showFormModal({
      title: 'Nhập dữ liệu từ Excel',
      bodyHTML,
      footerHTML: `<button class="btn btn-secondary fm-cancel">Hủy</button><button class="btn btn-primary fm-save">Tải lên & Kiểm tra</button>`,
      onSave: () => App.showToast('success', 'Nhập thành công', 'Đã nhập 45/45 dòng hợp lệ vào hệ thống.')
    });
  },

  /* --- Page Detection --- */
  detectPage() {
    const path = window.location.pathname;
    const parts = path.split('/').filter(Boolean);
    const filename = parts[parts.length - 1] || 'index.html';
    return filename.replace('.html', '');
  },

  /* --- Sidebar --- */
  initSidebar() {
    // Toggle collapse is now handled by shell.js bindToggle()
    // Only handle nav group expand/collapse here

    // Expand/Collapse nav groups
    document.querySelectorAll('.nav-item[data-has-sub]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        item.classList.toggle('expanded');
      });
    });
  },

  /* --- Topbar --- */
  initTopbar() {
    // Notification dropdown toggle — deferred for shell.js injection
    const bindNotifications = () => {
      const notiBtn = document.querySelector('.topbar-notification-btn');
      if (notiBtn) {
        notiBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          App.showToast('info', 'Thông báo', 'Bạn có 5 thông báo mới');
        });
        return true;
      }
      return false;
    };
    if (!bindNotifications()) {
      setTimeout(bindNotifications, 100);
      setTimeout(bindNotifications, 300);
    }

    // User menu dropdown — handled by shell.js bindUserMenu()
    // No additional binding needed here
  },

  /* --- Nav Highlighting --- */
  highlightActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-item, .nav-subitem').forEach(item => {
      const href = item.getAttribute('href');
      if (href && path.includes(href.replace('.html', ''))) {
        item.classList.add('active');
        // Expand parent if subitem
        const parent = item.closest('.nav-subitems');
        if (parent) {
          const parentItem = parent.previousElementSibling;
          if (parentItem) parentItem.classList.add('expanded');
        }
      }
    });
  },

  /* --- Modals --- */
  initModals() {
    // Open modal
    document.querySelectorAll('[data-modal]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const id = trigger.dataset.modal;
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('show');
      });
    });
    // Close modal
    document.querySelectorAll('.modal-close, [data-dismiss="modal"]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.remove('show');
      });
    });
    // Backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('show');
      });
    });
  },

  /* --- Tabs --- */
  initTabs() {
    document.querySelectorAll('.tabs, .tab-bar').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('.tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          // Tab content
          const target = tab.dataset.tab;
          if (target) {
            const parent = tabGroup.parentElement;
            parent.querySelectorAll('.tab-content').forEach(tc => {
              tc.style.display = tc.id === target ? 'block' : 'none';
            });
          }
        });
      });
    });
  },

  /* --- Accordions --- */
  initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        header.parentElement.classList.toggle('open');
      });
    });
  },

  /* --- Tooltips --- */
  initTooltips() {
    // Simple title-based tooltips (built-in browser)
  },

  /* --- Batch Select --- */
  initBatchSelect() {
    const selectAll = document.querySelector('.select-all');
    if (selectAll) {
      selectAll.addEventListener('change', () => {
        const checkboxes = document.querySelectorAll('.row-check');
        checkboxes.forEach(cb => { cb.checked = selectAll.checked; });
        this.updateBatchBar();
      });
    }
    document.querySelectorAll('.row-check').forEach(cb => {
      cb.addEventListener('change', () => this.updateBatchBar());
    });
  },

  updateBatchBar() {
    const selected = document.querySelectorAll('.row-check:checked').length;
    const bar = document.querySelector('.batch-bar');
    const count = document.querySelector('.batch-count');
    if (bar) {
      if (selected > 0) {
        bar.classList.add('show');
        if (count) count.textContent = `${selected} bản ghi đã chọn`;
      } else {
        bar.classList.remove('show');
      }
    }
  },

  /* --- Notifications --- */
  initNotifications() {
    // Already handled in initTopbar
  },

  /* --- Toast --- */
  showToast(type, title, message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="icon">${icons[type] || 'ℹ'}</span>
      <span class="message"><strong>${title}</strong><br>${message}</span>
      <button class="close" onclick="this.closest('.toast').remove()">✕</button>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  },

  /* --- Login Page --- */
  initLogin() {
    const form = document.getElementById('loginForm');
    const step1 = document.getElementById('loginStep1');
    const step2 = document.getElementById('loginStep2');

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (step1 && step2) {
          step1.style.display = 'none';
          step2.style.display = 'block';
          // Hide logo on OTP step for cleaner layout
          const logo = document.getElementById('loginLogo');
          if (logo) logo.style.display = 'none';
          // Auto-focus first OTP input
          const first = step2.querySelector('.otp-input');
          if (first) first.focus();
        }
      });
    }

    // OTP auto-advance
    document.querySelectorAll('.otp-input').forEach((input, i, arr) => {
      input.addEventListener('input', () => {
        if (input.value.length === 1 && i < arr.length - 1) {
          arr[i + 1].focus();
        }
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && i > 0) {
          arr[i - 1].focus();
        }
      });
    });

    // OTP verify button
    const verifyBtn = document.getElementById('verifyOtp');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', () => {
        window.location.href = 'dashboard.html';
      });
    }
  },

  /* --- Utility: Navigate --- */
  navigate(url) {
    window.location.href = url;
  }
};

/* --- Init on DOM Ready --- */
document.addEventListener('DOMContentLoaded', () => {
  App.init();
  // Page-specific init
  if (document.querySelector('.login-page')) {
    App.initLogin();
  }
});
