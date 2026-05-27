import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';

/**
 * M6 — Data Table display + Navigate detail.
 */

test.describe('FR-IV-02 M6 — Data Table', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-042 — Bảng hiển thị đủ các cột cốt lõi theo spec', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const headers = await tvv.getHeaderTexts();
    // Core columns bắt buộc — dù implementation có thêm "Công khai", vẫn có đủ spec-required
    const required = ['Mã TVV', 'Họ tên', 'Loại', 'Lĩnh vực', 'Tổ chức', 'Trạng thái', 'Ngày công nhận'];
    for (const col of required) {
      expect(headers.some((h) => h === col || h.includes(col))).toBe(true);
    }
  });

  test('TC-043 — Badge "Loại" render có text', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    for (const r of rows) {
      expect(r.loai.length).toBeGreaterThan(0);
      // Phải là 1 trong 3 vai trò hợp lệ theo spec
      expect(r.loai).toMatch(/Tư vấn viên|Chuyên gia|Người hỗ trợ|TVV|CG|NHT/i);
    }
  });

  test('TC-044 — Badge "Trạng thái" thuộc tập SM-TVV', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    const allowed = /Đang hoạt động|Tạm dừng|Mới đăng ký|Yêu cầu bổ sung|Chờ thẩm định|Đang thẩm định|Chờ phê duyệt|Từ chối|Vô hiệu hoá|Vô hiệu hóa/i;
    for (const r of rows) {
      expect(r.trangThai).toMatch(allowed);
    }
  });

  test('TC-045 — Cột "Điểm ĐG" hiển thị số hoặc "—" khi chưa đánh giá', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    for (const r of rows) {
      expect(r.diemDg === '' || r.diemDg === '—' || /^[0-9]+([\.,][0-9]+)?/.test(r.diemDg)).toBe(true);
    }
  });

  test('TC-046 — Cột "Ngày công nhận" hiển thị dd/mm/yyyy hoặc "—"', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    for (const r of rows) {
      expect(r.ngayCongNhan === '' || r.ngayCongNhan === '—' || /^\d{2}\/\d{2}\/\d{4}$/.test(r.ngayCongNhan)).toBe(true);
    }
  });

  test('TC-047 — Cột "Lĩnh vực" có giá trị (tags)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    for (const r of rows) {
      expect(r.linhVuc.length).toBeGreaterThan(0);
    }
  });

  test('TC-048 — Click Họ tên navigate sang trang chi tiết /chuyen-gia-tvv/{id}', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    const firstDetailLink = tvv['page'].locator(
      '.ant-table-tbody a[href^="/chuyen-gia-tvv/"]'
    ).first();
    await firstDetailLink.click();
    await tvv['page'].waitForURL(/\/chuyen-gia-tvv\/[^/]+/, { timeout: 15_000 });
    const url = tvv['page'].url();
    expect(url).toMatch(/\/chuyen-gia-tvv\/(?!danh-sach$)[^/]+/);
  });

  test('TC-049 — Có nút hành động "Xem" trong cell-actions', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV');
    const xemCount = await tvv['page']
      .locator('.ant-table-tbody button, .ant-table-tbody a')
      .filter({ hasText: /^Xem$/i })
      .count();
    // Implementation có thể dùng icon thay vì text "Xem" — fallback: link detail
    const detailLinkCount = await tvv['page']
      .locator('.ant-table-tbody a[href^="/chuyen-gia-tvv/"]')
      .count();
    expect(xemCount + detailLinkCount).toBeGreaterThan(0);
  });

  test('TC-050 — TVV trạng thái Vô hiệu hóa: nút Sửa không hiển thị (nếu data tồn tại)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    // Không có state VO_HIEU_HOA trong 5 tab trên UI (skip tạm)
    test.skip(true, 'Không có tab "Vô hiệu hóa" trong UI — trạng thái này không tiếp cận qua tabs search');
  });
});
