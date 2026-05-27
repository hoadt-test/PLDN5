import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';
import { HoiDapReadOnlyDetailPage } from '../pages/HoiDapReadOnlyDetailPage';

test.describe('FR-II-09 M6 — Read-Only Enforcement (BR-FLOW-03)', () => {
  test('LDN_FR2_09_ROE_01 — Row DA/CK/HT: cột Hành động chỉ có "Xem"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const rowCount = await list.getRowCount();
    if (rowCount === 0) test.skip(true, 'Dataset rỗng');

    for (let i = 0; i < Math.min(rowCount, 5); i++) {
      const actions = await list.getActionsCellForRow(i);
      const hasWriteAction = actions.some((a) => /sửa|xóa|xoá|delete|edit/i.test(a));
      expect(hasWriteAction, `Row ${i}: không được có action ghi (Sửa/Xoá). Actions: ${actions.join(', ')}`).toBe(false);
    }
  });

  test('LDN_FR2_09_ROE_02 — Detail CONG_KHAI: không có nút Sửa/Xoá (chỉ nút Hủy công khai nếu có, thuộc FR-II-08)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rows = await list.getRowsData();
    const ck = rows.find((r) => /Công khai/i.test(r.trangThai));
    if (!ck) {
      test.skip(true, 'Không có bản ghi CONG_KHAI');
      return;
    }

    await list.clickDetailByMaHd(ck.maHd);
    const detail = new HoiDapReadOnlyDetailPage(page);
    await detail.waitReady();

    const w = await detail.hasWriteActionButtons();
    expect(w.edit, 'Detail CK không được có nút Sửa').toBe(false);
    expect(w.delete, 'Detail CK không được có nút Xoá').toBe(false);
  });

  test('LDN_FR2_09_ROE_03 — Detail HOAN_THANH: chỉ có nút "Quay lại"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rows = await list.getRowsData();
    const ht = rows.find((r) => /Hoàn thành/i.test(r.trangThai));
    if (!ht) {
      test.skip(true, 'Không có bản ghi HOAN_THANH');
      return;
    }

    await list.clickDetailByMaHd(ht.maHd);
    const detail = new HoiDapReadOnlyDetailPage(page);
    await detail.waitReady();

    const w = await detail.hasWriteActionButtons();
    expect(w.edit, 'Detail HT không được có nút Sửa').toBe(false);
    expect(w.delete, 'Detail HT không được có nút Xoá').toBe(false);
    expect(w.updateDeadline, 'Detail HT không được có nút Cập nhật thời hạn').toBe(false);
    expect(w.phanCong, 'Detail HT không được có nút Phân công').toBe(false);
    expect(w.tiepNhan, 'Detail HT không được có nút Tiếp nhận').toBe(false);
    expect(w.soanPhanHoi, 'Detail HT không được có nút Soạn phản hồi').toBe(false);

    expect(await detail.backButton.isVisible(), 'Phải có nút Quay lại').toBe(true);
  });

  test('LDN_FR2_09_ROE_04 — Tab Hoàn thành không hiển thị Batch delete toolbar', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rowCount = await list.getRowCount();
    if (rowCount === 0) test.skip(true, 'Dataset rỗng');

    // Check there is no checkbox column (batch select) since tab is read-only
    const checkboxCount = await page.locator('.ant-table-tbody .ant-checkbox-input').count();
    expect(checkboxCount, 'Tab Hoàn thành read-only → không được có checkbox chọn dòng để batch delete').toBe(0);

    // Verify no batch delete button anywhere
    const batchDeleteBtn = await page.getByRole('button', { name: /Xoá hàng loạt|Xóa hàng loạt|Bulk delete/i }).count();
    expect(batchDeleteBtn, 'Không được có nút Xoá hàng loạt').toBe(0);
  });

  test('LDN_FR2_09_ROE_05 — API PUT /hoi-dap/{id} trên bản ghi DA_DUYET bị server reject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rows = await list.getRowsData();
    const target = rows.find((r) => /Đã duyệt|Công khai|Hoàn thành/i.test(r.trangThai));
    if (!target || !target.detailHref) {
      test.skip(true, 'Không có bản ghi DA+ để test');
      return;
    }
    const id = target.detailHref.split('/').pop() || '';

    const status = await page.evaluate(async (uuid: string) => {
      try {
        const res = await fetch(`/api/hoi-dap/${uuid}`, {
          method: 'PUT',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ noi_dung: 'hack_attempt_' + Date.now() }),
        });
        return res.status;
      } catch {
        return 0;
      }
    }, id);

    // Expect 4xx reject. 404 is also acceptable (endpoint may require different shape).
    // We treat 2xx (accepted update) as FAIL — BR-FLOW-03 violation.
    expect(status < 300 && status > 0, `PUT /hoi-dap/${id} trên DA+ không được return 2xx (BR-FLOW-03). Actual=${status}`).toBe(false);
  });

  test('LDN_FR2_09_ROE_06 — API DELETE /hoi-dap/{id} trên bản ghi CK/HT bị reject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rows = await list.getRowsData();
    const target = rows.find((r) => /Công khai|Hoàn thành/i.test(r.trangThai));
    if (!target || !target.detailHref) {
      test.skip(true, 'Không có CK/HT để test');
      return;
    }
    const id = target.detailHref.split('/').pop() || '';

    const status = await page.evaluate(async (uuid: string) => {
      try {
        const res = await fetch(`/api/hoi-dap/${uuid}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        return res.status;
      } catch {
        return 0;
      }
    }, id);

    expect(status < 300 && status > 0, `DELETE /hoi-dap/${id} trên CK/HT không được return 2xx. Actual=${status}`).toBe(false);
  });

  test('LDN_FR2_09_ROE_07 — QTHT vẫn không thấy nút Sửa/Xoá trên UI FR-II-09', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const rowCount = await list.getRowCount();
    if (rowCount === 0) test.skip(true, 'QTHT không có dữ liệu tab Hoàn thành');

    for (let i = 0; i < Math.min(rowCount, 3); i++) {
      const actions = await list.getActionsCellForRow(i);
      const hasWrite = actions.some((a) => /sửa|xoá|xóa|delete|edit/i.test(a));
      expect(hasWrite, `QTHT row ${i} cũng không được có action ghi. Actions: ${actions.join(', ')}`).toBe(false);
    }

    await list.clickDetailByIndex(0);
    const detail = new HoiDapReadOnlyDetailPage(page);
    await detail.waitReady();
    const w = await detail.hasWriteActionButtons();
    expect(w.edit || w.delete, 'QTHT trên FR-II-09 detail cũng không được có Sửa/Xoá').toBe(false);
  });
});
